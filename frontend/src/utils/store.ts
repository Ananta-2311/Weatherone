import axios from 'axios';
import { create } from 'zustand';

type Units = 'metric' | 'imperial';

interface WeatherState {
  city: string;
  status: 'idle' | 'loading' | 'error' | 'success';
  error?: string;
  current?: any;
  forecast?: any;
  setCity: (city: string) => void;
  fetchCurrent: (opts: { city: string; units: Units }) => Promise<void>;
  fetchForecast: (opts: { city: string; units: Units }) => Promise<void>;
}

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:4000';

export const useWeatherStore = create<WeatherState>((set) => ({
  city: 'San Francisco',
  status: 'idle',
  setCity: (city) => set({ city }),
  async fetchCurrent({ city, units }) {
    set({ status: 'loading', error: undefined });
    try {
      const { data } = await axios.get(`${API_BASE}/api/weather/current`, { params: { city, units } });
      set({ current: data, status: 'success' });
    } catch (e: any) {
      set({ status: 'error', error: e?.message ?? 'Failed to load current weather' });
    }
  },
  async fetchForecast({ city, units }) {
    try {
      const { data } = await axios.get(`${API_BASE}/api/weather/forecast`, { params: { city, units } });
      set({ forecast: data });
    } catch (e: any) {
      set({ status: 'error', error: e?.message ?? 'Failed to load forecast' });
    }
  }
}));

