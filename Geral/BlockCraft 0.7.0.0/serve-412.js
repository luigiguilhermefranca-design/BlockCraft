const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = __dirname;
const port = 412;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(root, safePath);

  if (!filePath.startsWith(root)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    res.writeHead(200, { 'Content-Type': types[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  });
});

const clients = new Map();
let nextClientId = 1;

function encodeWsFrame(payload) {
  const data = Buffer.from(payload);
  const len = data.length;
  let header;
  if (len < 126) {
    header = Buffer.from([0x81, len]);
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, data]);
}

function decodeWsFrames(buffer) {
  const messages = [];
  let offset = 0;
  while (offset + 2 <= buffer.length) {
    const first = buffer[offset++];
    const second = buffer[offset++];
    const opcode = first & 0x0f;
    const masked = (second & 0x80) !== 0;
    let length = second & 0x7f;
    if (length === 126) {
      if (offset + 2 > buffer.length) break;
      length = buffer.readUInt16BE(offset);
      offset += 2;
    } else if (length === 127) {
      if (offset + 8 > buffer.length) break;
      length = Number(buffer.readBigUInt64BE(offset));
      offset += 8;
    }
    if (!masked || offset + 4 + length > buffer.length) break;
    const mask = buffer.slice(offset, offset + 4);
    offset += 4;
    const payload = buffer.slice(offset, offset + length);
    offset += length;
    for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i % 4];
    if (opcode === 0x8) messages.push({ close: true });
    if (opcode === 0x1) messages.push({ text: payload.toString('utf8') });
  }
  return messages;
}

function send(client, data) {
  if (!client.socket.destroyed) client.socket.write(encodeWsFrame(JSON.stringify(data)));
}

function broadcast(data, exceptId = null) {
  for (const [id, client] of clients) {
    if (id !== exceptId) send(client, data);
  }
}

function snapshotPlayers(exceptId) {
  return [...clients.entries()]
    .filter(([id]) => id !== exceptId)
    .map(([id, client]) => ({ id, nick: client.nick, state: client.state, world: client.world }));
}

function snapshotPresence() {
  return [...clients.values()].map((client) => ({
    id: client.id,
    nick: client.nick,
    world: client.world || null,
    state: client.state || null
  }));
}

function findClientByNick(nick) {
  const wanted = String(nick || '').trim().toLowerCase();
  if (!wanted) return null;
  return [...clients.values()].find((client) => client.nick.toLowerCase() === wanted) || null;
}

function broadcastPresence() {
  broadcast({ type: 'presence', players: snapshotPresence() }, null);
}

server.on('upgrade', (req, socket) => {
  if (req.url !== '/mp') {
    socket.destroy();
    return;
  }

  const key = req.headers['sec-websocket-key'];
  if (!key) {
    socket.destroy();
    return;
  }

  const accept = crypto
    .createHash('sha1')
    .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
    .digest('base64');

  socket.write([
    'HTTP/1.1 101 Switching Protocols',
    'Upgrade: websocket',
    'Connection: Upgrade',
    `Sec-WebSocket-Accept: ${accept}`,
    '',
    ''
  ].join('\r\n'));

  const id = String(nextClientId++);
  const client = { id, socket, nick: `Player${id}`, email: '', state: null, world: null };
  clients.set(id, client);

  socket.on('data', (buffer) => {
    for (const msg of decodeWsFrames(buffer)) {
      if (msg.close) {
        socket.destroy();
        return;
      }
      if (!msg.text) continue;
      let data;
      try { data = JSON.parse(msg.text); } catch { continue; }
      if (data.type === 'hello') {
        const requestedNick = String(data.nick || client.nick).slice(0, 24);
        const nickInUse = [...clients.values()].some(other =>
          other !== client &&
          other.nick &&
          other.nick.toLowerCase() === requestedNick.toLowerCase()
        );
        if (nickInUse) {
          send(client, { type: 'login_error', message: 'Desculpe, esse playernick já está em uso, tente outro nome' });
          socket.destroy();
          return;
        }
        client.nick = requestedNick;
        client.email = String(data.email || '').slice(0, 80);
        client.world = data.world || null;
        send(client, { type: 'welcome', id, seed: 12345, players: snapshotPlayers(id) });
        broadcast({ type: 'join', id, nick: client.nick, state: client.state }, id);
        broadcastPresence();
      } else if (data.type === 'state') {
        client.state = data.state;
        if (data.world) client.world = data.world;
        broadcast({ type: 'state', id, nick: client.nick, state: client.state, world: client.world }, id);
      } else if (data.type === 'chat') {
        broadcast({ type: 'chat', id, nick: client.nick, text: String(data.text || '').slice(0, 120) }, null);
      } else if (data.type === 'presence_request') {
        send(client, { type: 'presence', players: snapshotPresence() });
      } else if (data.type === 'friend_request') {
        const target = findClientByNick(data.toNick);
        if (!target) {
          send(client, { type: 'friend_result', ok: false, message: 'Esse jogador nao esta online agora.' });
          continue;
        }
        if (target.id === client.id) {
          send(client, { type: 'friend_result', ok: false, message: 'Voce nao pode adicionar voce mesmo.' });
          continue;
        }
        send(target, {
          type: 'friend_request',
          fromNick: client.nick,
          fromEmail: client.email,
          message: `${client.nick} quer tornar seu amigo`
        });
        send(client, { type: 'friend_result', ok: true, message: 'Convite de amizade enviado.' });
      } else if (data.type === 'friend_response') {
        const target = findClientByNick(data.toNick);
        if (target) {
          send(target, {
            type: 'friend_response',
            fromNick: client.nick,
            fromEmail: client.email,
            accepted: !!data.accepted
          });
        }
      }
    }
  });

  socket.on('close', () => {
    clients.delete(id);
    broadcast({ type: 'leave', id });
    broadcastPresence();
  });

  socket.on('error', () => {
    clients.delete(id);
    broadcast({ type: 'leave', id });
    broadcastPresence();
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`BlockCraft server running at http://0.0.0.0:${port}/`);
});
