"use client";

// Tarjeta base para métricas secundarias. `children` permite anexar un detalle
// visual propio de cada métrica (barra de humedad, aguja de viento, etc.).
export default function MetricCard({ icon: Icon, label, value, unit, children }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm transition-colors hover:border-cyan-600/30 dark:border-slate-800 dark:bg-slate-900/40 dark:shadow-none dark:hover:border-cyan-400/30">
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
        <Icon size={16} className="text-cyan-700/80 dark:text-cyan-400/80" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em]">{label}</span>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="font-display text-3xl font-semibold text-slate-900 dark:text-slate-50">{value}</span>
        {unit && <span className="font-mono text-xs text-slate-500">{unit}</span>}
      </div>

      {children}
    </div>
  );
}
