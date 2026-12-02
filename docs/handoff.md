# Handoff — pendientes para la siguiente sesión

> Última actualización: 2026-11-27 · Sesión: [2026-11-27](sessions/2026-11-27/session-report.md)

## Bloqueantes para publicar en algolocal.mx

| # | Pendiente | Quién | Detalle |
|---|-----------|-------|---------|
| 1 | Elegir hosting y conectar el repo | Raúl (con guía) | **Vercel ya está configurado** (`vercel.json`, `.vercelignore`, verificador). En Vercel: *Add New → Project → Import* `algolocal`; respeta el `vercel.json`. (Netlify sigue siendo opción, pero sin `.vercelignore`.) |
| 2 | Apuntar el dominio | Raúl (con guía) | En Google Admin → Dominios → Configuración avanzada de DNS: **agregar** los registros A/CNAME que indique el hosting. **No** tocar name servers ni MX. |
| 3 | Verificar en el primer deploy de Vercel que `/docs/`, `/AGENTS.md` y `/CLAUDE.md` den 404 | Agente | Resuelto con `.vercelignore`; falta confirmarlo en vivo. Ver `docs/reference/vercel-ssr-edge.md`. |

## Contenido faltante

- **Reels de Maja:** solo muestran reproducciones, puestas a mano: 3.1M en el del globo (`Df2rn4Xk076`) y 1.6M en el del stand (`DftXtqaxIZs`). Raúl pidió quitar los likes. Hay que actualizarlas a mano en `index.html` (`.reel__views`).

| # | Pendiente | Quién | Dónde va |
|---|-----------|-------|----------|
| 4 | Fecha de publicación del documental en YouTube (y título exacto) | Raúl | Para agregar `VideoObject` al JSON-LD. El documental ya está en pantalla completa (YouTube `2nsvZWmI-oM`). |
| 5 | ¿Usar la 6.ª foto de Maja (tela del globo, 540×360 px)? Es muy chica para pantalla completa; hace falta la original en alta. | Raúl | Las otras 5 fotos ya están publicadas a pantalla completa. |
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

- Agregar a `AGENTS.md`/`CLAUDE.md` la la carpeta `clientes/<cliente>/` (páginas por cliente), `assets/css/gallery.css`, `assets/video/clients/`, `assets/css/hero.css` (los puntos de la portada laten mientras carga), la carpeta `.claude/` (plugins `claude-seo-ai` y `ui-ux-pro-max`) en la estructura y la regla "correr `/claude-seo-ai:audit` después de cada publicación". **Requiere el sí de Raúl.**

## Regla nueva

- Al cambiar CSS o JS, actualizar `?v=` en `index.html` y `404.html` (ver gotchas → Caché). Propuesta para agregarlo a AGENTS.md: requiere autorización.

## Siguiente paso sugerido

Resolver #1 y #2 (publicar), luego #4 y #5 (contenido de Maja).

- **Raúl (autorizar):** AGENTS.md y CLAUDE.md dicen que el isotipo de la portada mide 14 px. Ahora mide 20 px y el logotipo vive en la portada. Hay que actualizarlos.


## Caso "México en el Mundial" (Diego Rocas Antillón)
- **Opcional (Raúl):** subir el tráiler a YouTube. Hoy va como MP4 de 720p y 13 MB dentro del sitio; con YouTube se vería en mejor calidad y el repo quedaría más ligero.
- **Raúl (opcional):** mandar los logos originales en SVG para que se vean más nítidos; hoy salen de cuadros del tráiler. Falta el logo de Proclip, que sigue como texto.
- **Raúl:** confirmar el título de Diego. El deck de patrocinio dice "Tricampeón nacional (Duplas Pro y Solos Pro)" y el brief del caso dice "bicampeón nacional en duplas". En la página quedó lo del brief.
- **Raúl:** mandar los nombres completos de quienes aparecen solo con su @ en los créditos del caso Diego (clohdezgoo, gabriacbdo, thehiperion, sofiagtzreyes, usavich_macias, cesarpacheco.g, coachyorch) y el apellido completo de Leo Olvera, si se quiere.

## Caso Moana · Costa Rica (1 dic)
- **Cómo quedó, por petición de Raúl:**
  - Portada a pantalla completa: la recopilación de las 16 tomas se reproduce sola, con el título COSTA RICA encima. `recopilacion-16x9.mp4` (5.2 MB) va en pantallas horizontales y `recopilacion-9x16.mp4` (3.5 MB) en verticales.
  - "Publicaciones favoritas del viaje": 4 reels en 2 columnas.
  - "¿Cómo lo vivimos?": preproducción, producción, postproducción inmediata, aftermovie y recap.
  - Créditos.
- **Raúl (revisar):** los textos de "¿Cómo lo vivimos?". La preproducción ("qué contar de cada excursión y con qué equipo") se redactó sin detalles suyos; ajustarla a lo que realmente se hizo.
- **Raúl (revisar):** cómo se ven los reels en vivo. Dos son horizontales y antes salían aplastados en columnas de 332 px; ahora miden hasta 540 px y cada uno toma su propia altura. Si queda espacio en blanco dentro de alguno, es del embed de Instagram. La solución de fondo es subir los 4 videos de los reels como MP4 que se reproducen solos, con link a cada publicación (hace falta que Raúl mande los archivos).
- **Orden de proyectos (1 dic, pedido por Raúl):** 01 Maja, 02 Diego, 03 Costa Rica · Moana, 04 Regalando Sonrisas, 05 Toño Navarro. Es el mismo en el inicio, en /proyectos y en el "siguiente proyecto" de cada caso: Diego → Costa Rica → Regalando → Toño → Maja.
- **Portada del proyecto fuera del caso:** en el 03 del inicio va la misma portada que en el caso (recopilación con COSTA RICA al centro y "Ver el caso"). La tarjeta de /proyectos y la imagen para compartir siguen con Isla Tortuga.
- **Quitado antes:** las cifras, el recorrido y la galería de tomas (commit `a5f1335`). Los estilos siguen en `case.css`.
- **Raúl (opcional):** las reproducciones de cada reel y el link del aftermovie.
- **Raúl:** confirmar los datos publicados: del 1 al 8 de agosto de 2026, siete viajeros de siete países y "Moana · Anahí (@moana.hauu)" en créditos.

## Subpáginas y menú
- **Raúl (decidir):** ¿pasamos `/clientes/…` a `/proyectos/…`? Las direcciones viejas se redirigen solas.
- **Raúl (revisar):** los textos de `/servicios`. Se escribieron solo con lo que ya está en los casos; ajústalos a tu gusto.
- **Agente:** al crear una página nueva, usar `scripts/new-page.py`, correr `scripts/sync-partials.py` y sumarla a `sitemap.xml` y `llms.txt`.
- **Raúl (autorizar):** sumar a AGENTS.md y CLAUDE.md las carpetas `partials/`, `assets/css/menu.css` y `assets/css/pages.css`, y los dos scripts.
- **Raúl (decidir):** la encuesta de /contacto hoy abre el correo de quien la llena. Si quieres que llegue sola, sin abrir el correo, hay que conectar un servicio de formularios (por ejemplo, Formspree, con plan gratis). Te explico paso a paso cuando lo decidas.

- **Raúl:** confirmar que `contacto@algolocal.mx` existe en Google Workspace y recibe correo (como buzón, alias o grupo). La encuesta de /contacto y todos los links del sitio ya apuntan ahí.
- **Raúl (recomendado):** la encuesta sigue usando mailto, así que solo llega si la persona le da "enviar" a su correo. Con un servicio como Formspree, las respuestas llegarían directo a contacto@ sin depender de eso. Falta decidir.
- **Raúl:** confirmar si el nombre público de Luigi es "Luigi Cardona Pérez" o solo "Luigi Cardona".
- **Raúl:** elegir opciones de la auditoría de diseño (PDF del 29 nov: casos, etiquetas, figuras, Proyectos, paleta, detalles).

## Zonas muertas (28/11)
- **Hechas (B, C, D, F):** "Sigue / Siguiente proyecto" al final de cada página, pie global con "Cotiza tu proyecto" y mini menú (`partials/footer.html`), CTA a media página en Maja y en el tráiler de Diego, y ligas después de enviar la encuesta.
- **En pausa (A y E):** botón flotante y barra de WhatsApp. Retomar cuando Raúl tenga WhatsApp de negocio.
- **Raúl:** nombre completo de Gaby (@gabriacbdo), cámara 2 en el caso de Diego.
- **Raúl:** confirmar que el nombre de la productora es "Difraxion Group" y si va con link a su sitio o a su Instagram. Decidir también si el caso de Toño se muestra en el inicio (hoy solo aparece en /proyectos).
- **Regla (Raúl, 28/11):** cada proyecto nuevo se agrega también en la página principal, al final de la lista de clientes, con el siguiente número ("04 · Cliente", etc.) y rotando el color de la etiqueta.
- **Raúl (opcional):** si consigue el archivo original del logo de Regalando Sonrisas, en PNG o SVG, se cambia el actual, que se sacó de una foto de pantalla. También fotos del evento, si quiere una galería.
- **Raúl:** confirmar el cargo de Mayo en /nosotros ("Dirección de narrativa y video").
