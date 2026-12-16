;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('explorar')<0)window.MXP={};})(); // compuerta ronda F: no borrar
/* Área «explorar» · pantallas 101–106, 117, 118, 126 (Ronda F · v2).
   Cada pantalla se registra en window.MXP['MX-SCR-NNN'] (sobrescribe grupos/). Prefijo de área: xp / x*.
   Mercado por defecto: Punta Cana (USD/DOP). Con ?pais=MX usa México (MXN). Fotos vía window.fotoDe y precios vía window.money / window.moneyAmt. */
(function(){
'use strict';
window.MXP=window.MXP||{};
var Q=function(){return new URLSearchParams(location.search)};
var $q=function(s,r){return (r||document).querySelector(s)};
var $$q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var say=function(m){if(typeof window.toast==='function')window.toast(m);else{var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}};
window.xpSay=say;

/* ---------- Iconos (trazo, 24x24) ---------- */
var IC={
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
heart:'<path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.7 3.4 4.5 6.7 4.5c2 0 3.8 1.2 5.3 3 1.5-1.8 3.3-3 5.3-3 3.3 0 5.2 3.2 4 6.6-1.8 4.8-9.3 9.4-9.3 9.4z"/>',
pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
dollar:'<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.4-1-1.5-1.6-2.8-1.6-1.6 0-2.8.8-2.8 2.1 0 3 5.8 1.4 5.8 4.4 0 1.3-1.3 2.1-3 2.1-1.4 0-2.6-.6-3-1.7M12 6v1.6M12 16.4V18"/>',
home:'<path d="M3.5 11 12 4l8.5 7M6 9.8V20h12V9.8M10 20v-5h4v5"/>',
bed:'<path d="M3 18V7M3 14h18v4M21 14v-2.5a2.5 2.5 0 0 0-2.5-2.5H11v5M6.5 11.5h.01"/>',
sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
chart:'<path d="M4 20V10M10 20V5M16 20v-8M22 20H2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
locate:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
draw:'<path d="M5 5h3M16 5h3M5 19h3M16 19h3M5 8v8M19 8v8M8 5h8M8 19h8"/><path d="M5 5h1M18 5h1M5 19h1M18 19h1"/>',
down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',up:'<path d="m6 15 6-6 6 6"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
diamond:'<path d="M12 3 21 12l-9 9-9-9z"/>',
check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',
map:'<path d="m9 4 6 2 5-2v14l-5 2-6-2-5 2V6z"/><path d="M9 4v14M15 6v14"/>',
shield:'<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2.2 2.2L15 10"/>',
bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10h.01M12 10h.01M15.5 10h.01"/>',
star:'<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
dots:'<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>',
bath:'<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>',
area:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
sea:'<path d="M3 15c2 0 2-1.5 4.5-1.5S10 15 12 15s2.5-1.5 4.5-1.5S19 15 21 15M3 19c2 0 2-1.5 4.5-1.5S10 19 12 19s2.5-1.5 4.5-1.5S19 19 21 19M3 11c2 0 2-1.5 4.5-1.5S10 11 12 11s2.5-1.5 4.5-1.5S19 11 21 11"/>',
pool:'<path d="M2 18c1.6 0 2.2-1 3.5-1s2 1 3.5 1 2.2-1 3.5-1 2 1 3.5 1 2.2-1 3.5-1 1.6 1 2.5 1"/><path d="M7 14V6.5a2 2 0 0 1 4 0M14 14V6.5a2 2 0 0 1 4 0M7 10h7"/>',
golf:'<path d="M9 21V4l8 3.5L9 11M5 21h8"/>',
plane:'<path d="m3 13 18-8-6 16-3-6.5z"/>',
building:'<path d="M5 21V4h9v17M14 9h5v12M9 8h1M9 12h1M9 16h1M17 13h.01M17 17h.01M3 21h18"/>',
villa:'<path d="M3 20V11l9-6 9 6v9zM9 20v-5h6v5"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10.5 10.5 0 0 1 14 0M8.5 16a5.5 5.5 0 0 1 7 0M12 19.5h.01"/>',
refresh:'<path d="M20 11a8 8 0 0 0-14-4L4 9M4 5v4h4M4 13a8 8 0 0 0 14 4l2-2M20 19v-4h-4"/>',
trend:'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.2 6.5-5.2s5.7 1.7 6.5 5.2M16 4.8a3.5 3.5 0 0 1 0 6.4M18 15c2 .6 3.3 2.2 3.8 5"/>',
tag:'<path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9z"/><circle cx="8" cy="8" r="1.6"/>',
phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
key:'<circle cx="8" cy="14" r="4"/><path d="m11 11 8-8M17 5l2 2M14 8l2 2"/>'
};
function ic(n,s){s=s||18;return '<svg class="xp-i" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[n]||'')+'</svg>'}
window.xpIc=ic;

/* ---------- Mercado, datos, vistas recientes y formato de moneda (vía window.money / window.moneyAmt) ---------- */
var MARKETS={
DO:{code:'DO',nombre:'República Dominicana',ciudad:'Punta Cana',moneda:'USD',latMax:18.88,lonMin:-69.2,ppd:3400,lat0:18.38,lon1:-67.95},
MX:{code:'MX',nombre:'México',ciudad:'Ciudad de México',moneda:'MXN',latMax:19.56,lonMin:-99.45,ppd:7000,lat0:19.24,lon1:-98.98}
};
function norm(s){return String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
var ALIAS={DO:['rd','r d','republica dominicana','dominicana','dominican republic','punta cana','pc','do','caribe'],MX:['mx','mexico','cdmx','df','d f','ciudad de mexico','mex','ciudad mexico']};
function aliasOf(v){v=norm(v).replace(/\./g,' ').replace(/\s+/g,' ').trim();if(!v)return null;var r=null;['DO','MX'].forEach(function(k){if(!r&&ALIAS[k].some(function(a){return a===v||(v.length>=3&&a.indexOf(v)===0)}))r=k});return r}
var LAST='mi-busqueda',RECENT='mi-recent';
function lastGet(){try{return JSON.parse(localStorage.getItem(LAST)||'null')||{}}catch(e){return {}}}
function lastSave(F,m){try{localStorage.setItem(LAST,JSON.stringify({pais:m.code,q:F.q||'',zona:F.zona||'',op:F.op||'',qs:Fq(F),t:Date.now()}))}catch(e){}}
function recentGet(){try{var a=JSON.parse(localStorage.getItem(RECENT)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function recentAdd(id){if(!id)return;try{var a=recentGet().filter(function(x){return x!==id});a.unshift(id);localStorage.setItem(RECENT,JSON.stringify(a.slice(0,12)))}catch(e){}}
window.xpRecentAdd=recentAdd;
function mkt(){var p=Q().get('pais');if(!p&&scr()==='101')p=lastGet().pais;return MARKETS[p==='MX'?'MX':'DO']}
function keepView(){var q=Q();return (q.get('vista')?'&vista='+encodeURIComponent(q.get('vista')):'')+(q.get('mapa')?'&mapa='+encodeURIComponent(q.get('mapa')):'')}
function scr(){return (document.body&&document.body.dataset.screen||'').replace('MX-SCR-','')}
function live(msg){var r=$q('#xp-live');if(!r){r=document.createElement('p');r.id='xp-live';r.className='xp-vh';r.setAttribute('role','status');r.setAttribute('aria-live','polite');document.body.appendChild(r)}r.textContent='';setTimeout(function(){r.textContent=msg},60)}
function allItems(m){m=m||mkt();return (window.MOVEIN_PROPERTIES||[]).filter(function(p){return p.publicado&&p.pais===m.code})}
function usd(p){return p.moneda==='DOP'?p.precio/59:(p.moneda==='MXN'?p.precio/18:p.precio)}
function compact(n){if(n>=1e6)return (Math.round(n/1e4)/100).toString().replace(/\.0+$/,'')+'M';if(n>=1e4)return Math.round(n/1e3)+'K';return Math.round(n).toLocaleString('en-US')}
function curPref(code){return code==='DOP'?'RD$':code==='MXN'?'MX$':'US$'}
function mSample(m){m=m||mkt();return {pais:m.code,moneda:m.code==='MX'?'MXN':'USD'}}
function priceFull(p){
  if(typeof window.money==='function')return window.money(p);
  var c=p.moneda||(p.pais==='DO'?'USD':'MXN');
  return curPref(c)+Math.round(Number(p.precio)||0).toLocaleString(c==='MXN'?'es-MX':'en-US');
}
function priceShort(p){
  var base=p.moneda||(p.pais==='DO'?'USD':'MXN'),
      cur=typeof window.moneyCode==='function'?window.moneyCode(p):base,
      amt=Number(p.precio)||0;
  if(cur!==base){var u=base==='DOP'?amt/59:amt;amt=cur==='DOP'?u*59:u}
  return curPref(cur)+compact(amt);
}
function fmtUSD(n,m){
  m=m||mkt();
  var s=mSample(m),v=m.code==='MX'?n*18:n;
  return typeof window.moneyAmt==='function'?window.moneyAmt(s,v):(curPref(s.moneda)+Math.round(v).toLocaleString(m.code==='MX'?'es-MX':'en-US'));
}
function showCur(n,m){return fmtUSD(n,m)}
function fmtM(n,m){
  m=m||mkt();
  var s=mSample(m),cur=typeof window.moneyCode==='function'?window.moneyCode(s):s.moneda;
  var amt=m.code==='MX'?n*18:(cur==='DOP'?n*59:n);
  return curPref(cur)+compact(amt);
}
function sfx(p){return p.tipo==='renta'?'/mes':''}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function foto(p,i){var f=window.fotoDe?window.fotoDe(p,i||0):((p.fotos&&p.fotos[i||0])||p.imagen);return '../'+f}
function fmt1(n){return (Math.round(n*10)/10).toString().replace('.',',')}
function baths(p){return String(p.banos).replace('.',',')}
function zoneList(m){var o={};allItems(m).forEach(function(p){(o[p.zona]=o[p.zona]||[]).push(p)});return o}
function median(a){a=a.slice().sort(function(x,y){return x-y});var n=a.length;if(!n)return 0;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2}
function inv(p){var h=hash(p.id),y=5.2+(h%48)/10,oc=60+(h>>>3)%26,ap=3.5+((h>>>5)%55)/10,u=usd(p);return {yield:y,occ:oc,apr:ap,rentaAnual:u*y/100,rentaMes:u*y/1200,noches:Math.round(oc*3.65),ticket:u}}
function xSt(){var s=Q().get('estado')||'normal';if(s==='sin-permisos'||s==='sinpermiso'||s==='sin_permisos')s='sinpermiso';return ['normal','carga','vacio','error','sinpermiso','offline'].indexOf(s)<0?'normal':s}
function sci(id){return (window.MOVEIN_INVENTORY||[]).filter(function(s){return s.id===id})[0]||{id:id,pendientes:[]}}

/* ---------- Filtros (URL + memoria + normalización RD/MX QA-08) ---------- */
var APT_EQ=['Apartamento','Departamento'];
var PT=['Apartamento','Villa','Casa','Penthouse','Town house','Loft'];
function tipoNorm(t){return APT_EQ.indexOf(t)>=0?'Apartamento':t}
function tipoLabel(t,m){m=m||mkt();if(APT_EQ.indexOf(t)>=0)return m.code==='MX'?'Departamento / Apto':'Apartamento / Depto';return t}
function tipoShortLabel(t,m){m=m||mkt();if(APT_EQ.indexOf(t)>=0)return m.code==='MX'?'Departamento':'Apartamento';return t}
function uniqTipos(arr){var out=[];(arr||[]).forEach(function(t){var n=tipoNorm(t);if(n&&out.indexOf(n)<0)out.push(n)});return out}
function F0(){var q=Q(),csv=function(k){return q.get(k)?q.get(k).split(',').filter(Boolean):[]};
 return Fok({pais:mkt().code,q:q.get('q')||'',op:q.get('tipo')||'',pmin:+q.get('pmin')||0,pmax:+(q.get('pmax')||q.get('precioMax'))||0,tipos:uniqTipos(csv('tipoinmueble')),hab:+q.get('recamaras')||0,ban:+q.get('banos')||0,m2:+q.get('m2')||0,m2max:+q.get('m2max')||0,
 mascotas:q.has('mascotas'),amen:csv('amen'),select:q.get('select')==='1',verif:q.get('verificada')==='1',ya:q.get('disp')==='ya',zona:q.get('zona')||'',ymin:+q.get('ymin')||0})}
function Fok(F){if(F.pmax&&F.pmin>F.pmax){F.pmin=0;F.pmax=0}if(F.m2max&&F.m2>F.m2max){F.m2=0;F.m2max=0}if(['','venta','renta'].indexOf(F.op)<0)F.op='';F.tipos=uniqTipos(F.tipos);return F}
function Fq(F){var o=[];var a=function(k,v){if(v)o.push(k+'='+encodeURIComponent(v))};
 a('q',F.q);a('tipo',F.op);a('pmin',F.pmin);a('pmax',F.pmax);a('tipoinmueble',uniqTipos(F.tipos).join(','));a('recamaras',F.hab);a('banos',F.ban);a('m2',F.m2);a('m2max',F.m2max);if(F.mascotas)o.push('mascotas=1');a('amen',F.amen.join(','));if(F.select)o.push('select=1');if(F.verif)o.push('verificada=1');if(F.ya)o.push('disp=ya');a('zona',F.zona);a('ymin',F.ymin);
 o.push('pais='+(F.pais||mkt().code));return o.join('&')}
function Fapply(items,F){var q=norm(F.q);if(q&&aliasOf(q))q='';
 var selTipos=uniqTipos(F.tipos);
 return items.filter(function(p){var u=usd(p);
  if(q&&norm(p.zona+' '+p.titulo+' '+p.tipoInmueble).indexOf(q)<0)return false;
  if(F.zona&&p.zona!==F.zona)return false;
  if(F.op&&p.tipo!==F.op)return false;
  if(F.pmin&&u<F.pmin)return false;if(F.pmax&&u>F.pmax)return false;
  if(selTipos.length&&selTipos.indexOf(tipoNorm(p.tipoInmueble))<0)return false;
  if(F.hab&&p.recamaras<F.hab)return false;if(F.ban&&p.banos<F.ban)return false;if(F.m2&&p.m2<F.m2)return false;if(F.m2max&&p.m2>F.m2max)return false;
  if(F.mascotas&&!p.mascotas)return false;
  if(F.amen.length&&!F.amen.every(function(a){var na=norm(a);return (p.amenidades||[]).some(function(pa){return norm(pa).indexOf(na)>=0})}))return false;
  if(F.select&&!p.select)return false;if(F.verif&&!p.verificada)return false;if(F.ya&&p.estado!=='disponible')return false;
  if(F.ymin&&p.tipo==='venta'&&inv(p).yield<F.ymin)return false;
  return true})}
function sortItems(items,how){var a=items.slice();
 if(how==='precio-asc')a.sort(function(x,y){return usd(x)-usd(y)});
 else if(how==='precio-desc')a.sort(function(x,y){return usd(y)-usd(x)});
 else if(how==='score')a.sort(function(x,y){return (y.score||0)-(x.score||0)});
 else if(how==='rent')a.sort(function(x,y){return inv(y).yield-inv(x).yield});
 else a.sort(function(x,y){return ((y.select?20:0)+(y.score||0)+(y.nuevo?3:0))-((x.select?20:0)+(x.score||0)+(x.nuevo?3:0))});
 return a}
function activeChips(F,m){var c=[];m=m||mkt();
 if(F.q)c.push(['q','“'+F.q+'”']);if(F.zona)c.push(['zona',F.zona]);if(F.op)c.push(['op',F.op==='venta'?'Comprar':'Rentar']);
 if(F.pmin||F.pmax)c.push(['precio',(F.pmin&&F.pmax?fmtM(F.pmin,m)+' – '+fmtM(F.pmax,m):F.pmin?'Desde '+fmtM(F.pmin,m):'Hasta '+fmtM(F.pmax,m))]);
 uniqTipos(F.tipos).forEach(function(t){c.push(['tipo:'+t,tipoShortLabel(t,m)])});
 if(F.hab)c.push(['hab',F.hab+'+ habitaciones']);if(F.ban)c.push(['ban',F.ban+'+ baños']);if(F.m2||F.m2max)c.push(['m2',F.m2&&F.m2max?F.m2+'–'+F.m2max+' m²':F.m2?'Desde '+F.m2+' m²':'Hasta '+F.m2max+' m²']);
 if(F.mascotas)c.push(['mascotas','Acepta mascotas']);F.amen.forEach(function(a){c.push(['amen:'+a,a])});if(F.select)c.push(['select','MOVE IN Select']);if(F.verif)c.push(['verif','Verificadas']);if(F.ya)c.push(['ya','Disponible ya']);if(F.ymin)c.push(['ymin','Rentab. ≥ '+F.ymin+'%']);
 return c}
function Fremove(F,k){var G=JSON.parse(JSON.stringify(F));
 if(k==='q')G.q='';else if(k==='zona')G.zona='';else if(k==='op')G.op='';else if(k==='precio'){G.pmin=0;G.pmax=0}
 else if(k.indexOf('tipo:')===0){var rm=tipoNorm(k.slice(5));G.tipos=uniqTipos(G.tipos).filter(function(t){return t!==rm})}else if(k==='hab')G.hab=0;else if(k==='ban')G.ban=0;else if(k==='m2'){G.m2=0;G.m2max=0;}
 else if(k==='mascotas')G.mascotas=false;else if(k.indexOf('amen:')===0)G.amen=G.amen.filter(function(t){return t!==k.slice(5)});else if(k==='select')G.select=false;else if(k==='verif')G.verif=false;else if(k==='ya')G.ya=false;else if(k==='ymin')G.ymin=0;
 return G}

/* ---------- Navegación de marca ---------- */
function xNav(o){o=o||{};var m=mkt();
 return '<header class="xp-nav '+(o.float?'is-float':'is-solid')+'"><a class="xp-logo" href="MX-SCR-101.html" aria-label="MOVE IN · Inicio"><img src="../assets/logo/MOVE-IN-redondeado-color.svg" alt="MOVE IN"></a>'+
 '<nav class="xp-links" aria-label="Principal"><a href="MX-SCR-103.html?tipo=venta&pais='+m.code+'">Comprar</a><a href="MX-SCR-103.html?tipo=renta&pais='+m.code+'">Rentar</a><a href="MX-SCR-119.html">Vender</a><a href="MX-SCR-119.html">Publicar propiedad</a></nav>'+
 '<div class="xp-nav-r"><a class="xp-nav-i" href="MX-SCR-116.html">'+ic('heart',18)+'<span>Guardadas</span></a>'+
 '<button type="button" class="xp-avatar" aria-haspopup="menu" aria-expanded="false" data-xp-menu aria-label="Abrir menú de cuenta"><span class="xp-av">V</span>'+ic('down',14)+'</button></div></header>'}
function xMenuInit(){var b=$q('[data-xp-menu]');if(!b)return;
 b.onclick=function(e){e.stopPropagation();var ex=$q('.xp-menu');if(ex){ex.remove();b.setAttribute('aria-expanded','false');return}
  var d=document.createElement('div');d.className='xp-menu';d.setAttribute('role','menu');
  d.innerHTML='<a role="menuitem" href="MX-SCR-312.html"><b>Mi perfil</b></a><a role="menuitem" href="MX-SCR-307.html">Mi Journey</a><a role="menuitem" href="MX-SCR-305.html">Búsquedas guardadas</a><a role="menuitem" href="MX-SCR-116.html">Propiedades guardadas</a><hr><a role="menuitem" href="MX-SCR-201.html">Iniciar sesión</a><a role="menuitem" href="MX-SCR-202.html">Crear cuenta</a>';
  b.parentNode.appendChild(d);b.setAttribute('aria-expanded','true')};
 document.addEventListener('click',function(){var ex=$q('.xp-menu');if(ex){ex.remove();b.setAttribute('aria-expanded','false')}})}
function xFooter(){return '<footer class="xp-footer"><img src="../assets/logo/MOVE-IN-redondeado-color.svg" alt="MOVE IN"><span>© MOVE IN · Datos de ejemplo, listados ficticios.</span><span><a href="MX-SCR-123.html">Privacidad</a><a href="MX-SCR-124.html">Términos</a><a href="MX-SCR-125.html">ARCO</a><a href="MX-SCR-122.html">Preguntas frecuentes</a></span></footer>'}
function xNotes(id){if(Q().get('notas')!=='1'||typeof window.scopeNotes!=='function')return '';return '<div class="xp-notes">'+window.scopeNotes(sci(id))+'</div>'}

/* ---------- Tarjeta foto-primero (Componente #9: sin elementos interactivos anidados) ---------- */
function favOn(id){try{return JSON.parse(localStorage.getItem('mi-favs')||'[]').indexOf(id)>=0}catch(e){return false}}
window.xpFav=function(id,b){
 try{
  if(typeof window.toggleFav==='function')window.toggleFav(id,null);
  else{var f=JSON.parse(localStorage.getItem('mi-favs')||'[]');var i=f.indexOf(id);if(i>=0)f.splice(i,1);else f.push(id);localStorage.setItem('mi-favs',JSON.stringify(f))}
  var on=favOn(id);
  b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));
  b.setAttribute('aria-label',on?'Quitar de guardadas':'Guardar propiedad');
  var svg=b.querySelector('svg');if(svg&&on){svg.classList.remove('mx-pop');void svg.offsetWidth;svg.classList.add('mx-pop')}
  say(on?'Guardada en tus propiedades':'Quitada de guardadas');
 }catch(e){say('No se pudo actualizar favoritos')}
};
window.xpSlide=function(b,d){var c=b.closest('.xp-card'),im=c.querySelector('.xp-ph img'),id=c.dataset.id,p=(window.MOVEIN_PROPERTIES||[]).filter(function(x){return x.id===id})[0];if(!p||!im)return;var n=((+im.dataset.i||0)+d+4)%4;im.dataset.i=n;im.src=foto(p,n);$$q('.xp-dots i',c).forEach(function(e,k){e.classList.toggle('on',k===n)})};
function badge(p){
 if(p.select)return '<span class="xp-badge sel">'+ic('diamond',10)+'<span>MOVE IN Select</span></span>';
 if(p.nuevo)return '<span class="xp-badge is-new"><i class="xp-bdot" aria-hidden="true"></i><span>Nuevo</span></span>';
 if(p.bajadaPrecioPct)return '<span class="xp-badge is-drop"><span>Bajó '+p.bajadaPrecioPct+'%</span></span>';
 return '';
}
function xCard(p,o){o=o||{};var v=o.v||'map',on=favOn(p.id),pr=priceFull(p),sf=sfx(p),sc=p.score||90;
 var yl=o.yield?inv(p):null;
 var href='MX-SCR-107.html?id='+encodeURIComponent(p.id);
 var scorePill='<span class="xp-score" title="MOVE IN Score: '+sc+' de 100" aria-label="MOVE IN Score '+sc+'"><i class="xp-score-dot" aria-hidden="true"></i><b>'+sc+'</b></span>';
 return '<article class="xp-card v-'+v+(o.sel?' is-sel':'')+'" data-id="'+p.id+'">'+
 '<div class="xp-ph"><img src="'+foto(p,0)+'" data-i="0" alt="Foto de referencia: '+esc(p.tipoInmueble)+' en '+esc(p.zona)+'" loading="lazy" onerror="this.style.visibility=\'hidden\'">'+
 badge(p)+
 '<button type="button" class="xp-heart'+(on?' on':'')+'" aria-pressed="'+on+'" aria-label="'+(on?'Quitar de guardadas':'Guardar propiedad')+'" onclick="xpFav(\''+p.id+'\',this)">'+ic('heart',20)+'</button>'+
 (v!=='map'?'<button type="button" class="xp-arr l" aria-label="Foto anterior" onclick="xpSlide(this,-1)">'+ic('left',14)+'</button><button type="button" class="xp-arr r" aria-label="Foto siguiente" onclick="xpSlide(this,1)">'+ic('right',14)+'</button><span class="xp-dots" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></span>':'')+
 (v==='map'?'<div class="xp-ov"><b>'+pr+'</b>'+(sf?'<span>'+sf+'</span>':'')+'</div><button type="button" class="xp-more" aria-label="Más opciones" onclick="xpCardMenu(this,\''+p.id+'\')">'+ic('dots',20)+'</button>':'')+
 '</div><div class="xp-cb"><div class="xp-cb-l">'+
 '<div class="xp-title-row"><h3><a class="xp-card-link" href="'+href+'" onclick="xpRecentAdd(\''+p.id+'\')">'+esc(p.titulo)+'</a></h3>'+scorePill+'</div>'+
 '<p class="xp-loc">'+esc(p.zona)+', '+(p.pais==='DO'?'Punta Cana':'CDMX')+'</p>'+
 '<p class="xp-sp">'+p.recamaras+' hab <i>·</i> '+baths(p)+' baños <i>·</i> '+p.m2+' m²</p>'+
 (v!=='map'?'<div class="xp-price"><b>'+pr+'</b>'+(sf?' <span>'+sf+'</span>':'')+'</div>':'')+
 (yl&&p.tipo==='venta'?'<p class="xp-yl">'+ic('trend',14)+' <b>'+fmt1(yl.yield)+'%</b> rentab. bruta · '+fmtUSD(yl.rentaMes,MARKETS[p.pais]||mkt())+'/mes</p>':'')+
 '</div></div></article>'}
window.xpCardMenu=function(b,id){xPop(b,'<button type="button" class="xp-pi" onclick="xpRecentAdd(\''+id+'\');location.href=\'MX-SCR-107.html?id='+id+'\'">Ver ficha</button><button type="button" class="xp-pi" onclick="location.href=\'MX-SCR-115.html?id='+id+'\'">Comparar</button><button type="button" class="xp-pi" onclick="xpSay(\'Enlace copiado\')">Compartir</button><button type="button" class="xp-pi" onclick="xpSay(\'Te mostraremos menos propiedades como esta\')">No me interesa</button>','top')};
function skelCards(n,v){var o='';for(var i=0;i<n;i++)o+='<div class="xp-card v-'+(v||'map')+' xp-sk" aria-hidden="true"><div class="xp-ph"></div><div class="xp-cb"><div class="xp-cb-l"><i class="xp-l w70"></i><i class="xp-l w50"></i><i class="xp-l w60"></i></div></div></div>';return o}

/* ---------- Popover genérico ---------- */
var popEl=null;
function xPopClose(){if(popEl){popEl.remove();popEl=null}$$q('[data-chip][aria-expanded=true],.xp-s-pais[aria-expanded=true],[data-s][aria-expanded=true]').forEach(function(b){b.setAttribute('aria-expanded','false')});var qi=$q('#xp-q[aria-expanded=true]');if(qi){qi.setAttribute('aria-expanded','false');qi.removeAttribute('aria-activedescendant')}}
function xPop(anchor,html,place,cls,role){xPopClose();var d=document.createElement('div');d.className='xp-pop'+(cls?' '+cls:'');if(role!=='none')d.setAttribute('role',role||'dialog');d.innerHTML=html;document.body.appendChild(d);popEl=d;if(anchor.hasAttribute('aria-expanded'))anchor.setAttribute('aria-expanded','true');
 var r=anchor.getBoundingClientRect(),w=d.offsetWidth,h=d.offsetHeight,x=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2)),y=place==='top'?r.top-h-8:r.bottom+8;if(y<8)y=r.bottom+8;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-8);
 d.style.left=x+'px';d.style.top=y+'px';d.addEventListener('click',function(e){e.stopPropagation()});return d}
document.addEventListener('click',xPopClose);document.addEventListener('keydown',function(e){if(e.key==='Escape')xPopClose()});

/* ---------- Mapa estilizado (respaldo SVG sin Leaflet) ---------- */
var COAST=[[18.88,-68.47],[18.80,-68.462],[18.75,-68.432],[18.71,-68.402],[18.68,-68.397],[18.65,-68.392],[18.62,-68.383],[18.60,-68.376],[18.575,-68.352],[18.555,-68.346],[18.535,-68.347],[18.51,-68.352],[18.48,-68.358],[18.45,-68.356],[18.42,-68.358],[18.38,-68.362]];
var LBL_DO=[['BÁVARO',18.705,-68.455,'r'],['CABEZA DE TORO',18.655,-68.43,'r'],['VERÓN',18.635,-68.495,'r'],['HOYO CLARO',18.585,-68.455,'r'],['Higüey',18.69,-68.7,'t'],['Villa Cerro',18.78,-68.7,'t'],['Vallegina',18.75,-68.56,'t'],['Batey la Bomba',18.67,-68.595,'t'],['Jina Jaraguá',18.61,-68.58,'t'],['La Otra Banda',18.82,-68.72,'t'],['Macao',18.83,-68.55,'t'],['Juanillo',18.485,-68.395,'t']];
var SHIELDS_DO=[['105',18.745,-68.675],['106',18.66,-68.54],['3',18.6,-68.585],['4',18.64,-68.735]];
function prng(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function mapCfg(m){var cosl=Math.cos((m.latMax+m.lat0)/2*Math.PI/180);return {m:m,cos:cosl,W:Math.round((m.lon1-m.lonMin)*cosl*m.ppd),H:Math.round((m.latMax-m.lat0)*m.ppd)}}
function proj(c,lat,lon){return [(lon-c.m.lonMin)*c.cos*c.m.ppd,(c.m.latMax-lat)*c.m.ppd]}
function worldSvg(c,items){var m=c.m,W=c.W,H=c.H,P=function(a){return proj(c,a[0],a[1])},s='';
 s+='<svg class="xp-svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" aria-hidden="true"><defs><pattern id="xpg" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 26H26V0" fill="none" stroke="#e4e8dc" stroke-width="1"/></pattern></defs><rect width="'+W+'" height="'+H+'" fill="#edf0e6"/>';
 var R=prng(m.code==='DO'?7:11),i,x,y;
 for(i=0;i<90;i++){x=R()*W;y=R()*H;s+='<ellipse cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" rx="'+(40+R()*120).toFixed(0)+'" ry="'+(30+R()*80).toFixed(0)+'" fill="'+(R()>.4?'#e1ebd5':'#e8eddd')+'" transform="rotate('+(R()*180).toFixed(0)+' '+x.toFixed(0)+' '+y.toFixed(0)+')"/>'}
 if(m.code==='DO'){
  var coast=COAST.map(P),water='M'+coast.map(function(p){return p[0].toFixed(0)+' '+p[1].toFixed(0)}).join(' L')+' L'+W+' '+H+' L'+W+' 0 L'+coast[0][0].toFixed(0)+' 0 Z';
  [[18.50,-68.405,300,150],[18.535,-68.41,260,140],[18.6,-68.425,240,120],[18.62,-68.45,200,110]].forEach(function(g){var q=proj(c,g[0],g[1]);s+='<ellipse cx="'+q[0].toFixed(0)+'" cy="'+q[1].toFixed(0)+'" rx="'+g[2]+'" ry="'+g[3]+'" fill="#d5e6c3" transform="rotate(-24 '+q[0].toFixed(0)+' '+q[1].toFixed(0)+')"/>'});
  s+='<path d="'+water+'" fill="#d6ebf7" stroke="#d6ebf7" stroke-width="64" stroke-linejoin="round"/><path d="'+water+'" fill="#bfdff3"/><path d="M'+coast.map(function(p){return p[0].toFixed(0)+' '+p[1].toFixed(0)}).join(' L')+'" fill="none" stroke="#f7f1de" stroke-width="5" stroke-linejoin="round"/>';
  var hw=function(pts,w){var d='M'+pts.map(function(a){var q=P(a);return q[0].toFixed(0)+' '+q[1].toFixed(0)}).join(' L');s+='<path d="'+d+'" fill="none" stroke="#d8d6c8" stroke-width="'+(w+3)+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="#fff" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'};
  hw([[18.62,-69.2],[18.64,-68.65],[18.65,-68.55],[18.665,-68.47],[18.685,-68.43]],7);
  hw([[18.88,-68.56],[18.80,-68.54],[18.72,-68.5],[18.685,-68.43]],6);
  hw([[18.69,-68.43],[18.65,-68.425],[18.61,-68.41],[18.57,-68.385],[18.54,-68.38],[18.50,-68.395],[18.46,-68.40],[18.40,-68.4]],6);
  hw([[18.60,-69.0],[18.60,-68.52],[18.598,-68.45],[18.60,-68.41]],5);
  hw([[18.9,-68.5],[18.76,-68.47],[18.70,-68.43]],4);
  hw([[18.5,-68.45],[18.52,-68.41],[18.56,-68.385]],3);hw([[18.68,-69.1],[18.67,-68.6],[18.665,-68.5]],3);hw([[18.72,-69.2],[18.74,-68.6],[18.75,-68.5]],3);
  for(i=0;i<130;i++){var lat=18.4+R()*.45,lon=-69.1+R()*.65,a=P([lat,lon]),b=a[0]+(R()-.5)*160,d=a[1]+(R()-.5)*160;
   s+='<path d="M'+a[0].toFixed(0)+' '+a[1].toFixed(0)+' L'+b.toFixed(0)+' '+d.toFixed(0)+'" stroke="#fff" stroke-width="2" opacity=".9"/>'}
 }else{
  s+='<rect width="'+W+'" height="'+H+'" fill="url(#xpg)" opacity=".7"/>';
  [[19.42,-99.19,260,170,'#d3e5c0'],[19.34,-99.09,200,120,'#d9e8c9']].forEach(function(g){var q=proj(c,g[0],g[1]);s+='<ellipse cx="'+q[0].toFixed(0)+'" cy="'+q[1].toFixed(0)+'" rx="'+g[2]+'" ry="'+g[3]+'" fill="'+g[4]+'"/>'});
  var av=function(pts,w){var d='M'+pts.map(function(a){var q=P(a);return q[0].toFixed(0)+' '+q[1].toFixed(0)}).join(' L');s+='<path d="'+d+'" fill="none" stroke="#d8d6c8" stroke-width="'+(w+3)+'" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#fff" stroke-width="'+w+'" stroke-linecap="round"/>'};
  av([[19.5,-99.2],[19.40,-99.17],[19.30,-99.16]],9);av([[19.43,-99.32],[19.42,-99.2],[19.41,-99.12]],8);av([[19.5,-99.14],[19.40,-99.15],[19.31,-99.14]],6);av([[19.36,-99.3],[19.37,-99.2],[19.36,-99.12]],6);
  for(i=0;i<200;i++){var a2=P([19.24+R()*.3,-99.45+R()*.45]);var bb=a2[0]+(R()>.5?1:0)*(R()*220-110),dd=a2[1]+(R()>.5?0:1)*(R()*220-110);s+='<path d="M'+a2[0].toFixed(0)+' '+a2[1].toFixed(0)+' L'+bb.toFixed(0)+' '+dd.toFixed(0)+'" stroke="#fff" stroke-width="2.4" opacity=".95"/>'}
 }
 return s+'</svg>'}

/* ---------- Mapa real (Leaflet + OpenStreetMap) ---------- */
function xMapL(host,o){var m=o.market||mkt(),items=o.items||[],sel=o.selected||null,hov=null,mode=o.mode||'price',draw=false,area=null,ready=false,prog=0,fresh=true,fits=0,groups=[];
 host.classList.add('xp-map','xp-map-l');host.innerHTML='<div class="xp-lmap"></div><div class="xp-pins"></div><div class="xp-drawbox" hidden></div>';
 var el=$q('.xp-lmap',host),pins=$q('.xp-pins',host),dbox=$q('.xp-drawbox',host),center=[(m.latMax+m.lat0)/2,(m.lon1+m.lonMin)/2];
 var map=L.map(el,{zoomControl:false,scrollWheelZoom:!o.noWheel,zoomSnap:.25,zoomDelta:.75,wheelPxPerZoomLevel:110,minZoom:9,maxZoom:18,maxBounds:[[m.lat0-.5,m.lonMin-.6],[m.latMax+.5,m.lon1+.6]],maxBoundsViscosity:.8}).setView(center,11);
 mxTileLayer().addTo(map);map.attributionControl.setPrefix(false);
 function vp(){return {w:host.clientWidth||1,h:host.clientHeight||1}}
 function pad(){var p=o.pad||{};return {t:p.t||0,r:p.r||0,b:p.b||0,l:p.l||0}}
 function pxy(q){var a=map.latLngToContainerPoint([q.lat,q.lon]);return [a.x,a.y]}
 function quiet(f){prog++;try{f()}finally{setTimeout(function(){prog--},900)}}
 var REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function fit(list){list=list&&list.length?list:items;var p=pad();if(!list.length){quiet(function(){map.setView(center,11,{animate:false})});return}
  var pl=list;if(pl.length>8&&!o.fitAll){var best=null,bn=-1;pl.forEach(function(q){var n=pl.filter(function(r){return Math.abs(r.lat-q.lat)<.05&&Math.abs(r.lon-q.lon)<.06}).length;if(n>bn){bn=n;best=q}});pl=pl.filter(function(r){return Math.abs(r.lat-best.lat)<.05&&Math.abs(r.lon-best.lon)<.06})}
  var b=L.latLngBounds(pl.map(function(q){return [q.lat,q.lon]}));
  var opt={paddingTopLeft:[p.l+40,p.t+60],paddingBottomRight:[p.r+64,p.b+30],maxZoom:pl.length<3?14.5:13.5};fresh=true;
  quiet(function(){if(fits++&&!REDUCE)map.flyToBounds(b,Object.assign(opt,{duration:.7,easeLinearity:.35}));else map.fitBounds(b,Object.assign(opt,{animate:false}))})}
 function inArea(a){var r=area;if(!r)return true;var ll=map.containerPointToLatLng(a);return r.contains(ll)}
 function draw_(){var v=vp();if(v.w<10)return;
  var list=items.slice().sort(function(a,b){return (a.id===sel?-1:b.id===sel?1:0)||((b.select?1:0)-(a.select?1:0))||((b.score||0)-(a.score||0))}),boxes=[],H='',pts=[];
  list.forEach(function(p){var a=pxy(p);if(a[0]<-80||a[0]>v.w+80||a[1]<-60||a[1]>v.h+60)return;if(area&&!inArea(a))return;pts.push({p:p,a:a})});
  /* clústeres: 3 o más propiedades a menos de 46 px se agrupan en una burbuja con el número (nunca la seleccionada) */
  groups=[];var used={},canGroup=map.getZoom()<map.getMaxZoom()-1.5;
  if(canGroup)pts.forEach(function(q){if(used[q.p.id]||q.p.id===sel||q.p.id===hov)return;var g=pts.filter(function(r){return !used[r.p.id]&&r.p.id!==sel&&r.p.id!==hov&&Math.abs(r.a[0]-q.a[0])<64&&Math.abs(r.a[1]-q.a[1])<64});if(g.length>=3){g.forEach(function(r){used[r.p.id]=1});groups.push(g)}});
  var n=0;
  groups.forEach(function(g,gi){var cx=g.reduce(function(s,r){return s+r.a[0]},0)/g.length,cy=g.reduce(function(s,r){return s+r.a[1]},0)/g.length;boxes.push([cx-30,cy-30,60,60]);
   H+='<button type="button" class="xp-cluster'+(fresh?' is-in':'')+'" style="left:'+cx.toFixed(0)+'px;top:'+cy.toFixed(0)+'px;--i:'+(n++)+'" data-cluster="'+gi+'" aria-label="'+g.length+' propiedades juntas. Acercar el mapa"><b>'+g.length+'</b><small>propiedades</small></button>'});
  pts.forEach(function(q){var p=q.p,a=q.a;if(used[p.id])return;
   var txt=mode==='yield'&&p.tipo==='venta'?fmt1(inv(p).yield)+'%':priceShort(p),w=Math.round(txt.length*7.8+24),h=32,bx=a[0]-w/2,by=a[1]-h/2,hit=false,isSel=p.id===sel||p.id===hov;
   if(!isSel)for(var k=0;k<boxes.length;k++){var b=boxes[k];if(bx<b[0]+b[2]+4&&bx+w+4>b[0]&&by<b[1]+b[3]+4&&by+h+4>b[1]){hit=true;break}}
   if(hit){H+='<button type="button" class="xp-dot" style="left:'+a[0].toFixed(0)+'px;top:'+a[1].toFixed(0)+'px" data-id="'+p.id+'" aria-label="'+esc(p.titulo)+', '+priceFull(p)+'"></button>';return}
   boxes.push([bx,by,w,h]);
   H+='<button type="button" class="xp-pin'+(isSel?' is-sel':'')+(fresh?' is-in':'')+(mode==='yield'?' y'+(inv(p).yield>=8?' hi':''):'')+(p.select?' is-select':'')+'" style="left:'+a[0].toFixed(0)+'px;top:'+a[1].toFixed(0)+'px;z-index:'+(isSel?9:1)+';--i:'+(n++)+'" data-id="'+p.id+'" aria-label="'+esc(p.titulo)+', '+priceFull(p)+'"'+(isSel?' aria-current="true"':'')+'><span class="xp-pill">'+txt+'</span><i class="xp-pt"></i></button>'});
  pins.innerHTML=H;if(fresh){clearTimeout(draw_.t);draw_.t=setTimeout(function(){fresh=false},700)}}
 map.on('move zoom viewreset resize',draw_);
 map.on('moveend',function(){if(!prog&&ready&&o.onMove)o.onMove()});
 var dstart=null;
 host.addEventListener('pointerdown',function(e){if(!draw||e.target.closest('.xp-pin,.xp-dot,button,a'))return;var r=host.getBoundingClientRect();dstart=[e.clientX-r.left,e.clientY-r.top];dbox.hidden=false;host.setPointerCapture(e.pointerId);e.stopPropagation()},true);
 host.addEventListener('pointermove',function(e){if(!dstart)return;var r=host.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;dbox.style.cssText='left:'+Math.min(x,dstart[0])+'px;top:'+Math.min(y,dstart[1])+'px;width:'+Math.abs(x-dstart[0])+'px;height:'+Math.abs(y-dstart[1])+'px'});
 host.addEventListener('pointerup',function(e){if(!dstart)return;var r=host.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,a=[Math.min(x,dstart[0]),Math.min(y,dstart[1]),Math.max(x,dstart[0]),Math.max(y,dstart[1])];dstart=null;dbox.hidden=true;draw=false;host.classList.remove('is-draw');map.dragging.enable();
  if(a[2]-a[0]>20&&a[3]-a[1]>20){area=L.latLngBounds(map.containerPointToLatLng([a[0],a[3]]),map.containerPointToLatLng([a[2],a[1]]));if(o.onArea)o.onArea(items.filter(function(p){return area.contains([p.lat,p.lon])}))}draw_()});
 pins.addEventListener('click',function(e){var c=e.target.closest('[data-cluster]');if(c){var g=groups[+c.dataset.cluster];if(g){var bb=L.latLngBounds(g.map(function(r){return [r.p.lat,r.p.lon]})),pp=pad();fresh=true;quiet(function(){map.flyToBounds(bb,{paddingTopLeft:[pp.l+60,pp.t+70],paddingBottomRight:[pp.r+70,pp.b+50],maxZoom:16,duration:REDUCE?0:.75})})}return}var b=e.target.closest('[data-id]');if(!b)return;sel=b.dataset.id;draw_();if(o.onSelect)o.onSelect(sel,pxy(items.filter(function(p){return p.id===sel})[0]))});
 pins.addEventListener('mouseover',function(e){var b=e.target.closest('[data-id]');if(b&&o.onHover)o.onHover(b.dataset.id)});
 function boot(){if(!ready&&vp().w>10){ready=true;quiet(function(){map.invalidateSize()});if(o.view)setV(o.view);else fit()}}
 function setV(v){quiet(function(){map.setView([v[0],v[1]],v[2],{animate:false})})}
 /* Oculto (lista en móvil) el contenedor mide 0: se guarda centro y zoom y se restauran al volver, así lista ⇄ mapa no mueve el mapa (QA-09) */
 var keep=null;
 if(window.ResizeObserver)new ResizeObserver(function(){if(!ready){boot();return}var v=vp();if(v.w<10||v.h<10){if(!keep)keep=[map.getCenter(),map.getZoom()];return}quiet(function(){map.invalidateSize({pan:false})});if(keep){var k=keep;keep=null;quiet(function(){map.setView(k[0],k[1],{animate:false})})}draw_()}).observe(host);
 setTimeout(boot,0);
 var api={zoom:function(f){map.setZoom(map.getZoom()+(f>1?1:-1))},fit:fit,redraw:draw_,
  set:function(list,keep){items=list;fresh=true;if(!keep)area=null;if(sel&&!items.some(function(p){return p.id===sel}))sel=null;draw_()},
  select:function(id,center){sel=id;if(center){var p=items.filter(function(q){return q.id===id})[0];if(p){var pp=pad(),v=vp(),z=Math.max(map.getZoom(),14),off=L.point((pp.l-pp.r)/2,(pp.t-pp.b)/2),tgt=map.unproject(map.project([p.lat,p.lon],z).subtract(off),z);quiet(function(){if(REDUCE)map.setView(tgt,z,{animate:false});else if(z>map.getZoom()+.2||!map.getBounds().pad(-.15).contains([p.lat,p.lon]))map.flyTo(tgt,z,{duration:.7,easeLinearity:.3});else map.panTo(tgt,{animate:true,duration:.35})})}}draw_()},
  hover:function(id){hov=id;draw_()},
  startDraw:function(){draw=!draw;host.classList.toggle('is-draw',draw);if(draw)map.dragging.disable();else map.dragging.enable();return draw},clearArea:function(){area=null;draw_()},hasArea:function(){return !!area},
  setMode:function(x){mode=x;draw_()},setPad:function(p){o.pad=p},pxy:pxy,sel:function(){return sel},leaflet:map,
  inView:function(list){var p=pad(),v=vp(),b=L.latLngBounds(map.containerPointToLatLng([p.l,v.h-p.b]),map.containerPointToLatLng([v.w-p.r,p.t]));return (list||items).filter(function(q){return b.contains([q.lat,q.lon])})},
  view:function(){if(!ready)return null;var c=map.getCenter();return [c.lat,c.lng,map.getZoom()]},
  setView:function(v){if(!v)return;if(ready)setV(v);else o.view=v},isReady:function(){return ready}};
 return api}

function xMap(host,o){o=o||{};if(window.L)return xMapL(host,o);var m=o.market||mkt(),c=mapCfg(m),st={s:1,tx:0,ty:0},items=o.items||[],sel=o.selected||null,hov=null,mode=o.mode||'price',draw=false,area=null,ready=false;
 host.classList.add('xp-map');host.innerHTML='<div class="xp-world" style="width:'+c.W+'px;height:'+c.H+'px">'+worldSvg(c,items)+'</div><div class="xp-lbls"></div><div class="xp-pins"></div><div class="xp-drawbox" hidden></div>';
 var world=$q('.xp-world',host),lbl=$q('.xp-lbls',host),pins=$q('.xp-pins',host),dbox=$q('.xp-drawbox',host);
 function vp(){return {w:host.clientWidth||1,h:host.clientHeight||1}}
 function pad(){var p=o.pad||{};return {t:p.t||0,r:p.r||0,b:p.b||0,l:p.l||0}}
 function minS(){var v=vp();return Math.max(.3,v.w/c.W,v.h/c.H)}
 function clamp(){var v=vp(),w=c.W*st.s,h=c.H*st.s;st.tx=Math.min(0,Math.max(v.w-w,st.tx));st.ty=Math.min(0,Math.max(v.h-h,st.ty))}
 function fit(list){list=list&&list.length?list:items;var v=vp(),p=pad(),aw=v.w-p.l-p.r,ah=v.h-p.t-p.b;if(!list.length){list=null}
  var minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9;var pl=list||[{lat:(m.latMax+m.lat0)/2,lon:(m.lon1+m.lonMin)/2}];if(pl.length>8&&!o.fitAll){var best=null,bn=-1;pl.forEach(function(q){var n=pl.filter(function(r){return Math.abs(r.lat-q.lat)<.05&&Math.abs(r.lon-q.lon)<.06}).length;if(n>bn){bn=n;best=q}});pl=pl.filter(function(r){return Math.abs(r.lat-best.lat)<.05&&Math.abs(r.lon-best.lon)<.06})}
  pl.forEach(function(q){var a=proj(c,q.lat,q.lon);minx=Math.min(minx,a[0]);maxx=Math.max(maxx,a[0]);miny=Math.min(miny,a[1]);maxy=Math.max(maxy,a[1])});
  var bw=Math.max(80,maxx-minx),bh=Math.max(80,maxy-miny);st.s=Math.max(minS(),Math.min(1.9,Math.min(aw/(bw*1.18),ah/(bh*1.22))));if(list&&list.length<3)st.s=Math.min(st.s,1.1);if(list&&list.length>8)st.s=Math.max(st.s,o.fitMin||1.3);
  st.tx=p.l+aw/2-((minx+maxx)/2)*st.s;st.ty=p.t+ah/2-((miny+maxy)/2)*st.s;clamp();draw_()}
 function pxy(q){var a=proj(c,q.lat,q.lon);return [a[0]*st.s+st.tx,a[1]*st.s+st.ty]}
 function draw_(){var v=vp();if(v.w<10)return;world.style.transform='translate('+st.tx+'px,'+st.ty+'px) scale('+st.s+')';
  var L='';if(m.code==='DO'){LBL_DO.forEach(function(q){var a=proj(c,q[1],q[2]),x=a[0]*st.s+st.tx,y=a[1]*st.s+st.ty;if(x>-60&&x<v.w+60&&y>-20&&y<v.h+20)L+='<span class="xp-lb '+q[3]+'" style="left:'+x.toFixed(0)+'px;top:'+y.toFixed(0)+'px">'+q[0]+'</span>'});
   SHIELDS_DO.forEach(function(q){var a=proj(c,q[1],q[2]),x=a[0]*st.s+st.tx,y=a[1]*st.s+st.ty;if(x>0&&x<v.w&&y>0&&y<v.h)L+='<span class="xp-shield" style="left:'+x.toFixed(0)+'px;top:'+y.toFixed(0)+'px">'+q[0]+'</span>'});
   var sa=proj(c,18.62,-68.33);L+='<span class="xp-lb sea" style="left:'+(sa[0]*st.s+st.tx).toFixed(0)+'px;top:'+(sa[1]*st.s+st.ty).toFixed(0)+'px">Mar Caribe</span>'}
  if(st.s>=.7){var zs=zoneList(m);Object.keys(zs).forEach(function(z){var l=zs[z],la=l.reduce(function(a,p){return a+p.lat},0)/l.length,lo=l.reduce(function(a,p){return a+p.lon},0)/l.length,a=pxy({lat:la,lon:lo});if(a[0]>0&&a[0]<v.w&&a[1]>0&&a[1]<v.h)L+='<span class="xp-lb z" style="left:'+a[0].toFixed(0)+'px;top:'+(a[1]+34).toFixed(0)+'px">'+esc(z)+'</span>'})}
  lbl.innerHTML=L;
  var list=items.slice().sort(function(a,b){return (a.id===sel?-1:b.id===sel?1:0)||((b.select?1:0)-(a.select?1:0))||((b.score||0)-(a.score||0))}),boxes=[],H='';
  list.forEach(function(p){var a=pxy(p);if(a[0]<-80||a[0]>v.w+80||a[1]<-60||a[1]>v.h+60)return;if(area&&!inArea(a))return;
   var txt=mode==='yield'&&p.tipo==='venta'?fmt1(inv(p).yield)+'%':priceShort(p),w=Math.round(txt.length*7.8+24),h=32,bx=a[0]-w/2,by=a[1]-h/2,hit=false,isSel=p.id===sel||p.id===hov;
   if(!isSel)for(var k=0;k<boxes.length;k++){var b=boxes[k];if(bx<b[0]+b[2]+4&&bx+w+4>b[0]&&by<b[1]+b[3]+4&&by+h+4>b[1]){hit=true;break}}
   if(hit){H+='<button type="button" class="xp-dot" style="left:'+a[0].toFixed(0)+'px;top:'+a[1].toFixed(0)+'px" data-id="'+p.id+'" aria-label="'+esc(p.titulo)+', '+priceFull(p)+'"></button>';return}
   boxes.push([bx,by,w,h]);
   H+='<button type="button" class="xp-pin'+(isSel?' is-sel':'')+(mode==='yield'?' y'+(inv(p).yield>=8?' hi':''):'')+(p.select?' is-select':'')+'" style="left:'+a[0].toFixed(0)+'px;top:'+a[1].toFixed(0)+'px;z-index:'+(isSel?9:1)+'" data-id="'+p.id+'" aria-label="'+esc(p.titulo)+', '+priceFull(p)+'"><span class="xp-pill">'+txt+'</span><i class="xp-pt"></i></button>'});
  pins.innerHTML=H}
 function inArea(a){var r=area;return a[0]>=r[0]&&a[0]<=r[2]&&a[1]>=r[1]&&a[1]<=r[3]}
 function zoomAt(f,cx,cy){var v=vp();cx=cx==null?v.w/2:cx;cy=cy==null?v.h/2:cy;var n=Math.max(minS(),Math.min(3,st.s*f)),k=n/st.s;st.tx=cx-(cx-st.tx)*k;st.ty=cy-(cy-st.ty)*k;st.s=n;clamp();draw_()}
 var drag=null,moved=false,dstart=null;
 host.addEventListener('pointerdown',function(e){if(e.target.closest('.xp-pin,.xp-dot,button,a'))return;moved=false;
  if(draw){var r=host.getBoundingClientRect();dstart=[e.clientX-r.left,e.clientY-r.top];dbox.hidden=false;host.setPointerCapture(e.pointerId);return}
  drag={x:e.clientX,y:e.clientY,tx:st.tx,ty:st.ty};host.setPointerCapture(e.pointerId);host.classList.add('is-drag')});
 host.addEventListener('pointermove',function(e){if(dstart){var r=host.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;dbox.style.cssText='left:'+Math.min(x,dstart[0])+'px;top:'+Math.min(y,dstart[1])+'px;width:'+Math.abs(x-dstart[0])+'px;height:'+Math.abs(y-dstart[1])+'px';return}
  if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;st.tx=drag.tx+dx;st.ty=drag.ty+dy;clamp();draw_();if(moved&&o.onMove)o.onMove()});
 host.addEventListener('pointerup',function(e){if(dstart){var r=host.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;var a=[Math.min(x,dstart[0]),Math.min(y,dstart[1]),Math.max(x,dstart[0]),Math.max(y,dstart[1])];dstart=null;dbox.hidden=true;draw=false;host.classList.remove('is-draw');
   if(a[2]-a[0]>20&&a[3]-a[1]>20){area=a;if(o.onArea)o.onArea(items.filter(function(p){return inArea(pxy(p))}))}draw_();return}
  drag=null;host.classList.remove('is-drag')});
 host.addEventListener('wheel',function(e){if(o.noWheel)return;e.preventDefault();var r=host.getBoundingClientRect();zoomAt(e.deltaY<0?1.2:1/1.2,e.clientX-r.left,e.clientY-r.top);if(o.onMove)o.onMove()},{passive:false});
 pins.addEventListener('click',function(e){var b=e.target.closest('[data-id]');if(!b)return;sel=b.dataset.id;draw_();if(o.onSelect)o.onSelect(sel,pxy(items.filter(function(p){return p.id===sel})[0]))});
 pins.addEventListener('mouseover',function(e){var b=e.target.closest('[data-id]');if(b&&o.onHover)o.onHover(b.dataset.id)});
 if(window.ResizeObserver)new ResizeObserver(function(){if(!ready&&vp().w>10){ready=true;fit()}else draw_()}).observe(host);
 setTimeout(function(){if(!ready&&vp().w>10){ready=true;fit()}},0);
 var api={zoom:function(f){zoomAt(f)},fit:fit,redraw:draw_,
  set:function(list,keep){items=list;if(!keep)area=null;if(sel&&!items.some(function(p){return p.id===sel}))sel=null;draw_()},
  select:function(id,center){sel=id;if(center){var p=items.filter(function(q){return q.id===id})[0];if(p){var v=vp(),pp=pad(),a=proj(c,p.lat,p.lon);st.tx=pp.l+(v.w-pp.l-pp.r)/2-a[0]*st.s;st.ty=pp.t+(v.h-pp.t-pp.b)/2-a[1]*st.s;clamp()}}draw_()},
  hover:function(id){hov=id;draw_()},
  startDraw:function(){draw=!draw;host.classList.toggle('is-draw',draw);return draw},clearArea:function(){area=null;draw_()},hasArea:function(){return !!area},
  setMode:function(x){mode=x;draw_()},setPad:function(p){o.pad=p},pxy:pxy,sel:function(){return sel},
  view:function(){return null},setView:function(){},isReady:function(){return ready}};
 return api}

/* ---------- Bloques de estado y vacíos ---------- */
function xBlock(kind,o){o=o||{};var d={
 vacio:['search','No encontramos propiedades con estos filtros','Amplía la zona o quita algún filtro. También puedes crear una alerta y te avisamos cuando aparezca algo.'],
 error:['refresh','No pudimos cargar los resultados','Revisa tu conexión e inténtalo de nuevo. Si continúa, escríbenos a contacto@ejemplo.com.'],
 sinpermiso:['lock','Esta vista requiere una cuenta','Inicia sesión para ver las herramientas de inversión y tus propiedades guardadas.'],
 offline:['wifi','Sin conexión','Mostramos los últimos resultados guardados en tu dispositivo.']}[kind];
 var b={vacio:'<a class="xp-btn dark" href="MX-SCR-106.html'+(o.q?'?'+o.q:'')+'">Ver sugerencias</a><button type="button" class="xp-btn ghost" data-xp-clear>Quitar filtros</button>',
 error:'<button type="button" class="xp-btn dark" onclick="location.search=location.search.replace(/[?&]estado=[^&]*/,\'\').replace(/^&/,\'?\')">Reintentar</button><a class="xp-btn ghost" href="MX-SCR-101.html">Volver al inicio</a>',
 sinpermiso:'<a class="xp-btn dark" href="MX-SCR-201.html">Iniciar sesión</a><a class="xp-btn ghost" href="MX-SCR-202.html">Crear cuenta</a>',offline:''}[kind];
 return '<div class="xp-block" role="status"><span class="xp-bi">'+ic(d[0],26)+'</span><h2>'+d[1]+'</h2><p>'+d[2]+'</p><div class="xp-bb">'+b+'</div></div>'}
function xOffline(){return '<div class="xp-offline" role="status">'+ic('wifi',16)+' Sin conexión · mostrando los últimos resultados guardados <button type="button" onclick="location.reload()">Reintentar</button></div>'}

/* ---------- Chips de filtro con popover ---------- */
function xChips(F,o){o=o||{};var m=mkt(),np=(F.pmin||F.pmax)?1:0,nt=uniqTipos(F.tipos).length,nh=F.hab?1:0,no=(F.op&&!o.inv)?1:0,nm=(F.ban?1:0)+(F.m2||F.m2max?1:0)+(F.mascotas?1:0)+F.amen.length+(F.select?1:0)+(F.verif?1:0)+(F.ya?1:0);
 var c=function(k,i,name,l,n){return '<button type="button" class="xp-chip'+(n?' on':'')+'" data-chip="'+k+'" aria-haspopup="dialog" aria-expanded="false" aria-label="'+esc(name+(n?', filtro activo: '+l:', sin filtro'))+'">'+ic(i,17)+'<span>'+esc(l)+'</span>'+ic('down',14)+'</button>'};
 return '<div class="xp-chips" role="group" aria-label="Filtros de búsqueda">'+
 (o.inv?'':c('op','tag','Operación',F.op==='venta'?'Comprar':F.op==='renta'?'Rentar':'Comprar o rentar',no))+
 c('precio','dollar','Rango de precio',np?(F.pmin&&F.pmax?fmtM(F.pmin,m)+' – '+fmtM(F.pmax,m):F.pmax?'Hasta '+fmtM(F.pmax,m):'Desde '+fmtM(F.pmin,m)):'Rango de precio',np)+
 c('tipo','home','Tipo de propiedad',nt?(nt===1?tipoShortLabel(F.tipos[0],m):nt+' tipos'):'Tipo de propiedad',nt)+
 c('hab','bed','Habitaciones',nh?F.hab+'+ habitaciones':'Habitaciones',nh)+
 '<button type="button" class="xp-chip'+(nm?' on':'')+'" data-chip="mas" aria-label="'+(nm?'Más filtros, '+nm+(nm===1?' activo':' activos'):'Más filtros, ninguno activo')+'">'+ic('sliders',17)+'<span>Más filtros</span>'+(nm?'<b class="xp-cnt" aria-hidden="true">'+nm+'</b>':'')+'</button>'+
 (o.inv
  ? c('ymin','trend','Rentabilidad mínima',F.ymin?'Rentab. ≥ '+F.ymin+'%':'Rentabilidad mínima',F.ymin?1:0)
  : '<button type="button" class="xp-chip inv" data-chip="inv" aria-pressed="false">'+ic('chart',17)+'<span>Inversionista</span></button>')+
 '</div>'}
function goParams(F,id){location.href=id+'?'+Fq(F)}
function bindChips(root,getF,onChange,o){o=o||{};var m=mkt();
 function done(G,k){xPopClose();onChange(G);var nb=$q('[data-chip="'+k+'"]');if(nb)try{nb.focus({preventScroll:true})}catch(e){}}
 $$q('[data-chip]',root).forEach(function(b){b.onclick=function(e){e.stopPropagation();var k=b.dataset.chip,F=getF(),G=JSON.parse(JSON.stringify(F));
  if(b.getAttribute('aria-expanded')==='true'){xPopClose();return}
  if(k==='mas'){location.href='MX-SCR-105.html?'+Fq(F)+(scr()?'&de='+scr():'')+keepView();return}
  if(k==='inv'){location.href=(o.inv?'MX-SCR-102.html?':'MX-SCR-126.html?')+Fq(F);return}
  var h='',P=m.code==='MX'?18:1,cur=m.code==='MX'?'MX$':'US$';
  if(k==='op')h='<div class="xp-pp"><h4 id="xp-pph">Operación</h4><div class="xp-pills" role="radiogroup" aria-labelledby="xp-pph">'+[['','Todas'],['venta','Comprar'],['renta','Rentar']].map(function(v){return '<button type="button" role="radio" aria-checked="'+(F.op===v[0])+'" data-o="'+v[0]+'" class="'+(F.op===v[0]?'on':'')+'">'+v[1]+'</button>'}).join('')+'</div><p class="xp-mu">Comprar muestra el precio total; rentar, el precio mensual.</p></div>';
  if(k==='precio')h='<div class="xp-pp"><h4>Rango de precio <small>'+cur+'</small></h4><div class="xp-two"><label>Mínimo<input id="xp-pmin" inputmode="numeric" autocomplete="off" aria-describedby="xp-perr" value="'+(F.pmin?Math.round(F.pmin*P):'')+'" placeholder="0"></label><label>Máximo<input id="xp-pmax" inputmode="numeric" autocomplete="off" aria-describedby="xp-perr" value="'+(F.pmax?Math.round(F.pmax*P):'')+'" placeholder="Sin límite"></label></div><p class="xp-err" id="xp-perr" role="alert" hidden></p><div class="xp-quick">'+[['Hasta 200K',0,200e3],['200K–500K',200e3,500e3],['500K–1M',500e3,1e6],['Más de 1M',1e6,0]].map(function(q){return '<button type="button" data-q="'+q[1]+','+q[2]+'">'+q[0]+'</button>'}).join('')+'</div><div class="xp-pf"><button type="button" class="xp-link" data-reset>Borrar</button><button type="button" class="xp-btn dark sm" data-apply>Aplicar</button></div></div>';
  if(k==='tipo')h='<div class="xp-pp"><h4>Tipo de propiedad</h4>'+PT.map(function(t){var ck=uniqTipos(F.tipos).indexOf(t)>=0;return '<label class="xp-ck"><input type="checkbox" value="'+t+'"'+(ck?' checked':'')+'><span>'+esc(tipoLabel(t,m))+'</span></label>'}).join('')+'<div class="xp-pf"><button type="button" class="xp-link" data-reset>Borrar</button><button type="button" class="xp-btn dark sm" data-apply>Aplicar</button></div></div>';
  if(k==='hab')h='<div class="xp-pp"><h4 id="xp-pph">Habitaciones</h4><div class="xp-pills" role="radiogroup" aria-labelledby="xp-pph">'+[0,1,2,3,4,5].map(function(n){return '<button type="button" role="radio" aria-checked="'+(F.hab===n)+'" data-h="'+n+'" class="'+(F.hab===n?'on':'')+'">'+(n?n+'+':'Todas')+'</button>'}).join('')+'</div><div class="xp-pf"><span></span><button type="button" class="xp-btn dark sm" data-apply>Aplicar</button></div></div>';
  if(k==='ymin')h='<div class="xp-pp"><h4 id="xp-pph">Rentabilidad bruta mínima</h4><div class="xp-pills" role="radiogroup" aria-labelledby="xp-pph">'+[0,5,6,7,8].map(function(n){return '<button type="button" role="radio" aria-checked="'+(F.ymin===n)+'" data-y="'+n+'" class="'+(F.ymin===n?'on':'')+'">'+(n?n+'%+':'Todas')+'</button>'}).join('')+'</div><p class="xp-mu">Estimación bruta anual sobre propiedades en venta.</p></div>';
  var d=xPop(b,h);d.setAttribute('aria-label',b.getAttribute('aria-label').split(',')[0]);
  var f0=$q('input,button[aria-checked=true],button',d);if(f0)try{f0.focus({preventScroll:true})}catch(x){}
  $$q('[data-o]',d).forEach(function(q){q.onclick=function(){G.op=q.dataset.o;done(G,k)}});
  $$q('[data-y]',d).forEach(function(q){q.onclick=function(){G.ymin=+q.dataset.y;done(G,k)}});
  var pmin=$q('#xp-pmin',d),pmax=$q('#xp-pmax',d),perr=$q('#xp-perr',d);
  function rd(i){return Math.round((+i.value.replace(/\D/g,'')||0)/P)}
  function chk(){if(!pmin)return true;var a=rd(pmin),z=rd(pmax),bad=!!(z&&a>z);perr.hidden=!bad;perr.textContent=bad?'El mínimo no puede superar el máximo. Corrígelo para aplicar.':'';pmin.setAttribute('aria-invalid',bad);pmax.setAttribute('aria-invalid',bad);return !bad}
  if(pmin){pmin.oninput=chk;pmax.oninput=chk}
  $$q('[data-q]',d).forEach(function(q){q.onclick=function(){var v=q.dataset.q.split(',');pmin.value=+v[0]?Math.round(+v[0]*P):'';pmax.value=+v[1]?Math.round(+v[1]*P):'';chk()}});
  $$q('[data-h]',d).forEach(function(q){q.onclick=function(){G.hab=+q.dataset.h;$$q('[data-h]',d).forEach(function(z){z.classList.toggle('on',z===q);z.setAttribute('aria-checked',z===q)})}});
  var r=$q('[data-reset]',d);if(r)r.onclick=function(){if(k==='precio'){G.pmin=0;G.pmax=0}else G.tipos=[];done(G,k)};
  var ap=$q('[data-apply]',d);if(ap)ap.onclick=function(){if(k==='precio'){if(!chk()){pmin.focus();return}G.pmin=rd(pmin);G.pmax=rd(pmax)}
   if(k==='tipo')G.tipos=uniqTipos($$q('input:checked',d).map(function(i){return i.value}));done(G,k)};
  d.addEventListener('keydown',function(e){if(e.key==='Escape'){xPopClose();b.focus()}else if(e.key==='Enter'&&e.target.tagName==='INPUT'&&ap){e.preventDefault();ap.click()}})}})}

/* ---------- Buscador inmobiliario nativo: país · ¿Dónde buscas? · Operación / Tipo · Presupuesto ---------- */
function opTypeText(F,m){
 var op=F.op==='venta'?'Comprar':F.op==='renta'?'Rentar':'Comprar · Rentar';
 var ts=uniqTipos(F.tipos);
 var tp=ts.length?(ts.length===1?tipoShortLabel(ts[0],m):ts.length+' tipos'):'';
 return tp?op+' · '+tp:op;
}
function budgetText(F,m){
 if(F.pmin&&F.pmax)return fmtM(F.pmin,m)+' – '+fmtM(F.pmax,m);
 if(F.pmin)return 'Desde '+fmtM(F.pmin,m);
 if(F.pmax)return 'Hasta '+fmtM(F.pmax,m);
 return 'Cualquiera';
}
function xSearch(F,o){o=o||{};var m=mkt();
 return '<form class="xp-search'+(o.compact?' compact':'')+(o.hero?' hero':'')+'" role="search" aria-label="Buscar propiedades" onsubmit="return false">'+
 '<button type="button" class="xp-s-pais" aria-haspopup="dialog" aria-expanded="false" aria-label="País: '+m.nombre+'. Cambiar país">'+ic('pin',15)+'<b>'+(m.code==='MX'?'MX':'RD')+'</b>'+ic('down',12)+'</button>'+
 '<label class="xp-s-q">'+ic('search',19)+'<span class="xp-s-ql"><small class="xp-s-lbl">¿Dónde buscas?</small><input id="xp-q" type="search" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="xp-sug-l" placeholder="'+(o.compact?'Zona, colonia o ciudad':'Zona, barrio o proyecto en '+(m.code==='MX'?'CDMX':'Punta Cana'))+'" value="'+esc(F.zona||F.q)+'" aria-label="¿Dónde buscas? Zona o ciudad en '+(m.code==='MX'?'Ciudad de México':'Punta Cana')+'"></span></label>'+
 '<button type="button" class="xp-s-f" data-s="optype" aria-haspopup="dialog" aria-expanded="false"><b>Operación / Tipo</b><span id="xp-sot">'+esc(opTypeText(F,m))+'</span></button>'+
 '<button type="button" class="xp-s-f" data-s="budget" aria-haspopup="dialog" aria-expanded="false"><b>Presupuesto</b><span id="xp-sbg">'+esc(budgetText(F,m))+'</span></button>'+
 '<button type="submit" class="xp-s-go" aria-label="Buscar propiedades">'+ic('search',20)+'</button></form>'}
function mOrder(m){return m.code==='MX'?[MARKETS.MX,MARKETS.DO]:[MARKETS.DO,MARKETS.MX]}
function hiTxt(t,v){if(!v)return esc(t);var n=norm(t),i=n.indexOf(v);if(i<0||n.length!==t.length)return esc(t);return esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+v.length))+'</mark>'+esc(t.slice(i+v.length))}
function bindSearch(root,getF,onChange,m,opts){opts=opts||{};var q=$q('#xp-q',root);if(!q)return;var act=-1,opts_=[];
 var cross=opts.cross||function(G){location.href=(location.pathname.split('/').pop()||'MX-SCR-103.html')+'?'+Fq(G)};
 function syncBar(G){var sot=$q('#xp-sot',root),sbg=$q('#xp-sbg',root);if(sot)sot.textContent=opTypeText(G,m);if(sbg)sbg.textContent=budgetText(G,m)}
 function pick(G){xPopClose();syncBar(G);lastSave(G,MARKETS[G.pais]||m);if(G.pais&&G.pais!==m.code)cross(G);else onChange(G,true)}
 function base(){var G=JSON.parse(JSON.stringify(getF()));G.pais=m.code;return G}
 function reset(G,pais){G.pais=pais;G.q='';G.zona='';if(pais!==m.code){G.pmin=0;G.pmax=0;G.tipos=[];G.amen=[];G.hab=0;G.ban=0;G.m2=0;G.m2max=0}return G}
 function build(){var v=norm(q.value),al=aliasOf(v),h='',n=0,last=lastGet();opts_=[];
  var opt=function(kind,data,icon,title,sub){var id='xp-o-'+(n++);opts_.push({id:id,kind:kind,data:data});return '<div role="option" id="'+id+'" class="xp-op" aria-selected="false" data-i="'+(n-1)+'">'+ic(icon,18)+'<span><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span></div>'};
  if(!v&&last.qs&&(last.zona||last.q)){h+='<div role="group" aria-labelledby="xp-g-r"><h4 id="xp-g-r" role="presentation">Búsqueda reciente</h4>'+opt('last',last,'refresh',esc(last.zona||'“'+last.q+'”'),esc(MARKETS[last.pais==='MX'?'MX':'DO'].ciudad+(last.op?' · '+(last.op==='venta'?'Comprar':'Rentar'):'')))+'</div>'}
  mOrder(m).forEach(function(M){var zs=zoneList(M),ks=Object.keys(zs),hitM=al===M.code;
   var list=ks.filter(function(z){return !v||hitM||norm(z).indexOf(v)>=0}).sort(function(a,b){var ia=norm(a).indexOf(v),ib=norm(b).indexOf(v);return (v&&!hitM?(ia===0?0:1)-(ib===0?0:1):0)||zs[b].length-zs[a].length}).slice(0,v?6:(M===m?5:3));
   if(!list.length&&!hitM)return;
   h+='<div role="group" aria-labelledby="xp-g-'+M.code+'"><h4 id="xp-g-'+M.code+'" role="presentation">'+(M.code==='MX'?'México · CDMX':'República Dominicana · Punta Cana')+' <i>'+M.moneda+'</i></h4>';
   if(hitM||(v&&M!==m&&list.length))h+=opt('all',M.code,'map','Todo '+esc(M.ciudad),allItems(M).length+' propiedades'+(M!==m?' · cambia a '+esc(M.nombre):''));
   list.forEach(function(z){var ch=zs[z].slice().sort(function(a,b){return usd(a)-usd(b)})[0];h+=opt('zona',{z:z,p:M.code},'pin',hiTxt(z,hitM?'':v),zs[z].length+(zs[z].length===1?' propiedad':' propiedades')+' · desde '+priceShort(ch))});
   h+='</div>'});
  if(v&&!al)h+='<div role="group" aria-label="Texto libre">'+opt('text',q.value.trim(),'search','Buscar «'+esc(q.value.trim())+'»','en títulos, zonas y tipos de '+esc(m.ciudad))+'</div>';
  if(!opts_.length)h+='<p class="xp-mu">Sin zonas con ese nombre. Prueba con «Bávaro», «Cap Cana» o «Polanco».</p>';
  return '<div class="xp-sug"><div role="listbox" id="xp-sug-l" aria-label="Sugerencias de zona por país">'+h+'</div></div>'}
 function setAct(i){var d=popEl;if(!d||!opts_.length)return;act=(i+opts_.length)%opts_.length;$$q('.xp-op',d).forEach(function(e){var on=+e.dataset.i===act;e.classList.toggle('is-act',on);e.setAttribute('aria-selected',on);if(on)e.scrollIntoView({block:'nearest'})});q.setAttribute('aria-activedescendant',opts_[act].id)}
 function choose(o){var G=base();
  if(o.kind==='zona'){reset(G,o.data.p);G.zona=o.data.z;q.value=o.data.z;pick(G)}
  else if(o.kind==='all'){reset(G,o.data);q.value='';pick(G)}
  else if(o.kind==='last'){var L=o.data;xPopClose();if(L.pais!==m.code){location.href=(location.pathname.split('/').pop())+'?'+L.qs;return}var H=reset(G,m.code);H.zona=L.zona;H.q=L.q;if(L.op)H.op=L.op;q.value=L.zona||L.q;pick(H)}
  else{submit()}}
 function open(){act=-1;var d=xPop(q.parentNode,build(),null,'xp-pop-sug','none');q.setAttribute('aria-expanded','true');q.removeAttribute('aria-activedescendant');
  $$q('.xp-op',d).forEach(function(e){e.addEventListener('mousedown',function(ev){ev.preventDefault()});e.onclick=function(ev){ev.stopPropagation();choose(opts_[+e.dataset.i])}});
  var nz=$$q('.xp-op',d).length;live(nz?nz+(nz===1?' sugerencia':' sugerencias')+'. Usa las flechas para elegir':'Sin sugerencias')}
 function submit(){var G=base(),raw=q.value.trim(),v=norm(raw),al=aliasOf(v);xPopClose();
  if(al&&!Object.keys(zoneList(MARKETS[al])).some(function(z){return norm(z)===v})){reset(G,al);q.value='';pick(G);return}
  var hit=null;mOrder(m).some(function(M){var z=Object.keys(zoneList(M)).filter(function(z){return norm(z)===v})[0];if(z){hit={z:z,p:M.code};return true}});
  if(hit){reset(G,hit.p);G.zona=hit.z;q.value=hit.z}else{G.zona='';G.q=raw}pick(G)}
 q.onfocus=open;q.oninput=open;q.onclick=function(e){e.stopPropagation();if(!popEl)open()};
 q.onkeydown=function(e){var k=e.key;
  if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();if(!popEl)open();setAct(act<0?(k==='ArrowDown'?0:-1):act+(k==='ArrowDown'?1:-1));return}
  if(k==='Home'&&popEl&&act>=0){e.preventDefault();setAct(0);return}if(k==='End'&&popEl&&act>=0){e.preventDefault();setAct(-1);return}
  if(k==='Enter'){e.preventDefault();if(popEl&&act>=0&&opts_[act])choose(opts_[act]);else submit();return}
  if(k==='Escape'){if(popEl){e.preventDefault();e.stopPropagation();xPopClose()}else if(q.value){q.value=''}return}
  if(k==='Tab')xPopClose()};
 $q('.xp-s-go',root).onclick=function(e){e.preventDefault();submit()};
 var pb=$q('.xp-s-pais',root);if(pb)pb.onclick=function(e){e.stopPropagation();if(pb.getAttribute('aria-expanded')==='true'){xPopClose();return}
  var d=xPop(pb,'<div class="xp-pp xp-paises"><h4 id="xp-pa-h">País y mercado</h4><div role="radiogroup" aria-labelledby="xp-pa-h">'+mOrder(MARKETS.DO).map(function(M){return '<button type="button" role="radio" aria-checked="'+(M===m)+'" data-pais="'+M.code+'" class="'+(M===m?'on':'')+'"><b>'+esc(M.nombre)+'</b><small>'+esc(M.ciudad)+' · precios en '+curPref(M.moneda)+'</small></button>'}).join('')+'</div></div>');
  d.setAttribute('aria-label','Elegir país');var cb=$q('[aria-checked=true]',d);if(cb)cb.focus();
  $$q('[data-pais]',d).forEach(function(b){b.onclick=function(){var p=b.dataset.pais;if(p===m.code){xPopClose();pb.focus();return}pick(reset(base(),p))}});
  d.addEventListener('keydown',function(e){var bs=$$q('[data-pais]',d),i=bs.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();bs[(i+1)%bs.length].focus()}else if(e.key==='Escape'){xPopClose();pb.focus()}})};
 $$q('[data-s]',root).forEach(function(b){b.onclick=function(e){e.stopPropagation();
  if(b.getAttribute('aria-expanded')==='true'){xPopClose();return}
  var k=b.dataset.s,G=base(),P=m.code==='MX'?18:1,cur=m.code==='MX'?'MX$':'US$';
  var applyDraft=function(G2){
   xPopClose();syncBar(G2);
   if(opts.onDraft){opts.onDraft(G2);b.focus()}
   else pick(G2);
  };
  if(k==='optype'){
   var d=xPop(b,'<div class="xp-pp"><h4 id="xp-ot-h">Operación</h4><div class="xp-pills" role="radiogroup" aria-labelledby="xp-ot-h">'+[['','Todas'],['venta','Comprar'],['renta','Rentar']].map(function(v){return '<button type="button" role="radio" aria-checked="'+(G.op===v[0])+'" data-o="'+v[0]+'" class="'+(G.op===v[0]?'on':'')+'">'+v[1]+'</button>'}).join('')+'</div><h4 class="xp-subh">Tipo de inmueble</h4><div class="xp-pills" role="group" aria-label="Tipo de inmueble">'+PT.map(function(t){var on=uniqTipos(G.tipos).indexOf(t)>=0;return '<button type="button" data-t="'+t+'" aria-pressed="'+on+'" class="'+(on?'on':'')+'">'+esc(tipoShortLabel(t,m))+'</button>'}).join('')+'</div><div class="xp-pf"><button type="button" class="xp-link" data-reset>Borrar</button><button type="button" class="xp-btn dark sm" data-apply>Aplicar</button></div></div>');
   d.setAttribute('aria-label','Operación y tipo de inmueble');
   $$q('[data-o]',d).forEach(function(z){z.onclick=function(){G.op=z.dataset.o;$$q('[data-o]',d).forEach(function(x){x.classList.toggle('on',x===z);x.setAttribute('aria-checked',x===z)})}});
   $$q('[data-t]',d).forEach(function(z){z.onclick=function(){var t=z.dataset.t,i=G.tipos.indexOf(t);if(i>=0)G.tipos.splice(i,1);else G.tipos.push(t);z.classList.toggle('on',i<0);z.setAttribute('aria-pressed',i<0)}});
   $q('[data-reset]',d).onclick=function(){G.op='';G.tipos=[];applyDraft(G)};
   $q('[data-apply]',d).onclick=function(){applyDraft(G)};
   d.addEventListener('keydown',function(ev){if(ev.key==='Escape'){xPopClose();b.focus()}});
  }else if(k==='budget'){
   var d=xPop(b,'<div class="xp-pp"><h4>Presupuesto <small>'+cur+'</small></h4><div class="xp-two"><label>Mínimo<input id="xp-spmin" inputmode="numeric" autocomplete="off" aria-describedby="xp-sperr" value="'+(G.pmin?Math.round(G.pmin*P):'')+'" placeholder="0"></label><label>Máximo<input id="xp-spmax" inputmode="numeric" autocomplete="off" aria-describedby="xp-sperr" value="'+(G.pmax?Math.round(G.pmax*P):'')+'" placeholder="Sin límite"></label></div><p class="xp-err" id="xp-sperr" role="alert" hidden></p><div class="xp-quick">'+[['Hasta 200K',0,200e3],['200K–500K',200e3,500e3],['500K–1M',500e3,1e6],['Más de 1M',1e6,0]].map(function(q2){return '<button type="button" data-q="'+q2[1]+','+q2[2]+'">'+q2[0]+'</button>'}).join('')+'</div><div class="xp-pf"><button type="button" class="xp-link" data-reset>Borrar</button><button type="button" class="xp-btn dark sm" data-apply>Aplicar</button></div></div>');
   d.setAttribute('aria-label','Presupuesto');
   var p1=$q('#xp-spmin',d),p2=$q('#xp-spmax',d),pe=$q('#xp-sperr',d);
   var rd=function(i){return Math.round((+i.value.replace(/\D/g,'')||0)/P)};
   var chk=function(){var a=rd(p1),z=rd(p2),bad=!!(z&&a>z);pe.hidden=!bad;pe.textContent=bad?'El mínimo no puede superar el máximo.':'';p1.setAttribute('aria-invalid',bad);p2.setAttribute('aria-invalid',bad);return !bad};
   p1.oninput=chk;p2.oninput=chk;
   $$q('[data-q]',d).forEach(function(z){z.onclick=function(){var v=z.dataset.q.split(',');p1.value=+v[0]?Math.round(+v[0]*P):'';p2.value=+v[1]?Math.round(+v[1]*P):'';chk()}});
   $q('[data-reset]',d).onclick=function(){G.pmin=0;G.pmax=0;applyDraft(G)};
   $q('[data-apply]',d).onclick=function(){if(!chk()){p1.focus();return}G.pmin=rd(p1);G.pmax=rd(p2);applyDraft(G)};
   d.addEventListener('keydown',function(ev){if(ev.key==='Escape'){xPopClose();b.focus()}else if(ev.key==='Enter'&&ev.target.tagName==='INPUT'){ev.preventDefault();$q('[data-apply]',d).click()}});
  }
 }});
 return {sync:syncBar};
}

