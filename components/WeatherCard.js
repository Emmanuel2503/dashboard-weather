"use client";

import { AlertTriangle, RotateCw, Thermometer } from "lucide-react";
import { getWeatherIcon } from "@/lib/weatherIcons";
import { getWeatherScene } from "@/lib/weatherScenes";
import { useLanguage } from "@/lib/i18n/LanguageContext";

function CardShell({ children }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/40 dark:shadow-none sm:p-8">
      {children}
    </section>
  );
}

function LoadingState() {
  const { t } = useLanguage();
  return (
    <CardShell>
      <div className="flex animate-pulse flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-3">
          <div className="h-3 w-40 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-10 w-56 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-32 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-28 w-28 shrink-0 rounded-full border border-slate-200 dark:border-slate-800" />
      </div>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-700/70 dark:text-cyan-500/70">
        {t("loadingSignal")}
      </p>
    </CardShell>
  );
}

function ErrorState({ message, onRetry }) {
  const { t } = useLanguage();
  return (
    <CardShell>
      <div className="flex flex-col items-start gap-4 text-amber-600 dark:text-amber-400">
        <div className="flex items-center gap-2">
          <AlertTriangle size={22} />
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            {t("noStationData")}
          </h2>
        </div>
        <p className="font-mono text-sm text-slate-500 dark:text-slate-400">{message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-2 rounded-md border border-amber-500/30 px-3 py-2 text-xs font-medium uppercase tracking-wide text-amber-700 transition-colors hover:bg-amber-500/10 dark:border-amber-400/30 dark:text-amber-300 dark:hover:bg-amber-400/10"
        >
          <RotateCw size={14} />
          {t("retry")}
        </button>
      </div>
    </CardShell>
  );
}

// Tarjeta principal: toda la superficie se convierte en una "ventana al cielo"
// cuya atmósfera (gradiente, halo, partículas) depende de la condición
// climática real — independiente del tema claro/oscuro de la app.
export default function WeatherCard({ weather, loading, error, onRetry }) {
  const { t } = useLanguage();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!weather) return null;

  const Icon = getWeatherIcon(weather.main, weather.isDay);
  const scene = getWeatherScene(weather.main, weather.isDay);

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-white/10 p-6 text-slate-50 shadow-lg sm:p-8"
      style={{ background: scene.background }}
    >
      {scene.hasLightning && (
        <div className="scene-lightning pointer-events-none absolute inset-0 bg-white" aria-hidden="true" />
      )}

      <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/90">
            {weather.isMock ? t("mockBadge") : t("liveBadge")}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold sm:text-4xl">
            {weather.city}
            {weather.country !== "—" && <span className="text-slate-300">, {weather.country}</span>}
          </h2>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-7xl font-bold leading-none sm:text-8xl">{weather.temp}°</span>
            <span className="font-mono text-sm text-slate-300">C</span>
          </div>

          <div className="mt-3 flex items-center gap-2 font-mono text-sm text-slate-300">
            <Thermometer size={14} className="text-slate-400" />
            <span>{t("feelsLike", weather.feelsLike)}</span>
          </div>

          <p className="mt-1 capitalize text-slate-200">{weather.description}</p>
        </div>

        <div className="relative flex h-32 w-32 shrink-0 items-center justify-center self-center sm:h-36 sm:w-36">
          <div
            className="absolute inset-0 rounded-full blur-2xl motion-safe:animate-pulse"
            style={{ background: `radial-gradient(circle, ${scene.halo} 0%, transparent 70%)` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-3 rounded-full opacity-80 motion-safe:animate-[spin_14s_linear_infinite]"
            style={{
              background: `conic-gradient(from 90deg, transparent 0%, ${scene.halo} 20%, transparent 45%)`,
            }}
            aria-hidden="true"
          />
          <Icon size={56} className={`relative z-10 ${scene.iconColor}`} strokeWidth={1.25} />
        </div>
      </div>
    </section>
  );
}
