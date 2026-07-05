"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { translate } from "@/lib/i18n/translations";

const LanguageContext = createContext(null);
const STORAGE_KEY = "clima_os_locale";
const SUPPORTED_LOCALES = ["es", "en"];

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState("es");
  // `ready` distingue "aún no leímos localStorage" de "el usuario realmente
  // quiere español". Los consumidores (ej. el fetch inicial en page.js) deben
  // esperar a `ready` para no disparar la primera carga con el locale por
  // defecto y luego reemplazarla.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED_LOCALES.includes(stored)) {
      setLocaleState(stored);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale) => {
    if (!SUPPORTED_LOCALES.includes(nextLocale)) return;
    setLocaleState(nextLocale);
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
  }, []);

  const t = useCallback((key, ...args) => translate(locale, key, ...args), [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, ready }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage debe usarse dentro de LanguageProvider");
  }
  return context;
}
