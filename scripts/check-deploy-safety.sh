#!/usr/bin/env bash
# ============================================================================
# check-deploy-safety.sh — Revisa que el sitio siga siendo 100 % estático.
#
# Vercel lo corre como "Build Command" (ver vercel.json). Si encuentra algo
# que convertiría el sitio en SSR, en funciones o en Edge, falla el deploy
# ANTES de publicar, con un mensaje claro.
#
# Uso local:  bash scripts/check-deploy-safety.sh
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")/.."

fail=0
err() { echo "✖ $1"; fail=1; }
ok()  { echo "✔ $1"; }

# 1. Nada de funciones de servidor ni middleware (Vercel los detecta por carpeta/archivo).
for p in api middleware.js middleware.ts middleware.mjs proxy.js proxy.ts; do
  if [ -e "$p" ]; then err "Existe '$p': Vercel lo desplegaría como función/middleware (Edge por defecto en middleware)."; fi
done
[ "$fail" -eq 0 ] && ok "Sin /api ni middleware."

# 2. Nadie declara runtime edge.
if grep -RInE "runtime\s*[:=]\s*['\"]edge['\"]" --include='*.js' --include='*.mjs' --include='*.ts' --include='*.json' . 2>/dev/null | grep -v '^./scripts/check-deploy-safety.sh' | grep -v '^./node_modules/'; then
  err "Se declaró runtime 'edge'. Quítalo: Node.js es el runtime por defecto y el recomendado."
else
  ok "Sin runtime edge declarado."
fi

# 3. Sin framework con SSR (si aparece package.json con next/nuxt/sveltekit/astro SSR, hay que revisar).
if [ -f package.json ] && grep -qE '"(next|nuxt|@sveltejs/kit|astro|@remix-run/[a-z-]+)"' package.json; then
  err "package.json incluye un framework con SSR. Revisa .claude/skills/vercel-static-safe/SKILL.md antes de desplegar."
else
  ok "Sin framework SSR."
fi

# 4. GSAP solo en el navegador: si se usa, debe ir dentro de assets/js (cliente) y no en archivos de servidor.
if grep -RIlE "gsap|ScrollTrigger" --include='*.js' --include='*.mjs' --include='*.ts' . 2>/dev/null \
   | grep -vE '^\./(assets/js|node_modules|scripts)/' | grep -q .; then
  err "Hay código GSAP fuera de assets/js/. GSAP necesita el DOM: solo se ejecuta en el navegador."
else
  ok "GSAP (si existe) solo en código de cliente."
fi

# 5. Archivos esenciales presentes.
for f in index.html 404.html robots.txt sitemap.xml; do
  [ -f "$f" ] || err "Falta $f"
done
[ "$fail" -eq 0 ] && ok "Archivos esenciales presentes."

if [ "$fail" -ne 0 ]; then
  echo; echo "Deploy detenido: corrige lo marcado con ✖."; exit 1
fi
echo; echo "Sitio estático y seguro para Vercel."
