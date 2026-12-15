// Uso: cd herramientas && npm i && node auditar.mjs ../prototipo salida.json   (o BASE=https://.../move-in-prototipo/ node auditar.mjs ../prototipo salida.json)
import puppeteer from 'puppeteer-core'; // npm i puppeteer-core (en herramientas/)
import fs from 'fs'; import path from 'path'; import http from 'http';
const [,, dir, out, only] = process.argv; const PORT = Number(process.env.PORT || 23491);
let BASE = process.env.BASE, srv;
const T = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ttf':'font/ttf','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.yaml':'text/yaml'};
if (!BASE) { srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dir, p); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, {'Content-Type': T[path.extname(f)] || 'application/octet-stream'}); r.end(b); } }); }).listen(PORT); BASE = `http://127.0.0.1:${PORT}/`; }
const host = new URL(BASE).host;
let pages = only ? only.split(',') : [...fs.readdirSync(dir).filter(f => f.endsWith('.html')), ...fs.readdirSync(path.join(dir, 'pantallas')).filter(f => f.endsWith('.html')).map(f => 'pantallas/' + f)].sort();
const b = await puppeteer.launch({executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage']});
const res = {};
for (const pgp of pages) { res[pgp] = {};
  for (const [vp, w, h, mob] of [['d', 1440, 900, false], ['m', 390, 844, true]]) {
    const ctx = await b.createBrowserContext(); const pg = await ctx.newPage(); await pg.setViewport({width: w, height: h, isMobile: mob, hasTouch: mob});
    const errs = [], bad = [], real = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console: ' + m.text().slice(0, 160)); });
    pg.on('response', r => { const u = r.url(); if (/fotos\/reales|FUENTES\.md/.test(u)) real.push(u); if (r.status() >= 400 && u.includes(host)) bad.push(r.status() + ' ' + u.replace(BASE, '')); });
    pg.on('requestfailed', r => { const u = r.url(); if (u.includes(host)) bad.push('fail ' + u.replace(BASE, '')); });
    try {
      await pg.goto(BASE + pgp, {waitUntil: 'domcontentloaded', timeout: 30000});
      await pg.evaluate(async () => { await Promise.race([Promise.all([...document.images].map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 3000))]); });
      await pg.evaluate(async () => { const height = document.documentElement.scrollHeight; const step = Math.max(700, Math.ceil(height / 20)); for (let y = 0; y < height; y += step) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } scrollTo(0, height); await new Promise(r => setTimeout(r, 200)); scrollTo(0, 0); });
      await new Promise(r => setTimeout(r, 900));
      res[pgp][vp] = await pg.evaluate(() => {
        const de = document.documentElement;
        const imgs = [...document.querySelectorAll('img')];
        const broken = imgs.filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map(i => i.getAttribute('src').slice(-60));
        const realImg = imgs.filter(i => /reales/.test(i.currentSrc || i.src)).length;
        return {hOverflow: de.scrollWidth - innerWidth, broken, realImg, textLen: document.body.innerText.length, title: document.title.slice(0, 50)};
      });
      Object.assign(res[pgp][vp], {errs: [...new Set(errs)], bad: [...new Set(bad)], real: [...new Set(real)]});
    } catch (e) { res[pgp][vp] = {fail: String(e).slice(0, 120), errs, bad}; }
    await ctx.close();
  }
  fs.writeFileSync(out, JSON.stringify(res, null, 1));
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
let s = {paginas: pages.length, vistas: 0, conErrJS: 0, conRecursoRoto: 0, imgsRotas: 0, desbordeMovil: 0, conFotoReal: 0, fallos: 0, vacias: 0};
const det = [];
for (const [p, v] of Object.entries(res)) for (const [k, r] of Object.entries(v)) { s.vistas++;
  if (r.fail) { s.fallos++; det.push(`${p} ${k} FALLO ${r.fail}`); continue; }
  if (r.errs.length) { s.conErrJS++; det.push(`${p} ${k} JS: ${r.errs.join(' | ')}`); }
  if (r.bad.length) { s.conRecursoRoto++; det.push(`${p} ${k} HTTP: ${r.bad.join(' | ')}`); }
  if (r.broken.length) { s.imgsRotas += r.broken.length; det.push(`${p} ${k} IMG: ${r.broken.join(' | ')}`); }
  if (k === 'm' && r.hOverflow > 1) { s.desbordeMovil++; det.push(`${p} m desborde ${r.hOverflow}px`); }
  if (r.real.length || r.realImg) { s.conFotoReal++; det.push(`${p} ${k} REAL ${r.real.join(' ')}`); }
  if (r.textLen < 40) { s.vacias++; det.push(`${p} ${k} casi vacía (${r.textLen} car.)`); }
}
console.log(JSON.stringify(s)); console.log(det.join('\n'));
await b.close(); if (srv) srv.close();
