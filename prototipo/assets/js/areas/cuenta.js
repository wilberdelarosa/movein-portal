;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('cuenta')<0)window.MXP={};})(); // compuerta ronda F: no borrar
/* Área «cuenta» · Ronda F · MX-SCR-201..206 (auth), 301..305, 307, 310..313 (cliente con cuenta).
   Referencias del cliente: 3/5 (Propiedades guardadas) y 4/5 (Mi Journey). Datos ficticios; estados vía ?estado=.
   Reutiliza el kit global (K.modal/K.reg/K.field) y la delegación de clics data-go / data-toast / data-modal de g3.js. */
window.MXP = window.MXP || {};
window.CU = window.CU || {};
(function (C) {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = () => window.MOVEIN_PROPERTIES || [];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  C.$ = $; C.$$ = $$; C.esc = esc;
  const q = () => new URLSearchParams(location.search);
  const say = m => { if (window.toast) window.toast(m); };
  C.say = say;

  /* ---------- Iconos (trazo 1.7, 24×24) ---------- */
  const IC = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v12h14V9"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.300-4.300"/>',
    calendar: '<rect x="3" y="4.500" width="18" height="16.500" rx="2"/><path d="M16 2.500v4M8 2.500v4M3 10h18"/>',
    route: '<circle cx="6" cy="19" r="2.500"/><circle cx="18" cy="5" r="2.500"/><path d="M8.500 19H15a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h6.500"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.600 7.100L3 21l1.900-5.600A8 8 0 1 1 21 12Z"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    docok: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5m-9 6 2 2 3.500-4"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.200 3.600-7 8-7s8 2.800 8 7"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.300 21a1.900 1.900 0 0 0 3.400 0"/>',
    down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 6 6 6-6 6"/>', left: '<path d="m15 6-6 6 6 6"/>',
    grid: '<rect x="4" y="4" width="6.500" height="6.500" rx="1.200"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.200"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.200"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.200"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    bed: '<path d="M3 19V7M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.500" r="1.800"/>',
    bath: '<path d="M4 12h16v2.500a4.500 4.500 0 0 1-4.500 4.500h-7A4.500 4.500 0 0 1 4 14.500Z"/><path d="M6 12V6.500a2 2 0 0 1 3.700-1M7 19l-1 2M17 19l1 2"/>',
    area: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m9 15 6-6M11 9h4v4"/>',
    check: '<path d="m5 12.500 4.500 4.500L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    share: '<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6M14 10v6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 21h16"/>', upload: '<path d="M12 15V3m-4 4 4-4 4 4M4 21h16"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6Z"/><path d="m9 12 2.200 2.200L15 10"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.500c.7.7 1 1.500 1 2.500h6c0-1 .3-1.800 1-2.500A6 6 0 0 0 12 3Z"/>',
    key: '<circle cx="7.500" cy="15.500" r="4"/><path d="m10.500 12.500 9-9M16 7l3 3"/>',
    star: '<path d="m12 3 2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9Z"/>',
    dots: '<circle cx="5" cy="12" r="1.200"/><circle cx="12" cy="12" r="1.200"/><circle cx="19" cy="12" r="1.200"/>',
    pin: '<path d="M12 21s7-5.700 7-11.500A7 7 0 0 0 5 9.500C5 15.300 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    eye: '<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18M10.600 6.100A9.500 9.500 0 0 1 12 6c6.500 0 10 6 10 6a17 17 0 0 1-3.200 3.900M6.600 7.600A16 16 0 0 0 2 12s3.500 6 10 6a9.400 9.400 0 0 0 4-.900"/>',
    swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
    filter: '<path d="M4 5h16l-6 8v6l-4-2v-4Z"/>',
    folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M12 3 2 20h20Z"/><path d="M12 10v4.500M12 17.500h.01"/>',
    wifi: '<path d="M2 9a15 15 0 0 1 20 0M5.500 12.500a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.500h.01M3 3l18 18"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4Z"/><circle cx="12" cy="13" r="3.500"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8Z"/><circle cx="7.500" cy="8.500" r="1.200"/>',
    handshake: '<path d="m11 17 2 2a2 2 0 0 0 3-3M14 14l2.500 2.500a2 2 0 0 0 3-3L15 9l-3 1-2.500-2L5 12l4 4a2 2 0 0 0 3 0M2 12l4-4M22 12l-4-4"/>',
    care: '<path d="M12 21s-8-4.700-8-10.500A4.500 4.500 0 0 1 12 8a4.500 4.500 0 0 1 8 2.500C20 16.300 12 21 12 21Z"/><path d="M9 12.500h6M12 9.500v6"/>',
    check2: '<circle cx="12" cy="12" r="9"/><path d="m8 12.500 2.700 2.700L16 9.500"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500 18 18M18 6l-2.500 2.500M8.500 15.500 6 18"/>'
  };
  const ic = (n, c = '') => `<svg class="cu-ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`;
  C.ic = ic;
  const logo = (c = 'color') => `<img class="brand-logo" src="../assets/logo/MOVE-IN-redondeado-${c}.svg" alt="MOVE IN">`;
  C.logo = logo;

  /* ---------- Utilidades ---------- */
  C.state = () => { let s = q().get('estado') || 'normal'; return s === 'sin-permisos' ? 'sinpermiso' : s; };
  C.money = p => {
    const c = p.moneda || 'MXN', n = Math.round(p.precio).toLocaleString('es-MX');
    return (c === 'USD' ? 'US$' : c === 'DOP' ? 'RD$' : '$') + n + (c === 'MXN' ? ' MXN' : '') + (p.tipo === 'renta' ? ' /mes' : '');
  };
  C.photo = (p, i = 0) => '../' + (window.fotoDe ? window.fotoDe(p, i) : (p.fotos && p.fotos[i]) || p.imagen);
  C.prop = id => P().find(p => p.id === id);
  /* Propiedades de ejemplo para la cuenta: 9 en venta + 3 en renta, la mayoría de Punta Cana (como la referencia). */
  C.SAVED_IDS = ['MI-DO-030', 'MI-DO-029', 'MI-DO-033', 'MI-DO-032', 'MI-DO-028', 'MI-DO-034', 'MI-DO-025', 'MI-DO-027', 'MI-1001', 'MI-DO-031', 'MI-DO-026', 'MI-1002'];
  C.savedList = () => {
    let ids; try { ids = JSON.parse(localStorage.getItem('cu-saved')); } catch (e) { ids = null; }
    if (!Array.isArray(ids)) ids = C.SAVED_IDS.slice();
    return ids.map(C.prop).filter(Boolean);
  };
  C.setSaved = ids => localStorage.setItem('cu-saved', JSON.stringify(ids));
  C.unread = () => { let n = localStorage.getItem('cu-unread'); return n === null ? 3 : +n; };

  /* ---------- Navegación del cliente (referencia 3/5 y 4/5) ---------- */
  const NAV = [
    ['MX-SCR-301', 'Dashboard', 'home'], ['MX-SCR-401', 'Mis propiedades', 'building'], ['MX-SCR-303', 'Mi colección', 'heart'],
    ['MX-SCR-302', 'Propiedades guardadas', 'heart', 'fill'], ['MX-SCR-305', 'Búsquedas guardadas', 'search'], ['MX-SCR-306', 'Visitas y citas', 'calendar'],
    ['MX-SCR-307', 'Mi Journey', 'route'], ['MX-SCR-308', 'Mensajes', 'chat', 'badge'], ['MX-SCR-310', 'Documentos', 'doc'],
    ['MX-SCR-313', 'Configuración', 'sliders'], ['MX-SCR-312', 'Mi perfil', 'user']
  ];
  const TAB = [['MX-SCR-301', 'Inicio', 'home'], ['MX-SCR-302', 'Guardadas', 'heart'], ['MX-SCR-307', 'Journey', 'route'], ['MX-SCR-308', 'Mensajes', 'chat'], ['MX-SCR-312', 'Perfil', 'user']];
  const sameGroup = { 'MX-SCR-304': 'MX-SCR-303', 'MX-SCR-311': 'MX-SCR-301' };
  const concierge = `<div class="cu-conc"><span class="cu-av cu-av-lg" aria-hidden="true">PC</span><div><b>¿Necesitas ayuda?</b><small>Tu Property Concierge está para ti.</small></div><a class="btn btn-primary btn-sm" href="MX-SCR-308.html">Hablar con Concierge</a></div>`;

  /* ---------- Skeletons ---------- */
  const sk = (w = '100%', h = 14, r = 8) => `<div class="cu-sk" style="width:${w};height:${h}px;border-radius:${r}px"></div>`;
  C.skeleton = v => {
    if (v === 'cards') return `<div class="cu-skwrap" aria-busy="true" aria-label="Cargando">${sk('220px', 30)}<div class="cu-grid">${Array(6).fill(`<div class="cu-skcard">${sk('100%', 170, 12)}${sk('60%', 16)}${sk('40%', 12)}${sk('80%', 14)}</div>`).join('')}</div></div>`;
    if (v === 'journey') return `<div class="cu-skwrap" aria-busy="true" aria-label="Cargando"><div class="cu-skrow">${Array(7).fill(`<div class="cu-skcol">${sk('56px', 56, 28)}${sk('60px', 10)}</div>`).join('')}</div><div class="cu-2col">${sk('100%', 250, 14)}${sk('100%', 250, 14)}</div>${sk('100%', 140, 14)}</div>`;
    if (v === 'list') return `<div class="cu-skwrap" aria-busy="true" aria-label="Cargando">${sk('240px', 30)}${Array(6).fill(`<div class="cu-skline">${sk('44px', 44, 10)}<div style="flex:1">${sk('50%', 14)}<div style="height:8px"></div>${sk('30%', 11)}</div>${sk('80px', 28, 14)}</div>`).join('')}</div>`;
    if (v === 'form') return `<div class="cu-skwrap" aria-busy="true" aria-label="Cargando">${sk('200px', 28)}<div class="cu-2col">${Array(6).fill(`<div>${sk('40%', 11)}<div style="height:8px"></div>${sk('100%', 44, 10)}</div>`).join('')}</div></div>`;
    return `<div class="cu-skwrap" aria-busy="true" aria-label="Cargando"><div class="cu-kpis">${Array(4).fill(`<div class="cu-skcard">${sk('50%', 12)}${sk('35%', 28)}</div>`).join('')}</div><div class="cu-2col">${sk('100%', 260, 14)}${sk('100%', 260, 14)}</div></div>`;
  };

  /* ---------- Shell del área de cliente ---------- */
  C.shell = o => {
    const st = C.state(), id = document.body.dataset.screen, active = o.active || sameGroup[id] || id;
    const title = o.title; document.title = `${title} · MOVE IN`;
    const un = C.unread();
    let body;
    const home = 'MX-SCR-301';
    if (st === 'carga') body = C.skeleton(o.skeleton || 'dash');
    else if (st === 'vacio') { const e = o.empty || { i: 'search', t: 'Aún no hay información', d: 'Cuando haya datos aparecerán aquí.' }; body = C.empty(e.i, e.t, e.d, e.cta || ''); }
    else if (st === 'error') body = C.empty('alert', 'No pudimos cargar esta sección', 'Hubo un problema de conexión con el servidor. No perdiste ningún cambio: reintenta en unos segundos. Si continúa, escribe a soporte con el código MX-ERR-503.', `<button class="btn btn-primary" onclick="location.search=''">Reintentar</button> <a class="btn btn-outline" href="${home}.html">Ir al dashboard</a>`, 'err');
    else if (st === 'sinpermiso') body = C.empty('lock', 'No tienes acceso a esta sección', 'Tu cuenta no tiene permiso para ver este contenido. Si crees que es un error, habla con tu Concierge o inicia sesión con otra cuenta.', `<a class="btn btn-primary" href="${home}.html">Volver al dashboard</a> <a class="btn btn-outline" href="MX-SCR-201.html">Cambiar de cuenta</a>`, 'lock');
    else body = o.body();
    const off = st === 'offline' ? `<div class="cu-offline" role="status">${ic('wifi')}<span><b>Sin conexión.</b> Mostrando datos guardados; tus cambios se enviarán al reconectar.</span></div>` : '';
    const head = o.noHead ? '' : `<div class="cu-head"><div><h1>${title}</h1>${o.sub ? `<p class="cu-sub">${o.sub}</p>` : ''}</div><div class="cu-head-act">${st === 'normal' || st === 'offline' ? (o.actions || '') : ''}</div></div>`;
    const nav = NAV.map(n => `<a href="${n[0]}.html" class="cu-nl ${n[0] === active ? 'on' : ''}" ${n[0] === active ? 'aria-current="page"' : ''}>${ic(n[2], n[3] === 'fill' && n[0] === active ? 'fill' : '')}<span>${n[1]}</span>${n[3] === 'badge' ? '<i class="cu-bdg" aria-label="2 mensajes sin leer">2</i>' : ''}</a>`).join('');
    const tabs = TAB.map(n => `<a href="${n[0]}.html" class="${n[0] === active ? 'on' : ''}">${ic(n[2])}<span>${n[1]}</span>${n[0] === 'MX-SCR-308' ? '<i class="cu-bdg">2</i>' : ''}</a>`).join('');
    $('#app').innerHTML = `<div class="cu-app ${st === 'offline' ? 'cu-offmode' : ''} ${o.cls || ''}">
      <aside class="cu-side" id="cu-side" aria-label="Menú de mi cuenta"><a class="cu-side-logo" href="MX-SCR-101.html">${logo()}</a><nav>${nav}</nav>${concierge}</aside><div class="cu-veil" data-cu-menu></div>
      <div class="cu-wrap"><header class="cu-top"><button class="cu-burger" data-cu-menu aria-label="Abrir menú">${ic('list')}</button><a class="cu-top-logo" href="MX-SCR-101.html">${logo()}</a>
        <nav class="cu-toplinks"><a href="MX-SCR-103.html">Comprar</a><a href="MX-SCR-103.html?tipo=renta">Rentar</a><a href="MX-SCR-119.html">Vender</a><a href="MX-SCR-401.html">Publicar</a><a href="MX-SCR-120.html">Sobre MOVE IN</a></nav>
        <div class="cu-topr"><a class="cu-fav" href="MX-SCR-302.html">${ic('heart')}<span>Favoritos</span></a><label class="cu-lang">${ic('globe')}<select aria-label="Idioma" data-cu-lang><option value="es">ES</option><option value="en">EN</option></select></label>
        <a class="cu-bell" href="MX-SCR-311.html" aria-label="Notificaciones${un ? ', ' + un + ' sin leer' : ''}">${ic('bell')}${un ? '<i></i>' : ''}</a><a class="cu-me" href="MX-SCR-312.html" aria-label="Mi perfil">CE</a></div></header>
        <main class="cu-main" id="main">${off}${new URLSearchParams(location.search).get('notas') === '1' && typeof scopeNotes === 'function' ? scopeNotes((window.MOVEIN_INVENTORY || []).find(x => x.id === id) || { id }) : ''}<div class="cu-panel">${head}${body}</div></main></div>
      <nav class="cu-tabbar" aria-label="Navegación principal">${tabs}</nav></div>`;
    const l = $('[data-cu-lang]'); if (l) l.value = localStorage.getItem('movein-language') || 'es';
    if ((st === 'normal' || st === 'offline') && o.after) o.after();
  };
  C.empty = (i, t, d, cta = '', kind = '') => `<div class="cu-empty ${kind}" role="status"><div class="cu-empty-i">${ic(i)}</div><h2>${t}</h2><p>${d}</p><div class="cu-empty-a">${cta}</div></div>`;
  C.btn = (l, o = {}) => `<button class="btn ${o.cls || 'btn-outline'} ${o.sm ? 'btn-sm' : ''}" type="button" ${o.go ? `data-go="${o.go}"` : ''} ${o.toast ? `data-toast="${o.toast}"` : ''} ${o.modal ? `data-modal="${o.modal}"` : ''} ${o.w ? 'data-w' : ''} ${o.aria ? `aria-label="${o.aria}"` : ''}>${o.ic ? ic(o.ic) : ''}${l}</button>`;

  /* ---------- Tarjeta de propiedad (referencia 3/5) ---------- */
  const scoreBox = s => `<div class="cu-score" title="MOVE IN Score ${s}"><b>${s}</b><svg viewBox="0 0 34 8" aria-hidden="true"><path d="M1 6c5-5 10-5 16 0s11 5 16 0" fill="none" stroke="#FF3131" stroke-width="2.200" stroke-linecap="round"/></svg><small>MOVE IN SCORE</small></div>`;
  C.card = (p, o = {}) => {
    const sel = p.select ? '<span class="cu-sel">MOVE IN SELECT <svg viewBox="0 0 24 24" width="11" height="11" fill="#FFC53D"><path d="m12 2 2.900 6.300 6.800.7-5.100 4.600 1.500 6.800L12 17l-6.100 3.400 1.500-6.800L2.300 9l6.800-.7Z"/></svg></span>' : (p.nuevo ? '<span class="cu-sel cu-new">Nuevo</span>' : (p.precioAnterior ? '<span class="cu-sel cu-new">Bajó de precio</span>' : ''));
    const heart = o.noHeart ? '' : `<button class="cu-heart on" data-cu-heart="${p.id}" aria-label="Quitar de guardadas: ${esc(p.titulo)}" aria-pressed="true" data-w>${ic('heart', 'fill')}</button>`;
    const photos = [0, 1, 2].map(i => C.photo(p, i));
    return `<article class="cu-card ${o.row ? 'row' : ''}" data-id="${p.id}" data-tipo="${p.tipo}">
      <div class="cu-card-img"><a href="MX-SCR-107.html?id=${p.id}" aria-label="Ver ${esc(p.titulo)}"><img src="${photos[0]}" data-ph='${JSON.stringify(photos)}' data-i="0" alt="${esc(p.titulo)}" loading="lazy"></a>${sel}${heart}
        <button class="cu-arrow l" data-cu-slide="-1" aria-label="Foto anterior">${ic('left')}</button><button class="cu-arrow r" data-cu-slide="1" aria-label="Foto siguiente">${ic('right')}</button></div>
      <div class="cu-card-b"><div class="cu-card-t"><a href="MX-SCR-107.html?id=${p.id}"><h3>${esc(p.titulo)}</h3></a><p class="cu-loc">${esc(p.zona)}, ${esc(p.paisNombre || '')}</p><p class="cu-price">${C.money(p)}</p></div>${scoreBox(p.score)}
      <div class="cu-facts"><span>${ic('bed')}<b>${p.recamaras}</b></span><span>${ic('bath')}<b>${p.banos}</b></span><span>${ic('area')}<b>${p.m2} m²</b></span></div>${o.extra || ''}</div></article>`;
  };

  /* ---------- Formularios y validación (auth, perfil, modales) ---------- */
  C.fld = (label, name, o = {}) => `<div class="cu-f ${o.cls || ''}"><label for="f-${name}">${label}${o.req ? ' <span aria-hidden="true" class="cu-req">*</span>' : ''}</label><div class="cu-inp ${o.pw ? 'pw' : ''}">${o.ic ? ic(o.ic) : ''}<input id="f-${name}" name="${name}" type="${o.type || 'text'}" ${o.val != null ? `value="${esc(o.val)}"` : ''} ${o.ph ? `placeholder="${esc(o.ph)}"` : ''} ${o.req ? 'data-req' : ''} ${o.min ? `data-min="${o.min}"` : ''} ${o.kind ? `data-kind="${o.kind}"` : ''} ${o.match ? `data-match="${o.match}"` : ''} ${o.ac ? `autocomplete="${o.ac}"` : ''} ${o.ro ? 'readonly' : ''} ${o.strength ? 'data-strength' : ''} aria-describedby="e-${name}">${o.pw ? `<button type="button" class="cu-eye" data-cu-eye aria-label="Mostrar contraseña">${ic('eye')}</button>` : ''}</div>${o.hint ? `<small class="cu-hint">${o.hint}</small>` : ''}<small class="cu-err" id="e-${name}" role="alert"></small></div>`;
  C.meter = () => `<div class="cu-meter" data-meter aria-live="polite"><div class="cu-bars"><i></i><i></i><i></i><i></i></div><small>Escribe una contraseña</small><ul class="cu-rules"><li data-r="len">Al menos 8 caracteres</li><li data-r="up">Una mayúscula</li><li data-r="num">Un número</li><li data-r="sym">Un símbolo (!, #, $…)</li></ul></div>`;
  const pwScore = v => { const r = { len: v.length >= 8, up: /[A-ZÁÉÍÓÚÑ]/.test(v), num: /\d/.test(v), sym: /[^\w\s]|_/.test(v) }; return { r, n: Object.values(r).filter(Boolean).length }; };
  C.validate = root => {
    let ok = true, first = null;
    $$('.cu-f', root).forEach(f => {
      const i = $('input,select,textarea', f), e = $('.cu-err', f); if (!i) return; let m = '';
      const v = (i.type === 'checkbox' ? (i.checked ? 'x' : '') : (i.value || '')).trim();
      if (i.hasAttribute('data-req') && !v) m = i.type === 'checkbox' ? 'Debes aceptar para continuar.' : 'Este campo es obligatorio.';
      else if (v && i.dataset.kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Escribe un correo válido, por ejemplo contacto@ejemplo.com.';
      else if (v && i.dataset.kind === 'tel' && !/^\+?[\d\s()-]{8,}$/.test(v)) m = 'Escribe un teléfono válido, por ejemplo +52 55 0000 0000.';
      else if (v && i.dataset.min && v.length < +i.dataset.min) m = `Usa al menos ${i.dataset.min} caracteres.`;
      else if (v && i.hasAttribute('data-strength') && pwScore(v).n < 4) m = 'La contraseña no cumple todos los requisitos.';
      else if (v && i.dataset.match && v !== ($(i.dataset.match, root) || {}).value) m = 'Las contraseñas no coinciden.';
      f.classList.toggle('bad', !!m); i.setAttribute('aria-invalid', m ? 'true' : 'false'); if (e) e.textContent = m;
      if (m) { ok = false; first = first || i; }
    });
    if (first) first.focus();
    return ok;
  };
  C.setErr = (root, map) => Object.entries(map).forEach(([n, m]) => { const i = $(`[name="${n}"]`, root); if (!i) return; const f = i.closest('.cu-f'); f.classList.add('bad'); i.setAttribute('aria-invalid', 'true'); $('.cu-err', f).textContent = m; });
  C.busy = (btn, txt) => { btn.disabled = true; btn.dataset.l = btn.innerHTML; btn.innerHTML = `<span class="cu-spin" aria-hidden="true"></span> ${txt}`; };

  /* ---------- Delegación de eventos propios ---------- */
  document.addEventListener('click', e => {
    const t = e.target;
    /* Sin conexión: las acciones de escritura se encolan (se captura antes que la delegación global de g3). */
    const w = t.closest('[data-w]');
    if (w && w.closest('.cu-offmode,.cu-auth.cu-off')) { e.preventDefault(); e.stopImmediatePropagation(); say('Sin conexión · acción en cola; se enviará al reconectar'); return; }
    let n;
    if ((n = t.closest('[data-cu-menu]'))) { document.body.classList.toggle('cu-menu'); return; }
    if ((n = t.closest('[data-cu-eye]'))) { const i = $('input', n.parentElement), on = i.type === 'password'; i.type = on ? 'text' : 'password'; n.innerHTML = ic(on ? 'eyeoff' : 'eye'); n.setAttribute('aria-label', on ? 'Ocultar contraseña' : 'Mostrar contraseña'); return; }
    if ((n = t.closest('[data-cu-slide]'))) {
      const img = $('img', n.closest('.cu-card-img')), ph = JSON.parse(img.dataset.ph); let i = (+img.dataset.i + +n.dataset.cuSlide + ph.length) % ph.length; img.dataset.i = i; img.src = ph[i]; return;
    }
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('cu-menu'); });
  document.addEventListener('input', e => {
    const i = e.target; if (!i.matches || !i.matches('input[data-strength]')) return;
    const box = i.closest('form').querySelector('[data-meter]'); if (!box) return; const { r, n } = pwScore(i.value);
    $$('.cu-bars i', box).forEach((b, k) => b.className = k < n ? 'on l' + n : '');
    $('small', box).textContent = !i.value ? 'Escribe una contraseña' : ['Muy débil', 'Débil', 'Aceptable', 'Buena', 'Segura'][n];
    $$('[data-r]', box).forEach(li => li.classList.toggle('ok', r[li.dataset.r]));
  });
  document.addEventListener('change', e => { if (e.target.matches && e.target.matches('[data-cu-lang]')) { localStorage.setItem('movein-language', e.target.value); say(e.target.value === 'en' ? 'Language set to English (demo)' : 'Idioma: español'); } });
  /* Envío de formularios con data-cu-form + data-dest */
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-cu-form]'); if (!f) return; e.preventDefault();
    if (f.closest('.cu-auth.cu-off')) { say('Sin conexión · no se puede enviar ahora'); return; }
    if (!C.validate(f)) return;
    const b = $('[type=submit]', f); if (b) C.busy(b, f.dataset.busy || 'Procesando…');
    const dest = f.dataset.dest; setTimeout(() => { if (dest) location.href = dest; else if (f.dataset.done) { C.done(f); } }, 900);
  });
  C.done = f => { const d = f.dataset.done; if (d && C.doneFn[d]) C.doneFn[d](f); };
  C.doneFn = {};

  /* =====================================================================
     AUTENTICACIÓN · 201–206 (layout partido: formulario + panel de marca)
     ===================================================================== */
  C.auth = o => {
    const st = C.state(), id = document.body.dataset.screen; document.title = `${o.title} · MOVE IN`;
    const art = P().find(p => p.pais === 'DO' && p.select) || P()[0] || {};
    let body;
    if (st === 'carga') body = `<div class="cu-skwrap" aria-busy="true" aria-label="Cargando">${sk('60%', 30)}${sk('90%', 14)}${sk('100%', 48, 12)}${sk('100%', 48, 12)}${sk('100%', 48, 24)}</div>`;
    else if (st === 'sinpermiso') body = o.lock || `<div class="cu-lockbox">${ic('lock')}<h1>Acceso restringido</h1><p>Esta cuenta está bloqueada temporalmente por varios intentos fallidos. Podrás volver a intentarlo en 15 minutos o recuperar tu contraseña ahora.</p><a class="btn btn-primary" href="MX-SCR-203.html">Recuperar contraseña</a><a class="btn btn-outline" href="MX-SCR-121.html">Contactar a soporte</a></div>`;
    else body = o.body(st);
    const off = st === 'offline' ? `<div class="cu-offline" role="status">${ic('wifi')}<span><b>Sin conexión.</b> Revisa tu red para continuar; no se envió nada.</span></div>` : '';
    $('#app').innerHTML = `<div class="cu-auth ${st === 'offline' ? 'cu-off' : ''}"><section class="cu-auth-l"><header><a href="MX-SCR-101.html" aria-label="Ir al inicio de MOVE IN">${logo()}</a><a class="cu-auth-help" href="MX-SCR-121.html">¿Necesitas ayuda?</a></header>
      <div class="cu-auth-c">${off}${body}</div><footer><a href="MX-SCR-123.html">Privacidad</a><a href="MX-SCR-124.html">Términos</a><a href="MX-SCR-125.html">Derechos ARCO</a><span>© MOVE IN · Datos de ejemplo</span></footer></section>
      <aside class="cu-auth-r" style="background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.72)),url('${art.fotos ? C.photo(art, 0) : ''}')"><div class="cu-quote"><span class="cu-chip">${ic('shield')} MOVE IN Select</span><h2>${o.quote || 'Encuentra tu próximo hogar con acompañamiento real.'}</h2><p>Tu Property Concierge te guía desde la búsqueda hasta la llegada, en México y Punta Cana.</p></div></aside></div>`;
    if (st === 'error' && o.err) o.err($('form'));
    if (o.after && st !== 'carga' && st !== 'sinpermiso') o.after();
  };
  const social = `<div class="cu-or"><span>o continúa con</span></div><div class="cu-soc"><button type="button" class="btn btn-outline" data-toast="Acceso con Google (demostración)" data-w><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M21.600 12.200c0-.700-.1-1.300-.2-1.900H12v3.600h5.400a4.600 4.600 0 0 1-2 3v2.500h3.200c1.900-1.700 3-4.300 3-7.200Z"/><path fill="#34A853" d="M12 22c2.700 0 5-.9 6.600-2.400l-3.200-2.500c-.9.600-2 1-3.400 1-2.600 0-4.800-1.800-5.600-4.100H3.100v2.600A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.400 14c-.2-.6-.3-1.300-.3-2s.1-1.400.3-2V7.400H3.100a10 10 0 0 0 0 9.200Z"/><path fill="#EA4335" d="M12 6c1.500 0 2.800.5 3.800 1.500l2.900-2.900A10 10 0 0 0 3.100 7.400L6.400 10C7.200 7.800 9.400 6 12 6Z"/></svg>Google</button><button type="button" class="btn btn-outline" data-toast="Acceso con Apple (demostración)" data-w><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M16.400 12.800c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.800-.8-3-.8c-1.500 0-3 .9-3.800 2.300-1.600 2.800-.4 7 1.200 9.200.8 1.100 1.700 2.300 2.900 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3 .7 2-1.100 2.800-2.200c.9-1.300 1.200-2.500 1.200-2.600-.1 0-2.400-.9-2.400-3.800ZM14.100 6c.6-.8 1.100-1.900.9-3-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1.100.1 2.100-.5 2.800-1.300Z"/></svg>Apple</button></div>`;
  const banner = (m, k = 'err') => `<div class="cu-banner ${k}" role="alert">${ic(k === 'ok' ? 'check2' : 'alert')}<span>${m}</span></div>`;
  C.banner = banner;

  /* 201 · Iniciar sesión */
  MXP['MX-SCR-201'] = () => C.auth({
    title: 'Iniciar sesión', quote: 'Tus favoritas, tus visitas y tu Concierge, en un solo lugar.',
    body: st => `<h1>Inicia sesión</h1><p class="cu-lead">Accede a tus propiedades guardadas, visitas y mensajes con tu Concierge.</p>
      ${st === 'error' ? banner('<b>No pudimos iniciar sesión.</b> El correo o la contraseña no coinciden. Te quedan 3 intentos antes de bloquear el acceso por 15 minutos.') : ''}
      <div class="cu-seg" role="tablist" aria-label="Método de acceso"><button type="button" class="on" role="tab" aria-selected="true" data-cu-m="pw">Contraseña</button><button type="button" role="tab" aria-selected="false" data-cu-m="magic">Enlace mágico</button></div>
      <form data-cu-form data-dest="MX-SCR-301.html" data-busy="Ingresando…" id="f-pw" novalidate>
        ${C.fld('Correo electrónico', 'email', { type: 'email', ph: 'contacto@ejemplo.com', req: 1, kind: 'email', ac: 'email', ic: 'mail', val: st === 'normal' || st === 'vacio' || st === 'offline' ? '' : 'contacto@ejemplo.com' })}
        ${C.fld('Contraseña', 'password', { type: 'password', ph: 'Tu contraseña', req: 1, ac: 'current-password', pw: 1, ic: 'lock' })}
        <div class="cu-row"><label class="cu-chk"><input type="checkbox" checked> <span>Recordarme en este equipo</span></label><a href="MX-SCR-203.html" class="cu-lnk">¿Olvidaste tu contraseña?</a></div>
        <button class="btn btn-primary cu-full" type="submit" data-w>Iniciar sesión</button></form>
      <form data-cu-form data-done="magic" id="f-magic" hidden novalidate><p class="cu-hint">Te enviamos un enlace de un solo uso: no necesitas contraseña.</p>${C.fld('Correo electrónico', 'memail', { type: 'email', ph: 'contacto@ejemplo.com', req: 1, kind: 'email', ic: 'mail' })}<button class="btn btn-primary cu-full" type="submit" data-w>Enviarme el enlace</button></form>
      <div id="magic-ok" hidden class="cu-okbox">${ic('mail')}<h2>Revisa tu correo</h2><p>Enviamos un enlace de acceso a <b>contacto@ejemplo.com</b>. Caduca en 15 minutos.</p><a class="btn btn-primary" href="MX-SCR-301.html">Abrir enlace de ejemplo</a><button class="btn btn-ghost" type="button" data-toast="Reenviamos el enlace · revisa tu bandeja">Reenviar enlace</button></div>
      ${social}<p class="cu-alt">¿Aún no tienes cuenta? <a href="MX-SCR-202.html" class="cu-lnk">Crear cuenta</a></p>`,
    err: f => C.setErr(f, { password: 'Revisa tu contraseña e inténtalo de nuevo.' }),
    after: () => {
      $$('[data-cu-m]').forEach(b => b.onclick = () => { const m = b.dataset.cuM; $$('[data-cu-m]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); $('#f-pw').hidden = m !== 'pw'; $('#f-magic').hidden = m !== 'magic'; $('#magic-ok').hidden = true; });
      C.doneFn.magic = f => { f.hidden = true; $('#magic-ok').hidden = false; $('.cu-seg').hidden = true; };
    }
  });

  /* 202 · Registro */
  MXP['MX-SCR-202'] = () => C.auth({
    title: 'Crear cuenta', quote: 'Guarda propiedades, agenda visitas y sigue tu Journey.',
    body: st => `<h1>Crea tu cuenta</h1><p class="cu-lead">Es gratis y tarda menos de un minuto. Tu Concierge te contactará solo si lo pides.</p>
      ${st === 'error' ? banner('<b>Este correo ya tiene una cuenta.</b> Inicia sesión o recupera tu contraseña.') : ''}
      <form data-cu-form data-dest="MX-SCR-205.html" data-busy="Creando cuenta…" novalidate>
        <div class="cu-2f">${C.fld('Nombre', 'nombre', { req: 1, ph: 'Tu nombre', ac: 'given-name', min: 2 })}${C.fld('Apellido', 'apellido', { req: 1, ph: 'Tu apellido', ac: 'family-name', min: 2 })}</div>
        ${C.fld('Correo electrónico', 'email', { type: 'email', req: 1, kind: 'email', ph: 'contacto@ejemplo.com', ic: 'mail', ac: 'email', val: st === 'error' ? 'contacto@ejemplo.com' : null })}
        ${C.fld('Teléfono (opcional)', 'tel', { type: 'tel', kind: 'tel', ph: '+52 55 0000 0000', ic: 'phone', ac: 'tel', hint: 'Solo para coordinar visitas. Puedes cambiarlo después.' })}
        <div class="cu-f"><label>Busco</label><div class="cu-pills" role="group" aria-label="Qué buscas"><button type="button" class="on" data-pill>Comprar</button><button type="button" data-pill>Rentar</button><button type="button" data-pill>Invertir</button></div></div>
        ${C.fld('Contraseña', 'password', { type: 'password', req: 1, pw: 1, strength: 1, ph: 'Crea una contraseña', ac: 'new-password', ic: 'lock' })}${C.meter()}
        <div class="cu-f"><label class="cu-chk"><input type="checkbox" name="terms" data-req> <span>Acepto los <a class="cu-lnk" href="MX-SCR-124.html">Términos</a> y el <a class="cu-lnk" href="MX-SCR-123.html">Aviso de privacidad</a>.</span></label><small class="cu-err" role="alert"></small></div>
        <button class="btn btn-primary cu-full" type="submit" data-w>Crear cuenta</button></form>
      ${social}<p class="cu-alt">¿Ya tienes cuenta? <a href="MX-SCR-201.html" class="cu-lnk">Inicia sesión</a></p>`,
    err: f => C.setErr(f, { email: 'Ya existe una cuenta con este correo.' }),
    after: () => $$('[data-pill]').forEach(b => b.onclick = () => { $$('[data-pill]').forEach(x => x.classList.toggle('on', x === b)); })
  });

  /* 203 · Recuperar contraseña */
  MXP['MX-SCR-203'] = () => C.auth({
    title: 'Recuperar contraseña', quote: 'Recuperar tu acceso toma un minuto.',
    body: st => `<a class="cu-back" href="MX-SCR-201.html">${ic('left')} Volver a iniciar sesión</a><div id="rec-form"><h1>Recupera tu contraseña</h1><p class="cu-lead">Escribe el correo de tu cuenta y te enviaremos un enlace para crear una contraseña nueva.</p>
      ${st === 'error' ? banner('<b>No pudimos enviar el correo.</b> Hubo un problema temporal con el servicio de correo. Inténtalo de nuevo en unos minutos.') : ''}
      <form data-cu-form data-done="rec" novalidate>${C.fld('Correo electrónico', 'email', { type: 'email', req: 1, kind: 'email', ph: 'contacto@ejemplo.com', ic: 'mail', ac: 'email', val: st === 'error' ? 'contacto@ejemplo.com' : null })}<button class="btn btn-primary cu-full" type="submit" data-w>Enviar enlace</button></form></div>
      <div id="rec-ok" class="cu-okbox" hidden>${ic('mail')}<h2>Revisa tu correo</h2><p>Si <b>contacto@ejemplo.com</b> tiene una cuenta, recibirás un enlace en unos minutos. Caduca en 30 minutos.</p><a class="btn btn-primary" href="MX-SCR-204.html">Abrir enlace de ejemplo</a><button class="btn btn-ghost" type="button" data-toast="Reenviamos el correo">Reenviar correo</button><a class="cu-lnk" href="MX-SCR-201.html">Volver a iniciar sesión</a></div>`,
    after: () => { C.doneFn.rec = () => { $('#rec-form').hidden = true; $('#rec-ok').hidden = false; }; }
  });

  /* 204 · Restablecer contraseña */
  MXP['MX-SCR-204'] = () => C.auth({
    title: 'Restablecer contraseña', quote: 'Elige una contraseña segura y listo.',
    body: st => st === 'error'
      ? `<div class="cu-lockbox">${ic('clock')}<h1>El enlace venció</h1><p>Por seguridad, los enlaces para restablecer la contraseña duran 30 minutos y solo funcionan una vez. Solicita uno nuevo.</p><a class="btn btn-primary" href="MX-SCR-203.html">Solicitar enlace nuevo</a><a class="btn btn-outline" href="MX-SCR-201.html">Volver a iniciar sesión</a></div>`
      : `<div id="rst-form"><h1>Crea una contraseña nueva</h1><p class="cu-lead">Para la cuenta <b>contacto@ejemplo.com</b>. Úsala solo en MOVE IN.</p>
      <form data-cu-form data-done="rst" novalidate>${C.fld('Contraseña nueva', 'password', { type: 'password', req: 1, pw: 1, strength: 1, ac: 'new-password', ic: 'lock', ph: 'Mínimo 8 caracteres' })}${C.meter()}${C.fld('Confirma la contraseña', 'password2', { type: 'password', req: 1, pw: 1, match: '#f-password', ac: 'new-password', ic: 'lock', ph: 'Repite la contraseña' })}<button class="btn btn-primary cu-full" type="submit" data-w>Guardar contraseña</button></form></div>
      <div id="rst-ok" class="cu-okbox" hidden>${ic('check2')}<h2>Contraseña actualizada</h2><p>Cerramos tus otras sesiones por seguridad. Ya puedes iniciar sesión con tu contraseña nueva.</p><a class="btn btn-primary" href="MX-SCR-201.html">Ir a iniciar sesión</a></div>`,
    after: () => { C.doneFn.rst = () => { $('#rst-form').hidden = true; $('#rst-ok').hidden = false; }; }
  });

  /* 205 · Verificación de correo / 2FA */
  MXP['MX-SCR-205'] = () => C.auth({
    title: 'Verificación en dos pasos', quote: 'Un paso más para proteger tu cuenta.',
    body: st => { const bo = q().get('rol') === 'backoffice'; return `<a class="cu-back" href="MX-SCR-201.html">${ic('left')} Cancelar</a><h1>Verifica tu identidad</h1><p class="cu-lead">Escribe el código de 6 dígitos que enviamos a <b>c•••••@ejemplo.com</b>. ${bo ? 'Por seguridad, el acceso al backoffice siempre lo pide.' : 'Confirma tu correo para activar la cuenta.'}</p>
      ${st === 'error' ? banner('<b>El código no es correcto o ya venció.</b> Revisa los dígitos o pide uno nuevo.') : ''}
      <form data-cu-form data-dest="${bo ? 'MX-SCR-601.html' : 'MX-SCR-301.html'}" data-busy="Verificando…" novalidate id="f-otp"><div class="cu-otp" role="group" aria-label="Código de 6 dígitos">${[0, 1, 2, 3, 4, 5].map(i => `<input inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="Dígito ${i + 1}" autocomplete="${i ? 'off' : 'one-time-code'}" ${st === 'error' ? 'aria-invalid="true" class="bad"' : ''} value="${st === 'error' ? '1234 56'.replace(' ', '')[i] : ''}">`).join('')}</div><small class="cu-err" id="otp-err" role="alert"></small>
      <button class="btn btn-primary cu-full" type="submit" data-w>Verificar y continuar</button></form>
      <p class="cu-alt"><span id="otp-t">Puedes pedir otro código en <b>0:30</b></span> <button class="cu-lnk cu-lb" id="otp-re" data-toast="Enviamos un código nuevo" hidden type="button">Reenviar código</button></p>
      <p class="cu-alt"><button class="cu-lnk cu-lb" type="button" data-toast="Método alternativo: app autenticadora (demostración)">Usar otro método</button> · <a class="cu-lnk" href="MX-SCR-121.html">No recibí el código</a></p>`; },
    after: () => {
      const ins = $$('.cu-otp input'), f = $('#f-otp');
      ins.forEach((el, i) => {
        el.addEventListener('input', () => { el.value = el.value.replace(/\D/g, '').slice(-1); el.classList.remove('bad'); if (el.value && ins[i + 1]) ins[i + 1].focus(); });
        el.addEventListener('keydown', e => { if (e.key === 'Backspace' && !el.value && ins[i - 1]) ins[i - 1].focus(); });
        el.addEventListener('paste', e => { const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); if (!d) return; e.preventDefault(); d.split('').forEach((c, k) => { if (ins[k]) ins[k].value = c; }); (ins[Math.min(d.length, 5)]).focus(); });
      });
      f.addEventListener('submit', e => { /* validación propia del código (se ejecuta antes que la genérica por captura) */ }, true);
      f.removeAttribute('data-cu-form'); f.dataset.otp = '1';
      f.addEventListener('submit', e => {
        e.preventDefault(); if (f.closest('.cu-off')) { say('Sin conexión · no se puede verificar ahora'); return; }
        const v = ins.map(x => x.value).join(''); if (v.length < 6) { $('#otp-err').textContent = 'Escribe los 6 dígitos del código.'; ins.forEach(x => !x.value && x.classList.add('bad')); (ins.find(x => !x.value) || ins[0]).focus(); return; }
        $('#otp-err').textContent = ''; C.busy($('[type=submit]', f), 'Verificando…'); setTimeout(() => location.href = f.dataset.dest, 900);
      });
      let s = 30; const t = $('#otp-t'), re = $('#otp-re'); const iv = setInterval(() => { s--; if (!t.isConnected) return clearInterval(iv); if (s <= 0) { clearInterval(iv); t.hidden = true; re.hidden = false; } else t.innerHTML = `Puedes pedir otro código en <b>0:${String(s).padStart(2, '0')}</b>`; }, 1000);
      ins[0].focus();
    }
  });

  /* 206 · Invitación aceptada */
  MXP['MX-SCR-206'] = () => C.auth({
    title: 'Acepta tu invitación', quote: 'Te invitaron a formar parte de MOVE IN.',
    body: st => { const interno = q().get('rol') === 'interno'; return st === 'error'
      ? `<div class="cu-lockbox">${ic('clock')}<h1>Esta invitación venció</h1><p>Las invitaciones son válidas por 7 días. Pide a quien te invitó que envíe una nueva; tu información no se perdió.</p><a class="btn btn-primary" href="MX-SCR-121.html">Contactar a MOVE IN</a><a class="btn btn-outline" href="MX-SCR-201.html">Ya tengo cuenta</a></div>`
      : `<h1>Te invitaron a MOVE IN</h1><p class="cu-lead">Crea tu contraseña para activar tu acceso como <b>${interno ? 'usuario interno (Asesor)' : 'Propietario'}</b>.</p>
      <div class="cu-invite"><span class="cu-av cu-av-lg" aria-hidden="true">${interno ? 'EQ' : 'MV'}</span><div><b>${interno ? 'Administración de MOVE IN' : 'Equipo de Propietarios MOVE IN'}</b><small>te invitó el 5 dic · vence en 3 días</small></div><span class="badge ${interno ? 'info' : 'ok'}">${interno ? 'Asesor' : 'Propietario'}</span></div>
      <form data-cu-form data-dest="${interno ? 'MX-SCR-601.html' : 'MX-SCR-401.html'}" data-busy="Activando acceso…" novalidate>
        ${C.fld('Correo de la invitación', 'email', { type: 'email', val: 'contacto@ejemplo.com', ro: 1, ic: 'mail', hint: 'No se puede cambiar: está ligado a la invitación.' })}
        ${C.fld('Nombre completo', 'nombre', { req: 1, min: 3, ph: 'Tu nombre y apellido', ac: 'name' })}
        ${C.fld('Contraseña', 'password', { type: 'password', req: 1, pw: 1, strength: 1, ac: 'new-password', ic: 'lock', ph: 'Crea una contraseña' })}${C.meter()}
        <div class="cu-f"><label class="cu-chk"><input type="checkbox" data-req> <span>Acepto los <a class="cu-lnk" href="MX-SCR-124.html">Términos</a> y el <a class="cu-lnk" href="MX-SCR-123.html">Aviso de privacidad</a>.</span></label><small class="cu-err" role="alert"></small></div>
        <button class="btn btn-primary cu-full" type="submit" data-w>Aceptar invitación y entrar</button></form><p class="cu-alt">¿No esperabas esta invitación? <a class="cu-lnk" href="MX-SCR-121.html">Avísanos</a></p>`; }
  });
})(window.CU);

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar
