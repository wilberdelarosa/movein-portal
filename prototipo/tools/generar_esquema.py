#!/usr/bin/env python3
"""Genera el esquema de interfaz de las 104 pantallas de MOVE IN.

Uso:  python3 tools/generar_esquema.py [--rapido] [--sin-estados]

1. Sirve el prototipo en local y abre cada pantalla en Chromium sin cabeza (1440 y 390 px, y cada ?estado=)
   con ?esquema=1. La sonda de assets/js/areas/esquema.js mide regiones, enlaces, componentes y estados
   del DOM real renderizado.
2. Cruza esos datos con inventario.yaml (rol, grupo, componentes, estados, acciones declaradas).
3. Escribe  esquema.html · docs/ESQUEMA-INTERFAZ.md · docs/esquema-data.json · flujos.html.

Si g3.js (compartido, de otra área) no pasa `node --check`, se sirve con un parche en memoria solo para medir;
el archivo en disco no se toca (se avisa en el informe).
"""
import json, re, subprocess, sys, html, glob, threading, http.server, socketserver, functools, os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INV = json.loads((ROOT / 'inventario.yaml').read_text())
BY = {p['id']: p for p in INV}
STATES = ['normal', 'carga', 'vacio', 'error', 'sin-permisos', 'offline']
ESC = html.escape
ARGS = set(sys.argv[1:])

# ───────────── servidor local (con parche en memoria de g3.js si está roto) ─────────────
PATCH_NOTE = []
def g3_patch(data: bytes) -> bytes:
    t = data.decode('utf-8').split('\n')
    if len(t) > 223 and t[223].rstrip().endswith('])});'):
        t[223] = t[223].rstrip()[:-4] + '])}});'
    return '\n'.join(t).encode('utf-8')

def g3_roto() -> bool:
    return subprocess.run(['node', '--check', str(ROOT / 'assets/js/grupos/g3.js')], capture_output=True).returncode != 0

class H(http.server.SimpleHTTPRequestHandler):
    patch = False
    def log_message(self, *a): pass
    def do_GET(self):
        if self.patch and self.path.split('?')[0].endswith('/grupos/g3.js'):
            d = g3_patch((ROOT / 'assets/js/grupos/g3.js').read_bytes())
            self.send_response(200); self.send_header('Content-Type', 'text/javascript'); self.send_header('Content-Length', str(len(d))); self.end_headers(); self.wfile.write(d); return
        return super().do_GET()