/* ---------- Controles del mapa ---------- */
function xCtl(){return '<div class="xp-ctl"><div class="xp-ctl-g"><button type="button" data-z="in" aria-label="Acercar">'+ic('plus',20)+'</button><button type="button" data-z="out" aria-label="Alejar">'+ic('minus',20)+'</button></div><button type="button" class="xp-ctl-b" data-z="loc" aria-label="Ver todas las propiedades">'+ic('locate',20)+'</button><button type="button" class="xp-ctl-b" data-z="draw" aria-label="Dibujar área de búsqueda" aria-pressed="false">'+ic('draw',20)+'</button></div>'}
function bindCtl(root,map,getList,onArea){$$q('[data-z]',root).forEach(function(b){b.onclick=function(){var k=b.dataset.z;if(k==='in')map.zoom(1.35);else if(k==='out')map.zoom(1/1.35);else if(k==='loc'){map.clearArea();map.fit(getList());onArea&&onArea(null)}else{var on=map.startDraw();b.setAttribute('aria-pressed',on);if(on)say('Dibuja un rectángulo sobre el mapa para acotar la búsqueda')}}})}

/* ---------- Estado compartido de una vista de exploración ---------- */
function XS(){var s={m:mkt(),F:F0(),st:xSt(),sort:'relevancia',sub:[]},q0=Q();s.base=allItems(s.m);
 s.vista=['lista','mapa'].indexOf(q0.get('vista'))>=0?q0.get('vista'):'';
 var mp=(q0.get('mapa')||'').split(',').map(Number);s.pos=mp.length===3&&mp.every(function(n){return isFinite(n)})?mp:null;
 s.list=function(){return s.st==='vacio'?[]:sortItems(Fapply(s.base,s.F),s.sort)};
 s.url=function(){var q=Q(),x='?'+Fq(s.F);['estado','notas','areas','de'].forEach(function(k){if(q.get(k))x+='&'+k+'='+encodeURIComponent(q.get(k))});if(s.vista)x+='&vista='+s.vista;if(s.pos)x+='&mapa='+s.pos[0].toFixed(5)+','+s.pos[1].toFixed(5)+','+(+s.pos[2]).toFixed(2);try{history.replaceState(history.state,'',x)}catch(e){}};
 s.set=function(G,fit){s.F=Fok(G);s.F.pais=s.m.code;if(fit)s.pos=null;s.url();lastSave(s.F,s.m);s.sub.forEach(function(f){f(fit)});var n=s.list().length;live(n?n+(n===1?' propiedad':' propiedades')+' con los filtros actuales':'Sin resultados con estos filtros')};
 s.move=function(v){if(v){s.pos=v;s.url()}};
 if(['102','103','104','126'].indexOf(scr())>=0){s.url();lastSave(s.F,s.m)}
 return s}
