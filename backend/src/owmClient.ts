import axios from 'axios';
import { InMemoryCache } from './cache.js';
import { config } from './config.js';
import { Coordinates } from './types.js';

type Units = 'standard' | 'metric' | 'imperial';

export class OpenWeatherMapClient {
  private readonly baseUrl = 'https://api.openweathermap.org/data/2.5';
  private readonly cache: InMemoryCache;

  constructor(cache?: InMemoryCache) {
    this.cache = cache ?? new InMemoryCache(config.cacheTtlMs);
  }

  private cacheKey(prefix: string, params: Record<string, unknown>): string {
    return `${prefix}:${Object.entries(params)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([k, v]) => `${k}=${v}`)
      .join('&')}`;
  }

  async getCurrentByCity(city: string, units: Units = 'metric') {
    const key = this.cacheKey('weather-city', { city, units });
    const cached = this.cache.get(key);
    if (cached) return cached;
    const url = `${this.baseUrl}/weather`;
    const { data } = await axios.get(url, {
      params: { q: city, units, appid: config.owmApiKey }
    });
    this.cache.set(key, data);
    return data;
  }

  async getCurrentByCoords(coords: Coordinates, units: Units = 'metric') {
    const key = this.cacheKey('weather-coords', { lat: coords.lat, lon: coords.lon, units });
    const cached = this.cache.get(key);
    if (cached) return cached;
    const url = `${this.baseUrl}/weather`;
    const { data } = await axios.get(url, {
      params: { lat: coords.lat, lon: coords.lon, units, appid: config.owmApiKey }
    });
    this.cache.set(key, data);
    return data;
  }

  async getForecastByCity(city: string, units: Units = 'metric') {
    const key = this.cacheKey('forecast-city', { city, units });
    const cached = this.cache.get(key);
    if (cached) return cached;
    const url = `${this.baseUrl}/forecast`;
    const { data } = await axios.get(url, {
      params: { q: city, units, appid: config.owmApiKey }
    });
    this.cache.set(key, data);
    return data;
  }

  async getForecastByCoords(coords: Coordinates, units: Units = 'metric') {
    const key = this.cacheKey('forecast-coords', { lat: coords.lat, lon: coords.lon, units });
    const cached = this.cache.get(key);
    if (cached) return cached;
    const url = `${this.baseUrl}/forecast`;
    const { data } = await axios.get(url, {
      params: { lat: coords.lat, lon: coords.lon, units, appid: config.owmApiKey }
    });
    this.cache.set(key, data);
    return data;
  }
}

