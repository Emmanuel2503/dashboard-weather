import { translate } from "@/lib/i18n/translations";

// Capa de datos: intenta OpenWeatherMap real; si no hay API key o falla la red,
// cae a un generador de datos simulados pero realistas para no romper la demo.

const OWM_BASE_URL = "https://api.openweathermap.org/data/2.5";

// Cada condición mock referencia una clave de traducción (ver lib/i18n/translations.js)
// en vez de un texto fijo, para que la descripción cambie con el idioma activo.
const MOCK_CONDITIONS = [
  { main: "Clear", descriptionKey: "conditionClear" },
  { main: "Clouds", descriptionKey: "conditionCloudsPartial" },
  { main: "Clouds", descriptionKey: "conditionCloudsOvercast" },
  { main: "Rain", descriptionKey: "conditionRain" },
  { main: "Drizzle", descriptionKey: "conditionDrizzle" },
  { main: "Thunderstorm", descriptionKey: "conditionThunderstorm" },
  { main: "Mist", descriptionKey: "conditionMist" },
];

// Generador determinístico (mismo string de ciudad -> mismos datos en la sesión).
function hashString(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// PRNG mulberry32 sembrado por el hash, para variar métricas sin usar Math.random puro.
function createSeededRandom(seed) {
  let state = seed;
  return function next() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildHourlyCurve(baseTemp, random) {
  const points = [];
  const nowHour = new Date().getHours();
  for (let i = 0; i < 8; i++) {
    const hour = (nowHour + i * 3) % 24;
    // Curva senoidal con pico ~15h y valle ~4h, más ruido leve por ciudad.
    const phase = ((hour - 15 + 24) % 24) / 24;
    const seasonal = Math.cos(phase * Math.PI * 2) * 4.5;
    const noise = (random() - 0.5) * 1.5;
    const temp = Math.round((baseTemp + seasonal + noise) * 10) / 10;
    points.push({
      time: `${String(hour).padStart(2, "0")}:00`,
      temp,
    });
  }
  return points;
}

function titleCase(value) {
  return value
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function generateMockWeather(cityInput, locale = "es") {
  const city = cityInput.trim();
  const seed = hashString(city.toLowerCase());
  const random = createSeededRandom(seed);

  const condition = MOCK_CONDITIONS[seed % MOCK_CONDITIONS.length];
  const baseTemp = Math.round(14 + random() * 20); // 14°C a 34°C
  const humidity = Math.round(35 + random() * 55); // 35% a 90%
  const pressure = Math.round(995 + random() * 35); // 995 a 1030 hPa
  const windSpeed = Math.round((5 + random() * 35) * 10) / 10; // km/h
  const windDeg = Math.round(random() * 359);
  const hour = new Date().getHours();
  const isDay = hour >= 6 && hour < 19;

  return {
    city: titleCase(city),
    country: "—",
    temp: baseTemp,
    feelsLike: Math.round(baseTemp + (random() - 0.5) * 3),
    main: condition.main,
    description: translate(locale, condition.descriptionKey),
    humidity,
    pressure,
    windSpeed,
    windDeg,
    hourly: buildHourlyCurve(baseTemp, random),
    isDay,
    isMock: true,
  };
}

function mapForecastToHourly(list) {
  return list.slice(0, 8).map((entry) => {
    const date = new Date(entry.dt * 1000);
    return {
      time: `${String(date.getHours()).padStart(2, "0")}:00`,
      temp: Math.round(entry.main.temp * 10) / 10,
    };
  });
}

async function fetchOwm(path, apiKey, city, locale) {
  const url = `${OWM_BASE_URL}/${path}?q=${encodeURIComponent(city)}&units=metric&lang=${locale}&appid=${apiKey}`;
  const response = await fetch(url);
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(translate(locale, "cityNotFound", city));
    }
    if (response.status === 401) {
      throw new Error(translate(locale, "invalidApiKey"));
    }
    throw new Error(translate(locale, "genericFetchError"));
  }
  return response.json();
}

async function fetchRealWeather(city, apiKey, locale) {
  const [current, forecast] = await Promise.all([
    fetchOwm("weather", apiKey, city, locale),
    fetchOwm("forecast", apiKey, city, locale).catch(() => null),
  ]);

  const hour = new Date().getHours();
  const isDay = current.sys?.sunrise && current.sys?.sunset
    ? current.dt >= current.sys.sunrise && current.dt < current.sys.sunset
    : hour >= 6 && hour < 19;

  return {
    city: current.name,
    country: current.sys?.country ?? "—",
    temp: Math.round(current.main.temp),
    feelsLike: Math.round(current.main.feels_like),
    main: current.weather?.[0]?.main ?? "Clear",
    description: current.weather?.[0]?.description ?? "",
    humidity: current.main.humidity,
    pressure: current.main.pressure,
    windSpeed: Math.round(current.wind.speed * 3.6 * 10) / 10, // m/s -> km/h
    windDeg: current.wind.deg ?? 0,
    hourly: forecast ? mapForecastToHourly(forecast.list) : buildHourlyCurve(Math.round(current.main.temp), createSeededRandom(hashString(city))),
    isDay,
    isMock: false,
  };
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchWeather(cityInput, locale = "es") {
  const city = cityInput.trim();
  if (!city) {
    throw new Error(translate(locale, "cityEmpty"));
  }

  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
  if (!apiKey) {
    await delay(500); // simula latencia de red para que el estado de carga sea visible
    return generateMockWeather(city, locale);
  }

  return fetchRealWeather(city, apiKey, locale);
}
