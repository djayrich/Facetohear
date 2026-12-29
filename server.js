import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { WebSocketServer, WebSocket } from 'ws';
import { withInviteMetadata } from './share-metadata.js';
import { handleIceConfigRequest } from './turn-config.js';

const distRoot = resolve('dist');
const rooms = new Map();
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
};

const server = createServer((request, response) => {
  if (new URL(request.url, 'http://localhost').pathname === '/ice-config') {
    handleIceConfigRequest(request, response);
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }

  const requestedFile = resolve(distRoot, `.${pathname}`);
  const isInsideDist = requestedFile === distRoot || requestedFile.startsWith(`${distRoot}${sep}`);
  const file = isInsideDist && existsSync(requestedFile) && statSync(requestedFile).isFile()
    ? requestedFile
    : resolve(distRoot, 'index.html');
  const requestUrl = new URL(request.url, 'http://localhost');

  if (!existsSync(file)) {
    response.writeHead(503, { 'content-type': 'text/plain; charset=utf-8' }).end('App build is missing');
    return;
  }

  response.writeHead(200, {
    'content-type': mimeTypes[extname(file)] || 'application/octet-stream',
    'cache-control': extname(file) === '.html' ? 'no-cache' : 'public, max-age=3600',
    'x-content-type-options': 'nosniff',
  });
  if (file === resolve(distRoot, 'index.html') && requestUrl.searchParams.has('join')) {
    const html = readFileSync(file, 'utf8');
    response.end(withInviteMetadata(html, requestUrl.searchParams.get('lang') || 'en'));
    return;
  }
  createReadStream(file).pipe(response);
});

const wss = new WebSocketServer({ noServer: true, maxPayload: 1024 * 1024 });
server.on('upgrade', (request, socket, head) => {
  let pathname;
  try { pathname = new URL(request.url, 'http://localhost').pathname; } catch { socket.destroy(); return; }
  if (pathname !== '/signal') { socket.destroy(); return; }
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
      if (!requestedRoom) return socket.close(1008, 'Room required');

      const peers = rooms.get(requestedRoom) || new Set();
      const hostPresent = [...peers].some(peer => peer.roomRole === 'host');
      if (role === 'guest' && !hostPresent) {
        // Allow a host that is still waking up on Render to join the same room.
        if ([...peers].some(peer => peer.roomRole === 'guest')) {
          socket.send(JSON.stringify({ type: 'full' }));
          return;
        }
      }
      if (peers.size >= 2 || [...peers].some(peer => peer.roomRole === role)) {
        socket.send(JSON.stringify({ type: 'full' }));
        return;
      }

      room = requestedRoom;
      socket.roomRole = role;
      peers.add(socket);
      rooms.set(requestedRoom, peers);
      if (role === 'guest' && !hostPresent) {
        socket.hostWaitTimer = setTimeout(() => {
          const currentPeers = rooms.get(requestedRoom);
          const hostArrived = [...(currentPeers || [])].some(peer => peer.roomRole === 'host');
          if (hostArrived || socket.readyState !== WebSocket.OPEN) return;
          socket.send(JSON.stringify({ type: 'unavailable' }), () => socket.close(1008, 'No active host'));
        }, 15_000);
      }
      if (role === 'host') for (const peer of peers) clearTimeout(peer.hostWaitTimer);
      socket.send(JSON.stringify({ type: 'joined', peerPresent: peers.size === 2 }));
      if (peers.size === 2) {
        for (const peer of peers) {
          if (peer !== socket && peer.readyState === WebSocket.OPEN) peer.send(JSON.stringify({ type: 'peer-joined' }));
        }
      }
      return;
    }

    if (!room) return;
    for (const peer of rooms.get(room) || []) {
      if (peer !== socket && peer.readyState === WebSocket.OPEN) peer.send(raw.toString());
    }
  });

  socket.on('close', () => {
    clearTimeout(socket.hostWaitTimer);
    if (!room) return;
    const peers = rooms.get(room);
    if (!peers) return;
    peers.delete(socket);
    if (peers.size === 0) {
      rooms.delete(room);
      return;
    }
    for (const peer of peers) {
      if (peer.readyState === WebSocket.OPEN) peer.send(JSON.stringify({ type: 'peer-left' }));
    }
  });
});

const port = Number(process.env.PORT) || 5173;
server.listen(port, '0.0.0.0', () => console.log(`Facetoear listening on ${port}`));
