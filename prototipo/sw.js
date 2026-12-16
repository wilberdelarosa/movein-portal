// Service worker del prototipo MOVE IN. Rutas relativas (funciona bajo /move-in-prototipo/).
// Red primero y caché solo como respaldo sin conexión, para que cada despliegue se vea al instante.
const CACHE='movein-static-v3';
const SHELL=['./','index.html','assets/css/tokens.css','assets/css/components.css','assets/css/experiencia.css','assets/css/movil.css','assets/js/app.js','assets/js/data.js','manifest.webmanifest','pantallas/MX-SCR-005.html'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('movein-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==location.origin||/(?:^|\/)api(?:\/|$)/i.test(url.pathname))return;
 e.respondWith(fetch(req).then(async res=>{
  const policy=res.headers.get('Cache-Control')||'';
  if(res.ok&&!/no-store|private/i.test(policy)){try{const cache=await caches.open(CACHE);await cache.put(req,res.clone());}catch(_){/* La respuesta de red sigue disponible. */}}
  return res;
 }).catch(async()=>{
  const cache=await caches.open(CACHE),cached=await cache.match(req);
  if(cached)return cached;
  if(req.mode==='navigate')return (await cache.match('pantallas/MX-SCR-005.html'))||Response.error();
  return Response.error();
 }));
});
