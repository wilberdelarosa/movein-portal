#!/bin/bash
# Uso: tools/commit.sh <area> "<mensaje>" <archivos...>  · valida con un modelo pequeño y hace commit con bloqueo
set -e; A=$1; MSG=$2; shift 2; cd "$(dirname "$0")/.."
python3 tools/check_links.py | tail -1
D=$(git diff HEAD -- "$@" | head -c 60000)
[ -z "$D" ] && D=$(for f in "$@"; do echo "== $f"; head -c 8000 "$f"; done)
V=$(printf '%s' "$D" | timeout 300 ~/.local/bin/claude -p --model haiku "Eres validador. Revisa este cambio de un prototipo HTML/JS/CSS (marca MOVE IN: rojo #FF3131 acentos, negro, blanco, Montserrat/Inter). Busca SOLO problemas bloqueantes: errores de sintaxis JS evidentes, rutas rotas, datos personales reales (nombres, teléfonos, correos reales), fotos de assets/fotos/reales usadas por defecto (solo con ?fotos=reales), texto lorem ipsum. Responde en la PRIMERA línea exactamente APRUEBA o RECHAZA, y luego una lista breve." 2>&1 || echo "SIN-VALIDADOR (sin cuota o error)")
echo "$V" | head -15
echo "$V" | head -1 | grep -q "^APRUEBA" || { echo "VALIDACION NO SUPERADA O VALIDADOR SIN CUOTA: no se hace commit"; exit 2; }
exec 9>/tmp/movein-git.lock; flock 9
git add -- "$@" && git commit -qm "$MSG" -m "Validado: $(echo "$V" | head -1)" && git log --oneline | head -1
