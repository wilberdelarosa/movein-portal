#!/usr/bin/env python3
"""QA local para MOVE IN: HTML, CSS, assets, fuentes e inventario."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
import json, re, sys

ROOT = Path(__file__).resolve().parents[1]
MASTER = Path('/data/workspace/movein/fuentes/investigacion/inventario-maestro-pantallas.md')
errors = []
checked = 0

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
        self.ids = set()
        self.has_stylesheet = False
        self.inline_css = []
        self.in_style = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        if tag.lower() == 'style':
            self.in_style = True
        if tag.lower() == 'link' and 'stylesheet' in attrs.get('rel', '').lower().split():
            self.has_stylesheet = True
        for key in ('href', 'src'):
            if attrs.get(key):
                self.refs.append(attrs[key])
    def handle_endtag(self, tag):
        if tag.lower() == 'style':
            self.in_style = False
    def handle_data(self, data):
        if self.in_style:
            self.inline_css.append(data)

def css_balance_errors(text):
    """Detect unterminated comments/strings and unbalanced CSS delimiters."""
    stack = []
    quote = None
    escaped = False
    i = 0
    while i < len(text):
        ch = text[i]
        if quote:
            if escaped:
                escaped = False
            elif ch == '\\':
                escaped = True
            elif ch == quote:
                quote = None
            i += 1
            continue
        if text.startswith('/*', i):
            end = text.find('*/', i + 2)
            if end < 0:
                return [f'unterminated CSS comment at byte {i}']
            i = end + 2
            continue
        if ch in ('"', "'"):
            quote = ch
        elif ch in '{([':
            stack.append((ch, i))
        elif ch in '})]':
            pairs = {'}':'{', ')':'(', ']':'['}
            if not stack or stack[-1][0] != pairs[ch]:
                return [f'unmatched CSS closing {ch} at byte {i}']
            stack.pop()
        i += 1
    if quote:
        return ['unterminated CSS string']
    if stack:
        return [f'unclosed CSS {stack[-1][0]} at byte {stack[-1][1]}']
    return []

htmls = {p.resolve(): Links() for p in ROOT.rglob('*.html')}
for page, parser in htmls.items():
    parser.feed(page.read_text(encoding='utf-8'))
# GB-9: primera pasada recoge todos los IDs (incl. esquema.html) antes de validar fragmentos
for page, parser in htmls.items():
        if not parser.has_stylesheet:
            errors.append(f'{page.relative_to(ROOT)} no declara una hoja CSS externa')
        for i, inline in enumerate(parser.inline_css, 1):
            for issue in css_balance_errors(inline):
                errors.append(f'{page.relative_to(ROOT)} inline <style> #{i}: {issue}')
        for ref in parser.refs:
            url = urlparse(ref)
            if url.scheme or ref.startswith(('//', 'data:', 'javascript:')):
                continue
            local_path = unquote(url.path)
            target = (page.parent / local_path).resolve() if local_path else page
            checked += 1
            if not target.exists():
                errors.append(f'{page.relative_to(ROOT)} -> {ref} (no existe)')
                continue
            if url.fragment and target.suffix == '.html' and target in htmls:
                fragment = unquote(url.fragment)
                if fragment and fragment not in htmls[target].ids:
                    errors.append(f'{page.relative_to(ROOT)} -> {ref} (fragmento #{fragment} no existe en {target.relative_to(ROOT)})')

for css in ROOT.rglob('*.css'):
    text = css.read_text(encoding='utf-8')
    for issue in css_balance_errors(text):
        errors.append(f'{css.relative_to(ROOT)}: {issue}')
    for match in re.finditer(r'url\(["\']?([^"\')]+)|@import\s+["\']([^"\']+)', text):
        ref = next((x for x in match.groups() if x), '')
        url = urlparse(ref)
        if not ref or url.scheme or ref.startswith('//'):
            continue
        target = (css.parent / unquote(url.path)).resolve()
        checked += 1
        if not target.exists():
            errors.append(f'{css.relative_to(ROOT)} -> {ref} (no existe)')

try:
    properties = json.loads((ROOT / 'data/propiedades.json').read_text(encoding='utf-8'))
    inventory = json.loads((ROOT / 'inventario.yaml').read_text(encoding='utf-8'))
    tokens = json.loads((ROOT / 'tokens/tokens.json').read_text(encoding='utf-8'))
    json.loads((ROOT / 'manifest.webmanifest').read_text(encoding='utf-8'))
    json.loads((ROOT / 'pendientes.yaml').read_text(encoding='utf-8'))
    expected = set(re.findall(r'MX-SCR-\d{3}', MASTER.read_text(encoding='utf-8')))
    actual = [screen['id'] for screen in inventory]
    if len(actual) != len(set(actual)):
        errors.append('Inventario contiene IDs duplicados')
    if set(actual) != expected:
        errors.append(f'Inventario maestro difiere: faltan {sorted(expected-set(actual))}; sobran {sorted(set(actual)-expected)}')
    required = {'id','nombre','grupo','ruta','rol','proposito','componentes','estados','acciones','entidades','requisitos','alcance','referencia_cliente'}
    for screen in inventory:
        missing = required - set(screen)
        if missing:
            errors.append(f"{screen.get('id')} falta esquema {sorted(missing)}")
        if not (ROOT / 'pantallas' / f"{screen['id']}.html").exists():
            errors.append(f"Falta pantalla {screen['id']}")
    page_ids = {page.stem for page in (ROOT / 'pantallas').glob('*.html')}
    if page_ids != set(actual):
        errors.append(f'Páginas huérfanas/faltantes: {sorted(page_ids-set(actual))} / {sorted(set(actual)-page_ids)}')
    if len(properties['propiedades']) < 30:
        errors.append('Faltan datos de ejemplo México/República Dominicana')
    if not {'MX','DO'} <= {p.get('pais') for p in properties['propiedades']}:
        errors.append('Falta cobertura de país MX/DO')
    if not {'MXN','USD','DOP'} <= {p.get('moneda') for p in properties['propiedades']}:
        errors.append('Falta cobertura de moneda MXN/USD/DOP')
    token_css = (ROOT / 'assets/css/tokens.css').read_text(encoding='utf-8')
    for family, filename in [('Montserrat','Montserrat-Variable.ttf'), ('Inter','Inter-Variable.ttf')]:
        if not (ROOT / 'assets/fonts-oficiales' / filename).exists():
            errors.append(f'Falta fuente oficial {filename}')
        declaration = re.search(r'@font-face\s*\{[^}]*font-family\s*:\s*'+family+r'\s*;[^}]*\}', token_css, re.I)
        if not declaration or 'format("truetype")' not in declaration.group(0):
            errors.append(f'@font-face {family} no referencia su TTF oficial como truetype')
    if 'sin-permisos' not in (ROOT / 'index.html').read_text(encoding='utf-8'):
        errors.append('El selector del hub no expone el estado sin-permisos')
    for n in range(1, 6):
        if not (ROOT / f'assets/referencia/hi-{n}.png').exists():
            errors.append(f'Falta imagen oficial referencia {n}')
    for variant in ('color','blanco','negro'):
        if not (ROOT / f'assets/logo/MOVE-IN-redondeado-{variant}.svg').exists():
            errors.append(f'Falta logo oficial {variant}')
    checked += len(inventory) + len(properties['propiedades']) + 4
except Exception as exc:
    errors.append(f'JSON/inventario inválido: {exc}')

lines = [
    f'Referencias locales verificadas: {checked}',
    f'HTML comprobados con CSS: {len(htmls)}',
    f'Pantallas inventariadas: {len(inventory) if "inventory" in locals() else 0}',
    f'Propiedades ficticias: {len(properties["propiedades"]) if "properties" in locals() else 0}',
    f'Errores: {len(errors)}',
] + (errors or ['OK · enlaces, estilos, CSS, fuentes, esquema, IDs y JSON válidos'])
output = '\n'.join(lines) + '\n'
(ROOT / 'tools/check_links.txt').write_text(output, encoding='utf-8')
print(output, end='')
sys.exit(1 if errors else 0)
