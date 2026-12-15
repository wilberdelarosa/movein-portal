// Prueba local aislada: DATABASE_URL_TEST (localhost, base *_test, permiso CREATEDB) y CHROME.
import {createRequire} from 'node:module';
import {randomUUID} from 'node:crypto';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import puppeteer from 'puppeteer-core';
import {crearServidor} from '../servidor/src/server.js';
const {Pool}=createRequire(new URL('../servidor/package.json',import.meta.url))('pg');
const dsn=process.env.DATABASE_URL_TEST;
if(!dsn || !process.env.CHROME) throw Error('Definir DATABASE_URL_TEST y CHROME');
const u=new URL(dsn);
if(!['postgres:','postgresql:'].includes(u.protocol)||!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||!u.pathname.slice(1).endsWith('_test')) throw Error('Se requiere base local terminada en _test');
const name='movein_e2e_'+randomUUID().replaceAll('-',''), admin=new Pool({connectionString:dsn});
let pool, api, web, browser, created=false;
const listen=(s,p)=>new Promise((resolve,reject)=>{s.once('error',reject);s.listen(p,'127.0.0.1',resolve)});
const close=s=>s?.listening?new Promise(resolve=>s.close(resolve)):Promise.resolve();
try {
 await admin.query(`CREATE DATABASE "${name}"`);created=true;u.pathname='/'+name;pool=new Pool({connectionString:u.toString()});
 for(const f of ['002-propuesta-a1.sql','003-fixtures-solo-prueba.sql']) await pool.query(await fs.readFile(new URL('../servidor/sql/'+f,import.meta.url),'utf8'));
 api=crearServidor(pool,{canonicoDev:true});await listen(api,3001);
 const root=fileURLToPath(new URL('../prototipo/',import.meta.url));const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.ttf':'font/ttf','.webp':'image/webp','.png':'image/png'};
 web=http.createServer(async(q,r)=>{try{const n=decodeURIComponent(new URL(q.url,'http://localhost').pathname),f=path.resolve(root,'.'+n);if(!f.startsWith(root)) throw Error();const b=await fs.readFile(f);r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});await listen(web,8000);
 browser=await puppeteer.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});const page=await browser.newPage();
 const open=async(n,dev=true)=>{await page.goto(`http://127.0.0.1:8000/pantallas/MX-SCR-${n}.html?id=MI-1001${dev?'&dev-api=1':''}`,{waitUntil:'domcontentloaded'});await page.waitForSelector(n==='112'?'#vi-f112':'#vi-f113')};
 const fill=async()=>{for(const [sel,val] of [['#vi-n','Persona Ejemplo'],['#vi-c','persona@ejemplo.com'],['#vi-t','+525500000000']]){await page.$eval(sel,e=>e.value='');await page.type(sel,val)}await page.$eval('#vi-ok',e=>{if(!e.checked)e.click()})};
 const counts=async()=>(await pool.query('select (select count(*)::int from movein.lead) l,(select count(*)::int from movein.visita) v,(select count(*)::int from movein.outbox_evento) o')).rows[0];
 await open('112');await fill();await Promise.all([page.waitForNavigation(),page.$eval('#vi-f112',f=>{f.requestSubmit();f.requestSubmit()})]);assert.match(page.url(),/MX-SCR-114/);assert.deepEqual(await counts(),{l:1,v:0,o:2});
 await open('113');await page.waitForSelector('[data-day]:not([disabled])');await page.click('[data-day]:not([disabled])');await page.click('[data-h]:not([disabled])');await fill();await Promise.all([page.waitForNavigation(),page.click('#vi-go')]);assert.match(page.url(),/MX-SCR-114/);assert.deepEqual(await counts(),{l:2,v:1,o:5});
 await open('112',false);await fill();await Promise.all([page.waitForNavigation(),page.$eval('#vi-f112',f=>f.requestSubmit())]);assert.deepEqual(await counts(),{l:2,v:1,o:5});
 await close(api);await open('112');await fill();await page.$eval('#vi-f112',f=>f.requestSubmit());await new Promise(r=>setTimeout(r,1000));assert.match(page.url(),/MX-SCR-112/);assert.equal(await page.$eval('#vi-n',e=>e.value),'Persona Ejemplo');assert.deepEqual(await counts(),{l:2,v:1,o:5});
 console.log('E2E aprobado: interés, visita, doble envío, demostración y error de red.');
} finally {if(browser)await browser.close();await close(web);await close(api);if(pool)await pool.end();if(created)await admin.query(`DROP DATABASE "${name}"`);await admin.end()}
