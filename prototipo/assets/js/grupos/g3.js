/* Grupo 3 · Área de cliente (MX-SCR-301..313) + KIT COMPARTIDO `window.MXK` de los grupos 3–6.
   El kit (shell con sidebar, estados, tablas, tabs, modales, validación) se define aquí porque g3.js
   se carga antes que g4/g5/g6 en todas las páginas. Estilos del kit: assets/css/grupos/g3.css. */
window.MXP = window.MXP || {};
window.MXK = window.MXK || {};
(function(K){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const P=()=>window.MOVEIN_PROPERTIES||[];
const mon=p=>new Intl.NumberFormat('es-MX',{style:'currency',currency:p.moneda||'MXN',maximumFractionDigits:0}).format(p.precio);
const lg=(c='color')=>`<img class="brand-logo" src="../assets/logo/MOVE-IN-redondeado-${c}.svg" alt="MOVE IN">`;
K.$=$;K.$$=$$;K.P=P;K.money=mon;
/** Estado de la pantalla según ?estado= (normal|carga|vacio|error|sinpermiso|offline). */
K.state=()=>{let s=new URLSearchParams(location.search).get('estado')||'normal';if(s==='sin-permisos')s='sinpermiso';return s};
K.sc=()=>{const id=document.body.dataset.screen;return (window.MOVEIN_INVENTORY||[]).find(x=>x.id===id)||{id,nombre:id,alcance:'A1',pendientes:[]}};
const go=(id,q='')=>`${id}.html${q}`;K.go=go;
/** Insignia de estado. kind: ok|warn|error|info|'' */
K.badge=(t,k='')=>`<span class="badge ${k}">${t}</span>`;
const STK={publicado:'ok',aprobada:'ok',activo:'ok',vigente:'ok',enviado:'ok',confirmada:'ok',completo:'ok',success:'ok',borrador:'',pendiente:'warn','en revisión':'warn',por_vencer:'warn','por vencer':'warn',retry:'warn',nuevo:'info',rechazada:'error',vencido:'error',failed:'error',error:'error',cancelada:'error','cambios solicitados':'warn'};
K.st=t=>K.badge(t,STK[String(t).toLowerCase()]||'');
/** Botón de acción: navega (go), muestra toast o abre modal. */
K.btn=(label,o={})=>`<button class="btn ${o.cls||'btn-outline'} ${o.sm?'btn-sm':''}" ${o.go?`data-go="${o.go}"`:''} ${o.toast?`data-toast="${o.toast}"`:''} ${o.modal?`data-modal="${o.modal}"`:''} ${o.write?'data-write':''} ${o.q?`data-q="${o.q}"`:''} ${o.done?`data-done="${o.done}"`:''} ${o.aria?`aria-label="${o.aria}"`:''}>${label}</button>`;
/** Tarjeta KPI: items [{v,l,d?,go?,warn?}] */
K.kpis=items=>`<div class="mx-kpis">${items.map(i=>`<${i.go?`a href="${go(i.go)}"`:'div'} class="mx-kpi card ${i.warn?'warn':''}"><span class="mx-kpi-l">${i.l}</span><strong>${i.v}</strong>${i.d?`<small class="${i.warn?'neg':'pos'}">${i.d}</small>`:''}${i.spark?K.spark(i.spark):''}</${i.go?'a':'div'}>`).join('')}</div>`;
/** Sparkline SVG (valores numéricos). */
K.spark=v=>{const m=Math.max(...v),n=Math.min(...v),w=120,h=34;const pts=v.map((x,i)=>`${(i/(v.length-1)*w).toFixed(1)},${(h-2-(x-n)/(m-n||1)*(h-6)).toFixed(1)}`).join(' ');return `<svg class="mx-spark" viewBox="0 0 ${w} ${h}" role="img" aria-label="Tendencia"><polyline fill="none" stroke="var(--move-red)" stroke-width="2" points="${pts}"/></svg>`};
/** Gráfica de barras simple: vals[], labels[] */
K.bars=(vals,labels,u='')=>{const m=Math.max(...vals);return `<div class="mx-bars" role="img" aria-label="Gráfica de barras">${vals.map((v,i)=>`<div><i style="height:${Math.round(v/m*100)}%" title="${v}${u}"></i><span>${labels[i]}</span></div>`).join('')}</div>`};
K.card=(h,body,act='')=>`<section class="card mx-card"><div class="mx-card-h"><h2>${h}</h2>${act}</div>${body}</section>`;
K.empty=(i,t,d,cta='')=>`<div class="mx-empty" role="status"><div class="mx-empty-i">${i}</div><h2>${t}</h2><p>${d}</p>${cta}</div>`;
K.field=(l,inner,o={})=>`<div class="field mx-field ${o.cls||''}"><label>${l}${o.req?' <span class="req" aria-hidden="true">*</span>':''}${inner.startsWith('<label')?'':''}</label>${inner}${o.hint?`<small class="muted">${o.hint}</small>`:''}<small class="mx-err" role="alert"></small></div>`;
K.input=(n,v='',o={})=>`<input class="input" name="${n}" value="${v}" ${o.ph?`placeholder="${o.ph}"`:''} ${o.req?'data-req':''} ${o.type?`type="${o.type}"`:''} ${o.min?`data-min="${o.min}"`:''}>`;
K.select=(n,opts,v)=>`<select name="${n}">${opts.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`;
K.avatar=(t,c)=>`<span class="mx-av" ${c?`style="background:${c}"`:''}>${t}</span>`;
K.skeleton=(v='dash')=>{const l=(w='100%',h=16)=>`<div class="skeleton-line" style="width:${w};height:${h}px"></div>`;
 const box=(h)=>`<div class="skeleton-line" style="height:${h}px;margin:0"></div>`;
 if(v==='table')return `<div class="mx-sk" aria-busy="true" aria-label="Cargando">${l('40%',34)}<div class="card mx-sk-card">${Array(8).fill(0).map(()=>l('100%',22)).join('')}</div></div>`;
 if(v==='cards')return `<div class="mx-sk" aria-busy="true" aria-label="Cargando"><div class="mx-grid3">${Array(6).fill(0).map(()=>`<div class="card"><div class="skeleton-image skeleton-line" style="margin:0"></div><div style="padding:14px">${l('70%')}${l('45%')}</div></div>`).join('')}</div></div>`;
 if(v==='detail')return `<div class="mx-sk" aria-busy="true" aria-label="Cargando"><div class="mx-2col"><div class="card mx-sk-card">${l('50%',24)}${box(180)}${l()}${l('80%')}</div><div class="card mx-sk-card">${l('60%',24)}${l()}${l('70%')}${l('40%')}</div></div></div>`;
 return `<div class="mx-sk" aria-busy="true" aria-label="Cargando"><div class="mx-kpis">${Array(4).fill(0).map(()=>`<div class="card mx-sk-card">${l('50%',12)}${l('35%',30)}</div>`).join('')}</div><div class="mx-2col"><div class="card mx-sk-card">${l('40%',20)}${box(200)}</div><div class="card mx-sk-card">${l('40%',20)}${l()}${l()}${l('70%')}</div></div></div>`};

/* ------------------ Navegación por rol ------------------ */
K.NAV={
 client:{label:'Mi espacio',groups:[['Mi espacio',[['MX-SCR-301','Inicio'],['MX-SCR-302','Guardadas'],['MX-SCR-303','Colecciones'],['MX-SCR-305','Búsquedas y alertas'],['MX-SCR-306','Visitas'],['MX-SCR-307','Mi Journey']]],['Comunicación',[['MX-SCR-308','Mensajes'],['MX-SCR-310','Documentos'],['MX-SCR-311','Notificaciones']]],['Cuenta',[['MX-SCR-312','Mi perfil'],['MX-SCR-313','Configuración']]]]},
 owner:{label:'Portal del propietario',groups:[['Mis propiedades',[['MX-SCR-401','Resumen'],['MX-SCR-402','Nueva solicitud'],['MX-SCR-404','Publicadas'],['MX-SCR-405','Mandatos']]],['Cuenta',[['MX-SCR-406','Documentos'],['MX-SCR-407','Mi perfil']]]]},
 agent:{label:'Asesor / Concierge',groups:[['Trabajo diario',[['MX-SCR-501','Resumen'],['MX-SCR-502','Agenda'],['MX-SCR-503','Leads'],['MX-SCR-504','Mensajes']]],['Perfil',[['MX-SCR-505','Perfil público']]]]},
 admin:{label:'CMS Studio',groups:[['General',[['MX-SCR-601','Dashboard']]],['Catálogo',[['MX-SCR-602','Propiedades'],['MX-SCR-604','Medios'],['MX-SCR-605','Disponibilidad'],['MX-SCR-606','Amenidades'],['MX-SCR-607','Zonas'],['MX-SCR-608','Países y monedas'],['MX-SCR-609','Catálogos']]],['Operación',[['MX-SCR-610','Moderación'],['MX-SCR-612','Mandatos'],['MX-SCR-613','Propietarios'],['MX-SCR-614','Leads'],['MX-SCR-615','Visitas'],['MX-SCR-629','Verificación y Score'],['MX-SCR-630','Concierge']]],['Integraciones',[['MX-SCR-616','HubSpot · sincronía'],['MX-SCR-617','HubSpot · config.']]],['Contenido del sitio',[['MX-SCR-621','Páginas'],['MX-SCR-622','Navegación y pie'],['MX-SCR-623','SEO y redirecciones'],['MX-SCR-624','Idiomas']]],['Administración',[['MX-SCR-618','Usuarios'],['MX-SCR-620','Roles y permisos'],['MX-SCR-625','Configuración'],['MX-SCR-626','Exportar datos'],['MX-SCR-627','Auditoría'],['MX-SCR-628','Privacidad y ARCO']]]]}
};
const kindOf=id=>{const n=+id.slice(-3,-3+1)||+id.slice(8,9);return {3:'client',4:'owner',5:'agent',6:'admin'}[+id.slice(7,8)]};
K.shortTitle=id=>{for(const k in K.NAV)for(const g of K.NAV[k].groups)for(const it of g[1])if(it[0]===id)return it[1];return null};
const topbar=kind=>{
 if(kind==='client')return `<header class="mx-top mx-top-client"><button class="btn btn-ghost mx-burger" data-burger aria-label="Abrir menú">☰</button><a class="brand-logo-link" href="MX-SCR-101.html">${lg()}</a><nav class="nav-links"><a href="MX-SCR-103.html">Comprar</a><a href="MX-SCR-103.html?tipo=renta">Rentar</a><a href="MX-SCR-116.html">♡ Guardadas</a></nav><div class="navright"><a class="btn btn-ghost btn-sm" href="MX-SCR-311.html" aria-label="Notificaciones, 3 sin leer">🔔<span class="mx-dot">3</span></a><button class="avatar" aria-label="Mi perfil" data-go="MX-SCR-312">C</button></div></header>`;
 const t={owner:['MX-SCR-401','Portal del propietario'],agent:['MX-SCR-501','Asesor / Concierge'],admin:['MX-SCR-601','CMS Studio']}[kind];
 return `<header class="mx-top mx-top-${kind}"><button class="btn btn-ghost mx-burger" data-burger aria-label="Abrir menú">☰</button><a class="brand-logo-link" href="${t[0]}.html">${lg()}</a><span class="mx-role">${t[1]}</span>${kind==='admin'?`<div class="mx-gsearch"><input class="input" placeholder="Buscar propiedades, leads, usuarios…  ( / )" aria-label="Búsqueda global" data-gsearch></div>`:''}<div class="navright"><a class="btn btn-ghost btn-sm" href="MX-SCR-101.html">Ver sitio ↗</a>${kind==='admin'?'<select class="language-toggle" aria-label="Idioma de la interfaz"><option>ES</option><option>EN</option></select>':''}<button class="avatar" aria-label="Menú de usuario" data-toast="Sesión de ejemplo · Rol ${t[1]}">${{owner:'P',agent:'A',admin:'E'}[kind]}</button></div></header>`};
const sidebar=(kind,active)=>{const n=K.NAV[kind];return `<aside class="mx-side" aria-label="Navegación de ${n.label}"><nav>${n.groups.map(g=>`<div class="mx-ng"><b>${g[0]}</b>${g[1].map(it=>`<a href="${it[0]}.html" class="${it[0]===active?'active':''}" ${it[0]===active?'aria-current="page"':''}>${it[1]}</a>`).join('')}</div>`).join('')}</nav>${kind==='client'?`<div class="mx-help"><b>¿Necesitas ayuda?</b><p>Tu Property Concierge responde en menos de 2 h.</p><a class="btn btn-primary btn-sm" href="MX-SCR-308.html">Hablar con Concierge</a></div>`:''}${kind==='owner'?`<div class="mx-help"><b>¿Dudas con tu solicitud?</b><p>Escribe al equipo de moderación.</p><a class="btn btn-primary btn-sm" href="MX-SCR-403.html">Ver observaciones</a></div>`:''}</aside>`};
const STATES={
 vacio:o=>o.empty||{i:'⌕',t:'Aún no hay información',d:'Cuando haya datos aparecerán aquí.',cta:''},
};
/** Shell principal. kind: client|owner|agent|admin. o:{title,sub,actions,body(),skeleton,empty:{i,t,d,cta},after(),crumbs,noPad}.
 *  Gestiona los 6 estados: normal, carga (skeleton), vacio, error (reintentar), sinpermiso, offline (banner + escritura deshabilitada). */
K.shell=(kind,o)=>{
 const sc=K.sc(),st=K.state(),active=o.active||sc.id,title=o.title||K.shortTitle(sc.id)||sc.nombre;
 document.title=`${title} · MOVE IN`;
 let body;
 if(st==='carga')body=K.skeleton(o.skeleton||'dash');
 else if(st==='vacio'){const e=o.empty||{i:'⌕',t:'Aún no hay información',d:'Cuando haya datos aparecerán aquí.',cta:''};body=K.empty(e.i,e.t,e.d,e.cta||'')}
 else if(st==='error')body=K.empty('!','No pudimos cargar esta sección','Hubo un problema de conexión con el servidor (código MX-ERR-503). Tus cambios no se perdieron.',`<button class="btn btn-primary" onclick="location.search=''">↻ Reintentar</button> <a class="btn btn-outline" href="${K.NAV[kind].groups[0][1][0][0]}.html">Ir al inicio</a>`);
 else if(st==='sinpermiso')body=K.empty('🔒','No tienes acceso a esta sección',kind==='admin'?'Tu rol (Editor) no incluye este módulo. Solicita acceso a un Administrador.':'Tu cuenta no tiene permisos para ver esto. Contacta a tu Concierge o a MOVE IN.',`<a class="btn btn-primary" href="${K.NAV[kind].groups[0][1][0][0]}.html">Volver al inicio</a> <button class="btn btn-outline" data-toast="Solicitud de acceso enviada al administrador">Solicitar acceso</button>`);
 else body=o.body();
 const off=st==='offline'?`<div class="mx-offline-b" role="status">⌁ Sin conexión · mostrando datos guardados. Los cambios se enviarán al reconectar.</div>`:'';
 const head=o.noHead?'':`<div class="mx-head"><div><p class="eyebrow">${K.NAV[kind].label}${o.crumbs?' · '+o.crumbs:''}</p><h1>${title}</h1><p class="muted mx-sub">${o.sub||sc.nombre}</p></div><div class="mx-actions">${st==='normal'||st==='offline'?(o.actions||''):''}</div></div>`;
 $('#app').innerHTML=`${topbar(kind)}<div class="mx-shell mx-${kind}">${sidebar(kind,active)}<div class="mx-veil" data-burger></div><main class="mx-main ${st==='offline'?'mx-offline':''}" id="main">${off}${head}${typeof scopeNotes==='function'?scopeNotes(sc):''}${body}</main></div>`;
 K.mountTables();K.mountTabs();if((st==='normal'||st==='offline')&&o.after)o.after();
};
/* ------------------ Modales y drawers ------------------ */
K.defs={};
/** Registra un modal: cfg {title, body, side?, actions:[{l,cls,toast,go,keep}]} (o función que devuelve cfg). */
K.reg=(k,cfg)=>{K.defs[k]=cfg};
K.close=()=>{$$('.mx-modal').forEach(m=>m.remove());document.body.classList.remove('mx-lock');if(K._last&&K._last.focus)K._last.focus()};
K.modal=cfg=>{if(typeof cfg==='string')cfg=K.defs[cfg];if(typeof cfg==='function')cfg=cfg();if(!cfg)return;K._last=document.activeElement;K.close();K._last=K._last;
 const m=document.createElement('div');m.className='mx-modal'+(cfg.side?' side':'');m.innerHTML=`<div class="mx-modal-bg" data-close></div><div class="mx-dialog" role="dialog" aria-modal="true" aria-label="${cfg.title}"><div class="mx-dialog-h"><h2>${cfg.title}</h2><button class="btn btn-ghost btn-sm" data-close aria-label="Cerrar">✕</button></div><div class="mx-dialog-b">${cfg.body}</div><div class="mx-dialog-f">${(cfg.actions||[{l:'Cerrar',cls:'btn-outline'}]).map((a,i)=>`<button class="btn ${a.cls||'btn-outline'}" data-act="${i}">${a.l}</button>`).join('')}</div></div>`;
 document.body.append(m);document.body.classList.add('mx-lock');
 m.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;const x=(cfg.actions||[{}])[+a.dataset.act]||{};if(x.validate&&!K.validate(m))return;if(x.toast&&window.toast)toast(x.toast);if(x.go){location.href=x.go.includes('.')?x.go:go(x.go);return}if(!x.keep)K.close()});
 const f=$('button,input,select,textarea',m.querySelector('.mx-dialog-b'))||$('[data-act]',m);if(f)f.focus();};
