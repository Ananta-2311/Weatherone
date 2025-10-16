import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: Number(process.env.PORT ?? 4000),
  owmApiKey: process.env.OWM_API_KEY ?? '',
  cacheTtlMs: Number(process.env.CACHE_TTL_MS ?? 60_000),
  corsOrigin: process.env.CORS_ORIGIN ?? '*',
  realtimeBroadcastIntervalMs: Number(process.env.BROADCAST_INTERVAL_MS ?? 1_000)
};

if (!config.owmApiKey) {
  // eslint-disable-next-line no-console
  console.warn('Warning: OWM_API_KEY is not set. API calls will fail.');
}

