import { listarCatalogo } from './catalogo.js';

// Devuelve false si la solicitud pertenece a otro router.
export async function atenderCatalogo(req, res, pool) {
 const url = new URL(req.url, 'http://localhost');
 const detalle=/^\/api\/propiedades\/([A-Z0-9-]{3,20})$/.exec(url.pathname);
 if (url.pathname !== '/api/propiedades' && !detalle) return false;
 res.setHeader('Content-Type', 'application/json; charset=utf-8');
 res.setHeader('Cache-Control', 'no-store');
 if (req.method !== 'GET') { res.writeHead(405, {Allow:'GET'}); res.end(JSON.stringify({error:'Método no permitido'})); return true; }
 const keys = detalle ? [] : ['operacion','limite','pagina','pais','zona','tipo','recamaras','banos','m2min','m2max','mascotas','moneda','preciomin','preciomax','q'];
 if ([...url.searchParams.keys()].some(k => !keys.includes(k) || url.searchParams.getAll(k).length !== 1)) {
  res.writeHead(400); res.end(JSON.stringify({error:'Parámetros inválidos'})); return true;
 }
 const numero = (key, fallback) => { const raw=url.searchParams.get(key); return raw === null ? fallback : /^\d+$/.test(raw) ? Number(raw) : NaN; };
 const opciones = {operacion:url.searchParams.get('operacion') ?? undefined, limite:numero('limite',detalle?1:24), pagina:numero('pagina',0), codigo:detalle?.[1], pais:url.searchParams.get('pais')??undefined, zona:url.searchParams.get('zona')??undefined, tipo:url.searchParams.get('tipo')??undefined,moneda:url.searchParams.get('moneda')??undefined,q:url.searchParams.get('q')??undefined};
 for(const key of ['recamaras','banos','m2min','m2max','preciomin','preciomax']) {const raw=url.searchParams.get(key);if(raw!==null) opciones[key]=/^\d+(?:\.\d+)?$/.test(raw)?Number(raw):NaN;}
 const mascotas=url.searchParams.get('mascotas');if(mascotas!==null) opciones.mascotas=mascotas==='1'?true:mascotas==='0'?false:'invalid';
 if ((opciones.operacion != null && !['venta','renta'].includes(opciones.operacion)) || !Number.isInteger(opciones.limite) || opciones.limite<1 || opciones.limite>100 || !Number.isInteger(opciones.pagina) || opciones.pagina<0 || opciones.pagina>10000) {
  res.writeHead(400); res.end(JSON.stringify({error:'Parámetros inválidos'})); return true;
 }
 try { const propiedades=await listarCatalogo(pool, {...opciones,anticipar:!detalle}); if(detalle&&!propiedades.length){res.writeHead(404);res.end(JSON.stringify({error:'Propiedad no encontrada'}));return true;}res.writeHead(200); res.end(JSON.stringify(detalle?{propiedad:propiedades[0]}:{propiedades:propiedades.slice(0,opciones.limite),hayMas:propiedades.length>opciones.limite})); }
 catch (e) {const bad=/inválid[oa]/i.test(e.message);res.writeHead(bad?400:500); res.end(JSON.stringify({error:bad?'Parámetros inválidos':'No fue posible cargar las propiedades'})); }
 return true;
}
