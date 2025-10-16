import { Server as HttpServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { config } from './config.js';
import { OpenWeatherMapClient } from './owmClient.js';

export function attachWebSocketServer(server: HttpServer) {
  const wss = new WebSocketServer({ server, path: '/ws' });
  const client = new OpenWeatherMapClient();

  wss.on('connection', (socket: WebSocket) => {
    socket.send(JSON.stringify({ type: 'server:info', payload: { message: 'Connected' } }));

    let city: string | undefined;
    let units: 'standard' | 'metric' | 'imperial' = 'metric';

    const interval = setInterval(async () => {
      if (!city) return;
      try {
        const data = await client.getCurrentByCity(city, units);
        socket.send(JSON.stringify({ type: 'weather:update', payload: data }));
      } catch (e: any) {
        socket.send(JSON.stringify({ type: 'error', payload: { message: e?.message ?? 'Update failed' } }));
      }
    }, config.realtimeBroadcastIntervalMs);

    socket.on('message', async (raw: Buffer) => {
      try {
        const msg = JSON.parse(raw.toString());
        if (msg.type === 'subscribe' && msg.payload?.city) {
          city = String(msg.payload.city);
          units = (msg.payload.units as typeof units) ?? 'metric';
          const data = await client.getCurrentByCity(city, units);
          socket.send(JSON.stringify({ type: 'weather:update', payload: data }));
        }
      } catch {
        socket.send(JSON.stringify({ type: 'error', payload: { message: 'Invalid message' } }));
      }
    });

    socket.on('close', () => {
      clearInterval(interval);
    });
  });

  return wss;
}

