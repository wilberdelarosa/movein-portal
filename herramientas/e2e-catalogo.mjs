// Solo para base local *_test y datos ficticios; requiere CREATEDB y Chrome.
import {createRequire} from 'node:module'; import {randomUUID} from 'node:crypto';
import assert from 'node:assert/strict'; import http from 'node:http'; import fs from 'node:fs/promises';
import os from 'node:os'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import puppeteer from 'puppeteer-core'; import {crearServidor} from '../servidor/src/server.js';
const {Pool}=createRequire(new URL('../servidor/package.json',import.meta.url))('pg');
const u=new URL(process.env.DATABASE_URL_TEST||'invalid:');
if(!['postgres:','postgresql:'].includes(u.protocol)||!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||!u.pathname.slice(1).endsWith('_test')||!process.env.CHROME)throw Error('Se requiere DATABASE_URL_TEST local *_test y CHROME');
const name='movein_cat_e2e_'+randomUUID().replaceAll('-',''), admin=new Pool({connectionString:u.toString()});
let pool,api,web,browser,root,created=false;
const listen=(s,p)=>new Promise((ok,fail)=>{s.once('error',fail);s.listen(p,'127.0.0.1',ok)});
const close=s=>s?.listening?new Promise(r=>s.close(r)):Promise.resolve();
try{
 await admin.query(`CREATE DATABASE "${name}"`);created=true;u.pathname='/'+name;pool=new Pool({connectionString:u.toString()});
 for(const f of ['002-propuesta-a1.sql','003-fixtures-solo-prueba.sql'])await pool.query(await fs.readFile(new URL('../servidor/sql/'+f,import.meta.url),'utf8'));
 root=await fs.mkdtemp(path.join(os.tmpdir(),'movein-cat-e2e-'));
 await fs.copyFile(new URL('../prototipo/assets/fotos/libres/cocina-01.jpg',import.meta.url),path.join(root,'foto.jpg'));
 await pool.query(`INSERT INTO movein.zona(id,pais_id,tipo,slug,centro_lat,centro_lng) VALUES('40000000-0000-4000-8000-000000000001','10000000-0000-4000-8000-000000000001','zona','ejemplo',19,-99);
 UPDATE movein.propiedad SET estado_publicacion='publicada',zona_id='40000000-0000-4000-8000-000000000001',lat=19,lng=-99,precio=500,recamaras=1,banos=1,m2_construidos=60,publicada_en=now() WHERE codigo='MI-1001';
  INSERT INTO movein.medio(id,tipo,estado,almacenamiento_clave,nombre_original,mime,bytes,sha256) VALUES('50000000-0000-4000-8000-000000000001','foto','listo','foto.jpg','foto.jpg','image/jpeg',4,repeat('0',64));
 INSERT INTO movein.propiedad_medio(propiedad_id,medio_id) VALUES('20000000-0000-4000-8000-000000000001','50000000-0000-4000-8000-000000000001');`);
 api=crearServidor(pool,{canonicoDev:true,raizMedios:root});await listen(api,3001);
 const site=fileURLToPath(new URL('../prototipo/',import.meta.url));const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.ttf':'font/ttf','.jpg':'image/jpeg','.png':'image/png'};
 web=http.createServer(async(q,r)=>{try{const n=decodeURIComponent(new URL(q.url,'http://localhost').pathname),f=path.resolve(site,'.'+n);if(!f.startsWith(site))throw Error();const b=await fs.readFile(f);r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});await listen(web,8000);
 browser=await puppeteer.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});const p=await browser.newPage();
 await p.goto('http://127.0.0.1:8000/pantallas/MX-SCR-103.html?catalogo-dev=1&pais=MX');await p.waitForSelector('#cat-grid a');assert.match(await p.$eval('#cat-grid',e=>e.innerText),/Propiedad pública/);
 await p.waitForFunction(()=>document.querySelector('#cat-grid img')?.naturalWidth>0);await Promise.all([p.waitForNavigation(),p.click('#cat-grid a')]);await p.waitForFunction(()=>document.querySelector('h1')?.textContent==='Propiedad pública');await p.waitForFunction(()=>document.querySelector('#dev-foto')?.naturalWidth>0);
 await Promise.all([p.waitForNavigation(),p.click('.fi-back')]);assert.match(p.url(),/pais=MX/);await p.waitForSelector('#cat-grid a');
 await p.select('[name="operacion"]','renta');await Promise.all([p.waitForNavigation(),p.click('#cat-f button')]);await p.waitForFunction(()=>!document.querySelector('#cat-status').textContent.includes('Cargando'));assert.equal(await p.$$('#cat-grid a').then(a=>a.length),0);
 await p.goto('http://127.0.0.1:8000/pantallas/MX-SCR-107.html?catalogo-dev=1&id=MI-9999');await p.waitForFunction(()=>document.querySelector('h1')?.textContent==='Propiedad no encontrada');
 console.log('E2E catálogo aprobado: listado, imagen, detalle, retorno, filtro y 404.');
}finally{if(browser)await browser.close();await close(web);await close(api);if(pool)await pool.end();if(created)await admin.query(`DROP DATABASE "${name}"`);await admin.end();if(root)await fs.rm(root,{recursive:true,force:true})}
