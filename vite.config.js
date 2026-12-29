import { defineConfig } from 'vite';
import { WebSocketServer } from 'ws';
import { withInviteMetadata } from './share-metadata.js';
import { handleIceConfigRequest } from './turn-config.js';

const rooms = new Map();
function configureSignaling(server) {
  const wss = new WebSocketServer({ noServer: true });
  server.httpServer.on('upgrade', (request, socket, head) => {
    if (!request.url?.startsWith('/signal')) return;
    wss.handleUpgrade(request, socket, head, client => wss.emit('connection', client, request));
  });
  wss.on('connection', socket => {
    let room;
    socket.on('message', raw => {
      let message;
      try { message = JSON.parse(raw.toString()); } catch { return; }
      if (message.type === 'keepalive') return;
      if (message.type === 'join') {
        const requestedRoom = String(message.room || '').slice(0, 100);
        const role = message.role === 'guest' ? 'guest' : 'host';
        if (!requestedRoom) return socket.close();
        const peers = rooms.get(requestedRoom) || new Set();
        const hostPresent = [...peers].some(peer => peer.roomRole === 'host');
        if (role === 'guest' && !hostPresent) {
          if ([...peers].some(peer => peer.roomRole === 'guest')) return socket.send(JSON.stringify({ type: 'full' }));
        }
        if (peers.size >= 2 || [...peers].some(peer => peer.roomRole === role)) return socket.send(JSON.stringify({ type: 'full' }));
        room = requestedRoom;
        socket.roomRole = role;
        peers.add(socket); rooms.set(requestedRoom, peers);
        if (role === 'guest' && !hostPresent) {
          socket.hostWaitTimer = setTimeout(() => {
            const currentPeers = rooms.get(requestedRoom);
            const hostArrived = [...(currentPeers || [])].some(peer => peer.roomRole === 'host');
            if (hostArrived || socket.readyState !== 1) return;
            socket.send(JSON.stringify({ type: 'unavailable' }), () => socket.close(1008, 'No active host'));
          }, 15_000);
        }
        if (role === 'host') for (const peer of peers) clearTimeout(peer.hostWaitTimer);
        socket.send(JSON.stringify({ type: 'joined', peerPresent: peers.size === 2 }));
        if (peers.size === 2) for (const peer of peers) if (peer !== socket && peer.readyState === 1) peer.send(JSON.stringify({ type: 'peer-joined' }));
        return;
      }
      const peers = rooms.get(room);
      if (!peers) return;
      for (const peer of peers) if (peer !== socket && peer.readyState === 1) peer.send(raw.toString());
    });
    socket.on('close', () => {
      clearTimeout(socket.hostWaitTimer);
      if (!room) return;
      const peers = rooms.get(room); peers?.delete(socket);
      if (peers?.size) for (const peer of peers) if (peer.readyState === 1) peer.send(JSON.stringify({ type: 'peer-left' }));
      else rooms.delete(room);
    });
  });
}
function signaling() {
  return {
    name: 'facetoear-signaling',
    configureServer(server) {
      server.middlewares.use('/ice-config', handleIceConfigRequest);
      configureSignaling(server);
    },
    configurePreviewServer(server) {
      server.middlewares.use('/ice-config', handleIceConfigRequest);
      configureSignaling(server);
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        const requestUrl = new URL(context.path, 'http://localhost');
        if (!requestUrl.searchParams.has('join')) return html;
        return withInviteMetadata(html, requestUrl.searchParams.get('lang') || 'en');
      },
    },
  };
}

export default defineConfig({
  plugins: [signaling()],
  server: {
    // LAN access is useful for patient-side UX review from a second computer.
    allowedHosts: ['192.168.1.146'],
    sourcemap: false,
  },
});
