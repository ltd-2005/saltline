// node serve.mjs <dir> <port>  — serves <dir> at /saltline/, gzip like GitHub Pages
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const [dir, port] = process.argv.slice(2);
const T = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.jpg':'image/jpeg', '.webp':'image/webp', '.avif':'image/avif', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.glb':'model/gltf-binary', '.json':'application/json' };
http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]);
  if (!u.startsWith('/saltline/')) { res.writeHead(404); return res.end(); }
  let f = path.join(dir, u.slice('/saltline/'.length));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end('nf'); }
  const ext = path.extname(f); const type = T[ext] || 'application/octet-stream';
  const h = { 'content-type': type, 'cache-control': 'max-age=600', date: new Date().toUTCString() };
  const data = fs.readFileSync(f);
  if (/text|javascript|svg|json/.test(type) && /gzip/.test(req.headers['accept-encoding']||'')) { h['content-encoding']='gzip'; res.writeHead(200,h); return res.end(zlib.gzipSync(data)); }
  res.writeHead(200, h); res.end(data);
}).listen(+port);
