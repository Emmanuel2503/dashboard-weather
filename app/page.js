"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Sidebar from "@/components/Sidebar";
import WeatherCard from "@/components/WeatherCard";
import TemperatureChart from "@/components/TemperatureChart";
import MetricsPanel from "@/components/MetricsPanel";
import { fetchWeather } from "@/lib/weather";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const DEFAULT_CITY = "Caracas";
const MAX_RECENT_CITIES = 5;

export default function Home() {
  const { locale, ready, t } = useLanguage();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recentCities, setRecentCities] = useState([DEFAULT_CITY]);
  // null hasta la primera carga: distingue "todavía no cargamos nada" de
  // "el idioma resuelto para esa carga fue español".
  const previousLocaleRef = useRef(null);

  const loadCity = useCallback(
    async (cityInput) => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchWeather(cityInput, locale);
        setWeather(data);
        setRecentCities((previous) => {
          const withoutDuplicate = previous.filter(
            (city) => city.toLowerCase() !== data.city.toLowerCase()
          );
          return [data.city, ...withoutDuplicate].slice(0, MAX_RECENT_CITIES);
        });
      } catch (err) {
        setError(err.message ?? t("genericCatchError"));
      } finally {
        setLoading(false);
      }
    },
    [locale, t]
  );

  // Espera a que LanguageProvider resuelva el idioma guardado en localStorage
  // antes de la primera carga (si no, la carga inicial siempre pediría el
  // clima en español y el cambio de idioma real llegaría "tarde").
  // Los cambios de idioma posteriores refrescan la ciudad actual para traducir
  // la descripción del clima (mock) o volver a pedirla con el `lang` correcto (API real).
  useEffect(() => {
    if (!ready) return;

    if (previousLocaleRef.current === null) {
      previousLocaleRef.current = locale;
      loadCity(DEFAULT_CITY);
      return;
    }

    if (previousLocaleRef.current !== locale) {
      previousLocaleRef.current = locale;
      if (weather?.city) {
        loadCity(weather.city);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, locale]);

  return (
    <div className="flex min-h-screen flex-col bg-[#eef2f7] text-slate-900 dark:bg-[#080b12] dark:text-slate-200 lg:flex-row">
      <Sidebar
        onSearch={loadCity}
        loading={loading}
        recentCities={recentCities}
        dataSource={weather ? (weather.isMock ? "mock" : "live") : null}
      />

      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-10">
        <WeatherCard
          weather={weather}
          loading={loading}
          error={error}
          onRetry={() => loadCity(weather?.city ?? DEFAULT_CITY)}
        />

        {weather && !error && !loading && (
          <>
            <TemperatureChart hourly={weather.hourly} />
            <MetricsPanel
              humidity={weather.humidity}
              pressure={weather.pressure}
              windSpeed={weather.windSpeed}
              windDeg={weather.windDeg}
            />
          </>
        )}
      </main>
    </div>
  );
}
