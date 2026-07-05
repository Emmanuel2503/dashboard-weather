# CLIMA_OS — Weather Dashboard

Dashboard de clima interactivo con estética HUD/cyberpunk, construido con Next.js (App Router), React y Tailwind CSS.

## Stack

- Next.js 16 (App Router) + React 19, todo en JavaScript (sin TypeScript).
- Tailwind CSS v4.
- [lucide-react](https://lucide.dev) para iconografía.
- Gráfico de temperatura hecho a mano con SVG (sin librerías de charts).

## Arquitectura

```
app/
  layout.js        Fuentes (Space Grotesk + JetBrains Mono) y metadata
  page.js           Orquesta el estado: loading / error / datos de clima
  globals.css       Tema, fondo tipo grilla HUD
components/
  Sidebar.js        Identidad del proyecto + buscador de ciudades
  WeatherCard.js     Tarjeta principal (ciudad, temperatura, ícono)
  TemperatureChart.js  Curva de temperatura 24h (SVG)
  MetricCard.js      Tarjeta de métrica reutilizable
  MetricsPanel.js    Humedad, presión y viento
lib/
  weather.js         fetchWeather(): API real de OpenWeatherMap o mock realista
  weatherIcons.js    Mapeo de condición climática -> ícono
```

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Datos reales vs. simulados

Por defecto el dashboard usa un **generador de datos simulados** (determinístico por ciudad, con estados de carga realistas) para que funcione sin configuración.

Para conectar datos reales:

1. Crea una cuenta gratuita en [OpenWeatherMap](https://openweathermap.org/api) y obtén tu API key.
2. Copia `.env.local.example` a `.env.local`.
3. Completa `NEXT_PUBLIC_OPENWEATHER_API_KEY` con tu key.
4. Reinicia `npm run dev`.

El sidebar muestra una etiqueta `MOCK` o `LIVE` según la fuente de datos activa.

## Deploy

El proyecto está listo para desplegarse en [Vercel](https://vercel.com/new): recuerda configurar la variable de entorno `NEXT_PUBLIC_OPENWEATHER_API_KEY` en el panel del proyecto si quieres datos reales en producción.