function sortSel(s){return '<label class="xp-sortl">Ordenar por<select class="xp-sort" aria-label="Ordenar resultados"><option value="relevancia">Relevancia</option><option value="precio-asc">Precio: menor a mayor</option><option value="precio-desc">Precio: mayor a menor</option><option value="score">MOVE IN Score</option>'+(s.inv?'<option value="rent">Rentabilidad</option>':'')+'</select></label>'}
function bindClear(root,s){$$q('[data-xp-clear]',root).forEach(function(b){b.onclick=function(){s.set(Object.assign(F0(),{q:'',op:'',pmin:0,pmax:0,tipos:[],hab:0,ban:0,m2:0,m2max:0,mascotas:false,amen:[],select:false,verif:false,ya:false,zona:'',ymin:0}),true)}})}
function xAct(ch){return ch.length?'<div class="xp-act" role="group" aria-label="Filtros activos: '+ch.length+'">'+ch.map(function(c){return '<button type="button" data-rm="'+esc(c[0])+'" aria-label="Quitar filtro: '+esc(c[1])+'">'+esc(c[1])+' '+ic('x',12)+'</button>'}).join('')+'<button type="button" class="xp-link" data-xp-clear>Limpiar todo</button></div>':''}
function bindAct(root,s){$$q('[data-rm]',root).forEach(function(b,i){b.onclick=function(){s.set(Fremove(s.F,b.dataset.rm),true);var r=$$q('[data-rm]',root),nx=r[Math.min(i,r.length-1)]||$q('[data-chip]');if(nx)try{nx.focus({preventScroll:true})}catch(e){}}})}
function secMore(href,txt){return '<a class="xp-sec-more" href="'+href+'"><span>'+txt+'</span><span class="mx-sec-arrow" aria-hidden="true">'+ic('right',16)+'</span></a>'}

