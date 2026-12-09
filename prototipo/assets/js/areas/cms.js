;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('cms')<0)window.MXP={};})(); // compuerta ronda F: no borrar
// Área «cms» · CMS Studio (backoffice). Kit propio (window.CMSK, prefijo cms) + pantallas MX-SCR-601..609, 614, 616..629.
// Autónomo: no depende de window.MXK. Se carga después de grupos/ y sobrescribe window.MXP[...].
window.MXP = window.MXP || {};
(function(){
const W=window,Q=new URLSearchParams(location.search),K=W.CMSK={};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
K.esc=esc;
const toastF=m=>{try{W.toast(m)}catch(e){}};
K.NAV=[
 ['Resumen',[['601','Dashboard','▦']]],
 ['Catálogo',[['602','Propiedades','⌂'],['604','Medios','▣'],['605','Disponibilidad','◷'],['606','Amenidades','✦'],['607','Zonas','⌖'],['608','Países y monedas','◍'],['609','Tipos y catálogos','☰'],['629','Verificación y Score','✔']]],
 ['Operación',[['610','Moderación','⚑'],['612','Mandatos','▤'],['613','Propietarios','☺'],['614','Leads','✉'],['615','Visitas','◴'],['630','Concierge','☏']]],
 ['HubSpot',[['616','Sincronización','⇄'],['617','Conexión','⚙']]],
 ['Contenido',[['621','Páginas','❏'],['622','Navegación y pie','≡'],['623','SEO y redirecciones','↪'],['624','Idiomas','A文']]],
 ['Equipo',[['618','Usuarios','☻'],['620','Roles y permisos','⛨']]],
 ['Sistema',[['625','Ajustes','⚒'],['626','Exportar datos','⇩'],['627','Auditoría','☷'],['628','Privacidad y ARCO','🔒']]]
];
K.NAVMAP={};K.NAV.forEach(g=>g[1].forEach(n=>K.NAVMAP[n[0]]=n));
const href=n=>'MX-SCR-'+n+'.html';
K.href=href;
/* ---------- datos ---------- */
const P=()=>W.MOVEIN_PROPERTIES||[];
const prop=i=>P()[((i%P().length)+P().length)%P().length]||{};
K.prop=prop;
K.money=p=>{try{return new Intl.NumberFormat('es-MX',{style:'currency',currency:p.moneda||'MXN',maximumFractionDigits:0}).format(p.precio||0)+' '+(p.moneda||'MXN')+(p.tipo==='renta'?' /mes':'')}catch(e){return '$'+p.precio}};
K.foto=(p,i=0)=>{try{return '../'+W.fotoDe(p,i)}catch(e){return '../'+(p.imagen||'')}};
K.fecha=d=>{const x=new Date(2026,11,9+d);return x.toLocaleDateString('es-MX',{day:'2-digit',month:'short',year:'numeric'}).replace('.','')};
K.hora=(h,m=0)=>String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
K.rows=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const ROL=['Administrador','Editor','Moderador','Asesor'];
K.ROL=ROL;
K.ZONAS=['Polanco','Condesa','Roma Norte','Coyoacán','Lomas','Del Valle','Punta Cana','Cap Cana','Bávaro'];
K.PERSONAS=['Persona usuaria 01','Persona usuaria 02','Persona usuaria 03','Persona usuaria 04','Persona usuaria 05','Persona usuaria 06','Persona usuaria 07','Persona usuaria 08'];
/* ---------- piezas pequeñas ---------- */
K.st=t=>{const s=String(t).toLowerCase();let c='';if(/publicad|activ|conectad|complet|verificad|aprobad|enviado|exitos|disponible|ok|sí|si$/.test(s))c='ok';else if(/borrador|pendiente|revisi|por vencer|en cola|reintent|parcial|apartad|programad|nuevo/.test(s))c='warn';else if(/error|fallid|vencid|rechazad|bloquead|sin /.test(s))c='error';return `<span class="cms-b ${c}">${esc(t)}</span>`};
K.btn=(l,o={})=>{const a=[`class="btn ${o.cls||'btn-outline'} ${o.sm?'btn-sm':''}"`];let t='button';if(o.go)return `<a ${a.join(' ')} href="${href(o.go)}${o.q||''}">${l}</a>`;if(o.modal)a.push(`data-modal="${o.modal}"`+(o.arg!=null?` data-arg="${esc(o.arg)}"`:''));if(o.toast)a.push(`data-toast="${esc(o.toast)}"`);if(o.aria)a.push(`aria-label="${esc(o.aria)}"`);if(o.w)a.push('data-write');if(o.id)a.push(`id="${o.id}"`);if(o.act)a.push(`data-act="${o.act}"`);return `<button type="${t}" ${a.join(' ')}>${l}</button>`};
K.card=(t,b,o={})=>`<section class="cms-card ${o.cls||''}">${t?`<header class="cms-card-h"><h2>${t}</h2>${o.act||''}</header>`:''}<div class="cms-card-b">${b}</div></section>`;
K.empty=(i,t,d,cta='')=>`<div class="cms-empty"><span class="cms-empty-i" aria-hidden="true">${i}</span><h2>${t}</h2><p>${d}</p>${cta}</div>`;
K.kpi=o=>`<a class="cms-kpi ${o.warn?'warn':''}" href="${href(o.go)}"><span class="cms-kpi-l">${o.l}</span><b class="cms-kpi-v">${o.v}</b>${o.d?`<span class="cms-kpi-d">${o.d}</span>`:''}${o.spark?K.spark(o.spark):''}</a>`;
K.spark=a=>{const mx=Math.max(...a),mn=Math.min(...a),w=96,h=28;const pts=a.map((v,i)=>`${(i/(a.length-1)*w).toFixed(1)},${(h-2-(v-mn)/(mx-mn||1)*(h-6)).toFixed(1)}`).join(' ');return `<svg class="cms-spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="#FF3131" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
K.bars=(v,l)=>{const m=Math.max(...v);return `<div class="cms-bars" role="img" aria-label="Gráfica de barras: ${v.join(', ')}">${v.map((x,i)=>`<div><i style="height:${Math.round(x/m*100)}%"><em>${x}</em></i><span>${l[i]}</span></div>`).join('')}</div>`};
K.field=(l,c,o={})=>`<div class="cms-f ${o.cls||''}"><label ${o.for?`for="${o.for}"`:''}>${l}${o.req?' <abbr title="Obligatorio">*</abbr>':''}</label>${c}${o.hint?`<p class="cms-hint">${o.hint}</p>`:''}<p class="cms-err" role="alert" hidden></p></div>`;
K.input=(n,v='',o={})=>`<input class="cms-in" id="f-${n}" name="${n}" type="${o.type||'text'}" value="${esc(v)}" ${o.ph?`placeholder="${esc(o.ph)}"`:''} ${o.req?'data-req':''} ${o.min?`data-min="${o.min}"`:''} ${o.max?`data-max="${o.max}"`:''} ${o.email?'data-email':''} ${o.num?'data-num inputmode="decimal"':''} ${o.ro?'readonly':''} ${o.w===0?'':'data-write'}>`;
K.select=(n,opts,v,o={})=>`<select class="cms-in" id="f-${n}" name="${n}" ${o.req?'data-req':''} data-write>${opts.map(x=>{const a=Array.isArray(x)?x:[x,x];return `<option value="${esc(a[0])}" ${a[0]===v||a[1]===v?'selected':''}>${esc(a[1])}</option>`}).join('')}</select>`;
K.area=(n,v='',o={})=>`<textarea class="cms-in" id="f-${n}" name="${n}" rows="${o.rows||4}" ${o.req?'data-req':''} ${o.min?`data-min="${o.min}"`:''} ${o.max?`data-max="${o.max}"`:''} data-write>${esc(v)}</textarea>`;
K.sw=(l,d,on,t='Preferencia guardada')=>`<div class="cms-row"><div class="cms-grow"><b>${l}</b>${d?`<p class="cms-mut">${d}</p>`:''}</div><label class="cms-sw"><input type="checkbox" ${on?'checked':''} data-toast="${esc(t)}" data-write aria-label="${esc(l)}"><i></i></label></div>`;
K.form=(inner,msg='Cambios guardados')=>`<form novalidate data-msg="${esc(msg)}">${inner}</form>`;
K.bar=(back,msg)=>`<div class="cms-savebar"><button class="btn btn-primary" type="submit" data-write>Guardar cambios</button><a class="btn btn-outline" href="${href(back)}">Cancelar</a><span class="cms-mut">${msg||'Los cambios se registran en Auditoría.'}</span></div>`;
K.validate=sc=>{let ok=true,first=null;sc.querySelectorAll('[data-req],[data-min],[data-email],[data-num],[data-max]').forEach(i=>{const f=i.closest('.cms-f'),e=f&&f.querySelector('.cms-err');let m='';const v=(i.value||'').trim();if(i.hasAttribute('data-req')&&!v)m='Este campo es obligatorio.';else if(v&&i.dataset.min&&v.length<+i.dataset.min)m='Escribe al menos '+i.dataset.min+' caracteres.';else if(v&&i.dataset.max&&v.length>+i.dataset.max)m='Máximo '+i.dataset.max+' caracteres.';else if(v&&i.hasAttribute('data-email')&&!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v))m='Escribe un correo válido, por ejemplo contacto@ejemplo.com.';else if(v&&i.hasAttribute('data-num')&&isNaN(+v.replace(/[, ]/g,'')))m='Escribe solo números.';if(f){f.classList.toggle('bad',!!m);i.setAttribute('aria-invalid',m?'true':'false')}if(e){e.textContent=m;e.hidden=!m}if(m){ok=false;first=first||i}});if(first)first.focus();return ok};
/* ---------- tabla (DataTable) ---------- */
const T={};K.T=T;
K.table=c=>{T[c.id]={c,q:'',f:{},s:c.sort||null,d:1,p:1,sel:new Set()};return `<div class="cms-t" id="t-${c.id}" data-t="${c.id}">${tbar(c.id)}<div data-tb>${tbody(c.id)}</div></div>`};
const view=id=>{const t=T[id],c=t.c;let r=c.rows.map((x,i)=>Object.assign({_i:i},x));if(t.q){const q=t.q.toLowerCase();r=r.filter(x=>(c.search||c.cols.map(y=>y.k)).some(k=>String(x[k]||'').toLowerCase().includes(q)))}(c.filters||[]).forEach(f=>{if(t.f[f.k])r=r.filter(x=>String(x[f.k])===t.f[f.k])});if(t.s){const k=t.s;r.sort((a,b)=>String(a[k]).localeCompare(String(b[k]),'es',{numeric:true})*t.d)}return r};
const tbar=id=>{const t=T[id],c=t.c;return `<div class="cms-tbar"><label class="cms-search"><span aria-hidden="true">⌕</span><input type="search" data-tq="${id}" placeholder="${esc(c.ph||'Buscar…')}" aria-label="Buscar en la tabla"></label>${(c.filters||[]).map(f=>`<label class="cms-fsel"><span class="sr">${f.l}</span><select data-tf="${id}" data-k="${f.k}" aria-label="${esc(f.l)}"><option value="">${f.l}: todos</option>${f.opts.map(o=>`<option>${esc(o)}</option>`).join('')}</select></label>`).join('')}<span class="cms-grow"></span>${c.tools||''}</div>`};
const tbody=id=>{const t=T[id],c=t.c,all=view(id),size=c.size||8,pages=Math.max(1,Math.ceil(all.length/size));t.p=Math.min(t.p,pages);const page=all.slice((t.p-1)*size,t.p*size);const sel=c.bulk&&c.bulk.length;
 const bulk=sel&&t.sel.size?`<div class="cms-bulk" role="status"><b>${t.sel.size} seleccionada${t.sel.size>1?'s':''}</b>${c.bulk.map(b=>`<button class="btn btn-sm ${b.danger?'btn-danger':'btn-outline'}" data-write data-bulk="${id}" data-toast="${esc(b.toast.replace('{n}',t.sel.size))}">${b.l}</button>`).join('')}<button class="cms-link" data-bclear="${id}">Quitar selección</button></div>`:'';
 if(!all.length)return bulk+`<div class="cms-empty sm"><span class="cms-empty-i" aria-hidden="true">⌕</span><h2>Sin resultados</h2><p>No hay filas que coincidan con la búsqueda o los filtros.</p><button class="btn btn-outline btn-sm" data-treset="${id}">Limpiar filtros</button></div>`;
 const allSel=page.length&&page.every(x=>t.sel.has(x._i));
 const th=`<tr>${sel?`<th class="cms-ck"><input type="checkbox" data-tca="${id}" ${allSel?'checked':''} aria-label="Seleccionar todas las filas de la página"></th>`:''}${c.cols.map(x=>`<th ${x.w?`style="width:${x.w}"`:''} aria-sort="${t.s===x.k?(t.d>0?'ascending':'descending'):'none'}">${x.nosort?esc(x.l):`<button data-ts="${id}" data-k="${x.k}">${esc(x.l)}<i aria-hidden="true">${t.s===x.k?(t.d>0?'▲':'▼'):'↕'}</i></button>`}</th>`).join('')}${c.actions?'<th class="cms-ac">Acciones</th>':''}</tr>`;
 const trs=page.map(r=>`<tr class="${t.sel.has(r._i)?'sel':''}">${sel?`<td class="cms-ck"><input type="checkbox" data-tc="${id}" data-i="${r._i}" ${t.sel.has(r._i)?'checked':''} aria-label="Seleccionar fila"></td>`:''}${c.cols.map(x=>`<td data-l="${esc(x.l)}">${x.r?x.r(r):esc(r[x.k])}</td>`).join('')}${c.actions?`<td class="cms-ac" data-l="Acciones">${c.actions(r)}</td>`:''}</tr>`).join('');
 const from=(t.p-1)*size+1,to=Math.min(all.length,t.p*size);
 const pg=Array.from({length:pages},(_,i)=>i+1).filter(n=>pages<=6||n===1||n===pages||Math.abs(n-t.p)<=1).map((n,i,a)=>(i&&n-a[i-1]>1?'<span class="cms-dots">…</span>':'')+`<button class="${n===t.p?'on':''}" data-tp="${id}" data-n="${n}" ${n===t.p?'aria-current="page"':''}>${n}</button>`).join('');
 return bulk+`<div class="cms-tw"><table><thead>${th}</thead><tbody>${trs}</tbody></table></div><div class="cms-pager"><span class="cms-mut">Mostrando ${from}–${to} de ${all.length}</span><span class="cms-grow"></span><nav aria-label="Paginación"><button data-tp="${id}" data-n="${t.p-1}" ${t.p<2?'disabled':''} aria-label="Página anterior">‹</button>${pg}<button data-tp="${id}" data-n="${t.p+1}" ${t.p>=pages?'disabled':''} aria-label="Página siguiente">›</button></nav></div>`};
const redraw=id=>{const e=document.querySelector(`[data-t="${id}"] [data-tb]`);if(e)e.innerHTML=tbody(id)};
/* ---------- pestañas ---------- */
K.tabs=(id,items,o={})=>`<div class="cms-tabs" data-tabs="${id}"><div class="cms-tl" role="tablist" ${o.aria?`aria-label="${esc(o.aria)}"`:''}>${items.map((x,i)=>`<button role="tab" id="tab-${id}-${x.k}" aria-selected="${i===0}" aria-controls="pn-${id}-${x.k}" data-tab="${id}:${x.k}" tabindex="${i?-1:0}">${x.l}${x.badge?`<em class="cms-tbadge">${x.badge}</em>`:''}</button>`).join('')}</div>${items.map((x,i)=>`<div role="tabpanel" id="pn-${id}-${x.k}" aria-labelledby="tab-${id}-${x.k}" class="cms-tp" ${i?'hidden':''}>${x.html}</div>`).join('')}</div>`;
/* ---------- modales / drawers ---------- */
const REG={};K.reg=(n,o)=>REG[n]=o;
K.open=(o,arg)=>{if(typeof o==='string')o=REG[o];if(!o)return;if(typeof o==='function')o=o(arg);K.close();const dr=o.drawer;const el=document.createElement('div');el.className='cms-ov'+(dr?' dr':'');el.innerHTML=`<div class="cms-dlg ${o.size||''}" role="dialog" aria-modal="true" aria-label="${esc(o.title)}"><header><h2>${o.title}</h2><button class="cms-x" data-close aria-label="Cerrar">✕</button></header><div class="cms-dlg-b">${o.body||''}</div><footer>${(o.actions||[{l:'Cerrar'}]).map((a,i)=>`<button class="btn ${a.cls||'btn-outline'}" data-dact="${i}">${a.l}</button>`).join('')}</footer></div>`;el._o=o;document.body.append(el);document.body.classList.add('cms-lock');const f=el.querySelector('input,select,textarea,button.btn-primary')||el.querySelector('.cms-x');f&&f.focus();K._last=document.activeElement;return el};
K.close=()=>{document.querySelectorAll('.cms-ov').forEach(e=>e.remove());document.body.classList.remove('cms-lock')};
K.confirm=(t,d,ok,msg,danger)=>K.open({title:t,size:'sm',body:`<p>${d}</p>`,actions:[{l:'Cancelar'},{l:ok,cls:danger?'btn-danger':'btn-primary',toast:msg}]});
/* ---------- carcasa ---------- */
const ESTADOS=['normal','carga','vacio','error','sin-permisos','offline'];
K.estado=()=>{let s=Q.get('estado')||'normal';if(s==='sinpermiso')s='sin-permisos';return ESTADOS.includes(s)?s:'normal'};
K.skel=k=>{const l=n=>Array.from({length:n},()=>'<div class="cms-sk line"></div>').join('');if(k==='dash')return `<div class="cms-kpis">${[1,2,3,4,5].map(()=>'<div class="cms-sk blk"></div>').join('')}</div><div class="cms-g2"><div class="cms-sk big"></div><div class="cms-sk big"></div></div>`;if(k==='cards')return `<div class="cms-cards">${[1,2,3,4,5,6].map(()=>'<div class="cms-sk big"></div>').join('')}</div>`;if(k==='form')return `<div class="cms-card"><div class="cms-card-b">${l(8)}</div></div>`;return `<div class="cms-card"><div class="cms-card-b"><div class="cms-sk bar"></div>${l(7)}</div></div>`};
K.shell=o=>{
 const id=o.id,es=K.estado(),me=K.NAVMAP[id.slice(-3)]||[id,o.title];let sc='';try{const s=inventory.find(x=>x.id===id);sc=s&&typeof scopeNotes==='function'?scopeNotes(s):'';document.title=(o.title||s.nombre)+' · CMS Studio · MOVE IN'}catch(e){}
 const side=`<aside class="cms-side" id="cms-side" aria-label="Navegación del CMS"><a class="cms-logo" href="${href('601')}" aria-label="MOVE IN · CMS Studio"><img src="../assets/logo/MOVE-IN-redondeado-color.svg" alt="MOVE IN" height="26"><span>Studio</span></a><nav>${K.NAV.map(g=>`<div class="cms-ng"><h3>${g[0]}</h3>${g[1].map(n=>`<a href="${href(n[0])}" class="${(o.nav||id.slice(-3))===n[0]?'on':''}" ${(o.nav||id.slice(-3))===n[0]?'aria-current="page"':''}><i aria-hidden="true">${n[2]}</i><span>${n[1]}</span></a>`).join('')}</div>`).join('')}</nav><div class="cms-sidef"><a href="${href('101')}">↗ Ver sitio público</a><small>MOVE IN · v0.9 prototipo</small></div></aside>`;
 const top=`<header class="cms-top"><button class="cms-burger" data-act="menu" aria-label="Abrir menú" aria-expanded="false" aria-controls="cms-side">☰</button><div class="cms-gs"><label class="cms-search"><span aria-hidden="true">⌕</span><input id="cms-gs" type="search" placeholder="Buscar en el CMS: propiedades, leads, usuarios…" autocomplete="off" aria-label="Buscar en el CMS"></label><div class="cms-gsr" id="cms-gsr" hidden></div></div><span class="cms-env" title="Entorno">● Producción</span><button class="cms-ibtn" data-modal="notifs" aria-label="Notificaciones">🔔<em>3</em></button><button class="cms-user" data-modal="usermenu" aria-label="Menú de usuario"><span class="cms-av">AD</span><span class="cms-ut"><b>Administración</b><small>Administrador</small></span></button></header>`;
 let body;
 if(es==='carga')body=`<div role="status" aria-label="Cargando" class="cms-skw">${K.skel(o.skeleton||'table')}</div>`;
 else if(es==='vacio')body=(o.empty?K.empty(o.empty.i,o.empty.t,o.empty.d,o.empty.cta||''):K.empty('▦','Todavía no hay información','Cuando haya datos, aparecerán aquí.'));
 else if(es==='error')body=`<div class="cms-state err" role="alert"><span class="cms-empty-i">⚠</span><h2>No pudimos cargar esta sección</h2><p>Hubo un problema al consultar el servidor (código CMS-503). Tus datos no se modificaron.</p><div class="cms-sa"><a class="btn btn-primary" href="${href(id.slice(-3))}">Reintentar</a><a class="btn btn-outline" href="${href('601')}">Ir al Dashboard</a></div></div>`;
 else if(es==='sin-permisos')body=`<div class="cms-state" role="alert"><span class="cms-empty-i">🔒</span><h2>No tienes acceso a esta sección</h2><p>Tu rol (<b>Asesor</b>) no incluye el permiso «${esc(o.perm||me[1])}». Pide acceso a una persona con rol Administrador.</p><div class="cms-sa"><button class="btn btn-primary" data-modal="reqacc">Solicitar acceso</button><a class="btn btn-outline" href="${href('601')}">Volver al Dashboard</a></div></div>`;
 else body=(es==='offline'?`<div class="cms-offl" role="status">⚡ Sin conexión · estás viendo datos guardados. Las acciones de edición están desactivadas hasta que vuelva la red. <button class="cms-link" onclick="location.search=''">Reintentar</button></div>`:'')+o.body();
 const crumbs=`<nav class="cms-crumbs" aria-label="Ruta"><a href="${href('601')}">CMS Studio</a><span>›</span>${o.crumb?o.crumb:`<span>${me[1]}</span>`}</nav>`;
 const head=`<div class="cms-head"><div><h1>${o.title}</h1>${o.sub?`<p class="cms-mut">${o.sub}</p>`:''}</div><div class="cms-hact">${es==='normal'||es==='offline'?(o.actions||''):''}</div></div>`;
 document.getElementById('app').innerHTML=`<div class="cms ${es==='offline'?'is-offline':''}" data-estado="${es}"><a class="cms-skip" href="#cms-main">Saltar al contenido</a>${side}<div class="cms-scrim" data-act="menu"></div><div class="cms-wrap">${top}<main id="cms-main" tabindex="-1">${crumbs}${sc}${head}${body}</main></div></div>`;
 if(es==='offline')document.querySelectorAll('.cms [data-write]').forEach(e=>{e.disabled=true;e.title='No disponible sin conexión'});
 if(o.after&&es==='normal')try{o.after()}catch(e){console.error(e)}
};
/* ---------- eventos globales (una sola vez) ---------- */
if(!K._ev){K._ev=1;
document.addEventListener('click',e=>{const t=e.target;const g=s=>t.closest(s);let x;
 if(x=g('[data-modal]')){e.preventDefault();K.open(x.dataset.modal,x.dataset.arg);return}
 if(x=g('[data-toast]')){if(x.tagName==='INPUT'){return}toastF(x.dataset.toast);if(x.dataset.bulk){const t2=T[x.dataset.bulk];t2.sel.clear();redraw(x.dataset.bulk)}return}
 if(g('[data-close]')||(t.classList&&t.classList.contains('cms-ov')&&!t.classList.contains('dr-noclose'))){K.close();return}
 if(x=g('[data-dact]')){const ov=x.closest('.cms-ov'),a=ov._o.actions[+x.dataset.dact];if(a.validate!==false&&ov.querySelector('[data-req],[data-min],[data-email],[data-num]')&&!K.validate(ov)){toastF('Revisa los campos marcados');return}if(a.fn)a.fn(ov);if(a.toast)toastF(a.toast);if(a.go){location.href=href(a.go)+(a.q||'');return}if(a.keep)return;K.close();return}
 if(x=g('[data-act="menu"]')){const c=document.querySelector('.cms');const o=c.classList.toggle('menu-open');document.querySelectorAll('.cms-burger').forEach(b=>b.setAttribute('aria-expanded',o))}
 if(x=g('[data-tab]')){const [id,k]=x.dataset.tab.split(':'),w=document.querySelector(`[data-tabs="${id}"]`);w.querySelectorAll(':scope > .cms-tl > [role=tab]').forEach(b=>{const on=b===x;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});w.querySelectorAll(':scope > .cms-tp').forEach(p=>p.hidden=p.id!==`pn-${id}-${k}`);if(history.replaceState&&w.dataset.hash!=null)history.replaceState(null,'','#'+k);x.scrollIntoView({block:'nearest',inline:'center'});return}
 if(x=g('[data-ts]')){const s=T[x.dataset.ts];if(s.s===x.dataset.k)s.d*=-1;else{s.s=x.dataset.k;s.d=1}redraw(x.dataset.ts);return}
 if(x=g('[data-tp]')){if(x.disabled)return;T[x.dataset.tp].p=+x.dataset.n;redraw(x.dataset.tp);return}
 if(x=g('[data-bclear]')){T[x.dataset.bclear].sel.clear();redraw(x.dataset.bclear);return}
 if(x=g('[data-treset]')){const s=T[x.dataset.treset];s.q='';s.f={};const w=document.querySelector(`[data-t="${x.dataset.treset}"]`);w.querySelector('[data-tq]').value='';w.querySelectorAll('[data-tf]').forEach(s2=>s2.value='');redraw(x.dataset.treset);return}
 if(x=g('[data-rowdel]')){K.confirm('Eliminar elemento','Se eliminará «'+esc(x.dataset.rowdel)+'». Esta acción quedará registrada en Auditoría.','Eliminar','Elemento eliminado',true);return}
 if(!g('.cms-gs')){const r=document.getElementById('cms-gsr');if(r)r.hidden=true}
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.tf){const s=T[t.dataset.tf];s.f[t.dataset.k]=t.value;s.p=1;redraw(t.dataset.tf)}else if(t.dataset.tc){const s=T[t.dataset.tc];t.checked?s.sel.add(+t.dataset.i):s.sel.delete(+t.dataset.i);redraw(t.dataset.tc)}else if(t.dataset.tca){const s=T[t.dataset.tca],pg=view(t.dataset.tca).slice((s.p-1)*(s.c.size||8),s.p*(s.c.size||8));pg.forEach(r=>t.checked?s.sel.add(r._i):s.sel.delete(r._i));redraw(t.dataset.tca)}else if(t.matches('.cms-sw input')&&t.dataset.toast){toastF(t.dataset.toast+(t.checked?' · activado':' · desactivado'))}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.tq){const s=T[t.dataset.tq];s.q=t.value;s.p=1;redraw(t.dataset.tq)}else if(t.id==='cms-gs'){const q=t.value.trim().toLowerCase(),r=document.getElementById('cms-gsr');if(!q){r.hidden=true;return}const m=Object.values(K.NAVMAP).filter(n=>n[1].toLowerCase().includes(q)).slice(0,6);r.innerHTML=(m.length?m.map(n=>`<a href="${href(n[0])}"><i>${n[2]}</i>${n[1]}</a>`).join(''):'<p class="cms-mut">Sin coincidencias en el menú.</p>')+`<button class="cms-link" data-toast="Búsqueda global de ejemplo: «${esc(t.value)}»">Buscar «${esc(t.value)}» en todo el CMS</button>`;r.hidden=false}else if(t.closest('.cms-f.bad'))K.validate(t.closest('.cms-f'))});
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches('form[data-msg]'))return;e.preventDefault();if(K.validate(f)){toastF(f.dataset.msg)}else toastF('Revisa los campos marcados')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){K.close();const c=document.querySelector('.cms.menu-open');if(c)c.classList.remove('menu-open')}if(e.key==='Tab'){const d=document.querySelector('.cms-dlg');if(!d)return;const f=[...d.querySelectorAll('button,input,select,textarea,a[href]')].filter(x=>!x.disabled&&x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
 const tl=e.target.closest&&e.target.closest('.cms-tl');if(tl&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){const b=[...tl.querySelectorAll('[role=tab]')],i=b.indexOf(e.target)+(e.key==='ArrowRight'?1:-1);const n=b[(i+b.length)%b.length];n.focus();n.click()}});
}
/* modales globales del shell */
K.reg('notifs',{drawer:1,title:'Notificaciones',body:`<ul class="cms-feed">${[['⚠','2 eventos de HubSpot fallaron','Hace 14 min','616'],['⚑','Nueva solicitud de propietario SOL-2041','Hace 1 h','610'],['▤','3 mandatos vencen esta semana','Hoy','612'],['✉','28 leads nuevos en los últimos 7 días','Ayer','614']].map(x=>`<li><span class="cms-ni">${x[0]}</span><div><b>${x[1]}</b><small class="cms-mut">${x[2]}</small></div><a class="btn btn-outline btn-sm" href="${href(x[3])}">Ver</a></li>`).join('')}</ul>`,actions:[{l:'Marcar todo como leído',toast:'Notificaciones marcadas como leídas'},{l:'Cerrar'}]});
K.reg('usermenu',{drawer:1,title:'Tu cuenta',body:`<div class="cms-uc"><span class="cms-av lg">AD</span><div><b>Administración MOVE IN</b><p class="cms-mut">contacto@ejemplo.com · Administrador</p></div></div><ul class="cms-menu"><li><a href="${href('618')}">☻ Usuarios internos</a></li><li><a href="${href('625')}">⚒ Ajustes generales</a></li><li><a href="${href('627')}">☷ Mi actividad en Auditoría</a></li><li><a href="${href('101')}">↗ Ver sitio público</a></li><li><button data-toast="Sesión cerrada (ejemplo)">⎋ Cerrar sesión</button></li></ul>`,actions:[{l:'Cerrar'}]});
K.reg('reqacc',{title:'Solicitar acceso',size:'sm',body:K.field('Motivo',K.area('mot','',{req:1,min:10,rows:3}),{req:1,hint:'Se enviará a las personas con rol Administrador.'}),actions:[{l:'Cancelar'},{l:'Enviar solicitud',cls:'btn-primary',toast:'Solicitud de acceso enviada'}]});
K.reg('rowmenu',a=>({title:'Acciones',size:'sm',body:`<ul class="cms-menu"><li><button data-toast="Duplicado como borrador">⧉ Duplicar</button></li><li><button data-toast="Enlace copiado">🔗 Copiar enlace</button></li><li><button data-toast="Archivada">▭ Archivar</button></li><li><button class="dng" data-rowdel="${esc(a||'elemento')}">🗑 Eliminar</button></li></ul>`,actions:[{l:'Cerrar'}]}));
})();

/* ===== 601 · 602 ===== */
(function(){
const K=window.CMSK,{btn,card,kpi,st,esc,rows,prop,money,foto,fecha,href}=K;
const SH=o=>K.shell(Object.assign({id:'MX-SCR-'+o.n},o));
const nuevaP=btn('＋ Nueva propiedad',{cls:'btn-primary',go:'603',q:'?nuevo=1'});
K.nuevaP=nuevaP;
window.MXP['MX-SCR-601']=()=>SH({n:'601',title:'Dashboard',sub:'Resumen operativo de hoy · 9 de diciembre de 2026',skeleton:'dash',actions:btn('Exportar resumen',{modal:'dashexp'})+nuevaP,
 empty:{i:'▦',t:'Sin datos todavía',d:'Crea la primera propiedad para empezar a ver métricas.',cta:nuevaP},
 body:()=>`<div class="cms-kpis">${[
  {l:'Propiedades publicadas',v:18,go:'602',d:'+2 esta semana',spark:[12,13,14,14,16,17,18]},
  {l:'En borrador',v:6,go:'602'},
  {l:'Solicitudes pendientes',v:4,go:'610',warn:1,d:'1 con más de 3 días'},
  {l:'Leads · 7 días',v:28,go:'614',d:'+9% vs. semana previa',spark:[3,5,4,6,7,5,8]},
  {l:'Errores de sincronización',v:2,go:'616',warn:1,d:'HubSpot · reintentar'}].map(kpi).join('')}</div>
 <div class="cms-g2"><div>
  ${card('Leads por día · últimos 7',K.bars([3,5,4,6,7,5,8],['mié','jue','vie','sáb','dom','lun','mar']),{act:btn('Ver leads',{sm:1,go:'614'})})}
  ${card('Cola de moderación',K.table({id:'dq',size:4,ph:'Buscar solicitud…',cols:[{k:'i',l:'Folio'},{k:'t',l:'Propiedad'},{k:'z',l:'Zona'},{k:'e',l:'Estado',r:r=>st(r.e)}],rows:rows(6,i=>({i:'SOL-'+(2041-i),t:['Departamento','Casa','Penthouse','Loft','Casa','Departamento'][i]+' en '+prop(i*3).zona,z:prop(i*3).zona,e:['Pendiente','Pendiente','En revisión','Pendiente','En revisión','Pendiente'][i]})),actions:r=>btn('Revisar',{sm:1,go:'611'})}),{cls:'flush',act:btn('Ver cola completa',{sm:1,go:'610'})})}
 </div><div>
  ${card('Atención requerida',`<div class="cms-li"><span class="cms-ni">⚠</span><div><b>2 eventos de HubSpot fallidos</b><p>Último intento hace 14 min</p></div>${btn('Revisar',{sm:1,go:'616'})}</div><div class="cms-li"><span class="cms-ni">⏳</span><div><b>3 mandatos vencen esta semana</b><p>Se despublicarán automáticamente</p></div>${btn('Ver',{sm:1,go:'612'})}</div><div class="cms-li"><span class="cms-ni">🌐</span><div><b>12 propiedades sin traducción EN</b><p>Completitud del idioma: 78%</p></div>${btn('Idiomas',{sm:1,go:'624'})}</div>`)}
  ${card('Actividad reciente',`<ul class="cms-feed">${[['Editor','publicó MI-1004','hace 12 min'],['Moderador','aprobó SOL-2037','hace 1 h'],['Administrador','cambió el rol de una persona usuaria','hace 3 h'],['Sistema','sincronizó 24 leads con HubSpot','hace 4 h']].map(a=>`<li><span class="cms-av">${a[0][0]}</span><div><b>${a[0]} ${a[1]}</b><small class="cms-mut">${a[2]}</small></div></li>`).join('')}</ul>`,{act:btn('Auditoría',{sm:1,go:'627'})})}
 </div></div>`});
K.reg('dashexp',{title:'Exportar resumen',size:'sm',body:K.field('Formato',K.select('fmt',['CSV','Excel (.xlsx)','PDF']))+K.field('Periodo',K.select('per',['Últimos 7 días','Últimos 30 días','Este trimestre'])),actions:[{l:'Cancelar'},{l:'Exportar',cls:'btn-primary',toast:'Exportación generada · descarga iniciada'}]});
/* 602 */
const EST=['Publicado','Publicado','Borrador','Publicado','En revisión','Publicado','Archivado','Publicado','Borrador','Publicado'];
const IDI=['ES ✓ EN ✓ L3 ✓','ES ✓ EN ✓ L3 —','ES ✓ EN — L3 —'];
K.propRows=n=>rows(n,i=>{const p=prop(i);return {i,id:p.id,t:p.titulo,z:p.zona,pais:p.paisNombre||'México',o:p.tipo==='venta'?'Venta':'Renta',pr:money(p),e:EST[i%10],l:IDI[i%3],u:fecha(-i)}});
window.MXP['MX-SCR-602']=()=>SH({n:'602',title:'Propiedades',sub:'Gestiona el catálogo: estado, idiomas y publicación.',skeleton:'table',actions:btn('Exportar',{go:'626'})+nuevaP,
 empty:{i:'⌂',t:'Todavía no hay propiedades',d:'Crea la primera para publicarla en el sitio.',cta:nuevaP},
 body:()=>K.table({id:'props',size:8,ph:'Buscar por título, ID o zona…',search:['id','t','z'],
  filters:[{k:'e',l:'Estado',opts:['Publicado','Borrador','En revisión','Archivado']},{k:'o',l:'Operación',opts:['Venta','Renta']},{k:'pais',l:'País',opts:['México','República Dominicana']},{k:'l',l:'Idiomas',opts:IDI}],
  bulk:[{l:'Publicar',toast:'{n} propiedades publicadas'},{l:'Pasar a borrador',toast:'{n} propiedades en borrador'},{l:'Archivar',toast:'{n} propiedades archivadas'},{l:'Exportar',toast:'Exportando {n} filas…'}],
  cols:[{k:'t',l:'Propiedad',r:r=>`<div class="cms-thumb"><img src="${foto(prop(r.i),0)}" alt="" loading="lazy"><div><b>${esc(r.t)}</b><small>${r.id} · ${esc(r.z)}</small></div></div>`},{k:'o',l:'Operación'},{k:'pr',l:'Precio'},{k:'e',l:'Estado',r:r=>st(r.e)},{k:'l',l:'Idiomas'},{k:'u',l:'Actualizado'}],
  rows:K.propRows(26),
  actions:r=>btn('Editar',{sm:1,go:'603',q:'?id='+r.id})+btn('Ver',{sm:1,go:'107'})+btn('⋯',{sm:1,modal:'rowmenu',arg:r.id,aria:'Más acciones'})})});
})();
;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar
