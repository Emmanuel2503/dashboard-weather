"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

const WIDTH = 800;
const HEIGHT = 220;
const PADDING_X = 32;
const PADDING_Y = 28;

// Traza de temperatura tipo osciloscopio: línea con brillo, área degradada
// y un pulso en el punto "actual" (primer dato de la serie).
export default function TemperatureChart({ hourly }) {
  const { t } = useLanguage();
  if (!hourly || hourly.length === 0) return null;

  const temps = hourly.map((point) => point.temp);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;

  const plotWidth = WIDTH - PADDING_X * 2;
  const plotHeight = HEIGHT - PADDING_Y * 2;

  const coords = hourly.map((point, index) => {
    const x = PADDING_X + (index / (hourly.length - 1)) * plotWidth;
    const y = PADDING_Y + plotHeight - ((point.temp - min) / range) * plotHeight;
    return { x, y, ...point };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${HEIGHT - PADDING_Y} L ${coords[0].x} ${HEIGHT - PADDING_Y} Z`;

  const gridLines = [min, min + range / 2, max];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/40 dark:shadow-none sm:p-8">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300">
          {t("chartTitle")}
        </h3>
        <span className="font-mono text-[11px] text-slate-500">°C</span>
      </div>

      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-48 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="tempAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-area-start)" />
            <stop offset="100%" stopColor="var(--chart-area-end)" />
          </linearGradient>
        </defs>

        {gridLines.map((value, index) => {
          const y = PADDING_Y + plotHeight - ((value - min) / range) * plotHeight;
          return (
            <g key={index}>
              <line
                x1={PADDING_X}
                x2={WIDTH - PADDING_X}
                y1={y}
                y2={y}
                stroke="var(--chart-grid-line)"
                strokeDasharray="4 6"
                strokeWidth="1"
              />
              <text x={WIDTH - PADDING_X + 6} y={y + 3} fill="var(--chart-text)" fontSize="11" fontFamily="var(--font-mono)">
                {Math.round(value)}°
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#tempAreaFill)" />
        <path
          d={linePath}
          fill="none"
          stroke="var(--chart-line)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 0 6px var(--chart-glow))" }}
        />

        {coords.map((c, index) => (
          <g key={c.time}>
            {index === 0 && (
              <circle cx={c.x} cy={c.y} r="7" fill="var(--chart-glow)" className="motion-safe:animate-ping" />
            )}
            <circle
              cx={c.x}
              cy={c.y}
              r={index === 0 ? 4 : 2.5}
              fill={index === 0 ? "var(--chart-line)" : "var(--chart-point-bg)"}
              stroke="var(--chart-line)"
              strokeWidth="1.5"
            />
            <text x={c.x} y={HEIGHT - 6} textAnchor="middle" fill="var(--chart-text)" fontSize="11" fontFamily="var(--font-mono)">
              {c.time}
            </text>
          </g>
        ))}
      </svg>
    </section>
  );
}
