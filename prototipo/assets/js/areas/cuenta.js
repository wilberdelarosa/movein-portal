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
      <div class="cu-card-b"><div class="cu-card-t"><a href="MX-SCR-107.html?id=${p.id}"><h3>${esc(p.titulo)}</h3></a><p class="cu-loc">${esc(p.zona)}, ${p.pais === 'DO' ? 'R. Dominicana' : 'México'}</p><p class="cu-price">${C.money(p)}</p></div>${scoreBox(p.score)}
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


/* =====================================================================
   302 · Propiedades guardadas (REFERENCIA 3/5) · 307 · Mi Journey (REFERENCIA 4/5)
   ===================================================================== */
(function (C) {
  const { $, $$, ic, esc, say } = C;
  const K = () => window.K || window.MXK;
  C.COLS = [
    { id: 'c1', n: 'Villas frente al mar', d: 'Casas con vista y acceso a playa en Punta Cana.', ids: ['MI-DO-030', 'MI-DO-029', 'MI-DO-034', 'MI-DO-033'], share: 2, upd: 'hace 2 días' },
    { id: 'c2', n: 'Para rentar en Ciudad de México', d: 'Opciones amuebladas cerca del trabajo.', ids: ['MI-1002', 'MI-DO-031', 'MI-DO-026'], share: 0, upd: 'hace 5 días' },
    { id: 'c3', n: 'Inversión Punta Cana', d: 'Unidades con buena renta vacacional.', ids: ['MI-DO-025', 'MI-DO-027', 'MI-DO-028', 'MI-DO-032'], share: 1, upd: 'hace 1 semana' },
    { id: 'c4', n: 'Favoritas para decidir', d: 'Mis finalistas para comparar con mi Concierge.', ids: ['MI-DO-030', 'MI-1001', 'MI-DO-032'], share: 1, upd: 'ayer' }
  ];
  const usd = p => p.moneda === 'USD' ? p.precio : p.moneda === 'DOP' ? p.precio / 59 : p.precio / 18;

  /* Modal: agregar a colección */
  const kreg = () => {
    const k = K(); if (!k || k._cuReg) return; k._cuReg = 1;
    k.reg('cu-addcol', () => ({
      title: 'Agregar a una colección',
      body: `<p class="cu-hint" style="margin:0 0 12px">Las colecciones te ayudan a comparar y compartir con quien decide contigo.</p><div class="cu-colpick">${C.COLS.map(c => `<label class="cu-chk"><input type="checkbox" ${c.ids.includes(C._pick) ? 'checked' : ''}> <span><b>${esc(c.n)}</b><small>${c.ids.length} propiedades</small></span></label>`).join('')}</div>`,
      actions: [{ l: 'Cancelar' }, { l: 'Guardar', cls: 'btn-primary', toast: 'Propiedad agregada a tus colecciones' }, { l: 'Nueva colección', cls: 'btn-ghost', go: 'MX-SCR-303.html' }]
    }));
  };

  MXP['MX-SCR-302'] = () => {
    kreg();
    let tab = q302('tipo'), sort = 'rec', view = 'grid', shown = 6, ids = C.savedList().map(p => p.id);
    function q302(k) { const v = new URLSearchParams(location.search).get(k); return v === 'venta' || v === 'renta' ? v : 'todo'; }
    const items = () => {
      let a = ids.map(C.prop).filter(Boolean); const all = a;
      const f = tab === 'todo' ? a : a.filter(p => p.tipo === tab);
      const s = [...f]; if (sort === 'asc') s.sort((x, y) => usd(x) - usd(y)); else if (sort === 'desc') s.sort((x, y) => usd(y) - usd(x)); else if (sort === 'score') s.sort((x, y) => y.score - x.score);
      return { all, f: s };
    };
    const extra = p => `<div class="cu-card-act"><button class="btn btn-outline btn-sm" data-addcol="${p.id}" data-w>${ic('folder')}Agregar a colección</button><button class="btn btn-ghost btn-sm" data-go="MX-SCR-115" >${ic('swap')}Comparar</button></div>`;
    const body = () => {
      const { all, f } = items(), n = { todo: all.length, venta: all.filter(p => p.tipo === 'venta').length, renta: all.filter(p => p.tipo === 'renta').length };
      const vis = f.slice(0, shown);
      return `<div class="cu-bar"><div class="cu-tabs" role="tablist" aria-label="Filtrar guardadas">${[['todo', 'Todas'], ['venta', 'Comprar'], ['renta', 'Rentar']].map(([k, l]) => `<button role="tab" class="${tab === k ? 'on' : ''}" aria-selected="${tab === k}" data-t="${k}">${l} (${n[k]})</button>`).join('')}</div>
        <div class="cu-ctl"><label class="cu-sort"><span>Ordenar por:</span><select data-sort aria-label="Ordenar"><option value="rec">Más recientes</option><option value="asc">Precio: menor a mayor</option><option value="desc">Precio: mayor a menor</option><option value="score">MOVE IN Score</option></select></label>
        <div class="cu-view" role="group" aria-label="Vista"><button class="${view === 'grid' ? 'on' : ''}" data-v="grid" aria-label="Cuadrícula" aria-pressed="${view === 'grid'}">${ic('grid')}</button><button class="${view === 'list' ? 'on' : ''}" data-v="list" aria-label="Lista" aria-pressed="${view === 'list'}">${ic('list')}</button></div></div></div>
        ${all.length === 0 ? C.empty('heart', 'Aún no guardas propiedades', 'Toca el corazón en cualquier ficha para guardarla aquí y compararla después.', C.btn('Explorar propiedades', { cls: 'btn-primary', go: 'MX-SCR-102' })) : f.length === 0 ? C.empty('search', 'No hay propiedades en esta pestaña', 'Cambia de pestaña o explora más propiedades para guardar.', C.btn('Explorar', { cls: 'btn-primary', go: 'MX-SCR-103' })) :
        `<div class="${view === 'grid' ? 'cu-grid' : 'cu-list'}">${vis.map(p => C.card(p, { row: view === 'list', extra: view === 'list' ? extra(p) : '' })).join('')}</div>
        <div class="cu-more"><span>Mostrando ${vis.length} de ${f.length} propiedades guardadas</span>${vis.length < f.length ? '<button class="btn btn-outline" data-more>Cargar más</button>' : ''}</div>`}`;
    };
    C.shell({
      title: 'Mis propiedades guardadas', skeleton: 'cards', active: 'MX-SCR-302', cls: 'cu-saved',
      sub: '', empty: { i: 'heart', t: 'Aún no guardas propiedades', d: 'Toca el corazón en cualquier ficha para guardarla aquí y compararla después.', cta: C.btn('Explorar propiedades', { cls: 'btn-primary', go: 'MX-SCR-102' }) },
      body: () => `<div id="cu-saved">${body()}</div>`,
      after: () => {
        const root = $('#cu-saved'), draw = () => { root.innerHTML = body(); const s = $('[data-sort]', root); if (s) s.value = sort; };
        root.addEventListener('click', e => {
          let n;
          if ((n = e.target.closest('[data-t]'))) { tab = n.dataset.t; shown = 6; draw(); }
          else if ((n = e.target.closest('[data-v]'))) { view = n.dataset.v; draw(); }
          else if (e.target.closest('[data-more]')) { shown += 6; draw(); say('Mostramos más propiedades guardadas'); }
          else if ((n = e.target.closest('[data-addcol]'))) { C._pick = n.dataset.addcol; K().modal('cu-addcol'); }
          else if ((n = e.target.closest('[data-cu-heart]'))) {
            if (document.querySelector('.cu-offmode')) return; const id = n.dataset.cuHeart, p = C.prop(id);
            ids = ids.filter(x => x !== id); C.setSaved(ids); draw(); say(`Quitaste «${p ? p.titulo : 'la propiedad'}» de tus guardadas`);
          }
        });
        root.addEventListener('change', e => { if (e.target.matches('[data-sort]')) { sort = e.target.value; draw(); } });
      }
    });
  };

  /* ---------- 307 · Mi Journey ---------- */
  const STG = [
    { n: 'Búsqueda', ic: 'home', s: 'En progreso', eb: 'ETAPA ACTUAL', t: 'Afina tu búsqueda', d: 'Guarda y compara propiedades. Tu Concierge ajusta las opciones a tu presupuesto y zona.', b: ['Ver guardadas', 'MX-SCR-302'], tip: 'Guarda al menos 5 propiedades para que podamos recomendarte mejor.' },
    { n: 'Visita', ic: 'calendar', s: 'Próximo paso', eb: 'PRÓXIMO PASO', t: 'Agenda tu visita', d: 'Conoce en persona esta propiedad y recibe asesoría personalizada de tu Property Concierge.', b: ['Agendar visita', 'MX-SCR-113'], tip: 'Las visitas en la mañana suelen tener mejor disponibilidad. Te recomiendo agendar con al menos 24 horas de anticipación.' },
    { n: 'Decisión', ic: 'check2', s: 'Pendiente', eb: 'MÁS ADELANTE', t: 'Toma tu decisión', d: 'Compara tus finalistas lado a lado: precio, ubicación, MOVE IN Score y costos de mantenimiento.', b: ['Comparar propiedades', 'MX-SCR-115'], tip: 'Pide a tu Concierge un resumen de pros y contras de cada finalista.' },
    { n: 'Oferta', ic: 'doc', s: 'Pendiente', eb: 'MÁS ADELANTE', t: 'Haz tu oferta', d: 'Tu Concierge prepara contigo la oferta y la presenta al propietario o a su representante.', b: ['Hablar con mi Concierge', 'MX-SCR-308'], tip: 'Ten a la mano tu presupuesto máximo y la forma de pago que prefieres.' },
    { n: 'Documentación', ic: 'docok', s: 'Pendiente', eb: 'MÁS ADELANTE', t: 'Reúne tu documentación', d: 'Sube tus documentos de forma segura; solo tú y tu Concierge pueden verlos.', b: ['Ver mis documentos', 'MX-SCR-310'], tip: 'Con tu identificación y comprobante de domicilio vigentes avanzas más rápido.' },
    { n: 'Closing', ic: 'handshake', s: 'Pendiente', eb: 'MÁS ADELANTE', t: 'Cierre y firma', d: 'Coordinamos la firma, el pago y la entrega de llaves con todas las partes.', b: ['Hablar con mi Concierge', 'MX-SCR-308'], tip: 'Reserva medio día completo para la firma.' },
    { n: 'MOVE IN Care', ic: 'care', s: 'Pendiente', eb: 'MÁS ADELANTE', t: 'Acompañamiento MOVE IN Care', d: 'Te ayudamos con servicios, mudanza y mantenimiento después de tu llegada.', b: ['Conocer MOVE IN Care', 'MX-SCR-308'], tip: 'Pregunta por los paquetes de bienvenida para tu primer mes.' }
  ];
  const ACT = [
    ['calendar', 'Visita agendada', 'Penthouse con piscina privada · vie 11 dic, 10:00 AM', 'Hace 2 días', 'MX-SCR-306'],
    ['heart', 'Propiedad guardada', 'Residencia frente a la laguna · Vista Cana', 'Hace 5 días', 'MX-SCR-302'],
    ['search', 'Búsqueda guardada', 'Casas en Punta Cana · hasta US$450,000', 'Hace 1 semana', 'MX-SCR-305'],
    ['chat', 'Mensaje de tu Concierge', 'Te compartió 3 opciones nuevas en Bávaro', 'Hace 1 semana', 'MX-SCR-308'],
    ['user', 'Cuenta creada', 'Bienvenido a MOVE IN', 'Hace 2 semanas', 'MX-SCR-312']
  ];
  MXP['MX-SCR-307'] = () => {
    const p = C.prop('MI-DO-030') || {}, cur = 1; let sel = cur, more = false;
    const stepper = () => `<div class="cu-steps" role="tablist" aria-label="Etapas de tu Journey">${STG.map((s, i) => `<button class="cu-step ${i < cur ? 'done' : ''} ${i === 0 ? 'cur' : ''} ${i === cur ? 'next' : ''} ${i === sel ? 'sel' : ''}" role="tab" aria-selected="${i === sel}" data-st="${i}"><span class="cu-dot">${ic(s.ic)}</span><b>${s.n}</b><small class="${i <= cur ? 'hl' : ''}">${s.s}</small></button>`).join('')}</div>`;
    const nextCard = () => { const s = STG[sel]; return `<section class="cu-jcard"><h2>${sel === cur ? 'Tu siguiente paso' : sel < cur ? 'Etapa actual' : 'Etapa ' + (sel + 1) + ' de 7'}</h2>
      <div class="cu-next"><a class="cu-next-img" href="MX-SCR-107.html?id=${p.id}"><img src="${C.photo(p, 0)}" alt="${esc(p.titulo || '')}"></a>
      <div class="cu-next-b"><small class="cu-eb">${s.eb}</small><h3>${s.t}</h3><p>${s.d}</p><p class="cu-pl">${ic('pin')}<span><b>${esc(p.titulo || '')}</b><br>${esc(p.zona || '')}, ${esc(p.paisNombre || '')}</span></p>
        <button class="btn btn-primary cu-cta" data-go="${s.b[1]}">${ic(sel === 1 ? 'calendar' : 'right')}${s.b[0]}</button><button class="btn btn-outline cu-cta2" data-go="MX-SCR-308">${ic('chat')}Hablar con mi Concierge</button></div></div>
      <div class="cu-tip"><span class="cu-tip-i">${ic('bulb')}</span><div><b>Consejo de tu Concierge</b><p>${s.tip}</p></div></div></section>`; };
    const sums = [['search', 'Propiedades vistas', 8, 'MX-SCR-103', 'r'], ['heart', 'Propiedades guardadas', C.savedList().length, 'MX-SCR-302', 'r'], ['calendar', 'Visitas agendadas', 1, 'MX-SCR-306', 'o'], ['docok', 'Ofertas realizadas', 0, 'MX-SCR-308', 'v'], ['key', 'Cierres completados', 0, 'MX-SCR-308', 'b']];
    const act = () => `<section class="cu-jcard cu-acts"><h2>Actividad reciente</h2><ul class="cu-tl">${ACT.slice(0, more ? 5 : 2).map(a => `<li><span class="cu-tl-i">${ic(a[0])}</span><a href="${a[4]}.html"><b>${a[1]}</b><small>${a[2]}</small></a><time>${a[3]}</time>${ic('right', 'cu-chev')}</li>`).join('')}</ul><button class="cu-link cu-all" data-all>${more ? 'Ver menos' : 'Ver toda la actividad'} ${ic(more ? 'down' : 'down', more ? 'flip' : '')}</button></section>`;
    C.shell({
      title: 'Mi Journey', sub: 'Sigue el progreso de tu camino para encontrar tu propiedad ideal.', skeleton: 'journey', cls: 'cu-journey',
      empty: { i: 'route', t: 'Tu Journey empieza con tu primera búsqueda', d: 'Cuando guardes propiedades y agendes visitas, verás aquí en qué etapa vas y cuál es el siguiente paso.', cta: C.btn('Buscar propiedades', { cls: 'btn-primary', go: 'MX-SCR-102' }) },
      body: () => `<section class="cu-jcard cu-stepcard" id="cu-stepper">${stepper()}</section>
        <div class="cu-jgrid"><div id="cu-nextw">${nextCard()}</div>
        <section class="cu-jcard"><h2>Resumen de tu Journey</h2><ul class="cu-sum">${sums.map(s => `<li><a href="${s[3]}.html"><span class="cu-sum-i ${s[4]}">${ic(s[0])}</span><span>${s[1]}</span><b>${s[2]}</b></a></li>`).join('')}</ul>
        <div class="cu-hands"><span>${ic('shield')}</span><div><b>Estás en buenas manos</b><p>Tu Concierge y nuestro equipo están contigo en cada paso del proceso.</p></div></div></section></div>
        <div id="cu-actw">${act()}</div>`,
      after: () => {
        $('#cu-stepper').addEventListener('click', e => { const n = e.target.closest('[data-st]'); if (!n) return; sel = +n.dataset.st; $('#cu-stepper').innerHTML = stepper(); $('#cu-nextw').innerHTML = nextCard(); });
        $('#cu-actw').addEventListener('click', e => { if (e.target.closest('[data-all]')) { more = !more; $('#cu-actw').innerHTML = act(); } });
      }
    });
  };
})(window.CU);

