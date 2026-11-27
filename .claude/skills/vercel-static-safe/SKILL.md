---
name: vercel-static-safe
description: Úsala antes de desplegar en Vercel, agregar GSAP/animaciones, crear /api o middleware, o meter un framework (Next, Nuxt, Astro). Evita errores de SSR ("window is not defined") y que algo corra como Edge Function.
---

# vercel-static-safe

Guía para desplegar en Vercel sin errores de runtime por SSR y sin Edge Functions, sobre todo cuando se usa GSAP.

## 1. Primero, diagnostica qué tipo de proyecto es

Revisa la raíz del repo antes de proponer cualquier cambio:

| Señal | Qué significa |
|---|---|
| Solo `index.html`, `assets/`, sin `package.json` | **Sitio estático.** No hay SSR: el riesgo es casi nulo. |
| `package.json` con `next`, `nuxt`, `@sveltejs/kit`, `astro` o `@remix-run/*` | **Hay SSR posible.** Aplica la sección 4. |
| Carpeta `api/` | Vercel la despliega como **Vercel Functions**. |
| `middleware.(js\|ts)` o `proxy.(js\|ts)` | **Routing Middleware**, que usa el runtime **Edge por defecto**. |
| `export const runtime = 'edge'` o `config = { runtime: 'edge' }` | Fuerza **Edge**. |

Corre el verificador del repo si existe: `bash scripts/check-deploy-safety.sh`.

## 2. Sitio estático: configuración segura de Vercel

`vercel.json` en la raíz:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": null,
  "installCommand": "",
  "buildCommand": "bash scripts/check-deploy-safety.sh",
  "outputDirectory": "."
}
```

- `"framework": null` selecciona el preset **"Other"** (doc de vercel.json).
- `"installCommand": ""` se salta la instalación de dependencias (doc de vercel.json).
- `buildCommand` corre el verificador: si alguien agrega `api/`, middleware o `runtime: 'edge'`, el deploy falla antes de publicar.
- `.vercelignore` excluye lo interno (`docs/`, `AGENTS.md`, `CLAUDE.md`, `.claude/`). **No** excluyas `scripts/`, porque el build lo necesita.

## 3. Nunca correr como Edge

- **No crear** `api/`, `middleware.*` ni `proxy.*` en un sitio estático.
- **No declarar** `runtime = 'edge'`. Node.js es el runtime por defecto y el que Vercel recomienda. Vercel sugiere migrar de Edge a Node.js, y desde Next.js 16.3 `runtime = 'edge'` ya no se soporta.
- Si de verdad hace falta una función, que sea Node.js (default) y en `api/`. Antes, actualiza `check-deploy-safety.sh` con autorización.
- Routing Middleware usa Edge por defecto. Si se necesita, evalúa primero `redirects`/`headers` en `vercel.json`, que no ejecutan código.

## 4. GSAP sin errores de SSR

GSAP necesita el DOM (`window`, `document`). Según la skill oficial `greensock/gsap-skills` (`gsap-react`): *"GSAP runs in the browser. Do not call gsap or ScrollTrigger during SSR."*

**Sitio estático (vanilla):**
- Carga GSAP solo en el navegador: con `<script src>` y `defer`, o como un archivo de `assets/vendor/` cargado con `defer`.
- Registra los plugins y crea animaciones dentro de `DOMContentLoaded`.
- Respeta `prefers-reduced-motion`: si está activo, muestra el estado final sin animar.

**React / Next.js (App Router):**
- El componente con animación lleva `"use client"` en la primera línea.
- Usa `useGSAP()` de `@gsap/react` (o `useEffect`) para que el código corra solo en el cliente. Pasa `scope` con un ref.
- Llama a `gsap.registerPlugin(useGSAP, ScrollTrigger)` en un módulo de cliente (por ejemplo `lib/gsap.js` con `"use client"`). Si se llama a nivel de módulo en código que también se evalúa en el servidor, protégelo con `typeof window !== "undefined"`.
- Nunca ejecutes `gsap.*` ni `ScrollTrigger.*` en el cuerpo del componente, en Server Components, en `generateMetadata` ni en rutas de `app/api`.
- Para componentes pesados, usa `dynamic(() => import(...), { ssr: false })`.
- Limpieza: `useGSAP` revierte solo. Con `useEffect`, usa `gsap.context()` y `ctx.revert()`.

**Nuxt / Vue:**
- Registra los plugins en un plugin o composable solo de cliente (`.client.ts`) o protégelo con `if (import.meta.client)`. El error `registerPlugin is not a function` en SSR es el síntoma clásico.

## 5. Checklist antes de hacer push

- [ ] `bash scripts/check-deploy-safety.sh` termina en verde.
- [ ] No hay `api/`, `middleware.*` ni `proxy.*` (salvo autorización).
- [ ] No hay `runtime: 'edge'` en ningún archivo.
- [ ] Todo uso de GSAP o `window` vive en código de cliente.
- [ ] `vercel.json` es JSON válido.
- [ ] Registra en `docs/gotchas.md` cualquier error nuevo.

## Fuentes (verificar si pasaron meses)

- Vercel — *Static Configuration with vercel.json*: `framework: null` = "Other"; `installCommand: ""` se salta la instalación; `outputDirectory`; `cleanUrls`; `trailingSlash`; `redirects`; `headers`.
- Vercel — *Edge Runtime*: se recomienda migrar de Edge a Node.js; desde Next.js 16.3 `runtime = 'edge'` no se soporta; Routing Middleware usa Edge por defecto.
- Vercel — *Exclude Files from Deployments with .vercelignore*.
- GreenSock — `github.com/greensock/gsap-skills` (`skills/gsap-react`, `skills/gsap-frameworks`).
