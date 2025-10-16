export interface Coordinates {
  lat: number;
  lon: number;
}

export interface CachedValue<T> {
  value: T;
  expiresAt: number; // epoch ms
}

export interface CurrentWeatherRequest {
  city?: string;
  coordinates?: Coordinates;
  units?: 'metric' | 'imperial' | 'standard';
}

export interface ForecastRequest extends CurrentWeatherRequest {}

export interface BroadcastMessage<T = unknown> {
  type: 'weather:update' | 'forecast:update' | 'server:info' | 'error';
  payload: T;
}

