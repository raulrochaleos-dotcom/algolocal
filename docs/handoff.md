# Handoff — pendientes para la siguiente sesión

> Última actualización: 2026-11-27 · Sesión: [2026-11-27](sessions/2026-11-27/session-report.md)

## Bloqueantes para publicar en algolocal.mx

| # | Pendiente | Quién | Detalle |
|---|-----------|-------|---------|
| 1 | Elegir hosting y conectar el repo | Raúl (con guía) | Recomendado: Netlify → *Add new site → Import from GitHub → algolocal*. Publish directory: `/` (raíz). Sin comando de build. |
| 2 | Apuntar el dominio | Raúl (con guía) | En Google Admin → Dominios → Configuración avanzada de DNS: **agregar** los registros A/CNAME que indique el hosting. **No** tocar name servers ni MX. |
| 3 | Decidir si `/docs`, `AGENTS.md` y `CLAUDE.md` se publican | Raúl + agente | Hoy el sitio se sirve desde la raíz del repo, así que esos archivos quedarían públicos. Opción: mover el sitio a una carpeta `/site` y publicar solo esa. `robots.txt` ya bloquea `/docs/`, pero eso no impide que se lean. |

## Contenido faltante

| # | Pendiente | Quién | Dónde va |
|---|-----------|-------|----------|
| 4 | Link de Vimeo del documental de Maja | Raúl | `index.html` (bloque comentado "PENDIENTE — Documental") + agregar `VideoObject` al JSON-LD. El link de Frame.io no sirve para web. |
| 5 | Fotos de Maja (JPG ~2000 px, < 500 KB) | Raúl | `assets/img/clients/maja/` + descomentar bloque "PENDIENTE — Fotografía" con `alt` reales. |
| 6 | Decidir reels: Instagram (con marco, sin autoplay) o Vimeo (limpio, autoplay) | Raúl | Hoy van con el embed oficial de Instagram. |
| 7 | Número de WhatsApp | Raúl | Footer + `telephone` en JSON-LD. |
| 8 | ¿Confirmar "Festival del Globo 2026" como contexto de Maja? | Raúl | Se quitó del sitio hasta confirmar. |

## SEO — siguiente nivel (cuando haya datos)

- `LocalBusiness`/`ProfessionalService` en JSON-LD **solo** con dirección completa, teléfono y horario confirmados (hoy hay `Organization` con ciudad).
- Dar de alta el sitio en **Google Search Console** y enviar `https://algolocal.mx/sitemap.xml` (proceso manual; guía pendiente).
- Redirección `www.algolocal.mx` → `algolocal.mx` (se configura en el hosting).
- Validar en Rich Results Test y en el depurador de Facebook una vez publicado.
- Responsivo fino para celular (revisión visual con Raúl).

## Pendiente de autorización

- Propuestas de ui-ux-pro-max que chocan con la identidad: texto de 16 px en celular, etiquetas de 12 px y menos scroll antes del portafolio. Ver `docs/reference/ui-ux-review.md`. **Requiere el sí de Raúl.**

- Agregar a `AGENTS.md`/`CLAUDE.md` la carpeta `.claude/` (plugins `claude-seo-ai` y `ui-ux-pro-max`) en la estructura y la regla "correr `/claude-seo-ai:audit` después de cada publicación". **Requiere el sí de Raúl.**

## Siguiente paso sugerido

Resolver #1 y #2 (publicar), luego #4 y #5 (contenido de Maja).