/* ======================= 102 · Explorar en el mapa ======================= */
function r102(){var s=XS(),id='MX-SCR-102',app=$q('#app'),st=s.st,view='grid';document.title='Explorar en el mapa · MOVE IN';document.body.classList.add('xp-body');
 app.innerHTML='<div class="xp-ex" data-st="'+st+'"><div class="xp-mapw" id="xp-map"></div><div class="xp-ui">'+xNav({float:true})+(st==='offline'?xOffline():'')+xSearch(s.F)+xCtl()+'<div class="xp-fill"></div><div class="xp-bot"><div id="xp-chips"></div>'+
 '<section class="xp-panel" aria-label="Resultados"><button type="button" class="xp-grab" aria-label="Expandir o contraer lista"></button><div class="xp-ph-h"><div><h1 id="xp-count"></h1><p>Mostrando las mejores opciones para ti</p></div><div class="xp-ph-r">'+sortSel(s)+'<div class="xp-vt" role="group" aria-label="Vista"><button type="button" class="on" data-v="grid" aria-label="Vista en cuadrícula">'+ic('grid',20)+'</button><button type="button" data-v="list" aria-label="Vista en lista">'+ic('list',20)+'</button></div></div></div><div class="xp-railw"><button type="button" class="xp-rn xp-rp" aria-label="Propiedades anteriores" aria-controls="xp-rail" disabled>'+ic('left',20)+'</button><div class="xp-rail" id="xp-rail" role="region" aria-label="Carrusel de resultados" tabindex="0"></div><button type="button" class="xp-rn" aria-label="Más propiedades" aria-controls="xp-rail">'+ic('right',20)+'</button></div></section></div></div>'+
 ((st==='error'||st==='sinpermiso')?'<div class="xp-overlay">'+xBlock(st)+'</div>':'')+'</div>'+xNotes(id)+'<button type="button" class="xp-fab-m" hidden></button>';
 xMenuInit();var host=$q('#xp-map'),panel=$q('.xp-panel'),map=null,sb=null;
 function pad(){return {t:150,r:90,l:30,b:panel.offsetHeight+86}}
 function paint(fit){var L=s.list();$q('#xp-chips').innerHTML=xChips(s.F);bindChips($q('#xp-chips'),function(){return s.F},function(G){s.set(G,true)});
  if(sb)sb.sync(s.F);
  $q('#xp-count').textContent=st==='carga'?'Buscando propiedades…':(st==='error'?'Resultados no disponibles':L.length+(L.length===1?' propiedad encontrada':' propiedades encontradas'));
  var rail=$q('#xp-rail');
  if(st==='carga')rail.innerHTML=skelCards(4);else if(st==='error'||st==='sinpermiso')rail.innerHTML=skelCards(4).replace(/xp-sk/g,'xp-sk off');else if(!L.length)rail.innerHTML=xBlock('vacio',{q:Fq(s.F)});else rail.innerHTML=L.map(function(p){return xCard(p,{v:'map',sel:p.id===(map&&map.sel())})}).join('');
  bindClear(panel,s);
  $$q('.xp-card',rail).forEach(function(c){c.onmouseenter=function(){map&&map.hover(c.dataset.id)};c.onmouseleave=function(){map&&map.hover(null)}});
  if(map){map.setPad(pad());map.set(st==='carga'||st==='error'||st==='sinpermiso'?[]:L,true);if(fit)map.fit(L)}}
 s.sub.push(paint);
 map=xMap(host,{items:[],pad:pad(),view:s.pos,onMove:function(){s.move(map.view())},onSelect:function(pid){var c=$q('.xp-card[data-id="'+pid+'"]');$$q('.xp-card.is-sel').forEach(function(e){e.classList.remove('is-sel')});if(c){c.classList.add('is-sel');c.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})}},onHover:function(pid){var c=$q('.xp-card[data-id="'+pid+'"]');if(c)c.scrollIntoView({behavior:'smooth',inline:'nearest',block:'nearest'})},onArea:function(l){if(l)say(l.length+' propiedades en el área dibujada')}});
 bindCtl($q('.xp-ctl'),map,function(){return s.list()},function(){});
 sb=bindSearch($q('.xp-search'),function(){return s.F},function(G,fit){s.set(G,fit)},s.m);
 $q('.xp-sort').onchange=function(){s.sort=this.value;paint(false)};
 $$q('[data-v]').forEach(function(b){b.setAttribute('aria-pressed',b.classList.contains('on'));b.onclick=function(){view=b.dataset.v;$$q('[data-v]').forEach(function(z){z.classList.toggle('on',z===b);z.setAttribute('aria-pressed',z===b)});panel.classList.toggle('is-list',view==='list');setTimeout(function(){map.setPad(pad());map.redraw()},50)}});
 var rail=$q('#xp-rail'),rp=$q('.xp-rp'),rn=$q('.xp-rn:not(.xp-rp)');
 function rstep(){var c=rail.querySelector('.xp-card');return c?c.offsetWidth+18:300}
 function rsync(){var mx=rail.scrollWidth-rail.clientWidth-2;rp.disabled=rail.scrollLeft<=2;rn.disabled=rail.scrollLeft>=mx}
 rn.onclick=function(){rail.scrollBy({left:rstep(),behavior:'smooth'})};rp.onclick=function(){rail.scrollBy({left:-rstep(),behavior:'smooth'})};
 rail.addEventListener('scroll',function(){clearTimeout(rail._t);rail._t=setTimeout(rsync,80)},{passive:true});s.sub.push(function(){rail.scrollLeft=0;setTimeout(rsync,60)});
 $q('.xp-grab').onclick=function(){panel.classList.toggle('is-min');setTimeout(function(){map.setPad(pad());map.fit(s.list())},260)};
 paint(false);setTimeout(function(){paint(!s.pos);rsync()},30);window.addEventListener('resize',function(){map.setPad(pad());rsync()})}
