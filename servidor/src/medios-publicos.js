import {realpath, open} from 'node:fs/promises';
import path from 'node:path';

const UUID='[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}';
const tipos=new Set(['image/jpeg','image/png','image/webp','image/avif']);
export async function atenderMedio(req,res,pool,{raiz}={}) {
 const pathname=new URL(req.url,'http://localhost').pathname;
 const match=new RegExp('^/api/medios/('+UUID+')$','i').exec(pathname);
 if(!match)return false;
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET'){res.writeHead(405,{Allow:'GET'});res.end();return true;}
 const notFound=()=>{res.writeHead(404);res.end();return true;};
 if(!raiz)return notFound();
 let handle;
 try {
  const result=await pool.query(`SELECT m.almacenamiento_clave, m.mime FROM movein.medio m
   WHERE m.id=$1 AND m.tipo='foto' AND m.estado='listo' AND m.eliminado_en IS NULL
   AND EXISTS (SELECT 1 FROM movein.propiedad_medio pm JOIN movein.propiedad p ON p.id=pm.propiedad_id
    WHERE pm.medio_id=m.id AND p.estado_publicacion='publicada' AND p.eliminado_en IS NULL)`,[match[1]]);
  const medio=result.rows[0];if(!medio||!tipos.has(medio.mime))return notFound();
  const key=medio.almacenamiento_clave;
  if(typeof key!=='string'||!key||path.isAbsolute(key)||key.includes('\\')||key.split('/').some(x=>!x||x==='.'||x==='..'))return notFound();
  const root=await realpath(raiz), file=await realpath(path.resolve(root,...key.split('/'))), relative=path.relative(root,file);
  if(!relative||relative==='..'||relative.startsWith('..'+path.sep)||path.isAbsolute(relative))return notFound();
  handle=await open(file,'r');const stat=await handle.stat();if(!stat.isFile()){await handle.close();return notFound();}
  res.writeHead(200,{'Content-Type':medio.mime,'Content-Length':stat.size});
  const stream=handle.createReadStream();handle=null;stream.on('error',()=>res.destroy());stream.pipe(res);
  return true;
 } catch (_) {if(handle)await handle.close().catch(()=>{});if(!res.headersSent)return notFound();res.destroy();return true;}
}
