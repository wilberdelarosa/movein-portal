;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('visitas')<0)window.MXP={};})(); // compuerta ronda F: no borrar
// Área «visitas»: sobrescribe pantallas registrándolas en window.MXP['MX-SCR-NNN'] (se carga después de grupos/).
// 112 interés · 113 agendar visita · 114 acuse honesto · 306 visitas del cliente · 502 agenda del asesor · 615 visitas en CMS.
window.MXP = window.MXP || {};
(function () {
  const K = window.MXK || {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const Q = () => new URLSearchParams(location.search);
  const catalogo = () => Q().get('catalogo-dev') === '1' && ['localhost', '127.0.0.1'].includes(location.hostname) && location.port === '8000';
  const contexto = () => catalogo() ? '&catalogo-dev=1&origen=' + encodeURIComponent(Q().get('origen') || '') : '';
  const devLocal = () => (catalogo() || Q().get('dev-api') === '1') && ['localhost', '127.0.0.1'].includes(location.hostname) && location.port === '8000';
  let devAttempt = null, devPending = false;
  const enviarDev = async data => {
    if (devPending) throw new Error('Hay una solicitud en curso');
    devPending = true; sessionStorage.removeItem('movein-dev-receipt');
    try {
      const fingerprint = JSON.stringify(data);
      if (!devAttempt || devAttempt.fingerprint !== fingerprint) devAttempt = { fingerprint, id: crypto.randomUUID() };
      const r = await fetch('http://127.0.0.1:3001/api/solicitudes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, idempotencia: devAttempt.id }) });
      const result = await r.json(); if (!r.ok) throw new Error(result.error || 'No se pudo guardar');
      sessionStorage.setItem('movein-dev-receipt', result.id);
    } finally { devPending = false; }
  };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = () => window.MOVEIN_PROPERTIES || [];
  const stt = () => { let s = Q().get('estado') || 'normal'; return s === 'sin-permisos' ? 'sinpermiso' : s; };
  const HOY = new Date(); HOY.setHours(0, 0, 0, 0);
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = s => { const [y, m, d] = String(s || iso(HOY)).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const diffDays = (a, b) => Math.round((parse(iso(a)) - parse(iso(b))) / 864e5);
  const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
  const lbl = (d, o) => d.toLocaleDateString('es-MX', o || { weekday: 'long', day: 'numeric', month: 'long' }).replace(/\./g, '');
  const lblL = d => cap(lbl(d));
  const lblS = d => lbl(d, { day: 'numeric', month: 'short' });
  const lblDow = d => cap(lbl(d, { weekday: 'short' })).slice(0, 3);
  const price = p => {
    if (!p || p.precio === null || p.precio === undefined) return 'Precio a consultar';
    const base = typeof window.money === 'function' ? window.money(p) : String(p.precio);
    const mensual = p.tipo === 'renta' || p.periodo_precio === 'mensual';
    return base + (mensual ? ' / mes' : '');
  };
  const foto = (p, i) => {
    if (!p) return '';
    if (catalogo()) return p.imagen || '';
    return '../' + (window.fotoDe ? window.fotoDe(p, i || 0) : (p.imagen || ''));
  };
  const prop = id => id ? P().find(p => p.id === id) : null;
  const defProp = () => P().find(p => p.id === 'MI-DO-025') || P().find(p => p.pais === 'DO' && p.tipo === 'venta') || P()[24] || P()[0] || { id: 'MI-0', titulo: 'Propiedad de ejemplo', zona: 'Polanco', precio: 1, moneda: 'MXN', tipo: 'venta', recamaras: 2, banos: 2, m2: 80, imagen: '' };
  let seleccion;
  /** QA-05: si llega ?id= explícito y no existe en el catálogo, devuelve missingId en vez de vincular otra propiedad. */
  const resolveProp = () => {
    if (catalogo()) return { ok: true, prop: seleccion };
    const reqId = (Q().get('id') || '').trim();
    if (reqId) {
      const found = prop(reqId);
      if (found) return { ok: true, prop: found };
      return { ok: false, missingId: reqId };
    }
    return { ok: true, prop: defProp(), isDefault: true };
  };
  const pAt = i => P()[(24 + i) % Math.max(1, P().length)] || defProp();

  const ico = {
    cal: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    video: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 10l6-3v10l-6-3"/></svg>',
    walk: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6-2-3 1-4 3 2 2 3M8 12l3-4"/></svg>',
    alert: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>',
    dl: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16"/></svg>'
  };

  /* ---------- zona horaria por mercado (QA-06) ---------- */
  const ZONAS = {
    DO: { tz: 'America/Santo_Domingo', ciudad: 'Punta Cana / Santo Domingo', gmt: 'GMT-4', off: '-0400', abbr: 'AST' },
    MX: { tz: 'America/Mexico_City', ciudad: 'Ciudad de México', gmt: 'GMT-6', off: '-0600', abbr: 'CST' }
  };
  const zonaDe = p => ZONAS[String((p && (p.pais || p.pais_codigo)) || '').toUpperCase() === 'DO' ? 'DO' : 'MX'];
  const zonaByTz = (tz, p) => Object.values(ZONAS).find(x => x.tz === tz) || zonaDe(p);
  const zonaLabel = z => `${z.tz} (${z.gmt})`;
  const zonaTxt = z => `${z.tz} (${z.gmt})`;
  /** Fecha de hoy en la zona del mercado, no la del navegador. */
  const hoyEn = z => { try { return parse(new Intl.DateTimeFormat('en-CA', { timeZone: z.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())); } catch (e) { return new Date(HOY); } };
  /** Instante (ISO) mostrado como fecha y hora local del mercado. */
  const horaLocal = (isoTs, z) => { const d = new Date(isoTs); try { return new Intl.DateTimeFormat('es-MX', { timeZone: z.tz, day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d).replace(/\./g, '') + ' h'; } catch (e) { return d.toLocaleString('es-MX'); } };

  /* ---------- almacenamiento seguro (localStorage + fallback memoria) ---------- */
  const MEM = (window.__viMem = window.__viMem || {});
  const lsLoad = (k, def = null) => {
    try { const raw = localStorage.getItem(k); if (raw != null) return JSON.parse(raw); } catch (e) { /* sin localStorage */ }
    return k in MEM ? MEM[k] : def;
  };
  const lsSave = (k, v) => {
    MEM[k] = v;
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin localStorage */ }
  };
  const store = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const load = k => { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } };

  /* ---------- estados unificados de visita (113 · 114 · 306 · 502 · 615) ---------- */
  const STATUS_META = {
    solicitada: { label: 'Solicitada', full: 'Solicitada · pendiente de confirmación del asesor', cls: 'warn', msg: 'Tu asesor confirmará el horario solicitado en menos de 2 h hábiles.' },
    confirmada: { label: 'Confirmada', full: 'Confirmada por tu asesor', cls: 'ok', msg: 'Tu cita está confirmada. Recibirás un recordatorio 24 h antes.' },
    reprogramada: { label: 'Reprogramada', full: 'Reprogramada · pendiente de reconfirmación', cls: 'info', msg: 'Registramos el nuevo horario solicitado; tu asesor lo confirmará pronto.' },
    cancelada: { label: 'Cancelada', full: 'Cancelada', cls: 'error', msg: 'Esta visita fue cancelada. Puedes agendar una nueva cuando quieras.' },
    completada: { label: 'Completada', full: 'Visita completada', cls: 'done', msg: 'Gracias por recorrer esta propiedad con MOVE IN.' }
  };
  const normStatus = s => {
    const v = String(s || 'solicitada').toLowerCase().trim();
    if (v === 'pendiente' || v === 'solicitada') return 'solicitada';
    if (v === 'confirmada') return 'confirmada';
    if (v === 'reprogramada') return 'reprogramada';
    if (v === 'cancelada') return 'cancelada';
    if (v === 'completada') return 'completada';
    return 'solicitada';
  };
  const stMeta = s => STATUS_META[normStatus(s)] || STATUS_META.solicitada;
  const statusBadge = (s, long = false) => {
    const k = normStatus(s), m = STATUS_META[k];
    return `<span class="badge ${m.cls} vi-st vi-st-${k}">${long ? m.full : m.label}</span>`;
  };

  /* ---------- almacén unificado de visitas (mi-visitas) y solicitudes ---------- */
  const VISITAS_K = 'mi-visitas';
  const SOL_K = 'vi-solicitudes';
  const DRAFT_K = 'vi-borrador';
  const BLOCKS_K = 'mi-agenda-bloqueos';
  const ASES = ['Asesor 1 · Punta Cana', 'Asesor 2 · Punta Cana', 'Asesor 3 · CDMX', 'Asesor 4 · CDMX'];
  const defaultAsesor = p => (zonaDe(p) === ZONAS.DO ? ASES[0] : ASES[2]);

  const seedVisitas = () => {
    const mk = (folio, pi, offD, hora, modo, status, cliente, leadId, asesor, forClient) => {
      const p = pAt(pi), z = zonaDe(p);
      return {
        folio, propId: p.id, propTitulo: p.titulo, propZona: p.zona,
        fecha: iso(addD(HOY, offD)), hora, modo: modo === 'V' ? 'Videollamada' : 'Presencial',
        zona: z.tz, status, cliente, leadId, correo: 'contacto@ejemplo.com',
        tel: z === ZONAS.DO ? '+1 809 000 0000' : '+52 55 0000 0000',
        asistentes: '2 personas', notas: '', asesor,
        creada: addD(HOY, Math.min(offD - 1, -1)).toISOString(),
        origen: 'demo', forClient: !!forClient
      };
    };
    return [
      mk('VIS-1021', 1, 0, '09:00', 'P', 'confirmada', 'Cliente del lead L-1031', 'L-1031', ASES[0], false),
      mk('VIS-1022', 4, 0, '11:00', 'P', 'confirmada', 'Cliente del lead L-1038', 'L-1038', ASES[2], false),
      mk('VIS-1023', 6, 0, '16:00', 'V', 'solicitada', 'Cliente del lead L-1042', 'L-1042', ASES[0], false),
      mk('VIS-1024', 0, 1, '10:00', 'P', 'confirmada', 'Cliente del lead L-1027', 'L-1027', ASES[0], true),
      mk('VIS-1025', 8, 1, '12:00', 'P', 'solicitada', 'Cliente del lead L-1019', 'L-1019', 'Sin asignar', false),
      mk('VIS-1026', 3, 2, '16:00', 'P', 'solicitada', 'Cliente del lead L-1044', 'L-1044', ASES[1], true),
      mk('VIS-1027', 9, 2, '17:00', 'V', 'confirmada', 'Cliente del lead L-1046', 'L-1046', ASES[3], false),
      mk('VIS-1028', 2, 3, '11:00', 'P', 'confirmada', 'Cliente del lead L-1048', 'L-1048', ASES[2], false),
      mk('VIS-1029', 5, 4, '15:00', 'P', 'solicitada', 'Cliente del lead L-1050', 'L-1050', 'Sin asignar', false),
      mk('VIS-1030', 7, 5, '12:00', 'V', 'confirmada', 'Cliente del lead L-1051', 'L-1051', ASES[1], true),
      mk('VIS-1015', 2, -3, '11:00', 'P', 'completada', 'Cliente de muestra 1', 'L-1004', ASES[2], true),
      mk('VIS-1012', 5, -9, '17:00', 'P', 'completada', 'Cliente de muestra 2', 'L-0998', ASES[0], true),
      mk('VIS-1008', 9, -14, '10:00', 'P', 'cancelada', 'Cliente de muestra 3', 'L-0991', ASES[3], true)
    ];
  };

  const getVisitas = () => {
    const raw = lsLoad(VISITAS_K, null);
    if (Array.isArray(raw) && raw.length) {
      return raw.map(v => ({
        ...v,
        folio: v.folio || v.id,
        status: normStatus(v.status || v.e),
        modo: v.modo === 'V' ? 'Videollamada' : v.modo === 'P' ? 'Presencial' : (v.modo || 'Presencial'),
        asesor: v.asesor || 'Sin asignar'
      }));
    }
    const seeded = seedVisitas();
    lsSave(VISITAS_K, seeded);
    return seeded;
  };
  const saveVisitas = list => lsSave(VISITAS_K, list);
  const findVisita = folio => folio ? getVisitas().find(v => v.folio === folio) || null : null;
  const upsertVisita = visit => {
    const all = getVisitas();
    const idx = all.findIndex(v => v.folio === visit.folio);
    if (idx >= 0) all[idx] = { ...all[idx], ...visit };
    else all.unshift(visit);
    saveVisitas(all);
    return visit;
  };
  const updateVisita = (folio, patch) => {
    const all = getVisitas();
    const idx = all.findIndex(v => v.folio === folio);
    if (idx < 0) return null;
    all[idx] = { ...all[idx], ...patch, status: normStatus(patch.status || all[idx].status) };
    saveVisitas(all);
    // Mantener sincronizado también el historial de solicitudes para 114
    const sAll = sols();
    const sIdx = sAll.findIndex(x => x.folio === folio);
    if (sIdx >= 0) {
      sAll[sIdx] = { ...sAll[sIdx], ...patch, status: all[idx].status };
      lsSave(SOL_K, sAll);
      store(SOL_K, sAll);
    }
    return all[idx];
  };

  const sols = () => {
    const ls = lsLoad(SOL_K, null);
    if (Array.isArray(ls)) return ls;
    const ss = load(SOL_K);
    return Array.isArray(ss) ? ss : [];
  };
  const solDe = folio => {
    if (!folio) return null;
    const v = findVisita(folio);
    if (v && v.origen === 'usuario') {
      const s = sols().find(x => x.folio === folio);
      return {
        tipo: 'visita', id: v.propId, propTitulo: v.propTitulo, propZona: v.propZona,
        folio: v.folio, status: v.status, fecha: v.fecha, hora: v.hora, modo: v.modo,
        zona: v.zona, asesor: v.asesor, n: v.cliente, c: v.correo, tel: v.tel,
        a: v.asistentes, m: v.notas, creada: v.creada, cola: !!(s && s.cola), registro: s && s.registro || ''
      };
    }
    return sols().find(s => s.folio === folio) || null;
  };
  const nuevoFolio = tipo => {
    const pref = tipo === 'visita' ? 'VIS-' : 'INT-';
    const usados = new Set([...sols().map(x => x.folio), ...getVisitas().map(x => x.folio)]);
    for (let i = 0; i < 40; i++) {
      const f = pref + String(Math.floor(4000 + Math.random() * 5999));
      if (!usados.has(f)) return f;
    }
    return pref + String(Date.now()).slice(-4);
  };
  /** Registra la solicitud una sola vez: misma huella → mismo folio (idempotente). */
  const registrar = data => {
    const huella = JSON.stringify(data), all = sols(), prev = all.find(s => s.huella === huella);
    if (prev) return prev;
    const folio = nuevoFolio(data.tipo);
    const creada = new Date().toISOString();
    const s = { ...data, huella, folio, creada };
    const next = [...all, s].slice(-30);
    lsSave(SOL_K, next);
    store(SOL_K, next);
    if (data.tipo === 'visita') {
      upsertVisita({
        folio,
        propId: data.id,
        propTitulo: data.propTitulo || (prop(data.id)?.titulo || 'Propiedad'),
        propZona: data.propZona || (prop(data.id)?.zona || ''),
        fecha: data.fecha,
        hora: data.hora,
        modo: data.modo || 'Presencial',
        zona: data.zona,
        status: 'solicitada',
        cliente: data.n,
        leadId: 'WEB-' + folio.slice(-4),
        correo: data.c,
        tel: data.tel,
        lada: data.lada,
        ladaPais: data.ladaPais,
        asistentes: data.a || '2 personas',
        notas: data.m || '',
        asesor: data.asesor || defaultAsesor(prop(data.id)),
        creada,
        origen: 'usuario',
        forClient: true
      });
    }
    return s;
  };

  /* ---------- prefijos, borrador y validación inline (QA-12) ---------- */
  const telCompleto = (lada, t) => { t = (t || '').trim(); return t.startsWith('+') ? t : ((lada || '') + ' ' + t).trim(); };
  const LADAS = [['+1', 'DO', '809 000 0000'], ['+52', 'MX', '55 0000 0000'], ['+1', 'US', '305 000 0000'], ['+34', 'ES', '600 000 000'], ['+57', 'CO', '300 000 0000']];
  const ladaDefaultPais = p => (zonaDe(p) === ZONAS.DO ? 'DO' : 'MX');
  const ladaSel = (p, saved) => {
    const def = (saved.ladaManualProp === p.id && saved.ladaPais) ? saved.ladaPais : ladaDefaultPais(p);
    return `<select aria-label="Prefijo internacional" name="lada" id="vi-lada">${LADAS.map(([c, k]) => `<option value="${c}" data-pais="${k}" ${k === def ? 'selected' : ''}>${c} ${k}</option>`).join('')}</select>`;
  };
  const ladaPh = pais => (LADAS.find(([, k]) => k === pais) || LADAS[1])[2];
  const ladaVal = f => f.lada ? { lada: f.lada.value, ladaPais: f.lada.selectedOptions[0]?.dataset.pais || '' } : { lada: '', ladaPais: '' };
  /** Conserva lo escrito mientras dura la sesión: si falla el envío o se vuelve atrás, nada se pierde. */
  const guardarBorrador = (f, propId, ladaChanged = false) => {
    const d = load(DRAFT_K) || {};
    ['n', 'c', 't', 'plazo', 'op', 'via', 'a'].forEach(k => { if (f[k] && 'value' in f[k]) d[k] = f[k].value; });
    if (f.m) d['m_' + f.id] = f.m.value;
    if (propId) d.id = propId;
    Object.assign(d, ladaVal(f));
    if (ladaChanged && propId) d.ladaManualProp = propId;
    store(DRAFT_K, d);
  };
  const borrador = () => ({ ...(load('vi-lead') || {}), ...(load(DRAFT_K) || {}) });

  /* ---------- envío: estados claros y doble envío bloqueado (QA-12) ---------- */
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('capture-mode');
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const btnEstado = (btns, estado, txt) => btns.forEach(b => {
    if (!b) return;
    if (!b.dataset.txt) b.dataset.txt = b.textContent.trim();
    b.dataset.estado = estado; b.disabled = estado !== 'listo';
    b.setAttribute('aria-busy', estado === 'enviando' ? 'true' : 'false');
    b.innerHTML = estado === 'enviando' ? `<span class="vi-spin" aria-hidden="true"></span>${txt || 'Enviando…'}` : estado === 'hecho' ? `<span class="vi-tick" aria-hidden="true">${ico.check}</span>${txt || 'Enviada'}` : esc(b.dataset.txt);
  });
  const avisoEnvio = (box, msg) => { if (!box) return; box.hidden = !msg; box.textContent = msg || ''; };
  /** Ejecuta el envío una sola vez; si falla, devuelve el formulario intacto con el error junto al botón. */
  const enviarUnaVez = async ({ form, btns, box, txtEnviando, txtHecho, accion }) => {
    if (form.dataset.enviando === '1') return;
    form.dataset.enviando = '1'; form.setAttribute('aria-busy', 'true'); avisoEnvio(box, '');
    btnEstado(btns, 'enviando', txtEnviando);
    try {
      const destino = await accion();
      btnEstado(btns, 'hecho', txtHecho);
      if (!reduce()) { await espera(380); document.getElementById('main')?.classList.add('vi-saliendo'); await espera(220); }
      location.href = destino;
    } catch (err) {
      form.dataset.enviando = ''; form.removeAttribute('aria-busy'); btnEstado(btns, 'listo');
      avisoEnvio(box, 'No pudimos enviar tu solicitud' + (err && err.message ? ': ' + err.message : '') + '. Tus datos siguen aquí; revisa la conexión e inténtalo de nuevo.');
    }
  };

  /* ---------- marco público y estados (112–114) ---------- */
  const frame = (cls, html, st) => {
    const off = st === 'offline' ? '<div class="vi-offline" role="status">⌁ Vista de demostración sin conexión · la solicitud queda en cola en este navegador.</div>' : '';
    document.title = (document.body.dataset.screen === 'MX-SCR-112' ? 'Contactar por esta propiedad' : document.body.dataset.screen === 'MX-SCR-113' ? 'Agendar visita' : 'Acuse de solicitud') + ' · MOVE IN';
    $('#app').innerHTML = `${publicNav()}<main class="vi-main ${cls}" id="main">${off}${html}</main>${footer()}`;
  };
  const skel = (kind) => `<div class="vi-wrap" aria-busy="true" aria-label="Cargando"><div class="vi-sk vi-sk-b" style="width:180px"></div><div class="vi-grid ${kind === 'c' ? 'vi-grid-c' : ''}"><div class="vi-card vi-sk-card">${[60, 100, 100, 100, 70, 100, 45].map(w => `<div class="vi-sk" style="width:${w}%"></div>`).join('')}<div class="vi-sk vi-sk-h"></div></div><div class="vi-card vi-sk-card"><div class="vi-sk vi-sk-img"></div><div class="vi-sk" style="width:70%"></div><div class="vi-sk" style="width:40%"></div></div></div></div>`;
  const stateBox = (st) => {
    const m = {
      vacio: ['🏠', 'Esta propiedad ya no está disponible', 'Pudo haberse rentado, vendido o pausado. Te mostramos otras opciones parecidas.', '<a class="btn vi-cta-red" href="MX-SCR-103.html">Explorar propiedades</a><a class="btn btn-outline" href="MX-SCR-112.html">Hablar con un Concierge</a>'],
      error: ['!', 'No pudimos cargar el formulario', 'Hubo un problema de conexión con el servidor. Tus datos no se enviaron: reintenta en unos segundos. Código MX-ERR-503.', '<button class="btn vi-cta-red" onclick="location.search=\'\'">↻ Reintentar</button><a class="btn btn-outline" href="MX-SCR-101.html">Ir al inicio</a>'],
      sinpermiso: ['🔒', 'No tienes acceso a esta solicitud', 'El enlace corresponde a otra cuenta o ya venció. Inicia sesión con la cuenta que usaste para solicitarla.', '<a class="btn vi-cta-red" href="MX-SCR-201.html">Iniciar sesión</a><a class="btn btn-outline" href="MX-SCR-101.html">Volver al inicio</a>']
    }[st];
    return `<div class="vi-wrap"><div class="vi-state" role="status"><span class="vi-state-i">${m[0]}</span><h1>${m[1]}</h1><p>${m[2]}</p><div class="vi-state-a">${m[3]}</div></div></div>`;
  };
  /** QA-05: vista recuperable cuando ?id= no coincide con ninguna propiedad del catálogo. */
  const notFoundBox = (missingId) => `<div class="vi-wrap vi-narrow">
    <section class="vi-state vi-notfound" role="alert" aria-labelledby="vi-nf-h1">
      <span class="vi-state-i" aria-hidden="true">${ico.alert}</span>
      <p class="vi-kicker">Propiedad no encontrada</p>
      <h1 id="vi-nf-h1">No encontramos la propiedad «${esc(missingId)}»</h1>
      <p>El enlace puede estar desactualizado o la propiedad pudo haberse vendido, rentado o despublicado. No vinculamos otra propiedad por tu seguridad.</p>
      <div class="vi-state-a">
        <a class="btn vi-cta-red" href="MX-SCR-103.html">Explorar propiedades</a>
        <a class="btn btn-outline" href="MX-SCR-101.html">Volver al inicio</a>
      </div>
    </section></div>`;
  const gate = (cls, kind) => {
    const st = stt();
    if (st === 'carga') { frame(cls, skel(kind), st); return true; }
    if (['vacio', 'error', 'sinpermiso'].includes(st)) { frame(cls, stateBox(st), st); return true; }
    return false;
  };
  const propCard = (p, extra = '') => `<article class="vi-prop">
    <a class="vi-prop-img" href="MX-SCR-107.html?id=${esc(p.id)}${contexto()}">${catalogo() && !p.imagen ? '<span class="vi-noph">Sin fotografía</span>' : `<img src="${foto(p, 0)}" alt="Foto de ${esc(p.tipoInmueble || 'propiedad')} en ${esc(p.zona)}">`}<span class="vi-prop-badge">${p.tipo === 'renta' ? 'En renta' : 'En venta'}</span></a>
    <div class="vi-prop-i"><h3><a href="MX-SCR-107.html?id=${esc(p.id)}${contexto()}">${esc(p.titulo)}</a></h3>
    <p class="muted">${ico.pin} ${esc(p.zona)}${p.paisNombre ? ', ' + esc(p.paisNombre) : ''}</p>
    <p class="vi-prop-m">${p.recamaras || 0} rec · ${p.banos || 0} baños · ${p.m2 || 0} m²</p><b class="vi-price">${price(p)}</b>${extra}</div></article>`;
  const conc = (asesor) => `<div class="vi-conc"><span class="vi-av" aria-hidden="true">C</span><div><b>${esc(asesor || 'Property Concierge')}</b><p class="muted">Asesoría directa · sin costo</p></div><span class="vi-online">● Disponible</span></div>`;
  const fieldErr = (f, m) => { const w = f.closest('.vi-f'); if (!w) return; w.classList.toggle('invalid', !!m); const e = $('.vi-err', w); if (e) e.textContent = m || ''; f.setAttribute('aria-invalid', m ? 'true' : 'false'); };
  const okMail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const okTel = v => v.replace(/\D/g, '').length >= 8;
  const chipGroup = (name, opts, sel, aria) => `<div class="vi-chips" role="radiogroup" aria-label="${aria}">${opts.map(o => `<button type="button" role="radio" aria-checked="${o === sel}" class="vi-chip ${o === sel ? 'on' : ''}" data-grp="${name}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;

  document.addEventListener('click', e => {
    const c = e.target.closest('.vi-chip[data-grp]'); if (!c) return;
    $$(`.vi-chip[data-grp="${c.dataset.grp}"]`, c.closest('form,.vi-card,main') || document).forEach(x => { const on = x === c; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
    const f = c.closest('form'), h = (f || c.closest('.vi-card'))?.querySelector(`input[name="${c.dataset.grp}"]`); if (h) h.value = c.dataset.v;
    if (f) guardarBorrador(f, f.dataset.propId);
  });

  const telField = (p, saved) => {
    const defPais = (saved.ladaManualProp === p.id && saved.ladaPais) ? saved.ladaPais : ladaDefaultPais(p);
    return `<div class="vi-f"><label for="vi-t">Teléfono / WhatsApp <span class="req" aria-hidden="true">*</span></label><div class="vi-tel">${ladaSel(p, saved)}<input class="input" id="vi-t" name="t" type="tel" autocomplete="tel-national" inputmode="tel" placeholder="${ladaPh(defPais)}" value="${esc(saved.t || '')}" aria-describedby="vi-t-e" required></div><small class="vi-err" id="vi-t-e" role="alert"></small></div>`;
  };
  const valContacto = (f, chk) => {
    chk(f.n, f.n.value.trim().length < 3 ? 'Escribe tu nombre completo (mínimo 3 caracteres).' : '');
    chk(f.c, !f.c.value.trim() ? 'Escribe tu correo electrónico.' : !okMail(f.c.value.trim()) ? 'Revisa el formato del correo (nombre@ejemplo.com).' : '');
    chk(f.t, !f.t.value.trim() ? 'Escribe tu número de teléfono.' : !okTel(f.t.value) ? 'Escribe al menos 8 dígitos.' : '');
  };
  const valConsent = (f, bad) => {
    const okE = $('#vi-ok-e');
    if (okE) okE.textContent = f.ok.checked ? '' : 'Para continuar, acepta el aviso de privacidad.';
    f.ok.setAttribute('aria-invalid', f.ok.checked ? 'false' : 'true');
    f.ok.closest('.vi-chk')?.classList.toggle('invalid', !f.ok.checked);
    return !f.ok.checked && !bad ? f.ok : bad;
  };
  const vivo = (f, propId) => {
    f.dataset.propId = propId || '';
    f.addEventListener('input', e => {
      const t = e.target;
      if (t.matches('.input,textarea') && t.closest('.vi-f.invalid')) fieldErr(t, '');
      guardarBorrador(f, propId);
    });
    f.addEventListener('change', e => {
      const isLada = e.target && e.target.name === 'lada';
      if (isLada && f.t) {
        const pais = e.target.selectedOptions[0]?.dataset.pais || 'MX';
        f.t.placeholder = ladaPh(pais);
      }
      guardarBorrador(f, propId, isLada);
    });
    f.addEventListener('blur', e => {
      if (e.target === f.c && f.c.value) fieldErr(f.c, okMail(f.c.value.trim()) ? '' : 'Revisa el formato del correo (nombre@ejemplo.com).');
    }, true);
    f.ok.addEventListener('change', () => {
      if (f.ok.checked) {
        $('#vi-ok-e').textContent = '';
        f.ok.setAttribute('aria-invalid', 'false');
        f.ok.closest('.vi-chk')?.classList.remove('invalid');
      }
    });
  };

  /* ================= 112 · Formulario de interés (QA-05 · QA-12) ================= */
  const PLAZOS = ['Lo antes posible', 'En 1 a 3 meses', 'En 3 a 6 meses', 'Solo estoy explorando'];
  MXP['MX-SCR-112'] = () => {
    if (gate('vi-112', 'f')) return;
    const st = stt(), res = resolveProp();
    if (!res.ok) { frame('vi-112', notFoundBox(res.missingId), st); return; }
    const p = res.prop, saved = borrador(), z = zonaDe(p);
    const op = saved.id === p.id && saved.op ? saved.op : (p.tipo === 'renta' ? 'Rentar' : 'Comprar');
    const via = saved.via || 'WhatsApp';
    const plazoSel = PLAZOS.includes(saved.plazo) ? saved.plazo : PLAZOS[1];
    frame('vi-112', `<div class="vi-wrap">
      <a class="vi-back" href="MX-SCR-107.html?id=${esc(p.id)}${contexto()}">← Volver a la propiedad</a>
      <div class="vi-grid">
        <section class="vi-card vi-form-card" aria-labelledby="vi-h1">
          <p class="vi-kicker">Solicitar información</p>
          <h1 id="vi-h1">Cuéntanos qué te interesa</h1>
          <p class="vi-lead">${devLocal() ? 'Prueba local: usa correo @ejemplo.com y teléfono con prefijo internacional (por ejemplo, +525500000000). No se envía a MOVE IN ni al CRM.' : 'Un Property Concierge te responderá con disponibilidad real, requisitos y opciones de visita.'}</p>
          <form id="vi-f112" novalidate>
            <input type="hidden" name="op" value="${esc(op)}"><input type="hidden" name="via" value="${esc(via)}">
            <div class="vi-f"><label id="vi-l-op">Motivo de tu consulta</label>${chipGroup('op', ['Comprar', 'Rentar', 'Invertir'], op, 'Motivo de interés')}</div>
            <div class="vi-row2">
              <div class="vi-f"><label for="vi-n">Nombre completo <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-n" name="n" autocomplete="name" placeholder="Tu nombre y apellido" value="${esc(saved.n || '')}" aria-describedby="vi-n-e" required><small class="vi-err" id="vi-n-e" role="alert"></small></div>
              <div class="vi-f"><label for="vi-c">Correo electrónico <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-c" name="c" type="email" autocomplete="email" placeholder="nombre@ejemplo.com" value="${esc(saved.c || '')}" aria-describedby="vi-c-e" required><small class="vi-err" id="vi-c-e" role="alert"></small></div>
            </div>
            <div class="vi-row2">
              ${telField(p, saved)}
              <div class="vi-f"><label for="vi-p">Plazo de mudanza</label><select id="vi-p" name="plazo">${PLAZOS.map(x => `<option value="${esc(x)}" ${x === plazoSel ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>
            </div>
            <div class="vi-f"><label>Modalidad de contacto preferida</label>${chipGroup('via', ['WhatsApp', 'Llamada', 'Correo'], via, 'Medio de contacto preferido')}</div>
            <div class="vi-f"><label for="vi-m">Comentarios <span class="muted">(opcional)</span></label><textarea id="vi-m" name="m" rows="4" maxlength="500" placeholder="Ej. Me interesa conocer disponibilidad, formas de pago y si aceptan mascotas.">${esc(saved['m_vi-f112'] || saved.m || '')}</textarea><small class="vi-cnt muted" id="vi-cnt">0 / 500</small></div>
            <div class="vi-consent">
              <label class="vi-chk"><input type="checkbox" name="ok" id="vi-ok" aria-describedby="vi-ok-e"><span>Acepto el <a href="MX-SCR-123.html">aviso de privacidad</a> y que MOVE IN me contacte sobre esta propiedad. <span class="req" aria-hidden="true">*</span></span></label>
              <small class="vi-err vi-err-c" id="vi-ok-e" role="alert"></small>
              <label class="vi-chk vi-chk-opt"><input type="checkbox" name="news" id="vi-news"><span>Quiero recibir alertas y novedades de propiedades similares. <span class="muted">(opcional)</span></span></label>
            </div>
            <p class="vi-senderr" id="vi-senderr" role="alert" hidden></p>
            <div class="vi-actions">
              <button class="btn vi-send" type="submit" id="vi-go">Enviar interés</button>
              <a class="btn btn-outline vi-alt-btn" href="MX-SCR-113.html?id=${esc(p.id)}${contexto()}">${ico.cal} Prefiero agendar visita</a>
            </div>
            <p class="vi-fine">${ico.shield} Prototipo local: tu solicitud se guarda en este navegador con su folio y plazo elegido; no se envía a un CRM externo.</p>
          </form>
        </section>
        <aside class="vi-side" aria-label="Resumen de la propiedad">
          <div class="vi-card vi-sticky">${propCard(p)}${conc(defaultAsesor(p))}
            <ul class="vi-bul"><li>Sin costo ni compromiso</li><li>Información verificada por el equipo</li><li>Mercado: ${esc(z.ciudad)} (${z.gmt})</li></ul></div>
        </aside>
      </div></div>`, st);
    const f = $('#vi-f112'), ta = $('#vi-m'), cnt = $('#vi-cnt');
    const upd = () => { cnt.textContent = ta.value.length + ' / 500'; }; ta.addEventListener('input', upd); upd();
    vivo(f, p.id);
    const val = () => {
      let bad = null; const chk = (el, m) => { fieldErr(el, m); if (m && !bad) bad = el; };
      valContacto(f, chk); bad = valConsent(f, bad);
      if (bad) bad.focus();
      return !bad;
    };
    f.addEventListener('submit', e => {
      e.preventDefault();
      if (f.dataset.enviando === '1' || !val()) return;
      guardarBorrador(f, p.id);
      const { lada, ladaPais } = ladaVal(f);
      const datos = {
        tipo: 'interes', id: p.id, propTitulo: p.titulo, propZona: p.zona,
        n: f.n.value.trim(), c: f.c.value.trim(),
        lada, ladaPais, t: f.t.value.trim(), tel: telCompleto(lada, f.t.value),
        plazo: f.plazo ? f.plazo.value : '',
        op: f.op ? f.op.value : '',
        via: f.via ? f.via.value : '',
        m: f.m.value.trim(),
        news: !!(f.news && f.news.checked),
        zona: z.tz,
        asesor: defaultAsesor(p),
        cola: st === 'offline'
      };
      enviarUnaVez({
        form: f, btns: [$('#vi-go')], box: $('#vi-senderr'), txtEnviando: 'Enviando…', txtHecho: 'Interés enviado',
        accion: async () => {
          let registro = '';
          if (devLocal()) {
            await enviarDev({ tipo: 'interes', propiedad: p.id, nombre: datos.n, correo: datos.c, telefono: datos.tel.replace(/[ ()-]/g, ''), mensaje: datos.m, plazo_mudanza: datos.plazo, prefijo: lada, motivo: datos.op, modalidad_contacto: datos.via, consentimiento: { aceptado: f.ok.checked, marketing: datos.news, version: 'dev-1' } });
            registro = sessionStorage.getItem('movein-dev-receipt') || '';
          } else {
            sessionStorage.removeItem('movein-dev-receipt');
            await espera(reduce() ? 0 : 600);
          }
          const s = registrar(datos);
          if (registro) {
            s.registro = registro;
            const next = sols().map(x => x.folio === s.folio ? s : x);
            lsSave(SOL_K, next); store(SOL_K, next);
          }
          store('vi-lead', { n: datos.n, c: datos.c, t: datos.t, lada, ladaPais, plazo: datos.plazo, op: datos.op, via: datos.via, id: p.id });
          return `MX-SCR-114.html?folio=${encodeURIComponent(s.folio)}&id=${encodeURIComponent(p.id)}${contexto()}${st === 'offline' ? '&estado=offline' : ''}`;
        }
      });
    });
  };

  /* ================= 113 · Agendar visita (QA-05 · QA-06) ================= */
  const SLOTS = { 'Mañana': ['09:00', '10:00', '11:00', '12:00'], 'Tarde': ['15:00', '16:00', '17:00', '18:00'] };
  const VENTANA = 60;
  const dayInfo = (d, hoy) => {
    const diff = diffDays(d, hoy);
    if (!Number.isFinite(diff) || diff < 1 || diff > VENTANA) return 'past';
    if (d.getDay() === 0) return 'closed';
    if ((d.getDate() * 7 + d.getMonth()) % 6 === 0) return 'full';
    return 'ok';
  };
  const slotFree = (d, h) => ((d.getDate() * 3 + parseInt(h, 10)) % 5) !== 0;

  MXP['MX-SCR-113'] = () => {
    if (gate('vi-113', 'c')) return;
    const st = stt(), res = resolveProp();
    if (!res.ok) { frame('vi-113', notFoundBox(res.missingId), st); return; }
    const p = res.prop, saved = borrador(), z = zonaDe(p), hoy = hoyEn(z);
    // Construir próximos 8 días disponibles dinámicamente a partir de mañana (nunca fechas fijas)
    const quickDays = [];
    for (let i = 1; i <= VENTANA && quickDays.length < 8; i++) {
      const cand = addD(hoy, i);
      if (dayInfo(cand, hoy) === 'ok') quickDays.push(cand);
    }
    const primero = quickDays[0] || addD(hoy, 1);
    const S = { y: primero.getFullYear(), m: primero.getMonth(), sel: Q().get('fecha') || null, hora: null, modo: 'Presencial' };
    if (S.sel && (!/^\d{4}-\d{2}-\d{2}$/.test(S.sel) || dayInfo(parse(S.sel), hoy) !== 'ok')) S.sel = null;
    if (!S.sel && quickDays[0]) S.sel = iso(quickDays[0]);
    if (S.sel) { const selected = parse(S.sel); S.y = selected.getFullYear(); S.m = selected.getMonth(); }
    const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

    const qstrip = () => `<div class="vi-qstrip" role="listbox" aria-label="Próximas fechas disponibles">${quickDays.map(dt => {
      const k = iso(dt), on = S.sel === k;
      return `<button type="button" role="option" aria-selected="${on}" class="vi-qday ${on ? 'on' : ''}" data-day="${k}"><span>${lblDow(dt)}</span><b>${dt.getDate()}</b><small>${lbl(dt, { month: 'short' })}</small></button>`;
    }).join('')}</div>`;

    const cal = () => {
      const first = new Date(S.y, S.m, 1), lead = (first.getDay() + 6) % 7, n = new Date(S.y, S.m + 1, 0).getDate();
      const cells = []; for (let i = 0; i < lead; i++) cells.push('<span class="vi-d empty" aria-hidden="true"></span>');
      for (let d = 1; d <= n; d++) {
        const dt = new Date(S.y, S.m, d), k = iso(dt), inf = dayInfo(dt, hoy), on = S.sel === k;
        const dis = inf !== 'ok';
        cells.push(`<button type="button" class="vi-d ${inf} ${on ? 'on' : ''} ${k === iso(hoy) ? 'today' : ''}" data-day="${k}" ${dis ? 'disabled aria-disabled="true"' : ''} aria-pressed="${on}" aria-label="${lblL(dt)}${k === iso(hoy) ? ' · hoy, sin visitas' : inf === 'past' ? ' · fecha pasada no disponible' : inf === 'full' ? ' · sin cupo' : inf === 'closed' ? ' · sin visitas' : ''}"><b>${d}</b>${inf === 'full' ? '<i>Lleno</i>' : ''}</button>`);
      }
      const month = S.y * 12 + S.m, end = addD(hoy, VENTANA);
      const prevOk = month > hoy.getFullYear() * 12 + hoy.getMonth(), nextOk = month < end.getFullYear() * 12 + end.getMonth();
      return `<div class="vi-calh"><button type="button" class="btn btn-outline btn-sm" data-nav="-1" ${prevOk ? '' : 'disabled aria-disabled="true"'} aria-label="Mes anterior">‹</button><b aria-live="polite">${cap(MESES[S.m])} ${S.y}</b><button type="button" class="btn btn-outline btn-sm" data-nav="1" ${nextOk ? '' : 'disabled aria-disabled="true"'} aria-label="Mes siguiente">›</button></div>
        <div class="vi-dow" aria-hidden="true">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span>${x}</span>`).join('')}</div><div class="vi-days">${cells.join('')}</div>
        <p class="vi-legend"><span><i class="lg ok"></i>Disponible</span><span><i class="lg full"></i>Sin cupo</span><span><i class="lg on"></i>Elegido</span></p>
        <p class="vi-tz">${ico.clock}<span>Zona horaria del mercado: <b>${zonaLabel(z)}</b> · fechas dinámicas desde mañana hasta ${VENTANA} días.</span></p>`;
    };

    const slots = () => {
      if (!S.sel) return '<p class="vi-hint">Elige un día disponible en el calendario para ver los horarios.</p>';
      const d = parse(S.sel);
      let hasBusy = false;
      const groups = Object.entries(SLOTS).map(([g, hs]) => `<div class="vi-sg"><small>${g}</small><div class="vi-slots" role="radiogroup" aria-label="Horarios de la ${g.toLowerCase()}, ${zonaLabel(z)}">${hs.map(h => {
        const fr = slotFree(d, h);
        if (!fr) hasBusy = true;
        return `<button type="button" role="radio" aria-checked="${S.hora === h}" class="vi-slot ${S.hora === h ? 'on' : ''}" data-h="${h}" ${fr ? '' : 'disabled aria-disabled="true" title="Horario ocupado · elige otro horario"'}><span>${h} h</span>${fr ? '' : '<i>Ocupado</i>'}</button>`;
      }).join('')}</div></div>`).join('');
      return `<p class="vi-slot-t"><b>${lblL(d)}</b><small class="vi-tz-tag">${zonaLabel(z)}</small></p>${groups}${hasBusy ? '<p class="vi-slot-note">Los horarios marcados como <b>Ocupado</b> ya están reservados; selecciona otro horario disponible.</p>' : ''}`;
    };

    const sum = () => `<div class="vi-sum-r"><span>${ico.cal}</span><div><small>Fecha</small><b>${S.sel ? lblL(parse(S.sel)) : 'Por elegir'}</b></div></div>
      <div class="vi-sum-r"><span>${ico.clock}</span><div><small>Hora · ${zonaLabel(z)}</small><b>${S.hora ? S.hora + ' h · 45 min' : 'Por elegir'}</b></div></div>
      <div class="vi-sum-r"><span>${S.modo === 'Presencial' ? ico.walk : ico.video}</span><div><small>Modalidad</small><b>${S.modo === 'Presencial' ? 'Visita guiada presencial' : 'Videollamada guiada'}</b></div></div>`;

    const html = () => `<div class="vi-wrap">
      <a class="vi-back" href="MX-SCR-107.html?id=${esc(p.id)}${contexto()}">← Volver a la propiedad</a>
      <ol class="vi-steps" aria-label="Pasos para agendar"><li class="${S.sel && S.hora ? 'done' : 'cur'}"><span>${S.sel && S.hora ? '✓' : 1}</span>Fecha y hora</li><li class="${S.sel && S.hora ? 'cur' : ''}"><span>2</span>Tus datos</li><li><span>3</span>Acuse</li></ol>
      <div class="vi-grid vi-grid-c">
        <div class="vi-colL">
          <section class="vi-card" aria-labelledby="vi-h1">
            <div class="vi-head-row"><div><p class="vi-kicker">Agendar visita</p><h1 id="vi-h1">Elige cuándo quieres conocerla</h1></div><span class="vi-tz-pill">${ico.clock} ${zonaLabel(z)}</span></div>
            <p class="vi-lead">${devLocal() ? 'Prueba local: usa correo @ejemplo.com y teléfono con prefijo internacional (por ejemplo, +525500000000). No se reserva ni se envía al CRM.' : 'Selecciona fecha, horario en hora local de la propiedad y modalidad. Tu asesor confirmará la cita.'}</p>
            <div class="vi-modo" role="radiogroup" aria-label="Modalidad de visita">${[['Presencial', ico.walk], ['Videollamada', ico.video]].map(([m, i]) => `<button type="button" role="radio" aria-checked="${S.modo === m}" class="vi-chip ${S.modo === m ? 'on' : ''}" data-modo="${m}">${i} ${m}</button>`).join('')}</div>
            <div id="vi-qstrip">${qstrip()}</div>
            <div class="vi-cal2"><div class="vi-cal" id="vi-cal">${cal()}</div><div class="vi-slotbox" id="vi-slots" aria-live="polite">${slots()}</div></div>
            <p class="vi-err vi-err-cal" id="vi-cal-e" role="alert"></p>
          </section>
          <section class="vi-card" aria-labelledby="vi-h2"><h2 id="vi-h2">Tus datos para coordinar</h2>
            <form id="vi-f113" novalidate>
              <div class="vi-row2">
                <div class="vi-f"><label for="vi-n">Nombre completo <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-n" name="n" autocomplete="name" placeholder="Tu nombre y apellido" value="${esc(saved.n || '')}" aria-describedby="vi-n-e" required><small class="vi-err" id="vi-n-e" role="alert"></small></div>
                <div class="vi-f"><label for="vi-c">Correo electrónico <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-c" name="c" type="email" autocomplete="email" placeholder="nombre@ejemplo.com" value="${esc(saved.c || '')}" aria-describedby="vi-c-e" required><small class="vi-err" id="vi-c-e" role="alert"></small></div>
              </div>
              <div class="vi-row2">
                ${telField(p, saved)}
                <div class="vi-f"><label for="vi-a">Personas que asistirán</label><select id="vi-a" name="a">${['1 persona', '2 personas', '3 personas', '4 o más'].map(x => `<option ${x === (saved.a || '2 personas') ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
              </div>
              <div class="vi-f"><label for="vi-m">Algo que quieras que revisemos <span class="muted">(opcional)</span></label><textarea id="vi-m" name="m" rows="3" maxlength="300" placeholder="Ej. Queremos ver áreas comunes, iluminación y estacionamiento.">${esc(saved['m_vi-f113'] || '')}</textarea></div>
              <div class="vi-consent">
                <label class="vi-chk"><input type="checkbox" name="ok" id="vi-ok" aria-describedby="vi-ok-e"><span>Acepto el <a href="MX-SCR-123.html">aviso de privacidad</a> y que me contacten para coordinar la visita. <span class="req" aria-hidden="true">*</span></span></label>
                <small class="vi-err vi-err-c" id="vi-ok-e" role="alert"></small>
              </div>
              <p class="vi-senderr" id="vi-senderr" role="alert" hidden></p>
              <p class="vi-fine">${ico.shield} La dirección exacta se comparte al confirmar la visita. Puedes reprogramar o cancelar sin costo hasta 24 h antes.</p>
            </form>
          </section>
        </div>
        <aside class="vi-side" aria-label="Resumen de tu visita"><div class="vi-card vi-sticky" id="vi-sumbox">${propCard(p)}<div class="vi-sum" id="vi-sum">${sum()}</div>
          <button class="btn vi-send vi-send-d" type="button" id="vi-go">Solicitar visita</button><button class="btn btn-ghost vi-sendmsg" type="button" data-go="MX-SCR-112.html?id=${esc(p.id)}${contexto()}">Prefiero solicitar información</button>${conc(defaultAsesor(p))}</div></aside>
      </div>
      <div class="vi-bar" id="vi-bar"><div><small id="vi-bar-s">${S.sel ? lblS(parse(S.sel)) + ' · elige hora' : 'Elige fecha y hora'}</small><b class="vi-price">${price(p)}</b></div><button class="btn vi-send" type="button" id="vi-go2">Solicitar visita</button></div></div>`;

    frame('vi-113', html(), st);
    const root = $('#main');
    const paint = (all) => {
      $('#vi-qstrip').innerHTML = qstrip();
      $('#vi-cal').innerHTML = cal();
      $('#vi-slots').innerHTML = slots();
      $('#vi-sum').innerHTML = sum();
      $('#vi-bar-s').textContent = S.sel && S.hora ? lblS(parse(S.sel)) + ' · ' + S.hora + ' h (' + z.gmt + ')' : S.sel ? lblS(parse(S.sel)) + ' · elige hora' : 'Elige fecha y hora';
      if (S.sel && S.hora) $('#vi-cal-e').textContent = '';
      if (all) {
        $$('.vi-steps li', root).forEach((li, i) => {
          const ok = S.sel && S.hora;
          li.className = i === 0 ? (ok ? 'done' : 'cur') : i === 1 && ok ? 'cur' : '';
          $('span', li).textContent = i === 0 && ok ? '✓' : i + 1;
        });
      }
    };
    root.addEventListener('click', e => {
      let b;
      if ((b = e.target.closest('[data-nav]'))) {
        S.m += +b.dataset.nav; if (S.m < 0) { S.m = 11; S.y--; } if (S.m > 11) { S.m = 0; S.y++; } paint(); return;
      }
      if ((b = e.target.closest('[data-day]'))) {
        if (b.disabled) return;
        S.sel = b.dataset.day; S.hora = null;
        const dt = parse(S.sel); S.y = dt.getFullYear(); S.m = dt.getMonth();
        paint(1);
        $(`#vi-cal [data-day="${S.sel}"]`)?.focus();
        return;
      }
      if ((b = e.target.closest('[data-h]'))) {
        if (b.disabled) return;
        S.hora = b.dataset.h; paint(1); $(`[data-h="${S.hora}"]`)?.focus(); return;
      }
      if ((b = e.target.closest('[data-modo]'))) {
        S.modo = b.dataset.modo;
        $$('[data-modo]', root).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
        $('#vi-sum').innerHTML = sum();
        return;
      }
    });
    const f = $('#vi-f113'); vivo(f, p.id);
    f.addEventListener('submit', e => { e.preventDefault(); send(); });
    const send = () => {
      if (f.dataset.enviando === '1') return;
      let bad = null; const chk = (el, m) => { fieldErr(el, m); if (m && !bad) bad = el; };
      if (!S.sel || !S.hora) {
        $('#vi-cal-e').textContent = !S.sel ? 'Elige un día disponible en el calendario.' : 'Elige un horario disponible.';
        $('#vi-slots').scrollIntoView({ block: 'center', behavior: reduce() ? 'auto' : 'smooth' });
        ($('[data-h]:not([disabled])') || $('[data-day]:not([disabled])') || $('#vi-cal')).focus({ preventScroll: true });
        return;
      }
      if (dayInfo(parse(S.sel), hoyEn(z)) !== 'ok') {
        S.sel = null; S.hora = null; paint(1);
        $('#vi-cal-e').textContent = 'Ese día ya no está disponible. Elige otro.';
        return;
      }
      valContacto(f, chk); bad = valConsent(f, bad);
      if (bad) { bad.focus(); return; }
      guardarBorrador(f, p.id);
      const { lada, ladaPais } = ladaVal(f), modo = S.modo;
      const datos = {
        tipo: 'visita', id: p.id, propTitulo: p.titulo, propZona: p.zona,
        n: f.n.value.trim(), c: f.c.value.trim(),
        lada, ladaPais, t: f.t.value.trim(), tel: telCompleto(lada, f.t.value),
        a: f.a ? f.a.value : '2 personas', m: f.m.value.trim(),
        fecha: S.sel, hora: S.hora, modo, zona: z.tz,
        status: 'solicitada', asesor: defaultAsesor(p),
        cola: st === 'offline'
      };
      enviarUnaVez({
        form: f, btns: [$('#vi-go'), $('#vi-go2')], box: $('#vi-senderr'), txtEnviando: 'Enviando…', txtHecho: 'Solicitud enviada',
        accion: async () => {
          let registro = '';
          if (devLocal()) {
            await enviarDev({ tipo: 'visita', propiedad: p.id, nombre: datos.n, correo: datos.c, telefono: datos.tel.replace(/[ ()-]/g, ''), mensaje: datos.m, fecha: S.sel, hora: S.hora, zona_horaria: z.tz, modalidad: modo === 'Presencial' ? 'presencial' : 'videollamada', consentimiento: { aceptado: f.ok.checked, version: 'dev-1' } });
            registro = sessionStorage.getItem('movein-dev-receipt') || '';
          } else {
            sessionStorage.removeItem('movein-dev-receipt');
            await espera(reduce() ? 0 : 600);
          }
          const s = registrar(datos);
          if (registro) {
            s.registro = registro;
            const next = sols().map(x => x.folio === s.folio ? s : x);
            lsSave(SOL_K, next); store(SOL_K, next);
          }
          store('vi-lead', { n: datos.n, c: datos.c, t: datos.t, lada, ladaPais, id: p.id });
          return `MX-SCR-114.html?folio=${encodeURIComponent(s.folio)}&id=${encodeURIComponent(p.id)}${contexto()}${st === 'offline' ? '&estado=offline' : ''}`;
        }
      });
    };
    $('#vi-go').onclick = send; $('#vi-go2').onclick = send;
    if (S.sel) paint(1);
  };

  /* ================= .ics con VTIMEZONE + TZID explícito (QA-06) ================= */
  const icsTxt = s => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  const icsStamp = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const buildIcs = (p, v) => {
    const z = zonaByTz(v.zona, p);
    const [hh, mm] = String(v.hora || '10:00').split(':').map(Number);
    const fin = hh * 60 + mm + 45;
    const baseDate = String(v.fecha || iso(HOY));
    const endDate = fin >= 1440 ? iso(addD(parse(baseDate), 1)) : baseDate;
    const endMin = fin % 1440;
    const ini = baseDate.replace(/-/g, '') + 'T' + String(hh).padStart(2, '0') + String(mm).padStart(2, '0') + '00';
    const end = endDate.replace(/-/g, '') + 'T' + String(Math.floor(endMin / 60)).padStart(2, '0') + String(endMin % 60).padStart(2, '0') + '00';
    const st = normStatus(v.status) === 'confirmada' ? 'CONFIRMED' : 'TENTATIVE';
    const tit = (p && p.titulo) || v.propTitulo || 'Propiedad MOVE IN';
    const zn = (p && p.zona) || v.propZona || z.ciudad;
    return [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MOVE IN//Visitas//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VTIMEZONE', 'TZID:' + z.tz, 'BEGIN:STANDARD', 'DTSTART:19700101T000000',
      'TZOFFSETFROM:' + z.off, 'TZOFFSETTO:' + z.off, 'TZNAME:' + z.abbr, 'END:STANDARD', 'END:VTIMEZONE',
      'BEGIN:VEVENT', 'UID:' + (v.folio || 'VIS') + '@movein.ejemplo', 'DTSTAMP:' + icsStamp(new Date()),
      'DTSTART;TZID=' + z.tz + ':' + ini, 'DTEND;TZID=' + z.tz + ':' + end,
      'SUMMARY:' + icsTxt('Visita MOVE IN · ' + tit),
      'LOCATION:' + icsTxt(zn + ' (la dirección exacta se confirma por mensaje)'),
      'DESCRIPTION:' + icsTxt('Folio ' + v.folio + ' · ' + (v.modo || 'Presencial') + ' con ' + (v.asesor || 'Property Concierge') + ' · ' + zonaLabel(z)),
      'STATUS:' + st, 'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
  };
  const descargarIcs = (p, v) => {
    const z = zonaByTz(v.zona, p);
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([buildIcs(p, v)], { type: 'text/calendar;charset=utf-8' }));
      a.download = 'visita-' + (v.folio || 'movein') + '.ics';
      document.body.append(a); a.click(); a.remove();
    } catch (err) { /* sin descarga */ }
    if (window.toast) toast('Calendario .ics listo · ' + zonaLabel(z));
  };

  /* ================= 114 · Acuse honesto de solicitud (QA-02 · QA-05) ================= */
  const estadoDe = s => {
    if (s.cola) return ['En cola · pendiente de envío', 'warn', 'Se enviará automáticamente cuando vuelva la conexión.'];
    if (s.tipo === 'visita') {
      const m = stMeta(s.status || 'solicitada');
      return [m.full, m.cls, m.msg];
    }
    return ['Recibida · pendiente de contacto', 'ok', 'Tu Property Concierge te escribirá por el medio que elegiste.'];
  };

  const sinSolicitud = (p, lista, folioReq) => `<div class="vi-wrap vi-narrow">
      <section class="vi-card vi-empty" aria-labelledby="vi-h1">
        <span class="vi-state-i" aria-hidden="true">${ico.cal}</span>
        <p class="vi-kicker">Acuse de solicitud</p>
        <h1 id="vi-h1">No tienes una solicitud activa en esta sesión</h1>
        <p class="vi-lead">${folioReq ? `No encontramos el folio <b>${esc(folioReq)}</b> en este navegador. ` : ''}El acuse aparece únicamente después de enviar el formulario de interés o agendar una visita, con su folio real, estado y hora local.</p>
        ${lista.length ? `<div class="vi-sols-w"><p class="vi-sols-t">Solicitudes registradas en este navegador</p><ul class="vi-sols">${lista.slice().reverse().slice(0, 6).map(s => { const x = prop(s.id) || { titulo: s.propTitulo || 'Propiedad' }, e = estadoDe(s); return `<li><a href="MX-SCR-114.html?folio=${encodeURIComponent(s.folio)}&id=${encodeURIComponent(s.id || '')}"><b class="vi-folio">${esc(s.folio)}</b><span>${s.tipo === 'visita' ? 'Visita' : 'Interés'} · ${esc(x.titulo)}</span><span class="badge ${e[1]}">${e[0]}</span></a></li>`; }).join('')}</ul></div>` : ''}
        <div class="vi-actions vi-actions-c">
          <a class="btn vi-cta-red" href="MX-SCR-113.html${p ? '?id=' + encodeURIComponent(p.id) + contexto() : ''}">${ico.cal} Agendar una visita</a>
          <a class="btn btn-outline" href="MX-SCR-306.html">Ver mis visitas</a>
          <a class="btn btn-ghost" href="MX-SCR-103.html">Explorar propiedades</a>
        </div>
      </section></div>`;

  MXP['MX-SCR-114'] = () => {
    if (gate('vi-114', 'c')) return;
    const st = stt(), folio = (Q().get('folio') || '').trim(), s = folio ? solDe(folio) : null;
    sessionStorage.removeItem('movein-dev-receipt');
    if (!s) {
      const idp = (Q().get('id') || '').trim();
      const validP = catalogo() ? seleccion : (idp ? prop(idp) : null);
      frame('vi-114', sinSolicitud(validP, sols(), folio), st);
      return;
    }
    const foundP = catalogo() ? seleccion : prop(s.id);
    const p = foundP || { id: s.id || '', titulo: s.propTitulo || 'Propiedad no disponible', zona: s.propZona || '', precio: null, tipo: 'venta', recamaras: 0, banos: 0, m2: 0, imagen: '' };
    const z = zonaByTz(s.zona, p), e = estadoDe(s), visita = s.tipo === 'visita';
    const similares = catalogo() || !foundP ? [] : P().filter(x => x.id !== p.id && x.pais === p.pais && x.tipo === p.tipo).slice(0, 3);
    const contacto = [s.via, s.tel].filter(Boolean).map(esc).join(' · ');
    const stNorm = visita ? normStatus(s.status || 'solicitada') : 'recibida';
    frame('vi-114', `<div class="vi-wrap vi-narrow">
      <div class="vi-queue" role="note">${s.registro ? '<b>Prueba local:</b> guardada en la base de desarrollo; no se ha enviado al CRM.' : '<b>Prototipo local:</b> esta solicitud se guarda en tu navegador y se sincroniza entre Mis visitas, Agenda del asesor y CMS.'}</div>
      <section class="vi-card vi-ok-card" aria-labelledby="vi-h1">
        <span class="vi-okmark ${stNorm === 'cancelada' ? 'is-can' : ''}" aria-hidden="true">${ico.check}</span>
        <p class="vi-kicker">Acuse de solicitud</p>
        <h1 id="vi-h1" tabindex="-1">${visita ? (stNorm === 'confirmada' ? 'Tu visita está confirmada' : stNorm === 'cancelada' ? 'Visita cancelada' : 'Solicitud de visita registrada') : 'Recibimos tu solicitud de información'}</h1>
        <p class="vi-lead">${e[2]} Guarda tu folio para seguimiento o cambios.</p>
        <dl class="vi-rcpt">
          <div><dt>Folio</dt><dd><b class="vi-folio">${esc(s.folio)}</b></dd></div>
          <div><dt>Estado</dt><dd><span class="badge ${e[1]}">${e[0]}</span></dd></div>
          <div><dt>Registrada</dt><dd>${horaLocal(s.creada, z)} <small class="muted">· ${zonaLabel(z)}</small></dd></div>
          ${visita ? `<div><dt>Asesor asignado</dt><dd>${esc(s.asesor || defaultAsesor(p))}</dd></div>` : ''}
          ${contacto ? `<div><dt>Contacto</dt><dd>${contacto}</dd></div>` : ''}
          ${!visita && s.op ? `<div><dt>Motivo</dt><dd>${esc(s.op)}</dd></div>` : ''}
          ${!visita && s.plazo ? `<div><dt>Plazo de mudanza</dt><dd>${esc(s.plazo)}</dd></div>` : ''}
          ${!visita ? `<div><dt>Alertas similares</dt><dd>${s.news ? 'Activadas por ti' : 'No solicitadas'}</dd></div>` : ''}
          ${visita && s.a ? `<div><dt>Asistentes</dt><dd>${esc(s.a)}</dd></div>` : ''}
          ${s.registro ? `<div><dt>Registro local</dt><dd><code>${esc(s.registro)}</code></dd></div>` : ''}
        </dl>
        <div class="vi-conf">
          ${propCard(p, visita ? `<div class="vi-when"><span>${ico.cal} <b>${lblL(parse(s.fecha))}</b></span><span>${ico.clock} <b>${esc(s.hora)} h</b> · 45 min · ${zonaLabel(z)}</span><span>${s.modo === 'Presencial' ? ico.walk : ico.video} ${esc(s.modo)}</span></div>` : '')}
        </div>
        <ol class="vi-tl vi-next-steps" aria-label="Qué sigue">
          <li class="on"><b>Solicitud ${s.cola ? 'en cola' : 'registrada'}</b><small>${horaLocal(s.creada, z)}</small></li>
          <li class="${stNorm === 'confirmada' || stNorm === 'completada' ? 'on' : ''}"><b>${visita ? 'Confirmación del asesor' : 'Contacto de tu Concierge'}</b><small>${visita ? (stNorm === 'confirmada' ? 'Confirmada por ' + esc(s.asesor || 'tu asesor') : 'Pendiente · por WhatsApp o correo') : 'Por ' + esc(s.via === 'Correo' ? 'correo' : s.via === 'Llamada' ? 'llamada' : 'WhatsApp')}</small></li>
          <li class="${stNorm === 'completada' ? 'on' : ''}"><b>${visita ? 'Visita ' + (s.modo === 'Presencial' ? 'presencial' : 'por videollamada') : 'Resolvemos tus dudas y coordinamos visita'}</b><small>${visita ? lblS(parse(s.fecha)) + ' · ' + esc(s.hora) + ' h (' + z.gmt + ')' : 'Sin costo para ti'}</small></li>
        </ol>
        <div class="vi-actions vi-actions-c">
          ${visita ? `<button class="btn vi-cta-red" type="button" id="vi-ics">${ico.dl} Añadir a mi calendario (.ics)</button><a class="btn btn-outline" href="MX-SCR-306.html">Ver en Mis visitas</a><a class="btn btn-ghost" href="MX-SCR-502.html">Agenda del asesor</a>` : `<a class="btn vi-cta-red" href="MX-SCR-113.html?id=${esc(p.id)}${contexto()}">${ico.cal} Agendar una visita</a><a class="btn btn-outline" href="MX-SCR-103.html${catalogo() ? '?' + esc(resultados()) : ''}">Seguir explorando</a>`}
          ${foundP ? `<a class="btn btn-ghost" href="MX-SCR-107.html?id=${esc(p.id)}${contexto()}">Volver a la propiedad</a>` : ''}
        </div>
      </section>
      ${similares.length ? `<section class="vi-sim"><h2>Otras opciones en ${esc(p.zona.split(',')[0])}</h2><div class="vi-sim-g">${similares.map(x => `<a class="vi-sim-c" href="MX-SCR-107.html?id=${esc(x.id)}"><img src="${foto(x, 0)}" alt="Foto de ${esc(x.titulo)}" loading="lazy"><b class="vi-price">${price(x)}</b><span>${esc(x.titulo)}</span><small class="muted">${esc(x.zona)}</small></a>`).join('')}</div></section>` : ''}
    </div>`, st);
    $('#vi-h1')?.focus({ preventScroll: true });
    const b = $('#vi-ics');
    if (b) b.onclick = () => descargarIcs(p, s);
  };

  /* ================= utilidades compartidas para 306 / 502 / 615 ================= */
  const modoIco = m => m === 'Videollamada' ? ico.video : ico.walk;
  const slotChips = (name, hs, sel) => `<div class="vi-slots vi-slots-m" role="radiogroup" aria-label="Horario">${hs.map(h => `<button type="button" role="radio" aria-checked="${h === sel}" class="vi-slot ${h === sel ? 'on' : ''}" data-grp2="${name}" data-v="${h}">${h}</button>`).join('')}</div>`;
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-grp2]'); if (!c) return;
    $$(`[data-grp2="${c.dataset.grp2}"]`, c.closest('.mx-dialog') || document).forEach(x => { const on = x === c; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
  });
  const dlgVal = m => { const sel = $('.vi-slot.on', m); const d = $('input[type=date]', m); return { fecha: d && d.value, hora: sel && sel.dataset.v }; };
  const dlg = (cfg, onOk) => {
    K.modal(cfg); const m = $('.mx-modal'); if (!m) return;
    m.addEventListener('click', e => {
      const a = e.target.closest('[data-act="1"]');
      const d = $('input[type=date]', m);
      if (a && d && !d.checkValidity()) { e.stopImmediatePropagation(); d.reportValidity(); }
    }, true);
    m.addEventListener('click', e => {
      const a = e.target.closest('[data-act]');
      if (!a || +a.dataset.act !== 1) return;
      if ($('.invalid', m)) return;
      onOk(m);
    });
  };
  const dateIn = (v, min) => `<input class="input" type="date" data-req value="${v}" min="${min || iso(addD(HOY, 1))}" aria-label="Nueva fecha">`;
  const visitProp = v => prop(v.propId) || { id: v.propId || '', titulo: v.propTitulo || 'Propiedad MOVE IN', zona: v.propZona || '', precio: null, tipo: 'venta', imagen: '' };
  const countdownCard = (v, kicker, ctaHtml) => {
    const p = visitProp(v), dt = parse(v.fecha), z = zonaByTz(v.zona, p);
    const d = diffDays(dt, HOY);
    const badgeTop = d <= 0 ? 'HOY' : d === 1 ? 'MAÑ' : 'EN';
    const badgeNum = d <= 0 ? String(dt.getDate()) : String(d);
    const badgeSub = d <= 0 ? lbl(dt, { month: 'short' }) : (d === 1 ? 'DÍA' : 'DÍAS');
    const whenTxt = d <= 0 ? `Hoy · ${v.hora} h` : d === 1 ? `Mañana · ${v.hora} h` : `${lblL(dt)} · ${v.hora} h`;
    return `<section class="mx-countdown-card vi-cd" aria-label="${esc(kicker)}">
      <div class="vi-cd-l">
        <div class="mx-cal-badge" aria-hidden="true">
          <span class="mx-cal-badge-top">${badgeTop}</span>
          <b class="mx-cal-badge-num">${badgeNum}</b>
          <span class="mx-cal-badge-sub">${badgeSub}</span>
        </div>
        <div class="vi-cd-info">
          <div class="vi-cd-tags"><span class="vi-kicker">${esc(kicker)}</span>${statusBadge(v.status)}${v.origen === 'usuario' ? '<span class="vi-own-tag">Tu solicitud</span>' : ''}</div>
          <h2>${esc(p.titulo)}</h2>
          <p class="vi-cd-meta">${ico.clock} <b>${whenTxt}</b> · ${zonaLabel(z)}</p>
          <p class="muted vi-cd-sub">${ico.pin} ${esc(p.zona)} · ${modoIco(v.modo)} ${esc(v.modo)} · Folio <b>${esc(v.folio)}</b></p>
        </div>
      </div>
      <div class="vi-cd-r">
        ${p.imagen ? `<a class="vi-cd-thumb" href="MX-SCR-107.html?id=${esc(p.id)}"><img src="${foto(p, 0)}" alt="Foto de ${esc(p.titulo)}"></a>` : ''}
        <div class="vi-cd-act">${ctaHtml}</div>
      </div>
    </section>`;
  };

  /* ================= 306 · Visitas y citas del cliente ================= */
  MXP['MX-SCR-306'] = () => {
    if (!K.shell) return;
    const all = getVisitas();
    const D = all.filter(v => v.origen === 'usuario' || v.forClient);
    const todayIso = iso(HOY);
    const isUp = v => v.status !== 'cancelada' && v.status !== 'completada' && v.fecha >= todayIso;
    const up = D.filter(isUp).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
    const past = D.filter(v => !isUp(v)).sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora));

    const tlItem = (v, isPast, idx) => {
      const p = visitProp(v), dt = parse(v.fecha), z = zonaByTz(v.zona, p);
      const d = diffDays(dt, HOY);
      const itemCls = !isPast && d === 0 ? 'is-active' : (!isPast && idx === 0 ? 'is-next' : '');
      return `<article class="mx-tl-item ${itemCls} ${v.status === 'cancelada' ? 'is-off' : ''}" aria-label="${esc(p.titulo)}">
        <div class="mx-tl-rail" aria-hidden="true">
          <div class="mx-tl-day"><small>${lblDow(dt)}</small><b>${dt.getDate()}</b></div>
          <div class="mx-tl-line"></div>
        </div>
        <div class="mx-tl-card vi-tl-card">
          ${p.imagen ? `<a class="vi-tl-thumb-a" href="MX-SCR-107.html?id=${esc(p.id)}"><img class="mx-tl-thumb" src="${foto(p, 0)}" alt="Foto de ${esc(p.titulo)}" loading="lazy"></a>` : ''}
          <div class="vi-tl-body">
            <div class="vi-tl-head">
              <div>
                <p class="vi-vc-when">${lblL(dt)} · ${esc(v.hora)} h <span class="vi-tz-mini">(${z.gmt})</span></p>
                <h3><a href="MX-SCR-107.html?id=${esc(p.id)}">${esc(p.titulo)}</a></h3>
              </div>
              <div class="vi-tl-badges">${v.origen === 'usuario' ? '<span class="vi-own-tag">Tu solicitud</span>' : ''}${statusBadge(v.status)}</div>
            </div>
            <p class="muted vi-vc-m">${ico.pin} ${esc(p.zona)} · ${modoIco(v.modo)} ${esc(v.modo)} · ${esc(v.asesor)} · <b class="vi-folio-s">${esc(v.folio)}</b>${p.precio ? ' · <b>' + price(p) + '</b>' : ''}</p>
            ${v.status === 'solicitada' ? '<p class="vi-pendnote">Pendiente de confirmación de tu asesor (respuesta en menos de 2 h hábiles).</p>' : v.status === 'reprogramada' ? '<p class="vi-repnote">Nuevo horario solicitado; te avisaremos al confirmarlo.</p>' : ''}
            <div class="vi-vc-a">${isPast
              ? (v.status === 'cancelada'
                ? K.btn('Agendar de nuevo', { sm: 1, cls: 'btn-primary', go: 'MX-SCR-113.html?id=' + encodeURIComponent(p.id) })
                : K.btn('Dejar reseña', { sm: 1, cls: 'btn-primary', modal: 'viRev' }) + K.btn('Segunda visita', { sm: 1, go: 'MX-SCR-113.html?id=' + encodeURIComponent(p.id) }))
                + K.btn('Ver propiedad', { sm: 1, go: 'MX-SCR-107.html?id=' + encodeURIComponent(p.id) })
              : `<button class="btn btn-primary btn-sm" data-vi-r="${esc(v.folio)}" aria-label="Reprogramar ${esc(v.folio)}">Reprogramar</button>`
                + `<button class="btn btn-outline btn-sm" data-vi-c="${esc(v.folio)}">Cancelar</button>`
                + `<button class="btn btn-outline btn-sm" data-vi-ics="${esc(v.folio)}">${ico.dl} .ics</button>`
                + (v.origen === 'usuario' ? `<a class="btn btn-ghost btn-sm" href="MX-SCR-114.html?folio=${encodeURIComponent(v.folio)}&id=${encodeURIComponent(p.id)}">Acuse</a>` : K.btn(v.modo === 'Videollamada' ? 'Videollamada' : 'Cómo llegar', { sm: 1, toast: v.modo === 'Videollamada' ? 'El enlace se activa 15 min antes' : 'Abriendo mapa de ' + p.zona }))
            }</div>
          </div>
        </div>
      </article>`;
    };

    const next = up[0];
    const hero = next ? countdownCard(next, 'Próxima visita',
      `<button class="btn btn-primary btn-sm" data-vi-ics="${esc(next.folio)}">${ico.dl} Calendario</button>`
      + (next.origen === 'usuario' ? `<a class="btn btn-outline btn-sm" href="MX-SCR-114.html?folio=${encodeURIComponent(next.folio)}&id=${encodeURIComponent(next.propId)}">Ver acuse</a>` : K.btn(next.modo === 'Videollamada' ? 'Videollamada' : 'Cómo llegar', { sm: 1, toast: next.modo === 'Videollamada' ? 'El enlace se activa 15 min antes' : 'Abriendo mapa de ' + visitProp(next).zona }))
    ) : '';

    K.shell('client', {
      skeleton: 'table', title: 'Visitas',
      actions: `<a class="btn vi-cta-red" href="MX-SCR-113.html">＋ Agendar nueva visita</a>`,
      empty: { i: '📅', t: 'Aún no tienes visitas', d: 'Agenda una visita desde la ficha de cualquier propiedad; tu Concierge te acompaña en el recorrido.', cta: '<a class="btn vi-cta-red" href="MX-SCR-103.html">Explorar propiedades</a>' },
      body: () => hero + K.tabs('vis', [
        { k: 'up', l: 'Próximas', badge: String(up.length), html: up.length ? `<div class="mx-timeline vi-timeline">${up.map((v, i) => tlItem(v, false, i)).join('')}</div>` : K.empty('📅', 'No tienes visitas próximas', 'Agenda una nueva visita cuando quieras.', '<a class="btn vi-cta-red" href="MX-SCR-113.html">Agendar visita</a>') },
        { k: 'past', l: 'Pasadas', badge: String(past.length), html: past.length ? `<div class="mx-timeline vi-timeline">${past.map((v, i) => tlItem(v, true, i)).join('')}</div>` : K.empty('🕒', 'Sin visitas pasadas', 'Aquí aparecerá tu historial de visitas completadas o canceladas.') }
      ])
    });

    K.reg('viRev', {
      title: 'Cuéntanos cómo te fue',
      body: K.field('Calificación', '<select name="r"><option>★★★★★ Excelente</option><option>★★★★ Muy buena</option><option>★★★ Regular</option><option>★★ Mala</option></select>') + K.field('Comentario (opcional)', '<textarea rows="3" placeholder="¿Qué te gustó? ¿Qué mejorarías?"></textarea>'),
      actions: [{ l: 'Cancelar' }, { l: 'Enviar reseña', cls: 'btn-primary', toast: 'Gracias por tu opinión' }]
    });

    if (K.state() === 'normal' || K.state() === 'offline') {
      $('#main').addEventListener('click', e => {
        let b;
        if ((b = e.target.closest('[data-vi-ics]'))) {
          const v = findVisita(b.dataset.viIcs); if (v) descargarIcs(visitProp(v), v); return;
        }
        if ((b = e.target.closest('[data-vi-r]'))) {
          const v = findVisita(b.dataset.viR); if (!v) return;
          const p = visitProp(v), hs = ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00'];
          dlg({
            title: 'Reprogramar visita · ' + v.folio,
            body: `<p class="muted">${esc(p.titulo)} · actual: ${lblL(parse(v.fecha))} · ${v.hora} h (${zonaByTz(v.zona, p).gmt})</p>`
              + K.field('Nueva fecha', dateIn(iso(addD(parse(v.fecha), 1)), iso(addD(HOY, 1))), { req: 1 })
              + `<div class="vi-f"><label>Nuevo horario</label>${slotChips('rh', hs, v.hora)}</div><p class="vi-fine">Puedes reprogramar sin costo hasta 24 h antes. Tu asesor confirmará el cambio.</p>`,
            actions: [{ l: 'Mantener fecha' }, { l: 'Solicitar nuevo horario', cls: 'btn-primary', validate: 1, toast: 'Visita reprogramada · sincronizada con tu asesor' }]
          }, m => {
            const r = dlgVal(m);
            updateVisita(v.folio, { fecha: r.fecha || v.fecha, hora: r.hora || v.hora, status: 'reprogramada' });
            MXP['MX-SCR-306']();
          });
        } else if ((b = e.target.closest('[data-vi-c]'))) {
          const v = findVisita(b.dataset.viC); if (!v) return;
          const p = visitProp(v);
          dlg({
            title: 'Cancelar visita · ' + v.folio,
            body: `<p>${esc(p.titulo)} · ${lblL(parse(v.fecha))} · ${v.hora} h</p><p class="muted">Avisaremos a tu asesor. Puedes agendar otra visita cuando quieras.</p>`
              + K.field('Motivo (opcional)', '<select name="m"><option>Prefiero no decir</option><option>Cambió mi agenda</option><option>Ya encontré otra propiedad</option><option>Ya no me interesa</option></select>'),
            actions: [{ l: 'Mantener visita' }, { l: 'Cancelar visita', cls: 'btn-primary', toast: 'Visita cancelada · avisamos a tu asesor' }]
          }, () => {
            updateVisita(v.folio, { status: 'cancelada' });
            MXP['MX-SCR-306']();
          });
        }
      });
    }
  };

  /* ================= 502 · Agenda del asesor (QA-15 + timeline) ================= */
  const getBlocks = () => {
    const saved = lsLoad(BLOCKS_K, null);
    if (Array.isArray(saved)) return saved;
    const def = [{ fecha: iso(HOY), h: '13:00', m: 'Comida' }, { fecha: iso(HOY), h: '14:00', m: 'Comida' }];
    lsSave(BLOCKS_K, def);
    return def;
  };
  const saveBlocks = list => lsSave(BLOCKS_K, list);

  MXP['MX-SCR-502'] = () => {
    if (!K.shell) return;
    const mobile = innerWidth <= 640;
    const view = mobile ? 'dia' : (Q().get('vista') === 'semana' ? 'semana' : 'dia');
    const S = window.__vi502S = window.__vi502S || { off: 0 };
    const cur = () => addD(HOY, S.off);
    const hrs = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

    const mondayOf = d => addD(d, -((d.getDay() + 6) % 7));
    const weekRangeLabel = d => {
      const mon = mondayOf(d), sun = addD(mon, 6);
      const yMon = mon.getFullYear(), ySun = sun.getFullYear();
      return yMon === ySun ? `${lblS(mon)} – ${lblS(sun)} ${ySun}` : `${lblS(mon)} ${yMon} – ${lblS(sun)} ${ySun}`;
    };

    const draw = () => {
      const D = getVisitas().filter(v => v.status !== 'cancelada');
      const blocks = getBlocks();
      const isD = view === 'dia';
      const activeDate = cur(), activeIso = iso(activeDate);
      const mon = mondayOf(activeDate);
      const weekDates = [0, 1, 2, 3, 4, 5, 6].map(i => addD(mon, i));
      const weekIsos = new Set(weekDates.map(iso));
      const weekVis = D.filter(v => weekIsos.has(v.fecha));
      const dayVis = D.filter(v => v.fecha === activeIso);

      // Próxima visita del asesor para tarjeta countdown
      const todayIso = iso(HOY);
      const nextV = D.filter(v => v.status !== 'completada' && v.fecha >= todayIso).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora))[0];
      const nextHero = nextV ? countdownCard(nextV, 'Próxima cita en agenda',
        (nextV.status === 'solicitada' || nextV.status === 'reprogramada'
          ? `<button class="btn vi-cta-red btn-sm" data-ok="${esc(nextV.folio)}">Confirmar</button>`
          : `<button class="btn btn-primary btn-sm" data-jump="${esc(nextV.fecha)}">Ver en agenda</button>`)
        + `<button class="btn btn-outline btn-sm" data-rs="${esc(nextV.folio)}">Reprogramar</button>`
      ) : '';

      // Tira de 7 días interactiva (QA-15: cambiar de día actualiza vista y resaltado)
      const dayStrip = `<div class="vi-daystrip" role="tablist" aria-label="Días de la semana">${weekDates.map(dt => {
        const k = iso(dt), off = diffDays(dt, HOY), on = k === activeIso, isTod = k === todayIso;
        const cnt = D.filter(v => v.fecha === k).length;
        return `<button type="button" role="tab" aria-selected="${on}" class="vi-dpill ${on ? 'on' : ''} ${isTod ? 'is-today' : ''}" data-setoff="${off}"><span>${lblDow(dt)}</span><b>${dt.getDate()}</b>${cnt ? `<i class="vi-dot" title="${cnt} visita${cnt > 1 ? 's' : ''}"></i>` : '<i class="vi-dot-empty"></i>'}</button>`;
      }).join('')}</div>`;

      const evCard = v => {
        const p = visitProp(v), z = zonaByTz(v.zona, p);
        const pendCls = (v.status === 'solicitada' || v.status === 'reprogramada') ? 'pend' : '';
        return `<div class="vi-ev ${pendCls}"><img class="mx-tl-thumb" src="${foto(p, 0)}" alt="" loading="lazy"><div class="vi-ev-b"><div class="vi-ev-t"><div><b>${esc(p.titulo)}</b><small class="vi-ev-folio">${esc(v.folio)} · ${zonaLabel(z)}</small></div>${statusBadge(v.status)}</div><p class="muted">${esc(v.cliente)} · ${modoIco(v.modo)} ${esc(v.modo)} · ${ico.pin} ${esc(p.zona)}</p><div class="vi-vc-a">${(v.status === 'solicitada' || v.status === 'reprogramada') ? `<button class="btn btn-sm btn-primary" data-ok="${esc(v.folio)}">Confirmar</button>` : `<button class="btn btn-sm btn-outline" data-toast="Recordatorio enviado al cliente">Enviar recordatorio</button>`}<button class="btn btn-sm btn-outline" data-rs="${esc(v.folio)}">Reprogramar</button><button class="btn btn-sm btn-ghost" data-cn="${esc(v.folio)}">Cancelar</button></div></div></div>`;
      };

      const dayHtml = () => `<div class="vi-tl2">${hrs.map(h => {
        const vs = dayVis.filter(x => x.hora === h);
        const b = blocks.find(x => x.fecha === activeIso && x.h === h);
        return `<div class="vi-hr"><span>${h}</span><div class="vi-hr-c">${vs.length ? vs.map(evCard).join('') : b ? `<div class="vi-blk">⛔ Bloqueado · ${esc(b.m)}</div>` : `<button class="vi-free" data-free="${h}" aria-label="Horario libre ${h}">Horario libre · <u>Agendar</u></button>`}</div></div>`;
      }).join('')}</div>`;

      const weekHtml = () => `<div class="vi-wk" role="grid" aria-label="Semana ${esc(weekRangeLabel(activeDate))}">${weekDates.map(dt => {
        const k = iso(dt), off = diffDays(dt, HOY), vs = D.filter(v => v.fecha === k);
        return `<div class="vi-wd ${k === todayIso ? 'today' : ''} ${k === activeIso ? 'selected' : ''}" role="gridcell"><button type="button" class="vi-wd-h" data-openday="${off}"><b>${lbl(dt, { weekday: 'short', day: 'numeric' })}</b><small>${vs.length || 0}</small></button>${vs.length ? vs.map(v => `<button class="vi-we ${v.status === 'solicitada' || v.status === 'reprogramada' ? 'pend' : ''}" data-rs="${esc(v.folio)}"><b>${esc(v.hora)}</b> ${esc(visitProp(v).titulo.slice(0, 24))}<small>${stMeta(v.status).label} · ${esc(v.folio)}</small></button>`).join('') : '<small class="muted">Sin visitas</small>'}</div>`;
      }).join('')}</div>`;

      const pend = D.filter(v => (v.status === 'solicitada' || v.status === 'reprogramada') && v.fecha >= todayIso).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
      const side = () => `<section class="card mx-card"><div class="mx-card-h"><h2>Por confirmar</h2><span class="badge warn">${pend.length}</span></div>${pend.length ? pend.slice(0, 5).map(v => `<div class="vi-pc"><div class="vi-pc-i"><b>${esc(visitProp(v).titulo)}</b><p class="muted">${lblS(parse(v.fecha))} · ${esc(v.hora)} h · ${esc(v.folio)}</p></div><div class="vi-pc-a"><button class="btn btn-sm btn-primary" data-ok="${esc(v.folio)}">Confirmar</button></div></div>`).join('') : '<p class="muted">Todo confirmado. ¡Buen trabajo!</p>'}</section>
        <section class="card mx-card"><div class="mx-card-h"><h2>Resumen de la semana</h2></div><ul class="vi-stats"><li><b>${weekVis.length}</b><span>en esta semana</span></li><li><b>${weekVis.filter(v => v.status === 'solicitada' || v.status === 'reprogramada').length}</b><span>por confirmar</span></li><li><b>${weekVis.filter(v => v.status === 'confirmada').length}</b><span>confirmadas</span></li></ul></section>`;

      K.shell('agent', {
        skeleton: 'table', title: 'Agenda',
        actions: `<div class="mx-seg" role="group" aria-label="Vista"><a class="${isD ? 'active' : ''}" href="?vista=dia">Día</a><a class="${!isD ? 'active' : ''}" href="?vista=semana">Semana</a></div><button class="btn btn-outline" type="button" data-openblk="1">＋ Bloquear horario</button>`,
        empty: { i: '📅', t: 'Agenda libre', d: 'No hay visitas programadas en este periodo. Los clientes verán tu disponibilidad al agendar.', cta: '<button class="btn btn-primary" type="button" data-openblk="1">Bloquear horario</button>' },
        body: () => nextHero
          + `<div class="vi-calnav"><button class="btn btn-outline btn-sm" data-nav5="${isD ? -1 : -7}" aria-label="${isD ? 'Día anterior' : 'Semana anterior'}">‹</button><b aria-live="polite">${isD ? lblL(activeDate) + ' ' + activeDate.getFullYear() : weekRangeLabel(activeDate)}</b><button class="btn btn-outline btn-sm" data-nav5="${isD ? 1 : 7}" aria-label="${isD ? 'Día siguiente' : 'Semana siguiente'}">›</button><button class="btn btn-ghost btn-sm" data-nav5="0">Hoy</button></div>`
          + (isD ? dayStrip + `<div class="vi-2c"><section class="card mx-card vi-agenda">${dayHtml()}</section><div class="vi-sidecol">${side()}</div></div>` : `<section class="card mx-card vi-agenda">${weekHtml()}</section><div class="vi-wk-side">${side()}</div>`)
      });
    };

    draw();
    if (K.state() !== 'normal' && K.state() !== 'offline') return;
    const appEl = $('#app');
    if (appEl.dataset.vi502Bound === '1') return;
    appEl.dataset.vi502Bound = '1';
    appEl.addEventListener('click', e => {
      if (document.body.dataset.screen !== 'MX-SCR-502') return;
      let b;
      if ((b = e.target.closest('[data-nav5]'))) {
        const n = +b.dataset.nav5;
        S.off = n === 0 ? 0 : S.off + n;
        draw(); return;
      }
      if ((b = e.target.closest('[data-setoff]'))) {
        S.off = +b.dataset.setoff;
        draw(); return;
      }
      if ((b = e.target.closest('[data-openday]'))) {
        S.off = +b.dataset.openday;
        if (view === 'semana') {
          history.replaceState(null, '', '?vista=dia');
          MXP['MX-SCR-502']();
        } else draw();
        return;
      }
      if ((b = e.target.closest('[data-jump]'))) {
        S.off = diffDays(parse(b.dataset.jump), HOY);
        draw(); return;
      }
      if ((b = e.target.closest('[data-ok]'))) {
        updateVisita(b.dataset.ok, { status: 'confirmada' });
        if (window.toast) toast('Visita confirmada · sincronizada en portal y CMS');
        draw(); return;
      }
      if ((b = e.target.closest('[data-cn]'))) {
        const v = findVisita(b.dataset.cn); if (!v) return;
        dlg({
          title: 'Cancelar visita · ' + v.folio,
          body: `<p>${esc(visitProp(v).titulo)} · ${esc(v.cliente)}</p><p class="muted">${lblL(parse(v.fecha))} · ${v.hora} h</p>`,
          actions: [{ l: 'Mantener' }, { l: 'Cancelar visita', cls: 'btn-primary', toast: 'Visita cancelada · cliente notificado' }]
        }, () => { updateVisita(v.folio, { status: 'cancelada' }); draw(); });
        return;
      }
      if ((b = e.target.closest('[data-openblk]'))) {
        dlg({
          title: 'Bloquear horario',
          body: K.field('Fecha', `<input class="input" type="date" name="f" data-req value="${iso(cur())}" min="${iso(HOY)}">`, { req: 1 })
            + K.field('Hora', '<select name="h">' + hrs.map(h => `<option>${h}</option>`).join('') + '</select>')
            + K.field('Motivo', '<select name="m"><option>Comida</option><option>Capacitación</option><option>Personal</option></select>'),
          actions: [{ l: 'Cancelar' }, { l: 'Bloquear', cls: 'btn-primary', validate: 1, toast: 'Horario bloqueado · ya no se ofrece a clientes' }]
        }, m => {
          const bf = $('input[name=f]', m)?.value || iso(cur());
          const bh = $('select[name=h]', m)?.value || '13:00';
          const bm = $('select[name=m]', m)?.value || 'Bloqueado';
          const blks = getBlocks(); blks.push({ fecha: bf, h: bh, m: bm }); saveBlocks(blks);
          draw();
        });
        return;
      }
      if ((b = e.target.closest('[data-free]'))) {
        const hr = b.dataset.free;
        const propOpts = [0, 1, 2, 3, 4].map(i => pAt(i));
        dlg({
          title: `Agendar visita · ${lblS(cur())} · ${hr} h`,
          body: K.field('Lead', '<select name="l"><option value="L-1042">L-1042 · Cliente interesado</option><option value="L-1044">L-1044 · Comprador</option><option value="L-1046">L-1046 · Inversionista</option></select>')
            + K.field('Propiedad', '<select name="pid">' + propOpts.map(p => `<option value="${esc(p.id)}">${esc(p.titulo)} (${esc(p.zona)})</option>`).join('') + '</select>')
            + K.field('Modalidad', '<select name="md"><option>Presencial</option><option>Videollamada</option></select>'),
          actions: [{ l: 'Cancelar' }, { l: 'Agendar y avisar', cls: 'btn-primary', toast: 'Visita agendada · sincronizada en portal y CMS' }]
        }, m => {
          const leadId = $('select[name=l]', m)?.value || 'L-1042';
          const pid = $('select[name=pid]', m)?.value || propOpts[0].id;
          const md = $('select[name=md]', m)?.value || 'Presencial';
          const p = prop(pid) || propOpts[0];
          upsertVisita({
            folio: nuevoFolio('visita'), propId: p.id, propTitulo: p.titulo, propZona: p.zona,
            fecha: iso(cur()), hora: hr, modo: md, zona: zonaDe(p).tz, status: 'confirmada',
            cliente: 'Cliente del lead ' + leadId, leadId, correo: 'contacto@ejemplo.com',
            tel: zonaDe(p) === ZONAS.DO ? '+1 809 000 0000' : '+52 55 0000 0000',
            asistentes: '2 personas', notas: '', asesor: defaultAsesor(p),
            creada: new Date().toISOString(), origen: 'usuario', forClient: true
          });
          draw();
        });
        return;
      }
      if ((b = e.target.closest('[data-rs]'))) {
        const v = findVisita(b.dataset.rs); if (!v) return;
        const p = visitProp(v);
        dlg({
          title: 'Reprogramar visita · ' + v.folio,
          body: `<p class="muted">${esc(p.titulo)} · ${esc(v.cliente)}</p>`
            + K.field('Nueva fecha', dateIn(iso(addD(parse(v.fecha), 1)), iso(HOY)), { req: 1 })
            + `<div class="vi-f"><label>Hora (${zonaByTz(v.zona, p).gmt})</label>${slotChips('ah', hrs.filter(h => h !== '13:00' && h !== '14:00'), v.hora)}</div>`
            + K.field('Mensaje al cliente', '<textarea rows="2">Hola, necesitamos reprogramar tu visita. ¿Te acomoda el nuevo horario?</textarea>'),
          actions: [{ l: 'Cancelar' }, { l: 'Reprogramar y avisar', cls: 'btn-primary', validate: 1, toast: 'Visita reprogramada · cliente notificado' }]
        }, m => {
          const r = dlgVal(m);
          updateVisita(v.folio, { fecha: r.fecha || v.fecha, hora: r.hora || v.hora, status: 'reprogramada' });
          draw();
        });
      }
    });
  };

  /* ================= 615 · Visitas en CMS (almacén unificado) ================= */
  MXP['MX-SCR-615'] = () => {
    if (!K.shell || !window.CMSK) return;
    const S6 = window.__vi615S = window.__vi615S || { wkOff: 0 };
    const vista = ['cal', 'asesor'].includes(Q().get('vista')) ? Q().get('vista') : 'lista';
    const D = getVisitas();
    const todayIso = iso(HOY);
    const fdt = r => lblS(parse(r.fecha)) + ' · ' + r.hora + ' h';

    const rows = D.map((v, i) => ({
      _id: v.folio || ('r' + i),
      id: v.folio,
      propId: v.propId,
      propTitulo: visitProp(v).titulo,
      propZona: visitProp(v).zona,
      cl: v.cliente,
      fecha: v.fecha,
      hora: v.hora,
      modo: v.modo,
      zona: v.zona,
      a: v.asesor || 'Sin asignar',
      status: v.status,
      e: stMeta(v.status).label,
      origen: v.origen
    }));

    const sinA = rows.filter(r => r.a === 'Sin asignar' && r.status !== 'cancelada' && r.status !== 'completada').length;
    const porConf = rows.filter(r => r.status === 'solicitada' || r.status === 'reprogramada').length;
    const hoyN = rows.filter(r => r.fecha === todayIso && r.status !== 'cancelada').length;
    const confN = rows.filter(r => r.status === 'confirmada').length;

    const kp = K.kpis([
      { v: sinA, l: 'Sin asesor asignado', warn: sinA > 0, d: sinA ? 'Asigna antes de 24 h' : 'Todo asignado' },
      { v: porConf, l: 'Por confirmar', warn: porConf > 0 },
      { v: hoyN, l: 'Visitas hoy' },
      { v: confN, l: 'Confirmadas activas', d: `${rows.length} totales` }
    ]);

    const tbl = () => K.table({
      id: 'vis615', size: 8, rows, search: ['id', 'cl', 'propTitulo', 'propZona'], ph: 'Buscar por folio, cliente o propiedad…',
      filters: [
        { k: 'e', l: 'Estado', opts: ['Solicitada', 'Confirmada', 'Reprogramada', 'Completada', 'Cancelada'] },
        { k: 'a', l: 'Asesor', opts: [...ASES, 'Sin asignar'] }
      ],
      bulk: [{ l: 'Asignar asesor' }, { l: 'Confirmar' }],
      cols: [
        { k: 'id', l: 'Visita', r: r => `<b>${esc(r.id)}</b>${r.origen === 'usuario' ? '<br><span class="vi-own-tag">Nueva</span>' : ''}` },
        { k: 'propTitulo', l: 'Propiedad', r: r => esc(r.propTitulo) + `<small class="muted"><br>${esc(r.propZona)}</small>`, s: false },
        { k: 'cl', l: 'Cliente' },
        { k: 'fecha', l: 'Fecha y hora', r: r => fdt(r) + `<small class="muted"><br>${esc(r.modo)} · ${zonaByTz(r.zona).gmt}</small>` },
        { k: 'a', l: 'Asesor asignado', r: r => r.a === 'Sin asignar' ? K.badge('Sin asignar', 'warn') : esc(r.a) },
        { k: 'e', l: 'Estado', r: r => statusBadge(r.status) }
      ],
      actions: r => r.status === 'cancelada' || r.status === 'completada'
        ? `<button class="btn btn-sm btn-outline" data-det="${esc(r.id)}">Detalle</button>`
        : `<button class="btn btn-sm ${r.a === 'Sin asignar' ? 'btn-primary' : 'btn-outline'}" data-asg="${esc(r.id)}">${r.a === 'Sin asignar' ? 'Asignar' : 'Reasignar'}</button>${r.status === 'solicitada' || r.status === 'reprogramada' ? `<button class="btn btn-sm btn-outline" data-conf615="${esc(r.id)}">Confirmar</button>` : ''}<button class="btn btn-sm btn-ghost" data-det="${esc(r.id)}">Detalle</button>`
    });

    const wk = () => {
      const base = addD(HOY, S6.wkOff * 7);
      const mon = addD(base, -((base.getDay() + 6) % 7));
      const sun = addD(mon, 6);
      const rng = `${lblS(mon)} – ${lblS(sun)} ${sun.getFullYear()}`;
      return `<div class="vi-calnav"><button class="btn btn-outline btn-sm" data-wk615="-1" aria-label="Semana anterior">‹</button><b aria-live="polite">${rng}</b><button class="btn btn-outline btn-sm" data-wk615="1" aria-label="Semana siguiente">›</button><button class="btn btn-ghost btn-sm" data-wk615="0">Esta semana</button></div>
        <div class="card mx-card"><div class="vi-wk vi-admin-week" role="grid" aria-label="Semana ${esc(rng)}">${[0, 1, 2, 3, 4, 5, 6].map(i => {
          const dt = addD(mon, i), k = iso(dt), vs = rows.filter(r => r.fecha === k && r.status !== 'cancelada');
          return `<div class="vi-wd ${k === todayIso ? 'today' : ''}" role="gridcell"><b>${lbl(dt, { weekday: 'short', day: 'numeric' })}</b>${vs.length ? vs.map(r => `<button class="vi-we ${r.a === 'Sin asignar' ? 'unas' : (r.status === 'solicitada' || r.status === 'reprogramada' ? 'pend' : '')}" data-asg="${esc(r.id)}"><b>${esc(r.hora)}</b> ${esc(r.propTitulo)}<small>${r.a === 'Sin asignar' ? 'Sin asignar' : esc(r.a.split(' · ')[0])} · ${esc(r.e)}</small></button>`).join('') : '<small class="muted">—</small>'}</div>`;
        }).join('')}</div></div>`;
    };

    const byAs = () => `<div class="vi-ases">${[...ASES, 'Sin asignar'].map(a => {
      const vs = rows.filter(r => r.a === a && r.status !== 'cancelada');
      const pct = Math.min(100, vs.length * 18);
      return `<section class="card mx-card"><div class="mx-card-h"><h2>${esc(a)}</h2><span class="badge ${a === 'Sin asignar' && vs.length ? 'warn' : ''}">${vs.length} visitas</span></div>${a !== 'Sin asignar' ? `<div class="mx-prog" aria-label="Carga de trabajo ${pct}%"><i style="width:${pct}%"></i></div><small class="muted">Carga ${pct < 50 ? 'baja' : pct < 80 ? 'media' : 'alta'}</small>` : ''}${vs.slice(0, 5).map(r => `<div class="vi-pc"><div class="vi-pc-i"><b>${esc(r.id)}</b><p class="muted">${fdt(r)} · ${esc(r.propTitulo.slice(0, 26))}</p></div>${statusBadge(r.status)}</div>`).join('') || '<p class="muted">Sin visitas activas.</p>'}</section>`;
    }).join('')}</div>`;

    window.CMSK.shell({
      id: 'MX-SCR-615', skeleton: 'table', title: 'Visitas',
      actions: `<div class="mx-seg vi-admin-views" role="group" aria-label="Vista"><a class="${vista === 'lista' ? 'active' : ''}" href="?vista=lista">Lista</a><a class="${vista === 'cal' ? 'active' : ''}" href="?vista=cal">Semana</a><a class="${vista === 'asesor' ? 'active' : ''}" href="?vista=asesor">Por asesor</a></div><button class="btn btn-outline" type="button" data-exp615="1" data-write>Exportar CSV</button>`,
      empty: { i: '📅', t: 'Sin visitas programadas', d: 'Las solicitudes de visita del sitio aparecerán aquí para que las asignes a un asesor.' },
      body: () => kp + (vista === 'lista' ? tbl() : vista === 'cal' ? wk() : byAs()),
      after: () => { K.mountTables(); K.mountTabs(); }
    });

    if (K.state() !== 'normal' && K.state() !== 'offline') return;
    $('#cms-main').addEventListener('click', e => {
      let b;
      if ((b = e.target.closest('[data-wk615]'))) {
        const n = +b.dataset.wk615; S6.wkOff = n === 0 ? 0 : S6.wkOff + n; MXP['MX-SCR-615'](); return;
      }
      if ((b = e.target.closest('[data-conf615]'))) {
        updateVisita(b.dataset.conf615, { status: 'confirmada' });
        if (window.toast) toast('Visita confirmada · sincronizada con cliente y asesor');
        MXP['MX-SCR-615'](); return;
      }
      if ((b = e.target.closest('[data-exp615]'))) {
        const header = 'Folio,Propiedad,Zona,Cliente,Fecha,Hora,ZonaHoraria,Modalidad,Asesor,Estado';
        const csv = [header, ...rows.map(r => [r.id, r.propTitulo, r.propZona, r.cl, r.fecha, r.hora, r.zona, r.modo, r.a, r.e].map(x => `"${String(x || '').replace(/"/g, '""')}"`).join(','))].join('\r\n');
        try {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
          a.download = 'movein-visitas.csv';
          document.body.append(a); a.click(); a.remove();
        } catch (err) { /* sin descarga */ }
        if (window.toast) toast(`Exportadas ${rows.length} visitas en CSV`);
        return;
      }
      if ((b = e.target.closest('[data-asg]'))) {
        const v = findVisita(b.dataset.asg); if (!v) return;
        const p = visitProp(v);
        dlg({
          title: v.asesor === 'Sin asignar' ? 'Asignar asesor · ' + v.folio : 'Reasignar asesor · ' + v.folio,
          body: `<p class="muted">${esc(v.folio)} · ${esc(p.titulo)}<br>${lblS(parse(v.fecha))} · ${v.hora} h (${zonaByTz(v.zona, p).gmt}) · ${esc(v.modo)}</p>`
            + K.field('Asesor', `<select name="a">${ASES.map(a => `<option ${a === v.asesor ? 'selected' : ''}>${a}</option>`).join('')}</select>`, { hint: 'Se muestran asesores activos por mercado.' })
            + K.field('Estado', `<select name="st"><option value="${esc(v.status)}">Mantener (${stMeta(v.status).label})</option><option value="confirmada">Confirmar visita</option><option value="solicitada">Dejar solicitada</option></select>`)
            + K.field('Nota para el asesor (opcional)', '<textarea rows="2" placeholder="Ej. Cliente prefiere recibir llamada antes de la visita."></textarea>'),
          actions: [{ l: 'Cancelar' }, { l: 'Guardar asignación', cls: 'btn-primary', toast: 'Asignación guardada · sincronizada con agenda y cliente' }]
        }, m => {
          const asesor = $('select[name=a]', m)?.value || v.asesor;
          const stVal = $('select[name=st]', m)?.value || v.status;
          updateVisita(v.folio, { asesor, status: stVal });
          MXP['MX-SCR-615']();
        });
        return;
      }
      if ((b = e.target.closest('[data-det]'))) {
        const v = findVisita(b.dataset.det); if (!v) return;
        const p = visitProp(v), z = zonaByTz(v.zona, p);
        K.modal({
          title: 'Visita ' + v.folio, side: 1,
          body: `${p.imagen ? `<img class="vi-det-img" src="${foto(p, 0)}" alt="Foto de ${esc(p.titulo)}">` : ''}<h3>${esc(p.titulo)}</h3><p class="muted">${esc(p.zona)} · ${price(p)}</p>
            <dl class="mx-dl"><dt>Fecha y hora</dt><dd>${lblL(parse(v.fecha))} · ${esc(v.hora)} h<br><small class="muted">${zonaLabel(z)}</small></dd><dt>Modalidad</dt><dd>${esc(v.modo)}</dd><dt>Cliente</dt><dd>${esc(v.cliente)} · ${esc(v.correo || 'contacto@ejemplo.com')} · ${esc(v.tel || '')}</dd><dt>Asesor</dt><dd>${esc(v.asesor)}</dd><dt>Estado</dt><dd>${statusBadge(v.status)}</dd><dt>Origen</dt><dd>${v.origen === 'usuario' ? 'Solicitud creada en sesión' : 'Registro de demostración'}</dd></dl>
            <h3>Historial</h3><ol class="vi-tl"><li class="on"><b>Solicitud registrada</b><small>${horaLocal(v.creada, z)}</small></li><li class="${v.asesor !== 'Sin asignar' ? 'on' : ''}"><b>Asesor asignado</b><small>${v.asesor !== 'Sin asignar' ? esc(v.asesor) : 'Pendiente'}</small></li><li class="${v.status === 'confirmada' || v.status === 'completada' ? 'on' : ''}"><b>Confirmación con el cliente</b><small>${stMeta(v.status).label}</small></li></ol>`,
          actions: [{ l: 'Cerrar' }, { l: 'Abrir agenda del asesor', cls: 'btn-primary', go: 'MX-SCR-502' }]
        });
      }
    });
  };

  /* ================= compatibilidad ?catalogo-dev=1 ================= */
  function resultados() {
    const filtros = new URLSearchParams(Q().get('origen') || '');
    filtros.set('catalogo-dev', '1');
    return filtros.toString();
  }
  for (const numero of ['112', '113', '114']) {
    const pantalla = 'MX-SCR-' + numero, pintar = MXP[pantalla];
    MXP[pantalla] = async () => {
      if (!catalogo()) return pintar();
      const codigo = Q().get('id') || '';
      const estado = titulo => frame('vi-' + numero, `<div class="vi-wrap"><h1>${titulo}</h1><a class="vi-back" href="MX-SCR-103.html?${esc(resultados())}">Volver a resultados</a></div>`);
      if (!/^[A-Z0-9-]{3,20}$/.test(codigo)) return estado('Propiedad no encontrada');
      frame('vi-' + numero, skel('c'));
      try {
        const r = await fetch('http://127.0.0.1:3001/api/propiedades/' + codigo);
        if (r.status === 404) return estado('Propiedad no encontrada');
        if (!r.ok) throw Error();
        const { propiedad: p } = await r.json();
        if (p.codigo !== codigo) throw Error();
        seleccion = {
          ...p, id: codigo, tipo: p.operacion, tipoInmueble: p.tipo_inmueble,
          zona: p.zona || 'Zona no disponible', m2: p.m2_construidos,
          imagen: p.fotos?.length ? 'http://127.0.0.1:3001/api/medios/' + encodeURIComponent(p.fotos[0].id) : ''
        };
      } catch { return estado('No fue posible cargar la propiedad'); }
      pintar();
      $$('.vi-conc, .vi-bul, .vi-fine, .vi-chk:has([name=news]), .vi-f:has(#vi-a), .vi-f:has(#vi-p), .vi-f:has([role=radiogroup])').forEach(el => el.remove());
    };
  }
})();

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar
