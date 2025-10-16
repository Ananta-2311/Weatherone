export function createWeatherSocket(base = 'ws://localhost:4000/ws') {
  const socket = new WebSocket(base);
  let isOpen = false;
  const queue: string[] = [];

  socket.addEventListener('open', () => {
    isOpen = true;
    while (queue.length) {
      const msg = queue.shift()!;
      socket.send(msg);
    }
  });

  function safeSend(payload: unknown) {
    const msg = JSON.stringify(payload);
    if (isOpen && socket.readyState === WebSocket.OPEN) {
      socket.send(msg);
    } else {
      queue.push(msg);
    }
  }

  function subscribe(city: string, units: 'metric' | 'imperial' = 'metric') {
    safeSend({ type: 'subscribe', payload: { city, units } });
  }

  return { socket, subscribe };
}

