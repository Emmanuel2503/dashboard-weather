"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();
  const nextLocale = locale === "es" ? "en" : "es";

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale)}
      aria-label={t("languageToggleAria")}
      className="flex h-8 items-center justify-center rounded-md border border-slate-200 px-2 font-mono text-[11px] font-medium uppercase tracking-wide text-slate-500 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
    >
      {locale.toUpperCase()}
    </button>
  );
}
