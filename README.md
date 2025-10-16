# WeatherOne

Real-time weather dashboard (React + Vite, Node.js + Express, OpenWeatherMap).

## Prerequisites
- Node.js 18+

## 1) Create environment files
Backend (backend/.env):

OWM_API_KEY=YOUR_KEY
PORT=4000
CACHE_TTL_MS=60000
BROADCAST_INTERVAL_MS=1000
CORS_ORIGIN=http://localhost:5173

Frontend (frontend/.env):

VITE_API_BASE=http://localhost:4000


## 2) Install dependencies


## 3) Run (use two terminals)
Backend:

Frontend:

Open http://localhost:5173

## API quick test


## Notes
- In-memory caching reduces API calls to OpenWeatherMap.
- WebSocket (ws://localhost:4000/ws) provides sub-second updates when subscribed with { type: 'subscribe', payload: { city, units } }.
