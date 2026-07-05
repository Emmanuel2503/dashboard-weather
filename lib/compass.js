// Etiquetas de puntos cardinales según idioma (SO/O/NO en español, SW/W/NW en inglés).
const COMPASS_POINTS = {
  es: ["N", "NE", "E", "SE", "S", "SO", "O", "NO"],
  en: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
};

export function getCompassDirection(deg, locale = "es") {
  const points = COMPASS_POINTS[locale] ?? COMPASS_POINTS.es;
  const index = Math.round(deg / 45) % points.length;
  return points[index];
}
