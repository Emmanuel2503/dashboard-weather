import { Sun, Moon, CloudSun, CloudMoon, Cloud, CloudRain, CloudDrizzle, CloudLightning, CloudSnow, CloudFog } from "lucide-react";

// Traduce la condición de OpenWeatherMap (o del mock) al ícono más cercano,
// respetando si es de día o de noche.
export function getWeatherIcon(main, isDay = true) {
  switch (main) {
    case "Clear":
      return isDay ? Sun : Moon;
    case "Clouds":
      return isDay ? CloudSun : CloudMoon;
    case "Rain":
      return CloudRain;
    case "Drizzle":
      return CloudDrizzle;
    case "Thunderstorm":
      return CloudLightning;
    case "Snow":
      return CloudSnow;
    case "Mist":
    case "Fog":
    case "Haze":
      return CloudFog;
    default:
      return Cloud;
  }
}
