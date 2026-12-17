import test from 'node:test';import assert from 'node:assert/strict';import http from 'node:http';import {mkdtemp,writeFile,symlink,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
import {atenderMedio} from '../src/medios-publicos.js';
const id='20000000-0000-4000-8000-000000000001';
test('sirve solo fotos autorizadas y bloquea rutas y MIME no permitidos',async()=>{
 const root=await mkdtemp(path.join(os.tmpdir(),'movein-medios-')),out=await mkdtemp(path.join(os.tmpdir(),'movein-fuera-'));let row={almacenamiento_clave:'foto.jpg',mime:'image/jpeg'},sql;
 await writeFile(path.join(root,'foto.jpg'),'foto');await writeFile(path.join(out,'secreto'),'privado');
 const pool={query:async(s,args)=>{sql=s;assert.deepEqual(args,[id]);return {rows:row?[row]:[]}}};
 const server=http.createServer(async(req,res)=>{if(!await atenderMedio(req,res,pool,{raiz:root})){res.writeHead(404);res.end()}});await new Promise(r=>server.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${server.address().port}/api/medios/${id}`;
 try {let r=await fetch(url);assert.equal(r.status,200);assert.equal(await r.text(),'foto');assert.equal(r.headers.get('x-content-type-options'),'nosniff');assert.match(sql,/estado_publicacion='publicada'/);assert.match(sql,/eliminado_en IS NULL/);
  for(const key of ['../secreto','/etc/passwd','..\\secreto']){row.almacenamiento_clave=key;assert.equal((await fetch(url)).status,404)}
  row={almacenamiento_clave:'foto.jpg',mime:'application/pdf'};assert.equal((await fetch(url)).status,404);
  row=null;assert.equal((await fetch(url)).status,404);assert.equal((await fetch(url,{method:'POST'})).status,405);
  try {await symlink(path.join(out,'secreto'),path.join(root,'enlace'));row={almacenamiento_clave:'enlace',mime:'image/jpeg'};assert.equal((await fetch(url)).status,404)}catch(e){if(!['EPERM','EACCES'].includes(e.code))throw e;}
 } finally {await new Promise(r=>server.close(r));await rm(root,{recursive:true,force:true});await rm(out,{recursive:true,force:true});}
});
