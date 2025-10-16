import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import weatherRoutes from './routes/weather.js';

export function createHttpServer() {
  const app = express();
  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ ok: true, hasApiKey: Boolean(config.owmApiKey) }));
  app.use('/api/weather', weatherRoutes);

  return app;
}