def serve():
    H.patch = g3_roto()
    if H.patch: PATCH_NOTE.append('assets/js/grupos/g3.js (compartido) tiene un `}` faltante en la línea 224; se midió con parche en memoria.')
    handler = functools.partial(H, directory=str(ROOT))
    class S(socketserver.ThreadingMixIn, http.server.HTTPServer): daemon_threads = True
    srv = S(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, srv.server_address[1]

CHROME = (glob.glob(os.path.expanduser('~/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell')) + glob.glob('/data/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell'))[0]

def probe(port, sid, w, state):
    h = 900 if w > 600 else 844
    url = f'http://127.0.0.1:{port}/pantallas/{sid}.html?esquema=1&notas=0' + ('' if state == 'normal' else f'&estado={state}')
    for _ in range(2):
        try:
            out = subprocess.run([CHROME, '--no-sandbox', '--disable-gpu', f'--window-size={w},{h}', '--virtual-time-budget=6000', '--dump-dom', url],
                                 capture_output=True, timeout=60).stdout.decode('utf-8', 'replace')
        except subprocess.TimeoutExpired:
            continue
        m = re.search(r'<script type="application/json" id="esquema-data">(.*?)</script>', out, re.S)
        if m:
            return json.loads(html.unescape(m.group(1)) if '&quot;' in m.group(1) else m.group(1))
    return None

def crawl():
    srv, port = serve()
    jobs = []
    for p in INV:
        jobs += [(p['id'], 1440, 'normal'), (p['id'], 390, 'normal')]
        if '--sin-estados' not in ARGS:
            jobs += [(p['id'], 1440, s) for s in STATES[1:]]
    with ThreadPoolExecutor(8) as ex:
        res = list(ex.map(lambda j: probe(port, *j), jobs))
    srv.shutdown()
    data = {}
    for j, r in zip(jobs, res):
        data.setdefault(j[0], {})[f'{j[2]}@{j[1]}' if j[2] == 'normal' else j[2]] = r
    return data

# ───────────── análisis ─────────────
COMP_ID = {}
def load_comp_ids():
    s = (ROOT / 'componentes.html').read_text()
    ids = set(re.findall(r'id="([^"]+)"', s))
    alias = {'Navbar pública': 'Navbar pública', 'Sidebar': 'Sidebar cliente', 'Sidebar CMS': 'Sidebar CMS', 'Topbar': 'Topbar CMS', 'Card': 'Tarjeta de propiedad',
             'PropertyCard': 'PropertyCard', 'FilterChips': 'Chips de filtro', 'SearchBar': 'SearchBar píldora', 'MapPricePin': 'MapPricePin', 'MapCluster': 'MapCluster',
             'Dialog': 'Modal/Dialog', 'StatusBadge': 'Badge', 'CountryCurrencySelector': 'Selector país/moneda', 'MoveInSelectBadge': 'MoveInSelectBadge',
             'MoveInScore': 'MoveInScore', 'VerificationCheck': 'Check de verificación', 'DrawArea': 'Dibujar área', 'MapListToggle': 'Fallback lista de mapa',
             'BottomSheet': 'Bottom sheet móvil', 'DataTable': 'DataTable', 'Tabs': 'Tabs'}
    return ids, alias
CIDS, CALIAS = load_comp_ids()
def comp_link(name):
    t = CALIAS.get(name, name)
    return f'componentes.html#{t}' if t in CIDS else 'componentes.html'

def region_set(d):
    return [b['r'] for b in (d or {}).get('boxes', [])]

def analizar(data):
    A = {}
    for sid, p in BY.items():
        D = data.get(sid, {})
        dn, mb = D.get('normal@1440'), D.get('normal@390')
        a = {'id': sid, 'desk': dn, 'mob': mb, 'estados': {}}
        base = (dn or {}).get('txt', 0), (dn or {}).get('h1', '')
        for s in STATES:
            r = D.get(s) if s != 'normal' else dn
            if not r: a['estados'][s] = {'ok': False, 'nota': 'sin datos'}; continue
            if s == 'normal': a['estados'][s] = {'ok': True, 'nota': r['h1'] or r['title'], 'skel': r['skel']}; continue
            dif = (r['txt'], r['h1']) != base or (s == 'carga' and r['skel'])
            a['estados'][s] = {'ok': bool(dif and r['txt'] > 0), 'nota': r['h1'] or '(sin título)', 'skel': r['skel']}
        # enlaces salientes
        out = []
        seen = set()
        for l in (dn or {}).get('links', []) + [x for x in (mb or {}).get('links', []) if x not in (dn or {}).get('links', [])]:
            k = (l['t'], l['d'], l['l'])
            if k in seen: continue
            seen.add(k); out.append(l)
        a['links'] = out
        a['sal_nav'] = sorted({l['d'] for l in out if l['t'] == 'nav' and l['z'] == 'c' and l['d'] != sid})
        a['sal_menu'] = sorted({l['d'] for l in out if l['t'] == 'nav' and l['z'] in 'sg' and l['d'] != sid})
        a['modales'] = sorted({l['d'] for l in out if l['t'] == 'modal'})
        a['comps'] = sorted({c[0] for c in (dn or {}).get('comps', [])} | set(p['componentes']))
        A[sid] = a
    entra = {k: set() for k in BY}
    for sid, a in A.items():
        for d in a['sal_nav']:
            if d in entra: entra[d].add(sid)
    menu_in = {k: set() for k in BY}
    for sid, a in A.items():
        for d in a['sal_menu']:
            if d in menu_in: menu_in[d].add(sid)
    for sid, a in A.items():
        a['entra'] = sorted(entra[sid]); a['entra_menu'] = sorted(menu_in[sid])
    return A

def short(sid):
    return sid.replace('MX-SCR-', '')
def nombre(sid):
    n = BY.get(sid, {}).get('nombre', sid)
    return re.sub(r'\s*\(.*', '', n)[:60]
def sl(sid):
    return f'<a class="esq-id" href="pantallas/{sid}.html" title="{ESC(BY.get(sid, {}).get("nombre", ""))}">{short(sid)}</a>'
def ls(ids, lim=14):
    if not ids: return '<span class="esq-muted">—</span>'
    x = ids[:lim]
    return ' '.join(sl(i) for i in x) + (f' <span class="esq-muted">+{len(ids)-lim}</span>' if len(ids) > lim else '')

REG_LABEL = {'header': 'Header', 'sidebar': 'Sidebar', 'contenido': 'Contenido', 'panel': 'Panel', 'footer': 'Footer', 'bottom': 'Bottom bar'}
def diagram(d, kind):
    if not d: return '<div class="esq-diag esq-diag-none">sin datos</div>'
    W, Hh = d['w'] or (1440 if kind == 'd' else 390), d['h']
    cap = 1.35 if kind == 'd' else 2.1
    hh = min(Hh, int(W * cap))
    boxes = d['boxes'] or [{'r': 'contenido', 'x': 0, 'y': 0, 'w': W, 'h': Hh, 't': 'div', 'c': ''}]
    if not any(b['r'] == 'contenido' for b in boxes):
        boxes = boxes + [{'r': 'contenido', 'x': 0, 'y': 0, 'w': W, 'h': Hh, 't': 'div', 'c': 'auto', 'fondo': 1}]
    out = [f'<div class="esq-diag esq-diag-{kind}" style="aspect-ratio:{W}/{hh}">']
    order = {'contenido': 0, 'panel': 1, 'sidebar': 2, 'footer': 2, 'header': 3, 'bottom': 3}
    for b in sorted(boxes, key=lambda b: (order.get(b['r'], 1), -b['w'] * b['h'])):
        if b['y'] >= hh: continue
        top = b['y'] / hh * 100; hgt = min(b['h'], hh - b['y']) / hh * 100; left = b['x'] / W * 100; wid = min(b['w'], W - b['x']) / W * 100
        if wid < 0.5 or hgt < 0.4: continue
        lab = f'{REG_LABEL[b["r"]]} · {b["t"]}{("." + b["c"]) if b["c"] and b["c"] != "auto" else ""}'
        out.append(f'<i class="esq-box esq-r-{b["r"]}" style="left:{left:.2f}%;top:{top:.2f}%;width:{wid:.2f}%;height:{hgt:.2f}%"><em>{ESC(REG_LABEL[b["r"]])}</em><span>{ESC(lab)}</span></i>')
    out.append('</div>')
    return ''.join(out)

def regiones_txt(d):
    if not d or not d['boxes']: return 'contenido único'
    seen = []
    for b in d['boxes']:
        if b['r'] not in seen: seen.append(b['r'])
    return ' + '.join(REG_LABEL[r].lower() for r in seen)

LABEL_T = {'nav': 'Navega', 'modal': 'Abre modal', 'toast': 'Toast', 'form': 'Formulario', 'tab': 'Pestaña', 'accion': 'Acción', 'externo': 'Enlace externo', 'otro': 'Enlace'}
def acciones_html(a):
    rows = []
    for l in a['links']:
        if l['t'] == 'nav' and l['z'] != 'c': continue
        if not l['l'] and l['t'] != 'form': continue
        if l['t'] == 'nav':
            dest = f'{sl(l["d"])} <span class="esq-muted">{ESC(nombre(l["d"]))}</span>'
        else:
            dest = f'<span class="esq-muted">{ESC(l["d"][:42])}</span>'
        rows.append(f'<tr><td>{ESC(l["l"][:48]) or "—"}</td><td><span class="esq-tag esq-t-{l["t"]}">{LABEL_T.get(l["t"], l["t"])}</span></td><td>{dest}</td></tr>')
    if not rows: return '<p class="esq-muted">Sin acciones de contenido detectadas (la navegación global se resume arriba).</p>'
    return f'<table class="esq-tbl"><thead><tr><th>Acción / enlace</th><th>Tipo</th><th>Destino</th></tr></thead><tbody>{"".join(rows[:40])}</tbody></table>' + (f'<p class="esq-muted">+{len(rows)-40} más</p>' if len(rows) > 40 else '')

def estados_html(a):
    out = []
    for s in STATES:
        e = a['estados'][s]
        cls = 'ok' if e['ok'] else 'no'
        out.append(f'<li class="esq-st-{cls}" title="{ESC(e["nota"])}"><a href="pantallas/{a["id"]}.html?estado={s}">{s}</a><small>{ESC(e["nota"][:34])}</small></li>')
    return f'<ul class="esq-states">{"".join(out)}</ul>'

def card(a):
    p = BY[a['id']]; sid = a['id']
    ent = a['entra']; entm = a['entra_menu']
    comp = ' '.join(f'<a class="esq-comp" href="{comp_link(c)}">{ESC(c)}</a>' for c in a['comps'])
    n_ok = sum(1 for s in STATES if a['estados'][s]['ok'])
    ref = ' · <span class="esq-ref">ref. cliente: %s</span>' % ESC(str(p['referencia_cliente'])) if p.get('referencia_cliente') else ''
    pen = ' <span class="esq-tag esq-t-pen">PEN</span>' if p.get('referenciaFueraAnexoI') else ''
    return f'''<article class="esq-card" id="{sid}" data-g="{ESC(p["grupo"][:1])}" data-rol="{ESC(p["rol"])}" data-q="{ESC((sid + " " + p["nombre"] + " " + p["rol"]).lower())}" data-st="{n_ok}">
<header class="esq-ch"><div><a class="esq-sid" href="pantallas/{sid}.html">{sid}</a><h3>{ESC(p["nombre"])}{pen}</h3>
<p class="esq-meta"><b>Rol:</b> {ESC(p["rol"])} · <b>Grupo:</b> {ESC(p["grupo"])} · <b>Alcance:</b> {ESC(p["alcance"])}{ref}</p></div>
<div class="esq-open"><a class="btn btn-sm btn-primary" href="pantallas/{sid}.html">Abrir</a> <a class="btn btn-sm btn-outline" href="pantallas/{sid}.html?esquema=1">Sonda</a></div></header>
<div class="esq-body"><div class="esq-diags"><figure>{diagram(a["desk"], "d")}<figcaption>Escritorio 1440 · {regiones_txt(a["desk"])}</figcaption></figure>
<figure>{diagram(a["mob"], "m")}<figcaption>Móvil 390 · {regiones_txt(a["mob"])}</figcaption></figure></div>
<div class="esq-info">
<h4>Navegación</h4>
<dl><dt>Se llega desde</dt><dd>{ls(ent)}{(" <span class='esq-muted'>· menú/global:</span> " + ls(entm, 6)) if entm and len(entm) < 40 else (" <span class='esq-muted'>· menú global (" + str(len(entm)) + " pantallas)</span>" if entm else "")}</dd>
<dt>Lleva a</dt><dd>{ls(a["sal_nav"])}</dd>
<dt>Menú / global</dt><dd>{ls(a["sal_menu"], 8)}</dd>
<dt>Modales / drawers</dt><dd>{(" ".join("<code>%s</code>" % ESC(m) for m in a["modales"])) or '<span class="esq-muted">—</span>'}</dd></dl>
<h4>Componentes</h4><p class="esq-comps">{comp}</p>
<h4>Estados <small>({n_ok}/6 distintos al normal)</small></h4>{estados_html(a)}
<details><summary>Acciones y destinos ({sum(1 for l in a["links"] if not (l["t"] == "nav" and l["z"] != "c") and l["l"])})</summary>{acciones_html(a)}</details>
</div></div></article>'''

GROUPS = sorted({p['grupo'] for p in INV})
def build_html(A):
    gn = {g[:1]: g for g in GROUPS}
    roles = sorted({p['rol'] for p in INV})
    tot_ok = sum(1 for a in A.values() if all(a['estados'][s]['ok'] for s in STATES))
    cards = '\n'.join(card(A[p['id']]) for p in INV)
    idx = ''.join(f'<a href="#{p["id"]}" data-g="{p["grupo"][:1]}">{short(p["id"])}</a>' for p in INV)
    nota = ''.join(f'<p class="esq-warn">⚠ {ESC(n)}</p>' for n in PATCH_NOTE)
    return f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Esquema de interfaz · MOVE IN</title>
<link rel="stylesheet" href="assets/css/tokens.css"><link rel="stylesheet" href="assets/css/components.css"><link rel="stylesheet" href="assets/css/areas/esquema.css"></head>
<body class="esq-page"><header class="topnav"><a href="index.html"><img class="brand-logo" src="assets/logo/MOVE-IN-redondeado-color.svg" alt="MOVE IN"></a><span class="badge">Esquema de interfaz</span><nav class="navright"><a href="index.html">Hub</a><a href="flujos.html">Flujos</a><a href="componentes.html">Componentes</a><a href="handoff.html">Handoff</a></nav></header>
<main class="esq-wrap"><div class="eyebrow">Esquema de interfaz · {len(INV)} pantallas</div><h1>Layout, navegación, componentes y estados de cada pantalla</h1>
<p class="esq-lead">Generado automáticamente (<code>tools/generar_esquema.py</code>) midiendo el DOM real de cada pantalla en escritorio 1440 y móvil 390 y cruzándolo con <code>inventario.yaml</code>. Los diagramas muestran las regiones reales; «Se llega desde» y «Lleva a» salen de los enlaces del contenido.</p>
{nota}
<div class="esq-legend">{"".join(f'<span><i class="esq-box esq-r-{k}"></i>{v}</span>' for k, v in REG_LABEL.items())}</div>
<div class="esq-tools"><input id="esq-q" type="search" placeholder="Buscar por ID, nombre o rol…" aria-label="Buscar pantalla"><select id="esq-g" aria-label="Grupo"><option value="">Todos los grupos</option>{"".join(f'<option value="{k}">{ESC(v)}</option>' for k, v in sorted(gn.items()))}</select><select id="esq-r" aria-label="Rol"><option value="">Todos los roles</option>{"".join(f'<option>{ESC(r)}</option>' for r in roles)}</select><label class="esq-chk"><input type="checkbox" id="esq-inc"> Solo con estados incompletos</label><span id="esq-n" class="esq-muted"></span></div>
<nav class="esq-index" aria-label="Índice">{idx}</nav>
<p class="esq-muted">Pantallas con los 6 estados diferenciados: <b>{tot_ok}/{len(INV)}</b>.</p>
<section class="esq-list">{cards}</section></main>
<script>
(function(){{var q=document.getElementById('esq-q'),g=document.getElementById('esq-g'),r=document.getElementById('esq-r'),inc=document.getElementById('esq-inc'),n=document.getElementById('esq-n'),cs=[].slice.call(document.querySelectorAll('.esq-card')),ix=[].slice.call(document.querySelectorAll('.esq-index a'));
function f(){{var t=q.value.toLowerCase(),c=0;cs.forEach(function(e,i){{var ok=(!t||e.dataset.q.indexOf(t)>-1)&&(!g.value||e.dataset.g===g.value)&&(!r.value||e.dataset.rol===r.value)&&(!inc.checked||+e.dataset.st<6);e.hidden=!ok;ix[i].hidden=!ok;if(ok)c++}});n.textContent=c+' de '+cs.length+' pantallas'}}
[q,g,r,inc].forEach(function(e){{e.addEventListener('input',f)}});f()}})();
</script></body></html>'''

# ───────────── Markdown ─────────────
def md_ids(ids, lim=12):
    if not ids: return '—'
    return ', '.join(short(i) for i in ids[:lim]) + (f' (+{len(ids)-lim})' if len(ids) > lim else '')
def build_md(A):
    L = ['# Esquema de interfaz · MOVE IN', '',
         f'Generado con `python3 tools/generar_esquema.py` sobre las {len(INV)} pantallas (DOM real a 1440 y 390 px + `inventario.yaml`).',
         'Versión visual con diagramas de cajas y enlaces: [`esquema.html`](../esquema.html). Componentes: [`componentes.html`](../componentes.html).', '']
    for n in PATCH_NOTE: L += [f'> ⚠ {n}', '']
    L += ['Regiones: header · sidebar · contenido · panel · footer · bottom bar. «Entra desde» = pantallas cuyo contenido enlaza aquí; «Sale a» = enlaces del contenido; «Menú» = enlaces de header/sidebar/footer.', '']
    for g in GROUPS:
        L += [f'## {g}', '']
        for p in [x for x in INV if x['grupo'] == g]:
            a = A[p['id']]
            ok = [s for s in STATES if a['estados'][s]['ok']]
            L += [f'### {p["id"]} · {p["nombre"]}', '',
                  f'- **Rol:** {p["rol"]} · **Alcance:** {p["alcance"]}',
                  f'- **Layout escritorio:** {regiones_txt(a["desk"])} · **móvil:** {regiones_txt(a["mob"])}',
                  f'- **Entra desde:** {md_ids(a["entra"])}' + (f' · menú/global: {md_ids(a["entra_menu"], 6)}' if a['entra_menu'] and len(a['entra_menu']) < 40 else (f' · menú global ({len(a["entra_menu"])})' if a['entra_menu'] else '')),
                  f'- **Sale a:** {md_ids(a["sal_nav"])} · **menú:** {md_ids(a["sal_menu"], 8)}',
                  f'- **Modales:** {", ".join(a["modales"]) or "—"}',
                  f'- **Componentes:** {", ".join(a["comps"])}',
                  f'- **Estados diferenciados ({len(ok)}/6):** {", ".join(ok) or "ninguno"}' + ('' if len(ok) == 6 else f' · pendientes: {", ".join(s for s in STATES if s not in ok)}'), '']
    return '\n'.join(L)

# ───────────── flujos.html ─────────────
FLUJOS = [
    ('Explorar → ficha → interés', 'Visitante · comprador/arrendatario', ['MX-SCR-101', 'MX-SCR-103', 'MX-SCR-107', 'MX-SCR-112', 'MX-SCR-616'], 'El interés crea un lead que se sincroniza con HubSpot.'),
    ('Agendar visita → confirmación', 'Interesado', ['MX-SCR-107', 'MX-SCR-113', 'MX-SCR-114', 'MX-SCR-702', 'MX-SCR-502'], 'Correo de confirmación y agenda del asesor.'),
    ('Guardar y comparar', 'Interesado con cuenta', ['MX-SCR-103', 'MX-SCR-116', 'MX-SCR-107', 'MX-SCR-302', 'MX-SCR-303'], 'Favoritos, colecciones y comparador.'),
    ('Mi Journey → Concierge', 'Cliente', ['MX-SCR-301', 'MX-SCR-307', 'MX-SCR-308', 'MX-SCR-113'], 'Próximo paso, mensajes y visita.'),
    ('Registro / acceso', 'Visitante', ['MX-SCR-201', 'MX-SCR-202', 'MX-SCR-706', 'MX-SCR-301'], 'Alta, recuperación de contraseña y primer acceso.'),
    ('Publicar propiedad', 'Propietario', ['MX-SCR-119', 'MX-SCR-402', 'MX-SCR-610', 'MX-SCR-611', 'MX-SCR-603', 'MX-SCR-612', 'MX-SCR-405'], 'Solicitud, revisión, publicación y mandato.'),
    ('CMS: borrador → publicado → SEO', 'Editor / administrador', ['MX-SCR-603', 'MX-SCR-604', 'MX-SCR-605', 'MX-SCR-624', 'MX-SCR-623'], 'Edición multi-idioma y publicación.'),
    ('Asesor: lead → visita', 'Asesor / concierge', ['MX-SCR-501', 'MX-SCR-503', 'MX-SCR-504', 'MX-SCR-502'], 'Bandeja de leads, mensajes y agenda.'),
    ('Sincronización HubSpot', 'Administrador', ['MX-SCR-616', 'MX-SCR-617', 'MX-SCR-614'], 'Errores de sincronización y reintento.'),
    ('Legal y privacidad', 'Visitante', ['MX-SCR-120', 'MX-SCR-121', 'MX-SCR-122', 'MX-SCR-123', 'MX-SCR-125'], 'Institucional, ayuda, aviso de privacidad y derechos ARCO.'),
    ('Correos transaccionales', 'Sistema', ['MX-SCR-701', 'MX-SCR-702', 'MX-SCR-703', 'MX-SCR-704', 'MX-SCR-705', 'MX-SCR-706', 'MX-SCR-707'], 'Los siete correos del sistema con sus disparadores.'),
]
def build_flujos(A):
    secs = []
    for t, rol, ids, nota in FLUJOS:
        ids = [i for i in ids if i in BY]
        steps = []
        for k, i in enumerate(ids):
            a = A[i]
            nxt = ids[k + 1] if k + 1 < len(ids) else None
            real = nxt in a['sal_nav'] or nxt in a['sal_menu'] if nxt else None
            arrow = '' if nxt is None else f'<span class="fx-arrow{"" if real else " fx-soft"}" title="{"Enlace directo en la pantalla" if real else "Paso conceptual del flujo (sin enlace directo)"}">→</span>'
            steps.append(f'<a class="fx-step" href="pantallas/{i}.html"><span class="fx-thumb"><iframe loading="lazy" tabindex="-1" aria-hidden="true" src="pantallas/{i}.html?captura=1" title="{ESC(nombre(i))}"></iframe></span><small>{i} · paso {k+1}</small><b>{ESC(nombre(i))}</b></a>{arrow}')
        secs.append(f'<section class="fx-flow"><header><h2>{ESC(t)}</h2><p><b>{ESC(rol)}</b> · {ESC(nota)}</p></header><div class="fx-row">{"".join(steps)}</div><p class="fx-links">Esquema: {" ".join(f"<a href=esquema.html#{i}>{short(i)}</a>" for i in ids)}</p></section>')
    return f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><script src="assets/js/capture.js"></script><meta name="viewport" content="width=device-width,initial-scale=1"><title>Flujos de usuario · MOVE IN</title>
<link rel="stylesheet" href="assets/css/tokens.css"><link rel="stylesheet" href="assets/css/components.css"><link rel="stylesheet" href="assets/css/areas/esquema.css"></head>
<body class="esq-page"><header class="topnav"><a href="index.html"><img class="brand-logo" src="assets/logo/MOVE-IN-redondeado-color.svg" alt="MOVE IN"></a><span class="badge">Flujos de usuario</span><nav class="navright"><a href="index.html">Hub</a><a href="esquema.html">Esquema de interfaz</a><a href="handoff.html">Handoff</a></nav></header>
<main class="esq-wrap"><div class="eyebrow">4 · Flujos de usuario navegables</div><h1>Recorridos de punta a punta</h1>
<p class="esq-lead">Cada paso es una miniatura viva de la pantalla real (clic para abrirla). La flecha sólida indica un enlace directo en la pantalla; la tenue, un paso conceptual del recorrido. El detalle de layout y navegación de las {len(INV)} pantallas está en el <a href="esquema.html">esquema de interfaz</a>.</p>
{"".join(secs)}
<section class="fx-flow"><header><h2>Todas las pantallas por grupo</h2></header>{"".join(f'<h3 class="fx-g">{ESC(g)}</h3><div class="fx-chips">' + "".join(f'<a class="esq-id" href="pantallas/{p["id"]}.html" title="{ESC(p["nombre"])}">{short(p["id"])}</a>' for p in INV if p["grupo"] == g) + '</div>' for g in GROUPS)}</section></main></body></html>'''

def main():
    data = crawl()
    miss = [f'{k}:{v}' for k, d in data.items() for v, r in d.items() if r is None]
    A = analizar(data)
    (ROOT / 'docs/esquema-data.json').write_text(json.dumps({k: {'estados': a['estados'], 'entra': a['entra'], 'sal_nav': a['sal_nav'], 'sal_menu': a['sal_menu'], 'modales': a['modales'], 'comps': a['comps']} for k, a in A.items()}, ensure_ascii=False, indent=1))
    (ROOT / 'esquema.html').write_text(build_html(A))
    (ROOT / 'docs/ESQUEMA-INTERFAZ.md').write_text(build_md(A))
    (ROOT / 'flujos.html').write_text(build_flujos(A))
    ok6 = sum(1 for a in A.values() if all(a['estados'][s]['ok'] for s in STATES))
    print(f'OK · {len(A)} pantallas · 6 estados distintos en {ok6} · sondas fallidas: {len(miss)} {miss[:8]}')
    for n in PATCH_NOTE: print('AVISO', n)

if __name__ == '__main__':
    main()