/** Valida campos [data-req] / [data-min] dentro de root; muestra mensajes accesibles. */
K.validate=root=>{let ok=true;$$('.mx-field',root).forEach(f=>{const i=$('[data-req],[data-min]',f),e=$('.mx-err',f);if(!i)return;let m='';const v=(i.value||'').trim();if(i.hasAttribute('data-req')&&!v)m='Este campo es obligatorio.';else if(i.dataset.min&&v.length<+i.dataset.min)m=`Escribe al menos ${i.dataset.min} caracteres.`;f.classList.toggle('invalid',!!m);i.setAttribute('aria-invalid',m?'true':'false');if(e)e.textContent=m;if(m)ok=false});if(!ok){const f=$('.invalid input,.invalid select,.invalid textarea',root);if(f)f.focus()}return ok};
/* ------------------ Tabs ------------------ */
/** Tabs con paneles. tabs:[{k,l,html,badge?}] */
K.tabs=(id,tabs,active)=>{const a=active||tabs[0].k;return `<div class="mx-tabs" data-tabs="${id}"><div class="mx-tabbar" role="tablist">${tabs.map(t=>`<button role="tab" class="${t.k===a?'active':''}" data-tab="${t.k}" aria-selected="${t.k===a}">${t.l}${t.badge?` <span class="mx-tb ${t.badge==='!'?'err':''}">${t.badge}</span>`:''}</button>`).join('')}</div>${tabs.map(t=>`<div class="mx-panel" role="tabpanel" data-panel="${t.k}" ${t.k===a?'':'hidden'}>${t.html}</div>`).join('')}</div>`};
K.mountTabs=()=>{};
K.reg('delx',{title:'¿Eliminar elemento?',body:'<p>Si está en uso, se quitará de donde se utilice. La acción queda registrada en Auditoría.</p>',actions:[{l:'Cancelar'},{l:'Eliminar',cls:'btn-primary',toast:'Elemento eliminado'}]});
/* ------------------ DataTable ------------------ */
K.T={};
/** DataTable: cfg {id,cols:[{k,l,r?(row)=>html,s?}],rows,size,search:[keys],filters:[{k,l,opts}],bulk:[{l,toast}],actions:(row)=>html,rowGo:(row)=>id,empty}. Filtros, orden, paginación y selección múltiple funcionan en cliente. */
K.table=cfg=>{cfg.size=cfg.size||8;cfg.page=1;cfg.q='';cfg.f={};cfg.sel=new Set();K.T[cfg.id]=cfg;return `<div class="mx-table" data-table="${cfg.id}"></div>`};
K.mountTables=()=>$$('[data-table]').forEach(w=>drawT(w));
const drawT=w=>{const c=K.T[w.dataset.table];if(!c)return;let rows=c.rows.filter(r=>(!c.q||(c.search||c.cols.map(x=>x.k)).some(k=>String(r[k]??'').toLowerCase().includes(c.q.toLowerCase())))&&Object.entries(c.f).every(([k,v])=>!v||String(r[k])===v));
 if(c.sort){rows=[...rows].sort((a,b)=>String(a[c.sort.k]).localeCompare(String(b[c.sort.k]),'es',{numeric:true})*c.sort.d)}
 const pages=Math.max(1,Math.ceil(rows.length/c.size));c.page=Math.min(c.page,pages);const vis=rows.slice((c.page-1)*c.size,c.page*c.size);
 const allSel=vis.length&&vis.every(r=>c.sel.has(r._id));
 w.innerHTML=`<div class="mx-tools"><input class="input" type="search" placeholder="${c.ph||'Buscar…'}" value="${c.q}" data-tq aria-label="Buscar en la tabla">${(c.filters||[]).map(f=>`<select data-tf="${f.k}" aria-label="${f.l}"><option value="">${f.l}: todos</option>${f.opts.map(o=>`<option ${c.f[f.k]===o?'selected':''}>${o}</option>`).join('')}</select>`).join('')}${c.tools||''}</div>${c.sel.size&&c.bulk?`<div class="mx-bulk" role="status"><b>${c.sel.size} seleccionados</b>${c.bulk.map((b,i)=>`<button class="btn btn-sm btn-outline" data-tb="${i}">${b.l}</button>`).join('')}<button class="btn btn-sm btn-ghost" data-tclear>Limpiar</button></div>`:''}
 <div class="mx-twrap card"><table class="table mx-t"><thead><tr>${c.bulk?`<th class="chk"><input type="checkbox" data-tall aria-label="Seleccionar página" ${allSel?'checked':''}></th>`:''}${c.cols.map(x=>`<th ${x.s!==false?`data-ts="${x.k}" tabindex="0" aria-sort="${c.sort&&c.sort.k===x.k?(c.sort.d>0?'ascending':'descending'):'none'}"`:''}>${x.l}${c.sort&&c.sort.k===x.k?(c.sort.d>0?' ▲':' ▼'):''}</th>`).join('')}${c.actions?'<th>Acciones</th>':''}</tr></thead><tbody>${vis.length?vis.map(r=>`<tr class="${c.sel.has(r._id)?'sel':''}">${c.bulk?`<td class="chk"><input type="checkbox" data-tr="${r._id}" ${c.sel.has(r._id)?'checked':''} aria-label="Seleccionar fila"></td>`:''}${c.cols.map((x,i)=>`<td data-label="${x.l}">${x.r?x.r(r):r[x.k]}</td>`).join('')}${c.actions?`<td data-label="Acciones" class="mx-rowact">${c.actions(r)}</td>`:''}</tr>`).join(''):`<tr><td colspan="${c.cols.length+2}" class="mx-nores">Sin resultados con estos filtros. <button class="btn btn-sm btn-outline" data-tclearf>Limpiar filtros</button></td></tr>`}</tbody></table></div>
 <div class="mx-pager"><span class="muted">${rows.length?`${(c.page-1)*c.size+1}–${Math.min(rows.length,c.page*c.size)} de ${rows.length}`:'0 resultados'}</span><div><button class="btn btn-sm btn-outline" data-tp="-1" ${c.page<=1?'disabled':''}>‹ Anterior</button><span class="mx-pg">Página ${c.page} de ${pages}</span><button class="btn btn-sm btn-outline" data-tp="1" ${c.page>=pages?'disabled':''}>Siguiente ›</button></div></div>`;
 c._rows=rows;
 const q=$('[data-tq]',w);if(c._focusQ){q.focus();q.setSelectionRange(q.value.length,q.value.length);c._focusQ=false}};