MXP['MX-SCR-102']=r102;

/* ======================= 103 · Lista + mapa (60/40) ======================= */
function r103CatalogoDev(){
 var app=$q('#app'),params=Q(),keys=['q','operacion','pais','zona','tipo','recamaras','banos','m2min','m2max','mascotas','moneda','preciomin','preciomax'],page=Math.max(0,Math.min(10000,parseInt(params.get('pagina'),10)||0)),map,layer,seq=0;
 document.title='Resultados · MOVE IN';document.body.classList.add('xp-body','xp-b103');
 var css=document.createElement('link');css.rel='stylesheet';css.href='../vendor/leaflet/leaflet.css';document.head.appendChild(css);
 var campo=function(k,l,t){return '<label>'+l+' <input name="'+k+'" type="'+(t||'text')+'" value="'+esc(params.get(k)||'')+'" class="input"></label>'};
 app.innerHTML='<div class="xp-sp3"><header class="xp-nav is-solid"><a class="xp-logo" href="MX-SCR-103.html?catalogo-dev=1"><img src="../assets/logo/MOVE-IN-redondeado-color.svg" alt="MOVE IN"></a></header><div class="xp-sub"><form id="cat-f" class="xp-sub-in" style="display:flex;gap:8px;flex-wrap:wrap;padding:12px">'+campo('q','Buscar')+'<label>Operación <select name="operacion"><option value="">Todas</option><option value="venta">Venta</option><option value="renta">Renta</option></select></label><details class="cat-extra"><summary>Más filtros</summary><div style="display:flex;gap:8px;flex-wrap:wrap;padding:12px">'+campo('pais','País (MX/DO)')+campo('zona','Zona (código)')+'<label>Tipo <select name="tipo"><option value="">Todos</option><option value="departamento">Departamento</option><option value="casa">Casa</option><option value="villa">Villa</option><option value="penthouse">Penthouse</option><option value="estudio">Estudio</option><option value="townhouse">Townhouse</option><option value="local_comercial">Local comercial</option><option value="oficina">Oficina</option><option value="otro">Otro</option></select></label>'+campo('recamaras','Habitaciones mín.','number')+campo('banos','Baños mín.','number')+campo('m2min','m² mín.','number')+campo('m2max','m² máx.','number')+'<label>Moneda <select name="moneda"><option value="">Todas</option><option>MXN</option><option>USD</option><option>DOP</option></select></label>'+campo('preciomin','Precio mín.','number')+campo('preciomax','Precio máx.','number')+'<label>Mascotas <select name="mascotas"><option value="">Todas</option><option value="1">Sí</option><option value="0">No</option></select></label></div></details><button class="xp-btn dark sm">Aplicar filtros</button><a class="xp-btn ghost sm" href="MX-SCR-103.html?catalogo-dev=1">Limpiar</a></form></div><div class="xp-split"><section class="xp-res"><div class="xp-res-h"><div><h1 id="cat-count">Explorar propiedades</h1><p class="xp-mu">Catálogo local · centros de zona aproximados</p></div><button class="xp-btn ghost sm" id="cat-map-toggle">Ocultar mapa</button></div><p id="cat-status" role="status" aria-live="polite">Cargando…</p><div class="xp-grid" id="cat-grid"></div><nav id="cat-pages" aria-label="Páginas de resultados"></nav></section><aside class="xp-mc" aria-label="Mapa por zona"><div id="cat-map" style="height:100%;min-height:420px"></div></aside></div><button class="xp-fab" id="cat-mobile">Mapa</button></div>';
 var form=$q('#cat-f');['operacion','moneda','mascotas','tipo'].forEach(function(k){form.elements[k].value=params.get(k)||''});
 form.onsubmit=function(e){e.preventDefault();var p=new URLSearchParams({'catalogo-dev':'1'});keys.forEach(function(k){var v=form.elements[k].value.trim();if(v)p.set(k,v)});location.search=p.toString()};
 $q('#cat-map-toggle').onclick=function(){var off=$q('.xp-sp3').classList.toggle('no-map');this.textContent=off?'Mostrar mapa':'Ocultar mapa';if(map)setTimeout(function(){map.invalidateSize()},50)};
 $q('#cat-mobile').onclick=function(){var on=$q('.xp-sp3').classList.toggle('show-map');this.textContent=on?'Lista':'Mapa';if(map)setTimeout(function(){map.invalidateSize()},50)};
 if(window.L){map=L.map('cat-map',{scrollWheelZoom:false}).setView([19.43,-99.13],10);mxTileLayer().addTo(map);layer=L.layerGroup().addTo(map)}else $q('#cat-map').textContent='Mapa no disponible.';
 var q=new URLSearchParams({limite:'24',pagina:String(page)});keys.forEach(function(k){if(params.has(k)&&params.get(k)!=='')q.set(k,params.get(k))});var serial=++seq;
 fetch('http://127.0.0.1:3001/api/propiedades?'+q).then(function(r){if(!r.ok)throw Error(r.status===400?'Revisa los filtros indicados.':'No se pudo cargar el catálogo.');return r.json()}).then(function(d){if(serial!==seq)return;var rows=d.propiedades;if(!Array.isArray(rows))throw Error('Respuesta inválida.');$q('#cat-count').textContent=rows.length===1?'1 propiedad en esta página':rows.length+' propiedades en esta página';$q('#cat-status').textContent=rows.length?'':'No hay propiedades para estos filtros.';
  $q('#cat-grid').innerHTML=rows.map(function(p){var price=p.precio===null?'Precio a consultar':money(p)+(p.periodo_precio==='mensual'?' / mes':'');var im=p.fotos&&p.fotos[0]?'<img src="http://127.0.0.1:3001/api/medios/'+encodeURIComponent(p.fotos[0].id)+'" alt="'+esc(p.fotos[0].alternativo||'Fotografía de la propiedad')+'" loading="lazy">':'';var href='MX-SCR-107.html?'+new URLSearchParams({'catalogo-dev':'1',id:p.codigo,origen:location.search});return '<article class="xp-card v-grid"><div class="xp-ph">'+(im||'<span class="cat-empty">Sin fotografía disponible</span>')+'</div><div class="xp-cb"><div class="xp-cb-l"><h3><a class="xp-card-link" href="'+esc(href)+'">'+esc(p.titulo)+'</a></h3><div class="xp-price"><b>'+price+'</b></div><p class="xp-sp">'+esc(p.recamaras)+' hab · '+esc(p.banos)+' baños · '+esc(p.m2_construidos)+' m²</p><p class="xp-loc">'+esc(p.zona||'Zona no disponible')+' · '+esc(p.pais)+'</p></div></div></article>'}).join('');
  $q('#cat-grid').addEventListener('error',function(e){if(e.target.tagName==='IMG'){var span=document.createElement('span');span.className='cat-empty';span.textContent='Fotografía no disponible';e.target.replaceWith(span)}},true);
  if(layer){layer.clearLayers();var bounds=[];rows.forEach(function(p){if(p.zona_lat==null||p.zona_lng==null)return;var lat=Number(p.zona_lat),lng=Number(p.zona_lng);if(!Number.isFinite(lat)||!Number.isFinite(lng))return;bounds.push([lat,lng]);L.circleMarker([lat,lng],{radius:8,color:'#d91a1a'}).addTo(layer).bindTooltip(esc(p.zona||'Zona aproximada'))});if(bounds.length)map.fitBounds(bounds,{padding:[30,30],maxZoom:12})}
  var pp=function(n){var u=new URLSearchParams(location.search);u.set('pagina',String(n));return '?'+u};$q('#cat-pages').innerHTML=(page?'<a class="xp-btn ghost sm" href="'+pp(page-1)+'">Anterior</a> ':'')+(d.hayMas?'<a class="xp-btn ghost sm" href="'+pp(page+1)+'">Siguiente</a>':'');
 }).catch(function(e){$q('#cat-status').textContent=e.message||'No se pudo cargar el catálogo.'});
}
function r103(){if(Q().get('catalogo-dev')==='1'&&['localhost','127.0.0.1'].indexOf(location.hostname)>=0&&location.port==='8000')return r103CatalogoDev();var s=XS(),id='MX-SCR-103',app=$q('#app'),st=s.st,mapOn=true;document.title='Resultados · MOVE IN';document.body.classList.add('xp-body','xp-b103');
 app.innerHTML='<div class="xp-sp3" data-st="'+st+'">'+xNav()+(st==='offline'?xOffline():'')+'<div class="xp-sub"><div class="xp-sub-in">'+xSearch(s.F,{compact:true})+'<div id="xp-chips"></div></div></div>'+
 '<div class="xp-split"><section class="xp-res" aria-label="Resultados"><div class="xp-res-h"><div><h1 id="xp-count"></h1><p class="xp-mu" id="xp-sub"></p></div><div class="xp-ph-r">'+sortSel(s)+'<button type="button" class="xp-btn ghost sm" id="xp-tm">'+ic('map',16)+' <span>Ocultar mapa</span></button></div></div><div id="xp-ac"></div><div class="xp-grid" id="xp-grid"></div></section>'+
 '<aside class="xp-mc" aria-label="Mapa"><div id="xp-map" class="xp-mapw"></div>'+xCtl()+'<button type="button" class="xp-area" id="xp-area">'+ic('search',16)+' Buscar en esta zona</button><div class="xp-prev" id="xp-prev" hidden></div>'+((st==='error'||st==='sinpermiso')?'<div class="xp-overlay sm">'+xBlock(st)+'</div>':'')+'</aside></div>'+
 '<button type="button" class="xp-fab" id="xp-fab">'+ic('map',18)+' <span>Mapa</span></button></div>'+xNotes(id);
 xMenuInit();var map,sb=null;
 function prev(pid){var p=s.base.filter(function(x){return x.id===pid})[0],b=$q('#xp-prev');if(!p){b.hidden=true;return}b.hidden=false;b.innerHTML='<img src="'+foto(p,0)+'" alt="" onerror="this.style.visibility=\'hidden\'"><div><b>'+esc(p.titulo)+'</b><small>'+esc(p.zona)+' · '+p.recamaras+' hab · '+p.m2+' m²</small><strong>'+priceFull(p)+(sfx(p)?' <em>'+sfx(p)+'</em>':'')+'</strong></div><a class="xp-btn dark sm" href="MX-SCR-107.html?id='+p.id+'" onclick="xpRecentAdd(\''+p.id+'\')">Ver ficha</a><button type="button" class="xp-x" aria-label="Cerrar" id="xp-px">'+ic('x',16)+'</button>';$q('#xp-px').onclick=function(){map.select(null);b.hidden=true}}
 function paint(fit){var L=s.list(),ch=activeChips(s.F,s.m);$q('#xp-chips').innerHTML=xChips(s.F);bindChips($q('#xp-chips'),function(){return s.F},function(G){s.set(G,true)});
  if(sb)sb.sync(s.F);
  $q('#xp-count').textContent=st==='carga'?'Buscando propiedades…':L.length+(L.length===1?' propiedad':' propiedades')+' en '+(s.F.zona||s.m.ciudad);$q('#xp-sub').textContent=st==='carga'?'':'Precios en la moneda de cada listado · datos de ejemplo';
  $q('#xp-ac').innerHTML=xAct(ch);bindAct($q('#xp-ac'),s);
  var g=$q('#xp-grid');if(st==='carga')g.innerHTML=skelCards(8,'grid');else if(st==='error'||st==='sinpermiso')g.innerHTML=skelCards(6,'grid');else if(!L.length)g.innerHTML='<div class="xp-span">'+xBlock('vacio',{q:Fq(s.F)})+'</div>';else g.innerHTML=L.map(function(p){return xCard(p,{v:'grid',sel:false})}).join('');
  bindClear(document,s);$$q('.xp-card',g).forEach(function(c){c.onmouseenter=function(){map.hover(c.dataset.id)};c.onmouseleave=function(){map.hover(null)}});
  if(map){map.set(st==='carga'||st==='error'||st==='sinpermiso'?[]:L,true);if(fit)map.fit(L)}$q('#xp-area').hidden=true}
 s.sub.push(paint);
 map=xMap($q('#xp-map'),{items:[],fitMin:.62,pad:{t:60,r:70,b:60,l:40},onSelect:function(pid){prev(pid);var c=$q('.xp-card[data-id="'+pid+'"]');$$q('.xp-card.is-sel').forEach(function(e){e.classList.remove('is-sel')});if(c){c.classList.add('is-sel');c.scrollIntoView({behavior:'smooth',block:'center'})}},view:s.pos,onMove:function(){$q('#xp-area').hidden=false;s.move(map.view())},onArea:function(l){if(l){say(l.length+' propiedades en el área dibujada');$q('#xp-count').textContent=l.length+' propiedades en el área dibujada'}}});
 bindCtl($q('.xp-ctl'),map,function(){return s.list()},function(){paint(false)});
 $q('#xp-area').onclick=function(){this.hidden=true;var all=s.list(),vis=map.inView?map.inView(all):all,c=$q('#xp-count'),g=$q('#xp-grid');c.textContent=vis.length===1?'1 propiedad en esta zona del mapa':vis.length+' propiedades en esta zona del mapa';g.innerHTML=vis.length?vis.map(function(p){return xCard(p,{v:'grid',sel:false})}).join(''):'<div class="xp-span">'+xBlock('vacio',{q:Fq(s.F)})+'</div>';bindClear(document,s);$$q('.xp-card',g).forEach(function(k){k.onmouseenter=function(){map.hover(k.dataset.id)};k.onmouseleave=function(){map.hover(null)}});map.set(vis,true);say(vis.length?vis.length+' propiedades en esta zona del mapa':'No hay propiedades en esta zona del mapa');live(c.textContent)};
 sb=bindSearch($q('.xp-search'),function(){return s.F},function(G,fit){s.set(G,fit)},s.m);
 $q('.xp-sort').onchange=function(){s.sort=this.value;paint(false)};
 $q('#xp-tm').onclick=function(){mapOn=!mapOn;$q('.xp-sp3').classList.toggle('no-map',!mapOn);this.querySelector('span').textContent=mapOn?'Ocultar mapa':'Mostrar mapa'};
 var fab=$q('#xp-fab'),w3=$q('.xp-sp3'),res=$q('.xp-res'),sy=0;
 function vista(on,first){w3.classList.toggle('show-map',on);fab.querySelector('span').textContent=on?'Lista':'Mapa';fab.setAttribute('aria-label',on?'Ver resultados en lista':'Ver resultados en el mapa');s.vista=on?'mapa':'';if(!first)s.url();
  if(on){if(!first)setTimeout(function(){if(!s.pos&&map.isReady())map.fit(s.list());else map.redraw()},50)}else if(!first)requestAnimationFrame(function(){res.scrollTop=sy})}
 fab.onclick=function(){var on=!w3.classList.contains('show-map');if(on)sy=res.scrollTop;vista(on);live(on?'Mostrando el mapa':'Mostrando la lista')};
 if(s.vista==='mapa')vista(true,true);
 paint(false);setTimeout(function(){paint(!s.pos)},30)}
MXP['MX-SCR-103']=r103;

/* ======================= 104 · Móvil: mapa + bottom sheet (QA-09 & QA-10) ======================= */
function r104(){var s=XS(),st=s.st,app=$q('#app'),snap='half',map;document.title='Explorar · móvil · MOVE IN';document.body.classList.add('xp-body','xp-b104');
 var tabs=[['Explorar','search','MX-SCR-104.html?'+Fq(s.F),1],['Guardadas','heart','MX-SCR-116.html'],['Mi Journey','trend','MX-SCR-307.html'],['Perfil','user','MX-SCR-312.html']];
 app.innerHTML='<div class="xp-stage"><div class="xp-phone" data-st="'+st+'"><div class="xp-mapw" id="xp-map"></div>'+
 '<div class="xp-m-top">'+(st==='offline'?xOffline():'')+'<div class="xp-m-bar">'+xSearch(s.F,{compact:true}).replace('</form>','<a class="xp-m-fl" href="MX-SCR-105.html?'+Fq(s.F)+'&de=104" aria-label="Todos los filtros">'+ic('sliders',19)+'</a></form>')+'</div><div id="xp-chips"></div></div>'+
 '<div class="xp-ctl"><div class="xp-ctl-g"><button type="button" data-z="in" aria-label="Acercar">'+ic('plus',20)+'</button><button type="button" data-z="out" aria-label="Alejar">'+ic('minus',20)+'</button></div><button type="button" class="xp-ctl-b" data-z="loc" aria-label="Ver todas">'+ic('locate',20)+'</button><button type="button" class="xp-ctl-b" data-z="draw" aria-label="Dibujar área" aria-pressed="false">'+ic('draw',20)+'</button></div>'+
 '<button type="button" class="xp-area" id="xp-area" hidden>'+ic('search',16)+' Buscar en esta zona</button>'+
 '<div class="xp-prev" id="xp-prev" hidden></div><button type="button" class="xp-ml" id="xp-ml">'+ic('list',16)+' <span>Lista</span></button>'+
 '<section class="xp-sheet" id="xp-sheet" aria-label="Resultados"><div class="xp-sh-h" id="xp-sh-h"><span class="xp-sh-bar" aria-hidden="true"></span><div class="xp-sh-row"><h1 id="xp-count"></h1><button type="button" class="xp-sh-toggle" id="xp-sh-toggle" aria-expanded="false" aria-controls="xp-sh-b" aria-label="Expandir lista de propiedades"><span>Expandir</span>'+ic('up',16)+'</button></div></div><div class="xp-sh-b" id="xp-sh-b"><div class="xp-sh-s">'+sortSel(s)+'<span class="xp-mu" id="xp-sub"></span></div><div class="xp-sl" id="xp-list"></div></div></section>'+
 '<nav class="xp-tabs" aria-label="Navegación">'+tabs.map(function(t){return '<a href="'+t[2]+'"'+(t[3]?' class="on" aria-current="page"':'')+'>'+ic(t[1],22)+'<span>'+t[0]+'</span></a>'}).join('')+'</nav>'+
 ((st==='error'||st==='sinpermiso')?'<div class="xp-overlay">'+xBlock(st)+'</div>':'')+'</div></div>'+xNotes('MX-SCR-104');
 var phone=$q('.xp-phone'),sheet=$q('#xp-sheet'),hh=$q('#xp-sh-h'),sht=$q('#xp-sh-toggle');
 function dims(){var h=phone.clientHeight;return {peek:104,half:Math.round(h*.46),full:h-64-118,H:h-64-118}}
 function place(k,anim){
  var d=dims(),vis=d[k];
  if(anim!==false&&snap!==k){s.vista=k==='full'?'lista':k==='peek'?'mapa':'';s.url()}
  $q('#xp-ml').setAttribute('aria-label',k==='peek'?'Ver resultados en lista':'Ver resultados en el mapa');
  sheet.style.height=d.full+'px';
  sheet.style.transition=anim===false?'none':'transform .28s cubic-bezier(.2,.8,.2,1)';
  sheet.style.transform='translateY('+(d.full-vis)+'px)';
  snap=k;sheet.dataset.snap=k;phone.dataset.sn=k;
  var exp=k==='full';
  sht.setAttribute('aria-expanded',String(exp));
  sht.setAttribute('aria-label',exp?'Contraer lista de propiedades':'Expandir lista de propiedades');
  sht.innerHTML='<span>'+(exp?'Contraer':'Expandir')+'</span>'+ic(exp?'down':'up',16);
  $q('#xp-ml').style.bottom=(64+vis+12)+'px';
  $q('#xp-prev').style.bottom=(64+Math.min(vis,120)+12)+'px';
  $q('#xp-ml span').textContent=k==='peek'?'Lista':'Mapa';
  if(map){map.setPad({t:150,r:10,l:10,b:(k==='peek'?104:d.half)+70})}
 }
 function prev(pid){var p=s.base.filter(function(x){return x.id===pid})[0],b=$q('#xp-prev');if(!p){b.hidden=true;return}place('peek');b.hidden=false;b.innerHTML='<img src="'+foto(p,0)+'" alt="" onerror="this.style.visibility=\'hidden\'"><div><b>'+esc(p.titulo)+'</b><small>'+esc(p.zona)+' · '+p.recamaras+' hab</small><strong>'+priceFull(p)+(sfx(p)?' <em>'+sfx(p)+'</em>':'')+'</strong></div><a class="xp-btn dark sm" href="MX-SCR-107.html?id='+p.id+'" onclick="xpRecentAdd(\''+p.id+'\')">Ver</a><button type="button" class="xp-x" aria-label="Cerrar" id="xp-px">'+ic('x',16)+'</button>';$q('#xp-px').onclick=function(){map.select(null);b.hidden=true}}
 function paint(fit){var L=s.list();$q('#xp-chips').innerHTML=xChips(s.F);bindChips($q('#xp-chips'),function(){return s.F},function(G){s.set(G,true)});
  $q('#xp-count').textContent=st==='carga'?'Buscando…':L.length+(L.length===1?' propiedad':' propiedades')+' · '+(s.F.zona||s.m.ciudad);$q('#xp-sub').textContent='';
  var l=$q('#xp-list');if(st==='carga')l.innerHTML=skelCards(3,'grid');else if(st==='error'||st==='sinpermiso')l.innerHTML=skelCards(2,'grid').replace(/xp-sk/g,'xp-sk off');else if(!L.length)l.innerHTML=xBlock('vacio',{q:Fq(s.F)});else l.innerHTML=L.map(function(p){return xCard(p,{v:'grid'})}).join('');
  bindClear(sheet,s);$q('.xp-m-fl').href='MX-SCR-105.html?'+Fq(s.F)+'&de=104';$q('.xp-tabs a.on').href='MX-SCR-104.html?'+Fq(s.F);
  if(map){map.set(st==='carga'||st==='error'||st==='sinpermiso'?[]:L,true);if(fit)map.fit(L)}$q('#xp-area').hidden=true}
 s.sub.push(paint);
 map=xMap($q('#xp-map'),{items:[],fitMin:.9,view:s.pos,pad:{t:150,r:10,l:10,b:380},onSelect:prev,onMove:function(){$q('#xp-area').hidden=false;s.move(map.view())}});
 $q('#xp-area').onclick=function(){this.hidden=true;var all=s.list(),vis=map.inView?map.inView(all):all,l=$q('#xp-list'),msg=vis.length===1?'1 propiedad en esta zona del mapa':vis.length+' propiedades en esta zona del mapa';$q('#xp-count').textContent=msg;
  l.innerHTML=vis.length?vis.map(function(p){return xCard(p,{v:'grid'})}).join(''):xBlock('vacio',{q:Fq(s.F)});bindClear(sheet,s);map.set(vis,true);if(snap==='peek')place('half');say(vis.length?msg:'No hay propiedades en esta zona del mapa');live(msg)};
 bindCtl(phone,map,function(){return s.list()},function(){});bindSearch($q('.xp-search'),function(){return s.F},function(G,fit){s.set(G,fit)},s.m);
 $q('.xp-sort').onchange=function(){s.sort=this.value;paint(false)};
 $q('.xp-m-fl').onclick=function(){this.href='MX-SCR-105.html?'+Fq(s.F)+'&de=104'+keepView()};
 $q('#xp-ml').onclick=function(){place(snap==='peek'?'full':'peek');live(snap==='peek'?'Mostrando el mapa':'Mostrando la lista')};
 sht.onclick=function(e){e.stopPropagation();var next=snap==='full'?'half':'full';place(next);live(next==='full'?'Lista expandida':'Lista contraída')};
 var drag=null;
 hh.addEventListener('pointerdown',function(e){if(e.target.closest('button'))return;var d=dims();drag={y:e.clientY,vis:d[snap],moved:false};hh.setPointerCapture(e.pointerId);sheet.style.transition='none'});
 hh.addEventListener('pointermove',function(e){if(!drag)return;var d=dims(),dy=e.clientY-drag.y;if(Math.abs(dy)>4)drag.moved=true;var vis=Math.max(d.peek,Math.min(d.full,drag.vis-dy));sheet.style.transform='translateY('+(d.full-vis)+'px)';drag.cur=vis});
 hh.addEventListener('pointerup',function(){if(!drag)return;var d=dims(),v=drag.cur==null?d[snap]:drag.cur,m=drag.moved;drag=null;if(!m){place(snap==='peek'?'half':snap==='half'?'full':'peek');return}var best='peek';['peek','half','full'].forEach(function(k){if(Math.abs(d[k]-v)<Math.abs(d[best]-v))best=k});place(best)});
 var s0=s.vista==='lista'?'full':s.vista==='mapa'?'peek':'half';place(s0,false);paint(false);setTimeout(function(){place(s0,false);paint(!s.pos)},40);window.addEventListener('resize',function(){place(snap,false)})}
MXP['MX-SCR-104']=r104;

/* ======================= 105 · Más filtros (modal) ======================= */
function r105(){var s=XS();r102p105(s);}
function r102p105(s){var st=s.st,m=s.m,G=JSON.parse(JSON.stringify(s.F));
 G.tipos=uniqTipos(G.tipos);
 var keep=location.search;try{history.replaceState(null,'','?'+keep.replace(/^\?/,'').replace(/(^|&)estado=[^&]*/,'').replace(/^&/,''))}catch(e){}
 r102();try{history.replaceState(null,'','?'+keep.replace(/^\?/,''))}catch(e){}
 document.title='Más filtros · MOVE IN';
 var ex=$q('.xp-ex');ex.classList.add('is-bg');
 var us=s.base.map(usd).sort(function(a,b){return a-b}),lo=Math.floor((us[0]||5e4)/1e3)*1e3,hi=Math.ceil((us[us.length-1]||2e6)/1e5)*1e5,N=26,P=m.code==='MX'?18:1;
 var lg=function(v){return Math.exp(Math.log(lo)+(Math.log(hi)-Math.log(lo))*v/100)},inv_=function(x){return 100*(Math.log(Math.max(x,lo))-Math.log(lo))/(Math.log(hi)-Math.log(lo))},nice=function(x){var stp=x>1e6?5e4:x>2e5?1e4:5e3;return Math.round(x/stp)*stp};
 var bins=[];for(var i=0;i<N;i++)bins.push(0);us.forEach(function(u){bins[Math.min(N-1,Math.floor(inv_(u)/100*N))]++});var mx=Math.max.apply(null,bins)||1;
 var amenAll={};s.base.forEach(function(p){(p.amenidades||[]).forEach(function(a){amenAll[a]=(amenAll[a]||0)+1})});var amen=Object.keys(amenAll).sort(function(a,b){return amenAll[b]-amenAll[a]}).slice(0,12);
 var sec=function(t,b,d){return '<section class="xp-fs"><h3>'+t+'</h3>'+(d?'<p class="xp-mu">'+d+'</p>':'')+b+'</section>'};
 var pills=function(k,vals,cur,lab,name){return '<div class="xp-pills" data-k="'+k+'" role="group" aria-label="'+name+'">'+vals.map(function(v){return '<button type="button" data-v="'+v+'" aria-pressed="'+(cur===v)+'" class="'+(cur===v?'on':'')+'">'+lab(v)+'</button>'}).join('')+'</div>'};
 var tIc={Apartamento:'building',Villa:'villa',Casa:'home',Penthouse:'building','Town house':'home',Loft:'building'};
 var curCode=m.code==='MX'?'MX$':'US$';
 var body=st==='carga'?'<div class="xp-fs">'+[1,2,3,4,5,6].map(function(){return '<i class="xp-l w70"></i><i class="xp-l w50"></i><i class="xp-l" style="height:46px"></i>'}).join('')+'</div>':
  (st==='error'||st==='sinpermiso')?'<div class="xp-fs">'+xBlock(st)+'</div>':
  (st==='offline'?'<div class="xp-offline" style="margin:0 0 12px;width:auto;max-width:none">'+ic('wifi',16)+' Sin conexión · los filtros se aplicarán cuando vuelvas a conectarte</div>':'')+
  sec('Operación',pills('op',['','venta','renta'],G.op,function(v){return v==='venta'?'Comprar':v==='renta'?'Rentar':'Todas'},'Operación'))+
  sec('Rango de precio','<div class="xp-hist" aria-hidden="true">'+bins.map(function(b,i){return '<i data-b="'+i+'" style="height:'+Math.max(8,Math.round(b/mx*100))+'%"></i>'}).join('')+'</div><div class="xp-rng"><input type="range" min="0" max="100" step="1" id="xp-r1" aria-label="Precio mínimo"><input type="range" min="0" max="100" step="1" id="xp-r2" aria-label="Precio máximo"></div><div class="xp-two"><label>Mínimo ('+curCode+')<input id="xp-pmin" inputmode="numeric" autocomplete="off" aria-describedby="xp-perr" placeholder="'+compact(lo*P)+'"></label><label>Máximo ('+curCode+')<input id="xp-pmax" inputmode="numeric" autocomplete="off" aria-describedby="xp-perr" placeholder="'+compact(hi*P)+'+"></label></div><p class="xp-err" id="xp-perr" role="alert" hidden></p>','Precios en '+curCode+' · equivalentes para listados en otra moneda')+
  sec('Tipo de propiedad','<div class="xp-types">'+PT.map(function(t){var on=G.tipos.indexOf(t)>=0;return '<button type="button" data-t="'+t+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+ic(tIc[t]||'home',22)+'<span>'+esc(tipoLabel(t,m))+'</span></button>'}).join('')+'</div>')+
  sec('Habitaciones y baños','<div class="xp-fl">Habitaciones</div>'+pills('hab',[0,1,2,3,4,5],G.hab,function(v){return v?v+'+':'Todas'},'Habitaciones mínimas')+'<div class="xp-fl">Baños</div>'+pills('ban',[0,1,2,3,4],G.ban,function(v){return v?v+'+':'Todos'},'Baños mínimos'))+
  sec('Superficie construida','<div class="xp-two"><label>Mínimo (m²)<input id="xp-m2" inputmode="numeric" autocomplete="off" aria-describedby="xp-merr" value="'+(G.m2||'')+'" placeholder="Sin mínimo"></label><label>Máximo (m²)<input id="xp-m2max" inputmode="numeric" autocomplete="off" aria-describedby="xp-merr" value="'+(G.m2max||'')+'" placeholder="Sin máximo"></label></div><p class="xp-err" id="xp-merr" role="alert" hidden></p>')+
  sec('Disponibilidad y sellos','<label class="xp-sw"><span><b>Disponible ya</b><small>Oculta propiedades reservadas o en preventa</small></span><input type="checkbox" data-sw="ya"'+(G.ya?' checked':'')+'></label><label class="xp-sw"><span><b>MOVE IN Select</b><small>Selección curada por el equipo</small></span><input type="checkbox" data-sw="select"'+(G.select?' checked':'')+'></label><label class="xp-sw"><span><b>Propiedad verificada</b><small>Documentos y ubicación revisados</small></span><input type="checkbox" data-sw="verif"'+(G.verif?' checked':'')+'></label><label class="xp-sw"><span><b>Acepta mascotas</b><small>Según política del propietario</small></span><input type="checkbox" data-sw="mascotas"'+(G.mascotas?' checked':'')+'></label>')+
  sec('Amenidades','<div class="xp-am">'+amen.map(function(a){return '<label class="xp-ck"><input type="checkbox" data-am="'+esc(a)+'"'+(G.amen.indexOf(a)>=0?' checked':'')+'><span>'+esc(a)+'</span></label>'}).join('')+'</div>');
 var bg=document.createElement('div');bg.className='xp-mbg';
 bg.innerHTML='<div class="xp-modal" role="dialog" aria-modal="true" aria-labelledby="xp-mt" aria-describedby="xp-mtd"><header><button type="button" class="xp-x2" id="xp-close" aria-label="Cerrar sin aplicar">'+ic('x',20)+'</button><h2 id="xp-mt">Filtros <span class="xp-fcnt" id="xp-fcnt" hidden></span></h2><span></span></header><p class="xp-vh" id="xp-mtd">Los cambios son un borrador: se aplican al pulsar Mostrar y se descartan al cerrar.</p><div class="xp-mb">'+body+'</div><footer><button type="button" class="xp-link" id="xp-clr">Limpiar todo</button><button type="button" class="xp-btn red" id="xp-show">Mostrar propiedades</button></footer></div>';
 document.body.appendChild(bg);document.body.style.overflow='hidden';
 var cnt=function(){return Fapply(s.base,G).length};
 var DE=['102','103','104','126'].indexOf(Q().get('de'))>=0?Q().get('de'):'';
 function nAct(){return activeChips(G,m).filter(function(c){return c[0]!=='q'&&c[0]!=='zona'}).length}
 function bad(){var e={};if(G.pmax&&G.pmin>G.pmax)e.p='El precio mínimo no puede superar el máximo.';if(G.m2max&&G.m2>G.m2max)e.m='La superficie mínima no puede superar la máxima.';return e}
 function showErr(){var e=bad();[['p','#xp-perr','#xp-pmin','#xp-pmax'],['m','#xp-merr','#xp-m2','#xp-m2max']].forEach(function(r){var el=$q(r[1]);if(!el)return;el.hidden=!e[r[0]];el.textContent=e[r[0]]||'';[r[2],r[3]].forEach(function(i){var x=$q(i);if(x)x.setAttribute('aria-invalid',!!e[r[0]])})});return e}
 function sync(){var n=st==='vacio'?0:cnt(),e=showErr(),inv_e=!!(e.p||e.m),na=nAct();var b=$q('#xp-show');b.textContent=st==='carga'?'Aplicar':inv_e?'Corrige el rango para aplicar':n?'Mostrar '+n+(n===1?' propiedad':' propiedades'):'Sin resultados con estos filtros';b.setAttribute('aria-disabled',inv_e);b.classList.toggle('is-off',inv_e);b.disabled=st==='carga'||st==='error'||st==='sinpermiso';
  var fc=$q('#xp-fcnt');fc.hidden=!na;fc.textContent=na+(na===1?' activo':' activos');$q('#xp-clr').disabled=!na;
  var r1=$q('#xp-r1');if(!r1)return;var a=G.pmin?inv_(G.pmin):0,c=G.pmax?inv_(G.pmax):100;r1.value=a;$q('#xp-r2').value=c;$q('#xp-pmin').value=G.pmin?Math.round(G.pmin*P):'';$q('#xp-pmax').value=G.pmax?Math.round(G.pmax*P):'';
  $$q('.xp-hist i').forEach(function(e2){var i=+e2.dataset.b;e2.classList.toggle('on',(i+1)/N*100>a&&i/N*100<c)});
  $q('.xp-rng').style.setProperty('--a',a+'%');$q('.xp-rng').style.setProperty('--b',c+'%')}
 if(st==='normal'||st==='offline'||st==='vacio'){
  $$q('.xp-pills').forEach(function(w){$$q('button',w).forEach(function(b){b.onclick=function(){var k=w.dataset.k,v=b.dataset.v;G[k]=(k==='op')?v:+v;$$q('button',w).forEach(function(z){z.classList.toggle('on',z===b);z.setAttribute('aria-pressed',z===b)});sync()}})});
  $$q('[data-t]').forEach(function(b){b.onclick=function(){var t=b.dataset.t,i=G.tipos.indexOf(t);if(i>=0)G.tipos.splice(i,1);else G.tipos.push(t);b.classList.toggle('on',i<0);b.setAttribute('aria-pressed',i<0);sync()}});
  $$q('[data-sw]').forEach(function(b){b.onchange=function(){G[b.dataset.sw]=b.checked;sync()}});$$q('[data-am]').forEach(function(b){b.onchange=function(){var a=b.dataset.am,i=G.amen.indexOf(a);if(b.checked&&i<0)G.amen.push(a);if(!b.checked&&i>=0)G.amen.splice(i,1);sync()}});
  $q('#xp-m2').oninput=function(){G.m2=+this.value.replace(/\D/g,'')||0;sync()};$q('#xp-m2max').oninput=function(){G.m2max=+this.value.replace(/\D/g,'')||0;sync()};
  $q('#xp-r1').oninput=function(){var v=Math.min(+this.value,+$q('#xp-r2').value-2);G.pmin=v<=0?0:nice(lg(v));sync()};$q('#xp-r2').oninput=function(){var v=Math.max(+this.value,+$q('#xp-r1').value+2);G.pmax=v>=100?0:nice(lg(v));sync()};
  $q('#xp-pmin').onchange=function(){G.pmin=Math.round((+this.value.replace(/\D/g,'')||0)/P);sync()};$q('#xp-pmax').onchange=function(){G.pmax=Math.round((+this.value.replace(/\D/g,'')||0)/P);sync()}}
 $q('#xp-clr').onclick=function(){G=Object.assign(F0(),{q:G.q,zona:G.zona,op:'',pmin:0,pmax:0,tipos:[],hab:0,ban:0,m2:0,m2max:0,mascotas:false,amen:[],select:false,verif:false,ya:false,ymin:0});$$q('.xp-modal .xp-pills button').forEach(function(b){var on=b.dataset.v==='0'||b.dataset.v==='';b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$$q('[data-t]').forEach(function(b){b.setAttribute('aria-pressed','false');b.classList.remove('on')});$$q('.xp-modal input[type=checkbox]').forEach(function(b){b.checked=false});$q('#xp-m2')&&($q('#xp-m2').value='');$q('#xp-m2max')&&($q('#xp-m2max').value='');sync()};
 $q('#xp-show').onclick=function(){var e=showErr();if(e.m){$q('#xp-m2').focus();return}if(e.p){$q('#xp-pmin').focus();return}var x=keepView();location.href='MX-SCR-'+(DE||'103')+'.html?'+Fq(G)+x};
 var close=function(){var x=keepView();location.href='MX-SCR-'+(DE||'102')+'.html?'+Fq(s.F)+x};$q('#xp-close').onclick=close;bg.addEventListener('click',function(e){if(e.target===bg)close()});
 var md=$q('.xp-modal');document.addEventListener('keydown',function(e){if(e.key==='Escape')close();if(e.key==='Tab'){var f=$$q('button:not([disabled]),input,select,a[href]',md).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||!md.contains(document.activeElement))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
 sync();md.tabIndex=-1;md.focus()}
MXP['MX-SCR-105']=r105;

/* ======================= 106 · Sin resultados ======================= */
function r106(){var s=XS(),st=s.st,m=s.m,app=$q('#app'),F=s.F;document.title='Sin resultados · MOVE IN';document.body.classList.add('xp-body');
 var has=Fapply(s.base,F).length>0;if(has||!activeChips(F,m).length){var demo=m.code==='MX'?{zona:'Polanco',tipos:['Villa'],hab:5}:{zona:'Cap Cana',tipos:['Villa'],hab:5,pmax:300000};F=Object.assign(F0(),demo);F.q=''}
 var chips=activeChips(F,m),alts=[];
 chips.forEach(function(c){var G=Fremove(F,c[0]),n=Fapply(s.base,G).length;if(n>0)alts.push({k:c[0],l:c[1],n:n,G:G})});alts.sort(function(a,b){return b.n-a.n});
 var near=Object.keys(zoneList(m)).filter(function(z){return z!==F.zona}).sort(function(a,b){return zoneList(m)[b].length-zoneList(m)[a].length}).slice(0,3);
 var sim=sortItems(s.base,'score').slice(0,4);
 var lead=st==='carga'?'<div class="xp-sk-blk"><i class="xp-l w70" style="height:34px"></i><i class="xp-l w50"></i><i class="xp-l w60"></i></div>':
  (st==='error'||st==='sinpermiso')?xBlock(st):
  '<span class="xp-bi">'+ic('search',26)+'</span><h1>No encontramos propiedades con estos filtros</h1><p class="xp-lead">Todavía no hay listados que cumplan todo lo que pides en '+esc(F.zona||m.ciudad)+'. Prueba una de estas opciones y te mostramos lo más cercano.</p>';
 var body=(st==='normal'||st==='vacio'||st==='offline')?
  '<div class="xp-act big" role="group" aria-label="Filtros que no dan resultados">'+chips.map(function(c){return '<button type="button" data-rm="'+esc(c[0])+'" aria-label="Quitar filtro '+esc(c[1])+'">'+esc(c[1])+' '+ic('x',14)+'</button>'}).join('')+'</div>'+
  '<h2 class="xp-h2">Cómo ampliar tu búsqueda</h2><div class="xp-alts">'+alts.map(function(a){return '<a class="xp-alt" href="MX-SCR-103.html?'+Fq(a.G)+'"><span class="xp-alti">'+ic('plus',18)+'</span><span><b>Quitar «'+esc(a.l)+'»</b><small>'+a.n+(a.n===1?' propiedad disponible':' propiedades disponibles')+'</small></span><span class="mx-sec-arrow" aria-hidden="true">'+ic('right',15)+'</span></a>'}).join('')+
  near.map(function(z){var G=JSON.parse(JSON.stringify(F));G.zona=z;G.tipos=[];G.hab=0;G.pmax=0;return '<a class="xp-alt" href="MX-SCR-103.html?'+Fq(G)+'"><span class="xp-alti">'+ic('pin',18)+'</span><span><b>Explorar '+esc(z)+'</b><small>'+zoneList(m)[z].length+' propiedades en la zona cercana</small></span><span class="mx-sec-arrow" aria-hidden="true">'+ic('right',15)+'</span></a>'}).join('')+'</div>'+
  '<div class="xp-cta2"><div><b>¿No quieres perderte la próxima?</b><p>Crea una alerta con estos filtros y te avisamos por correo o notificación cuando entre una propiedad.</p></div><div class="xp-cta2-b"><a class="xp-btn red" href="MX-SCR-305.html">'+ic('bell',16)+' Crear alerta</a><a class="xp-btn ghost" href="MX-SCR-112.html">Hablar con un concierge</a></div></div>':'';
 app.innerHTML='<div class="xp-s106" data-st="'+st+'">'+xNav()+(st==='offline'?xOffline():'')+'<div class="xp-sub"><div class="xp-sub-in">'+xSearch(F,{compact:true})+'</div></div><main class="xp-s6"><section class="xp-s6l"><div class="xp-s6h">'+lead+'</div>'+body+'</section><aside class="xp-s6r"><div id="xp-map" class="xp-mapw"></div><div class="xp-ring"><span>'+esc(F.zona||m.ciudad)+'</span></div><div class="xp-mcap">Sin propiedades en esta zona con los filtros actuales</div></aside></main>'+
 (st==='normal'||st==='vacio'||st==='offline'?'<section class="xp-s6s"><div class="xp-s6sh"><h2 class="xp-h2">Propiedades que podrían gustarte</h2>'+secMore('MX-SCR-103.html'+(m.code==='MX'?'?pais=MX':''),'Ver todas')+'</div><div class="xp-sgrid">'+sim.map(function(p){return xCard(p,{v:'grid'})}).join('')+'</div></section>':'')+xFooter()+'</div>'+xNotes('MX-SCR-106');
 xMenuInit();$$q('[data-rm]').forEach(function(b){b.onclick=function(){goParams(Fremove(F,b.dataset.rm),'MX-SCR-103.html')}});
 var mp=xMap($q('#xp-map'),{items:[],fitMin:.8});setTimeout(function(){var zi=s.base.filter(function(p){return p.zona===F.zona});mp.fit(zi.length?zi:s.base)},20);
 bindSearch($q('.xp-search'),function(){return F},function(G){goParams(G,'MX-SCR-103.html')},m,{cross:function(G){goParams(G,'MX-SCR-103.html')}})}
MXP['MX-SCR-106']=r106;

/* ---------- Utilidades de zonas y hero ---------- */
var ZD={'Cap Cana':'Comunidad cerrada frente al mar con marina, campos de golf y clubes de playa. Ideal para segunda residencia y renta de alto nivel.','Bávaro':'La zona turística más activa del este: playa extensa, comercios y restaurantes a pocos minutos a pie.','Punta Cana':'Corazón del destino, cerca del aeropuerto, resorts y clubes de playa. Alta demanda de renta vacacional.','Vista Cana':'Comunidad planificada con campo de golf, áreas verdes, colegios y servicios dentro del propio residencial.','Cana Bay':'Residencial junto a un campo de golf, con villas y apartamentos y acceso rápido a las playas.','Downtown Punta Cana':'Distrito urbano con comercios, oficinas y vida de barrio a minutos de la playa y del aeropuerto.','Punta Cana Village':'Comunidad con colegio, centro comercial y servicios, muy buscada por residentes de largo plazo.','Cocotal':'Residencial arbolado alrededor de un campo de golf, tranquilo y con buena conectividad.','Uvero Alto':'Costa más tranquila al norte, con resorts de baja densidad y playas abiertas.','White Sands':'Residencial moderno con áreas comunes y cercano a Bávaro.','Los Corales':'Barrio cerca de la playa, con comercios de proximidad y buena oferta de renta.','Cortecito':'Zona de playa con ambiente local, restaurantes y vida nocturna.','Polanco':'Zona exclusiva con museos, restaurantes y parques.','Condesa':'Colonia arbolada con cafés, parques y vida cultural.','Roma Norte':'Barrio creativo con galerías, gastronomía y arquitectura histórica.'};
function zoneDesc(z){return ZD[z]||'Zona con buena conectividad, servicios cercanos y oferta variada de propiedades. Datos de ejemplo.'}
function pl(n,a,b){return n+' '+(n===1?a:b)}
function zoneStats(list){var u=list.map(usd),vu=list.filter(function(p){return p.tipo==='venta'}).map(usd);return {n:list.length,med:median(u),min:Math.min.apply(null,vu.length?vu:u),m2:Math.round(median(list.map(function(p){return p.m2}))),yld:list.filter(function(p){return p.tipo==='venta'}).reduce(function(a,p,_,r){return a+inv(p).yield/r.length},0),sel:list.filter(function(p){return p.select}).length}}
function pickPhoto(items){var b=items.filter(function(p){return p.select})[0]||items[0];return b?foto(b,0):''}
function pickAbs(items){return absU(pickPhoto(items))}
function absU(u){try{return new URL(u,location.href).href}catch(x){return u}}
/* Fotos hero verificadas de alta resolución (libres Pexels) */
/* ---------- Banner 101: la mudanza dibujada sobre el mapa (ruta de «hoy» a tu próximo hogar) ---------- */
function heroRoute(m){var L=allItems(m).filter(function(p){return p.select}).sort(function(a,b){return (b.score||0)-(a.score||0)}),p=L[0]||allItems(m)[0];if(!p)return '';
 return '<div class="xp-route" aria-hidden="true"><svg class="xp-route-svg" viewBox="0 0 520 420" preserveAspectRatio="xMidYMid meet">'+
  '<defs><pattern id="xpRg" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="#ffffff14"/></pattern><radialGradient id="xpRf" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="xpRm"><rect width="520" height="420" fill="url(#xpRf)"/></mask></defs>'+
  '<g mask="url(#xpRm)"><rect width="520" height="420" fill="url(#xpRg)"/><path d="M-20 300C80 270 140 330 240 300S420 210 540 240" stroke="#ffffff1f" stroke-width="10" fill="none"/><path d="M180 -20C200 120 150 230 210 440" stroke="#ffffff17" stroke-width="7" fill="none"/><path d="M-20 140C120 170 300 120 540 160" stroke="#ffffff12" stroke-width="5" fill="none"/></g>'+
  '<path class="xp-route-base" d="M86 318C150 318 170 236 236 224S318 252 352 196 392 118 410 104" fill="none" stroke="#ffffff2e" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9"/>'+
  '<path class="xp-route-line" pathLength="100" d="M86 318C150 318 170 236 236 224S318 252 352 196 392 118 410 104" fill="none" stroke="#FF3131" stroke-width="4" stroke-linecap="round"/>'+
  '<g class="xp-route-from"><circle cx="86" cy="318" r="16" fill="#ffffff26"/><circle cx="86" cy="318" r="7" fill="#fff"/></g>'+
  '<g class="xp-route-ring"><circle cx="410" cy="104" r="18" fill="none" stroke="#FF3131" stroke-width="3"/></g>'+
  '<g class="xp-route-pin"><path d="M410 104c-13-14-22-25-22-37a22 22 0 0 1 44 0c0 12-9 23-22 37z" fill="#FF3131" stroke="#fff" stroke-width="3"/><path d="M401 69l9-8 9 8v10h-6v-6h-6v6h-6z" fill="#fff"/></g>'+
  '</svg>'+
  '<span class="xp-route-tag xp-route-tag-a">Hoy</span>'+
  '<a class="xp-route-card" href="MX-SCR-107.html?id='+p.id+'" tabindex="-1"><img src="'+foto(p,0)+'" alt="" loading="eager"><span><b>'+esc(p.zona)+'</b><small>'+esc(tipoShortLabel(p.tipoInmueble,m)||'')+' · '+p.recamaras+' hab</small><strong>'+priceShort(p)+'</strong></span></a></div>'}
function heroPhoto(m){return absU(m.code==='MX'?'../assets/fotos/libres/fachada-09.jpg':'../assets/fotos/libres/piscina-06.jpg')}
function stateBlockPage(st){return '<div class="xp-sec">'+xBlock(st==='vacio'?'vacio':st)+'</div>'}

/* ======================= 101 · Inicio ======================= */
function r101(){var s=XS(),m=s.m,st=s.st,app=$q('#app'),base=s.base;document.title='MOVE IN · Encuentra tu lugar';document.body.classList.add('xp-body');
 var zs=zoneList(m),zk=Object.keys(zs).sort(function(a,b){return zs[b].length-zs[a].length}).slice(0,6),dest=sortItems(base,'relevancia').slice(0,4);
 var destIds=dest.map(function(p){return p.id});
 var totalPub=(window.MOVEIN_PROPERTIES||[]).filter(function(p){return p.publicado}).length||base.length;
 /* Categorías táctiles con iconos SVG adaptadas al mercado */
 var cats=m.code==='MX'
  ? [['Todas','','grid',1],['Departamentos','tipoinmueble=Apartamento','building'],['Casas','tipoinmueble=Casa','home'],['Lofts','tipoinmueble=Loft','villa'],['Terraza','amen=Terraza','sea'],['Roof garden','amen=Roof%20garden','pool'],['MOVE IN Select','select=1','diamond',0,1],['Filtros','__105','sliders']]
  : [['Todas','','grid',1],['Frente al mar','amen=Playa','sea'],['Golf','amen=Golf','golf'],['Villas','tipoinmueble=Villa','villa'],['Apartamentos','tipoinmueble=Apartamento','building'],['Penthouse','tipoinmueble=Penthouse','building'],['Piscina privada','amen=Piscina%20privada','pool'],['MOVE IN Select','select=1','diamond',0,1],['Filtros','__105','sliders']];
 var P='&pais='+m.code,last=lastGet(),hasQ=s.F.zona||s.F.q;
 if(!hasQ&&last.pais===m.code&&(last.zona||last.q)){s.F.zona=last.zona;s.F.q=last.q}
 var op0=['venta','renta'].indexOf(s.F.op)>=0?s.F.op:(last.pais===m.code&&last.op?last.op:'venta');
 s.F.op=op0;
 /* Carrusel horizontal: Vistas recientemente (localStorage mi-recent) o Explora por estilo */
 var recIds=recentGet(),recItems=recIds.map(function(id){return base.filter(function(p){return p.id===id})[0]}).filter(Boolean);
 var hasRecent=recItems.length>=2;
 var styleItems=sortItems(base,'score').filter(function(p){return destIds.indexOf(p.id)<0}).slice(0,8);
 if(hasRecent){
  var seen=recItems.map(function(p){return p.id});
  if(recItems.length<6)styleItems.forEach(function(p){if(seen.indexOf(p.id)<0&&recItems.length<6){recItems.push(p);seen.push(p.id)}});
 }
 var railItems=hasRecent?recItems:styleItems;
 var railTitle=hasRecent?'Vistas recientemente':'Explora por estilo';
 var railSub=hasRecent?'Retoma las propiedades que consultaste hace poco':'Arquitectura contemporánea, amenidades clave y alto MOVE IN Score';
 var body;
 if(st==='carga')body='<section class="xp-sec"><div class="xp-sgrid">'+skelCards(4,'grid')+'</div></section>';
 else if(st==='error'||st==='sinpermiso'||st==='vacio')body=stateBlockPage(st);
 else body=
  '<section class="xp-sec"><div class="xp-sech"><div><h2>Propiedades destacadas</h2><p class="xp-mu">Selección MOVE IN con verificación y MOVE IN Score alto</p></div>'+secMore('MX-SCR-103.html?'+(P?P.slice(1):''),'Ver todas')+'</div><div class="xp-sgrid">'+dest.map(function(p){return xCard(p,{v:'grid'})}).join('')+'</div></section>'+
  '<section class="xp-sec"><div class="xp-sech"><div><h2>'+railTitle+'</h2><p class="xp-mu">'+railSub+'</p></div>'+secMore('MX-SCR-103.html?'+(P?P.slice(1):''),'Explorar todas')+'</div><div class="xp-hrailw"><button type="button" class="xp-rn xp-rp" id="xp-hr-prev" aria-label="Propiedades anteriores" aria-controls="xp-hrail" disabled>'+ic('left',18)+'</button><div class="xp-hrail" id="xp-hrail" role="region" aria-label="'+railTitle+'" tabindex="0">'+railItems.map(function(p){return xCard(p,{v:'grid'})}).join('')+'</div><button type="button" class="xp-rn" id="xp-hr-next" aria-label="Siguientes propiedades" aria-controls="xp-hrail">'+ic('right',18)+'</button></div></section>'+
  '<section class="xp-sec"><div class="xp-sech"><div><h2>Explora por zona</h2><p class="xp-mu">Conoce el ritmo de cada zona antes de visitarla</p></div>'+secMore('MX-SCR-118.html'+(P?'?'+P.slice(1):''),'Ver todas las zonas')+'</div><div class="xp-zt">'+zk.map(function(z){var l=zs[z],t=zoneStats(l);return '<a class="xp-zc" href="MX-SCR-117.html?zona='+encodeURIComponent(z)+P+'"><img src="'+pickPhoto(l)+'" alt="Foto de referencia de '+esc(z)+'" loading="lazy" onerror="this.style.visibility=\'hidden\'"><span class="xp-zs"><b>'+esc(z)+'</b><small>'+pl(t.n,'propiedad','propiedades')+' · desde '+showCur(t.min,m)+'</small></span></a>'}).join('')+'</div></section>'+
  '<section class="xp-sec xp-trust"><h2>Comprar con acompañamiento, de principio a fin</h2><div class="xp-tg">'+[['diamond','MOVE IN Select','Propiedades curadas por el equipo, con revisión de calidad y entorno.'],['star','MOVE IN Score','Una calificación de 0 a 100 para comparar propiedades con el mismo criterio.'],['shield','Verificación','Ubicación, documentos y disponibilidad revisados antes de publicar.'],['chat','Concierge','Un asesor te acompaña en visitas, ofertas y cierre.']].map(function(t){return '<div class="xp-tc"><span class="xp-bi">'+ic(t[0],22)+'</span><h3>'+t[1]+'</h3><p>'+t[2]+'</p></div>'}).join('')+'</div></section>'+
  '<section class="xp-sec"><div class="xp-mapband"><div class="xp-mb-t"><span class="xp-hero-kicker is-dark"><i class="xp-dot-pulse" aria-hidden="true"></i>EXPLORA EN EL MAPA</span><h2>Mira dónde está cada propiedad antes de decidir</h2><p>Pines con precio en tiempo real, filtros al instante y un carrusel de propiedades debajo. Dibuja el área exacta que te interesa.</p><div class="xp-bb" style="justify-content:flex-start"><a class="xp-btn red" href="MX-SCR-102.html'+(P?'?'+P.slice(1):'')+'">Abrir el mapa</a><a class="xp-btn ghost" href="MX-SCR-126.html'+(P?'?'+P.slice(1):'')+'">'+ic('chart',16)+' Modo Inversionista</a></div></div><div class="xp-mb-m" id="xp-map" aria-hidden="true"></div></div></section>';
 var hero=heroPhoto(m);
 app.innerHTML='<div class="xp-s101" data-st="'+st+'">'+xNav()+(st==='offline'?xOffline():'')+
 '<section class="xp-hero" style="--hero:url(\''+hero+'\')">'+heroRoute(m)+'<div class="xp-hero-in">'+
 '<span class="xp-hero-kicker"><i class="xp-dot-pulse" aria-hidden="true"></i>VIVIR BIEN EMPIEZA AQUÍ · '+(m.code==='MX'?'CIUDAD DE MÉXICO':'PUNTA CANA')+'</span>'+
 '<h1>Encuentra tu lugar en '+esc(m.code==='MX'?'la Ciudad de México':'Punta Cana')+', con alguien a tu lado</h1>'+
 '<p>Propiedades verificadas, MOVE IN Score y un concierge para cada paso: desde la primera visita hasta el cierre.</p>'+
 '<div class="xp-htabs" role="radiogroup" aria-label="Qué quieres hacer">'+[['venta','Comprar'],['renta','Rentar'],['inv','Invertir']].map(function(t){return '<button type="button" role="radio" aria-checked="'+(t[0]===op0)+'" aria-selected="'+(t[0]===op0)+'" tabindex="'+(t[0]===op0?0:-1)+'" data-op="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'+
 xSearch(s.F,{hero:true})+
 '<div class="xp-hero-trust" aria-label="Indicadores de confianza">'+
 '<span>'+ic('shield',15)+' <b>'+totalPub+' propiedades verificadas</b></span>'+
 '<i aria-hidden="true">·</i><span>Punta Cana &amp; CDMX</span>'+
 '<i aria-hidden="true">·</i><span>Concierge dedicado</span>'+
 '<i aria-hidden="true">·</i><span>Datos de ejemplo</span></div>'+
 (last.pais===m.code&&(last.zona||last.q)&&!hasQ?'<p class="xp-recall">'+ic('refresh',14)+' Retomamos tu última búsqueda: <b>'+esc(last.zona||'“'+last.q+'”')+'</b> · '+esc(m.ciudad)+' <button type="button" class="xp-link" id="xp-forget">Empezar de cero</button></p>':'')+
 '</div></section>'+
 '<div class="xp-cats" role="list" aria-label="Categorías destacadas">'+cats.map(function(c){
  var href=c[1]==='__105'?('MX-SCR-105.html?pais='+m.code+'&de=103'):('MX-SCR-103.html?'+c[1]+(c[1]&&P?P:P.slice(1)));
  return '<a role="listitem" class="'+(c[3]?'is-active':'')+(c[4]?' is-select':'')+'" href="'+href+'">'+ic(c[2],17)+'<span>'+c[0]+'</span>'+(c[4]?'<i class="xp-cat-dot" aria-hidden="true"></i>':'')+'</a>'}).join('')+'</div>'+
 body+
 '<section class="xp-pub"><div><span class="xp-kick">PROPIETARIOS Y DESARROLLADORES</span><h2>¿Tienes una propiedad para vender o rentar?</h2><p>Publícala con MOVE IN, recibe visitas calificadas y sigue cada solicitud desde tu panel.</p></div><a class="xp-btn red" href="MX-SCR-119.html">Publica tu propiedad</a></section>'+xFooter()+'</div>'+xNotes('MX-SCR-101');
 xMenuInit();var op=op0,sb=null;
 var opb=$$q('[data-op]');
 function setOp(b,f){op=b.dataset.op;opb.forEach(function(z){var on=z===b;z.setAttribute('aria-checked',on);z.setAttribute('aria-selected',on);z.tabIndex=on?0:-1});s.F.op=op==='inv'?'venta':op;if(sb)sb.sync(s.F);if(f)b.focus();if(op==='inv')say('Modo Inversionista: el buscador abre la vista de rentabilidad')}
 opb.forEach(function(b,i){b.onclick=function(){setOp(b)};b.onkeydown=function(e){var d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(d){e.preventDefault();setOp(opb[(i+d+opb.length)%opb.length],true)}}});
 function go(G){G.op=op==='inv'?'venta':(G.op||op);location.href=(op==='inv'?'MX-SCR-126.html?':'MX-SCR-103.html?')+Fq(G)}
 sb=bindSearch($q('.xp-search'),function(){return s.F},function(G){go(G)},m,{
  cross:go,
  onDraft:function(G){s.F=Fok(G);if(G.op==='venta'||G.op==='renta'){var tb=$q('[data-op="'+G.op+'"]');if(tb)setOp(tb,false)}say('Filtros listos para buscar')}
 });
 var fg=$q('#xp-forget');if(fg)fg.onclick=function(){try{localStorage.removeItem(LAST)}catch(e){}s.F.zona='';s.F.q='';$q('#xp-q').value='';fg.parentNode.remove();live('Búsqueda anterior borrada')};
 /* Carrusel horizontal accesible sin autoplay (Componente #10) */
 var hr=$q('#xp-hrail'),hrp=$q('#xp-hr-prev'),hrn=$q('#xp-hr-next');
 if(hr&&hrp&&hrn){
  var hstep=function(){var c=hr.querySelector('.xp-card');return c?c.offsetWidth+20:320};
  var hsync=function(){var mx=hr.scrollWidth-hr.clientWidth-2;hrp.disabled=hr.scrollLeft<=2;hrn.disabled=hr.scrollLeft>=mx};
  hrn.onclick=function(){hr.scrollBy({left:hstep(),behavior:'smooth'})};
  hrp.onclick=function(){hr.scrollBy({left:-hstep(),behavior:'smooth'})};
  hr.addEventListener('scroll',function(){clearTimeout(hr._t);hr._t=setTimeout(hsync,80)},{passive:true});
  window.addEventListener('resize',hsync);setTimeout(hsync,80);
 }
 var mp=$q('#xp-map');if(mp){var mm=xMap(mp,{items:base,noWheel:true,fitMin:.75,pad:{t:30,b:30,l:30,r:30}});setTimeout(function(){mm.fit(base)},30);mp.onclick=function(){location.href='MX-SCR-102.html'+(P?'?'+P.slice(1):'')}}}
MXP['MX-SCR-101']=r101;

/* ======================= 117 · Zona (landing SEO) ======================= */
function r117(){var s=XS(),m=s.m,st=s.st,app=$q('#app'),zs=zoneList(m),z=Q().get('zona');if(!zs[z])z=m.code==='MX'?'Polanco':'Cap Cana';var list=zs[z]||[],t=zoneStats(list),P=m.code==='MX'?'&pais=MX':'';
 document.title=z+' · Propiedades en '+(m.code==='MX'?'CDMX':'Punta Cana')+' · MOVE IN';document.body.classList.add('xp-body');
 var others=Object.keys(zs).filter(function(k){return k!==z}).sort(function(a,b){return zs[b].length-zs[a].length}).slice(0,8);
 var near=m.code==='DO'?[['sea','Playa','5–15 min'],['golf','Campo de golf','3–10 min'],['plane','Aeropuerto PUJ','10–25 min'],['building','Comercios y salud','5–12 min']]:[['sea','Parques','5–10 min'],['building','Restaurantes','a pie'],['plane','Aeropuerto AICM','25–40 min'],['shield','Hospitales','10–15 min']];
 var faq=[['¿Cuál es el precio típico en '+z+'?','En este catálogo de ejemplo, la mediana es de '+showCur(t.med,m)+' y la propiedad más accesible parte de '+showCur(t.min,m)+'. Los datos son ficticios.'],['¿Puedo rentar mi propiedad en '+z+'?','Sí. Con el modo Inversionista ves una estimación de renta y ocupación por propiedad. Es una referencia, no una garantía.'],['¿Cómo agendo una visita?','Desde cada ficha puedes agendar una visita o escribir a un concierge, que coordina todo contigo.'],['¿Qué significa MOVE IN Select?','Es una selección curada de propiedades con revisión adicional de calidad, entorno y documentación.']];
 var body=st==='carga'?'<div class="xp-sec"><div class="xp-sgrid">'+skelCards(4,'grid')+'</div></div>':(st==='error'||st==='sinpermiso')?stateBlockPage(st):
 '<nav class="xp-tabsl" aria-label="Secciones"><a href="#props" class="on">Propiedades</a><a href="#mercado">Mercado</a><a href="#cerca">Qué hay cerca</a><a href="#faq">Preguntas</a></nav>'+
 '<section class="xp-sec" id="mercado"><div class="xp-stats">'+[['Propiedades',t.n,'activas hoy'],['Precio mediano',showCur(t.med,m),'venta y renta'],['Superficie mediana',t.m2+' m²','construcción'],['Rentabilidad estimada',fmt1(t.yld||0)+'%','bruta anual · ejemplo']].map(function(x){return '<div class="xp-stat"><small>'+x[0]+'</small><b>'+x[1]+'</b><span>'+x[2]+'</span></div>'}).join('')+'</div></section>'+
 '<section class="xp-sec" id="props"><div class="xp-sech"><div><h2>Propiedades en '+esc(z)+'</h2><p class="xp-mu">'+t.n+' propiedades · '+t.sel+' MOVE IN Select</p></div>'+secMore('MX-SCR-103.html?zona='+encodeURIComponent(z)+P,'Ver lista y mapa')+'</div><div class="xp-zsplit"><div class="xp-sgrid g3">'+sortItems(list,'relevancia').slice(0,6).map(function(p){return xCard(p,{v:'grid'})}).join('')+'</div><div class="xp-zmap" id="xp-map" role="img" aria-label="Mapa de '+esc(z)+'"><a class="xp-btn dark sm xp-zmb" href="MX-SCR-102.html?zona='+encodeURIComponent(z)+P+'">'+ic('map',16)+' Abrir en el mapa</a></div></div></section>'+
 '<section class="xp-sec" id="cerca"><h2>Qué hay cerca de '+esc(z)+'</h2><div class="xp-tg">'+near.map(function(n){return '<div class="xp-tc"><span class="xp-bi">'+ic(n[0],22)+'</span><h3>'+n[1]+'</h3><p>'+n[2]+' · tiempo aproximado</p></div>'}).join('')+'</div></section>'+
 '<section class="xp-sec" id="faq"><h2>Preguntas frecuentes sobre '+esc(z)+'</h2><div class="xp-faq">'+faq.map(function(f,i){return '<details'+(i===0?' open':'')+'><summary>'+f[0]+ic('down',18)+'</summary><p>'+f[1]+'</p></details>'}).join('')+'</div></section>'+
 '<section class="xp-sec"><h2>Otras zonas</h2><div class="xp-pills big">'+others.map(function(o){return '<a class="xp-zp" href="MX-SCR-117.html?zona='+encodeURIComponent(o)+P+'">'+esc(o)+' <small>'+zs[o].length+'</small></a>'}).join('')+'<a class="xp-zp dk" href="MX-SCR-118.html'+(P?'?'+P.slice(1):'')+'">Ver todas las zonas</a></div></section>'+
 '<section class="xp-pub"><div><span class="xp-kick">ACOMPAÑAMIENTO DEDICADO</span><h2>Habla con un concierge sobre '+esc(z)+'</h2><p>Te ayudamos a comparar propiedades, agendar visitas y entender la zona.</p></div><a class="xp-btn red" href="MX-SCR-112.html">Contactar concierge</a></section>';
 app.innerHTML='<div class="xp-s117" data-st="'+st+'">'+xNav()+(st==='offline'?xOffline():'')+'<section class="xp-zh" style="--hero:url(\''+pickAbs(list)+'\')"><div class="xp-zh-in"><nav class="xp-bc" aria-label="Ruta"><a href="MX-SCR-101.html">Inicio</a> › <a href="MX-SCR-118.html'+(P?'?'+P.slice(1):'')+'">'+m.nombre+'</a> › <a href="MX-SCR-118.html">'+(m.code==='MX'?'CDMX':'Punta Cana')+'</a> › <span>'+esc(z)+'</span></nav><h1>Propiedades en '+esc(z)+'</h1><p>'+esc(zoneDesc(z))+'</p><div class="xp-zh-b"><a class="xp-btn red" href="MX-SCR-103.html?zona='+encodeURIComponent(z)+P+'">Ver '+t.n+' propiedades</a><a class="xp-btn ghost" href="MX-SCR-305.html">'+ic('bell',16)+' Crear alerta</a></div></div></section>'+body+xFooter()+'</div>'+xNotes('MX-SCR-117');
 xMenuInit();var mp=$q('#xp-map');if(mp){var mm=xMap(mp,{items:list,noWheel:true,pad:{t:40,b:40,l:30,r:30}});setTimeout(function(){mm.fit(list)},30)}
 $$q('.xp-tabsl a').forEach(function(a){a.onclick=function(){$$q('.xp-tabsl a').forEach(function(z2){z2.classList.toggle('on',z2===a)})}})}
MXP['MX-SCR-117']=r117;

/* ======================= 118 · Índice de zonas ======================= */
function r118(){var st=xSt(),app=$q('#app'),mk=(Q().get('pais')==='MX')?MARKETS.MX:MARKETS.DO,cur='USD';document.title='Zonas · MOVE IN';document.body.classList.add('xp-body');
 function tile(m){var zs=zoneList(m),ks=Object.keys(zs).sort(function(a,b){return a.localeCompare(b,'es')});return ks.map(function(z){var t=zoneStats(zs[z]),pr=m.code==='MX'?showCur(t.min,m):(cur==='DOP'?'RD$'+Math.round(t.min*59).toLocaleString('es-DO'):'US$'+Math.round(t.min).toLocaleString('en-US'));return '<a class="xp-zc2" data-z="'+esc(z.toLowerCase())+'" href="MX-SCR-117.html?zona='+encodeURIComponent(z)+(m.code==='MX'?'&pais=MX':'')+'"><img src="'+pickPhoto(zs[z])+'" alt="Foto de referencia de '+esc(z)+'" loading="lazy" onerror="this.style.visibility=\'hidden\'"><div><b>'+esc(z)+'</b><small>'+pl(t.n,'propiedad','propiedades')+'</small><span>desde '+pr+'</span></div><span class="mx-sec-arrow" aria-hidden="true">'+ic('right',15)+'</span></a>'}).join('')}
 function paint(){var m=mk,zs=zoneList(m),total=Object.keys(zs).length;$q('#xp-grid').innerHTML=st==='carga'?[1,2,3,4,5,6].map(function(){return '<div class="xp-zc2 xp-sk"><i class="xp-l" style="height:84px;width:84px;margin:0"></i><div style="flex:1"><i class="xp-l w70"></i><i class="xp-l w50"></i></div></div>'}).join(''):(st==='error'||st==='sinpermiso')?'<div class="xp-span">'+xBlock(st)+'</div>':st==='vacio'?'<div class="xp-span">'+xBlock('vacio',{})+'</div>':tile(m);
  $q('#xp-n').textContent=st==='normal'||st==='offline'?total+' zonas · '+allItems(m).length+' propiedades en '+m.nombre:'';bindClear(document,{set:function(){location.search=''}});filt()}
 function filt(){var v=($q('#xp-zq').value||'').toLowerCase().trim(),n=0;$$q('.xp-zc2[data-z]').forEach(function(a){var ok=!v||a.dataset.z.indexOf(v)>=0;a.hidden=!ok;if(ok)n++});$q('#xp-none').hidden=!(v&&!n)}
 app.innerHTML='<div class="xp-s118" data-st="'+st+'">'+xNav()+(st==='offline'?xOffline():'')+'<main class="xp-sec xp-idx"><nav class="xp-bc" aria-label="Ruta"><a href="MX-SCR-101.html">Inicio</a> › <span>Zonas</span></nav><h1>Explora por país y zona</h1><p class="xp-lead">Elige una zona para ver propiedades, precios de referencia y qué hay cerca.</p>'+
 '<div class="xp-idxb"><div class="xp-seg" role="tablist" aria-label="País"><button type="button" role="tab" data-c="DO" aria-selected="'+(mk.code==='DO')+'">República Dominicana</button><button type="button" role="tab" data-c="MX" aria-selected="'+(mk.code==='MX')+'">México</button></div><label class="xp-s-q xp-zq">'+ic('search',18)+'<input id="xp-zq" type="search" placeholder="Buscar zona" aria-label="Buscar zona"></label><div class="xp-seg sm" role="group" aria-label="Moneda" id="xp-cur"><button type="button" data-m="USD" aria-pressed="true">US$</button><button type="button" data-m="DOP" aria-pressed="false">RD$</button></div></div><p class="xp-mu" id="xp-n"></p><div class="xp-zg" id="xp-grid"></div><div id="xp-none" hidden class="xp-span">'+xBlock('vacio',{})+'</div></main>'+xFooter()+'</div>'+xNotes('MX-SCR-118');
 xMenuInit();paint();
 $$q('[data-c]').forEach(function(b){b.onclick=function(){mk=MARKETS[b.dataset.c];$$q('[data-c]').forEach(function(z){z.setAttribute('aria-selected',z===b)});$q('#xp-cur').style.visibility=mk.code==='DO'?'visible':'hidden';$q('#xp-zq').value='';paint()}});
 $$q('#xp-cur button').forEach(function(b){b.onclick=function(){cur=b.dataset.m;$$q('#xp-cur button').forEach(function(z){z.setAttribute('aria-pressed',z===b)});paint()}});
 $q('#xp-zq').oninput=filt;if(mk.code==='MX')$q('#xp-cur').style.visibility='hidden'}
MXP['MX-SCR-118']=r118;

/* ======================= 126 · Modo Inversionista ======================= */
function r126(){var s=XS();s.inv=true;var m=s.m,st=s.st,app=$q('#app'),map;document.title='Modo Inversionista · MOVE IN';document.body.classList.add('xp-body');
 if(!Q().has('tipo')&&!s.F.op)s.F.op='venta';
 app.innerHTML='<div class="xp-s126" data-st="'+st+'">'+xNav()+(st==='offline'?xOffline():'')+'<div class="xp-sub inv"><div class="xp-sub-in"><div class="xp-invt"><span class="xp-inv-pill">'+ic('chart',12)+' MODO INVERSIONISTA</span><small>Estimaciones de ejemplo</small></div><div id="xp-chips"></div><a class="xp-btn ghost sm" href="MX-SCR-102.html?'+Fq(s.F)+'">Salir del modo</a></div></div>'+
 '<div class="xp-split inv"><section class="xp-res" aria-label="Propiedades para invertir"><div class="xp-kpis" id="xp-kpis"></div><div class="xp-res-h"><div><h1 id="xp-count"></h1><p class="xp-mu">Ordenadas por rentabilidad bruta estimada</p></div><div class="xp-ph-r">'+sortSel(s)+'</div></div><div id="xp-ac"></div><div class="xp-grid g2" id="xp-grid"></div><p class="xp-disc">'+ic('shield',14)+' La rentabilidad, renta mensual y ocupación son estimaciones de ejemplo con datos ficticios. No constituyen asesoría financiera ni garantía de rendimiento.</p></section>'+
 '<aside class="xp-mc"><div id="xp-map" class="xp-mapw"></div>'+xCtl()+'<div class="xp-legend"><i></i> Rentabilidad bruta anual estimada</div><div class="xp-prev" id="xp-prev" hidden></div>'+((st==='error'||st==='sinpermiso')?'<div class="xp-overlay sm">'+xBlock(st)+'</div>':'')+'</aside></div><button type="button" class="xp-fab" id="xp-fab">'+ic('map',18)+' <span>Mapa</span></button></div>'+xNotes('MX-SCR-126');
 xMenuInit();
 s.sort='rent';$q('.xp-sort').value='rent';
 function prev(pid){var p=s.base.filter(function(x){return x.id===pid})[0],b=$q('#xp-prev');if(!p){b.hidden=true;return}var v=inv(p);b.hidden=false;b.innerHTML='<img src="'+foto(p,0)+'" alt="" onerror="this.style.visibility=\'hidden\'"><div><b>'+esc(p.titulo)+'</b><small>'+esc(p.zona)+' · '+priceFull(p)+'</small><strong>'+(p.tipo==='venta'?fmt1(v.yield)+'% rentab. · '+fmtUSD(v.rentaMes,m)+'/mes':'Renta '+priceFull(p)+'/mes')+'</strong></div><a class="xp-btn dark sm" href="MX-SCR-107.html?id='+p.id+'" onclick="xpRecentAdd(\''+p.id+'\')">Ver ficha</a><button type="button" class="xp-x" aria-label="Cerrar" id="xp-px">'+ic('x',16)+'</button>';$q('#xp-px').onclick=function(){map.select(null);b.hidden=true}}
 function paint(fit){var L=s.list(),V=L.filter(function(p){return p.tipo==='venta'});
  var ch=$q('#xp-chips');ch.innerHTML=xChips(s.F,{inv:true});bindChips(ch,function(){return s.F},function(G){s.set(G,true)},{inv:true});
  var avg=function(f){return V.length?V.reduce(function(a,p){return a+f(inv(p))},0)/V.length:0};
  $q('#xp-kpis').innerHTML=(st==='carga'||st==='error'||st==='sinpermiso')?[1,2,3,4].map(function(){return '<div class="xp-kpi xp-sk"><i class="xp-l w50"></i><i class="xp-l w70" style="height:24px"></i></div>'}).join(''):[['Rentabilidad bruta media',fmt1(avg(function(v){return v.yield}))+'%','anual estimada','trend'],['Renta mensual media',fmtUSD(avg(function(v){return v.rentaMes}),m),'por propiedad','dollar'],['Ocupación media',Math.round(avg(function(v){return v.occ}))+'%','renta corta estimada','calendar'],['Plusvalía anual',fmt1(avg(function(v){return v.apr}))+'%','estimación 5 años','chart']].map(function(k){return '<div class="xp-kpi"><span>'+ic(k[3],18)+'</span><small>'+k[0]+'</small><b>'+k[1]+'</b><em>'+k[2]+'</em></div>'}).join('');
  $q('#xp-count').textContent=st==='carga'?'Calculando…':L.length+(L.length===1?' propiedad':' propiedades')+' para invertir';
  var ac=activeChips(s.F,m).filter(function(c){return c[0]!=='op'&&c[0]!=='ymin'});
  $q('#xp-ac').innerHTML=xAct(ac);bindAct($q('#xp-ac'),s);
  var g=$q('#xp-grid');if(st==='carga')g.innerHTML=skelCards(4,'grid');else if(st==='error'||st==='sinpermiso')g.innerHTML=skelCards(4,'grid').replace(/xp-sk/g,'xp-sk off');else if(!L.length)g.innerHTML='<div class="xp-span">'+xBlock('vacio',{q:Fq(s.F)})+'</div>';else g.innerHTML=L.map(function(p){return xCard(p,{v:'grid',yield:true})}).join('');
  bindClear(document,s);$$q('.xp-card',g).forEach(function(c){c.onmouseenter=function(){map.hover(c.dataset.id)};c.onmouseleave=function(){map.hover(null)}});
  if(map){map.set(st==='carga'||st==='error'||st==='sinpermiso'?[]:L,true);if(fit)map.fit(L)}}
 s.sub.push(paint);
 map=xMap($q('#xp-map'),{items:[],mode:'yield',fitMin:.62,pad:{t:60,r:70,b:60,l:40},onSelect:function(pid){prev(pid);var c=$q('.xp-card[data-id="'+pid+'"]');$$q('.xp-card.is-sel').forEach(function(e){e.classList.remove('is-sel')});if(c){c.classList.add('is-sel');c.scrollIntoView({behavior:'smooth',block:'center'})}}});
 bindCtl($q('.xp-ctl'),map,function(){return s.list()},function(){});
 $q('.xp-sort').onchange=function(){s.sort=this.value;paint(false)};
 $q('#xp-fab').onclick=function(){var w=$q('.xp-s126'),on=w.classList.toggle('show-map');this.querySelector('span').textContent=on?'Lista':'Mapa';if(on)setTimeout(function(){map.fit(s.list())},50)};
 paint(false);setTimeout(function(){paint(true)},30)}
MXP['MX-SCR-126']=r126;
})();
;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar
