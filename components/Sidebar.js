"use client";

import { useState } from "react";
import { Search, MapPin, Radio } from "lucide-react";
import { validateCityQuery } from "@/lib/validation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";

// Sidebar: identidad del proyecto + buscador tipo consola de comandos.
export default function Sidebar({ onSearch, loading, recentCities, dataSource }) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [formError, setFormError] = useState(null);

  function handleChange(event) {
    setQuery(event.target.value);
    if (formError) setFormError(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    const { valid, message } = validateCityQuery(query, locale);
    if (!valid) {
      setFormError(message);
      return;
    }

    onSearch(query);
    setQuery("");
  }

  return (
    <aside className="flex w-full shrink-0 flex-col gap-8 border-b border-slate-200 bg-white/60 p-6 dark:border-cyan-500/10 dark:bg-slate-950/60 lg:h-screen lg:w-80 lg:border-b-0 lg:border-r lg:p-8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {t("appTitle")}
            <span className="text-cyan-600 dark:text-cyan-400">{t("appTitleAccent")}</span>
          </h1>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
            {t("tagline")}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <label htmlFor="city-search" className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
          {t("searchLabel")}
        </label>
        <div
          className={`group flex items-center gap-2 rounded-md border bg-slate-100/70 px-3 py-2.5 transition-colors focus-within:shadow-[0_0_0_1px_rgba(8,145,178,0.25)] dark:bg-slate-900/70 dark:focus-within:shadow-[0_0_0_1px_rgba(34,211,238,0.3),0_0_16px_rgba(34,211,238,0.15)] ${
            formError
              ? "border-amber-500/60 focus-within:border-amber-500/60"
              : "border-slate-300 focus-within:border-cyan-600/70 dark:border-slate-700/80 dark:focus-within:border-cyan-400/70"
          }`}
        >
          <span className="font-mono text-cyan-600/80 dark:text-cyan-400/80">&gt;</span>
          <input
            id="city-search"
            type="text"
            value={query}
            onChange={handleChange}
            placeholder={t("searchPlaceholder")}
            aria-invalid={Boolean(formError)}
            aria-describedby={formError ? "city-search-error" : undefined}
            className="w-full bg-transparent font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            aria-label={t("searchAria")}
            className="shrink-0 rounded p-1.5 text-slate-500 transition-colors hover:bg-cyan-600/10 hover:text-cyan-700 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-400 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300"
          >
            <Search size={16} />
          </button>
        </div>
        {formError && (
          <p id="city-search-error" className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
            {formError}
          </p>
        )}
      </form>

      {recentCities.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">{t("recent")}</span>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {recentCities.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => onSearch(city)}
                className="flex items-center gap-2 rounded-md border border-slate-200 bg-white/50 px-3 py-2 text-left text-sm text-slate-700 transition-colors hover:border-cyan-600/40 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
              >
                <MapPin size={14} className="shrink-0 text-slate-400 dark:text-slate-500" />
                <span className="truncate">{city}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-auto flex items-center gap-2 border-t border-slate-200 pt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-slate-500 dark:border-slate-800/80">
        <Radio size={12} className={loading ? "animate-pulse text-amber-500 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"} />
        <span>{loading ? t("syncing") : t("systemActive")}</span>
        <span className="ml-auto rounded border border-slate-200 px-1.5 py-0.5 text-slate-500 dark:border-slate-800">
          {dataSource === "mock" ? "MOCK" : dataSource === "live" ? "LIVE" : "—"}
        </span>
      </div>
    </aside>
  );
}
