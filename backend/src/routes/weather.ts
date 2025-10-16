import { Router } from 'express';
import axios from 'axios';
import { OpenWeatherMapClient } from '../owmClient.js';

const router = Router();
const client = new OpenWeatherMapClient();

router.get('/current', async (req, res) => {
  try {
    const { city, lat, lon, units } = req.query as Record<string, string | undefined>;
    if (!city && !(lat && lon)) {
      return res.status(400).json({ error: 'Provide city or lat & lon' });
    }
    const u = (units as 'standard' | 'metric' | 'imperial') ?? 'metric';
    const data = city
      ? await client.getCurrentByCity(city, u)
      : await client.getCurrentByCoords({ lat: Number(lat), lon: Number(lon) }, u);
    return res.json(data);
  } catch (err: any) {
    if (axios.isAxiosError(err) && err.response) {
      const status = err.response.status || 500;
      const msg = (err.response.data as any)?.message || (err.response.data as any)?.error || err.message;
      return res.status(status).json({ error: msg ?? 'Upstream error' });
    }
    return res.status(500).json({ error: err?.message ?? 'Internal error' });
  }
});

router.get('/forecast', async (req, res) => {
  try {
    const { city, lat, lon, units } = req.query as Record<string, string | undefined>;
    if (!city && !(lat && lon)) {
      return res.status(400).json({ error: 'Provide city or lat & lon' });
    }
    const u = (units as 'standard' | 'metric' | 'imperial') ?? 'metric';
    const data = city
      ? await client.getForecastByCity(city, u)
      : await client.getForecastByCoords({ lat: Number(lat), lon: Number(lon) }, u);
    return res.json(data);
  } catch (err: any) {
    if (axios.isAxiosError(err) && err.response) {
      const status = err.response.status || 500;
      const msg = (err.response.data as any)?.message || (err.response.data as any)?.error || err.message;
      return res.status(status).json({ error: msg ?? 'Upstream error' });
    }
    return res.status(500).json({ error: err?.message ?? 'Internal error' });
  }
});

export default router;

