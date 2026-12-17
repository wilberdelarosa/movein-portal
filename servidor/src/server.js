import http from 'node:http';
import {registrar, validar} from './solicitudes.js';
import {registrarCanonico} from './canonico.js';
import {atenderCatalogo} from './catalogo-http.js';
import {atenderMedio} from './medios-publicos.js';
export function crearServidor(pool, {canonicoDev=false,raizMedios} = {}) { return http.createServer(async (req,res)=>{ res.setHeader('Content-Type','application/json; charset=utf-8'); res.setHeader('Cache-Control','no-store');
 const origin=req.headers.origin; if(canonicoDev && origin && !/^http:\/\/(localhost|127\.0\.0\.1):8000$/.test(origin)){res.writeHead(403);return res.end(JSON.stringify({error:'Origen no autorizado'}));} if(canonicoDev && origin && /^http:\/\/(localhost|127\.0\.0\.1):8000$/.test(origin)){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Headers','Content-Type');res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS'); if(req.method==='OPTIONS'){res.writeHead(204);return res.end();}}
 if(canonicoDev && await atenderCatalogo(req,res,pool)) return;
 if(canonicoDev && await atenderMedio(req,res,pool,{raiz:raizMedios})) return;
 if(req.method!=='POST'||req.url!=='/api/solicitudes') {res.writeHead(404);return res.end(JSON.stringify({error:'No encontrado'}));}
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')){res.writeHead(415);return res.end(JSON.stringify({error:'Se requiere JSON'}));}
 try { let body=''; for await (const chunk of req) {body+=chunk; if(Buffer.byteLength(body)>8192){const e=new Error('Solicitud demasiado grande');e.code='LIMIT';throw e;}} let raw;try {raw=JSON.parse(body)} catch {const e=new Error('JSON inválido');e.code='BAD';throw e;} try{validar(raw)}catch(e){e.code='BAD';throw e;} const data=await (canonicoDev ? registrarCanonico(pool,raw) : registrar(pool,raw)); res.writeHead(data.repetida?200:201);res.end(JSON.stringify(data)); }
 catch(e) {const status=e.code==='CONFLICT'?409:e.code==='LIMIT'?413:e.code==='BAD'?400:500;res.writeHead(status);res.end(JSON.stringify({error:status===500?'Error interno':e.message}));}
 });}
