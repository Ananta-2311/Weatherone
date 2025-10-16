import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useWeatherStore } from '../utils/store';
import { WeatherCard } from './WeatherCard';
import { ForecastChart } from './ForecastChart';
import { SearchBar } from './SearchBar';
import { createWeatherSocket } from '../utils/ws';

export function App() {
  const { city, setCity, fetchCurrent, fetchForecast, current, forecast, status, error } = useWeatherStore();
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');

  useEffect(() => {
    if (city) {
      fetchCurrent({ city, units });
      fetchForecast({ city, units });
    }
  }, [city, units, fetchCurrent, fetchForecast]);

  // WebSocket for sub-second updates
  const wsRef = useRef<ReturnType<typeof createWeatherSocket> | null>(null);
  useEffect(() => {
    const conn = createWeatherSocket();
    wsRef.current = conn;
    conn.socket.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === 'weather:update') {
          useWeatherStore.setState({ current: msg.payload, status: 'success' });
        }
      } catch {}
    };
    return () => conn.socket.close();
  }, []);

  useEffect(() => {
    if (wsRef.current && city) {
      wsRef.current.subscribe(city, units);
    }
  }, [city, units]);

  const handleSubmit = (value: string) => setCity(value);

  const tempUnit = useMemo(() => (units === 'metric' ? '°C' : '°F'), [units]);

  return (
    <div style={{ maxWidth: 980, margin: '0 auto', padding: 16, fontFamily: 'Inter, system-ui, Arial' }}>
      <h1 style={{ marginBottom: 8 }}>WeatherOne</h1>
      <p style={{ marginTop: 0, color: '#666' }}>Real-time weather dashboard</p>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
        <SearchBar initial={city} onSubmit={handleSubmit} />
        <select aria-label="Units" value={units} onChange={(e) => setUnits(e.target.value as any)}>
          <option value="metric">Metric (°C)</option>
          <option value="imperial">Imperial (°F)</option>
        </select>
      </div>
      {status === 'loading' && <div>Loading…</div>}
      {error && <div role="alert" style={{ color: 'crimson' }}>{error}</div>}
      {current && <WeatherCard data={current} unit={tempUnit} />}
      {forecast && <ForecastChart data={forecast} unit={tempUnit} />}
    </div>
  );
}

