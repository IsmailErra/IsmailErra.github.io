import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { spawnSync } from 'node:child_process';

const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const directory = path.join(root, 'dist');
const preview = process.argv.includes('--preview');
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const prefix = process.env.PREVIEW_BASE || '/';
const mime = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8' };
function build() {
  const result = spawnSync(process.execPath, ['scripts/build.mjs'], { cwd:root, stdio:'inherit', env:process.env });
  if (result.status !== 0) throw new Error('Build failed');
}
if (!preview) build();
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${host}:${port}`);
    if (!url.pathname.startsWith(prefix)) { res.writeHead(404); res.end('Not found'); return; }
    const requested = decodeURIComponent(url.pathname.slice(prefix.length));
    let filename = path.resolve(directory, requested || '.');
    if (filename !== directory && !filename.startsWith(directory + path.sep)) { res.writeHead(403); res.end('Forbidden'); return; }
    let info = await stat(filename).catch(() => null);
    if (info?.isDirectory()) {
      if (!url.pathname.endsWith('/')) { res.writeHead(301, { Location: url.pathname + '/' + url.search }); res.end(); return; }
      filename = path.join(filename, 'index.html'); info = await stat(filename).catch(() => null);
    }
    let statusCode = 200;
    if (!info?.isFile()) { filename = path.join(directory, '404.html'); statusCode = 404; }
    const data = await readFile(filename);
    res.writeHead(statusCode, { 'Content-Type':mime[path.extname(filename)] || 'application/octet-stream', 'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'strict-origin-when-cross-origin', 'Cache-Control':preview ? 'no-cache' : 'no-store' });
    if (req.method === 'HEAD') res.end(); else res.end(data);
  } catch { res.writeHead(400); res.end('Bad request'); }
});
server.listen(port, host, () => {
  const address=server.address();
  const actualPort=typeof address==='object' ? address.port : port;
  console.log(`Local: http://${host}:${actualPort}${prefix}\n${preview ? 'Production preview' : 'Development server · source changes rebuild dist; refresh the browser'}`);
});
let timer;
const watchers = [];
if (!preview) {
  for (const dir of ['src','public']) watchers.push(watch(path.join(root,dir), {recursive:true}, () => {
    clearTimeout(timer);timer=setTimeout(() => { try { build(); } catch(error) { console.error(error.message); } },150);
  }));
}
function stop(){clearTimeout(timer);watchers.forEach((w)=>w.close());server.close(()=>process.exit(0));}
process.on('SIGINT',stop);process.on('SIGTERM',stop);
