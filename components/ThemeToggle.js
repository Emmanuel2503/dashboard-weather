"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// Evita mismatch de hidratación: hasta montar en cliente no sabemos el tema real.
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-8 w-8" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? t("themeToLight") : t("themeToDark")}
      className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
    >
      {isDark ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}