/* =====================================================================
   301 Dashboard · 303 Colecciones · 304 Detalle de colección · 305 Búsquedas y alertas
   ===================================================================== */
(function (C) {
  const { $, $$, ic, esc, say } = C;
  /* Diálogo propio con callback (misma estructura/estilos que K.modal) */
  C.dialog = cfg => {
    const K = window.K || window.MXK; if (K && K.close) K.close();
    const m = document.createElement('div'); m.className = 'mx-modal cu-dlg' + (cfg.side ? ' side' : '');
    m.innerHTML = `<div class="mx-modal-bg" data-close></div><div class="mx-dialog" role="dialog" aria-modal="true" aria-label="${esc(cfg.title)}"><div class="mx-dialog-h"><h2>${cfg.title}</h2><button class="btn btn-ghost btn-sm" data-close aria-label="Cerrar">${ic('x')}</button></div><div class="mx-dialog-b">${cfg.body}</div><div class="mx-dialog-f">${cfg.noCancel ? '' : '<button class="btn btn-outline" data-close>Cancelar</button>'}${cfg.ok ? `<button class="btn ${cfg.danger ? 'btn-danger cu-danger' : 'btn-primary'}" data-ok ${cfg.okOff ? 'disabled' : ''}>${cfg.ok}</button>` : ''}</div></div>`;
    document.body.append(m); document.body.classList.add('mx-lock');
    const close = () => { m.remove(); document.body.classList.remove('mx-lock'); };
    m.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); else if (e.target.closest('[data-ok]')) { if (document.querySelector('.cu-offmode')) { say('Sin conexión · acción en cola'); close(); return; } if (cfg.validate !== false && !C.validate(m)) return; if (!cfg.onOk || cfg.onOk(m) !== false) close(); } });
    m.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    const f = $('input,select,textarea,button', m.querySelector('.mx-dialog-b')) || $('[data-ok]', m); if (f) f.focus();
    return m;
  };
  C.cols = () => { try { const a = JSON.parse(localStorage.getItem('cu-cols')); if (Array.isArray(a)) return a; } catch (e) { } return C.COLS.map(c => ({ ...c, ids: c.ids.slice() })); };
  C.setCols = a => localStorage.setItem('cu-cols', JSON.stringify(a));
  const mosaic = c => { const ps = c.ids.map(C.prop).filter(Boolean).slice(0, 4); return `<div class="cu-mos m${Math.max(1, ps.length)}">${ps.map(p => `<img src="${C.photo(p, 0)}" alt="" loading="lazy">`).join('') || `<div class="cu-mos-e">${ic('folder')}</div>`}</div>`; };
  const avs = n => n ? `<span class="cu-avs">${['AM', 'JR', 'LC'].slice(0, n).map(x => `<i>${x}</i>`).join('')}</span><small>Compartida con ${n}</small>` : `<small>${ic('lock')} Privada</small>`;
  const newColField = (v = '') => `${C.fld('Nombre de la colección', 'cname', { req: 1, min: 3, val: v, ph: 'Ej. Opciones para mudarme en marzo' })}<div class="cu-f"><label for="f-cdesc">Descripción (opcional)</label><div class="cu-inp"><input id="f-cdesc" name="cdesc" placeholder="Para qué la usarás"></div></div>`;

  /* ---------- 301 · Dashboard ---------- */
  MXP['MX-SCR-301'] = () => {
    const rec = ['MI-DO-029', 'MI-DO-034', 'MI-1001'].map(C.prop).filter(Boolean), v = C.prop('MI-DO-030') || {};
    const kp = [['heart', 'Propiedades guardadas', C.savedList().length, '+3 esta semana', 'MX-SCR-302'], ['calendar', 'Visita próxima', 1, 'vie 11 dic · 10:00', 'MX-SCR-306'], ['bell', 'Alertas activas', 3, '2 coincidencias nuevas', 'MX-SCR-305'], ['chat', 'Mensajes sin leer', 2, 'de tu Concierge', 'MX-SCR-308']];
    C.shell({
      title: 'Hola, bienvenido de nuevo', sub: 'Esto es lo que pasa con tu búsqueda hoy.', skeleton: 'dash', cls: 'cu-dash',
      actions: C.btn('Buscar propiedades', { cls: 'btn-primary', go: 'MX-SCR-102', ic: 'search' }),
      empty: { i: 'home', t: 'Empieza tu búsqueda', d: 'Guarda propiedades, agenda visitas y habla con tu Concierge desde aquí. Tu actividad aparecerá en este dashboard.', cta: C.btn('Explorar propiedades', { cls: 'btn-primary', go: 'MX-SCR-102' }) },
      body: () => `<div class="cu-kpis">${kp.map(k => `<a class="cu-kpi" href="${k[4]}.html"><span class="cu-kpi-i">${ic(k[0])}</span><span><small>${k[1]}</small><b>${k[2]}</b><em>${k[3]}</em></span></a>`).join('')}</div>
      <div class="cu-dgrid"><section class="cu-jcard"><h2>Tu Journey</h2><div class="cu-mini"><div class="cu-mini-t"><b>Etapa 2 de 7 · Visita</b><a class="cu-link" href="MX-SCR-307.html">Ver Mi Journey</a></div><div class="cu-prog" role="progressbar" aria-valuenow="29" aria-valuemin="0" aria-valuemax="100"><i style="width:29%"></i></div>
        <div class="cu-mini-s"><span class="done">${ic('check')}Búsqueda</span><span class="cur">${ic('calendar')}Visita</span><span>Decisión</span><span>Oferta</span><span>Documentación</span><span>Closing</span><span>Care</span></div></div>
        <div class="cu-todo"><span class="cu-tip-i">${ic('calendar')}</span><div><b>Siguiente paso: agenda tu visita</b><p>Tu Concierge ya tiene horarios disponibles para ${esc(v.titulo || 'tu propiedad favorita')}.</p></div><button class="btn btn-primary btn-sm" data-go="MX-SCR-113">Agendar visita</button></div></section>
      <section class="cu-jcard"><h2>Próxima visita</h2><div class="cu-visit"><div class="cu-vdate"><small>DIC</small><b>11</b><small>vie</small></div><div><b>${esc(v.titulo || '')}</b><p>${esc(v.zona || '')} · 10:00 AM · con tu Concierge</p><span class="badge ok">Confirmada</span></div></div>
        <div class="cu-vact"><button class="btn btn-outline btn-sm" data-go="MX-SCR-306" data-w>Reprogramar</button><button class="btn btn-outline btn-sm" data-toast="Abrimos la ubicación en tu app de mapas">${ic('pin')}Cómo llegar</button><button class="btn btn-ghost btn-sm" data-go="MX-SCR-306">Ver visitas y citas</button></div></section></div>
      <section class="cu-jcard cu-recs"><div class="cu-sech"><h2>Recomendadas para ti</h2><a class="cu-link" href="MX-SCR-103.html">Ver más propiedades</a></div><div class="cu-grid">${rec.map(p => C.card(p, { noHeart: 1 })).join('')}</div></section>
      <div class="cu-dgrid3"><section class="cu-jcard"><div class="cu-sech"><h2>Mensajes recientes</h2><a class="cu-link" href="MX-SCR-308.html">Abrir</a></div>
        ${[['Te comparto el plano de la unidad 402 y los costos de mantenimiento.', 'hace 12 min', 1], ['Confirmada tu visita del viernes a las 10:00.', 'ayer', 1], ['¿Quieres que agendemos también la segunda propiedad?', 'hace 3 días', 0]].map(m => `<a class="cu-li" href="MX-SCR-308.html"><span class="cu-av">PC</span><span><b>Property Concierge ${m[2] ? '<i class="cu-un"></i>' : ''}</b><small>${m[0]}</small></span><time>${m[1]}</time></a>`).join('')}</section>
      <section class="cu-jcard"><div class="cu-sech"><h2>Búsquedas con novedades</h2><a class="cu-link" href="MX-SCR-305.html">Ver todas</a></div>
        ${[['Casas en Punta Cana hasta US$450,000', 3], ['Rentas amuebladas en Condesa', 1]].map(s => `<a class="cu-li" href="MX-SCR-305.html"><span class="cu-sum-i r">${ic('search')}</span><span><b>${s[0]}</b><small>${s[1]} propiedades nuevas</small></span>${ic('right', 'cu-chev')}</a>`).join('')}</section>
      <section class="cu-jcard"><div class="cu-sech"><h2>Mis colecciones</h2><a class="cu-link" href="MX-SCR-303.html">Ver todas</a></div>
        ${C.cols().slice(0, 3).map(c => `<a class="cu-li" href="MX-SCR-304.html?id=${c.id}"><span class="cu-sum-i b">${ic('folder')}</span><span><b>${esc(c.n)}</b><small>${c.ids.length} propiedades</small></span>${ic('right', 'cu-chev')}</a>`).join('')}</section></div>`
    });
  };

  /* ---------- 303 · Mis colecciones ---------- */
  MXP['MX-SCR-303'] = () => {
    let cols = C.cols();
    const body = () => cols.length ? `<div class="cu-grid cu-cols">${cols.map(c => `<article class="cu-col" data-c="${c.id}"><a href="MX-SCR-304.html?id=${c.id}" class="cu-col-img" aria-label="Abrir ${esc(c.n)}">${mosaic(c)}</a>
      <div class="cu-col-b"><a href="MX-SCR-304.html?id=${c.id}"><h3>${esc(c.n)}</h3></a><p>${esc(c.d || '')}</p><div class="cu-col-m"><span>${c.ids.length} propiedades · ${c.upd || 'hoy'}</span></div><div class="cu-col-s">${avs(c.share)}</div>
      <div class="cu-col-a"><button class="btn btn-ghost btn-sm" data-share="${c.id}">${ic('share')}Compartir</button><button class="btn btn-ghost btn-sm" data-ren="${c.id}" aria-label="Renombrar ${esc(c.n)}">${ic('edit')}</button><button class="btn btn-ghost btn-sm" data-del="${c.id}" aria-label="Eliminar ${esc(c.n)}">${ic('trash')}</button></div></div></article>`).join('')}</div>`
      : C.empty('folder', 'Aún no tienes colecciones', 'Crea una colección para agrupar propiedades, compararlas y compartirlas con quien decide contigo.', C.btn('Crear mi primera colección', { cls: 'btn-primary', modal: '', ic: 'plus' }).replace('data-modal=""', 'data-new'));
    C.shell({
      title: 'Mi colección', sub: 'Agrupa propiedades para compararlas o compartirlas.', skeleton: 'cards', active: 'MX-SCR-303',
      actions: `<button class="btn btn-primary" data-new data-w>${ic('plus')}Nueva colección</button>`,
      empty: { i: 'folder', t: 'Aún no tienes colecciones', d: 'Crea una colección para agrupar propiedades, compararlas y compartirlas con quien decide contigo.', cta: C.btn('Ir a propiedades guardadas', { cls: 'btn-primary', go: 'MX-SCR-302' }) },
      body: () => `<div id="cu-cols">${body()}</div>`,
      after: () => {
        const root = $('#cu-cols'), draw = () => { root.innerHTML = body(); };
        document.querySelector('.cu-main').addEventListener('click', e => {
          let n;
          if (e.target.closest('[data-new]')) C.dialog({ title: 'Nueva colección', body: newColField(), ok: 'Crear colección', onOk: m => { cols.unshift({ id: 'c' + Date.now(), n: $('[name=cname]', m).value.trim(), d: $('[name=cdesc]', m).value.trim(), ids: [], share: 0, upd: 'ahora' }); C.setCols(cols); draw(); say('Colección creada'); } });
          else if ((n = e.target.closest('[data-ren]'))) { const c = cols.find(x => x.id === n.dataset.ren); C.dialog({ title: 'Renombrar colección', body: newColField(c.n), ok: 'Guardar', onOk: m => { c.n = $('[name=cname]', m).value.trim(); C.setCols(cols); draw(); say('Nombre actualizado'); } }); }
          else if ((n = e.target.closest('[data-del]'))) { const c = cols.find(x => x.id === n.dataset.del); C.dialog({ title: '¿Eliminar colección?', body: `<p>Se eliminará <b>${esc(c.n)}</b>. Las ${c.ids.length} propiedades siguen en tus guardadas y quienes la veían perderán el acceso.</p>`, ok: 'Eliminar colección', danger: 1, validate: false, onOk: () => { cols = cols.filter(x => x.id !== c.id); C.setCols(cols); draw(); say('Colección eliminada'); } }); }
          else if ((n = e.target.closest('[data-share]'))) C.shareDlg(cols.find(x => x.id === n.dataset.share));
        });
      }
    });
  };
  C.shareDlg = c => C.dialog({
    title: `Compartir «${esc(c.n)}»`, ok: 'Enviar invitación',
    body: `<div class="cu-share"><div class="cu-f"><label>Enlace para ver la colección</label><div class="cu-copy"><input readonly value="https://movein.ejemplo.com/c/${c.id}-x7k2" aria-label="Enlace"><button class="btn btn-outline btn-sm" type="button" data-toast="Enlace copiado al portapapeles">${ic('link')}Copiar</button></div><small class="cu-hint">Quien tenga el enlace puede ver, pero no editar.</small></div>
      ${C.fld('Invitar por correo', 'invmail', { type: 'email', kind: 'email', req: 1, ph: 'contacto@ejemplo.com', ic: 'mail' })}<div class="cu-f"><label for="f-perm">Permiso</label><div class="cu-inp"><select id="f-perm" style="padding-left:14px;height:46px;width:100%;border:1px solid var(--input);border-radius:12px"><option>Puede ver</option><option>Puede comentar</option><option>Puede editar</option></select></div></div>
      <div class="cu-ppl"><b>Tienen acceso</b>${c.share ? ['AM', 'JR'].slice(0, c.share).map((x, i) => `<div><span class="cu-av">${x}</span><span>${['Persona invitada A', 'Persona invitada B'][i]}<small>${['Puede comentar', 'Puede ver'][i]}</small></span></div>`).join('') : '<small class="cu-hint">Solo tú. Invita a alguien para decidir en conjunto.</small>'}</div></div>`,
    onOk: () => say('Invitación enviada a contacto@ejemplo.com')
  });

  /* ---------- 304 · Detalle de colección ---------- */
  MXP['MX-SCR-304'] = () => {
    let cols = C.cols(); const id = new URLSearchParams(location.search).get('id') || 'c1'; let c = cols.find(x => x.id === id) || cols[0] || { id: 'c1', n: 'Colección', ids: [], share: 0 };
    const ps = () => c.ids.map(C.prop).filter(Boolean);
    const body = () => { const a = ps(); const rm = p => `<div class="cu-card-act"><button class="btn btn-ghost btn-sm" data-rm="${p.id}" data-w>${ic('x')}Quitar de la colección</button></div>`;
      if (!a.length) return C.empty('folder', 'Esta colección está vacía', 'Agrega propiedades desde tus guardadas para compararlas y compartirlas.', C.btn('Ir a guardadas', { cls: 'btn-primary', go: 'MX-SCR-302' }));
      const avg = Math.round(a.reduce((s, p) => s + p.score, 0) / a.length);
      return `<div class="cu-strip"><span><small>Propiedades</small><b>${a.length}</b></span><span><small>MOVE IN Score promedio</small><b>${avg}</b></span><span><small>Colaboradores</small><b>${c.share + 1}</b></span><span><small>Última actualización</small><b>${c.upd || 'hoy'}</b></span></div>
      <div class="cu-grid">${a.map(p => C.card(p, { noHeart: 1, extra: rm(p) })).join('')}</div>
      <div class="cu-dgrid3 cu-notes"><section class="cu-jcard" style="grid-column:span 2"><h2>Notas de la colección</h2><textarea class="cu-ta" data-notes aria-label="Notas" placeholder="Anota pendientes: preguntas para tu Concierge, presupuesto, zonas…">Preguntar por cuota de mantenimiento y si incluye acceso a la playa.</textarea><small class="cu-hint" id="cu-sv">Se guarda automáticamente.</small></section>
      <section class="cu-jcard"><h2>Comentarios</h2>${c.share ? `<div class="cu-li"><span class="cu-av">AM</span><span><b>Persona invitada A</b><small>Me gusta la segunda, ¿podemos visitarla juntos?</small></span><time>ayer</time></div>` : '<p class="cu-hint">Comparte la colección para recibir comentarios.</p>'}<div class="cu-copy" style="margin-top:12px"><input placeholder="Escribe un comentario" aria-label="Comentario" data-cm><button class="btn btn-primary btn-sm" data-send data-w>Enviar</button></div></section></div>`; };
    C.shell({
      title: c.n, sub: c.d || 'Propiedades de esta colección y quién puede verla.', skeleton: 'cards', active: 'MX-SCR-303',
      actions: `<button class="btn btn-outline" data-go="MX-SCR-115">${ic('swap')}Comparar</button><button class="btn btn-outline" data-ren data-w>${ic('edit')}Editar</button><button class="btn btn-primary" data-share>${ic('share')}Compartir</button>`,
      empty: { i: 'folder', t: 'Esta colección está vacía', d: 'Agrega propiedades desde tus guardadas para compararlas y compartirlas.', cta: C.btn('Ir a guardadas', { cls: 'btn-primary', go: 'MX-SCR-302' }) },
      body: () => `<a class="cu-back" href="MX-SCR-303.html">${ic('left')} Mis colecciones</a><div id="cu-det">${body()}</div>`,
      after: () => {
        const root = $('#cu-det'), main = $('.cu-main');
        main.addEventListener('click', e => {
          let n;
          if (e.target.closest('.cu-head [data-share]')) C.shareDlg(c);
          else if (e.target.closest('.cu-head [data-ren]')) C.dialog({ title: 'Editar colección', body: `${C.fld('Nombre', 'cname', { req: 1, min: 3, val: c.n })}`, ok: 'Guardar', onOk: m => { c.n = $('[name=cname]', m).value.trim(); C.setCols(cols); $('.cu-head h1').textContent = c.n; say('Colección actualizada'); } });
          else if ((n = e.target.closest('[data-rm]'))) { c.ids = c.ids.filter(x => x !== n.dataset.rm); C.setCols(cols); root.innerHTML = body(); say('Propiedad quitada de la colección'); }
          else if (e.target.closest('[data-send]')) { const i = $('[data-cm]'); if (!i.value.trim()) { i.focus(); return; } i.value = ''; say('Comentario enviado'); }
        });
        main.addEventListener('input', e => { if (e.target.matches('[data-notes]')) { const s = $('#cu-sv'); s.textContent = 'Guardando…'; clearTimeout(C._t); C._t = setTimeout(() => s && (s.textContent = 'Guardado hace un momento'), 700); } });
      }
    });
  };

  /* ---------- 305 · Búsquedas guardadas y alertas ---------- */
  const SRCH = [
    { id: 's1', n: 'Casas en Punta Cana hasta US$450,000', ch: ['Comprar', 'Casa', '3+ recámaras', 'Punta Cana', '≤ US$450 mil'], r: 7, nw: 3, f: 'Inmediata', on: 1, q: '?pais=DO&tipo=venta', p: 'MI-DO-030' },
    { id: 's2', n: 'Departamentos en Polanco menores a $6M', ch: ['Comprar', 'Departamento', '1–2 recámaras', 'Polanco', '≤ $6 M MXN'], r: 24, nw: 0, f: 'Diaria', on: 1, q: '?pais=MX&tipo=venta', p: 'MI-1001' },
    { id: 's3', n: 'Rentas amuebladas en Condesa', ch: ['Rentar', 'Amueblado', 'Condesa', '≤ $30 mil /mes'], r: 11, nw: 1, f: 'Semanal', on: 1, q: '?pais=MX&tipo=renta', p: 'MI-1002' },
    { id: 's4', n: 'Villas con piscina en Bávaro', ch: ['Comprar', 'Villa', 'Piscina', 'Bávaro'], r: 5, nw: 0, f: 'Semanal', on: 0, q: '?pais=DO&tipo=venta', p: 'MI-DO-034' }
  ];
  MXP['MX-SCR-305'] = () => {
    let list = SRCH.map(s => ({ ...s }));
    const row = s => { const p = C.prop(s.p); return `<article class="cu-srch ${s.on ? '' : 'off'}" data-s="${s.id}"><a class="cu-srch-img" href="MX-SCR-103.html${s.q}" aria-label="Ver resultados"><img src="${p ? C.photo(p, 0) : ''}" alt=""></a>
      <div class="cu-srch-b"><div class="cu-srch-t"><h3>${esc(s.n)}</h3>${s.nw ? `<span class="badge cu-new-b">${s.nw} nueva${s.nw > 1 ? 's' : ''}</span>` : ''}${s.on ? '' : '<span class="badge">Pausada</span>'}</div>
      <div class="cu-chips">${s.ch.map(x => `<span>${esc(x)}</span>`).join('')}</div><p class="cu-srch-m">${s.r} resultados · Alerta ${s.on ? s.f.toLowerCase() : 'desactivada'}</p></div>
      <div class="cu-srch-c"><label class="cu-sw"><input type="checkbox" role="switch" data-sw ${s.on ? 'checked' : ''} aria-label="Alertas de ${esc(s.n)}"><i></i><span>${s.on ? 'Alertas activas' : 'Alertas pausadas'}</span></label>
      <label class="cu-sort"><span>Frecuencia:</span><select data-fr aria-label="Frecuencia de aviso">${['Inmediata', 'Diaria', 'Semanal'].map(f => `<option ${f === s.f ? 'selected' : ''}>${f}</option>`).join('')}</select></label>
      <div class="cu-srch-a"><button class="btn btn-primary btn-sm" data-go="MX-SCR-103" data-q="${s.q}">Ver resultados</button><button class="btn btn-ghost btn-sm" data-edit aria-label="Editar búsqueda">${ic('edit')}</button><button class="btn btn-ghost btn-sm" data-del aria-label="Eliminar búsqueda">${ic('trash')}</button></div></div></article>`; };
    const body = () => list.length ? list.map(row).join('') : C.empty('search', 'Aún no tienes búsquedas guardadas', 'Guarda una búsqueda desde el mapa o la lista y te avisaremos cuando aparezcan propiedades nuevas.', C.btn('Buscar propiedades', { cls: 'btn-primary', go: 'MX-SCR-103' }));
    C.shell({
      title: 'Búsquedas guardadas', sub: 'Recibe avisos cuando aparezcan propiedades que coincidan con tu búsqueda.', skeleton: 'list', active: 'MX-SCR-305',
      actions: C.btn('Nueva búsqueda', { cls: 'btn-primary', go: 'MX-SCR-103', ic: 'plus' }),
      empty: { i: 'search', t: 'Aún no tienes búsquedas guardadas', d: 'Guarda una búsqueda desde el mapa o la lista y te avisaremos cuando aparezcan propiedades nuevas.', cta: C.btn('Buscar propiedades', { cls: 'btn-primary', go: 'MX-SCR-103' }) },
      body: () => `<div class="cu-chan">${ic('bell')}<span>Te avisamos por <b>correo</b> y <b>WhatsApp</b>. ${'<a class="cu-lnk" href="MX-SCR-313.html">Cambiar canales</a>'}</span></div><div id="cu-sr">${body()}</div>`,
      after: () => {
        const root = $('#cu-sr'), draw = () => { root.innerHTML = body(); };
        root.addEventListener('change', e => {
          const s = list.find(x => x.id === e.target.closest('[data-s]').dataset.s);
          if (e.target.matches('[data-sw]')) { s.on = e.target.checked ? 1 : 0; draw(); say(s.on ? 'Alertas activadas' : 'Alertas pausadas'); }
          else if (e.target.matches('[data-fr]')) { s.f = e.target.value; draw(); say(`Frecuencia: ${s.f.toLowerCase()}`); }
        });
        root.addEventListener('click', e => {
          const a = e.target.closest('[data-s]'); if (!a) return; const s = list.find(x => x.id === a.dataset.s);
          if (e.target.closest('[data-del]')) C.dialog({ title: '¿Eliminar esta búsqueda?', body: `<p>Dejarás de recibir avisos de <b>${esc(s.n)}</b>. Las propiedades que ya guardaste no se borran.</p>`, ok: 'Eliminar búsqueda', danger: 1, validate: false, onOk: () => { list = list.filter(x => x.id !== s.id); draw(); say('Búsqueda eliminada'); } });
          else if (e.target.closest('[data-edit]')) C.dialog({ title: 'Editar búsqueda', body: `${C.fld('Nombre', 'sn', { req: 1, min: 3, val: s.n })}<div class="cu-f"><label>Criterios</label><div class="cu-chips">${s.ch.map(x => `<span>${esc(x)}</span>`).join('')}</div><small class="cu-hint">Para cambiar zona, precio o tipo, ajusta los filtros en el mapa y vuelve a guardar.</small></div>`, ok: 'Guardar cambios', onOk: m => { s.n = $('[name=sn]', m).value.trim(); draw(); say('Búsqueda actualizada'); } });
        });
      }
    });
  };
})(window.CU);

