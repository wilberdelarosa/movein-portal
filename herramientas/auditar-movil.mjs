// Auditoría solo móvil (360 y 390 px): desborde y quién lo causa, controles táctiles pequeños,
// texto diminuto, errores JS y recursos rotos.
// Uso: node auditar-movil.mjs ../prototipo salida.json [pantallas/MX-SCR-101.html,...]
import puppeteer from 'puppeteer-core';
import fs from 'fs'; import path from 'path'; import http from 'http';
const [,, dir, out, only] = process.argv; const PORT = Number(process.env.PORT || 23492);
const T = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ttf':'font/ttf','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.yaml':'text/yaml'};
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dir, p); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, {'Content-Type': T[path.extname(f)] || 'application/octet-stream'}); r.end(b); } }); }).listen(PORT);
const BASE = `http://127.0.0.1:${PORT}/`;
const pages = only ? only.split(',') : fs.readdirSync(path.join(dir, 'pantallas')).filter(f => f.endsWith('.html')).map(f => 'pantallas/' + f).sort();
const b = await puppeteer.launch({executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--no-sandbox', '--disable-gpu']});
const res = {};
for (const pgp of pages) { res[pgp] = {};
  for (const w of [360, 390]) {
    const ctx = await b.createBrowserContext(); const pg = await ctx.newPage(); await pg.setViewport({width: w, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1});
    const errs = [], bad = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console: ' + m.text().slice(0, 160)); });
    pg.on('response', r => { const u = r.url(); if (r.status() >= 400 && u.startsWith(BASE)) bad.push(r.status() + ' ' + u.replace(BASE, '')); });
    try {
      await pg.goto(BASE + pgp, {waitUntil: 'domcontentloaded', timeout: 30000});
      await new Promise(r => setTimeout(r, 1200));
      res[pgp][w] = await pg.evaluate(() => {
        const de = document.documentElement, W = innerWidth;
        const desc = el => (el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '')).slice(0, 70);
        const vis = el => { const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
        const inScroller = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(s.overflowX)) return true; } return false; };
        const over = [];
        for (const el of document.body.querySelectorAll('*')) { if (!vis(el)) continue; const r = el.getBoundingClientRect(); if (r.right > W + 1 && !inScroller(el) && getComputedStyle(el).position !== 'fixed') over.push(desc(el) + ' →' + Math.round(r.right - W)); }
        const small = [];
        for (const el of document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=tab],summary')) { if (!vis(el)) continue; if (el.closest('.leaflet-control-attribution,.leaflet-container')) continue; const r = el.getBoundingClientRect(); const s = getComputedStyle(el); if (s.display === 'inline' && el.tagName === 'A' && el.closest('p,li')) continue; if (r.height < 32 || r.width < 24) small.push(desc(el) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' «' + (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 20) + '»'); }
        const tiny = new Set();
        for (const el of document.body.querySelectorAll('*')) { if (!vis(el) || el.closest('.leaflet-container')) continue; const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!own) continue; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 11.5) tiny.add(desc(el) + ' ' + fs + 'px'); }
        return {hOverflow: de.scrollWidth - W, over: over.slice(0, 8), small: small.slice(0, 40), nSmall: small.length, tiny: [...tiny].slice(0, 20), nTiny: tiny.size};
      });
      Object.assign(res[pgp][w], {errs: [...new Set(errs)], bad: [...new Set(bad)]});
    } catch (e) { res[pgp][w] = {fail: String(e).slice(0, 120)}; }
    await ctx.close();
  }
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
let s = {paginas: pages.length, errJS: 0, rotos: 0, desborde: 0, conSmall: 0, small: 0, conTiny: 0};
for (const [p, v] of Object.entries(res)) for (const [w, r] of Object.entries(v)) {
  if (r.fail) { console.log(p, w, 'FALLO', r.fail); continue; }
  if (r.errs.length) { s.errJS++; console.log(p, w, 'JS', r.errs.join(' | ')); }
  if (r.bad.length) { s.rotos++; console.log(p, w, 'HTTP', r.bad.join(' | ')); }
  if (r.hOverflow > 1 || r.over.length) { s.desborde++; console.log(p, w, 'desborde', r.hOverflow, r.over.join(', ')); }
  if (r.nSmall) { s.conSmall++; s.small += r.nSmall; }
  if (r.nTiny) s.conTiny++;
}
console.log(JSON.stringify(s));
await b.close(); srv.close();
