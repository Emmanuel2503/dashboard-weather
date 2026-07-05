// Diccionario de textos de la UI. `t(key, ...args)` en LanguageContext resuelve
// tanto strings planos como funciones (para interpolar valores dinámicos).
export const translations = {
  es: {
    appTitle: "CLIMA",
    appTitleAccent: "_OS",
    tagline: "Estación de monitoreo atmosférico",
    searchLabel: "Buscar ciudad",
    searchPlaceholder: "ej. Tokio, Madrid...",
    searchAria: "Buscar ciudad",
    recent: "Recientes",
    syncing: "Sincronizando…",
    systemActive: "Sistema activo",

    cityEmpty: "Escribe el nombre de una ciudad para buscar.",
    cityTooShort: "Ese nombre es demasiado corto.",
    cityInvalidFormat: "Usa solo letras (sin números ni símbolos).",
    cityNotFound: (city) => `No encontramos la ciudad "${city}". Verifica el nombre e intenta de nuevo.`,
    invalidApiKey: "La API key de OpenWeatherMap no es válida.",
    genericFetchError: "No se pudo obtener el clima en este momento. Intenta más tarde.",
    genericCatchError: "No se pudo obtener el clima. Intenta de nuevo.",

    loadingSignal: "Analizando señal atmosférica…",
    noStationData: "Sin datos de la estación",
    retry: "Reintentar",
    mockBadge: "Simulación local",
    liveBadge: "Señal en vivo",
    feelsLike: (deg) => `Sensación térmica ${deg}°`,

    chartTitle: "Tendencia de temperatura · próximas 24h",

    humidity: "Humedad",
    pressure: "Presión",
    wind: "Viento",
    direction: (dir) => `Dirección ${dir}`,
    pressureLow: "Baja",
    pressureNormal: "Normal",
    pressureHigh: "Alta",

    themeToLight: "Cambiar a modo claro",
    themeToDark: "Cambiar a modo oscuro",
    languageToggleAria: "Cambiar idioma",

    conditionClear: "cielo despejado",
    conditionCloudsPartial: "parcialmente nublado",
    conditionCloudsOvercast: "muy nuboso",
    conditionRain: "lluvia ligera",
    conditionDrizzle: "llovizna",
    conditionThunderstorm: "tormenta eléctrica",
    conditionMist: "neblina",
  },

  en: {
    appTitle: "CLIMA",
    appTitleAccent: "_OS",
    tagline: "Atmospheric monitoring station",
    searchLabel: "Search city",
    searchPlaceholder: "e.g. Tokyo, Madrid...",
    searchAria: "Search city",
    recent: "Recent",
    syncing: "Syncing…",
    systemActive: "System online",

    cityEmpty: "Type a city name to search.",
    cityTooShort: "That name is too short.",
    cityInvalidFormat: "Use letters only (no numbers or symbols).",
    cityNotFound: (city) => `We couldn't find "${city}". Check the spelling and try again.`,
    invalidApiKey: "The OpenWeatherMap API key is invalid.",
    genericFetchError: "Couldn't fetch the weather right now. Try again later.",
    genericCatchError: "Couldn't fetch the weather. Please try again.",

    loadingSignal: "Analyzing atmospheric signal…",
    noStationData: "No station data",
    retry: "Retry",
    mockBadge: "Local simulation",
    liveBadge: "Live signal",
    feelsLike: (deg) => `Feels like ${deg}°`,

    chartTitle: "Temperature trend · next 24h",

    humidity: "Humidity",
    pressure: "Pressure",
    wind: "Wind",
    direction: (dir) => `Direction ${dir}`,
    pressureLow: "Low",
    pressureNormal: "Normal",
    pressureHigh: "High",

    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    languageToggleAria: "Switch language",

    conditionClear: "clear sky",
    conditionCloudsPartial: "partly cloudy",
    conditionCloudsOvercast: "overcast clouds",
    conditionRain: "light rain",
    conditionDrizzle: "drizzle",
    conditionThunderstorm: "thunderstorm",
    conditionMist: "mist",
  },
};

export function translate(locale, key, ...args) {
  const entry = translations[locale]?.[key] ?? translations.es[key];
  return typeof entry === "function" ? entry(...args) : entry;
}