/* =====================================================================
   310 Documentos · 311 Notificaciones · 312 Mi perfil · 313 Configuración
   ===================================================================== */
(function (C) {
  const { $, $$, ic, esc, say } = C;
  const estBadge = e => `<span class="badge ${{ 'Verificado': 'ok', 'En revisión': 'warn', 'Rechazado': 'error', 'Compartido': 'info' }[e] || ''}">${e}</span>`;

  /* ---------- 310 · Documentos ---------- */
  const DOCS = [
    { id: 'd1', n: 'Identificación oficial (frente y reverso).pdf', t: 'Identificación', f: '28 nov 2026', s: '1.2 MB', e: 'Verificado', k: 'priv' },
    { id: 'd2', n: 'Comprobante de domicilio · noviembre.pdf', t: 'Domicilio', f: '28 nov 2026', s: '640 KB', e: 'Verificado', k: 'priv' },
    { id: 'd3', n: 'Estados de cuenta (3 meses).pdf', t: 'Ingresos', f: '3 dic 2026', s: '2.8 MB', e: 'En revisión', k: 'priv' },
    { id: 'd4', n: 'Constancia de situación fiscal.pdf', t: 'Fiscal', f: '5 dic 2026', s: '410 KB', e: 'Rechazado', k: 'priv', why: 'La constancia tiene más de 3 meses; sube una vigente.' },
    { id: 'd5', n: 'Ficha técnica · Penthouse con piscina privada.pdf', t: 'Propiedad', f: '6 dic 2026', s: '3.4 MB', e: 'Compartido', k: 'comp' },
    { id: 'd6', n: 'Plano de la unidad 402.pdf', t: 'Propiedad', f: '8 dic 2026', s: '1.9 MB', e: 'Compartido', k: 'comp' },
    { id: 'd7', n: 'Modelo de carta oferta.docx', t: 'Oferta', f: '8 dic 2026', s: '86 KB', e: 'Compartido', k: 'comp' }
  ];
  const REQ = [['Identificación oficial', 1], ['Comprobante de domicilio', 1], ['Comprobante de ingresos', 0, 'En revisión'], ['Constancia fiscal', 0, 'Falta vigente'], ['Carta de pre-aprobación (opcional)', 0, 'Opcional']];
  MXP['MX-SCR-310'] = () => {
    let list = DOCS.map(d => ({ ...d })), tab = 'priv', qs = '', ty = '';
    const draw = () => {
      const a = list.filter(d => d.k === tab && (!ty || d.t === ty) && (!qs || d.n.toLowerCase().includes(qs.toLowerCase())));
      $('#cu-dl').innerHTML = a.length ? `<div class="cu-dt" role="table" aria-label="Documentos">${a.map(d => `<div class="cu-dr" role="row" data-d="${d.id}"><span class="cu-dic ${d.e === 'Rechazado' ? 'bad' : ''}">${ic('doc')}</span><div class="cu-dn"><b>${esc(d.n)}</b><small>${d.t} · ${d.s} · ${d.f}</small>${d.why ? `<em>${ic('alert')}${esc(d.why)}</em>` : ''}</div>${estBadge(d.e)}<div class="cu-dact"><button class="btn btn-ghost btn-sm" data-view aria-label="Ver ${esc(d.n)}">${ic('eye')}</button><button class="btn btn-ghost btn-sm" data-dl aria-label="Descargar ${esc(d.n)}">${ic('download')}</button>${d.k === 'priv' ? `<button class="btn btn-ghost btn-sm" data-rm aria-label="Eliminar ${esc(d.n)}" data-w>${ic('trash')}</button>` : ''}</div></div>`).join('')}</div>`
        : C.empty('doc', qs || ty ? 'No encontramos documentos con ese filtro' : (tab === 'priv' ? 'Aún no subes documentos' : 'Tu Concierge aún no comparte archivos'), tab === 'priv' ? 'Sube tu identificación y comprobantes para avanzar más rápido cuando hagas una oferta.' : 'Cuando tu Concierge te envíe planos, fichas o contratos, aparecerán aquí.', tab === 'priv' ? `<button class="btn btn-primary" data-up>${ic('upload')}Subir documento</button>` : '');
      $$('.cu-tabs [data-t]').forEach(b => { const on = b.dataset.t === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    };
    const upDlg = () => C.dialog({
      title: 'Subir documento', ok: 'Subir',
      body: `<div class="cu-drop" id="cu-drop" tabindex="0">${ic('upload')}<b>Arrastra tu archivo aquí</b><small>PDF, JPG o PNG · máximo 10 MB</small><button class="btn btn-outline btn-sm" type="button" data-pick>Elegir archivo</button><input type="file" hidden accept=".pdf,.jpg,.jpeg,.png"><span class="cu-fn" id="cu-fn"></span></div>
      <div class="cu-f"><label for="f-dt">Tipo de documento</label><div class="cu-inp"><select id="f-dt" name="dt" style="padding-left:14px;height:46px;width:100%;border:1px solid var(--input);border-radius:12px">${['Identificación', 'Domicilio', 'Ingresos', 'Fiscal', 'Otro'].map(x => `<option>${x}</option>`).join('')}</select></div></div><p class="cu-hint">${ic('lock')} Solo tú y tu Concierge asignado pueden ver este archivo. Se almacena cifrado.</p>`,
      validate: false,
      onOk: m => { const fn = $('#cu-fn', m).textContent || 'Documento de ejemplo.pdf'; list.unshift({ id: 'u' + Date.now(), n: fn, t: $('[name=dt]', m).value, f: 'hoy', s: '1.0 MB', e: 'En revisión', k: 'priv' }); tab = 'priv'; draw(); say('Documento subido · lo revisaremos en 24 h'); }
    });
    C.shell({
      title: 'Documentos', sub: 'Tus documentos privados y los que tu Concierge comparte contigo.', skeleton: 'list', actions: `<button class="btn btn-primary" data-up data-w>${ic('upload')}Subir documento</button>`,
      empty: { i: 'doc', t: 'Aún no tienes documentos', d: 'Sube tu identificación y comprobantes para avanzar más rápido cuando hagas una oferta. Solo tú y tu Concierge pueden verlos.', cta: `<button class="btn btn-primary" onclick="location.search=''">Ver demostración con datos</button>` },
      body: () => `<p class="cu-intro">${ic('lock')}<span><b>Privados:</b> solo tú y tu Concierge asignado. <b>Compartidos:</b> archivos que tu Concierge te envía; solo puedes verlos y descargarlos.</span></p>
      <div class="cu-reqs"><div class="cu-req-h"><b>Para tu oferta</b><span>2 de 4 requeridos completos</span></div><div class="cu-prog"><i style="width:50%"></i></div><ul>${REQ.map(r => `<li class="${r[1] ? 'ok' : ''}">${ic(r[1] ? 'check2' : 'clock')}<span>${r[0]}</span>${r[1] ? '' : `<small>${r[2]}</small>`}</li>`).join('')}</ul></div>
      <div class="cu-bar"><div class="cu-tabs" role="tablist"><button role="tab" data-t="priv" class="on" aria-selected="true">Privados (4)</button><button role="tab" data-t="comp" aria-selected="false">Compartidos (3)</button></div>
      <div class="cu-ctl"><label class="cu-sort"><span>Tipo:</span><select data-ty aria-label="Filtrar por tipo"><option value="">Todos</option>${['Identificación', 'Domicilio', 'Ingresos', 'Fiscal', 'Propiedad', 'Oferta'].map(x => `<option>${x}</option>`).join('')}</select></label><div class="cu-search">${ic('search')}<input type="search" placeholder="Buscar documento" aria-label="Buscar documento" data-q></div></div></div><div id="cu-dl"></div>`,
      after: () => {
        draw(); const main = $('.cu-main');
        main.addEventListener('click', e => {
          let n; const row = e.target.closest('[data-d]'), d = row && list.find(x => x.id === row.dataset.d);
          if ((n = e.target.closest('[data-t]'))) { tab = n.dataset.t; draw(); }
          else if (e.target.closest('[data-up]')) { upDlg(); setTimeout(() => { const dz = $('#cu-drop'); if (!dz) return; const fi = $('input[type=file]', dz), show = f => { $('#cu-fn').textContent = f ? f.name : ''; }; $('[data-pick]', dz).onclick = () => fi.click(); fi.onchange = () => show(fi.files[0]); dz.ondragover = ev => { ev.preventDefault(); dz.classList.add('over'); }; dz.ondragleave = () => dz.classList.remove('over'); dz.ondrop = ev => { ev.preventDefault(); dz.classList.remove('over'); show(ev.dataTransfer.files[0]); }; }, 0); }
          else if (d && e.target.closest('[data-view]')) say(`Abrimos «${d.n}» en el visor`);
          else if (d && e.target.closest('[data-dl]')) say(`Descargando «${d.n}»`);
          else if (d && e.target.closest('[data-rm]')) C.dialog({ title: '¿Eliminar documento?', body: `<p>Se eliminará <b>${esc(d.n)}</b> de forma permanente. Tu Concierge dejará de verlo.</p>`, ok: 'Eliminar', danger: 1, validate: false, onOk: () => { list = list.filter(x => x.id !== d.id); draw(); say('Documento eliminado'); } });
        });
        main.addEventListener('change', e => { if (e.target.matches('[data-ty]')) { ty = e.target.value; draw(); } });
        main.addEventListener('input', e => { if (e.target.matches('[data-q]')) { qs = e.target.value; draw(); } });
      }
    });
  };

  /* ---------- 311 · Notificaciones ---------- */
  const NOT = [
    { id: 'n1', g: 'Hoy', k: 'msg', i: 'chat', t: 'Tu Property Concierge te escribió', d: 'Te comparto el plano de la unidad 402 y los costos de mantenimiento.', h: 'hace 12 min', u: 1, go: 'MX-SCR-308' },
    { id: 'n2', g: 'Hoy', k: 'alt', i: 'search', t: '3 propiedades nuevas en tu búsqueda', d: 'Casas en Punta Cana hasta US$450,000.', h: 'hace 1 h', u: 1, go: 'MX-SCR-305' },
    { id: 'n3', g: 'Hoy', k: 'vis', i: 'calendar', t: 'Tu visita es en 2 días', d: 'Penthouse con piscina privada · vie 11 dic, 10:00 AM.', h: 'hace 3 h', u: 1, go: 'MX-SCR-306' },
    { id: 'n4', g: 'Ayer', k: 'vis', i: 'check2', t: 'Visita confirmada', d: 'Tu Concierge confirmó el horario con el propietario.', h: 'ayer, 17:40', u: 0, go: 'MX-SCR-306' },
    { id: 'n5', g: 'Ayer', k: 'alt', i: 'tag', t: 'Bajó de precio una propiedad guardada', d: 'Luz de mañana en Polanco · −8 % respecto al precio anterior.', h: 'ayer, 09:15', u: 0, go: 'MX-SCR-107.html?id=MI-1001' },
    { id: 'n6', g: 'Esta semana', k: 'msg', i: 'docok', t: 'Documento verificado', d: 'Tu identificación oficial fue verificada por el equipo.', h: 'lun 7 dic', u: 0, go: 'MX-SCR-310' },
    { id: 'n7', g: 'Esta semana', k: 'alt', i: 'sparkle', t: 'Nuevo en MOVE IN Select', d: 'Descubre propiedades verificadas en Punta Cana.', h: 'dom 6 dic', u: 0, go: 'MX-SCR-102' }
  ];
  MXP['MX-SCR-311'] = () => {
    let list = NOT.map(n => ({ ...n })), tab = 'all';
    const sync = () => { const n = list.filter(x => x.u).length; localStorage.setItem('cu-unread', n); const b = $('.cu-bell'); if (b) { const d = $('i', b); if (n && !d) b.insertAdjacentHTML('beforeend', '<i></i>'); if (!n && d) d.remove(); b.setAttribute('aria-label', 'Notificaciones' + (n ? ', ' + n + ' sin leer' : '')); } return n; };
    const draw = () => {
      const un = sync(), f = list.filter(n => tab === 'all' || (tab === 'un' ? n.u : n.k === tab));
      const tabs = [['all', 'Todas'], ['un', `Sin leer${un ? ' (' + un + ')' : ''}`], ['msg', 'Mensajes'], ['vis', 'Visitas'], ['alt', 'Alertas']];
      $('#cu-nt').innerHTML = `<div class="cu-bar"><div class="cu-tabs" role="tablist">${tabs.map(t => `<button role="tab" data-t="${t[0]}" class="${tab === t[0] ? 'on' : ''}" aria-selected="${tab === t[0]}">${t[1]}</button>`).join('')}</div><div class="cu-ctl"><button class="btn btn-outline btn-sm" data-all ${un ? '' : 'disabled'} data-w>${ic('check')}Marcar todas como leídas</button></div></div>` +
        (f.length ? ['Hoy', 'Ayer', 'Esta semana'].map(g => { const a = f.filter(n => n.g === g); return a.length ? `<h2 class="cu-grp">${g}</h2><ul class="cu-nl-list">${a.map(n => `<li class="cu-n ${n.u ? 'un' : ''}" data-n="${n.id}"><a class="cu-n-main" href="${n.go.includes('.') ? n.go : n.go + '.html'}"><span class="cu-n-i">${ic(n.i)}</span><span class="cu-n-t"><b>${n.t}</b><small>${n.d}</small></span><time>${n.h}</time>${n.u ? '<i class="cu-un" aria-label="Sin leer"></i>' : ''}</a><button class="btn btn-ghost btn-sm" data-tg aria-label="${n.u ? 'Marcar como leída' : 'Marcar como no leída'}" title="${n.u ? 'Marcar como leída' : 'Marcar como no leída'}" data-w>${ic(n.u ? 'check' : 'dots')}</button></li>`).join('')}</ul>` : ''; }).join('') : C.empty('bell', tab === 'un' ? 'Estás al día' : 'No hay notificaciones aquí', tab === 'un' ? 'No tienes notificaciones sin leer.' : 'Cuando haya novedades de tu Concierge, visitas o alertas, las verás en esta lista.', ''));
    };
    C.shell({
      title: 'Notificaciones', sub: 'Avisos de mensajes, visitas y alertas.', skeleton: 'list', active: 'MX-SCR-311',
      actions: C.btn('Configurar avisos', { go: 'MX-SCR-313', ic: 'sliders' }),
      empty: { i: 'bell', t: 'Aún no tienes notificaciones', d: 'Cuando haya novedades de tu Concierge, tus visitas o tus alertas de búsqueda, las verás aquí.', cta: C.btn('Configurar avisos', { cls: 'btn-primary', go: 'MX-SCR-313' }) },
      body: () => `<p class="cu-intro">${ic('info')}<span>Las notificaciones sin leer aparecen primero, agrupadas por fecha.</span></p><div id="cu-nt"></div>`,
      after: () => {
        draw();
        $('#cu-nt').addEventListener('click', e => {
          let n; if ((n = e.target.closest('[data-t]'))) { tab = n.dataset.t; draw(); }
          else if (e.target.closest('[data-all]')) { list.forEach(x => x.u = 0); draw(); say('Marcaste todo como leído'); }
          else if ((n = e.target.closest('[data-tg]'))) { const x = list.find(y => y.id === n.closest('[data-n]').dataset.n); x.u = x.u ? 0 : 1; draw(); }
          else if ((n = e.target.closest('.cu-n-main'))) { const x = list.find(y => y.id === n.closest('[data-n]').dataset.n); x.u = 0; sync(); }
        });
      }
    });
  };

  /* ---------- 312 · Mi perfil ---------- */
  MXP['MX-SCR-312'] = () => {
    const chip = (a, on) => a.map(x => `<button type="button" class="${on.includes(x) ? 'on' : ''}" data-chip>${x}</button>`).join('');
    C.shell({
      title: 'Mi perfil', sub: 'Tus datos de contacto y preferencias de búsqueda.', skeleton: 'form',
      empty: { i: 'user', t: 'Completa tu perfil', d: 'Agrega tus datos y preferencias para recibir mejores recomendaciones de tu Concierge.', cta: `<button class="btn btn-primary" onclick="location.search=''">Completar perfil</button>` },
      body: () => `<p class="cu-intro">${ic('info')}<span>Los datos mostrados son de ejemplo; se guardan solo al pulsar «Guardar cambios».</span></p>
      <form id="cu-pf" novalidate class="cu-pgrid"><aside class="cu-pside"><div class="cu-bigav" aria-hidden="true">CE</div><b>Cliente de Ejemplo</b><small>Miembro desde nov 2026</small><button class="btn btn-outline btn-sm" type="button" data-toast="Elige una foto de tu equipo (demostración)" data-w>${ic('camera')}Cambiar foto</button>
        <ul class="cu-ver"><li class="ok">${ic('check2')}Correo verificado</li><li>${ic('clock')}Teléfono sin verificar <button class="cu-link" type="button" data-toast="Enviamos un código por SMS al +52 55 0000 0000" data-w>Verificar</button></li><li class="ok">${ic('check2')}Identidad en revisión</li></ul></aside>
      <div class="cu-pmain"><section class="cu-jcard"><h2>Datos personales</h2><div class="cu-2f">${C.fld('Nombre', 'nombre', { req: 1, min: 2, val: 'Cliente' })}${C.fld('Apellido', 'apellido', { req: 1, min: 2, val: 'de Ejemplo' })}</div>
        ${C.fld('Correo electrónico', 'email', { type: 'email', kind: 'email', req: 1, val: 'contacto@ejemplo.com', ic: 'mail' })}${C.fld('Teléfono', 'tel', { type: 'tel', kind: 'tel', val: '+52 55 0000 0000', ic: 'phone', hint: 'Solo para coordinar visitas.' })}
        <div class="cu-f"><label for="f-pais">País de residencia</label><div class="cu-inp"><select id="f-pais" style="padding-left:14px;height:46px;width:100%;border:1px solid var(--input);border-radius:12px"><option>México</option><option>República Dominicana</option><option>Estados Unidos</option><option>Otro</option></select></div></div></section>
      <section class="cu-jcard"><h2>Preferencias de búsqueda</h2><div class="cu-f"><label>Operación</label><div class="cu-pills" data-multi>${chip(['Comprar', 'Rentar', 'Invertir'], ['Comprar'])}</div></div>
        <div class="cu-f"><label>Tipo de inmueble</label><div class="cu-pills" data-multi>${chip(['Casa', 'Departamento', 'Villa', 'Terreno'], ['Casa', 'Villa'])}</div></div>
        <div class="cu-f"><label>Zonas de interés</label><div class="cu-pills" data-multi>${chip(['Punta Cana', 'Bávaro', 'Polanco', 'Condesa', 'Santo Domingo'], ['Punta Cana', 'Bávaro'])}</div></div>
        <div class="cu-2f">${C.fld('Presupuesto mínimo (USD)', 'pmin', { val: '150,000', ac: 'off' })}${C.fld('Presupuesto máximo (USD)', 'pmax', { val: '450,000' })}</div>
        <div class="cu-f"><label>Recámaras mínimas</label><div class="cu-pills" data-single>${['1', '2', '3', '4+'].map(x => `<button type="button" class="${x === '3' ? 'on' : ''}" data-chip>${x}</button>`).join('')}</div></div></section>
      <section class="cu-jcard"><h2>Cómo prefieres que te contacte tu Concierge</h2><div class="cu-pills" data-single>${['WhatsApp', 'Correo', 'Llamada'].map(x => `<button type="button" class="${x === 'WhatsApp' ? 'on' : ''}" data-chip>${x}</button>`).join('')}</div><p class="cu-hint" style="margin-top:10px">Horario preferido: lunes a viernes, 9:00–18:00 (hora local).</p></section></div>
      <div class="cu-savebar" id="cu-sb" hidden><span>Tienes cambios sin guardar</span><button class="btn btn-outline" type="button" data-discard>Descartar</button><button class="btn btn-primary" type="submit" data-w>Guardar cambios</button></div></form>`,
      after: () => {
        const f = $('#cu-pf'), sb = $('#cu-sb'), dirty = () => { sb.hidden = false; };
        f.addEventListener('input', dirty);
        f.addEventListener('click', e => { const b = e.target.closest('[data-chip]'); if (!b) return; const box = b.parentElement; if (box.hasAttribute('data-single')) $$('[data-chip]', box).forEach(x => x.classList.toggle('on', x === b)); else b.classList.toggle('on'); dirty(); });
        f.addEventListener('click', e => { if (e.target.closest('[data-discard]')) location.reload(); });
        f.addEventListener('submit', e => { e.preventDefault(); if (!C.validate(f)) return; sb.hidden = true; say('Perfil actualizado'); });
      }
    });
  };

  /* ---------- 313 · Configuración ---------- */
  MXP['MX-SCR-313'] = () => {
    const sw = (n, on, l) => `<label class="cu-sw"><input type="checkbox" role="switch" ${on ? 'checked' : ''} data-set="${n}" aria-label="${l}"><i></i></label>`;
    const cat = [['Mensajes de tu Concierge', [1, 1, 1]], ['Visitas y citas', [1, 1, 1]], ['Alertas de búsquedas guardadas', [1, 0, 1]], ['Cambios de precio', [1, 1, 0]], ['Novedades y ofertas de MOVE IN', [0, 0, 0]]];
    const sel = (id, opts, v) => `<div class="cu-f"><label for="${id}">${opts[0]}</label><div class="cu-inp"><select id="${id}" style="padding-left:14px;height:46px;width:100%;border:1px solid var(--input);border-radius:12px">${opts[1].map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select></div></div>`;
    const secs = [['idioma', 'Idioma y moneda'], ['avisos', 'Notificaciones'], ['priv', 'Privacidad'], ['seg', 'Seguridad'], ['baja', 'Eliminar cuenta']];
    C.shell({
      title: 'Configuración', sub: 'Idioma, moneda, notificaciones, privacidad y seguridad de tu cuenta.', skeleton: 'form',
      empty: { i: 'sliders', t: 'No hay ajustes para mostrar', d: 'Recarga la página o vuelve más tarde.', cta: `<button class="btn btn-primary" onclick="location.search=''">Reintentar</button>` },
      body: () => `<div class="cu-cfg"><nav class="cu-subnav" aria-label="Secciones">${secs.map((s, i) => `<a href="#${s[0]}" class="${i ? '' : 'on'}" data-sec>${s[1]}</a>`).join('')}</nav><div class="cu-cfg-m">
      <section class="cu-jcard" id="idioma"><h2>Idioma y moneda</h2><div class="cu-2f">${sel('f-lang', ['Idioma de la interfaz', ['Español', 'English']], (localStorage.getItem('movein-language') === 'en') ? 'English' : 'Español')}${sel('f-cur', ['Moneda para precios de Punta Cana', ['USD', 'DOP']], localStorage.getItem('movein-currency') || 'USD')}</div><p class="cu-hint">Las propiedades en México siempre se muestran en MXN. El tipo de cambio es de referencia.</p><button class="btn btn-primary btn-sm" data-save-lang data-w>Guardar idioma y moneda</button></section>
      <section class="cu-jcard" id="avisos"><h2>Notificaciones</h2><div class="cu-matrix" role="table"><div class="cu-mh" role="row"><span></span><b>Correo</b><b>Push</b><b>WhatsApp</b></div>${cat.map((c, i) => `<div class="cu-mr" role="row"><span>${c[0]}</span>${c[1].map((v, j) => `<span data-l="${['Correo', 'Push', 'WhatsApp'][j]}">${sw('n' + i + j, v, c[0] + ' por ' + ['correo', 'push', 'WhatsApp'][j])}</span>`).join('')}</div>`).join('')}</div></section>
      <section class="cu-jcard" id="priv"><h2>Privacidad</h2><ul class="cu-prefs"><li><span><b>Compartir mi actividad con mi Concierge</b><small>Le permite recomendarte mejor según lo que guardas y visitas.</small></span>${sw('p1', 1, 'Compartir actividad')}</li><li><span><b>Recomendaciones personalizadas</b><small>Usamos tus búsquedas para sugerirte propiedades.</small></span>${sw('p2', 1, 'Recomendaciones')}</li><li><span><b>Marketing por correo</b><small>Novedades y promociones; puedes darte de baja cuando quieras.</small></span>${sw('p3', 0, 'Marketing')}</li></ul>
        <div class="cu-btnrow"><button class="btn btn-outline" data-toast="Preparamos tu archivo; te avisaremos por correo cuando esté listo" data-w>${ic('download')}Descargar mis datos</button><a class="btn btn-outline" href="MX-SCR-125.html">Ejercer derechos ARCO</a><a class="btn btn-ghost" href="MX-SCR-123.html">Aviso de privacidad</a></div></section>
      <section class="cu-jcard" id="seg"><h2>Seguridad</h2><ul class="cu-prefs"><li><span><b>Contraseña</b><small>Cambiada hace 3 meses</small></span><button class="btn btn-outline btn-sm" data-pw data-w>Cambiar contraseña</button></li><li><span><b>Verificación en dos pasos</b><small>Pide un código al iniciar sesión en equipos nuevos.</small></span>${sw('s2', 1, 'Verificación en dos pasos')}</li></ul>
        <h3 class="cu-h3">Sesiones activas</h3><ul class="cu-ses"><li><span class="cu-sum-i b">${ic('globe')}</span><span><b>Este equipo · Chrome en Windows</b><small>Ciudad de México · activa ahora</small></span><span class="badge ok">Actual</span></li><li><span class="cu-sum-i r">${ic('phone')}</span><span><b>iPhone · app MOVE IN</b><small>Punta Cana · hace 2 días</small></span><button class="btn btn-ghost btn-sm" data-toast="Sesión cerrada en iPhone" data-w>Cerrar sesión</button></li></ul></section>
      <section class="cu-jcard cu-danger-z" id="baja"><h2>Eliminar cuenta</h2><p>Se eliminarán tu perfil, guardadas, colecciones, documentos y conversaciones. Tienes 30 días para arrepentirte iniciando sesión. Esta acción no se puede deshacer pasado ese plazo.</p><button class="btn cu-danger" data-del data-w>Eliminar mi cuenta</button></section></div></div>`,
      after: () => {
        const main = $('.cu-main');
        main.addEventListener('change', e => { if (e.target.matches('[data-set]')) say('Preferencia guardada'); });
        main.addEventListener('click', e => {
          if (e.target.closest('[data-save-lang]')) { const l = $('#f-lang').value === 'English' ? 'en' : 'es'; localStorage.setItem('movein-language', l); localStorage.setItem('movein-currency', $('#f-cur').value); say('Idioma y moneda guardados'); }
          else if (e.target.closest('[data-pw]')) C.dialog({ title: 'Cambiar contraseña', ok: 'Actualizar contraseña', body: `<form novalidate onsubmit="return false">${C.fld('Contraseña actual', 'cur', { type: 'password', req: 1, pw: 1 })}${C.fld('Contraseña nueva', 'password', { type: 'password', req: 1, pw: 1, strength: 1 })}${C.meter()}${C.fld('Confirma la contraseña nueva', 'pw2', { type: 'password', req: 1, pw: 1, match: '#f-password' })}</form>`, onOk: () => say('Contraseña actualizada · cerramos tus otras sesiones') });
          else if (e.target.closest('[data-del]')) { const m = C.dialog({ title: '¿Eliminar tu cuenta?', danger: 1, ok: 'Eliminar definitivamente', okOff: 1, validate: false, body: `<p>Para confirmar, escribe <b>ELIMINAR</b>. Tus datos se borrarán en 30 días.</p><div class="cu-f"><label for="f-conf">Confirmación</label><div class="cu-inp"><input id="f-conf" autocomplete="off" placeholder="ELIMINAR" style="padding-left:14px"></div></div>`, onOk: () => { say('Solicitud registrada · tu cuenta se eliminará en 30 días'); setTimeout(() => location.href = 'MX-SCR-101.html', 1400); } }); $('#f-conf', m).addEventListener('input', ev => { $('[data-ok]', m).disabled = ev.target.value.trim() !== 'ELIMINAR'; }); }
          else if (e.target.closest('[data-sec]')) { $$('[data-sec]').forEach(a => a.classList.toggle('on', a === e.target.closest('[data-sec]'))); }
        });
      }
    });
  };
})(window.CU);
;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar
