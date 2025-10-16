import http from 'http';
import { createHttpServer } from './server.js';
import { attachWebSocketServer } from './ws.js';
import { config } from './config.js';

const app = createHttpServer();
const server = http.createServer(app);
attachWebSocketServer(server);

server.listen(config.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${config.port}`);
});