document.addEventListener('input',e=>{const w=e.target.closest('[data-table]');if(w&&e.target.matches('[data-tq]')){const c=K.T[w.dataset.table];c.q=e.target.value;c.page=1;c._focusQ=true;drawT(w)}});
document.addEventListener('change',e=>{const w=e.target.closest('[data-table]');if(!w)return;const c=K.T[w.dataset.table];
 if(e.target.matches('[data-tf]')){c.f[e.target.dataset.tf]=e.target.value;c.page=1;drawT(w)}
 else if(e.target.matches('[data-tr]')){const id=e.target.dataset.tr;e.target.checked?c.sel.add(id):c.sel.delete(id);drawT(w)}
 else if(e.target.matches('[data-tall]')){const vis=c._rows.slice((c.page-1)*c.size,c.page*c.size);vis.forEach(r=>e.target.checked?c.sel.add(r._id):c.sel.delete(r._id));drawT(w)}});
/* ------------------ Delegación global de clics ------------------ */
document.addEventListener('click',e=>{const t=e.target;let n;
 if((n=t.closest('[data-burger]'))){document.body.classList.toggle('mx-menu');return}
 if((n=t.closest('[data-close]'))){if(n.dataset.toast&&window.toast)toast(n.dataset.toast);K.close();return}
 const w=t.closest('[data-table]');
 if(w&&!t.closest('a')){const c=K.T[w.dataset.table];
  if((n=t.closest('[data-tp]'))){c.page+=+n.dataset.tp;drawT(w);return}
  if((n=t.closest('[data-ts]'))){c.sort=c.sort&&c.sort.k===n.dataset.ts?{k:n.dataset.ts,d:-c.sort.d}:{k:n.dataset.ts,d:1};drawT(w);return}
  if(t.closest('[data-tclear]')){c.sel.clear();drawT(w);return}
  if(t.closest('[data-tclearf]')){c.f={};c.q='';drawT(w);return}
  if((n=t.closest('[data-tb]'))){const b=c.bulk[+n.dataset.tb];if(window.toast)toast(`${b.l}: ${c.sel.size} elementos`);if(b.clear!==false)c.sel.clear();drawT(w);return}}
 if((n=t.closest('[data-tab]'))){const box=n.closest('[data-tabs]');$$(':scope>.mx-tabbar [data-tab]',box).forEach(b=>{const on=b===n;b.classList.toggle('active',on);b.setAttribute('aria-selected',on)});$$(':scope>[data-panel]',box).forEach(p=>p.hidden=p.dataset.panel!==n.dataset.tab);return}
 if((n=t.closest('[data-modal]'))){K.modal(n.dataset.modal);return}
 if((n=t.closest('[data-toast]'))){if(n.dataset.write!==undefined&&n.closest('.mx-offline')){toast('Sin conexión · acción en cola');return}if(window.toast)toast(n.dataset.toast);if(n.dataset.done){n.textContent=n.dataset.done;n.disabled=true}if(!n.dataset.go)return}
 if((n=t.closest('[data-go]'))){if(n.closest('.mx-offline')&&n.hasAttribute('data-write')){toast('Sin conexión · acción en cola');return}const g=n.dataset.go;location.href=g.includes('.')||g.includes('?')?g:go(g)+(n.dataset.q||'')}
 if((n=t.closest('[data-row-go]'))&&!t.closest('button,a,input,select,label')){location.href=go(n.dataset.rowGo)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){K.close();document.body.classList.remove('mx-menu')}if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){const g=$('[data-gsearch]');if(g){e.preventDefault();g.focus()}}});
/** Genera filas ficticias deterministas: n filas con fn(i). */
K.rows=(n,fn)=>Array.from({length:n},(_,i)=>({_id:'r'+i,...fn(i)}));
K.pick=(a,i)=>a[i%a.length];
K.dia=i=>['lun','mar','mié','jue','vie','sáb','dom'][i%7];
K.fecha=(d)=>{const base=new Date(2026,11,2);base.setDate(base.getDate()+d);return base.toLocaleDateString('es-MX',{day:'numeric',month:'short'}).replace('.','')};
K.prop=i=>P()[i%Math.max(1,P().length)]||{titulo:'Propiedad de ejemplo',zona:'Polanco',imagen:'assets/img/property-01.svg',id:'MI-1000',precio:3500000,moneda:'MXN',tipo:'venta',pais:'MX',tipoInmueble:'Departamento',recamaras:2,banos:2,m2:80};
K.thumb=p=>`<img class="mx-th" src="../${p.imagen}" alt="">`;
})(window.MXK);

/* ================= GRUPO 3 · pantallas ================= */
(function(K){
const {badge,st,btn,kpis,card,empty,field,input,select,table,rows,prop,fecha,dia,tabs,$}=K;
const SH=(o)=>K.shell('client',o);
/** Tarjeta de propiedad compacta para listados del cliente. */
const pcard=(p,o={})=>`<article class="card mx-pc" data-row-go="MX-SCR-107"><a href="MX-SCR-107.html?id=${p.id}" class="mx-pc-img"><img src="../${p.imagen}" alt="Ilustración referencial de ${p.tipoInmueble.toLowerCase()} en ${p.zona}">${o.badge?`<span class="badge select-badge">${o.badge}</span>`:''}</a><button class="heart saved" aria-label="Quitar de guardadas" data-toast="Quitada de guardadas">♥</button><div class="mx-pc-i"><h3>${p.titulo}</h3><p class="muted">⌖ ${p.zona} · ${p.recamaras} rec · ${p.banos} baños · ${p.m2} m²</p><b>${K.money(p)}${p.tipo==='renta'?' <small>/ mes</small>':''}</b>${o.extra||''}</div></article>`;
const tl=(items)=>`<ol class="mx-tl">${items.map(i=>`<li class="${i.on?'on':''}"><b>${i.t}</b><small>${i.d||''}</small></li>`).join('')}</ol>`;

MXP['MX-SCR-301']=()=>{
 const vis=[2,5,9].map(i=>prop(24+i));
 SH({skeleton:'dash',title:'Hola, Cliente',sub:'Dashboard del cliente · tu actividad reciente',actions:btn('Buscar propiedades',{cls:'btn-primary',go:'MX-SCR-103'}),
 empty:{i:'⌂',t:'Empieza tu búsqueda',d:'Guarda propiedades, agenda visitas y habla con tu Concierge desde aquí.',cta:btn('Explorar propiedades',{cls:'btn-primary',go:'MX-SCR-102'})},
 body:()=>`${kpis([{v:12,l:'Propiedades guardadas',go:'MX-SCR-302',d:'+3 esta semana'},{v:2,l:'Visitas próximas',go:'MX-SCR-306'},{v:3,l:'Alertas activas',go:'MX-SCR-305'},{v:2,l:'Mensajes sin leer',go:'MX-SCR-308',warn:1}])}
 <div class="mx-2col"><div>${card('Tu Journey',`<p class="muted">Etapa 3 de 7 · Visitas</p><div class="mx-prog"><i style="width:43%"></i></div>${tl([{t:'Descubrir',d:'Completada',on:1},{t:'Guardar y comparar',d:'Completada',on:1},{t:'Visitar',d:'En curso · 2 visitas agendadas',on:1},{t:'Ofertar',d:'Pendiente'}])}`,btn('Ver mi Journey',{go:'MX-SCR-307',sm:1}))}
 ${card('Recomendadas para ti',`<div class="mx-grid3">${[1,4,7].map(i=>pcard(prop(30+i),{badge:'Nueva'})).join('')}</div>`,`<a href="MX-SCR-302.html">Ver guardadas →</a>`)}</div>
 <div>${card('Próximas visitas',vis.slice(0,2).map((p,i)=>`<div class="mx-li"><div class="mx-date"><b>${[3,5][i]}</b><small>dic</small></div><div><b>${p.titulo}</b><p class="muted">${['10:00','16:30'][i]} · ${p.zona} · Concierge asignado</p></div>${btn('Detalle',{go:'MX-SCR-306',sm:1})}</div>`).join(''),`<a href="MX-SCR-306.html">Todas →</a>`)}
 ${card('Mensajes recientes',`<div class="mx-li"><span class="mx-av">C</span><div><b>Concierge</b><p class="muted">Te comparto el plano de la unidad 402…</p></div><small class="muted">hace 12 min</small></div><div class="mx-li"><span class="mx-av">C</span><div><b>Concierge</b><p class="muted">Confirmada tu visita del jueves.</p></div><small class="muted">ayer</small></div>`,`<a href="MX-SCR-308.html">Abrir →</a>`)}
 ${card('Alertas',`<p>Departamentos en Polanco < $6M · <b>3 nuevas</b></p>${btn('Ver resultados',{go:'MX-SCR-103',sm:1})}`)}</div></div>`})};

MXP['MX-SCR-302']=()=>{
 const f=new URLSearchParams(location.search).get('tipo')||'todo';let items=Array.from({length:12},(_,i)=>prop(24+i)).filter(p=>f==='todo'||p.tipo===f);
 SH({skeleton:'cards',title:'Guardadas',sub:'Propiedades guardadas (cuadrícula) · Todas / Comprar / Rentar',actions:btn('＋ Nueva colección',{modal:'newcol',cls:'btn-primary'}),
 empty:{i:'♡',t:'Aún no guardas propiedades',d:'Toca el corazón en cualquier ficha para guardarla aquí.',cta:btn('Explorar',{cls:'btn-primary',go:'MX-SCR-102'})},
 body:()=>`<div class="mx-tabbar link">${[['todo','Todas ('+12+')'],['venta','Comprar'],['renta','Rentar']].map(t=>`<a class="${f===t[0]?'active':''}" href="?tipo=${t[0]}${location.search.includes('estado')?'&'+location.search.slice(1).split('&').filter(x=>x.startsWith('estado')).join('&'):''}">${t[1]}</a>`).join('')}<label class="mx-sort">Ordenar<select aria-label="Ordenar"><option>Más recientes</option><option>Precio menor</option><option>Precio mayor</option></select></label></div>
 ${items.length?`<div class="mx-grid3">${items.slice(0,9).map((p,i)=>pcard(p,{badge:p.select?'MOVE IN SELECT':'',extra:`<div class="mx-pc-a">${btn('Comparar',{sm:1,toast:'Añadida al comparador'})}${btn('Agregar a colección',{sm:1,modal:'newcol'})}</div>`})).join('')}</div><p class="muted" style="text-align:center">Mostrando ${Math.min(9,items.length)} de ${items.length}</p>`:empty('♡','Sin propiedades en esta pestaña','Guarda propiedades de este tipo para verlas aquí.')}`});
 K.reg('newcol',{title:'Nueva colección',body:K.field('Nombre',input('n','',{req:1,ph:'Ej. Opciones en Polanco'}),{req:1})+K.field('Visibilidad',select('v',['Privada','Compartida por enlace'])),actions:[{l:'Cancelar'},{l:'Crear colección',cls:'btn-primary',validate:1,toast:'Colección creada'}]})};

MXP['MX-SCR-303']=()=>{
 const cols=[['Opciones en Polanco',8,24],['Para rentar 2025',5,30],['Casas con jardín',6,36],['Inversión DO',4,12]];
 SH({skeleton:'cards',title:'Colecciones',sub:'Mis colecciones (lista)',actions:btn('＋ Nueva colección',{cls:'btn-primary',modal:'newcol'}),
 empty:{i:'▤',t:'Crea tu primera colección',d:'Agrupa propiedades para compararlas o compartirlas con tu familia o socios.',cta:btn('Nueva colección',{cls:'btn-primary',modal:'newcol'})},
 body:()=>`<div class="mx-grid2">${cols.map(c=>`<article class="card mx-col" data-row-go="MX-SCR-304"><div class="mx-collage">${[0,1,2].map(k=>`<img src="../${prop(c[2]+k).imagen}" alt="">`).join('')}</div><div class="mx-pc-i"><h3>${c[0]}</h3><p class="muted">${c[1]} propiedades · actualizada hace ${c[1]} días</p><div class="mx-pc-a">${btn('Abrir',{sm:1,go:'MX-SCR-304',cls:'btn-primary'})}${btn('Compartir',{sm:1,modal:'share'})}${btn('Eliminar',{sm:1,modal:'delcol'})}</div></div></article>`).join('')}</div>`});
 K.reg('share',{title:'Compartir colección',body:`<p>Cualquier persona con el enlace puede ver esta colección (solo lectura).</p><div class="mx-copy"><input class="input" readonly value="https://movein.ejemplo/c/opciones-polanco"><button class="btn btn-outline" data-toast="Enlace copiado">Copiar</button></div>`,actions:[{l:'Listo',cls:'btn-primary'}]});
 K.reg('delcol',{title:'¿Eliminar colección?',body:'<p>Las propiedades seguirán en tus guardadas. Esta acción no se puede deshacer.</p>',actions:[{l:'Cancelar'},{l:'Eliminar',cls:'btn-primary',toast:'Colección eliminada'}]})};

MXP['MX-SCR-304']=()=>{
 SH({skeleton:'cards',title:'Opciones en Polanco',sub:'Detalle de colección · compartir',crumbs:'<a href="MX-SCR-303.html">Colecciones</a>',actions:btn('Compartir',{modal:'share',cls:'btn-primary'})+btn('Editar',{toast:'Edición de colección'}),
 empty:{i:'▤',t:'Esta colección está vacía',d:'Agrega propiedades desde tus guardadas.',cta:btn('Ir a guardadas',{cls:'btn-primary',go:'MX-SCR-302'})},
 body:()=>`<div class="mx-share card"><span>🔗 Compartida · 3 personas la han visto</span><button class="btn btn-sm btn-outline" data-toast="Enlace copiado">Copiar enlace</button></div><div class="mx-grid3">${Array.from({length:6},(_,i)=>pcard(prop(24+i),{extra:`<div class="mx-pc-a">${btn('Quitar',{sm:1,toast:'Quitada de la colección'})}${btn('Nota',{sm:1,toast:'Nota guardada'})}</div>`})).join('')}</div>`});
 K.reg('share',{title:'Compartir colección',body:`<p>Cualquier persona con el enlace puede ver esta colección (solo lectura).</p><div class="mx-copy"><input class="input" readonly value="https://movein.ejemplo/c/opciones-polanco"><button class="btn btn-outline" data-toast="Enlace copiado">Copiar</button></div><label class="mx-chk"><input type="checkbox" checked> Permitir comentarios</label>`,actions:[{l:'Listo',cls:'btn-primary'}]})};

MXP['MX-SCR-305']=()=>{
 const s=[['Departamentos en Polanco < $6M','Diario','3 nuevas',1],['Casas en renta · Condesa 2+ rec','Semanal','Sin novedades',1],['Terrenos Cap Cana','Inmediata','1 nueva',0]];
 SH({skeleton:'table',title:'Búsquedas y alertas',sub:'Búsquedas guardadas y alertas',actions:btn('＋ Guardar búsqueda actual',{cls:'btn-primary',go:'MX-SCR-103'}),
 empty:{i:'🔔',t:'Sin búsquedas guardadas',d:'Guarda una búsqueda desde los resultados y recibe avisos cuando haya nuevas propiedades.',cta:btn('Buscar',{cls:'btn-primary',go:'MX-SCR-103'})},
 body:()=>`<div class="mx-list">${s.map((x,i)=>`<div class="card mx-row"><div><h3>${x[0]}</h3><p class="muted">Alerta ${x[1].toLowerCase()} · por correo y notificación · ${x[2]}</p></div><label class="mx-sw"><input type="checkbox" ${x[3]?'checked':''} data-toast="Alerta actualizada" aria-label="Alerta activa"><i></i></label>${btn('Ver resultados',{sm:1,go:'MX-SCR-103'})}${btn('Frecuencia',{sm:1,modal:'freq'})}${btn('Eliminar',{sm:1,toast:'Búsqueda eliminada'})}</div>`).join('')}</div>`});
 K.reg('freq',{title:'Frecuencia de alerta',body:K.field('Enviar',select('f',['Inmediata','Diaria','Semanal']))+`<label class="mx-chk"><input type="checkbox" checked> Correo</label><label class="mx-chk"><input type="checkbox" checked> Notificación en la app</label>`,actions:[{l:'Cancelar'},{l:'Guardar',cls:'btn-primary',toast:'Frecuencia actualizada'}]})};

MXP['MX-SCR-306']=()=>{
 const up=[[3,'10:00',24,'Confirmada'],[5,'16:30',27,'Pendiente'],[9,'12:00',31,'Confirmada']],past=[[-3,'11:00',20,'Completada'],[-9,'17:00',22,'Completada'],[-15,'10:30',26,'Cancelada']];
 const row=(v,pastF)=>{const p=prop(v[2]);return `<div class="card mx-row"><div class="mx-date"><b>${fecha(v[0]).split(' ')[0]}</b><small>${fecha(v[0]).split(' ')[1]||''}</small></div><div class="mx-grow"><h3>${p.titulo}</h3><p class="muted">${v[1]} · ${p.zona} · Visita guiada por Concierge</p></div>${st(v[3])}${pastF?btn('Reseñar',{sm:1,toast:'Gracias por tu opinión'})+btn('Ver propiedad',{sm:1,go:'MX-SCR-107'}):btn('Reprogramar',{sm:1,modal:'resch'})+btn('Cancelar',{sm:1,modal:'cancel'})}</div>`};
 SH({skeleton:'table',title:'Visitas',sub:'Visitas y citas · próximas, pasadas, reprogramar/cancelar',actions:btn('Agendar nueva visita',{cls:'btn-primary',go:'MX-SCR-113'}),
 empty:{i:'📅',t:'No tienes visitas',d:'Agenda una visita desde la ficha de cualquier propiedad.',cta:btn('Explorar',{cls:'btn-primary',go:'MX-SCR-103'})},
 body:()=>K.tabs('vis',[{k:'up',l:'Próximas',badge:'3',html:`<div class="mx-list">${up.map(v=>row(v)).join('')}</div>`},{k:'past',l:'Pasadas',html:`<div class="mx-list">${past.map(v=>row(v,1)).join('')}</div>`}])});
 K.reg('resch',{title:'Reprogramar visita',body:K.field('Nueva fecha',`<input class="input" type="date" data-req value="2026-12-10">`,{req:1})+K.field('Horario',select('h',['10:00','12:00','16:30','18:00'])),actions:[{l:'Cancelar'},{l:'Reprogramar',cls:'btn-primary',validate:1,toast:'Solicitud de nueva fecha enviada'}]});
 K.reg('cancel',{title:'Cancelar visita',body:'<p>Avisaremos a tu Concierge. Puedes agendar otra cuando quieras.</p>'+K.field('Motivo (opcional)','<textarea rows="2"></textarea>'),actions:[{l:'Mantener visita'},{l:'Cancelar visita',cls:'btn-primary',toast:'Visita cancelada'}]})};

MXP['MX-SCR-307']=()=>{
 const E=[['Descubrir','Explora zonas y precios',1],['Guardar y comparar','Reúne tus favoritas',1],['Visitar','Recorre con tu Concierge',1,'cur'],['Ofertar','Presenta tu oferta',0],['Negociar','Condiciones y reservas',0],['Cerrar (Closing)','Firma y entrega',0],['MOVE IN Care','Soporte post-mudanza',0]];
 SH({skeleton:'detail',title:'Mi Journey',sub:'Mi Journey · 7 etapas hasta Closing y MOVE IN Care',actions:btn('Hablar con Concierge',{cls:'btn-primary',go:'MX-SCR-308'}),
 body:()=>`<div class="mx-steps7" role="list">${E.map((e,i)=>`<div role="listitem" class="${e[2]?'done':''} ${e[3]||''}"><span>${e[2]&&!e[3]?'✓':i+1}</span><b>${e[0]}</b></div>`).join('')}</div><div class="mx-2col"><div>${card('Etapa actual · Visitar',`<p>Tienes <b>2 visitas</b> próximas y 1 pendiente de confirmar. Tu Concierge preparó una lista de preguntas para cada recorrido.</p><div class="mx-prog"><i style="width:60%"></i></div><p class="muted">3 de 5 tareas completadas</p>${['Agendar 3 visitas ✓','Revisar documentos públicos ✓','Subir identificación ✓','Confirmar visita del viernes','Elegir favorita para ofertar'].map((t,i)=>`<label class="mx-chk"><input type="checkbox" ${i<3?'checked':''} data-toast="Tarea actualizada"> ${t}</label>`).join('')}`)}
 ${card('Siguiente paso recomendado',`<p>Compara tus 3 favoritas lado a lado antes de ofertar.</p>${btn('Comparar propiedades',{cls:'btn-primary',go:'MX-SCR-115'})}`)}</div><div>${card('Tu Concierge',`<div class="mx-li"><span class="mx-av lg">C</span><div><b>Concierge asignado</b><p class="muted">Disponible lun–sáb 9:00–19:00</p></div></div>${btn('Enviar mensaje',{go:'MX-SCR-308',cls:'btn-primary',sm:1})} ${btn('Agendar llamada',{toast:'Llamada solicitada',sm:1})}`)}
 ${card('MOVE IN Care',`<p class="muted">Al cerrar, activamos soporte de mudanza, servicios y postventa.</p>`)}</div></div>`})};

const MSGS=[['Concierge','Te comparto el plano de la unidad 402. ¿Agendamos visita?','12 min',2],['Equipo de Cuenta','Recibimos tu documentación.','ayer',0],['Concierge DO','Nuevas opciones en Cap Cana','lun',1]];
const thread=()=>`<div class="mx-bubble in">Hola, vi que guardaste esta propiedad. ¿Te interesa una visita esta semana?</div><div class="mx-bubble out">Sí, el jueves por la mañana podría.</div><article class="card mx-chatprop"><img src="../${prop(26).imagen}" alt=""><div><b>${prop(26).titulo}</b><p class="muted">${prop(26).zona} · ${K.money(prop(26))}</p><a class="btn btn-sm btn-outline" href="MX-SCR-107.html">Ver ficha</a></div></article><div class="mx-bubble in">Perfecto, te reservo jueves 10:00. Te comparto el plano de la unidad 402.</div><div class="mx-bubble in file">📎 plano-402.pdf · 1.2 MB</div>`;
const composer=()=>`<form class="mx-composer" onsubmit="event.preventDefault();var i=this.querySelector('input');if(i.value.trim()){var d=document.createElement('div');d.className='mx-bubble out';d.textContent=i.value;this.previousElementSibling.append(d);i.value=''}"><button type="button" class="btn btn-ghost" data-toast="Adjuntar archivo" aria-label="Adjuntar">📎</button><input class="input" placeholder="Escribe un mensaje…" aria-label="Mensaje"><button class="btn btn-primary" write>Enviar</button></form>`;
K.chat={MSGS,thread,composer};
MXP['MX-SCR-308']=()=>{
 SH({skeleton:'detail',title:'Mensajes',sub:'Mensajes con Concierge · 3 columnas con tarjeta de propiedad',noHead:false,actions:btn('Llamar',{toast:'Iniciando llamada (ejemplo)'})+btn('Videollamada',{toast:'Videollamada (ejemplo)'}),
 empty:{i:'💬',t:'Sin conversaciones',d:'Escribe a tu Concierge desde cualquier ficha.',cta:btn('Explorar',{cls:'btn-primary',go:'MX-SCR-103'})},
 body:()=>`<div class="mx-chat3"><aside class="card mx-convs"><input class="input" placeholder="Buscar conversación" aria-label="Buscar">${MSGS.map((m,i)=>`<button class="mx-conv ${i?'':'active'}" data-toast="Conversación abierta"><span class="mx-av">${m[0][0]}</span><span><b>${m[0]}</b><small>${m[1]}</small></span><em>${m[2]}${m[3]?`<i class="mx-dot">${m[3]}</i>`:''}</em></button>`).join('')}</aside><section class="card mx-thread"><div class="mx-thread-h"><span class="mx-av">C</span><div><b>Concierge</b><small class="ok">● En línea</small></div></div><div class="mx-msgs">${thread()}</div>${composer()}</section><aside class="card mx-ctx"><img src="../${prop(26).imagen}" alt="Propiedad en conversación"><h3>${prop(26).titulo}</h3><p class="muted">${prop(26).zona}</p><b>${K.money(prop(26))}</b><div class="mx-ctx-a">${btn('Agendar visita',{cls:'btn-primary',go:'MX-SCR-113'})}${btn('Ver ficha',{go:'MX-SCR-107'})}${btn('Documentos',{go:'MX-SCR-310'})}</div></aside></div>`})};
MXP['MX-SCR-309']=()=>{
 SH({skeleton:'detail',title:'Conversación',sub:'Conversación móvil · Concierge',crumbs:'<a href="MX-SCR-308.html">Mensajes</a>',noHead:true,active:'MX-SCR-308',
 empty:{i:'💬',t:'Escribe tu primer mensaje',d:'Tu Concierge responde en menos de 2 horas.'},
 body:()=>`<section class="card mx-thread mx-thread-solo"><div class="mx-thread-h"><a href="MX-SCR-308.html" class="btn btn-ghost btn-sm" aria-label="Volver">‹</a><span class="mx-av">C</span><div><b>Concierge</b><small class="ok">● En línea</small></div><button class="btn btn-ghost btn-sm" data-toast="Llamada (ejemplo)" aria-label="Llamar">📞</button></div><div class="mx-msgs">${thread()}</div>${composer()}</section>`})};

MXP['MX-SCR-310']=()=>{
 const R=rows(8,i=>({n:['Identificación oficial','Comprobante de domicilio','Carta de intención','Contrato de reserva','Comprobante de ingresos','Plano unidad 402','Reglamento de condominio','Aviso de privacidad'][i],c:['Mis documentos','Mis documentos','Operación','Operación','Mis documentos','Compartido por Concierge','Compartido por Concierge','Legal'][i],e:['Verificado','Verificado','Pendiente','En revisión','Verificado','Nuevo','Nuevo','Vigente'][i],f:fecha(-i*3)}));
 SH({skeleton:'table',title:'Documentos',sub:'Documentos del cliente',actions:btn('⬆ Subir documento',{cls:'btn-primary',modal:'up'}),
 empty:{i:'📄',t:'Sin documentos',d:'Sube tu identificación para acelerar tu proceso.',cta:btn('Subir documento',{cls:'btn-primary',modal:'up'})},
 body:()=>`<p class="muted">🔒 Tus documentos se almacenan cifrados y solo los ve tu Concierge asignado.</p>`+table({id:'docs',rows:R,size:6,search:['n'],filters:[{k:'c',l:'Categoría',opts:['Mis documentos','Operación','Compartido por Concierge','Legal']}],cols:[{k:'n',l:'Documento',r:r=>`📄 <b>${r.n}</b>`},{k:'c',l:'Categoría'},{k:'e',l:'Estado',r:r=>st(r.e)},{k:'f',l:'Fecha'}],actions:r=>btn('Ver',{sm:1,toast:'Abriendo '+r.n})+btn('Descargar',{sm:1,toast:'Descarga iniciada'})})});
 K.reg('up',{title:'Subir documento',body:K.field('Tipo',select('t',['Identificación oficial','Comprobante de domicilio','Otro']))+K.field('Archivo','<input type="file" data-req>',{req:1,hint:'PDF, JPG o PNG · máx. 10 MB'}),actions:[{l:'Cancelar'},{l:'Subir',cls:'btn-primary',validate:1,toast:'Documento subido · en revisión'}]})};

MXP['MX-SCR-311']=()=>{
 const N=[['💬','Concierge te envió un mensaje','hace 12 min','MX-SCR-308',1],['📅','Visita confirmada: jueves 10:00','hace 2 h','MX-SCR-306',1],['🔔','3 propiedades nuevas en tu alerta de Polanco','hace 5 h','MX-SCR-305',1],['↓','Una propiedad guardada bajó de precio −8%','ayer','MX-SCR-302',0],['📄','Tu identificación fue verificada','hace 3 días','MX-SCR-310',0],['★','Califica tu visita a Condesa','hace 6 días','MX-SCR-306',0]];
 SH({skeleton:'table',title:'Notificaciones',sub:'Notificaciones',actions:btn('Marcar todas como leídas',{toast:'Todas marcadas como leídas'})+btn('Preferencias',{go:'MX-SCR-313'}),
 empty:{i:'🔔',t:'Estás al día',d:'No tienes notificaciones nuevas.'},
 body:()=>`<div class="mx-list">${N.map(n=>`<a class="card mx-row mx-notif ${n[4]?'unread':''}" href="${n[3]}.html"><span class="mx-ni">${n[0]}</span><div class="mx-grow"><b>${n[1]}</b><p class="muted">${n[2]}</p></div>${n[4]?'<i class="mx-dot sm"></i>':''}</a>`).join('')}</div>`})};

MXP['MX-SCR-312']=()=>{
 SH({skeleton:'detail',title:'Mi perfil',sub:'Mi perfil',actions:'',
 body:()=>`<form class="mx-2col" onsubmit="event.preventDefault();if(MXK.validate(this))toast('Perfil actualizado')"><div>${card('Datos personales',`<div class="mx-li"><span class="mx-av lg">C</span><div>${btn('Cambiar foto',{sm:1,toast:'Selecciona una imagen'})}<p class="muted">JPG o PNG · máx. 2 MB</p></div></div>${field('Nombre completo',input('n','Cliente de ejemplo',{req:1}),{req:1})}${field('Correo electrónico',input('e','contacto@ejemplo.com',{req:1,type:'email'}),{req:1})}${field('Teléfono / WhatsApp',input('t','+52 55 0000 0000'))}${field('Ciudad de residencia',input('c','Ciudad de México'))}`)}</div><div>${card('Preferencias de búsqueda',`${field('Presupuesto máximo',select('p',['$3M–$6M','$6M–$10M','Más de $10M']))}${field('Tipo de operación',select('o',['Comprar','Rentar','Ambas']))}${field('Zonas de interés',input('z','Polanco, Condesa, Cap Cana'))}`)}${card('Verificación',`<p>${badge('Identidad verificada','ok')} ${badge('Correo verificado','ok')} ${badge('Teléfono pendiente','warn')}</p>${btn('Verificar teléfono',{sm:1,toast:'Enviamos un código por SMS (ejemplo)'})}`)}<div class="mx-save"><button class="btn btn-primary">Guardar cambios</button> ${btn('Cancelar',{go:'MX-SCR-301'})}</div></div></form>`})};

MXP['MX-SCR-313']=()=>{
 const sw=(l,d,on)=>`<div class="mx-row"><div class="mx-grow"><b>${l}</b><p class="muted">${d}</p></div><label class="mx-sw"><input type="checkbox" ${on?'checked':''} data-toast="Preferencia guardada" aria-label="${l}"><i></i></label></div>`;
 SH({skeleton:'detail',title:'Configuración',sub:'Configuración · idioma, moneda, notificaciones, privacidad, eliminar cuenta',
 body:()=>`<div class="mx-2col"><div>${card('Idioma y moneda',field('Idioma',select('l',['Español','English','Idioma 3 (PEN)']))+field('Moneda de visualización',select('m',['MXN','USD','DOP']))+field('País',select('p',['México','República Dominicana']))+`<p class="muted">País y moneda son parte de MX-PEN-007.</p>`+btn('Guardar',{cls:'btn-primary',toast:'Configuración guardada'}))}
 ${card('Notificaciones',sw('Mensajes del Concierge','Aviso por notificación y correo',1)+sw('Alertas de búsqueda','Nuevas propiedades que coinciden',1)+sw('Bajas de precio','En propiedades guardadas',1)+sw('Novedades de MOVE IN','Boletín ocasional',0))}</div>
 <div>${card('Privacidad',sw('Compartir mi actividad con Concierge','Mejora las recomendaciones',1)+sw('Analítica (cookies)','Medición anónima',0)+`<p><a href="MX-SCR-125.html">Ejercer derechos ARCO →</a> · <a href="MX-SCR-123.html">Aviso de privacidad</a></p>`+btn('Descargar mis datos',{toast:'Preparando exportación…'}))}
 ${card('Zona de peligro',`<p class="muted">Eliminar tu cuenta borra tus guardadas, colecciones y mensajes. Esta acción es irreversible.</p>`+btn('Eliminar mi cuenta',{cls:'btn-outline mx-danger',modal:'delacc'}))}</div></div>`});
 K.reg('delacc',{title:'Eliminar cuenta',body:'<p>Escribe <b>ELIMINAR</b> para confirmar.</p>'+K.field('Confirmación',input('c','',{req:1}),{req:1}),actions:[{l:'Cancelar'},{l:'Eliminar definitivamente',cls:'btn-primary',validate:1,toast:'Solicitud de eliminación registrada'}]})};
})(window.MXK);
