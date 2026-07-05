# CLIMA_OS — Weather Dashboard

Dashboard de clima interactivo con estética HUD/cyberpunk, construido con Next.js (App Router), React y Tailwind CSS.

## Funcionalidades

- Buscador de ciudades con validación de formato (bloquea nombres vacíos, muy cortos, con números o símbolos antes de llamar a la API).
- Datos reales de OpenWeatherMap (clima actual + pronóstico de 24h) o un generador de datos simulados si no hay API key configurada.
- Panel principal "Señal en vivo" con una atmósfera visual que cambia según la condición climática real (despejado, nublado, lluvia, llovizna, tormenta, nieve, niebla), de día o de noche.
- Modo claro/oscuro con persistencia en `localStorage` (toggle en el sidebar).
- Idioma español/inglés con persistencia en `localStorage` (toggle en el sidebar) — traduce toda la UI, los mensajes de error y las descripciones del clima.

## Stack

- Next.js 16 (App Router) + React 19, todo en JavaScript (sin TypeScript).
- Tailwind CSS v4.
- [next-themes](https://github.com/pacocoursey/next-themes) para el toggle de modo claro/oscuro.
- [lucide-react](https://lucide.dev) para iconografía.
- Gráfico de temperatura hecho a mano con SVG (sin librerías de charts).

## Arquitectura

```
app/
  layout.js              Fuentes (Space Grotesk + JetBrains Mono), metadata y providers
  page.js                 Orquesta el estado: loading / error / datos de clima
  globals.css             Tema claro/oscuro, fondo tipo grilla HUD, animaciones de escenas
components/
  Sidebar.js              Identidad del proyecto + buscador + toggles de tema/idioma
  ThemeProvider.js         Wrapper de next-themes
  ThemeToggle.js           Botón de modo claro/oscuro
  LanguageToggle.js        Botón de idioma ES/EN
  WeatherCard.js           Panel "Señal en vivo": escena atmosférica según el clima
  TemperatureChart.js      Curva de temperatura 24h (SVG)
  MetricCard.js            Tarjeta de métrica reutilizable
  MetricsPanel.js          Humedad, presión y viento
lib/
  weather.js               fetchWeather(): API real de OpenWeatherMap o mock realista
  weatherIcons.js          Mapeo de condición climática -> ícono
  weatherScenes.js         Configuración visual (gradiente, halo, animación) por condición
  compass.js               Dirección del viento localizada (SO/O/NO vs SW/W/NW)
  validation.js            Validación del buscador de ciudades
  i18n/
    translations.js        Diccionario de textos ES/EN
    LanguageContext.js      Contexto de idioma (locale, setLocale, t())
```

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Datos reales vs. simulados

Por defecto (sin configuración) el dashboard usa un **generador de datos simulados**: determinístico por ciudad, con estados de carga realistas, para que funcione sin necesidad de API key.

Para conectar datos reales:

1. Crea una cuenta gratuita en [OpenWeatherMap](https://openweathermap.org/api) y obtén tu API key (el plan gratuito incluye 1,000 llamadas/día, más que suficiente para este proyecto).
2. Copia `.env.local.example` a `.env.local`.
3. Completa `NEXT_PUBLIC_OPENWEATHER_API_KEY` con tu key.
4. Reinicia `npm run dev` (Next.js solo lee variables de entorno nuevas al iniciar).

El sidebar muestra una etiqueta `MOCK` o `LIVE` según la fuente de datos activa. Con o sin API key, si buscas una ciudad que no existe, el dashboard muestra un estado de error con opción de reintentar.

## Deploy

El proyecto está listo para desplegarse en [Vercel](https://vercel.com/new): recuerda configurar la variable de entorno `NEXT_PUBLIC_OPENWEATHER_API_KEY` en el panel del proyecto si quieres datos reales en producción. Sin esa variable, el deploy funciona igual en modo simulado.
