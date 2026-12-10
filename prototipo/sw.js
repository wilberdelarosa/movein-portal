// Service worker del prototipo MOVE IN. Rutas relativas (funciona bajo /move-in-prototipo/).
// Red primero y caché solo como respaldo sin conexión, para que cada despliegue se vea al instante.
const CACHE='movein-prod-20261210';
const SHELL=['./','index.html','assets/css/tokens.css','assets/css/components.css','assets/js/app.js','assets/js/data.js','manifest.webmanifest','pantallas/MX-SCR-005.html'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match(e.request).then(c=>c||caches.match('pantallas/MX-SCR-005.html'))))});
