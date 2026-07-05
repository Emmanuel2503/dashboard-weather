"use client";

import { Droplets, Gauge, Wind, Navigation } from "lucide-react";
import MetricCard from "@/components/MetricCard";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getCompassDirection } from "@/lib/compass";

function pressureReading(hpa, t) {
  if (hpa < 1000) return { label: t("pressureLow"), tone: "text-sky-600 dark:text-sky-400" };
  if (hpa > 1020) return { label: t("pressureHigh"), tone: "text-amber-600 dark:text-amber-400" };
  return { label: t("pressureNormal"), tone: "text-emerald-600 dark:text-emerald-400" };
}

// Tres métricas secundarias: humedad, presión y viento, cada una con un
// detalle visual derivado del dato real (barra, indicador, aguja).
export default function MetricsPanel({ humidity, pressure, windSpeed, windDeg }) {
  const { locale, t } = useLanguage();
  const pressureInfo = pressureReading(pressure, t);
  const windDirection = getCompassDirection(windDeg, locale);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <MetricCard icon={Droplets} label={t("humidity")} value={humidity} unit="%">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-cyan-600 shadow-[0_0_8px_rgba(8,145,178,0.4)] dark:bg-cyan-400 dark:shadow-[0_0_8px_rgba(34,211,238,0.6)]"
            style={{ width: `${humidity}%` }}
          />
        </div>
      </MetricCard>

      <MetricCard icon={Gauge} label={t("pressure")} value={pressure} unit="hPa">
        <span className={`font-mono text-[11px] uppercase tracking-[0.2em] ${pressureInfo.tone}`}>
          {pressureInfo.label}
        </span>
      </MetricCard>

      <MetricCard icon={Wind} label={t("wind")} value={windSpeed} unit="km/h">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          <Navigation
            size={14}
            className="text-cyan-700/80 dark:text-cyan-400/80"
            style={{ transform: `rotate(${windDeg + 180}deg)` }}
          />
          <span>{t("direction", windDirection)}</span>
        </div>
      </MetricCard>
    </div>
  );
}
