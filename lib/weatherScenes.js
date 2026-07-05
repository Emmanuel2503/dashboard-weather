// Configuración visual del panel "Señal en vivo": cada condición climática
// (+ día/noche cuando aplica) define su propia atmósfera de fondo, color de
// halo para el ícono y una animación puntual (deriva de lluvia, destello de
// tormenta). Todo compuesto con gradientes CSS, sin imágenes externas.
//
// El fondo siempre resuelve a tonos oscuros como base (con el color de la
// condición como acento), por lo que el texto de esta tarjeta es siempre
// claro — es una "ventana al cielo" independiente del tema claro/oscuro de
// la app, igual que hacen la mayoría de apps de clima.
const SCENES = {
  "clear-day": {
    background:
      "radial-gradient(circle at 78% 22%, rgba(251,191,36,0.35), transparent 55%), linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #0b1220 100%)",
    halo: "rgba(251,191,36,0.55)",
    iconColor: "text-amber-300",
    animationClass: "",
  },
  "clear-night": {
    background:
      "radial-gradient(circle at 80% 20%, rgba(103,232,249,0.25), transparent 50%), radial-gradient(1px 1px at 20% 30%, #e2e8f0, transparent), radial-gradient(1px 1px at 42% 14%, #e2e8f0, transparent), radial-gradient(1px 1px at 66% 36%, #e2e8f0, transparent), radial-gradient(1px 1px at 86% 58%, #e2e8f0, transparent), radial-gradient(1px 1px at 30% 62%, #e2e8f0, transparent), radial-gradient(1px 1px at 55% 78%, #e2e8f0, transparent), linear-gradient(160deg, #020617 0%, #0f172a 60%, #020617 100%)",
    halo: "rgba(34,211,238,0.4)",
    iconColor: "text-cyan-200",
    animationClass: "",
  },
  "clouds-day": {
    background:
      "radial-gradient(circle at 75% 25%, rgba(251,191,36,0.18), transparent 50%), radial-gradient(ellipse 60% 30% at 30% 70%, rgba(226,232,240,0.16), transparent), radial-gradient(ellipse 50% 25% at 68% 82%, rgba(226,232,240,0.12), transparent), linear-gradient(140deg, #1e293b 0%, #334155 50%, #1e293b 100%)",
    halo: "rgba(226,232,240,0.35)",
    iconColor: "text-slate-200",
    animationClass: "",
  },
  "clouds-night": {
    background:
      "radial-gradient(ellipse 60% 30% at 30% 70%, rgba(226,232,240,0.1), transparent), radial-gradient(ellipse 50% 25% at 68% 82%, rgba(226,232,240,0.08), transparent), linear-gradient(150deg, #0f172a 0%, #1e293b 55%, #020617 100%)",
    halo: "rgba(148,163,184,0.35)",
    iconColor: "text-slate-300",
    animationClass: "",
  },
  rain: {
    background:
      "repeating-linear-gradient(115deg, rgba(103,232,249,0.12) 0px, rgba(103,232,249,0.12) 2px, transparent 2px, transparent 26px), linear-gradient(160deg, #0c1e2e 0%, #0f2942 50%, #071522 100%)",
    halo: "rgba(56,189,248,0.4)",
    iconColor: "text-sky-300",
    animationClass: "scene-rain",
  },
  drizzle: {
    background:
      "repeating-linear-gradient(115deg, rgba(148,163,184,0.12) 0px, rgba(148,163,184,0.12) 2px, transparent 2px, transparent 34px), linear-gradient(160deg, #1e293b 0%, #334155 50%, #0f172a 100%)",
    halo: "rgba(148,163,184,0.35)",
    iconColor: "text-slate-300",
    animationClass: "scene-rain",
  },
  thunderstorm: {
    background: "linear-gradient(160deg, #1e1b3a 0%, #150f2e 55%, #0a0714 100%)",
    halo: "rgba(196,181,253,0.4)",
    iconColor: "text-violet-300",
    animationClass: "",
    hasLightning: true,
  },
  snow: {
    background:
      "repeating-radial-gradient(circle at 20% 30%, rgba(226,232,240,0.4) 0px, transparent 2px, transparent 30px), linear-gradient(150deg, #334155 0%, #1e293b 55%, #0f172a 100%)",
    halo: "rgba(226,232,240,0.45)",
    iconColor: "text-slate-100",
    animationClass: "scene-snow",
  },
  mist: {
    background:
      "linear-gradient(180deg, rgba(148,163,184,0.25) 0%, transparent 25%, transparent 75%, rgba(148,163,184,0.25) 100%), linear-gradient(135deg, #334155 0%, #475569 50%, #334155 100%)",
    halo: "rgba(226,232,240,0.3)",
    iconColor: "text-slate-300",
    animationClass: "",
  },
};

const DEFAULT_SCENE = SCENES["clouds-day"];

export function getWeatherScene(main, isDay = true) {
  switch (main) {
    case "Clear":
      return isDay ? SCENES["clear-day"] : SCENES["clear-night"];
    case "Clouds":
      return isDay ? SCENES["clouds-day"] : SCENES["clouds-night"];
    case "Rain":
      return SCENES.rain;
    case "Drizzle":
      return SCENES.drizzle;
    case "Thunderstorm":
      return SCENES.thunderstorm;
    case "Snow":
      return SCENES.snow;
    case "Mist":
    case "Fog":
    case "Haze":
      return SCENES.mist;
    default:
      return DEFAULT_SCENE;
  }
}
