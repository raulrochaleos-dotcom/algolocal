# Referencia — Vercel, SSR y Edge (2026-11-27)

## Diagnóstico del sitio

- Es un sitio **100 % estático**: HTML, CSS y JS vanilla, sin `package.json`, sin `api/` y sin middleware. **No hay SSR**, así que no puede haber errores de runtime del servidor.
- **GSAP no se usa hoy.** Las animaciones (`.reveal`) son CSS más IntersectionObserver, y corren solo en el navegador.

## Qué se agregó

| Archivo | Para qué |
|---|---|
| `vercel.json` | Preset "Other" (`framework: null`), sin instalación (`installCommand: ""`), sirve la raíz (`outputDirectory: "."`), URLs limpias, sin barra final, redirección de `/index.html` a `/`, caché de 7 días para `/assets/` y headers básicos de seguridad. El `buildCommand` corre el verificador. |
| `.vercelignore` | No publica `docs/`, `AGENTS.md`, `CLAUDE.md`, `README.md` ni `.claude/`. |
| `scripts/check-deploy-safety.sh` | Detiene el deploy si aparece `api/`, `middleware.*`/`proxy.*`, `runtime: 'edge'`, un framework con SSR o código GSAP fuera de `assets/js/`. Se probó con casos que deben fallar. |
| `.claude/skills/vercel-static-safe/SKILL.md` | Skill del proyecto con las reglas para GSAP sin SSR y sin Edge. |

## Fuentes

- Vercel: *Static Configuration with vercel.json* (`framework: null` = Other; `installCommand: ""` se salta la instalación; `cleanUrls`, `trailingSlash`, `redirects`, `headers`).
- Vercel: *Edge Runtime* (se recomienda migrar de Edge a Node.js; desde Next.js 16.3 `runtime = 'edge'` no se soporta; Routing Middleware usa Edge por defecto).
- Vercel: *Exclude Files from Deployments with .vercelignore*.
- GreenSock: `greensock/gsap-skills`, en `gsap-react`: "GSAP runs in the browser. Do not call gsap or ScrollTrigger during SSR."

## Por verificar tras el primer deploy

- Que `404.html` se sirva en las rutas inexistentes.
- Que `/docs/` y `/AGENTS.md` respondan 404.
- Configurar la redirección `www → algolocal.mx` desde *Domains* en Vercel.
