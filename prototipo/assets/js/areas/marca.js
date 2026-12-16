;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('marca')<0)window.MXP={};})(); // compuerta ronda F: no borrar
// Área «marca»: sobrescribe pantallas registrándolas en window.MXP['MX-SCR-NNN'] (se carga después de grupos/).
// Pantallas de sistema 001-009: splash, skeletons, 404, 500, offline, mantenimiento, instalar PWA, cookies, idioma/país/moneda.
window.MXP = window.MXP || {};
(function () {
  const Q = new URLSearchParams(location.search);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = () => document.querySelector('#app');
  const props = () => window.MOVEIN_PROPERTIES || [];
  const say = m => (typeof toast === 'function' ? toast(m) : null);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ───────── iconos (trazo 1.7, estilo Lucide) ───────── */
  const P = {
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    heart: '<path d="M20.8 8.7c0 5.2-8.8 11.1-8.8 11.1S3.2 13.9 3.2 8.7a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"/>',
    home: '<path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9M9 21v-7h6v7"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
    wifioff: '<path d="M2 8.8a15 15 0 0 1 4-2.6M22 8.8a15 15 0 0 0-8-3.7M5 12.5a10 10 0 0 1 3.5-2M19 12.5a10 10 0 0 0-4.1-2.3M8.5 16.1a5 5 0 0 1 7 0"/><path d="M12 20h.01M3 3l18 18"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.7-.7-.7-2.7Z"/>',
    download: '<path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-3.7L3 10M3 4v6h6M4 13a8 8 0 0 0 14.5 3.7L21 14M21 20v-6h-6"/>',
    bed: '<path d="M3 19V9h18v10M3 15h18M6 9V5h5v4M13 9V6h5v3"/>',
    alert: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4.5M12 17.5h.01"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    share: '<path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
    plus: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
    cookie: '<path d="M21 12.5A9 9 0 1 1 11.5 3a4 4 0 0 0 4.5 4.5 4 4 0 0 0 5 5Z"/><path d="M8.5 11h.01M12 16h.01M15.5 14h.01"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15ZM10 21h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  };
  const ic = (n, s = 20, cls = '') => `<svg class="mk-ic ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
  const L = c => `<img class="mk-logo" src="../assets/logo/MOVE-IN-redondeado-${c || 'color'}.svg" alt="MOVE IN">`;

  /* ───────── helpers de pantalla ───────── */
  const stateOf = () => { let s = Q.get('estado') || 'normal'; return s === 'sin-permisos' ? 'sinpermiso' : s; };
  const inv = id => (typeof inventory !== 'undefined' ? inventory.find(s => s.id === id) : null) || { id };
  const notes = id => (Q.get('notas') === '1' && typeof scopeNotes === 'function' ? scopeNotes(inv(id)) : '');
  const navlink = (h, t) => `<a href="${h}">${t}</a>`;

  function head(opts = {}) {
    return `<header class="mk-head ${opts.min ? 'mk-head-min' : ''}">
      <a class="mk-head-logo" href="MX-SCR-101.html" aria-label="MOVE IN · inicio">${L()}</a>
      ${opts.min ? '' : `<nav class="mk-head-links" aria-label="Principal">${navlink('MX-SCR-103.html', 'Comprar')}${navlink('MX-SCR-103.html?tipo=renta', 'Rentar')}${navlink('MX-SCR-119.html', 'Vender')}${navlink('MX-SCR-119.html', 'Publicar propiedad')}</nav>
      <div class="mk-head-right"><a class="mk-head-a" href="MX-SCR-116.html">${ic('heart', 18)}<span>Guardadas</span></a><button class="mk-avatar" aria-label="Abrir perfil" onclick="location.href='MX-SCR-312.html'">M</button></div>`}
    </header>`;
  }
  const foot = () => `<footer class="mk-foot"><span>© MOVE IN · Datos de ejemplo</span><span><a href="MX-SCR-123.html">Privacidad</a><a href="MX-SCR-124.html">Términos</a><a href="MX-SCR-125.html">ARCO</a></span></footer>`;

  function mount(id, inner, opts = {}) {
    document.body.classList.add('mk-body');
    app().innerHTML = `${opts.bare ? '' : head(opts)}${notes(id) ? `<div class="mk-notes">${notes(id)}</div>` : ''}${inner}${opts.foot === false ? '' : foot()}`;
  }

  /* Estado genérico (vacio / error / sin-permisos / offline) con copy propia por pantalla */
  const GEN = {
    vacio: { i: 'search', t: 'Todavía no hay nada que mostrar', d: 'Cuando haya información disponible aparecerá aquí.', a: ['Volver a explorar', 'MX-SCR-101.html'] },
    error: { i: 'alert', t: 'No pudimos completar la solicitud', d: 'Intenta de nuevo. Si el problema continúa, contacta a MOVE IN.', a: ['Reintentar', 'reload'] },
    sinpermiso: { i: 'lock', t: 'No tienes acceso a esta sección', d: 'Inicia sesión con otra cuenta o solicita acceso al administrador.', a: ['Iniciar sesión', 'MX-SCR-201.html'] },
    offline: { i: 'wifioff', t: 'Estás sin conexión', d: 'Revisa tu red. Tus propiedades guardadas siguen disponibles en este dispositivo.', a: ['Ver guardadas', 'MX-SCR-116.html'] },
  };
  function stateCard(id, st, over = {}) {
    const g = Object.assign({}, GEN[st] || GEN.error, over);
    const kindCls = st === 'error' || st === 'sinpermiso' ? 'is-red' : st === 'offline' ? 'is-off' : 'is-empty';
    const tagTxt = st === 'error' ? 'Error temporal' : st === 'sinpermiso' ? 'Acceso restringido' : st === 'offline' ? 'Sin conexión' : 'Sin resultados';
    const act = g.a[1] === 'reload' ? `<button class="mk-btn mk-btn-dark" onclick="location.search=location.search.replace(/([?&])estado=[^&]*&?/,'$1').replace(/[?&]$/,'')">${esc(g.a[0])}</button>` : `<a class="mk-btn mk-btn-dark" href="${g.a[1]}">${esc(g.a[0])}</a>`;
    mount(id, `<main class="mk-state" role="status" aria-live="polite"><div class="mk-sheet-card"><div class="mk-state-ic ${kindCls}">${ic(g.i, 32)}</div><span class="mk-state-tag ${kindCls}">${tagTxt}</span><h1>${esc(g.t)}</h1><p>${esc(g.d)}</p><div class="mk-row">${act}<a class="mk-btn mk-btn-light" href="MX-SCR-101.html">Ir al inicio</a></div></div></main>`);
  }
  const sk = (cls = '') => `<i class="mk-sk ${cls}"></i>`;

  /* Registro con manejo de estados: normal() devuelve HTML o monta por sí misma */
  function reg(id, cfg) {
    window.MXP[id] = () => {
      const st = stateOf();
      document.title = `${cfg.title} · MOVE IN`;
      document.body.dataset.mkScreen = id;
      if (st === 'carga' && cfg.carga) { cfg.carga(id); return; }
      if (st === 'offline' && cfg.offlineNormal) { cfg.normal(id); return; }
      if (st !== 'normal' && st !== 'carga' && cfg.estados && cfg.estados[st]) { cfg.estados[st](id); return; }
      if (st !== 'normal') { stateCard(id, st === 'carga' ? 'error' : st, (cfg.copy || {})[st]); return; }
      cfg.normal(id);
      if (cfg.after) cfg.after(id);
    };
  }

  /* ───────── tarjeta compacta de propiedad (libres por defecto vía fotoDe) ───────── */
  function mkCard(p) {
    const img = typeof fotoDe === 'function' ? fotoDe(p, 0) : p.imagen;
    const fav = JSON.parse(localStorage.getItem('mi-favs') || '[]').includes(p.id);
    const m = typeof money === 'function' ? money(p) : p.precio;
    return `<article class="mk-card"><a class="mk-card-img" href="MX-SCR-107.html?id=${p.id}"><img src="../${img}" alt="${esc(p.titulo)}" loading="lazy"><span class="mk-card-tag">${p.tipo === 'renta' ? 'Renta' : 'Venta'}</span></a>
      <button class="mk-card-heart ${fav ? 'on' : ''}" aria-label="Guardar propiedad" aria-pressed="${fav}" onclick="MKfav('${p.id}',this)">${ic('heart', 18)}</button>
      <div class="mk-card-b"><div class="mk-card-row"><b class="mk-price">${m}${p.tipo === 'renta' ? '<small> /mes</small>' : ''}</b>${p.score ? `<span class="mk-score" title="MOVE IN Score">${p.score}</span>` : ''}</div>
      <a class="mk-card-t" href="MX-SCR-107.html?id=${p.id}">${esc(p.titulo)}</a><p class="mk-card-s">${esc(p.recamaras)} hab · ${esc(p.banos)} baños · ${esc(p.m2)} m² · ${esc(p.zona)}</p></div></article>`;
  }
  window.MKfav = (id, el) => {
    let f = JSON.parse(localStorage.getItem('mi-favs') || '[]'); const on = !f.includes(id);
    f = on ? f.concat(id) : f.filter(x => x !== id); localStorage.setItem('mi-favs', JSON.stringify(f));
    el.classList.toggle('on', on); el.setAttribute('aria-pressed', on); say(on ? 'Guardada en tus favoritos' : 'Quitada de tus favoritos');
  };
  const pick = n => { const a = props(); return [a.find(p => p.id === 'MI-1001'), ...a.filter(p => p.pais === 'MX' && p.tipo === 'renta').slice(2, 4), a.find(p => p.pais === 'DO')].filter(Boolean).slice(0, n); };

  /* ═══════════ 001 · Splash PWA ═══════════ */
  const splashBody = (id, mode) => {
    const country = localStorage.getItem('movein-country') === 'DO' ? 'República Dominicana · USD' : 'México · Español · MXN';
    mount(id, `<main class="mk-splash ${mode === 'carga' ? 'is-indet' : ''}" aria-busy="${mode !== 'ok'}">
      <div class="mk-splash-bg" aria-hidden="true"></div>
      <div class="mk-splash-c"><div class="mk-splash-logo"><svg class="mk-alogo" role="img" aria-label="MOVE IN" xmlns="http://www.w3.org/2000/svg" width="856" height="290" viewBox="54 365 856 290" version="1.1"><g class="lt l1"><path d="M91 942Q91 929 104 929H122Q135 929 137 949C168 916 229 913 259 953Q261 956 264 953C282 933 306 924 330 924C381 924 411 958 411 1009V1105Q411 1122 394 1122H373Q356 1122 356 1105V1018C356 990 343 972 318 972C294 972 279 990 279 1018V1105Q279 1122 262 1122H240Q223 1122 223 1105V1018C223 990 209 972 185 972C161 972 147 990 147 1018V1105Q147 1122 130 1122H108Q91 1122 91 1105Z" transform="translate(84.8 490) scale(.683 .680) translate(-67.5 -813) translate(67.5 813) scale(0.9703125 0.9696969696969697) translate(-91 -924)" fill-rule="evenodd" fill="#000000" /></g><g class="lt l2"><path d="M485 813C546 813 590 854 590 911.5C590 969 546 1010 485 1010C424 1010 380 969 380 911.5C380 854 424 813 485 813ZM485 859.5C455 859.5 434 881 434 911.5C434 942 455 963.5 485 963.5C515 963.5 536.5 942 536.5 911.5C536.5 881 515 859.5 485 859.5Z" transform="translate(84.8 490) scale(.683 .680) translate(-67.5 -813) " fill-rule="evenodd" fill="#000000" /></g><g class="lt l3"><path d="M608 944Q602 929 619 929H650Q663 929 668 941L708 1049Q711 1057 714 1049L754 941Q759 929 772 929H802Q819 929 813 944L742 1113Q738 1122 729 1122H692Q682 1122 678 1113Z" transform="translate(84.8 490) scale(.683 .680) translate(-67.5 -813) translate(563 818) scale(0.967741935483871 0.9689119170984456) translate(-602 -929)" fill-rule="evenodd" fill="#000000" /></g><g class="lt l4"><path d="M791 1025C791 967 835 924 896 924C958 924 1001 970 1001 1031Q1001 1042 990 1042H846C853 1069 872 1082 897 1082C915 1082 929 1076 939 1066Q943 1062 950 1062H985Q997 1062 992 1072C975 1105 940 1127 896 1127C836 1127 791 1085 791 1025ZM847 1006H947C940 982 922 969 897 969C872 969 855 983 847 1006Z" transform="translate(84.8 490) scale(.683 .680) translate(-67.5 -813) translate(746 813) scale(0.9714285714285714 0.9704433497536946) translate(-791 -924)" fill-rule="evenodd" fill="#000000" /></g><g class="li"><rect fill="#FF3131" x="705" y="493" width="30.55" height="128" rx="8" fill-rule="evenodd" /></g><g class="ln"><path fill="#FF3131" d="M1099 942Q1099 929 1112 929H1130Q1143 929 1146 950C1162 933 1185 924 1210 924C1260 924 1291 958 1291 1009V1105Q1291 1122 1274 1122H1252Q1235 1122 1235 1105V1018C1235 990 1222 972 1197 972C1172 972 1155 990 1155 1018V1105Q1155 1122 1138 1122H1116Q1099 1122 1099 1105Z" transform="translate(84.8 490) scale(.683 .680) translate(-67.5 -813) translate(1044.5 813) scale(0.9713541666666666 0.9696969696969697) translate(-1099 -924)" fill-rule="evenodd" /></g><g class="lring"><circle cx="715.75" cy="426" r="22" fill="none" stroke="#FF3131" stroke-width="4"/></g><g class="lpin"><path fill="#FF3232" d="M715.75 395C733 395 747 409 747 426C747 440 728 468 717.5 481.5Q715.75 484 714 481.5C703.5 468 684.5 440 684.5 426C684.5 409 698.5 395 715.75 395ZM729.25 426A13.5 13.5 0 1 0 702.25 426A13.5 13.5 0 1 0 729.25 426Z" fill-rule="evenodd" /></g></svg></div>
        <p class="mk-splash-tag">Tu próximo hogar empieza aquí</p>
        <div class="mk-splash-bar" role="progressbar" aria-label="Cargando MOVE IN" aria-valuemin="0" aria-valuemax="100" ${mode === 'carga' ? '' : 'aria-valuenow="100"'}><i></i></div>
        <p class="mk-splash-status" id="mk-sp-st">${mode === 'carga' ? 'Preparando tu mapa…' : 'México y Punta Cana · propiedades verificadas'}</p>
        <a class="mk-btn mk-splash-go" id="mk-sp-go" href="MX-SCR-101.html">Comenzar ${ic('arrow', 18)}</a>
        <a class="mk-splash-reg" href="MX-SCR-009.html">${ic('globe', 15)} ${esc(country)}</a></div>
      <p class="mk-splash-ver">MOVE IN · v1.0 · Datos de ejemplo</p></main>`, { bare: true, foot: false });
    if (mode === 'ok') setTimeout(() => { const s = $('#mk-sp-st'); if (s) s.textContent = 'Todo listo para explorar'; }, 1600);
  };
  reg('MX-SCR-001', {
    title: 'Splash de carga',
    normal: id => splashBody(id, 'ok'), carga: id => splashBody(id, 'carga'),
    estados: {
      error: id => mount(id, `<main class="mk-splash"><div class="mk-splash-c"><div class="mk-splash-logo">${L()}</div><div class="mk-inline-err" role="alert">${ic('alert', 20)}<div><b>No pudimos iniciar MOVE IN</b><span>Revisa tu conexión e inténtalo de nuevo.</span></div></div><button class="mk-btn mk-btn-dark" onclick="location.href='MX-SCR-001.html'">Reintentar</button><a class="mk-link" href="MX-SCR-005.html">Continuar sin conexión</a></div></main>`, { bare: true, foot: false }),
      offline: id => mount(id, `<main class="mk-splash"><div class="mk-splash-c"><div class="mk-splash-logo">${L()}</div><div class="mk-pill-off">${ic('wifioff', 16)} Sin conexión</div><p class="mk-splash-tag">Puedes seguir con tus propiedades guardadas</p><a class="mk-btn mk-btn-dark" href="MX-SCR-005.html">Continuar</a><a class="mk-link" href="MX-SCR-001.html">Reintentar conexión</a></div></main>`, { bare: true, foot: false }),
    },
  });

  /* ═══════════ 002 · Skeletons ═══════════ */
  const skCard = () => `<div class="mk-skc"><div class="mk-sk mk-sk-img"></div><div class="mk-sk mk-sk-l w60"></div><div class="mk-sk mk-sk-l w90"></div><div class="mk-sk mk-sk-l w40"></div></div>`;
  const skPatterns = () => [
    ['Tarjeta de propiedad', 'Foto 4:3, precio, título y datos clave.', 'MX-SCR-101.html', skCard()],
    ['Carrusel de tarjetas (Explorar)', 'Panel inferior del mapa: 4 tarjetas horizontales.', 'MX-SCR-102.html', `<div class="mk-skrow">${skCard()}${skCard()}${skCard()}</div>`],
    ['Resultados con mapa', 'Lista de 2 columnas y lienzo de mapa.', 'MX-SCR-103.html', `<div class="mk-split"><div class="mk-skgrid">${skCard()}${skCard()}${skCard()}${skCard()}</div><div class="mk-sk mk-sk-map"></div></div>`],
    ['Ficha de propiedad', 'Galería 1+4, título y panel de contacto.', 'MX-SCR-107.html', `<div class="mk-skficha"><div class="mk-sk mk-sk-gal"></div><div><div class="mk-sk mk-sk-l w80"></div><div class="mk-sk mk-sk-l w60"></div><div class="mk-sk mk-sk-l w90"></div></div><div class="mk-sk mk-sk-panel"></div></div>`],
    ['Mi Journey y tablas', 'Etapas, tarjetas de avance y filas de tabla.', 'MX-SCR-307.html', `<div class="mk-skjr">${[1, 2, 3, 4, 5, 6, 7].map(() => '<i class="mk-sk mk-sk-dot"></i>').join('')}</div><div class="mk-skt">${[1, 2, 3].map(() => '<div><i class="mk-sk mk-sk-l w30"></i><i class="mk-sk mk-sk-l w50"></i><i class="mk-sk mk-sk-l w20"></i></div>').join('')}</div>`],
  ];
  reg('MX-SCR-002', {
    title: 'Skeletons globales',
    normal: id => {
      const pt = skPatterns();
      mount(id, `<main class="mk-page"><span class="mk-eyebrow">Sistema · estados de carga</span><h1 class="mk-h1">Skeletons globales</h1><p class="mk-lead">Mantienen la estructura de la pantalla mientras llegan los datos. Duran lo que dura la carga; después de 8 s mostramos el estado de error con opción de reintentar.</p>
      <div class="mk-toolbar"><label class="mk-switch-l"><input type="checkbox" id="mk-pause" role="switch"><span class="mk-sw"></span> Pausar animación</label><span class="mk-muted">Anim. 1.2 s · se desactiva con «reducir movimiento»</span></div>
      <div class="mk-skgrid2">${pt.map(p => `<section class="mk-card-pat" aria-busy="true"><header><h2>${p[0]}</h2><p>${p[1]}</p></header><div class="mk-pat-body">${p[3]}</div><footer><a class="mk-link-red" href="${p[2]}?estado=carga">Ver en pantalla real ${ic('arrow', 16)}</a></footer></section>`).join('')}</div>
      <section class="mk-rules"><h2>Reglas de uso</h2><ul><li><b>Misma forma, mismo espacio.</b> El skeleton respeta alturas y radios para evitar saltos de layout.</li><li><b>Sin spinners</b> en pantallas completas; el spinner solo se usa dentro de botones.</li><li><b>Accesible:</b> el contenedor lleva <code>aria-busy="true"</code> y un texto oculto «Cargando».</li></ul><div class="mk-row"><a class="mk-btn mk-btn-dark" href="MX-SCR-101.html?estado=carga">Probar en Explorar</a><a class="mk-btn mk-btn-light" href="../componentes.html#skeletons">Ver en el UI kit</a></div></section></main>`);
      $('#mk-pause').addEventListener('change', e => document.body.classList.toggle('mk-paused', e.target.checked));
    },
    carga: id => mount(id, `<main class="mk-page" aria-busy="true"><i class="mk-sk mk-sk-l w30"></i><i class="mk-sk mk-sk-h"></i><i class="mk-sk mk-sk-l w60"></i><div class="mk-skgrid2">${[1, 2, 3, 4].map(() => `<div class="mk-card-pat">${skCard()}</div>`).join('')}</div></main>`),
    copy: { vacio: { t: 'No hay patrones para mostrar', d: 'El catálogo de skeletons está vacío en este entorno.' } },
  });

  /* ═══════════ 003 · 404 ═══════════ */
  const ZONAS = ['Polanco', 'Roma Norte', 'Coyoacán', 'Punta Cana', 'Cap Cana'];
  reg('MX-SCR-003', {
    title: 'Error 404',
    normal: id => {
      mount(id, `<main class="mk-page mk-404"><section class="mk-404-hero"><div class="mk-404-copy"><span class="mk-eyebrow">Error 404</span><h1 class="mk-h1">Esta página no está disponible</h1><p class="mk-lead">Puede que el enlace haya cambiado o que la propiedad ya no esté publicada. Busca de nuevo o explora las zonas más vistas.</p>
        <form class="mk-search" id="mk-404-f" role="search">${ic('search', 20)}<input id="mk-404-q" type="search" placeholder="¿Dónde te gustaría vivir o invertir?" aria-label="Buscar zona o colonia"><button class="mk-search-go" aria-label="Buscar">${ic('arrow', 18)}</button></form>
        <div class="mk-chips" role="group" aria-label="Zonas populares">${ZONAS.map(z => `<a class="mk-chip" href="MX-SCR-103.html?q=${encodeURIComponent(z)}">${ic('pin', 15)}${z}</a>`).join('')}</div>
        <div class="mk-row left"><a class="mk-btn mk-btn-dark" href="MX-SCR-101.html">Ir al inicio</a><button class="mk-btn mk-btn-light" onclick="history.length>1?history.back():location.href='MX-SCR-101.html'">Volver atrás</button></div></div>
        <div class="mk-404-art" aria-hidden="true"><div class="mk-404-num"><span>4</span><svg viewBox="0 0 120 150" class="mk-404-pin"><path d="M60 146S8 92 8 56a52 52 0 1 1 104 0c0 36-52 90-52 90Z" fill="#FF3232"/><circle cx="60" cy="56" r="21" fill="#fff"/></svg><span>4</span></div><div class="mk-404-chip a">$12,479 MXN</div><div class="mk-404-chip b">US$ 215,000</div><div class="mk-404-ground"></div></div></section>
        <section class="mk-sec"><div class="mk-sec-h"><h2>Quizá te interese</h2><a class="mk-link-red" href="MX-SCR-103.html">Ver todas ${ic('arrow', 16)}</a></div><div class="mk-cards">${pick(4).map(mkCard).join('')}</div></section></main>`);
      $('#mk-404-f').addEventListener('submit', e => { e.preventDefault(); const v = $('#mk-404-q').value.trim(); location.href = 'MX-SCR-103.html' + (v ? '?q=' + encodeURIComponent(v) : ''); });
    },
    carga: id => mount(id, `<main class="mk-page" aria-busy="true"><div class="mk-404-hero"><div><i class="mk-sk mk-sk-l w30"></i><i class="mk-sk mk-sk-h"></i><i class="mk-sk mk-sk-l w90"></i><i class="mk-sk mk-sk-bar"></i></div><i class="mk-sk mk-sk-gal"></i></div><div class="mk-cards">${[1, 2, 3, 4].map(skCard).join('')}</div></main>`),
    copy: { vacio: { t: 'No encontramos propiedades sugeridas', d: 'Prueba con otra zona o vuelve al inicio.' } },
  });

  /* ═══════════ 004 · 500 ═══════════ */
  const ref500 = 'MI-500-7K2Q9A';
  reg('MX-SCR-004', {
    title: 'Error 500',
    normal: id => {
      mount(id, `<main class="mk-page mk-center-page"><div class="mk-sheet-card mk-sheet-wide"><div class="mk-state-ic is-red">${ic('tool', 32)}</div><span class="mk-state-tag is-red">Error 500 · Servicio temporalmente interrumpido</span><h1 class="mk-h1">Tuvimos un problema temporal</h1><p class="mk-lead">No fue tu culpa. Nuestro equipo ya fue notificado y estamos trabajando para restablecer el servicio.</p>
      <div class="mk-row"><button class="mk-btn mk-btn-dark" id="mk-retry"><span class="mk-btn-t">Reintentar</span></button><a class="mk-btn mk-btn-light" href="MX-SCR-101.html">Ir al inicio</a></div><p class="mk-muted" id="mk-retry-n" aria-live="polite"></p></div>
      <div class="mk-2col"><section class="mk-panel"><h2>Estado del servicio</h2><ul class="mk-status">${[['Búsqueda y mapa', 'Operativo', 'ok'], ['Fichas de propiedad', 'Operativo', 'ok'], ['Agendar visitas', 'En revisión', 'warn']].map(r => `<li><span class="mk-dot ${r[2]}"></span><span>${r[0]}</span><b>${r[1]}</b></li>`).join('')}</ul></section>
      <section class="mk-panel"><h2>Datos para soporte</h2><dl class="mk-dl"><dt>Referencia</dt><dd><code>${ref500}</code></dd><dt>Hora</dt><dd>9 dic 2026 · 10:42 h (CDMX)</dd></dl><div class="mk-row left"><button class="mk-btn mk-btn-light mk-btn-sm" id="mk-copy">${ic('copy', 16)} Copiar referencia</button><a class="mk-btn mk-btn-ghost mk-btn-sm" href="MX-SCR-121.html">Contactar a MOVE IN</a></div></section></div></main>`);
      let n = 0;
      $('#mk-copy').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(ref500).catch(() => {}); say('Referencia copiada'); };
      $('#mk-retry').onclick = e => { const b = e.currentTarget; b.classList.add('is-load'); b.disabled = true; setTimeout(() => { b.classList.remove('is-load'); b.disabled = false; n++; $('#mk-retry-n').textContent = `Intento ${n}: el servicio aún no responde. Probaremos de nuevo en unos minutos.`; say('Seguimos con el problema, intenta más tarde'); }, 1300); };
    },
    carga: id => mount(id, `<main class="mk-page mk-center-page" aria-busy="true"><i class="mk-sk mk-sk-circ"></i><i class="mk-sk mk-sk-h"></i><i class="mk-sk mk-sk-l w60"></i><div class="mk-2col"><i class="mk-sk mk-sk-panel"></i><i class="mk-sk mk-sk-panel"></i></div></main>`),
  });

  /* ═══════════ 005 · Offline ═══════════ */
  reg('MX-SCR-005', {
    title: 'Sin conexión',
    normal: id => {
      const ids = JSON.parse(localStorage.getItem('mi-favs') || '[]'); const all = props();
      let fav = ids.map(i => all.find(p => p.id === i)).filter(Boolean).slice(0, 3); if (fav.length < 3) fav = fav.concat(all.filter(p => !fav.includes(p)).slice(24, 24 + 3 - fav.length));
      mount(id, `<div class="mk-offbar" role="status">${ic('wifioff', 18)}<span>Sin conexión · los cambios se sincronizarán cuando vuelvas a estar en línea</span></div>
      <main class="mk-page mk-center-page"><div class="mk-sheet-card mk-sheet-wide"><div class="mk-state-ic is-off">${ic('wifioff', 32)}</div><span class="mk-state-tag is-off">Modo sin conexión</span><h1 class="mk-h1">Sin conexión por ahora</h1><p class="mk-lead">No pudimos conectar con MOVE IN. Tus propiedades guardadas siguen disponibles en este dispositivo.</p>
      <div class="mk-row"><button class="mk-btn mk-btn-dark" id="mk-recon"><span class="mk-btn-t">Reintentar conexión</span></button><a class="mk-btn mk-btn-light" href="MX-SCR-116.html">Ver propiedades guardadas</a></div><p class="mk-muted" id="mk-recon-m" aria-live="polite"></p></div></main>
      <section class="mk-page mk-sec"><div class="mk-sec-h"><h2>Disponible sin conexión</h2><span class="mk-muted">Guardado en este dispositivo</span></div><div class="mk-cards mk-cards-3">${fav.map(mkCard).join('')}</div>
      <div class="mk-2col mk-avail"><div class="mk-panel"><h3>${ic('check', 18, 'ok')} Puedes</h3><ul><li>Ver tus propiedades guardadas</li><li>Revisar tus visitas agendadas</li></ul></div><div class="mk-panel"><h3>${ic('wifioff', 18, 'off')} Necesita conexión</h3><ul><li>Mapa y búsqueda de zonas</li><li>Agendar o cambiar una visita</li></ul></div></div></section>`);
      $('#mk-recon').onclick = e => { const b = e.currentTarget; b.classList.add('is-load'); b.disabled = true; setTimeout(() => { b.classList.remove('is-load'); b.disabled = false; if (navigator.onLine) { say('Conexión restablecida'); setTimeout(() => location.href = 'MX-SCR-101.html', 600); } else { $('#mk-recon-m').textContent = 'Seguimos sin conexión. Revisa tu Wi‑Fi o datos móviles.'; say('Seguimos sin conexión'); } }, 1100); };
    },
    carga: id => mount(id, `<main class="mk-page mk-center-page" aria-busy="true"><i class="mk-sk mk-sk-circ"></i><i class="mk-sk mk-sk-h"></i><div class="mk-cards mk-cards-3">${[1, 2, 3].map(skCard).join('')}</div></main>`),
    offlineNormal: true,
    copy: { vacio: { t: 'Aún no guardas propiedades', d: 'Cuando guardes alguna con conexión, la verás aquí sin internet.', a: ['Explorar propiedades', 'MX-SCR-101.html'] } },
  });

  /* ═══════════ 006 · Mantenimiento ═══════════ */
  reg('MX-SCR-006', {
    title: 'Mantenimiento',
    normal: id => {
      const steps = [['Respaldo de datos', 'Completado', 'done'], ['Actualización de la base de propiedades', 'En curso', 'now'], ['Pruebas de búsqueda y mapa', 'Pendiente', ''], ['Reapertura del sitio', 'Pendiente', '']];
      mount(id, `<main class="mk-maint"><section class="mk-maint-copy"><div class="mk-state-ic left">${ic('tool', 30)}</div><span class="mk-eyebrow">Mantenimiento programado</span><h1 class="mk-h1">Estamos mejorando MOVE IN</h1><p class="mk-lead">Hacemos una actualización para que buscar tu próximo hogar sea más rápido. Volvemos muy pronto; gracias por tu paciencia.</p>
        <div class="mk-eta"><div>${ic('clock', 22)}</div><div><b>Volvemos hoy a las 06:00 h</b><span>Hora de Ciudad de México · 9 dic 2026</span></div></div>
        <div class="mk-prog" role="progressbar" aria-label="Avance del mantenimiento" aria-valuemin="0" aria-valuemax="100" aria-valuenow="45"><i style="width:45%"></i></div><p class="mk-muted">45 % completado · se actualiza cada minuto</p>
        <form class="mk-notify" id="mk-notify"><label for="mk-mail">Avísame cuando regrese</label><div class="mk-notify-r"><input id="mk-mail" type="email" placeholder="contacto@ejemplo.com" required autocomplete="email"><button class="mk-btn mk-btn-dark">${ic('bell', 16)} Avisarme</button></div><small class="mk-muted">Solo usaremos tu correo para este aviso. <a class="mk-link-red" href="MX-SCR-123.html">Aviso de privacidad</a></small></form>
        <div class="mk-row left"><button class="mk-btn mk-btn-light" id="mk-ref">${ic('refresh', 16)} Comprobar de nuevo</button><a class="mk-btn mk-btn-ghost" href="MX-SCR-005.html">Ver propiedades guardadas</a></div></section>
        <aside class="mk-maint-side"><div class="mk-panel"><h2>Qué estamos haciendo</h2><ol class="mk-steps">${steps.map(s => `<li class="${s[2]}"><span class="mk-step-dot">${s[2] === 'done' ? ic('check', 14) : ''}</span><div><b>${s[0]}</b><small>${s[1]}</small></div></li>`).join('')}</ol></div>
        <div class="mk-panel mk-urgent"><h3>¿Algo urgente con una visita?</h3><p>Tu concierge sigue disponible por teléfono.</p><a class="mk-btn mk-btn-light mk-btn-sm" href="tel:+520000000000">${ic('phone', 16)} +52 55 0000 0000</a></div></aside></main>`, { min: true });
      $('#mk-notify').addEventListener('submit', e => { e.preventDefault(); say('Listo, te avisaremos cuando MOVE IN esté de vuelta'); e.target.reset(); });
      $('#mk-ref').onclick = () => say('Seguimos en mantenimiento · inténtalo a las 06:00 h');
    },
    carga: id => mount(id, `<main class="mk-maint" aria-busy="true"><section><i class="mk-sk mk-sk-circ"></i><i class="mk-sk mk-sk-h"></i><i class="mk-sk mk-sk-l w90"></i><i class="mk-sk mk-sk-bar"></i></section><i class="mk-sk mk-sk-panel"></i></main>`, { min: true }),
  });

  /* ═══════════ 007 · Instalación PWA ═══════════ */
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
  const bgExplore = () => `<div class="mk-bg-page" aria-hidden="true"><div class="mk-cards">${props().filter(p => p.pais === 'MX').slice(0, 8).map(p => `<div class="mk-card"><div class="mk-card-img"><img src="../${typeof fotoDe === 'function' ? fotoDe(p, 0) : p.imagen}" alt=""></div><div class="mk-card-b"><b class="mk-price">${typeof money === 'function' ? money(p) : ''}</b><p class="mk-card-s">${esc(p.zona)}</p></div></div>`).join('')}</div></div>`;
  const STEPS = {
    android: [['Abre el menú ⋮ de Chrome', 'menu'], ['Elige «Instalar aplicación»', 'download'], ['Confirma con «Instalar»', 'check']],
    iphone: [['Toca «Compartir» en Safari', 'share'], ['Elige «Agregar a inicio»', 'plus'], ['Toca «Agregar» arriba a la derecha', 'check']],
    escritorio: [['Busca el icono de instalar en la barra de direcciones', 'download'], ['Haz clic en «Instalar»', 'check'], ['Abre MOVE IN desde tu escritorio', 'home']],
  };
  reg('MX-SCR-007', {
    title: 'Instalar MOVE IN',
    normal: id => {
      const ua = navigator.userAgent, tab0 = /iPhone|iPad/.test(ua) ? 'iphone' : /Android/.test(ua) ? 'android' : 'escritorio';
      mount(id, `<div class="mk-banner" id="mk-ban" role="region" aria-label="Instalar MOVE IN"><img class="mk-appic" src="../assets/img/icon.svg" alt=""><div><b>Instala MOVE IN</b><span>Acceso rápido desde tu pantalla de inicio</span></div><button class="mk-btn mk-btn-dark mk-btn-sm" id="mk-ban-i">Instalar</button><button class="mk-x" id="mk-ban-x" aria-label="Cerrar banner">${ic('close', 18)}</button></div>${bgExplore()}
      <div class="mk-scrim" id="mk-scrim"></div>
      <section class="mk-sheet" id="mk-sheet" role="dialog" aria-modal="true" aria-labelledby="mk-sh-t"><span class="mk-grab" aria-hidden="true"></span><button class="mk-x mk-sheet-x" id="mk-sh-x" aria-label="Cerrar">${ic('close', 20)}</button>
        <div class="mk-sheet-top"><img class="mk-appic lg" src="../assets/img/icon.svg" alt="MOVE IN"><div><h1 id="mk-sh-t">Lleva MOVE IN contigo</h1><p>Abre la app en un toque, retoma tu búsqueda y recibe avisos de tus visitas.</p></div></div>
        <ul class="mk-benefits"><li>${ic('search', 20)}<span><b>Más rápida</b>Carga al instante, incluso con señal baja.</span></li><li>${ic('heart', 20)}<span><b>Tus guardadas</b>Consúltalas sin conexión.</span></li><li>${ic('bell', 20)}<span><b>Avisos</b>Recordatorios de visitas.</span></li></ul>
        <div class="mk-tabs" role="tablist" aria-label="Plataforma">${[['android', 'Android'], ['iphone', 'iPhone'], ['escritorio', 'Escritorio']].map(t => `<button role="tab" class="mk-tab ${t[0] === tab0 ? 'on' : ''}" data-t="${t[0]}" aria-selected="${t[0] === tab0}">${t[1]}</button>`).join('')}</div>
        <ol class="mk-isteps" id="mk-isteps"></ol>
        <div class="mk-row"><button class="mk-btn mk-btn-dark" id="mk-inst">${ic('download', 18)} Instalar aplicación</button><button class="mk-btn mk-btn-light" id="mk-later">Ahora no</button></div>
        <a class="mk-link center" href="MX-SCR-101.html">Seguir en el sitio</a></section>`);
      const draw = t => { $('#mk-isteps').innerHTML = STEPS[t].map((s, i) => `<li><span class="mk-n">${i + 1}</span>${esc(s[0])}</li>`).join(''); $$('.mk-tab').forEach(b => { const on = b.dataset.t === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); };
      draw(tab0); $$('.mk-tab').forEach(b => b.onclick = () => draw(b.dataset.t));
      const closeSheet = () => document.body.classList.add('mk-sheet-off');
      $('#mk-sh-x').onclick = closeSheet; $('#mk-later').onclick = () => { closeSheet(); say('Podrás instalar MOVE IN cuando quieras desde el menú'); }; $('#mk-scrim').onclick = closeSheet;
      $('#mk-ban-x').onclick = () => $('#mk-ban').remove(); $('#mk-ban-i').onclick = () => document.body.classList.remove('mk-sheet-off');
      $('#mk-inst').onclick = async () => { if (deferredPrompt) { deferredPrompt.prompt(); const r = await deferredPrompt.userChoice; say(r.outcome === 'accepted' ? 'MOVE IN se está instalando' : 'Instalación cancelada'); deferredPrompt = null; } else say('Sigue los pasos de tu navegador para instalar MOVE IN'); };
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
    },
    carga: id => mount(id, `${bgExplore()}<section class="mk-sheet" aria-busy="true"><i class="mk-sk mk-sk-av lg"></i><i class="mk-sk mk-sk-h"></i><i class="mk-sk mk-sk-l w90"></i><i class="mk-sk mk-sk-panel"></i></section>`),
    copy: { vacio: { t: 'La instalación no está disponible aquí', d: 'Tu navegador no permite instalar aplicaciones. Puedes seguir usando MOVE IN en el sitio.', a: ['Seguir en el sitio', 'MX-SCR-101.html'] } },
  });

  /* ═══════════ 008 · Cookies ═══════════ */
  const CK = [
    { k: 'nec', n: 'Necesarias', d: 'Seguridad, sesión e idioma. El sitio no funciona sin ellas.', on: true, lock: true, list: [['mi-session', 'Sesión segura', 'Sesión'], ['mi-csrf', 'Protección de formularios', 'Sesión'], ['movein-language', 'Idioma elegido', '12 meses']] },
    { k: 'pref', n: 'Preferencias', d: 'Recuerdan país, moneda y tus búsquedas recientes.', on: true, list: [['movein-country', 'País', '12 meses'], ['movein-currency', 'Moneda', '12 meses'], ['mi-recent', 'Búsquedas recientes', '6 meses']] },
    { k: 'ana', n: 'Analítica', d: 'Miden de forma agregada cómo se usa el sitio para mejorarlo.', on: false, list: [['_mi_a', 'Identificador anónimo de visita', '13 meses'], ['_mi_a_s', 'Sesión de analítica', '30 min']] },
    { k: 'map', n: 'Mapas de terceros', d: 'Cargan las teselas del mapa (OpenStreetMap) y pueden compartir tu IP.', on: true, list: [['osm-tiles', 'Teselas de mapa', 'Sin cookie propia']] },
    { k: 'mkt', n: 'Marketing', d: 'Muestran anuncios de MOVE IN relevantes fuera del sitio.', on: false, list: [['_mi_m', 'Audiencias de campañas', '90 días']] },
  ];
  function ckState() { try { return JSON.parse(localStorage.getItem('mi-consent-detail')) || {}; } catch (e) { return {}; } }
  reg('MX-SCR-008', {
    title: 'Cookies y preferencias',
    normal: id => {
      const saved = ckState(), val = c => (c.lock ? true : saved[c.k] !== undefined ? saved[c.k] : c.on);
      mount(id, `${bgExplore()}<div class="mk-scrim" id="mk-scrim"></div>
      <aside class="mk-cbanner" id="mk-cb" role="dialog" aria-labelledby="mk-cb-t" aria-modal="false"><div class="mk-cb-h">${ic('cookie', 24)}<h2 id="mk-cb-t">Tu privacidad, tu decisión</h2></div><p>Usamos cookies necesarias para que el sitio funcione y, si lo permites, otras para mejorar tu experiencia. Puedes cambiar tu elección cuando quieras. <a class="mk-link-red" href="MX-SCR-123.html">Aviso de privacidad</a></p>
        <div class="mk-row left"><button class="mk-btn mk-btn-dark" data-a="acc">Aceptar todas</button><button class="mk-btn mk-btn-light" data-a="rej">Solo necesarias</button><button class="mk-btn mk-btn-ghost" data-a="cfg">Personalizar</button></div></aside>
      <section class="mk-modal" id="mk-cm" role="dialog" aria-modal="true" aria-labelledby="mk-cm-t"><header class="mk-modal-h"><div><h1 id="mk-cm-t">Preferencias de cookies</h1><p>Elige qué podemos guardar en tu dispositivo, conforme a la LFPDPPP. Las necesarias siempre están activas.</p></div><button class="mk-x" data-a="close" aria-label="Cerrar">${ic('close', 20)}</button></header>
        <div class="mk-modal-b">${CK.map(c => `<div class="mk-ck"><div class="mk-ck-r"><div><b>${c.n}</b><p>${c.d}</p></div>${c.lock ? '<span class="mk-badge-ok">Siempre activas</span>' : `<label class="mk-switch"><input type="checkbox" data-k="${c.k}" role="switch" aria-label="${c.n}" ${val(c) ? 'checked' : ''}><span class="mk-sw"></span></label>`}</div>
          <details><summary>Ver detalle (${c.list.length})</summary><table class="mk-tbl"><thead><tr><th>Nombre</th><th>Finalidad</th><th>Duración</th></tr></thead><tbody>${c.list.map(r => `<tr><td><code>${r[0]}</code></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></details></div>`).join('')}</div>
        <footer class="mk-modal-f"><a class="mk-link-red" href="MX-SCR-125.html">Ejercer derechos ARCO</a><div class="mk-row"><button class="mk-btn mk-btn-light" data-a="rej">Rechazar opcionales</button><button class="mk-btn mk-btn-light" data-a="acc">Aceptar todas</button><button class="mk-btn mk-btn-dark" data-a="save">Guardar preferencias</button></div></footer></section>`);
      const showBanner = Q.get('vista') === 'banner';
      document.body.classList.toggle('mk-cm-off', showBanner); document.body.classList.toggle('mk-cb-off', !showBanner);
      const persist = o => { localStorage.setItem('mi-consent-detail', JSON.stringify(o)); localStorage.setItem('mi-consent', String(!!o.ana)); };
      const read = () => { const o = {}; $$('#mk-cm [data-k]').forEach(i => o[i.dataset.k] = i.checked); return o; };
      app().addEventListener('click', e => {
        const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
        if (a === 'cfg') { document.body.classList.remove('mk-cm-off'); document.body.classList.add('mk-cb-off'); }
        if (a === 'close') { document.body.classList.add('mk-cm-off'); document.body.classList.remove('mk-cb-off'); }
        if (a === 'acc') { CK.forEach(c => { const i = $(`#mk-cm [data-k="${c.k}"]`); if (i) i.checked = true; }); persist(read()); say('Aceptaste todas las cookies'); done(); }
        if (a === 'rej') { CK.forEach(c => { const i = $(`#mk-cm [data-k="${c.k}"]`); if (i) i.checked = false; }); persist(read()); say('Solo usaremos las cookies necesarias'); done(); }
        if (a === 'save') { persist(read()); say('Preferencias guardadas'); done(); }
      });
      const done = () => { document.body.classList.add('mk-cm-off', 'mk-cb-off', 'mk-done'); setTimeout(() => { if (!document.documentElement.classList.contains('capture-mode') && Q.get('vista') !== 'banner') location.href = 'MX-SCR-101.html'; }, 900); };
    },
    carga: id => mount(id, `${bgExplore()}<section class="mk-modal" aria-busy="true"><i class="mk-sk mk-sk-h"></i>${[1, 2, 3, 4].map(() => '<i class="mk-sk mk-sk-row"></i>').join('')}</section>`),
    copy: { vacio: { t: 'No hay cookies para configurar', d: 'Este sitio no registra cookies opcionales en este momento.' }, error: { t: 'No pudimos guardar tus preferencias', d: 'Tu elección no se guardó. Intenta de nuevo; las cookies necesarias siguen activas.', a: ['Reintentar', 'reload'] } },
  });

  /* ═══════════ 009 · Idioma, país y moneda ═══════════ */
  const PAISES = { MX: { n: 'México', m: ['MXN'], d: 'Pesos mexicanos' }, DO: { n: 'República Dominicana', m: ['USD', 'DOP'], d: 'Dólares o pesos dominicanos' } };
  const fmt = (v, cur) => new Intl.NumberFormat(cur === 'MXN' ? 'es-MX' : cur === 'DOP' ? 'es-DO' : 'en-US', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v);
  function selModal(id, errMode) {
    const st = { l: localStorage.getItem('movein-language') || 'es', c: localStorage.getItem('movein-country') || 'MX', m: localStorage.getItem('movein-currency') || 'USD' };
    if (!PAISES[st.c]) st.c = 'MX';
    const off = stateOf() === 'offline';
    const fix = () => { if (!PAISES[st.c].m.includes(st.m)) st.m = PAISES[st.c].m[0]; };
    const prev = () => { const base = st.c === 'MX' ? 5200000 : 149000; return st.c === 'MX' ? fmt(base, 'MXN') : fmt(st.m === 'DOP' ? 8940000 : base, st.m); };
    const draw = () => {
      fix();
      $('#mk-lang').innerHTML = [['es', 'Español', 'México'], ['en', 'English', 'United States'], ['l3', 'Idioma 3', 'Pendiente de definir']].map(l => `<button class="mk-opt ${st.l === l[0] ? 'on' : ''}" data-l="${l[0]}" role="radio" aria-checked="${st.l === l[0]}" ${l[0] === 'l3' ? 'disabled' : ''}><b>${l[1]}</b><small>${l[2]}</small>${st.l === l[0] ? ic('check', 18) : ''}</button>`).join('');
      $('#mk-pais').innerHTML = Object.entries(PAISES).map(([k, p]) => `<button class="mk-opt mk-opt-c ${st.c === k ? 'on' : ''}" data-c="${k}" role="radio" aria-checked="${st.c === k}"><span class="mk-cc">${k}</span><span><b>${p.n}</b><small>${p.d}</small></span>${st.c === k ? ic('check', 18) : ''}</button>`).join('');
      $('#mk-mon').innerHTML = ['MXN', 'USD', 'DOP'].map(m => { const ok = PAISES[st.c].m.includes(m); return `<button class="mk-seg ${st.m === m ? 'on' : ''}" data-m="${m}" role="radio" aria-checked="${st.m === m}" ${ok ? '' : 'disabled'}>${m}</button>`; }).join('');
      $('#mk-mon-h').textContent = st.c === 'MX' ? 'En México todos los precios se muestran en pesos mexicanos (MXN).' : 'En República Dominicana cada anuncio indica su moneda; aquí eliges cómo verla. Referencia: 1 USD = 59 DOP.';
      $('#mk-prev').innerHTML = `<span>Vista previa</span><b>${prev()}</b><small>${st.c === 'MX' ? 'Departamento · Polanco' : 'Apartamento · Vista Cana'} · ${st.l === 'en' ? 'For sale' : 'En venta'}</small>`;
    };
    document.body.classList.add('mk-body');
    mount(id, `${bgExplore()}<div class="mk-scrim on" id="mk-scrim"></div>
    <section class="mk-modal mk-sel" role="dialog" aria-modal="true" aria-labelledby="mk-sel-t"><span class="mk-grab" aria-hidden="true"></span><header class="mk-modal-h"><div><h1 id="mk-sel-t">Idioma, país y moneda</h1><p>Elige cómo quieres ver MOVE IN. Puedes cambiarlo cuando quieras.</p></div><button class="mk-x" id="mk-sel-x" aria-label="Cerrar">${ic('close', 20)}</button></header>
      ${errMode ? `<div class="mk-inline-err" role="alert">${ic('alert', 20)}<div><b>No pudimos guardar tus preferencias</b><span>Revisa tu conexión e intenta de nuevo.</span></div></div>` : ''}${off ? `<div class="mk-inline-note" role="status">${ic('wifioff', 18)}<span>Sin conexión: guardaremos tu elección en este dispositivo.</span></div>` : ''}
      <div class="mk-modal-b"><h2 class="mk-sh">Idioma</h2><div class="mk-opts" id="mk-lang" role="radiogroup" aria-label="Idioma"></div>
        <h2 class="mk-sh">País</h2><div class="mk-opts mk-opts-2" id="mk-pais" role="radiogroup" aria-label="País"></div>
        <h2 class="mk-sh">Moneda</h2><div class="mk-segs" id="mk-mon" role="radiogroup" aria-label="Moneda"></div><p class="mk-muted" id="mk-mon-h"></p><div class="mk-prev" id="mk-prev" aria-live="polite"></div></div>
      <footer class="mk-modal-f"><button class="mk-btn mk-btn-ghost" id="mk-cancel">Cancelar</button><button class="mk-btn mk-btn-dark" id="mk-apply"><span class="mk-btn-t">Aplicar preferencias</span></button></footer></section>`);
    draw();
    const m = $('.mk-sel');
    m.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.l) st.l = b.dataset.l; if (b.dataset.c) st.c = b.dataset.c; if (b.dataset.m) st.m = b.dataset.m; if (b.dataset.l || b.dataset.c || b.dataset.m) draw(); });
    const back = () => { if (history.length > 1 && document.referrer) history.back(); else location.href = 'MX-SCR-101.html'; };
    $('#mk-sel-x').onclick = back; $('#mk-cancel').onclick = back; $('#mk-scrim').onclick = back;
    $('#mk-apply').onclick = e => {
      const b = e.currentTarget; b.classList.add('is-load'); b.disabled = true;
      setTimeout(() => { fix(); localStorage.setItem('movein-language', st.l); localStorage.setItem('movein-country', st.c); localStorage.setItem('movein-currency', st.m); say(`Preferencias guardadas · ${PAISES[st.c].n} · ${st.m}`); setTimeout(() => { if (!document.documentElement.classList.contains('capture-mode')) location.href = 'MX-SCR-101.html'; }, 700); }, 600);
    };
  }
  reg('MX-SCR-009', {
    title: 'Idioma, país y moneda',
    normal: id => selModal(id, false),
    carga: id => mount(id, `${bgExplore()}<div class="mk-scrim on"></div><section class="mk-modal mk-sel" aria-busy="true"><i class="mk-sk mk-sk-h"></i><i class="mk-sk mk-sk-row"></i><i class="mk-sk mk-sk-row"></i><i class="mk-sk mk-sk-row"></i></section>`),
    estados: { error: id => selModal(id, true), offline: id => selModal(id, false) },
    copy: { vacio: { t: 'No hay países disponibles', d: 'No pudimos cargar la lista de países y monedas.', a: ['Volver al inicio', 'MX-SCR-101.html'] } },
  });

})();

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar
