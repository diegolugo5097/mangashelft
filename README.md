# 本棚 MangaShelf

Organizador de colecciones de manga con detección automática por IA (Google Gemini 1.5 Flash).

## Stack

- **React 18** + **Vite**
- **Tailwind CSS v3**
- **Google Gemini 1.5 Flash** (visión por IA, gratis)
- **localStorage** para persistencia de datos

## Instalación y uso

```bash
npm install
npm run dev
```

Para producción:
```bash
npm run build
```

## Configuración de la API Key

La key de Gemini está en `src/utils/constants.js`:

```js
export const GEMINI_KEY = 'TU_API_KEY_AQUI'
```

Obtén tu key gratuita (1,500 peticiones/día) en: https://aistudio.google.com/apikey

## Estructura del proyecto

```
src/
├── components/
│   ├── AuthScreen.jsx      # Login y registro de usuarios
│   ├── Header.jsx          # Barra superior
│   ├── StatsRow.jsx        # Tarjetas de estadísticas
│   ├── CollectionView.jsx  # Vista principal con búsqueda y filtros
│   ├── SeriesCard.jsx      # Tarjeta expandible de cada manga
│   ├── SeriesModal.jsx     # Modal agregar/editar + escáner Gemini
│   ├── VolumeChip.jsx      # Chip interactivo de tomo
│   └── Toast.jsx           # Notificaciones
├── context/
│   └── AppContext.jsx      # Estado global
├── hooks/
│   └── useToast.js
├── utils/
│   ├── constants.js        # API key y claves de storage
│   ├── gemini.js           # Llamada a Gemini Vision API
│   ├── storage.js          # Helpers de localStorage
│   └── volumes.js          # Parseo de rangos de tomos
├── App.jsx
├── main.jsx
└── index.css
```
