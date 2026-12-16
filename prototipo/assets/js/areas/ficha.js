;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('ficha')<0)window.MXP={};})(); // compuerta ronda F: no borrar
// Área «ficha»: sobrescribe pantallas registrándolas en window.MXP['MX-SCR-NNN'] (se carga después de grupos/).
// Ronda F · ficha de propiedad: 107 escritorio · 108 móvil · 109 galería/lightbox · 110 tour 360 · 111 amenidades · 115 comparar · 116 favoritos · 127 verificación.
window.MXP = window.MXP || {};
(function () {
  'use strict';
  const Q = () => new URLSearchParams(location.search);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const say = m => (typeof toast === 'function' ? toast(m) : null);
  const PHONE = '+52 55 0000 0000';

  /* ---------- Iconos (trazo, 24 px) ---------- */
  const IC = {
    bed: 'M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M7 9V6h4v3', bath: 'M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2',
    area: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', land: 'M4 4h16v16H4zM4 12h16M12 4v16', car: 'M5 16v-4l2-5h10l2 5v4M3 16h18M7 16v2M17 16v2M7 12h10',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', pool: 'M3 18c2 0 2-1.5 4.5-1.5S10 18 12 18s2.5-1.5 4.5-1.5S19 18 21 18M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0M8 9h8',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', sun: 'M12 4v2M12 18v2M4 12H2M22 12h-2M6 6l1.4 1.4M16.6 16.6L18 18M18 6l-1.4 1.4M7.4 16.6L6 18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    bbq: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 2 2 2 0-3-1-5 1-8z', kitchen: 'M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 6 0 8v10',
    ac: 'M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7', heart: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
    share: 'M12 3v12M8 7l4-4 4 4M5 12v8h14v-8', compare: 'M9 4H5v16h4M15 4h4v16h-4M12 3v18', print: 'M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z',
    wa: 'M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8L4 20zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-1-.5-2-1.5-2.5-2.5l.7-1-1-2z', phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    chat: 'M4 5h16v11H9l-5 4z', headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19c0 2-3 2-6 2', check: 'M5 12l4 4 10-10',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5', shield0: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 11a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
    plan: 'M4 4h16v16H4zM4 12h8V4M12 12v8M16 12h4', l: 'M15 5l-7 7 7 7', r: 'M9 5l7 7-7 7', d: 'M5 9l7 7 7-7', u: 'M5 15l7-7 7 7', x: 'M5 5l14 14M19 5L5 19', back: 'M19 12H5M11 6l-6 6 6 6',
    pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', play: 'M8 5v14l11-7z',
    pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
    doc: 'M7 3h8l4 4v14H7zM14 3v5h5M10 13h6M10 17h6', dl: 'M12 4v11M7 11l5 5 5-5M5 20h14', beach: 'M3 19c2 0 2-1.5 4.5-1.5S10 19 12 19s2.5-1.5 4.5-1.5S19 19 21 19M12 4a7 7 0 0 1 7 7H5a7 7 0 0 1 7-7zM12 11v6',
    golf: 'M9 3v14M9 3l7 3-7 3M5 21c0-2 2-3 4-3s4 1 4 3z', marina: 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 7v14M6 12H4c0 5 3 8 8 8s8-3 8-8h-2M8 12h8', plane: 'M2 14l8-2-4-8 2-1 7 8 6-2c1 0 2 1 1 2l-6 3 2 7-2 1-5-6-6 2z',
    shop: 'M4 8l1-4h14l1 4M5 8v12h14V8M9 20v-6h6v6', gym: 'M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12', build: 'M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3', tree: 'M12 21v-6M7 15a5 5 0 1 1 1-9 4 4 0 0 1 8 0 5 5 0 1 1 1 9z',
    paw: 'M7 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM10 7a1.8 1.8 0 1 0 0-3.6A1.8 1.8 0 0 0 10 7zM14 7a1.8 1.8 0 1 0 0-3.6A1.8 1.8 0 0 0 14 7zM12 12c-3 0-5 3-5 5 0 2 2 2 5 2s5 0 5-2c0-2-2-5-5-5z',
    wifi: 'M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4.5 4.5 0 0 1 6 0M12 19.5h.01', sofa: 'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2',
    key: 'M8 14a4 4 0 1 1 3.5-6H21v3h-2v2h-3v-2h-4.5A4 4 0 0 1 8 14z', users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-4 3-6 7-6s7 2 7 6M17 4a3.5 3.5 0 0 1 0 7M18 14c3 .5 4 3 4 6',
    info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5h.01', lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2', trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', plus: 'M12 5v14M5 12h14', min: 'M5 12h14', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', rot: 'M4 12a8 8 0 0 1 14-5l2-2v6h-6l2-2a5 5 0 1 0 1 5', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
    school: 'M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5', hosp: 'M4 4h16v16H4zM12 8v8M8 12h8', alert: 'M12 4l9 16H3zM12 10v4M12 17h.01', wave: 'M3 12c2 0 2-2 4.5-2S10 12 12 12s2.5-2 4.5-2S19 12 21 12M3 17c2 0 2-2 4.5-2S10 17 12 17s2.5-2 4.5-2S19 17 21 17',
    cloud: 'M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.5-1A4.5 4.5 0 0 1 17 18z', wifioff: 'M3 3l18 18M3 9a14 14 0 0 1 5-3M16 6.5A14 14 0 0 1 21 9M6 12.5a9 9 0 0 1 3-1.8M14 10.8a9 9 0 0 1 4 1.7M9 16a4.5 4.5 0 0 1 6 0', pano: 'M3 8c6-3 12-3 18 0v8c-6-3-12-3-18 0zM8 9v7M16 9v7',
    copy: 'M9 9h10v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1'
  };
  const ic = (n, s = 20, extra = '') => `<svg class="fi-ic ${extra}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n] || IC.check}"/></svg>`;
  const icFill = (n, s = 20) => `<svg class="fi-ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
  const checkBadge = (s = 22) => `<svg class="fi-vbadge" width="${s}" height="${s}" viewBox="0 0 24 24" role="img" aria-label="Propiedad verificada"><circle cx="12" cy="12" r="11" fill="#FF3131"/><path d="M7 12.4l3.2 3.2L17 8.8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* ---------- Datos y utilidades ---------- */
  const all = () => window.MOVEIN_PROPERTIES || [];
  const inv = id => (window.MOVEIN_INVENTORY || []).find(s => s.id === id) || { id, nombre: 'Pantalla', pendientes: [], alcance: 'A1' };

  /* QA-05: si ?id= viene explícito y NO existe, devuelve null (nunca sustituye silenciosamente otra ficha).
     Si NO se pasa ?id= en absoluto, usa una ficha de muestra para vista previa / auditoría sin parámetros. */
  function fiProp() {
    const q = Q(), list = all();
    const rawId = q.get('id');
    if (q.has('id') && rawId !== null && rawId.trim() !== '') {
      return list.find(p => p.id === rawId.trim()) || null;
    }
    return list.find(p => p.id === 'MI-DO-045') || list.find(p => p.select && p.verificada) || list[0] || null;
  }

  function recordRecent(id) {
    if (!id) return;
    try {
      const prev = JSON.parse(localStorage.getItem('mi-recent') || '[]');
      const next = [id, ...(Array.isArray(prev) ? prev : []).filter(x => typeof x === 'string' && x && x !== id)].slice(0, 8);
      localStorage.setItem('mi-recent', JSON.stringify(next));
    } catch (e) { }
  }

  function fiEstado() {
    const e = (Q().get('estado') || 'normal').toLowerCase().replace(/_/g, '-');
    return { 'sin-permisos': 'sinpermiso', sinpermisos: 'sinpermiso', 'sin-permiso': 'sinpermiso', sinpermiso: 'sinpermiso', carga: 'carga', vacio: 'vacio', error: 'error', offline: 'offline' }[e] || 'normal';
  }

  const cur = p => (typeof window.moneyCode === 'function' ? window.moneyCode(p) : (p.moneda === 'MXN' ? 'MXN' : p.moneda === 'DOP' ? 'DOP' : 'USD'));
  function fiMoney(p, v) {
    if (v == null && typeof window.money === 'function') return window.money(p);
    if (typeof window.moneyAmt === 'function') return window.moneyAmt(p, v == null ? p.precio : v);
    const c = cur(p), n = v == null ? p.precio : v;
    const num = new Intl.NumberFormat(c === 'MXN' ? 'es-MX' : c === 'DOP' ? 'es-DO' : 'en-US', { maximumFractionDigits: 0 }).format(Math.round(Number(n)));
    return (c === 'USD' ? 'US$' : c === 'DOP' ? 'RD$' : 'MX$') + num;
  }
  const priceLabel = p => (p.tipo === 'renta' ? 'Renta mensual' : 'Precio de venta');
  const priceSuffix = p => (p.tipo === 'renta' ? '<small>/mes</small>' : '');
  const photoPath = (p, i) => (window.fotoDe ? window.fotoDe(p, i) : (p.fotos && p.fotos[i]) || p.imagen || '');
  const photo = (p, i) => '../' + photoPath(p, i);
  const nPhotos = p => Math.max(1, (p && p.fotos ? p.fotos.length : 1));
  const place = p => `${p.zona}${p.colonia && p.colonia !== p.zona ? ', ' + p.colonia : ''}, ${p.paisNombre || (p.pais === 'DO' ? 'República Dominicana' : 'México')}`;
  const scoreWord = s => (s >= 90 ? 'Excelente' : s >= 80 ? 'Muy bueno' : 'Bueno');
  const spec = (p, k) => ({ rec: p.recamaras, ban: p.banos, m2: p.m2, ter: p.terrenoM2, par: p.parqueos, ano: p.entrega || p.anoConstruccion })[k];
  const favs = () => { try { return [...new Set(JSON.parse(localStorage.getItem('mi-favs') || '[]'))]; } catch (e) { return []; } };
  const isFav = id => favs().includes(id);
  function setFav(id, on) {
    try {
      if (/[?&]falla=guardar\b/.test(location.search)) throw new Error('fallo simulado');
      let f = favs().filter(x => x !== id);
      if (on) f.push(id);
      localStorage.setItem('mi-favs', JSON.stringify(f));
      if (window.CU && typeof window.CU.syncSaved === 'function') window.CU.syncSaved();
      return true;
    } catch (e) {
      say('No pudimos guardar el cambio en tus favoritos');
      return false;
    }
  }
  const cmp = () => { try { return [...new Set(JSON.parse(localStorage.getItem('movein-compare') || '[]'))]; } catch (e) { return []; } };
  const setCmp = a => { try { localStorage.setItem('movein-compare', JSON.stringify([...new Set(a)].slice(0, 4))); } catch (e) { } };
  const url = (scr, p, extra = '') => `${scr}.html?${p ? 'id=' + encodeURIComponent(p.id) : ''}${extra ? (p ? '&' : '') + extra : ''}`.replace(/\?$/, '');
  const hash = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

  /* Etiqueta y categoría real de cada fotografía según su archivo */
  function photoMeta(p, i) {
    const src = photoPath(p, i).toLowerCase();
    if (/fachada/.test(src)) return { group: 'fachada', label: 'Fachada y exterior', alt: `Fachada y exterior de ${p.titulo} · foto ${i + 1} de ${nPhotos(p)}` };
    if (/piscina/.test(src)) return { group: 'exterior', label: 'Piscina y recreación', alt: `Área de piscina en ${p.titulo} · foto ${i + 1} de ${nPhotos(p)}` };
    if (/vista/.test(src)) return { group: 'exterior', label: 'Vistas y terraza', alt: `Vista y terraza de ${p.titulo} · foto ${i + 1} de ${nPhotos(p)}` };
    if (/cocina/.test(src)) return { group: 'interior', label: 'Cocina equipada', alt: `Cocina de ${p.titulo} · foto ${i + 1} de ${nPhotos(p)}` };
    if (/recamara/.test(src)) return { group: 'interior', label: 'Habitación', alt: `Habitación en ${p.titulo} · foto ${i + 1} de ${nPhotos(p)}` };
    if (/sala/.test(src)) return { group: 'interior', label: 'Sala y comedor', alt: `Sala y comedor de ${p.titulo} · foto ${i + 1} de ${nPhotos(p)}` };
    const fallback = ['Vista principal', 'Sala y comedor', 'Cocina', 'Habitación', 'Exterior', 'Detalle'];
    const lab = fallback[i % fallback.length];
    return { group: i % 3 === 0 ? 'fachada' : 'interior', label: lab, alt: `${lab} de ${p.titulo} · foto ${i + 1} de ${nPhotos(p)}` };
  }

  /* Fecha determinística de actualización (datos de ejemplo) */
  function updatedLabel(p) {
    const days = 1 + (hash(p.id) % 14);
    return `${days} dic 2026`;
  }

  /* MOVE IN SCORE · 10 factores (métrica propuesta ilustrativa derivada del score de la propiedad) */
  const FACTORES = [['Documentación legal', 'Título, gravámenes y mandato revisados', 3], ['Titularidad y propietario', 'Identidad y facultades de quien publica', -2], ['Estado físico', 'Visita y registro fotográfico del equipo', 1], ['Precio frente al mercado', 'Comparado con propiedades similares de la zona', -4], ['Ubicación', 'Entorno, accesos y servicios cercanos', 2], ['Servicios y mantenimiento', 'Cuotas, agua, energía y administración', 0], ['Calidad de la información', 'Fotos, planos y datos completos', 4], ['Disponibilidad confirmada', 'Estatus validado con el propietario', -3], ['Respuesta del propietario', 'Tiempos de respuesta a visitas y ofertas', 1], ['Potencial de uso e inversión', 'Renta, plusvalía y liquidez de la zona', -2]];
  const factores = p => FACTORES.map(f => ({ n: f[0], d: f[1], v: Math.max(60, Math.min(100, (p.score || 90) + f[2])) }));

  /* Amenidades: icono + categoría a partir del texto */
  const AMEN = [[/piscina|jacuzzi|plunge|laguna/i, 'pool', 'Exterior y recreación'], [/playa|club de playa/i, 'beach', 'Playa, golf y marina'], [/golf/i, 'golf', 'Playa, golf y marina'], [/marina|muelle|kayak|yate/i, 'marina', 'Playa, golf y marina'],
  [/seguridad|vigilancia/i, 'shield', 'Seguridad y accesos'], [/gimnasio|pádel|padel/i, 'gym', 'Bienestar y deporte'], [/parqueo|estacionamiento|valet/i, 'car', 'Edificio y servicios'], [/bbq|parrilla/i, 'bbq', 'Exterior y recreación'], [/cocina/i, 'kitchen', 'Interior y confort'],
  [/aire acond/i, 'ac', 'Interior y confort'], [/mascota/i, 'paw', 'Exterior y recreación'], [/ascensor|elevador/i, 'build', 'Edificio y servicios'], [/concierge|conserjer|gesti[oó]n hotel/i, 'headset', 'Edificio y servicios'], [/coworking|biblioteca|teatro|casa club|club social|lavander[ií]a/i, 'build', 'Edificio y servicios'],
  [/smart/i, 'wifi', 'Interior y confort'], [/amueblado|sala|acabados|cuarto de servicio/i, 'sofa', 'Interior y confort'], [/vista|frente al mar/i, 'eye', 'Vistas'], [/terraza|deck|azotea|rooftop|roof|cine/i, 'sun', 'Exterior y recreación'], [/jard[ií]n|verdes|senderos|parque|minigolf/i, 'tree', 'Exterior y recreación'],
  [/comercios|plaza|restaurantes|gastronom|mercado/i, 'shop', 'Comercio y gastronomía']];
  const amenInfo = n => { const r = AMEN.find(a => a[0].test(n)); return { n, i: r ? r[1] : 'check', c: r ? r[2] : 'Otras comodidades' }; };
  const amenList = p => (p && p.amenidades ? p.amenidades : []).map(amenInfo);
  const amenGroups = p => { const g = {}; amenList(p).forEach(a => (g[a.c] = g[a.c] || []).push(a)); return g; };

  function cercanos(p) {
    const h = hash(p.zona);
    if (p.pais === 'DO') return [['beach', 'Playa más cercana', 3 + h % 5], ['golf', 'Club de golf', 4 + h % 4], ['marina', 'Marina', 6 + h % 4], ['plane', 'Aeropuerto internacional (PUJ)', 10 + h % 14], ['shop', 'Supermercado y comercios', 5 + h % 6], ['hosp', 'Clínica / hospital', 9 + h % 9]];
    return [['tree', 'Parque más cercano', 3 + h % 4], ['build', 'Estación de metro', 5 + h % 5], ['shop', 'Supermercado', 4 + h % 5], ['school', 'Escuelas', 6 + h % 5], ['hosp', 'Hospital', 9 + h % 8], ['kitchen', 'Restaurantes', 3 + h % 4]];
  }
  const similares = (p, n = 4) => all().filter(x => x.id !== p.id && x.pais === p.pais && x.publicado !== false && x.tipo === p.tipo).sort((a, b) => Math.abs(a.precio - p.precio) - Math.abs(b.precio - p.precio)).slice(0, n);
  const documentos = p => [['Ficha técnica', 'PDF · 1.2 MB'], ['Plano de distribución', 'PDF · 640 KB'], p.tipo === 'venta' ? ['Condiciones de compra', 'PDF · 310 KB'] : ['Condiciones de renta', 'PDF · 280 KB'], ['Reglamento de la comunidad', 'PDF · 410 KB']];

  /* ---------- Mapa real (Leaflet + OpenStreetMap) con zona aproximada; SVG ilustrado como respaldo ---------- */
  function mapSvg(p, opt = {}) {
    if (!window.L || !isFinite(p.lat) || !isFinite(p.lon)) return mapIlustrado(p, opt);
    return `<div class="fi-lmap" data-lat="${p.lat}" data-lon="${p.lon}" role="region" aria-label="Mapa de la zona aproximada de ${esc(p.zona)}">${mapIlustrado(p, opt)}</div>`;
  }
  function montarMapas(root) {
    if (!window.L) return;
    root.querySelectorAll('.fi-lmap:not([data-on])').forEach(el => {
      if (!el.isConnected || el.offsetWidth < 10) return;
      el.dataset.on = '1';
      const ll = [+el.dataset.lat, +el.dataset.lon], touch = matchMedia('(pointer:coarse)').matches || el.offsetWidth < 240;
      const fb = el.innerHTML; el.innerHTML = '';
      const m = L.map(el, { zoomControl: !touch, scrollWheelZoom: false, dragging: !touch, touchZoom: !touch, doubleClickZoom: !touch, boxZoom: false, keyboard: !touch, attributionControl: true }).setView(ll, 14);
      if (m.zoomControl) m.zoomControl.setPosition('topright');
      m.attributionControl.setPrefix(false);
      let errs = 0; const t = mxTileLayer().addTo(m);
      t.on('tileerror', () => { if (++errs === 4) { m.remove(); delete el.dataset.on; el.classList.add('fi-lmap-off'); el.innerHTML = fb; } });
      L.circle(ll, { radius: 420, color: '#FF3131', weight: 1.5, fillColor: '#FF3131', fillOpacity: .14 }).addTo(m);
      L.marker(ll, { icon: L.divIcon({ className: 'fi-home', html: '<span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg></span>', iconSize: [44, 44], iconAnchor: [22, 22] }), keyboard: false, interactive: false }).addTo(m);
      if (window.ResizeObserver) new ResizeObserver(() => m.invalidateSize()).observe(el);
    });
  }
  if (window.MutationObserver) {
    let q = 0; const go = () => { q = 0; montarMapas(document); };
    new MutationObserver(() => { if (!q) q = requestAnimationFrame(go); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class', 'open'] });
    addEventListener('load', go);
  }
  function mapIlustrado(p, opt = {}) {
    const h = hash(p.id), sea = p.pais === 'DO', rot = h % 3;
    const pts = opt.pins ? cercanos(p).slice(0, 4).map((c, i) => { const a = (i * 1.7 + h % 5) * 1.1; return [50 + Math.cos(a) * (22 + i * 5), 50 + Math.sin(a) * (20 + i * 4), c[0], c[1]]; }) : [];
    return `<svg class="fi-mapsvg" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa de ubicación aproximada de ${esc(p.zona)}"><rect width="400" height="260" fill="#eef0ea"/>
      ${sea ? `<path d="M${rot ? 0 : 230} 0H400V260H${rot === 1 ? 120 : 190}C${rot === 2 ? 300 : 210} 200 ${rot ? 150 : 270} 150 ${rot ? 120 : 300} 90S ${rot ? 60 : 250} 30 ${rot ? 0 : 230} 0z" fill="#cfe4f1"/>` : `<path d="M20 190c60-30 90 10 150-20s90-40 160-10v100H20z" fill="#e0ead9"/>`}
      <path d="M-10 70C80 90 140 60 230 110S340 130 420 100" stroke="#fff" stroke-width="9" fill="none"/><path d="M110-10C130 70 90 150 150 270" stroke="#fff" stroke-width="7" fill="none"/><path d="M-10 190C100 170 200 210 420 180" stroke="#fff" stroke-width="5" fill="none"/><path d="M260-10C250 60 300 130 280 270" stroke="#fff" stroke-width="4" fill="none"/>
      <rect x="150" y="125" width="60" height="38" rx="10" fill="#d6e6cf"/><rect x="40" y="95" width="48" height="30" rx="9" fill="#d6e6cf"/>
      ${pts.map(q => `<g transform="translate(${q[0] * 4},${q[1] * 2.6})"><circle r="11" fill="#fff" stroke="#d8d8d8"/><g transform="translate(-7,-7) scale(.58)" fill="none" stroke="#333" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[q[2]]}"/></g></g>`).join('')}
      <g transform="translate(200,118)"><ellipse cx="0" cy="22" rx="10" ry="4" fill="#0003"/><path d="M0 22C-16 6-20-2-20-11a20 20 0 0 1 40 0c0 9-4 17-20 33z" fill="#FF3131" stroke="#fff" stroke-width="3"/><circle cy="-10" r="7" fill="#fff"/></g></svg>`;
  }
  function planSvg(p) {
    const b = Math.min(4, Math.max(1, p.recamaras || 2)), w = 620 / b;
    let s = `<svg class="fi-plansvg" viewBox="0 0 700 460" role="img" aria-label="Plano de distribución ilustrativo de ${esc(p.titulo)}"><rect x="30" y="30" width="640" height="400" fill="#fff" stroke="#111" stroke-width="5"/>`;
    for (let i = 0; i < b; i++) {
      s += `<rect x="${40 + i * w}" y="40" width="${w - 10}" height="150" fill="${i ? '#fafafa' : '#fff0f0'}" stroke="#111" stroke-width="2"/><text x="${40 + i * w + (w - 10) / 2}" y="112" text-anchor="middle" font-size="15" font-weight="600" font-family="Inter,sans-serif">${i ? 'Habitación ' + (i + 1) : 'Habitación principal'}</text><text x="${40 + i * w + (w - 10) / 2}" y="134" text-anchor="middle" font-size="12" fill="#666" font-family="Inter,sans-serif">${(3.2 + (i ? 0 : .8)).toFixed(1)} × 4.0 m</text>`;
    }
    s += `<rect x="40" y="200" width="300" height="220" fill="#fff" stroke="#111" stroke-width="2"/><text x="190" y="305" text-anchor="middle" font-size="16" font-weight="600" font-family="Inter,sans-serif">Sala · comedor</text><text x="190" y="328" text-anchor="middle" font-size="12" fill="#666" font-family="Inter,sans-serif">7.5 × 5.5 m</text>
      <rect x="350" y="200" width="150" height="110" fill="#fff" stroke="#111" stroke-width="2"/><text x="425" y="260" text-anchor="middle" font-size="15" font-weight="600" font-family="Inter,sans-serif">Cocina</text>
      <rect x="350" y="320" width="150" height="100" fill="#fafafa" stroke="#111" stroke-width="2"/><text x="425" y="366" text-anchor="middle" font-size="15" font-weight="600" font-family="Inter,sans-serif">Baños (${p.banos})</text>
      <rect x="510" y="200" width="150" height="220" fill="#eef6fb" stroke="#111" stroke-width="2" stroke-dasharray="7 5"/><text x="585" y="305" text-anchor="middle" font-size="15" font-weight="600" font-family="Inter,sans-serif">Terraza</text><text x="585" y="326" text-anchor="middle" font-size="12" fill="#666" font-family="Inter,sans-serif">${Math.round((p.m2 || 100) * .18)} m²</text>
      <path d="M60 18h40M60 12v12M100 12v12" stroke="#FF3131" stroke-width="2"/><text x="112" y="23" font-size="12" fill="#D91A1A" font-weight="600" font-family="Inter,sans-serif">Plano ilustrativo · ${p.m2} m² construidos</text></svg>`;
    return s;
  }

  /* ---------- Piezas reutilizables ---------- */
  function scoreTile(p) { const s = p.score || 90; return `<button class="fi-scoretile" data-fi="score" aria-label="MOVE IN SCORE ${s}, ${scoreWord(s)}. Ver cómo se calcula"><b class="fi-score-n">${s}</b><i></i><span>MOVE IN SCORE</span><em>${scoreWord(s)}</em></button>`; }
  function scoreStrip(p) { const s = p.score || 90; return `<button class="fi-scorestrip" data-fi="score" aria-label="Ver los 10 factores del MOVE IN SCORE"><span class="fi-ss-n"><small>MOVE IN SCORE</small><b class="fi-score-n">${s}</b></span><span class="fi-ss-t"><b>${scoreWord(s)}</b><small>Basado en 10 factores propuestos</small></span><span class="fi-ss-bar"><i style="width:${s}%"></i></span></button>`; }
  const factCells = p => [
    ['bed', p.recamaras, 'Habitaciones'],
    ['bath', p.banos, 'Baños'],
    ['area', p.m2 + ' m²', 'Construcción'],
    ['land', p.terrenoM2 ? p.terrenoM2 + ' m²' : 'No especificado', 'Terreno'],
    ['car', p.parqueos || 'No especificado', 'Parqueos'],
    ['cal', p.entrega ? 'Entrega ' + p.entrega : (p.anoConstruccion || 'No especificado'), p.entrega ? 'Preventa' : 'Año de construcción']
  ];
  const factsHtml = p => `<div class="fi-facts">${factCells(p).map(f => `<div>${ic(f[0], 22)}<span><b>${f[1]}</b><small>${f[2]}</small></span></div>`).join('')}</div>`;
  function amenRow(p, n = 6) {
    const l = amenList(p), vis = l.slice(0, n);
    return `<div class="fi-amrow">${vis.map(a => `<span class="fi-am">${ic(a.i, 22)}<em>${esc(a.n)}</em></span>`).join('')}<button class="fi-amnext" data-fi="amenidades" aria-label="Ver las ${l.length} amenidades">${ic('r', 18)}</button></div>`;
  }

  /* Componente #15: Bloque de confianza — separa Ficha verificada, Asesor responsable y Fecha de actualización (cero reseñas falsas) */
  function trustBlock(p) {
    const ver = p.verificada
      ? `<div class="fi-trust-item is-ok"><span class="fi-trust-ic">${checkBadge(26)}</span><div><strong>Ficha verificada por MOVE IN</strong><small>Mandato vigente, titularidad y datos clave revisados por el equipo.</small><a class="fi-link fi-trust-link" href="${url('MX-SCR-127', p)}">Ver evidencia y criterios →</a></div></div>`
      : `<div class="fi-trust-item is-wait"><span class="fi-trust-ic fi-trust-ic-n">${ic('clock', 20)}</span><div><strong>Verificación en proceso</strong><small>Datos publicados por el anunciante; revisión documental pendiente.</small><a class="fi-link fi-trust-link" href="${url('MX-SCR-127', p)}">Cómo verificamos cada ficha →</a></div></div>`;
    return `<section class="fi-trust" aria-label="Confianza y verificación de la ficha">
      ${ver}
      <div class="fi-trust-item"><span class="fi-trust-ic fi-trust-ic-n">${ic('headset', 20)}</span><div><strong>Asesor responsable</strong><small>Property Concierge asignado · ${esc(p.zona)}</small></div></div>
      <div class="fi-trust-item"><span class="fi-trust-ic fi-trust-ic-n">${ic('cal', 20)}</span><div><strong>Fecha de actualización</strong><small>Revisada el ${updatedLabel(p)} · ${p.estado === 'disponible' ? 'Disponibilidad activa' : esc(p.estado || 'Disponible')}</small></div></div>
    </section>`;
  }

  function conciergeCard(p, compact) {
    return `<section class="fi-card fi-concierge ${compact ? 'compact' : ''}" aria-label="Property Concierge"><header><h3>Tu Property Concierge</h3><span class="fi-online"><i></i> Disponible</span></header>
      <div class="fi-cwho"><span class="fi-avatar" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#ffe3e3"/><circle cx="32" cy="25" r="11" fill="#fff"/><path d="M10 58c2-14 12-20 22-20s20 6 22 20z" fill="#fff"/><path d="M20 25c0-9 5-14 12-14s12 5 12 14c-3-6-7-8-12-8s-9 2-12 8z" fill="#2a1a1a"/></svg><b>${ic('check', 10)}</b></span>
        <div><strong>Equipo Property Concierge</strong><small>Asesor asignado · ${esc(p.zona)}</small></div></div>
      <div class="fi-cmsg"><p>Acompañamiento personalizado para resolver dudas, revisar documentos y coordinar tu visita sin compromiso.</p>
        <button class="fi-btn fi-black fi-w" data-fi="contacto">${ic('chat', 18)} Consultar sobre esta propiedad</button>
        <div class="fi-two"><button class="fi-btn fi-line" data-fi="whatsapp">${ic('wa', 16)} WhatsApp</button><button class="fi-btn fi-line" data-fi="llamar">${ic('phone', 16)} Llamar</button></div>
      </div></section>`;
  }
  function locCard(p) {
    return `<section class="fi-card fi-loc" aria-label="Ubicación"><h3>Ubicación aproximada</h3><div class="fi-locgrid"><ul>${cercanos(p).slice(0, 4).map(c => `<li>${ic(c[0], 18)}<span>${c[1]}</span><b>${c[2]} min</b></li>`).join('')}</ul><div class="fi-minimap">${mapSvg(p)}</div></div><a class="fi-link" href="#fi-s-vecindario" data-fi="vecindario">Ver lugares cercanos</a></section>`;
  }

  /* ---------- Estados no normales y QA-05 (propiedad no encontrada) ---------- */
  function notFoundBlock(badId, dark) {
    const idNote = badId ? `La referencia «${esc(badId)}» no existe en el catálogo actual. ` : '';
    return `<main class="fi-state ${dark ? 'fi-state-dark' : ''}" role="status"><div class="fi-stateic ${dark ? 'dark' : ''}">${ic('map', 34)}</div><h1>Esta propiedad ya no está disponible o el enlace cambió</h1><p>${idNote}Pudo venderse, rentarse o haberse actualizado su enlace. Puedes volver atrás o explorar propiedades disponibles.</p><div class="fi-stateact"><a class="fi-btn fi-cta-red" href="MX-SCR-103.html">Explorar propiedades</a><button class="fi-btn ${dark ? 'fi-line fi-onlight' : 'fi-line'}" data-fi="volver-atras">${ic('back', 16)} Volver atrás</button></div></main>`;
  }
  function stateBlock(st, o = {}) {
    const T = {
      carga: [null, 'Cargando', ''], vacio: [o.vacioIc || 'map', o.vacioT || 'Esta propiedad ya no está disponible', o.vacioD || 'Pudo venderse, rentarse o salir de publicación. Mira propiedades parecidas en la misma zona.'],
      error: ['alert', 'No pudimos cargar la información', 'Revisa tu conexión e inténtalo de nuevo. Si el problema continúa, escríbenos y lo resolvemos.'],
      sinpermiso: ['lock', o.permT || 'Esta ficha aún no es pública', o.permD || 'Es un borrador en revisión y solo lo ven el propietario y el equipo MOVE IN. Inicia sesión si tienes acceso.']
    }[st];
    const acts = st === 'error' ? `<button class="fi-btn fi-black" data-fi="reintentar">Reintentar</button><a class="fi-btn fi-line" href="MX-SCR-121.html">Contactar a MOVE IN</a>` : st === 'sinpermiso' ? `<a class="fi-btn fi-black" href="MX-SCR-201.html">Iniciar sesión</a><a class="fi-btn fi-line" href="MX-SCR-103.html">Explorar propiedades</a>` : `<a class="fi-btn fi-cta-red" href="MX-SCR-103.html">${o.vacioCta || 'Explorar propiedades'}</a><a class="fi-btn fi-line" href="MX-SCR-106.html">Ampliar la zona de búsqueda</a>`;
    return `<main class="fi-state" role="status"><div class="fi-stateic">${ic(T[0], 34)}</div><h1>${T[1]}</h1><p>${T[2]}</p><div class="fi-stateact">${acts}</div></main>`;
  }
  const skelDesk = () => `<main class="fi-wrap fi-skel" aria-busy="true" aria-label="Cargando la ficha"><div class="fi-grid"><div><div class="sk" style="height:430px;border-radius:20px"></div><div class="sk" style="height:34px;width:44%;margin:22px 0 10px"></div><div class="sk" style="height:16px;width:30%"></div><div class="sk" style="height:46px;margin:24px 0"></div><div class="fi-two2"><div class="sk" style="height:200px"></div><div class="sk" style="height:200px"></div></div></div><aside><div class="sk" style="height:230px;border-radius:20px"></div><div class="sk" style="height:300px;border-radius:20px;margin-top:18px"></div></aside></div></main>`;
  const skelMob = () => `<main class="fi-skel" aria-busy="true"><div class="sk" style="height:320px;border-radius:0"></div><div style="padding:18px"><div class="sk" style="height:30px;width:62%"></div><div class="sk" style="height:16px;width:42%;margin:12px 0 22px"></div><div class="sk" style="height:96px"></div><div class="sk" style="height:140px;margin-top:16px"></div></div></main>`;
  const offBanner = () => `<div class="fi-offline" role="status">${ic('wifioff', 18)}<span><b>Sin conexión.</b> Mostrando la última versión guardada. Agendar y contactar se reactivan al volver la red.</span><button data-fi="reintentar">Reintentar</button></div>`;
  const notes = id => (typeof scopeNotes === 'function' ? scopeNotes(inv(id)) : '');
  const nav = () => (typeof publicNav === 'function' ? publicNav() : '');
  const foot = () => (typeof footer === 'function' ? footer() : '');
  const mount = html => { document.getElementById('app').innerHTML = html; document.body.classList.add('fi-body'); };

  /* ---------- Modales ---------- */
  let lastTrigger = null;
  function modal(html, cls = '', onClose) {
    lastTrigger = document.activeElement;
    closeModal(true);
    const m = document.createElement('div'); m.className = 'fi-modal ' + cls; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = `<div class="fi-backdrop" data-fi="cerrar-modal"></div><div class="fi-mpanel">${html}</div>`; document.body.append(m);
    m._onClose = onClose; const f = m.querySelector('button,a,input'); if (f) f.focus();
  }
  function closeModal(keepFocus) {
    const m = document.querySelector('.fi-modal:not(.fi-standalone)');
    if (m) {
      if (typeof m._onClose === 'function') m._onClose();
      m.remove();
      if (!keepFocus && lastTrigger && lastTrigger.isConnected) { try { lastTrigger.focus(); } catch (e) { } }
    }
  }
  function shareModal(p, customUrl) {
    if (!p) return;
    const shareLink = customUrl || location.href;
    modal(`<header class="fi-mh"><h2>Compartir propiedad</h2><button class="fi-x" data-fi="cerrar-modal" aria-label="Cerrar">${ic('x', 20)}</button></header>
      <div class="fi-sharecard"><img src="${photo(p, 0)}" alt="${esc(p.titulo)}"><div><b>${esc(p.titulo)}</b><small>${esc(p.zona)} · ${fiMoney(p)}${p.tipo === 'renta' ? '/mes' : ''}</small></div></div>
      <div class="fi-sharegrid"><button data-fi="copiar" data-url="${esc(shareLink)}" id="fi-copy-btn">${ic('copy', 22)}<span>Copiar enlace</span></button><button data-fi="wa-share" data-url="${esc(shareLink)}">${ic('wa', 22)}<span>WhatsApp</span></button><button data-fi="mail-share" data-url="${esc(shareLink)}">${ic('chat', 22)}<span>Correo</span></button><button data-fi="print">${ic('print', 22)}<span>Imprimir</span></button></div>
      <label class="fi-linkbox"><span class="fi-linkbox-lab">Enlace directo</span><div class="fi-linkbox-row"><input id="fi-share-input" readonly value="${esc(shareLink)}"><button type="button" class="fi-btn fi-black fi-sm" data-fi="copiar" data-url="${esc(shareLink)}">Copiar</button></div></label>
      <p class="fi-copystatus" id="fi-copystatus" role="status" aria-live="polite"></p>`, 'fi-sm');
  }

  /* ---------- Acciones globales (delegación) ---------- */
  function go(u) { location.href = u; }
  const P = () => fiProp();
  async function copyText(txt) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try { await navigator.clipboard.writeText(txt); return true; } catch (e) { }
    }
    const inp = document.getElementById('fi-share-input');
    if (inp) {
      inp.focus(); inp.select();
      try { if (document.execCommand('copy')) return true; } catch (e) { }
    }
    return false;
  }

  const ACT = {
    'volver-atras': () => { if (history.length > 1) history.back(); else go('MX-SCR-103.html'); },
    visita: () => { const p = P(); go(p ? url('MX-SCR-113', p) : 'MX-SCR-103.html'); },
    contacto: () => { const p = P(); go(p ? url('MX-SCR-112', p) : 'MX-SCR-121.html'); },
    mensaje: () => { const p = P(); go(p ? url('MX-SCR-112', p) : 'MX-SCR-121.html'); },
    whatsapp: () => say(`Abriendo WhatsApp con tu Property Concierge · ${PHONE}`),
    llamar: () => say(`Llamando a ${PHONE} · demostración`),
    score: () => { const p = P(); if (p) go(url('MX-SCR-127', p)); },
    galeria: (e, el) => { const p = P(); if (p) go(url('MX-SCR-109', p, 'i=' + (el.dataset.i || 0))); },
    planos: () => { const p = P(); if (p) go(url('MX-SCR-109', p, 'vista=planos')); },
    tour: () => { const p = P(); if (p) go(url('MX-SCR-110', p)); },
    amenidades: () => { const p = P(); if (p) go(url('MX-SCR-111', p)); },
    resultados: () => { const p = P(); go('MX-SCR-103.html' + (p && p.pais === 'DO' ? '?pais=DO' : '')); },
    vecindario: () => { const t = document.getElementById('fi-s-vecindario'); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    reintentar: () => { const u = Q(); u.delete('estado'); location.search = u.toString(); },
    'cerrar-modal': () => closeModal(),
    print: () => { closeModal(); window.print(); },
    copiar: async (e, el) => {
      const txt = (el && el.dataset.url) || location.href;
      const ok = await copyText(txt);
      const st = document.getElementById('fi-copystatus');
      const btn = document.getElementById('fi-copy-btn');
      if (ok) {
        if (st) st.innerHTML = `${ic('check', 15)} Enlace copiado al portapapeles`;
        if (btn) { btn.classList.add('is-copied'); const sp = btn.querySelector('span'); if (sp) sp.textContent = '¡Copiado!'; }
        say('Enlace copiado');
      } else {
        if (st) st.textContent = 'Selecciona y copia el enlace del recuadro superior.';
        say('Copia el enlace desde el campo visible');
      }
    },
    'wa-share': (e, el) => window.open('https://wa.me/?text=' + encodeURIComponent((el && el.dataset.url) || location.href), '_blank', 'noopener,noreferrer'),
    'mail-share': (e, el) => { location.href = 'mailto:?body=' + encodeURIComponent((el && el.dataset.url) || location.href); },
    compartir: () => shareModal(P()),
    doc: (e, el) => say(`Descargando «${el.dataset.n}» (demostración)`),
    similar: (e, el) => go(url('MX-SCR-107', { id: el.dataset.id })),
    'ver-mas': (e, el) => { const b = el.closest('[data-more]'); const on = b.classList.toggle('open'); el.innerHTML = on ? `Ver menos ${ic('u', 14)}` : `Ver más ${ic('d', 14)}`; },
    guardar: (e, el) => {
      const p = P(); if (!p) return;
      const on = !isFav(p.id);
      if (!setFav(p.id, on)) return;
      $$('[data-fi="guardar"]').forEach(b => {
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
        const t = b.querySelector('.fi-flab'); if (t) t.textContent = on ? 'Guardada' : 'Guardar';
        const svg = b.querySelector('svg');
        if (svg) svg.setAttribute('fill', on ? 'currentColor' : 'none');
      });
      say(on ? (window.CU && window.CU.session && window.CU.session() ? 'Guardada en tu cuenta' : 'Guardada en este dispositivo · sin cuenta') : 'Quitada de tus favoritos');
    },
    comparar: () => {
      const p = P(); if (!p) return;
      const a = cmp().filter((x, i, s) => s.indexOf(x) === i);
      if (!a.includes(p.id)) {
        if (a.length >= 4) {
          say('Ya comparas 4 propiedades; quita una para agregar esta');
          return setTimeout(() => go('MX-SCR-115.html'), 600);
        }
        a.push(p.id);
      }
      setCmp(a);
      say(a.length < 2 ? 'Agregada · elige otra propiedad para comparar' : 'Agregada a comparar');
      setTimeout(() => go('MX-SCR-115.html'), 350);
    },
    tab: (e, el) => {
      const t = document.getElementById('fi-s-' + el.dataset.t); if (!t) return;
      $$('.fi-tab').forEach(b => { const on = b === el; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    'heroprev': () => window.FICHA && window.FICHA.hero(-1),
    'heronext': () => window.FICHA && window.FICHA.hero(1),
    'hero': (e, el) => window.FICHA && window.FICHA.hero(0, +el.dataset.i)
  };
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-fi]'); if (!el) return; const a = el.dataset.fi;
    if (document.body.classList.contains('fi-offline-on') && ['visita', 'contacto', 'whatsapp', 'llamar', 'mensaje'].includes(a)) { say('Sin conexión: esta acción se reactiva al volver la red'); return; }
    const f = (window.FI_ACT && window.FI_ACT[a]) || ACT[a]; if (f) { e.preventDefault(); f(e, el); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  window.FI = { ic, icFill, checkBadge, esc, say, Q, all, inv, fiProp, recordRecent, fiEstado, fiMoney, priceLabel, priceSuffix, photo, photoPath, photoMeta, nPhotos, place, scoreWord, updatedLabel, favs, isFav, setFav, cmp, setCmp, url, hash, factores, amenInfo, amenList, amenGroups, cercanos, similares, documentos, mapSvg, mapIlustrado, planSvg, scoreTile, scoreStrip, factsHtml, factCells, amenRow, trustBlock, conciergeCard, locCard, notFoundBlock, stateBlock, skelDesk, skelMob, offBanner, notes, nav, foot, mount, modal, closeModal, shareModal, go, spec, cur, PHONE };
  window.FI_ACT = window.FI_ACT || {};
})();

/* ===== Parte 2 · ficha 107 / 108 ===== */
(function () {
  'use strict';
  const F = window.FI, { ic, esc, fiMoney, photo, photoMeta, nPhotos } = F;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TABS = [['descripcion', 'Descripción'], ['caracteristicas', 'Características'], ['ubicacion', 'Ubicación'], ['amenidades', 'Amenidades'], ['planos', 'Planos'], ['tour', 'Tour virtual'], ['documentos', 'Documentos'], ['vecindario', 'Vecindario']];
  let heroI = 0;

  /* Tarjeta foto-primero sin caja (similares, favoritos) — sin botón dentro de enlace */
  F.card = function (p, o = {}) {
    const on = F.isFav(p.id), badge = p.select ? 'MOVE IN SELECT' : p.precioAnterior ? 'Bajó de precio' : (p.tipo === 'renta' ? 'Renta' : 'Venta');
    return `<article class="fi-pcard" data-id="${p.id}">
      <div class="fi-pimg">
        <a class="fi-pimg-link" href="MX-SCR-107.html?id=${encodeURIComponent(p.id)}" aria-label="Ver ${esc(p.titulo)}"><img src="${photo(p, 0)}" alt="${esc(photoMeta(p, 0).alt)}" loading="lazy"></a>
        ${badge ? `<span class="fi-pbadge ${p.select ? 'is-select' : ''}">${badge}</span>` : ''}
        <button type="button" class="fi-pheart fi-fav ${on ? 'on' : ''}" data-fi="${o.heart || 'card-heart'}" data-id="${p.id}" aria-label="${on ? 'Quitar de favoritos' : 'Guardar en favoritos'}" aria-pressed="${on}">${on ? F.icFill('heart', 18) : ic('heart', 18)}</button>
        ${o.extra || ''}
      </div>
      <a class="fi-pbody" href="MX-SCR-107.html?id=${encodeURIComponent(p.id)}">
        <span class="fi-ptitle">${esc(p.titulo)}</span>
        <span class="fi-psub">${esc(p.zona)} · ${p.recamaras} hab · ${p.banos} baños · ${p.m2} m²</span>
        <div class="fi-pfoot"><b class="fi-pprice">${fiMoney(p)}${F.priceSuffix(p)}</b><span class="fi-pscore"><i>${p.score}</i> SCORE</span></div>
      </a>
    </article>`;
  };
  F.ACT_card = (e, el) => {
    const id = el.dataset.id, on = !F.isFav(id);
    if (!F.setFav(id, on)) return;
    el.classList.toggle('on', on);
    el.setAttribute('aria-pressed', String(on));
    el.setAttribute('aria-label', on ? 'Quitar de favoritos' : 'Guardar en favoritos');
    el.innerHTML = on ? F.icFill('heart', 18) : ic('heart', 18);
    F.say(on ? 'Guardada en este dispositivo' : 'Quitada de tus favoritos');
  };
  window.FI_ACT['card-heart'] = F.ACT_card;

  function gallery(p) {
    const n = nPhotos(p), thumbs = n <= 6 ? n : 5;
    const th = Array.from({ length: thumbs }, (_, i) => `<button type="button" class="fi-th ${i === 0 ? 'on' : ''}" data-fi="hero" data-i="${i}" aria-label="Ver foto ${i + 1}: ${esc(photoMeta(p, i).label)}" aria-pressed="${i === 0}"><img src="${photo(p, i)}" alt="" loading="lazy"></button>`).join('') +
      (n > 6 ? `<button type="button" class="fi-th fi-thmore" data-fi="galeria" data-i="5" aria-label="Ver las ${n} fotos"><img src="${photo(p, 5)}" alt=""><span>+${n - 5}</span></button>` : '');
    return `<div class="fi-gal" role="region" aria-label="Galería de fotografías">
      <img id="fi-heroimg" data-fi="galeria" data-i="0" src="${photo(p, 0)}" alt="${esc(photoMeta(p, 0).alt)}">
      ${p.select ? `<span class="fi-select">MOVE IN SELECT ${ic('shield', 13)}</span>` : ''}
      <div class="fi-galtr">
        <button type="button" class="fi-pill" data-fi="galeria" data-i="0">${ic('camera', 14)} <span id="fi-count">1 / ${n}</span></button>
        <button type="button" class="fi-pill" data-fi="planos">${ic('plan', 14)} Plano</button>
        ${p.recorrido360 ? `<button type="button" class="fi-pill" data-fi="tour"><b>360°</b> Tour</button>` : ''}
        <button type="button" class="fi-pill fi-pill-all" data-fi="galeria" data-i="0">${ic('grid', 14)} Ver todas</button>
      </div>
      <button type="button" class="fi-arr l" data-fi="heroprev" aria-label="Foto anterior">${ic('l', 20)}</button>
      <button type="button" class="fi-arr r" data-fi="heronext" aria-label="Foto siguiente">${ic('r', 20)}</button>
      <div class="fi-thumbs">${th}</div>
    </div>`;
  }

  function actionsRow(p) {
    const on = F.isFav(p.id);
    return `<div class="fi-acts">
      <button type="button" data-fi="guardar" class="fi-fav ${on ? 'on' : ''}" aria-pressed="${on}" aria-label="${on ? 'Quitar de guardadas' : 'Guardar propiedad'}">${on ? F.icFill('heart', 20) : ic('heart', 20)}<span class="fi-flab">${on ? 'Guardada' : 'Guardar'}</span></button>
      <button type="button" data-fi="compartir">${ic('share', 20)}<span>Compartir</span></button>
      <button type="button" data-fi="comparar">${ic('compare', 20)}<span>Comparar</span></button>
      <button type="button" data-fi="print">${ic('print', 20)}<span>Imprimir</span></button>
    </div>`;
  }

  function descr(p) {
    const am = (p.amenidades || []).slice(0, 4).join(', ').toLowerCase();
    const extra = `${p.tipo === 'renta' ? 'Disponible para renta de largo plazo' : 'Lista para visitarse con acompañamiento'}${am ? '. Entre sus comodidades: ' + am : ''}. Tu Property Concierge coordina visitas, documentos y dudas en cada paso. Datos de ejemplo para el prototipo.`;
    return `<div class="fi-desc" data-more><p>${esc(p.descripcion)}</p><p class="fi-xtra">${esc(extra)}</p><button type="button" class="fi-more" data-fi="ver-mas">Ver más ${ic('d', 14)}</button></div>`;
  }
  const sec = (id, title, body, cls = '') => `<section class="fi-sec ${cls}" id="fi-s-${id}" aria-labelledby="fi-h-${id}"><h2 id="fi-h-${id}">${title}</h2>${body}</section>`;
  function tourCard(p) {
    return p.recorrido360 ? `<div class="fi-tourcard"><img src="${photo(p, Math.min(2, nPhotos(p) - 1))}" alt="Vista previa del recorrido virtual de ${esc(p.titulo)}"><button type="button" data-fi="tour" class="fi-playbig" aria-label="Iniciar recorrido 360">${ic('play', 26)}</button><div class="fi-tourtx"><b>Recorrido virtual 360°</b><small>Explora estancias, video y plano interactivo</small></div></div>`
      : `<div class="fi-tourcard none"><div class="fi-tourtx"><b>Esta propiedad aún no tiene recorrido 360°</b><small>Pídele a tu Property Concierge una videollamada guiada o consulta el plano interactivo.</small></div><button type="button" class="fi-btn fi-line" data-fi="tour">${ic('plan', 17)} Abrir visor y plano</button></div>`;
  }
  function docs(p) { return `<ul class="fi-docs">${F.documentos(p).map(d => `<li>${ic('doc', 22)}<span><b>${d[0]}</b><small>${d[1]}</small></span><button type="button" class="fi-btn fi-line fi-sm" data-fi="doc" data-n="${d[0]}">${ic('dl', 16)} Descargar</button></li>`).join('')}</ul>`; }
  function vecindario(p) { return `<div class="fi-vec"><ul class="fi-near">${F.cercanos(p).map(c => `<li>${ic(c[0], 20)}<span>${c[1]}</span><b>${c[2]} min</b></li>`).join('')}</ul><div class="fi-bigmap">${F.mapSvg(p, { pins: 1 })}<span class="fi-approx">${ic('info', 14)} Ubicación aproximada · la dirección exacta se comparte al agendar visita</span></div></div>`; }
  function similaresHtml(p) { const l = F.similares(p, 4); return l.length ? `<section class="fi-sec fi-simil"><h2>Propiedades similares</h2><div class="fi-simgrid">${l.map(x => F.card(x)).join('')}</div></section>` : ''; }
  const amenSection = p => `${F.amenRow(p, 6)}<button type="button" class="fi-btn fi-line fi-allam" data-fi="amenidades">Ver las ${(p.amenidades || []).length} amenidades</button>`;
  const planSection = p => `<div class="fi-planwrap"><div class="fi-planprev" data-fi="planos" role="button" tabindex="0" aria-label="Abrir el plano">${F.planSvg(p)}</div><div class="fi-planinfo"><b>Plano de distribución</b><p>${p.recamaras} habitación(es), ${p.banos} baño(s) y ${p.m2} m² construidos.</p><button type="button" class="fi-btn fi-line" data-fi="planos">${ic('plan', 17)} Ver plano completo</button></div></div>`;

  /* ---------- 107 · escritorio ---------- */
  function desktop(p, st) {
    const priceExtra = [
      F.priceLabel(p),
      p.precioAnterior ? `<del>${fiMoney(p, p.precioAnterior)}</del>` : '',
      p.mantenimiento ? `Mant. ${fiMoney(p, p.mantenimiento)}/mes` : ''
    ].filter(Boolean).join(' · ');

    const aside = `<aside class="fi-aside">
      <section class="fi-card fi-price fi-price-card" aria-label="Precio y acciones">
        <div class="fi-pricetop">
          <div>
            <b class="fi-bigprice fi-price">${fiMoney(p)}${F.priceSuffix(p)}</b>
            <small>${priceExtra}</small>
          </div>
          ${F.scoreTile(p)}
        </div>
        <div class="fi-cta-stack">
          <button type="button" class="fi-btn fi-cta-red fi-pill-btn fi-w" data-fi="visita">${ic('cal', 18)} Agendar visita</button>
          <button type="button" class="fi-btn fi-line fi-pill-btn fi-w" data-fi="contacto">${ic('headset', 18)} Contactar concierge</button>
        </div>
        ${actionsRow(p)}
      </section>
      ${F.conciergeCard(p)}
      ${F.locCard(p)}
    </aside>`;

    const main = `<div class="fi-main">${gallery(p)}
      <div class="fi-title">
        <div>
          <h1>${esc(p.titulo)} ${p.verificada ? F.checkBadge(22) : ''}</h1>
          <p>${ic('pin', 16)} ${esc(F.place(p))}</p>
        </div>
      </div>
      ${F.trustBlock(p)}
      <nav class="fi-tabs" role="tablist" aria-label="Secciones de la ficha">${TABS.map((t, i) => `<button type="button" class="fi-tab ${i ? '' : 'on'}" role="tab" aria-selected="${!i}" data-fi="tab" data-t="${t[0]}">${t[1]}</button>`).join('')}</nav>
      <div class="fi-two2" id="fi-s-descripcion">
        <section class="fi-sec"><h2>Descripción</h2>${descr(p)}</section>
        <section class="fi-card fi-chars" id="fi-s-caracteristicas"><h2>Características principales</h2>${F.factsHtml(p)}${F.scoreStrip(p)}</section>
      </div>
      ${sec('amenidades', 'Amenidades destacadas', amenSection(p))}
      ${sec('ubicacion', 'Ubicación', `<p class="fi-lead">${esc(F.place(p))} · <a class="fi-link" href="MX-SCR-117.html?zona=${encodeURIComponent(p.zona)}">Explorar la zona</a></p><div class="fi-bigmap">${F.mapSvg(p)}<span class="fi-approx">${ic('info', 14)} Ubicación ${esc(p.calidadUbicacion || 'aproximada')} · la dirección exacta se comparte al agendar visita</span></div>`)}
      ${sec('planos', 'Planos', planSection(p))}${sec('tour', 'Tour virtual', tourCard(p))}${sec('documentos', 'Documentos públicos', docs(p))}${sec('vecindario', 'Vecindario', vecindario(p))}${similaresHtml(p)}</div>`;
    return `${F.nav()}${st === 'offline' ? F.offBanner() : ''}<div class="fi-wrap fi-notes">${F.notes('MX-SCR-107')}</div><main class="fi-wrap"><a class="fi-back" href="MX-SCR-103.html" data-fi="resultados">${ic('back', 16)} Volver a resultados</a><div class="fi-grid">${main}${aside}</div></main>${F.foot()}`;
  }

  /* ---------- 108 · móvil (y 107 < 900 px) ---------- */
  function mobile(p, st) {
    const n = nPhotos(p), on = F.isFav(p.id);
    const track = Array.from({ length: n }, (_, i) => `<img src="${photo(p, i)}" alt="${esc(photoMeta(p, i).alt)}" ${i ? 'loading="lazy"' : ''} data-fi="galeria" data-i="${i}">`).join('');
    const body = `<div class="fi-mhero" role="region" aria-label="Galería de fotografías">
      <div class="fi-mtrack" id="fi-mtrack">${track}</div>
      <div class="fi-mbar">
        <button type="button" class="fi-roundb" data-fi="resultados" aria-label="Volver a resultados">${ic('back', 20)}</button>
        <span>
          <button type="button" class="fi-roundb" data-fi="compartir" aria-label="Compartir">${ic('share', 20)}</button>
          <button type="button" class="fi-roundb fi-fav ${on ? 'on' : ''}" data-fi="guardar" aria-pressed="${on}" aria-label="${on ? 'Quitar de favoritos' : 'Guardar propiedad'}">${on ? F.icFill('heart', 20) : ic('heart', 20)}</button>
        </span>
      </div>
      ${n > 1 ? `<button type="button" class="fi-marr l" data-fi="mprev" aria-label="Foto anterior">${ic('l', 18)}</button><button type="button" class="fi-marr r" data-fi="mnext" aria-label="Foto siguiente">${ic('r', 18)}</button>` : ''}
      ${p.select ? `<span class="fi-select">MOVE IN SELECT ${ic('shield', 12)}</span>` : ''}
      <div class="fi-mchips">
        <button type="button" class="fi-pill" id="fi-count" data-fi="galeria" data-i="0">${ic('camera', 14)} 1 / ${n}</button>
        <button type="button" class="fi-pill" data-fi="planos">${ic('plan', 14)} Plano</button>
        ${p.recorrido360 ? `<button type="button" class="fi-pill" data-fi="tour"><b>360°</b></button>` : ''}
      </div>
    </div>
    <div class="fi-mhead">
      <div class="fi-mprice">
        <div><b class="fi-price">${fiMoney(p)}${F.priceSuffix(p)}</b><small>${F.priceLabel(p)}${p.mantenimiento ? ` · Mant. ${fiMoney(p, p.mantenimiento)}/mes` : ''}</small></div>
        ${F.scoreTile(p)}
      </div>
      <h1>${esc(p.titulo)} ${p.verificada ? F.checkBadge(20) : ''}</h1>
      <p>${ic('pin', 15)} ${esc(F.place(p))}</p>
      <div class="fi-mquick">
        <button type="button" class="fi-btn fi-line fi-sm" data-fi="comparar">${ic('compare', 15)} Comparar</button>
        <button type="button" class="fi-btn fi-line fi-sm" data-fi="galeria" data-i="0">${ic('grid', 15)} Todas las fotos (${n})</button>
      </div>
    </div>
    <nav class="fi-tabs fi-mtabs" role="tablist" aria-label="Secciones">${TABS.map((t, i) => `<button type="button" class="fi-tab ${i ? '' : 'on'}" role="tab" aria-selected="${!i}" data-fi="tab" data-t="${t[0]}">${t[1]}</button>`).join('')}</nav>
    <main class="fi-mbody">${F.notes('MX-SCR-108')}
      ${F.trustBlock(p)}
      <section class="fi-sec" id="fi-s-descripcion"><h2>Descripción</h2>${descr(p)}</section>
      <section class="fi-sec" id="fi-s-caracteristicas"><h2>Características principales</h2>${F.factsHtml(p)}${F.scoreStrip(p)}</section>
      ${sec('ubicacion', 'Ubicación', `<div class="fi-bigmap">${F.mapSvg(p)}<span class="fi-approx">${ic('info', 13)} Ubicación ${esc(p.calidadUbicacion || 'aproximada')}</span></div>`)}
      ${sec('amenidades', 'Amenidades destacadas', amenSection(p))}${sec('planos', 'Planos', planSection(p))}${sec('tour', 'Tour virtual', tourCard(p))}
      ${F.conciergeCard(p, true)}${sec('documentos', 'Documentos públicos', docs(p))}${sec('vecindario', 'Vecindario', vecindario(p))}${similaresHtml(p)}
    </main>
    <div class="fi-bottom" role="region" aria-label="Acciones rápidas de precio y visita">
      <div class="fi-bprice"><b class="fi-price">${fiMoney(p)}${F.priceSuffix(p)}</b><small>${F.priceLabel(p)}</small></div>
      <div class="fi-bacts">
        <button type="button" class="fi-btn fi-line fi-bcontact" data-fi="contacto" aria-label="Contactar concierge">${ic('chat', 16)}<span>Contactar</span></button>
        <button type="button" class="fi-btn fi-cta-red fi-bcta" data-fi="visita">${ic('cal', 16)}<span>Agendar visita</span></button>
      </div>
    </div>`;
    return `<div class="fi-phone">${st === 'offline' ? F.offBanner() : ''}${body}</div>`;
  }
  function topbar() { return `<header class="fi-mtop"><button type="button" class="fi-roundb" data-fi="resultados" aria-label="Volver">${ic('back', 20)}</button><b>Ficha de propiedad</b><span></span></header>`; }

  function render(forceMobile, ignoreSt) {
    const p = F.fiProp(), st = ignoreSt ? 'normal' : F.fiEstado(), isM = forceMobile || window.innerWidth < 900;
    document.body.classList.toggle('fi-offline-on', st === 'offline'); document.body.classList.toggle('fi-isM', isM);
    if (st === 'carga') return F.mount(isM ? `<div class="fi-phone">${topbar()}${F.skelMob()}</div>` : F.nav() + F.skelDesk());
    if (['vacio', 'error', 'sinpermiso'].includes(st)) return F.mount(isM ? `<div class="fi-phone">${topbar()}${F.stateBlock(st)}</div>` : F.nav() + F.stateBlock(st) + F.foot());
    if (!p) {
      const badId = F.Q().get('id');
      return F.mount(isM ? `<div class="fi-phone">${topbar()}${F.notFoundBlock(badId)}</div>` : F.nav() + F.notFoundBlock(badId) + F.foot());
    }
    F.recordRecent(p.id);
    F.mount(isM ? mobile(p, st) : desktop(p, st));
    heroI = 0;
    bindM();
  }

  function bindM() {
    const t = document.getElementById('fi-mtrack');
    const syncMCount = () => {
      if (!t || !t.clientWidth) return;
      const p = F.fiProp(); if (!p) return;
      const i = Math.max(0, Math.min(nPhotos(p) - 1, Math.round(t.scrollLeft / t.clientWidth)));
      heroI = i;
      const c = document.getElementById('fi-count');
      if (c) { c.innerHTML = `${ic('camera', 14)} ${i + 1} / ${nPhotos(p)}`; c.dataset.i = i; }
    };
    if (t) t.addEventListener('scroll', syncMCount, { passive: true });
    window.FI_ACT.mprev = () => {
      const el = document.getElementById('fi-mtrack'), p = F.fiProp(); if (!el || !p) return;
      const n = nPhotos(p), next = (heroI - 1 + n) % n;
      el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    };
    window.FI_ACT.mnext = () => {
      const el = document.getElementById('fi-mtrack'), p = F.fiProp(); if (!el || !p) return;
      const n = nPhotos(p), next = (heroI + 1) % n;
      el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    };
    const tabs = $$('.fi-tab'); if (!tabs.length) return;
    const secs = TABS.map(x => document.getElementById('fi-s-' + x[0])).filter(Boolean);
    const spy = () => {
      let cur = secs[0];
      secs.forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s; });
      tabs.forEach(b => {
        const on = !!(cur && b.dataset.t === cur.id.slice(5));
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', String(on));
      });
    };
    window.addEventListener('scroll', spy, { passive: true });
  }

  window.FICHA = {
    render,
    hero(d, i) {
      const p = F.fiProp(); if (!p) return;
      const n = nPhotos(p); heroI = i != null ? i : (heroI + d + n) % n;
      const im = document.getElementById('fi-heroimg');
      if (im) { im.src = photo(p, heroI); im.dataset.i = heroI; im.alt = photoMeta(p, heroI).alt; }
      const c = document.getElementById('fi-count'); if (c) c.textContent = `${heroI + 1} / ${n}`;
      $$('.fi-th').forEach((b, k) => { b.classList.toggle('on', k === heroI); b.setAttribute('aria-pressed', String(k === heroI)); });
    }
  };

  const catalogoDev = () => F.Q().get('catalogo-dev') === '1' && ['localhost', '127.0.0.1'].includes(location.hostname) && location.port === '8000';
  function fichaCatalogoDev() {
    const q = F.Q(), codigo = q.get('id') || '', origen = new URLSearchParams(q.get('origen') || ''); origen.set('catalogo-dev', '1'); const volver = 'MX-SCR-103.html?' + origen;
    const header = `<header class="fi-nav"><a href="${esc(volver)}"><img src="../assets/logo/MOVE-IN-redondeado-color.svg" alt="MOVE IN" width="80"></a></header>`;
    const estado = (titulo, detalle = '') => F.mount(`${header}<main class="fi-wrap"><a class="fi-back" href="${esc(volver)}">← Volver a resultados</a><h1>${esc(titulo)}</h1><p>${esc(detalle)}</p></main>`);
    if (!/^[A-Z0-9-]{3,20}$/.test(codigo)) { estado('Propiedad no encontrada'); return; }
    estado('Cargando propiedad…');
    fetch('http://127.0.0.1:3001/api/propiedades/' + encodeURIComponent(codigo)).then(r => { if (!r.ok) { const e = Error(); e.status = r.status; throw e; } return r.json(); }).then(({ propiedad: p }) => {
      const params = new URLSearchParams({ 'catalogo-dev': '1', id: codigo, origen: origen.toString() });
      const foto = p.fotos?.[0], precio = p.precio === null ? 'Precio a consultar' : `${money(p)}${p.periodo_precio === 'mensual' ? ' / mes' : ''}`;
      const galeria = foto ? `<div class="fi-gal"><img id="dev-foto" src="http://127.0.0.1:3001/api/medios/${encodeURIComponent(foto.id)}" alt="${esc(foto.alternativo || 'Fotografía de la propiedad')}">${p.fotos.length > 1 ? '<button class="fi-arr l" id="dev-prev" aria-label="Foto anterior">‹</button><button class="fi-arr r" id="dev-next" aria-label="Foto siguiente">›</button>' : ''}</div>` : '<div class="fi-card"><p>Esta propiedad no tiene fotografías disponibles.</p></div>';
      F.mount(`${header}<main class="fi-wrap"><a class="fi-back" href="${esc(volver)}">← Volver a resultados</a><div class="fi-grid"><div class="fi-main">${galeria}<div class="fi-title"><div><h1>${esc(p.titulo)}</h1><p>${esc(p.zona || 'Zona no disponible')} · ${esc(p.pais)}</p></div></div><section class="fi-sec"><h2>Descripción</h2><p>${esc(p.descripcion || 'No hay descripción disponible.')}</p></section><section class="fi-card fi-chars"><h2>Características principales</h2><p>${esc(p.recamaras)} habitaciones · ${esc(p.banos)} baños · ${esc(p.m2_construidos)} m²</p></section>${p.amenidades?.length ? `<section class="fi-sec"><h2>Amenidades</h2><p>${p.amenidades.map(esc).join(' · ')}</p></section>` : ''}<section class="fi-sec"><h2>Ubicación</h2><p>Ubicación aproximada: ${esc(p.zona || 'zona no disponible')} · ${esc(p.pais)}</p></section></div><aside class="fi-aside"><section class="fi-card fi-price"><b class="fi-bigprice">${precio}</b><div style="display:grid;gap:12px;margin-top:16px"><a class="btn btn-primary" href="MX-SCR-113.html?${esc(params)}">Agendar visita</a><a class="btn btn-outline" href="MX-SCR-112.html?${esc(params)}">Solicitar información</a></div></section></aside></div></main>`);
      if (p.fotos.length > 1) { let i = 0; const update = () => { const img = document.getElementById('dev-foto'), f = p.fotos[i]; img.src = 'http://127.0.0.1:3001/api/medios/' + encodeURIComponent(f.id); img.alt = f.alternativo || 'Fotografía de la propiedad'; }; document.getElementById('dev-prev').onclick = () => { i = (i + p.fotos.length - 1) % p.fotos.length; update(); }; document.getElementById('dev-next').onclick = () => { i = (i + 1) % p.fotos.length; update(); }; }
    }).catch(e => estado(e.status === 404 ? 'Propiedad no encontrada' : 'No fue posible cargar la propiedad', e.status === 404 ? '' : 'Comprueba el servidor local.'));
  }
  let w = window.innerWidth; window.addEventListener('resize', () => { if (document.body.dataset.screen !== 'MX-SCR-107' || catalogoDev()) return; if ((w < 900) !== (window.innerWidth < 900)) { w = window.innerWidth; render(false); } });
  window.MXP['MX-SCR-107'] = () => catalogoDev() ? fichaCatalogoDev() : render(false);
  window.FICHA.back = (ign) => render(false, ign);
  window.MXP['MX-SCR-108'] = () => render(true);
})();
/* ===== fin Parte 2 =====*/

/* ===== Parte 3 · 109 galería · 110 tour 360 · 111 amenidades ===== */
(function () {
  'use strict';
  const F = window.FI, { ic, esc, photo, photoMeta, nPhotos, fiMoney } = F;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const closeTo = () => { const p = F.fiProp(); clearInterval(window.__fiRot); clearInterval(window.__fiVid); F.go(p ? `MX-SCR-107.html?id=${encodeURIComponent(p.id)}` : 'MX-SCR-103.html'); };
  window.FI_ACT['cerrar-pagina'] = closeTo;

  /* ---- 109 · lightbox con filtros por espacio ---- */
  function lightbox() {
    const p = F.fiProp(), st = F.fiEstado(), q = F.Q();
    if (!p) {
      document.body.classList.add('fi-lbbody');
      return F.mount(`<div class="fi-lb"><header class="fi-lbh"><button type="button" class="fi-lbx" data-fi="volver-atras" aria-label="Volver">${ic('back', 20)}</button><div class="fi-lbt"><b>Galería</b><small>Propiedad no disponible</small></div><div></div></header>${F.notFoundBlock(q.get('id'), true)}</div>`);
    }
    const n = nPhotos(p);
    const items = Array.from({ length: n }, (_, k) => ({ idx: k, ...photoMeta(p, k) }));
    const cats = [
      ['todas', 'Todas', items.length],
      ['fachada', 'Fachada', items.filter(x => x.group === 'fachada').length],
      ['interior', 'Interior', items.filter(x => x.group === 'interior').length],
      ['exterior', 'Piscina / Vista', items.filter(x => x.group === 'exterior').length]
    ].filter(c => c[0] === 'todas' || c[2] > 0);

    let i = Math.min(n - 1, Math.max(0, parseInt(q.get('i'), 10) || 0));
    let cat = 'todas', vista = q.get('vista') === 'planos' ? 'planos' : 'fotos', zoom = 1;
    const on = F.isFav(p.id);
    const head = `<header class="fi-lbh">
      <button type="button" class="fi-lbx" data-fi="cerrar-pagina" aria-label="Cerrar galería">${ic('x', 20)}</button>
      <div class="fi-lbt"><b>${esc(p.titulo)}</b><small id="fi-lbc"></small></div>
      <div class="fi-lbtabs" role="tablist"><button type="button" role="tab" data-v="fotos">${ic('camera', 16)} Fotos (${n})</button><button type="button" role="tab" data-v="planos">${ic('plan', 16)} Planos</button></div>
      <div class="fi-lbr"><button type="button" class="fi-lbx" data-fi="compartir" aria-label="Compartir">${ic('share', 18)}</button><button type="button" class="fi-lbx fi-fav ${on ? 'on' : ''}" data-fi="guardar" aria-pressed="${on}" aria-label="${on ? 'Quitar de favoritos' : 'Guardar'}">${on ? F.icFill('heart', 18) : ic('heart', 18)}</button></div>
    </header>`;
    let inner;
    if (st === 'carga') inner = `<div class="fi-lbstage"><div class="sk fi-lbsk"></div></div><div class="fi-lbstrip">${Array(6).fill('<div class="sk"></div>').join('')}</div>`;
    else if (st === 'vacio') inner = lbState('camera', 'Esta propiedad aún no tiene fotos', 'El equipo MOVE IN está programando la sesión fotográfica. Mientras tanto, tu Property Concierge puede compartirte imágenes de referencia.', `<button type="button" class="fi-btn fi-line fi-onlight" data-fi="contacto">Pedir fotos al concierge</button>`);
    else if (st === 'error') inner = lbState('alert', 'No pudimos cargar las fotos', 'Revisa tu conexión e inténtalo de nuevo.', `<button type="button" class="fi-btn fi-line fi-onlight" data-fi="reintentar">Reintentar</button>`);
    else if (st === 'sinpermiso') inner = lbState('lock', 'Galería no disponible', 'Las fotos de esta ficha en borrador solo las ve el propietario y el equipo MOVE IN.', `<a class="fi-btn fi-line fi-onlight" href="MX-SCR-201.html">Iniciar sesión</a>`);
    else inner = `<div id="fi-lbbody"></div>`;

    F.mount(`<div class="fi-lb ${st === 'offline' ? 'off' : ''}" id="fi-lb">${head}${st === 'offline' ? `<div class="fi-offline dark">${ic('wifioff', 16)}<span>Sin conexión · solo ves las fotos ya descargadas</span><button type="button" data-fi="reintentar">Reintentar</button></div>` : ''}${inner}</div>`);
    document.body.classList.add('fi-lbbody');
    const filtered = () => (cat === 'todas' ? items : items.filter(x => x.group === cat));
    if (inner === '<div id="fi-lbbody"></div>') draw();

    function lbState(i2, t, d, a) { return `<div class="fi-lbstate"><div class="fi-stateic dark">${ic(i2, 32)}</div><h1>${t}</h1><p>${d}</p>${a}</div>`; }
    function draw() {
      $$('.fi-lbtabs button').forEach(b => { const o = b.dataset.v === vista; b.classList.toggle('on', o); b.setAttribute('aria-selected', String(o)); });
      const c = $('#fi-lbc'), box = $('#fi-lbbody'); if (!box) return;
      if (vista === 'fotos') {
        const list = filtered();
        let pos = list.findIndex(x => x.idx === i);
        if (pos < 0) { pos = 0; i = list[0].idx; }
        const curItem = list[pos];
        c.textContent = `${pos + 1} / ${list.length} · ${curItem.label}`;
        box.innerHTML = `<div class="fi-lbcats" role="group" aria-label="Filtrar fotos por espacio">${cats.map(g => `<button type="button" class="${cat === g[0] ? 'on' : ''}" data-cat="${g[0]}" aria-pressed="${cat === g[0]}">${g[1]} <small>${g[2]}</small></button>`).join('')}<button type="button" data-v="planos">Planos</button></div>
          <div class="fi-lbstage">
            <span class="fi-lbpill">${pos + 1} / ${list.length} · ${esc(curItem.label)}</span>
            <button type="button" class="fi-lbarr l" data-v2="-1" aria-label="Foto anterior">${ic('l', 24)}</button>
            <img id="fi-lbimg" src="${photo(p, curItem.idx)}" alt="${esc(curItem.alt)}">
            <button type="button" class="fi-lbarr r" data-v2="1" aria-label="Foto siguiente">${ic('r', 24)}</button>
          </div>
          <div class="fi-lbstrip" aria-label="Miniaturas de fotos">${list.map((it, posK) => `<button type="button" class="${it.idx === i ? 'on' : ''}" data-k="${it.idx}" aria-label="Foto ${posK + 1}: ${esc(it.label)}" aria-pressed="${it.idx === i}"><img src="${photo(p, it.idx)}" alt=""></button>`).join('')}</div>`;
      } else {
        c.textContent = 'Plano de distribución · ilustrativo';
        box.innerHTML = `<div class="fi-lbplan">
          <div class="fi-planbox" id="fi-planbox"><div class="fi-planzoom" style="transform:scale(${zoom})">${F.planSvg(p)}</div>
            <div class="fi-zoomctl"><button type="button" data-z="1" aria-label="Acercar">${ic('plus', 18)}</button><button type="button" data-z="-1" aria-label="Alejar">${ic('min', 18)}</button><button type="button" data-z="0" aria-label="Restablecer zoom">1:1</button></div>
          </div>
          <aside class="fi-planside"><h2>Distribución</h2><ul><li><span>${ic('bed', 18)} Habitaciones</span><b>${p.recamaras}</b></li><li><span>${ic('bath', 18)} Baños</span><b>${p.banos}</b></li><li><span>${ic('area', 18)} Construcción</span><b>${p.m2} m²</b></li><li><span>${ic('land', 18)} Terreno</span><b>${p.terrenoM2 ? p.terrenoM2 + ' m²' : 'No especificado'}</b></li><li><span>${ic('car', 18)} Parqueos</span><b>${p.parqueos || 'No especificado'}</b></li></ul>
            <p class="fi-note">Plano ilustrativo, no a escala. Las medidas definitivas constan en la ficha técnica.</p>
            <button type="button" class="fi-btn fi-line fi-onlight fi-w" data-fi="doc" data-n="Plano de distribución">${ic('dl', 17)} Descargar plano (PDF)</button>
            <button type="button" class="fi-btn fi-cta-red fi-w" style="margin-top:10px" data-fi="visita">${ic('cal', 17)} Agendar visita</button>
          </aside>
        </div>`;
      }
    }
    const step = d => {
      const list = filtered();
      const pos = Math.max(0, list.findIndex(x => x.idx === i));
      i = list[(pos + d + list.length) % list.length].idx;
      draw();
    };
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-v],[data-v2],[data-k],[data-z],[data-cat]'); if (!t || !$('#fi-lb')) return;
      if (t.dataset.v) { vista = t.dataset.v; draw(); }
      else if (t.dataset.cat) { cat = t.dataset.cat; vista = 'fotos'; draw(); }
      else if (t.dataset.v2) step(+t.dataset.v2);
      else if (t.dataset.k != null) { i = +t.dataset.k; draw(); }
      else if (t.dataset.z != null) {
        zoom = t.dataset.z === '0' ? 1 : Math.max(1, Math.min(2.4, zoom + .4 * +t.dataset.z));
        const z = $('.fi-planzoom'); if (z) z.style.transform = `scale(${zoom})`;
      }
    });
    document.addEventListener('keydown', e => {
      if (!$('#fi-lb')) return;
      if (e.key === 'Escape') { closeTo(); return; }
      if (!$('#fi-lbbody') || vista !== 'fotos') return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  /* ---- modal autónomo sobre la ficha (110, 111) ---- */
  function standalone(html, cls) {
    F.closeModal(); const m = document.createElement('div'); m.className = 'fi-modal fi-standalone ' + cls; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = `<div class="fi-backdrop" data-fi="cerrar-pagina"></div><div class="fi-mpanel">${html}</div>`; document.body.append(m);
    const f = m.querySelector('button,input,a'); if (f) f.focus();
  }
  const mh = (t, sub, badge = '') => `<header class="fi-mh"><div><div class="fi-mh-top"><h2>${t}</h2>${badge}</div>${sub ? `<small>${sub}</small>` : ''}</div><button type="button" class="fi-x" data-fi="cerrar-pagina" aria-label="Cerrar">${ic('x', 20)}</button></header>`;
  function pState(st, titulo) {
    const T = { vacio: ['pano', titulo[0], titulo[1]], error: ['alert', 'No pudimos cargar el contenido', 'Revisa tu conexión e inténtalo de nuevo.'], sinpermiso: ['lock', 'Contenido no disponible', 'Esta ficha aún es un borrador y solo la ve el equipo MOVE IN.'], offline: ['wifioff', 'Sin conexión', 'Este contenido necesita internet. Vuelve a intentarlo cuando recuperes la red.'] }[st];
    return `<div class="fi-pstate"><div class="fi-stateic">${ic(T[0], 30)}</div><h3>${T[1]}</h3><p>${T[2]}</p><div class="fi-stateact">${st === 'vacio' ? `<button type="button" class="fi-btn fi-black" data-fi="contacto">Pedir videollamada</button>` : `<button type="button" class="fi-btn fi-black" data-fi="reintentar">Reintentar</button>`}<button type="button" class="fi-btn fi-line" data-fi="cerrar-pagina">Volver a la ficha</button></div></div>`;
  }

  /* ---- 110 · tour 360 / video / plano arquitectónico ---- */
  function tour() {
    const q = F.Q();
    if (!q.has('id') || !q.get('id')) {
      const base = F.all().find(x => x.id === 'MI-DO-045') || F.all()[0];
      if (base) { const u = new URLSearchParams(location.search); u.set('id', base.id); history.replaceState(null, '', '?' + u); }
    }
    const p = F.fiProp(), st = F.fiEstado();
    if (!p) return F.mount(`${F.nav()}${F.notFoundBlock(q.get('id'))}${F.foot()}`);
    window.FICHA.back(true);
    const totalScenes = nPhotos(p);
    const scenes = Array.from({ length: totalScenes }, (_, k) => ({ idx: k, ...photoMeta(p, k) }));
    const has360 = p.recorrido360 !== false;
    let scene = 0, tab = q.get('vista') === 'video' ? 'video' : q.get('vista') === 'plano' ? 'plano' : (has360 ? '360' : 'plano');
    let rot = false, zoom = 1, planZoom = 1, x = 0, playing = false, vidSec = 0;

    if (st === 'carga') return standalone(mh('Tour virtual', esc(p.titulo)) + `<div class="sk" style="height:420px;border-radius:16px"></div><div style="display:flex;gap:10px;margin-top:14px">${Array(5).fill('<div class="sk" style="height:64px;flex:1"></div>').join('')}</div>`, 'fi-tourm');
    if (['error', 'sinpermiso', 'offline', 'vacio'].includes(st)) {
      return standalone(mh('Tour virtual', esc(p.titulo)) + pState(st, ['Esta propiedad aún no tiene recorrido 360°', 'Puedes pedirle a tu Property Concierge una videollamada guiada o consultar las fotos y el plano.']), 'fi-tourm');
    }

    const protoBadge = `<span class="fi-proto-badge">${ic('info', 13)} Prototipo · recorrido simulado</span>`;
    standalone(`${mh('Recorrido arquitectónico', `${esc(p.titulo)} · ${esc(p.zona)}`, protoBadge)}
      <div class="fi-tourtabs" role="tablist" aria-label="Modos del tour virtual">
        <button type="button" role="tab" data-t="360">${ic('pano', 17)} Recorrido 360°</button>
        <button type="button" role="tab" data-t="video">${ic('play', 17)} Video walkthrough</button>
        <button type="button" role="tab" data-t="plano">${ic('plan', 17)} Plano arquitectónico</button>
      </div>
      <div id="fi-tbody"></div>
      <footer class="fi-tourfoot">
        <div><b class="fi-price">${fiMoney(p)}${F.priceSuffix(p)}</b><small>${esc(p.recamaras)} hab · ${esc(p.banos)} baños · ${esc(p.m2)} m²</small></div>
        <div class="fi-tourfoot-acts">
          <button type="button" class="fi-btn fi-line" data-fi="cerrar-pagina">Volver a la ficha</button>
          <button type="button" class="fi-btn fi-cta-red" data-fi="visita">${ic('cal', 17)} Agendar visita</button>
        </div>
      </footer>`, 'fi-tourm');

    const body = $('#fi-tbody');
    function draw() {
      clearInterval(window.__fiRot); clearInterval(window.__fiVid); playing = false;
      $$('.fi-tourtabs button').forEach(b => { const o = b.dataset.t === tab; b.classList.toggle('on', o); b.setAttribute('aria-selected', String(o)); });
      if (tab === 'plano') {
        body.innerHTML = `<div class="fi-tplan">
          <div class="fi-tplan-stage"><div class="fi-planzoom" id="fi-tplan-z" style="transform:scale(${planZoom})">${F.planSvg(p)}</div>
            <div class="fi-pctl"><button type="button" data-pz="1" aria-label="Acercar plano">${ic('plus', 18)}</button><button type="button" data-pz="-1" aria-label="Alejar plano">${ic('min', 18)}</button><button type="button" data-pz="0" aria-label="Restablecer zoom">1:1</button></div>
          </div>
          <div class="fi-tplan-meta">
            <span>${ic('bed', 16)} <b>${p.recamaras}</b> hab</span>
            <span>${ic('bath', 16)} <b>${p.banos}</b> baños</span>
            <span>${ic('area', 16)} <b>${p.m2} m²</b> const.</span>
            <span>${ic('land', 16)} <b>${p.terrenoM2 ? p.terrenoM2 + ' m²' : 'No indicado'}</b> terreno</span>
          </div>
        </div>`;
        return;
      }
      if (tab === 'video') {
        const curSc = scenes[scene % scenes.length];
        body.innerHTML = `<div class="fi-video" id="fi-vstage">
          <img id="fi-vimg" src="${photo(p, curSc.idx)}" alt="Recorrido en video · ${esc(curSc.label)}">
          <button type="button" class="fi-playbig" id="fi-vplay" data-fi="vid-toggle" aria-label="Reproducir o pausar recorrido de muestra">${ic('play', 28)}</button>
          <div class="fi-vbar">
            <span class="fi-vidbadge" id="fi-vtime">${ic('play', 13)} <span id="fi-vclock">0:00</span> / 2:14 · ${esc(curSc.label)}</span>
            <div class="fi-vtrack"><i id="fi-vprog" style="width:${Math.min(100, (vidSec / 134) * 100)}%"></i></div>
          </div>
        </div>
        <div class="fi-vchaps" role="group" aria-label="Capítulos del video">${scenes.slice(0, 4).map((s, k) => `<button type="button" class="${k === scene ? 'on' : ''}" data-vs="${k}"><span>0:${String(k * 30).padStart(2, '0')}</span> ${esc(s.label)}</button>`).join('')}</div>
        <p class="fi-vidnote">${p.videoYoutube ? 'El video oficial se reproduce bajo demanda desde YouTube.' : 'Vista de demostración del reproductor de video walkthrough: en producción reproduce el recorrido grabado por el equipo MOVE IN.'}</p>`;
        return;
      }
      if (!has360) {
        body.innerHTML = `<div class="fi-pstate"><div class="fi-stateic">${ic('pano', 30)}</div><h3>Esta propiedad aún no tiene captura 360°</h3><p>Puedes revisar el plano arquitectónico arriba o solicitar una videollamada guiada en vivo con tu Property Concierge.</p><div class="fi-stateact"><button type="button" class="fi-btn fi-black" data-fi="contacto">Solicitar videollamada</button><button type="button" class="fi-btn fi-line" data-t="plano">Ver plano arquitectónico</button></div></div>`;
        return;
      }
      const curSc = scenes[scene % scenes.length];
      const next1 = scenes[(scene + 1) % scenes.length];
      const next2 = scenes[(scene + 2) % scenes.length];
      body.innerHTML = `<div class="fi-pano" id="fi-pano" tabindex="0" aria-label="Visor 360 interactivo de ${esc(curSc.label)}. Usa las flechas o arrastra para girar.">
        <div class="fi-panoimg" id="fi-panoimg" style="background-image:url('${photo(p, curSc.idx)}')"></div>
        <span class="fi-scene">${ic('pano', 14)} ${esc(curSc.label)} · <span id="fi-deg">0°</span></span>
        <span class="fi-panohint">${ic('rot', 15)} Arrastra o usa ← → para girar</span>
        <button type="button" class="fi-hot" style="left:22%;top:62%" data-s="${next1.idx}" aria-label="Pasar a ${esc(next1.label)}"><i>${ic('r', 18)}</i><em>${esc(next1.label)}</em></button>
        <button type="button" class="fi-hot" style="left:68%;top:55%" data-s="${next2.idx}" aria-label="Pasar a ${esc(next2.label)}"><i>${ic('r', 18)}</i><em>${esc(next2.label)}</em></button>
        <div class="fi-pctl">
          <button type="button" data-c="left" aria-label="Girar a la izquierda">${ic('l', 18)}</button>
          <button type="button" data-c="right" aria-label="Girar a la derecha">${ic('r', 18)}</button>
          <button type="button" data-c="auto" class="${rot ? 'on' : ''}" aria-pressed="${rot}" aria-label="Giro automático">${ic('rot', 18)}</button>
          <button type="button" data-c="in" aria-label="Acercar">${ic('plus', 18)}</button>
          <button type="button" data-c="out" aria-label="Alejar">${ic('min', 18)}</button>
          <button type="button" data-c="full" aria-label="Pantalla completa">${ic('full', 18)}</button>
        </div>
      </div>
      <div class="fi-scenes" role="group" aria-label="Estancias del recorrido">${scenes.map((s, k) => `<button type="button" class="${k === scene ? 'on' : ''}" data-s="${k}" aria-pressed="${k === scene}"><img src="${photo(p, s.idx)}" alt=""><span>${esc(s.label)}</span></button>`).join('')}</div>`;
      pan();
    }
    function pan() {
      const el = $('#fi-pano'), im = $('#fi-panoimg'); if (!el || !im) return;
      let down = false, sx = 0, ox = x;
      const maxX = () => Math.max(40, el.clientWidth * (1.42 * zoom - 1) / 2);
      const set = () => {
        im.style.transform = `translateX(${x}px) scale(${zoom})`;
        const deg = $('#fi-deg'); if (deg) deg.textContent = `${Math.round((-x / maxX()) * 90)}°`;
      };
      const lim = () => { const m = maxX(); x = Math.max(-m, Math.min(m, x)); };
      set();
      el.onpointerdown = e => { if (e.target.closest('button')) return; down = true; sx = e.clientX; ox = x; el.setPointerCapture(e.pointerId); el.classList.add('drag'); const h = $('.fi-panohint'); if (h) h.style.opacity = 0; };
      el.onpointermove = e => { if (!down) return; x = ox + (e.clientX - sx); lim(); set(); };
      el.onpointerup = el.onpointercancel = () => { down = false; el.classList.remove('drag'); };
      clearInterval(window.__fiRot);
      if (rot) { let d = -1; window.__fiRot = setInterval(() => { x += d * 1.3; const m = maxX(); if (Math.abs(x) >= m) d *= -1; set(); }, 30); }
    }
    window.FI_ACT['vid-toggle'] = () => {
      const btn = $('#fi-vplay'), prog = $('#fi-vprog'), clk = $('#fi-vclock');
      if (!btn) return;
      playing = !playing;
      btn.innerHTML = playing ? ic('pause', 26) : ic('play', 28);
      clearInterval(window.__fiVid);
      if (playing) {
        window.__fiVid = setInterval(() => {
          vidSec = (vidSec + 1) % 135;
          if (prog) prog.style.width = `${(vidSec / 134) * 100}%`;
          if (clk) clk.textContent = `${Math.floor(vidSec / 60)}:${String(vidSec % 60).padStart(2, '0')}`;
        }, 1000);
      }
    };
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-t],[data-s],[data-c],[data-pz],[data-vs]'); if (!t || !$('#fi-tbody')) return;
      if (t.dataset.t) { tab = t.dataset.t; draw(); }
      else if (t.dataset.s != null) { scene = +t.dataset.s; x = 0; draw(); }
      else if (t.dataset.vs != null) { scene = +t.dataset.vs; vidSec = scene * 30; draw(); }
      else if (t.dataset.pz != null) {
        planZoom = t.dataset.pz === '0' ? 1 : Math.max(1, Math.min(2.2, planZoom + .35 * +t.dataset.pz));
        const z = $('#fi-tplan-z'); if (z) z.style.transform = `scale(${planZoom})`;
      } else if (t.dataset.c) {
        const c = t.dataset.c;
        if (c === 'auto') { rot = !rot; draw(); }
        else if (c === 'left' || c === 'right') { x += (c === 'left' ? 56 : -56); pan(); }
        else if (c === 'in' || c === 'out') { zoom = Math.max(1, Math.min(1.8, zoom + (c === 'in' ? .2 : -.2))); pan(); }
        else if (c === 'full') { const el = $('#fi-pano'); if (el) el.classList.toggle('fs'); }
      }
    });
    document.addEventListener('keydown', e => {
      if (!$('#fi-tbody')) return;
      if (e.key === 'Escape') {
        const fs = $('#fi-pano.fs');
        if (fs) { fs.classList.remove('fs'); return; }
        closeTo(); return;
      }
      if (tab === '360' && has360) {
        if (e.key === 'ArrowLeft') { x += 48; pan(); }
        else if (e.key === 'ArrowRight') { x -= 48; pan(); }
        else if (e.key === '+' || e.key === '=') { zoom = Math.min(1.8, zoom + .2); pan(); }
        else if (e.key === '-') { zoom = Math.max(1, zoom - .2); pan(); }
      }
    });
    draw();
  }

  /* ---- 111 · amenidades categorizadas con filtro y etiquetas explícitas ---- */
  function amen() {
    const q = F.Q(), p = F.fiProp(), st = F.fiEstado();
    if (!p) return F.mount(`${F.nav()}${F.notFoundBlock(q.get('id'))}${F.foot()}`);
    window.FICHA.back(true);
    const list = F.amenList(p);
    if (st === 'carga') return standalone(mh('Lo que ofrece este lugar') + Array(5).fill('<div class="sk" style="height:44px;margin:10px 0"></div>').join(''), 'fi-amm');
    if (['error', 'sinpermiso', 'offline'].includes(st) || st === 'vacio' || !list.length) return standalone(mh('Amenidades') + pState(st === 'normal' ? 'vacio' : st, ['Aún no hay amenidades registradas', 'El propietario no ha cargado la lista completa. Tu Property Concierge puede confirmarte qué incluye.']).replace('pano', 'pool'), 'fi-amm');

    const cats = ['Todas', ...new Set(list.map(a => a.c))];
    let activeCat = 'Todas', query = '';

    const renderList = () => {
      const filt = list.filter(a => (activeCat === 'Todas' || a.c === activeCat) && (!query || a.n.toLowerCase().includes(query.toLowerCase()) || a.c.toLowerCase().includes(query.toLowerCase())));
      const g = {}; filt.forEach(a => (g[a.c] = g[a.c] || []).push(a));
      const ks = Object.keys(g);
      const stEl = $('#fi-amstatus'); if (stEl) stEl.textContent = `${filt.length} de ${list.length} amenidades visibles`;
      if (!ks.length) return `<p class="fi-noam">${ic('info', 18)} Ninguna amenidad coincide con «${esc(query)}».</p>`;
      return ks.map(k => `<section class="fi-amgrp"><h3>${esc(k)} <small>${g[k].length}</small></h3><ul>${g[k].map(a => `<li><span class="fi-amic">${ic(a.i, 20)}</span><span>${esc(a.n)}</span></li>`).join('')}</ul></section>`).join('');
    };

    standalone(`${mh('Lo que ofrece este lugar', `${list.length} amenidades verificables · ${esc(p.titulo)}`)}
      <div class="fi-amtools">
        <label class="fi-amsearch">${ic('search', 18)}<input id="fi-amq" type="search" placeholder="Buscar amenidad (ej. piscina, seguridad, gimnasio)" aria-label="Buscar amenidad"></label>
        <div class="fi-amcats" role="group" aria-label="Categorías de amenidades">${cats.map(c => `<button type="button" class="${c === 'Todas' ? 'on' : ''}" data-amcat="${esc(c)}" aria-pressed="${c === 'Todas'}">${esc(c)}</button>`).join('')}</div>
        <p class="fi-amstatus" id="fi-amstatus" role="status" aria-live="polite"></p>
      </div>
      <div id="fi-amlist"></div>
      <footer class="fi-amfoot">
        <div><b>¿Necesitas confirmar algún equipamiento?</b><small>Tu Property Concierge lo valida con el propietario.</small></div>
        <div class="fi-amfoot-acts">
          <button type="button" class="fi-btn fi-line" data-fi="contacto">Consultar</button>
          <button type="button" class="fi-btn fi-cta-red" data-fi="visita">${ic('cal', 17)} Agendar visita</button>
        </div>
      </footer>`, 'fi-amm');

    const paint = () => { $('#fi-amlist').innerHTML = renderList(); };
    paint();
    $('#fi-amq').addEventListener('input', e => { query = e.target.value.trim(); paint(); });
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-amcat]'); if (!b || !$('#fi-amlist')) return;
      activeCat = b.dataset.amcat;
      $$('[data-amcat]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      paint();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#fi-amlist')) closeTo(); });
  }

  window.MXP['MX-SCR-109'] = lightbox;
  window.MXP['MX-SCR-110'] = tour;
  window.MXP['MX-SCR-111'] = amen;
})();
/* ===== fin Parte 3 =====*/

/* ===== Parte 4 · 115 comparar · 116 favoritos · 127 verificación ===== */
(function () {
  'use strict';
  const F = window.FI, { ic, esc, fiMoney, photo } = F;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const byId = id => F.all().find(p => p.id === id);
  const page = (inner, scr) => F.mount(`${F.nav()}${F.Q().get('estado') === 'offline' ? F.offBanner() : ''}<div class="fi-wrap fi-notes">${F.notes(scr)}</div>${inner}${F.foot()}`);
  const stBlock = (st, o) => F.stateBlock(st, o);

  /* ---------- 115 · comparar (estilo fall26-02 + QA-11) ---------- */
  const TAGS = [['Piscina', /piscina|jacuzzi|plunge/i], ['Golf', /golf/i], ['Playa o club de playa', /playa/i], ['Marina o muelle', /marina|muelle/i], ['Seguridad 24 h', /seguridad|vigilancia/i], ['Gimnasio', /gimnasio/i], ['Terraza o azotea', /terraza|azotea|rooftop|roof|deck/i], ['Vista al mar', /mar\b|frente al mar/i], ['Amueblado', /amueblado/i], ['Acepta mascotas', /mascota/i]];
  const has = (p, re) => (p.amenidades || []).some(a => re.test(a)) || (re.test('mascota') && p.mascotas);
  const NA = '<span class="fi-na">Dato no disponible</span>';

  function rows(items) {
    const curSet = new Set(items.map(F.cur));
    const opSet = new Set(items.map(p => p.tipo));
    const samePriceBase = curSet.size === 1 && opSet.size === 1;
    const no = '<span class="fi-na">—</span>';
    return {
      mixedCurrency: curSet.size > 1,
      mixedOp: opSet.size > 1,
      currencies: [...curSet],
      groups: [
        ['Precio y condiciones', [
          ['Precio', p => `<b class="fi-price">${fiMoney(p)}</b>${F.priceSuffix(p)}`, p => p.precio, samePriceBase ? 'min' : null],
          ['Moneda', p => `<span>${F.cur(p)}</span>`, p => F.cur(p)],
          ['Precio por m²', p => (p.m2 ? `<span class="fi-price">${fiMoney(p, Math.round(p.precio / p.m2))}</span>/m²` : NA), p => (p.m2 ? Math.round(p.precio / p.m2) : null), samePriceBase ? 'min' : null],
          ['Mantenimiento mensual', p => (p.mantenimiento ? `<span class="fi-price">${fiMoney(p, p.mantenimiento)}</span>/mes` : NA), p => p.mantenimiento || null, samePriceBase ? 'min' : null],
          ['Operación', p => (p.tipo === 'renta' ? 'Renta mensual' : 'Venta'), p => p.tipo]
        ]],
        ['Espacios y ficha técnica', [
          ['Habitaciones', p => (p.recamaras != null ? `${p.recamaras} hab.` : NA), p => p.recamaras, 'max'],
          ['Baños', p => (p.banos != null ? `${p.banos} baños` : NA), p => p.banos, 'max'],
          ['Construcción', p => (p.m2 ? `${p.m2} m²` : NA), p => p.m2, 'max'],
          ['Terreno', p => (p.terrenoM2 ? `${p.terrenoM2} m²` : NA), p => p.terrenoM2 || null, 'max'],
          ['Parqueos', p => (p.parqueos ? `${p.parqueos}` : NA), p => p.parqueos || null, 'max'],
          ['Año / entrega', p => (p.entrega ? `Entrega ${p.entrega}` : (p.anoConstruccion || NA)), p => p.entrega || p.anoConstruccion || null]
        ]],
        ['Confianza y verificación', [
          ['Propiedad verificada', p => (p.verificada ? `<span class="fi-yes">${ic('check', 16)} Verificada</span>` : '<span class="fi-wait-t">En revisión</span>'), p => !!p.verificada],
          ['MOVE IN SCORE (propuesto)', p => (p.score ? `<span class="fi-cscore"><i class="fi-score-n">${p.score}</i> ${F.scoreWord(p.score)}</span>` : NA), p => p.score || null, 'max'],
          ['MOVE IN SELECT', p => (p.select ? `<span class="fi-yes">${ic('check', 16)} Sí</span>` : no), p => !!p.select],
          ['Recorrido 360°', p => (p.recorrido360 ? `<span class="fi-yes">${ic('check', 16)} Disponible</span>` : no), p => !!p.recorrido360]
        ]],
        ['Amenidades', [
          ['Total de amenidades', p => `${(p.amenidades || []).length}`, p => (p.amenidades || []).length, 'max'],
          ...TAGS.map(t => [t[0], p => (has(p, t[1]) ? `<span class="fi-yes">${ic('check', 16)} Sí</span>` : no), p => has(p, t[1])])
        ]],
        ['Ubicación aproximada', [
          ['Zona y país', p => esc(`${p.zona} · ${p.pais === 'DO' ? 'RD' : 'MX'}`), p => `${p.zona}-${p.pais}`],
          ['Referencia más cercana', p => `${F.cercanos(p)[0][1]} (${F.cercanos(p)[0][2]} min)`, p => F.cercanos(p)[0][2], 'min']
        ]]
      ]
    };
  }

  function compare() {
    let st = F.fiEstado(), q = F.Q();
    /* QA-11: solo las fichas que la persona eligió (2–4, sin duplicados); nunca se rellenan con propiedades de muestra. */
    let ids = (q.get('ids') ? q.get('ids').split(',') : F.cmp()).filter((id, i, s) => byId(id) && s.indexOf(id) === i).slice(0, 4);
    if (!ids.length && st === 'normal') st = 'vacio';
    if (st === 'carga') return page(`<main class="fi-wrap fi-cmp"><div class="sk" style="height:44px;width:360px;margin:30px 0 20px"></div><div class="fi-favgrid">${Array(4).fill('<div class="sk" style="height:360px;border-radius:16px"></div>').join('')}</div></main>`, 'MX-SCR-115');
    if (st === 'vacio') return page(stBlock('vacio', { vacioT: 'Aún no tienes propiedades para comparar', vacioD: 'Agrega entre 2 y 4 propiedades desde cualquier ficha o desde tus favoritos para ver sus diferencias lado a lado.', vacioIc: 'compare', vacioCta: 'Explorar propiedades' }), 'MX-SCR-115');
    if (st === 'error') return page(stBlock('error'), 'MX-SCR-115');
    if (st === 'sinpermiso') return page(stBlock('sinpermiso', { permT: 'No pudimos guardar tu comparación', permD: 'Tu navegador bloquea el almacenamiento local (modo privado). Puedes comparar en esta sesión, pero se perderá al cerrar.' }), 'MX-SCR-115');

    F.setCmp(ids);
    let only = false, showMap = !!window.L, cmpMap = null, markers = new Map(), activePin = null;

    const highlight = id => {
      activePin = id;
      $$('.fi-ccol[data-id]').forEach(c => c.classList.toggle('is-hi', c.dataset.id === id));
      markers.forEach((m, pid) => {
        const el = m.getElement();
        if (el) el.classList.toggle('is-hi', pid === id);
      });
    };

    const mountCmpMap = items => {
      const box = $('#fi-cmap');
      if (cmpMap) { try { cmpMap.remove(); } catch (e) { } cmpMap = null; markers.clear(); }
      if (!box || !showMap || !window.L) return;
      const valid = items.filter(p => isFinite(p.lat) && isFinite(p.lon));
      if (!valid.length) { box.innerHTML = '<p class="fi-nodiff">Sin coordenadas disponibles.</p>'; return; }
      box.innerHTML = '';
      cmpMap = L.map(box, { scrollWheelZoom: false, attributionControl: true }).setView([valid[0].lat, valid[0].lon], 13);
      cmpMap.attributionControl.setPrefix(false);
      mxTileLayer().addTo(cmpMap);
      const bounds = [];
      valid.forEach(p => {
        const ll = [p.lat, p.lon]; bounds.push(ll);
        L.circle(ll, { radius: 340, color: '#FF3131', weight: 1, fillColor: '#FF3131', fillOpacity: .09 }).addTo(cmpMap);
        const icon = L.divIcon({
          className: 'fi-cmppin',
          html: `<button type="button" class="fi-cmppill" aria-label="${esc(p.titulo)}, ${fiMoney(p)}">${fiMoney(p)}</button>`,
          iconSize: null
        });
        const m = L.marker(ll, { icon }).addTo(cmpMap);
        m.on('click', () => {
          highlight(p.id);
          const col = $(`.fi-ccol[data-id="${p.id}"]`);
          if (col) col.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        });
        markers.set(p.id, m);
      });
      if (bounds.length > 1) cmpMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
      else cmpMap.setView(bounds[0], 14);
      setTimeout(() => { cmpMap && cmpMap.invalidateSize(); }, 120);
    };

    const draw = () => {
      const items = F.cmp().map(byId).filter(Boolean);
      const n = items.length, slot = n < 4, cols = n + (slot ? 1 : 0);
      const meta = rows(items);
      const tpl = `grid-template-columns:184px repeat(${cols},minmax(216px,1fr))`;

      const oneNote = n === 1
        ? `<div class="fi-cwarn is-info" role="note">${ic('info', 18)}<span>Solo has agregado <b>1 propiedad</b>. Usa el recuadro «Agregar propiedad» para elegir una segunda opción de tus favoritos o del catálogo y comparar diferencias lado a lado.</span><button type="button" class="fi-btn fi-black fi-sm" data-fi="cmp-add">${ic('plus', 15)} Agregar segunda propiedad</button></div>`
        : '';
      const mixWarn = (meta.mixedCurrency || meta.mixedOp)
        ? `<div class="fi-cwarn" role="note">${ic('alert', 18)}<span><b>Atención con monedas o tipo de operación:</b> estás comparando ${meta.mixedCurrency ? `distintas monedas (${meta.currencies.join(' vs ')})` : ''}${meta.mixedCurrency && meta.mixedOp ? ' y ' : ''}${meta.mixedOp ? 'venta frente a renta' : ''}. Cada precio se muestra en su moneda y unidad original; no se resalta un «Mejor» precio automático.</span></div>`
        : '';

      const head = `<div class="fi-crow fi-chead" style="${tpl}">
        <div class="fi-clab"><b>${n} de 4 propiedades</b><small>Compara precio, espacios, confianza y amenidades</small></div>
        ${items.map(p => `<div class="fi-ccol" data-id="${p.id}">
          <div class="fi-cimg">
            <a href="MX-SCR-107.html?id=${encodeURIComponent(p.id)}" aria-label="Abrir ${esc(p.titulo)}"><img src="${photo(p, 0)}" alt="${esc(p.titulo)}"></a>
            <button type="button" class="fi-cx" data-fi="cmp-remove" data-id="${p.id}" aria-label="Quitar ${esc(p.titulo)} de la comparación">${ic('x', 15)}</button>
            ${p.select ? '<span class="fi-pbadge is-select">SELECT</span>' : ''}
          </div>
          <a class="fi-ctitle" href="MX-SCR-107.html?id=${encodeURIComponent(p.id)}">${esc(p.titulo)}</a>
          <small>${esc(p.zona)} · ${p.recamaras} hab · ${p.m2} m²</small>
          <b class="fi-cprice fi-price">${fiMoney(p)}${F.priceSuffix(p)}</b>
          <div class="fi-cacts">
            <a class="fi-btn fi-line fi-sm" href="MX-SCR-107.html?id=${encodeURIComponent(p.id)}">Ver ficha</a>
            <a class="fi-btn fi-cta-red fi-sm" href="MX-SCR-113.html?id=${encodeURIComponent(p.id)}">Visitar</a>
          </div>
        </div>`).join('')}
        ${slot ? `<div class="fi-ccol fi-cslot"><button type="button" data-fi="cmp-add" aria-label="Agregar propiedad a la comparación"><span>${ic('plus', 24)}</span><b>Agregar propiedad para comparar</b><small>${n === 1 ? 'Elige al menos 1 más' : `Hasta ${4 - n} más`}</small></button></div>` : ''}
      </div>`;

      let body = '', diffCount = 0;
      meta.groups.forEach(([g, list]) => {
        let out = '';
        list.forEach(([lab, disp, key, best]) => {
          const rawVals = items.map(key);
          const ks = rawVals.map(v => (v == null ? '__na__' : String(v)));
          const differs = n > 1 && new Set(ks).size > 1;
          if (differs) diffCount++;
          if (only && !differs) return;
          let bestV = null;
          if (differs && best) {
            const nums = rawVals.filter(v => v != null && isFinite(Number(v)) && Number(v) > 0).map(Number);
            if (nums.length >= 2) bestV = best === 'max' ? Math.max(...nums) : Math.min(...nums);
          }
          out += `<div class="fi-crow ${differs ? 'diff' : ''}" style="${tpl}">
            <div class="fi-clab">${lab}${differs ? '<i class="fi-dot" title="Difiere"></i>' : ''}</div>
            ${items.map(p => {
              const val = key(p);
              const isBest = bestV != null && val != null && Number(val) === bestV;
              return `<div class="fi-ccell ${isBest ? 'best' : ''}">${disp(p)}${isBest ? '<em>Mejor</em>' : ''}</div>`;
            }).join('')}
            ${slot ? '<div class="fi-ccell empty"></div>' : ''}
          </div>`;
        });
        if (out) body += `<div class="fi-cgroup" style="${tpl}"><h3>${g}</h3></div>${out}`;
      });

      const layout = $('#fi-clayout');
      if (layout) layout.classList.toggle('has-map', showMap && !!window.L);
      $('#fi-cwarn-slot').innerHTML = oneNote + mixWarn;
      $('#fi-cbox').innerHTML = `<div class="fi-cscroll"><div class="fi-ctable" style="--fi-cols:${cols};min-width:${184 + cols * 216}px">${head}${body || '<p class="fi-nodiff">Las propiedades seleccionadas coinciden en todos los criterios visibles.</p>'}</div></div>`;
      $('#fi-diffn').textContent = n < 2 ? 'Agrega otra propiedad para resaltar diferencias' : `${diffCount} diferencias encontradas`;
      const firstCta = $('#fi-cmp-first');
      if (firstCta && items[0]) firstCta.href = `MX-SCR-113.html?id=${encodeURIComponent(items[0].id)}`;
      const mapBtn = $('#fi-cmap-toggle');
      if (mapBtn) { mapBtn.textContent = showMap ? 'Ocultar mapa' : 'Ver en mapa'; mapBtn.setAttribute('aria-pressed', String(showMap)); }
      const mapPanel = $('#fi-cmap-wrap');
      if (mapPanel) mapPanel.hidden = !(showMap && !!window.L);
      mountCmpMap(items);
      $$('.fi-ccol[data-id]').forEach(col => {
        col.addEventListener('mouseenter', () => highlight(col.dataset.id));
        col.addEventListener('focusin', () => highlight(col.dataset.id));
      });
    };

    page(`<main class="fi-wrap fi-cmp">
      <div class="fi-chd">
        <div><h1>Comparar propiedades</h1><p>Entre 2 y 4 propiedades lado a lado, con monedas explícitas y diferencias resaltadas. <b id="fi-diffn"></b></p></div>
        <div class="fi-cbar">
          <label class="fi-pill-toggle"><input type="checkbox" id="fi-only"><span>Solo diferencias</span></label>
          ${window.L ? `<button type="button" class="fi-btn fi-line fi-sm" id="fi-cmap-toggle" data-fi="cmp-map" aria-pressed="true">Ocultar mapa</button>` : ''}
          <button type="button" class="fi-btn fi-line fi-sm" data-fi="cmp-share">${ic('share', 16)} Compartir</button>
          <button type="button" class="fi-btn fi-line fi-sm" data-fi="cmp-clear">${ic('trash', 16)} Limpiar</button>
        </div>
      </div>
      <div id="fi-cwarn-slot"></div>
      <div class="fi-clayout ${window.L ? 'has-map' : ''}" id="fi-clayout">
        <div class="fi-cmain"><div id="fi-cbox"></div></div>
        <aside class="fi-cmap-wrap" id="fi-cmap-wrap" aria-label="Mapa de propiedades comparadas">
          <div class="fi-cmap-hd"><b>Ubicación aproximada</b><small>Toca un precio para ubicar su columna</small></div>
          <div class="fi-cmap" id="fi-cmap"></div>
        </aside>
      </div>
      <p class="fi-legend"><span><i class="fi-dot"></i> Dato que difiere</span><span><em>Mejor</em> Mejor valor comparable (solo con igual moneda y operación)</span></p>
      <div class="fi-cfoot"><a class="fi-btn fi-cta-red" id="fi-cmp-first" href="MX-SCR-113.html?id=${encodeURIComponent(F.cmp()[0])}">${ic('cal', 17)} Agendar visita a la primera</a><a class="fi-btn fi-line" href="MX-SCR-116.html">${ic('heart', 17)} Ver mis favoritos</a></div>
    </main>`, 'MX-SCR-115');

    draw();
    $('#fi-only').addEventListener('change', e => { only = e.target.checked; draw(); });
    const A = window.FI_ACT;
    A['cmp-map'] = () => { showMap = !showMap; draw(); };
    A['cmp-remove'] = (e, el) => { const a = F.cmp().filter(x => x !== el.dataset.id); F.setCmp(a); if (a.length < 1) return F.go('MX-SCR-115.html?estado=vacio'); draw(); F.say('Quitada de la comparación'); };
    A['cmp-clear'] = () => { F.setCmp([]); F.go('MX-SCR-115.html?estado=vacio'); };
    A['cmp-share'] = () => {
      const curIds = F.cmp();
      const shareUrl = `${location.origin}${location.pathname}?ids=${encodeURIComponent(curIds.join(','))}`;
      F.shareModal(byId(curIds[0]), shareUrl);
    };
    A['cmp-add'] = () => {
      const curIds = F.cmp(), base = byId(curIds[0]), fv = F.favs();
      const pool = F.all()
        .filter(p => p.publicado !== false && !curIds.includes(p.id))
        .sort((a, b) => (fv.includes(b.id) - fv.includes(a.id)) || ((base && b.pais === base.pais) - (base && a.pais === base.pais)) || (base ? Math.abs(a.precio - base.precio) - Math.abs(b.precio - base.precio) : 0))
        .slice(0, 14);
      F.modal(`<header class="fi-mh"><div><h2>Agregar a la comparación</h2><small>${curIds.length} de 4 seleccionadas · tus favoritos aparecen primero</small></div><button type="button" class="fi-x" data-fi="cerrar-modal" aria-label="Cerrar">${ic('x', 20)}</button></header>
        <ul class="fi-pick">${pool.map(p => `<li><button type="button" data-fi="cmp-pick" data-id="${p.id}"><img src="${photo(p, 0)}" alt=""><span><b>${esc(p.titulo)}</b><small>${esc(p.zona)} · ${fiMoney(p)}${p.tipo === 'renta' ? '/mes' : ''}${fv.includes(p.id) ? ' · En favoritos' : ''}</small></span>${ic('plus', 20)}</button></li>`).join('')}</ul>`);
    };
    A['cmp-pick'] = (e, el) => {
      const a = F.cmp();
      if (a.length < 4 && !a.includes(el.dataset.id)) a.push(el.dataset.id);
      F.setCmp(a); F.closeModal(); draw(); F.say('Agregada a la comparación');
    };
  }

  /* ---------- 116 · favoritos sin cuenta (con sincronización CU.login) ---------- */
  function favoritos() {
    const st = F.fiEstado();
    let tipo = 'todo', sort = 'rec', sel = new Set(), undo = null, bannerHidden = false;
    const get = () => (st === 'vacio' ? [] : F.favs().map(byId).filter(Boolean));
    const isSignedIn = () => !!(window.CU && typeof window.CU.session === 'function' && window.CU.session());
    const skel = `<main class="fi-wrap fi-fav"><div class="sk" style="height:44px;width:300px;margin:34px 0 22px"></div><div class="fi-favgrid">${Array(8).fill('<div><div class="sk" style="aspect-ratio:4/3;border-radius:16px"></div><div class="sk" style="height:18px;margin-top:12px;width:60%"></div><div class="sk" style="height:14px;margin-top:8px"></div></div>').join('')}</div></main>`;
    if (st === 'carga') return page(skel, 'MX-SCR-116');
    if (st === 'error') return page(stBlock('error', {}), 'MX-SCR-116');
    if (st === 'sinpermiso') return page(`<main class="fi-state"><div class="fi-stateic">${ic('lock', 34)}</div><h1>No podemos guardar favoritos en este navegador</h1><p>Parece que el almacenamiento local está bloqueado (por ejemplo, en modo privado). Activa el almacenamiento del sitio o crea una cuenta gratuita para guardarlos en tu perfil.</p><div class="fi-stateact"><a class="fi-btn fi-cta-red" href="MX-SCR-202.html">Crear cuenta gratuita</a><a class="fi-btn fi-line" href="MX-SCR-103.html">Seguir explorando</a></div></main>`, 'MX-SCR-116');

    const syncBannerHtml = () => {
      if (bannerHidden) return '';
      if (isSignedIn()) {
        return `<aside class="fi-sync is-synced" id="fi-sync" role="note"><span class="fi-syncic">${ic('check', 22)}</span><div><b>Favoritos sincronizados con tu cuenta</b><small>Tus propiedades guardadas se conservan en todos tus dispositivos y están listas para tu Property Concierge.</small></div><a class="fi-btn fi-black fi-sm" href="MX-SCR-302.html">Abrir en mi cuenta</a></aside>`;
      }
      return `<aside class="fi-sync" id="fi-sync" role="note"><span class="fi-syncic">${ic('users', 22)}</span><div><b>Conserva tus favoritos en todos tus dispositivos</b><small>Inicia sesión para sincronizar tus guardadas en la nube y recibir acompañamiento de tu Property Concierge.</small></div><div class="fi-sync-acts">${window.CU && typeof window.CU.login === 'function' ? `<button type="button" class="fi-btn fi-cta-red fi-sm" data-fi="fav-sync">Sincronizar con mi cuenta</button>` : `<a class="fi-btn fi-cta-red fi-sm" href="MX-SCR-201.html">Iniciar sesión</a>`}<a class="fi-btn fi-line fi-sm" href="MX-SCR-202.html">Crear cuenta</a></div><button type="button" class="fi-x" data-fi="fav-hide" aria-label="Ocultar aviso">${ic('x', 16)}</button></aside>`;
    };

    const draw = () => {
      const subEl = $('#fi-fav-sub');
      if (subEl) subEl.innerHTML = isSignedIn() ? `${ic('check', 15)} Sincronizadas con tu cuenta · disponibles en todos tus dispositivos` : `${ic('lock', 15)} Guardadas en este dispositivo · no necesitas cuenta · disponibles sin conexión`;
      const syncSlot = $('#fi-sync-slot');
      if (syncSlot) syncSlot.innerHTML = syncBannerHtml();

      const allItems = get();
      let items = tipo === 'todo' ? allItems : allItems.filter(p => p.tipo === tipo);
      if (sort === 'precio') items = items.slice().sort((a, b) => a.precio - b.precio);
      if (sort === 'score') items = items.slice().sort((a, b) => b.score - a.score);
      const total = allItems.length, v = allItems.filter(p => p.tipo === 'venta').length, r = total - v;
      const tabs = [['todo', `Todas (${total})`], ['venta', `Comprar (${v})`], ['renta', `Rentar (${r})`]];

      const empty = !total ? `<div class="fi-favempty"><div class="fi-stateic">${ic('heart', 34)}</div><h2>Todavía no guardas ninguna propiedad</h2><p>Toca el corazón en cualquier propiedad para guardarla aquí. Se queda en este dispositivo y puedes verla incluso sin conexión.</p><div class="fi-stateact"><a class="fi-btn fi-cta-red" href="MX-SCR-103.html">Explorar propiedades</a><a class="fi-btn fi-line" href="MX-SCR-101.html">Ir al inicio</a></div></div>` : '';
      $('#fi-favbox').innerHTML = !total ? empty : `${undo ? `<div class="fi-undo" role="status">${ic('check', 16)} Quitaste «${esc(undo.titulo)}» <button type="button" data-fi="fav-undo">Deshacer</button></div>` : ''}
        <div class="fi-favtools">
          <div class="fi-ftabs" role="tablist">${tabs.map(t => `<button type="button" role="tab" class="${tipo === t[0] ? 'on' : ''}" aria-selected="${tipo === t[0]}" data-fi="fav-tab" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
          <label class="fi-sort">Ordenar<select id="fi-sort"><option value="rec" ${sort === 'rec' ? 'selected' : ''}>Guardadas recientemente</option><option value="precio" ${sort === 'precio' ? 'selected' : ''}>Precio: menor a mayor</option><option value="score" ${sort === 'score' ? 'selected' : ''}>MOVE IN SCORE</option></select></label>
        </div>
        ${items.length ? `<div class="fi-favgrid">${items.map(p => F.card(p, { heart: 'fav-remove', extra: `<label class="fi-pick-c" title="Seleccionar para comparar"><input type="checkbox" data-id="${p.id}" ${sel.has(p.id) ? 'checked' : ''} aria-label="Seleccionar ${esc(p.titulo)} para comparar"><i>${ic('compare', 14)}<span>Comparar</span></i></label>` })).join('')}</div>` : `<p class="fi-nodiff">No tienes propiedades guardadas de este tipo.</p>`}`;

      const bar = $('#fi-selbar');
      bar.hidden = !sel.size;
      bar.innerHTML = `<div class="fi-selinfo"><b>${sel.size} seleccionada${sel.size === 1 ? '' : 's'}</b><span>${sel.size < 2 ? 'Elige al menos 2 para comparar' : 'Listas para comparar lado a lado'}</span></div>
        <div class="fi-selacts"><button type="button" class="fi-btn ${sel.size >= 2 ? 'fi-cta-red' : 'fi-black'} fi-sm" data-fi="fav-cmp" ${sel.size < 2 ? 'disabled' : ''}>${ic('compare', 16)} Comparar seleccionadas</button><button type="button" class="fi-btn fi-line fi-sm" data-fi="fav-clearsel">Cancelar</button></div>`;

      const s = $('#fi-sort'); if (s) s.onchange = () => { sort = s.value; draw(); };
      $$('.fi-pick-c input').forEach(c => c.onchange = () => {
        if (c.checked && sel.size >= 4) { c.checked = false; return F.say('Puedes comparar hasta 4 propiedades'); }
        c.checked ? sel.add(c.dataset.id) : sel.delete(c.dataset.id);
        draw();
      });
    };

    page(`<main class="fi-wrap fi-fav">
      <div class="fi-favhd"><div><h1>Tus favoritos</h1><p id="fi-fav-sub"></p></div><a class="fi-btn fi-line" href="MX-SCR-103.html">${ic('search', 17)} Seguir explorando</a></div>
      <div id="fi-sync-slot"></div>
      <div id="fi-favbox"></div>
    </main><div class="fi-selbar" id="fi-selbar" role="region" aria-label="Comparar propiedades seleccionadas" hidden></div>`, 'MX-SCR-116');

    draw();
    const A = window.FI_ACT;
    A['fav-tab'] = (e, el) => { tipo = el.dataset.t; draw(); };
    A['fav-hide'] = () => { bannerHidden = true; draw(); };
    A['fav-sync'] = () => {
      if (window.CU && typeof window.CU.login === 'function') {
        const added = window.CU.login();
        F.say(added ? `Sesión iniciada · ${added} favorita${added === 1 ? '' : 's'} sumada${added === 1 ? '' : 's'} a tu cuenta` : 'Sesión iniciada · tus favoritos están sincronizados');
        draw();
      } else {
        F.go('MX-SCR-201.html');
      }
    };
    A['fav-remove'] = (e, el) => { const p = byId(el.dataset.id); if (!p) return; if (!F.setFav(p.id, false)) return; undo = p; sel.delete(p.id); draw(); };
    A['fav-undo'] = () => { if (undo) { F.setFav(undo.id, true); undo = null; draw(); F.say('Favorita restaurada'); } };
    A['fav-cmp'] = () => { F.setCmp([...sel]); F.go('MX-SCR-115.html'); };
    A['fav-clearsel'] = () => { sel.clear(); draw(); };
  }

  /* ---------- 127 · verificación y MOVE IN SCORE ---------- */
  function ring(s, size = 150) { const r = 56, c = 2 * Math.PI * r; return `<div class="fi-ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="${r}" fill="none" stroke="#eee" stroke-width="12"/><circle cx="70" cy="70" r="${r}" fill="none" stroke="#FF3131" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c * s / 100} ${c}" transform="rotate(-90 70 70)"/></svg><div><b class="fi-score-n">${s}</b><small>MOVE IN SCORE</small></div></div>`; }
  function barTone(v) { return v >= 90 ? '#FF3131' : v >= 80 ? '#f06b6b' : '#b8b8b8'; }

  function verif() {
    const st = F.fiEstado(), p = F.fiProp(), q = F.Q();
    if (st === 'carga') return page(`<main class="fi-wrap fi-ver"><div class="sk" style="height:44px;width:60%;margin:40px 0 16px"></div><div class="sk" style="height:18px;width:50%"></div><div class="fi-ver3" style="margin-top:34px">${Array(3).fill('<div class="sk" style="height:220px;border-radius:18px"></div>').join('')}</div><div class="sk" style="height:420px;margin-top:30px;border-radius:18px"></div></main>`, 'MX-SCR-127');
    if (['vacio', 'error', 'sinpermiso'].includes(st)) return page(stBlock(st, { vacioT: 'Aún no hay verificación para esta propiedad', vacioD: 'El equipo MOVE IN todavía no revisa este expediente. Cuando termine, verás aquí el check y el MOVE IN SCORE con sus 10 criterios.', vacioIc: 'shield', vacioCta: 'Explorar propiedades verificadas' }), 'MX-SCR-127');
    if (!p) return page(F.notFoundBlock(q.get('id')), 'MX-SCR-127');

    const fa = F.factores(p), s = p.score || 90;
    const checklist = [
      ['Mandato vigente y autorización de publicación', p.verificada],
      ['Identidad del anunciante / propietario validada', p.verificada],
      ['Disponibilidad confirmada (' + F.updatedLabel(p) + ')', true],
      ['Coherencia de fotografías, precios y medidas declaradas', p.verificada]
    ];

    page(`<main class="fi-wrap fi-ver"><a class="fi-back" href="MX-SCR-107.html?id=${encodeURIComponent(p.id)}">${ic('back', 16)} Volver a la ficha</a>
      <section class="fi-vhero">
        <div>
          <span class="fi-eyebrow">Confianza y transparencia MOVE IN</span>
          <h1>Verificación documental y MOVE IN SCORE</h1>
          <p>Separamos dos señales distintas para que decidas con claridad: el <b>checklist de verificación del expediente</b> (hechos comprobables) y el <b>MOVE IN SCORE</b> (métrica visual propuesta sobre 10 criterios).</p>
          <div class="fi-two fi-vcta"><a class="fi-btn fi-cta-red" href="MX-SCR-113.html?id=${encodeURIComponent(p.id)}">${ic('cal', 17)} Agendar visita</a><a class="fi-btn fi-line" href="MX-SCR-107.html?id=${encodeURIComponent(p.id)}">Volver a la propiedad</a></div>
        </div>
        <div class="fi-vsample">
          <img src="${photo(p, 0)}" alt="${esc(p.titulo)}">
          <div>
            <b>${esc(p.titulo)}</b> ${p.verificada ? F.checkBadge(18) : ''}
            <small>${esc(p.zona)} · ${fiMoney(p)}${p.tipo === 'renta' ? '/mes' : ''}</small>
            <span class="${p.verificada ? 'ok' : 'wait'}">${p.verificada ? 'Ficha verificada por MOVE IN' : 'Verificación en proceso'}</span>
          </div>
          ${ring(s, 112)}
        </div>
      </section>

      <section class="fi-sec fi-vcheck" aria-labelledby="fi-h-vcheck">
        <div class="fi-sec-hd"><h2 id="fi-h-vcheck">1. Evidencia de verificación del expediente</h2><span class="fi-vtag ${p.verificada ? 'ok' : 'wait'}">${p.verificada ? 'Expediente verificado' : 'Revisión pendiente'}</span></div>
        <ul class="fi-checklist">${checklist.map(c => `<li class="${c[1] ? 'is-ok' : 'is-wait'}"><span>${c[1] ? ic('check', 18) : ic('clock', 18)}</span><div><b>${c[0]}</b><small>${c[1] ? 'Validado en expediente de ejemplo · actualizado ' + F.updatedLabel(p) : 'Pendiente de confirmación documental por el equipo'}</small></div></li>`).join('')}</ul>
      </section>

      <section class="fi-ver3" aria-label="Distintivos de verificación">
        <article class="fi-vcard">${F.checkBadge(40)}<h3>Propiedad verificada</h3><p>El equipo revisó el expediente: identidad de quien publica, mandato vigente y datos clave.</p><ul><li>${ic('check', 16)} Mandato y titularidad revisados</li><li>${ic('check', 16)} Disponibilidad confirmada</li><li>${ic('check', 16)} Fotos y datos coherentes</li></ul></article>
        <article class="fi-vcard sel"><span class="fi-selbadge">MOVE IN SELECT ${ic('shield', 15)}</span><h3>MOVE IN Select</h3><p>Selección curada: propiedades verificadas con visita presencial del equipo y estándar editorial superior.</p><ul><li>${ic('check', 16)} Visita y registro fotográfico propio</li><li>${ic('check', 16)} Score de 90 o más</li><li>${ic('check', 16)} Acompañamiento prioritario</li></ul></article>
        <article class="fi-vcard"><span class="fi-nobadge">${ic('clock', 22)}</span><h3>Verificación en proceso</h3><p>La publicación sigue en revisión o aún falta documentación. Te lo indicamos abiertamente antes de agendar.</p><ul><li>${ic('info', 16)} Datos informados por el anunciante</li><li>${ic('info', 16)} Revisión documental pendiente</li></ul></article>
      </section>

      <section class="fi-sec fi-score" aria-labelledby="fi-h-score">
        <div class="fi-sec-hd"><h2 id="fi-h-score">2. MOVE IN SCORE · 10 criterios transparentes</h2><span class="fi-proto-badge">${ic('info', 13)} Métrica propuesta · referencia visual</span></div>
        <div class="fi-scoregrid">
          <aside class="fi-card fi-scoreside">${ring(s, 170)}<b>${F.scoreWord(s)}</b><small>Desglose ilustrativo para ${esc(p.titulo)}</small><div class="fi-scale"><span><i style="background:#FF3131"></i> 90–100 Excelente</span><span><i style="background:#f06b6b"></i> 80–89 Muy bueno</span><span><i style="background:#b8b8b8"></i> Menos de 80 Bueno</span></div></aside>
          <ul class="fi-factors">${fa.map(f => `<li><div><b>${f.n}</b><small>${f.d}</small></div><span class="fi-fbar"><i style="width:${f.v}%;background:${barTone(f.v)}"></i></span><strong class="fi-score-n">${f.v}</strong></li>`).join('')}</ul>
        </div>
      </section>

      <section class="fi-notice">${ic('info', 22)}<div><b>Diferencia entre verificación y MOVE IN SCORE</b><p>El distintivo de <b>Ficha verificada</b> refleja un checklist documental concreto. El <b>MOVE IN SCORE</b> es una métrica propuesta de referencia visual (no es un avalúo ni sustituye la revisión de tu notario o abogado). Los pesos y el cálculo final están sujetos a validación con MOVE IN.</p></div></section>
      <section class="fi-sec fi-faq"><h2>Preguntas frecuentes</h2>${[['¿El check significa que la propiedad no tiene riesgos?', 'No. Indica que el expediente fue revisado por el equipo. Antes de cerrar cualquier operación, tu notario o abogado hace su propia revisión.'], ['¿Cada cuánto se actualiza la verificación?', 'Se revalida cuando cambian los documentos, el precio o la disponibilidad, y de forma periódica con el anunciante.'], ['¿Puedo pedir más detalle de un criterio?', 'Sí. Tu Property Concierge te explica cada punto y qué documentos están disponibles.'], ['¿Quién decide qué es MOVE IN Select?', 'Un comité interno, con base en la visita presencial del equipo y el estándar de presentación.']].map(q => `<details><summary>${q[0]}${ic('d', 18)}</summary><p>${q[1]}</p></details>`).join('')}</section>
      <section class="fi-vend"><div><h2>¿Quieres confirmar algún detalle de esta propiedad?</h2><p>Tu Property Concierge te acompaña en la revisión documental y la visita.</p></div><a class="fi-btn fi-cta-red" href="MX-SCR-113.html?id=${encodeURIComponent(p.id)}">${ic('cal', 17)} Agendar visita</a><a class="fi-btn fi-line" href="MX-SCR-112.html?id=${encodeURIComponent(p.id)}">${ic('chat', 17)} Consultar concierge</a></section>
    </main>`, 'MX-SCR-127');
  }
  window.MXP['MX-SCR-115'] = compare; window.MXP['MX-SCR-116'] = favoritos; window.MXP['MX-SCR-127'] = verif;
})();
/* ===== fin Parte 4 =====*/
;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar
