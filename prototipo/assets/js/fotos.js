/* MOVE IN · fotos de propiedades.
   window.fotoDe(prop, i) -> ruta relativa a la raíz del prototipo (igual que prop.imagen / prop.fotos[i]).
   Por defecto: foto de licencia libre (assets/fotos/libres). Con ?fotos=reales: foto de referencia interna
   (assets/fotos/reales) si la propiedad la tiene, más un sello discreto. Ver docs/FOTOS.md. */
(function(){
  var REAL=false; /* producción / repo público: modo de fotos de referencia interna retirado (?fotos=reales no tiene efecto) */
  window.FOTOS_REALES=REAL;
  window.fotoDe=function(p,i){
    i=i||0; if(!p) return '';
    /* Modo interno: reales primero y se completa con libres, para que un listing con 1-2 fotos reales no repita la misma en todos los tiles. */
    var r=REAL&&p.fotosInternas&&p.fotosInternas.length?p.fotosInternas.concat((p.fotosLibres||p.fotos||[]).slice(p.fotosInternas.length)):null;
    var a=r||p.fotos||[];
    return a.length?a[((i%a.length)+a.length)%a.length]:(p.imagen||'');
  };
  function swap(){
    /* app.js / grupos construyen la ruta con p.imagen o p.fotos; en modo real se reescriben in situ. */
    if(!REAL||!window.MOVEIN_PROPERTIES||window.__fotosSwap) return; window.__fotosSwap=1;
    window.MOVEIN_PROPERTIES.forEach(function(p){
      if(p.fotosInternas&&p.fotosInternas.length){
        p.fotosLibres=p.fotos; p.fotos=p.fotosInternas.concat(p.fotos.slice(p.fotosInternas.length)); p.imagen=p.fotosInternas[0];
      }
    });
  }
  swap();
  document.addEventListener('DOMContentLoaded',function(){
    swap();
    if(!REAL) return;
    var s=document.createElement('div');
    s.textContent='Foto de referencia interna · ver FUENTES.md';
    s.setAttribute('role','note');
    s.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99999;font:11px/1.3 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.55);padding:3px 8px;border-radius:10px;pointer-events:none';
    document.body.appendChild(s);
  });
})();
