// Uso: node capturas.mjs <dir_prototipo> <dir_salida> <lista.json>  lista: [{id, archivo, ancho, alto, estado}]
import puppeteer from 'puppeteer-core';
import fs from 'fs'; import path from 'path'; import http from 'http';
const [,, dir, out, listaF] = process.argv;
const lista = JSON.parse(fs.readFileSync(listaF, 'utf8'));
const tipos = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json','.ttf':'font/ttf','.woff2':'font/woff2','.webp':'image/webp'};
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(dir, p); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, {'Content-Type': tipos[path.extname(f)] || 'application/octet-stream'}); r.end(b); } }); }).listen(Number(process.env.PORT||8765));
const lanzar = () => puppeteer.launch({executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage']});
let b = await lanzar();
fs.mkdirSync(out, {recursive: true});
for (const it of lista) {
  let pg; try { pg = await b.newPage(); } catch (e) { b = await lanzar(); pg = await b.newPage(); }
   await pg.setViewport({width: it.ancho || 1440, height: it.alto || 900, deviceScaleFactor: it.escala || 1.5});
  const qs = ['captura=1', it.estado ? 'estado=' + it.estado : '', it.q || ''].filter(Boolean).join('&'); const url = `http://127.0.0.1:${process.env.PORT||8765}/${it.archivo}?${qs}`;
  try { await pg.goto(url, {waitUntil: 'networkidle2', timeout: 45000}); } catch (e) { console.error('timeout', it.id); }
  await new Promise(r => setTimeout(r, 1800));
  let opts = {path: path.join(out, `${it.salida || it.id}.png`)};
  if (it.completa) { const h = await pg.evaluate(() => document.documentElement.scrollHeight); const H = Math.min(h, it.maxAlto || 4000); await pg.setViewport({width: it.ancho || 1440, height: H, deviceScaleFactor: it.escala || 1.5}); await new Promise(r => setTimeout(r, 600)); }
  try { await pg.screenshot(opts); console.log('ok', it.salida || it.id, url); await pg.close(); }
  catch (e) { console.error('FALLO', it.salida || it.id, String(e).slice(0, 120)); try { await b.close(); } catch {} b = await lanzar(); }
}
await b.close(); srv.close();
