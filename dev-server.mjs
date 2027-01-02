import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const apiRoutes = {
  '/api/health': () => import('./api/health.js'),
  '/api/menu': () => import('./api/menu.js'),
  '/api/orders': () => import('./api/orders.js'),
  '/api/bookings': () => import('./api/bookings.js'),
  '/api/reviews': () => import('./api/reviews.js')
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);

  if (url.pathname.startsWith('/api/')) {
    const loader = apiRoutes[url.pathname];
    if (!loader) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'Not found' }));
      return;
    }
    try {
      const mod = await loader();
      const method = (req.method || 'GET').toUpperCase();
      const handler = mod[method];
      if (!handler) {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
        return;
      }
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = chunks.length ? Buffer.concat(chunks) : undefined;
      const webReq = new Request(url.toString(), {
        method,
        headers: Object.entries(req.headers).filter(([, v]) => typeof v === 'string'),
        body: method === 'GET' || method === 'HEAD' ? undefined : body
      });
      const webRes = await handler(webReq);
      res.writeHead(webRes.status, Object.fromEntries(webRes.headers.entries()));
      const buf = Buffer.from(await webRes.arrayBuffer());
      res.end(buf);
    } catch (err) {
      console.error(err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'Internal server error' }));
    }
    return;
  }

  let filePath = path.normalize(path.join(__dirname, url.pathname === '/' ? 'index.html' : url.pathname));
  if (!filePath.startsWith(__dirname) || filePath.includes(`${path.sep}api${path.sep}`)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  const hasExt = path.extname(url.pathname).length > 0;
  if (!hasExt || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(__dirname, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Zuzuki Cafe running at http://127.0.0.1:${PORT}`);
});
