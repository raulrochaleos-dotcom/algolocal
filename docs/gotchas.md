# Gotchas — errores encontrados y cómo evitarlos

> Formato: **Síntoma** → **Causa** → **Solución**. Agrega cada error nuevo al final, con fecha.

## GitHub / Git

### 2026-11-27 · Push rechazado con 403 aunque GitHub ya está "conectado"
- **Síntoma:** `remote: Claude doesn't have GitHub access to raulrochaleos-dotcom/algolocal` y `error: 403`.
- **Causa:** conectar la cuenta en claude.ai no basta; falta instalar la **Claude GitHub App** con acceso al repo.
- **Solución:** https://github.com/apps/claude/installations/select_target → cuenta `raulrochaleos-dotcom` → *Only select repositories → algolocal* → Install/Save.

### 2026-11-27 · "push negotiation failed" al hacer push
- **Síntoma:** aparece `warning: push negotiation failed; proceeding anyway`.
- **Causa:** clon superficial (`--depth 1`) a través del proxy de la sesión.
- **Solución:** ninguna; es inofensivo. Revisar que diga `main -> main`.

## Dominio y hosting

### 2026-11-27 · Dominio comprado "en Google"
- **Causa:** Google Domains se vendió a Squarespace; los dominios comprados con Google Workspace quedan registrados con Squarespace, Enom o DomainDiscount24.
- **Solución:** gestionar DNS desde Google Admin → Dominios → Configuración avanzada de DNS. **Solo agregar** registros del hosting. Nunca cambiar name servers ni borrar MX (rompe el correo `@algolocal.mx`).

## Videos

### 2026-11-27 · El documental pesa más de 4 GB
- **Solución:** nunca subir videos al repo. Documental en Vimeo; en el sitio va un embed (`?background=1` necesita plan de pago de Vimeo; en el plan gratis el embed falla).

### 2026-11-27 · Link de Frame.io (`f.io/...`) como fuente del documental
- **Causa:** Frame.io es para revisión con clientes; muestra su interfaz y el link puede caducar.
- **Solución:** pedir el link de Vimeo.

### 2026-11-27 · Reels de Instagram no arrancan solos
- **Causa:** el embed oficial de Instagram muestra su marco (usuario, likes) y requiere clic.
- **Solución:** si se quiere autoplay limpio, descargar los reels y subirlos a Vimeo.

## Diseño (lienzo de Claude)

### 2026-11-27 · El lienzo de diseño no muestra videos ni miniaturas
- **Causa:** el lienzo no permite `iframe` ni red externa; solo imágenes subidas.
- **Solución:** pedir capturas/fotogramas de cada video para las miniaturas.

### 2026-11-27 · Diseño fijo de 1440 px se veía recorrido a la izquierda
- **Solución:** contenedor raíz con `margin: 0 auto`.

### 2026-11-27 · El PNG del logo "se veía vacío"
- **Causa:** el texto `ALGOLOCAL` del PNG es blanco sobre fondo transparente.
- **Solución:** revisarlo sobre fondo oscuro. En el sitio se usa la versión en negro.

## Investigación

### 2026-11-27 · WebFetch rechaza ogp.me y llmstxt.org directo
- **Causa:** la URL no estaba en la lista permitida de la sesión.
- **Solución:** buscarla primero con WebSearch y luego usar el resultado.

## Herramientas

### 2026-11-27 · Plugin instalado en la nube no persiste
- **Síntoma:** un plugin instalado durante una sesión en la nube no queda en la computadora de Raúl.
- **Causa:** cada sesión corre en su propio entorno.
- **Solución:** declararlo en `.claude/settings.json` del repo (ya hecho para `claude-seo-ai`) e instalarlo una vez localmente. Ver `docs/reference/tooling-claude-seo-ai.md`.

### 2026-11-27 · ui-ux-pro-max sugiere colores y fuentes ajenos a la marca
- **Síntoma:** `--design-system` propone una paleta rosa/cian y las fuentes Archivo/Space Grotesk.
- **Causa:** la skill genera una propuesta genérica según el tipo de producto.
- **Solución:** usarla para patrones de UX, accesibilidad y movimiento. Colores y tipografía salen siempre de `assets/css/tokens.css` (AGENTS.md §2).

## Vercel / SSR / Edge

### 2026-11-27 · Riesgo de "window is not defined" con GSAP
- **Causa:** GSAP necesita el DOM. Si se ejecuta durante SSR (Next/Nuxt), truena en el servidor.
- **Solución:** hoy no aplica, porque el sitio es estático. Si se migra a un framework, seguir `.claude/skills/vercel-static-safe/SKILL.md` (`"use client"`, `useGSAP`, registrar plugins solo en el cliente).

### 2026-11-27 · Middleware en Vercel corre en Edge por defecto
- **Solución:** no crear `middleware.*`/`proxy.*`. Usar `redirects`/`headers` de `vercel.json`. `scripts/check-deploy-safety.sh` lo bloquea.

### 2026-11-27 · `.vercelignore` no debe excluir `scripts/`
- **Causa:** el `buildCommand` de Vercel corre `scripts/check-deploy-safety.sh`; si se excluye, el build falla.

## Loader

### 2026-11-27 · A Raúl no le gustan las capas que se desvanecen
- **Preferencia:** la página se recorre con el scroll natural. Nada de overlays que desaparezcan ni bloqueo de scroll.

### 2026-11-27 · Un loader nunca debe depender solo de JS
- **Riesgo:** si `main.js` falla, la pantalla blanca se queda para siempre.
- **Solución:** respaldo con animación CSS que lo oculta a los 3 s (`--loader-fallback`). El bloqueo de scroll solo aplica con la clase `.js`.

## YouTube

### 2026-11-27 · Loop de un solo video en el embed
- **Causa:** según la doc de YouTube, `loop=1` solo funciona en un video único si además se pasa `playlist=ID_DEL_MISMO_VIDEO`.
- **Solución:** la URL del documental incluye `loop=1&playlist=<ID del video>`. `modestbranding` ya no tiene efecto; no usarlo.

### 2026-11-27 · Autoplay de YouTube solo funciona sin sonido
- **Solución:** `autoplay=1&mute=1`. El botón "Ver con sonido" recarga el video con `controls=1` y sin `mute`.

### 2026-11-27 · YouTube e Instagram no cargan en las pruebas locales del agente
- **Causa:** la red del entorno de pruebas está restringida.
- **Solución:** validar el layout localmente y la reproducción ya en el sitio publicado.

## Imágenes

### 2026-11-27 · Fotos originales enormes (5504×3072, hasta 24 MB)
- **Solución:** generar WebP a 1280, 1920 y 2560 (calidad 78) y un JPG de 1920 (calidad 80) con `<picture>` y `srcset`/`sizes="100vw"`. Nunca subir el original.

### 2026-11-27 · Foto chica (540×360) para pantalla completa
- **Solución:** no usarla a pantalla completa porque se ve pixeleada. Pedir la original.

## Caché

### 2026-11-27 · El sitio publicado se veía con CSS viejo (video chiquito, fotos en fila)
- **Síntoma:** el documental salía en un recuadro pequeño y las fotos en columnas, con el diseño anterior.
- **Causa:** `vercel.json` guardaba en caché todo `/assets/` durante 7 días, y el navegador siguió usando el CSS anterior.
- **Solución:** CSS y JS con `max-age=0, must-revalidate`; solo las imágenes van con 7 días. Además, el HTML usa `?v=AAAAMMDD` en CSS y JS: **cambiar ese número cada vez que se modifiquen estilos o scripts.**

## Logos animados

### 2026-11-27 · Logo de cliente en .mov blanco con transparencia (ProRes 4444)
- **Problema:** blanco sobre el fondo blanco del sitio no se ve, y Safari no reproduce WebM con alpha.
- **Solución:** como el fondo es blanco, no hace falta transparencia. Con ffmpeg: recortar al área del logo, usar el alpha como máscara de color `#0E0E0E` sobre blanco, y exportar MP4 (H.264) y WebM (VP9) más un póster del cuadro final. Guardarlos en `assets/video/clients/<cliente>/`.

### 2026-11-27 · El embed de Instagram no pasa de 540 px de ancho
- **Causa:** Instagram fija `max-width: 540px` en su embed.
- **Solución:** ese es el máximo para los reels (`--reel-w`). Para algo más grande hay que subir los videos a Vimeo o servirlos como archivo propio.

## Páginas nuevas

### 2026-11-27 · URLs sin `.html`
- **Cómo funciona:** `vercel.json` tiene `cleanUrls: true`, así que `clientes/maja/fotos.html` se sirve en `/clientes/maja/fotos`. Los enlaces y el canonical van **sin** `.html`. En local con `python3 -m http.server` hay que abrir la ruta con `.html`.

### 2026-11-27 · Fotos verticales en una galería a pantalla completa
- **Problema:** una foto vertical a pantalla completa en computadora se recorta demasiado.
- **Solución:** agruparlas en filas de 2 o 3 (`.photo-row--2`/`--3`) a la altura de la pantalla. Generarlas en 800/1200/1600 px con `sizes` de 50vw (pares) o `(max-width: 640px) 50vw, 34vw` (tríos).

### 2026-11-27 · Collage en celular sin tocar el HTML
- **Cómo:** en `gallery.css` (≤ 640 px) `.gallery__photos` es un grid de 2 columnas con `grid-auto-flow: dense`, y `.photo-row` usa `display: contents` para que sus fotos entren directo al grid. Las horizontales (`.photo-full`) hacen `span 2` con `aspect-ratio: 3/2`; las verticales, `3/4`.
- **Ojo:** `display: contents` solo dentro de `.gallery__photos` y solo en celular; en computadora `.photo-row` sigue siendo su propio grid.

### 2026-11-27 · Optimizar fotos nuevas
- **Usar:** `python3 scripts/optimize-images.py assets/img/clients/<cliente> <foto.jpg>=<nombre>`. Imprime una línea JSON por foto con sus medidas para armar el `<picture>`.
- **Alt:** describir solo lo visible. No suponer roles ("piloto") ni pertenencia ("equipo de ALGOLOCAL") sin confirmarlo.

### 2026-11-27 · "La primera, la cuarta…" se refiere al orden del álbum publicado
- **Error:** se interpretó como el orden del último lote de fotos enviado y se movieron las fotos equivocadas.
- **Regla:** cuando Raúl numere fotos, contar en el orden en que aparecen en la página publicada. Si hay duda, preguntar antes de borrar.

## Animaciones

### 2026-11-27 · Dos animaciones de transform en el mismo elemento se pisan
- **Problema:** la caída usa `transform` para moverse y las figuras usan `transform` para girar; con dos animaciones a la vez, la segunda anula a la primera.
- **Solución:** usar las propiedades individuales `translate`, `rotate` y `scale` (una por animación). Así se combinan. Ver `hero.css`.

### 2026-11-27 · Un latido en loop se lee como "cargando"
- **Retro de usuarios:** con los puntos latiendo, la gente se queda esperando y no baja.
- **Regla:** en la portada, nada de pulsos ni spinners. Movimiento que no sea de espera (figuras) y una señal clara para bajar ("Desliza" + línea).

### 2026-11-27 · Tráiler de 128 MB en 4K
- **Problema:** un .mov 4K de 55 s pesa 128 MB, demasiado para el repo y para la página.
- **Solución:** sacar con ffmpeg una versión web y un loop de fondo:
  - **Versión web:** 720p, CRF 27, AAC a 128k y `+faststart`; queda en unos 13 MB.
  - **Loop de fondo:** sin audio, 540p y 720p, de unos 3 a 6 MB.
  - **Carga:** el tráiler con sonido usa `preload="none"`, así que solo se descarga si le dan play.
  - **Si pesa más de unos 15 MB:** mejor YouTube.

### 2026-11-27 · Degradado con background-clip: text solo muestra 2 colores
- **Causa:** el h1 es de bloque y ocupa todo el ancho, así que el degradado se reparte en toda la pantalla y la palabra centrada solo toma la parte de en medio.
- **Solución:** `display: inline-block` en el texto, para que la caja mida lo que mide la palabra.

### 2026-11-27 · Preferencia de Raúl en animaciones de logotipo
- El efecto de pintura (colores que se descubren y luego pasan a negro) **no le gustó**. Para el logotipo, solo difuminados simples, suaves y lentos (unos 3 s).

### 2026-11-27 · -webkit-text-stroke con currentColor y texto transparente
- **Síntoma:** la palabra en contorno ("ANTILLÓN", "JUNIO") no se veía.
- **Causa:** `color: transparent` hace que `currentColor` también sea transparente, así que el contorno salía invisible.
- **Solución:** dar el color del contorno explícito (`--stroke-color`).

### 2026-11-27 · Logos de patrocinadores sin archivo original
- **Solución:** sacarlos de un cuadro 4K del video en que aparecen sobre negro. Recortar, convertir la luminancia en canal alfa y dejarlos en negro de una sola tinta. Para logos en blanco sobre negro, el resultado es limpio.

### 2026-12-01 · ffmpeg dentro de `while read` se come la lista
- **Síntoma:** el ciclo procesaba solo algunos videos y fallaba con nombres cortados (`$8: unbound variable`).
- **Causa:** ffmpeg lee la entrada estándar y se come las líneas que faltaban del archivo.
- **Solución:** usar `ffmpeg -nostdin` (o agregar `< /dev/null` a cada llamada).

### 2026-12-01 · Las tomas de mar con reflejos pesan mucho más
- **Síntoma:** a 854 px y 6 s, una toma de mar con destellos de sol pesaba 2.4 MB; una de selva o volcán, 0.2 MB.
- **Causa:** los destellos cambian en cada cuadro. No es ruido, así que un filtro de ruido (`hqdn3d`) casi no ayuda.
- **Solución:** medir cada toma. Solo en las pesadas, subir el CRF (31–32) y acortarlas a 5 s.

### 2026-12-01 · Loop de video sin salto
- **Solución:** cruzar los últimos ~0.6 s del tramo con su inicio (`xfade` de ffmpeg). Así el último cuadro coincide con el primero y no se nota dónde vuelve a empezar. Receta en el session report (punto 148).

### 2026-12-01 · Video distinto para computadora y para celular
- **Solución:** usar `<source media="(min-width: 900px)">` dentro de `<video>`. Chrome y Firefox lo soportan otra vez desde la versión 120; Safari, desde siempre. Poner primero la versión de computadora: un navegador que ignore `media` toma la primera, y en celular el recorte con `object-fit` la deja aceptable.
- El navegador elige la fuente al cargar la página, no al cambiar el tamaño de la ventana.

### 2026-12-01 · En pruebas locales no se puede adelantar un video
- **Síntoma:** con `python3 -m http.server`, cambiar `currentTime` no movía el video y las capturas salían siempre en el mismo cuadro.
- **Causa:** ese servidor no responde peticiones `Range`, así que el navegador no puede saltar dentro del archivo. En Vercel sí funciona.
- **Solución:** revisar los cuadros directo del archivo con ffmpeg (`-ss`).

### 2026-12-01 · El autoplay de la portada falla en algunos equipos
- **Causas posibles:**
  - El modo de bajo consumo del iPhone bloquea el autoplay de cualquier `<video>`; `play()` falla con `NotAllowedError`.
  - Nuestro propio `respectReducedMotion()` detenía los videos si el equipo tiene activado "Reducir movimiento".
- **Solución (`heroAutoplay()` en `main.js`, para `video[data-autoplay-always]`):**
  - La portada se reproduce para todos, porque Raúl la pidió así, y tiene un botón para pausar (WCAG 2.2.2).
  - Si `play()` falla con `NotAllowedError` en Safari o iOS, el video se cambia por un `<img>` con el mismo MP4: WebKit lo reproduce como imagen animada.
  - Los demás loops del sitio siguen respetando "Reducir movimiento".

### 2026-12-01 · Reels horizontales aplastados en columnas angostas
- **Síntoma:** en la fila de 4 reels de 332 px, los dos reels horizontales se veían chiquitos y con espacio en blanco abajo. La fila estira todos los elementos a la altura del más alto.
- **Solución:** rejilla de 2 columnas, cada una de hasta 540 px (el máximo del embed), con `align-items: start` para que cada tarjeta tome su propia altura.

### 2026-12-01 · Recuadro azul en "Proyectos" al abrir el menú (Safari)
- **Síntoma:** al abrir el menú con un clic, "Proyectos" aparecía dentro de un recuadro azul.
- **Causa:** al abrirse, el menú le pasaba el foco al primer enlace con `first.focus()`, y Safari pinta `:focus-visible` aunque se haya abierto con el mouse.
- **Solución:**
  - Si se abre con teclado (Enter o Espacio dan un clic con `e.detail === 0`), el foco va al primer enlace y se ve su contorno.
  - Si se abre con mouse o dedo, el foco va al contenedor `.site-menu` (`tabindex="-1"`, sin contorno) y Tab lleva al primer enlace.
  - Al cerrar, el foco regresa al botón solo si se cerró con teclado.

## Instagram

### 2026-12-01 · Fila con scroll lateral: centrar sin cortar el inicio
- **Síntoma:** con `justify-content: center` en una fila que se desliza (`overflow-x: auto`), el primer elemento queda cortado y no se puede llegar a él.
- **Solución:** no centrar con `justify-content`. Usar `margin-left: auto` en el primero y `margin-right: auto` en el último: centran cuando sobra espacio y valen 0 cuando hay que deslizar. Ver `.case-reels` en `case.css`.

### 2026-11-27 · Los reels de Instagram no se reproducen solos
- **Hecho:** el embed oficial de Instagram (blockquote + embed.js → iframe) no acepta autoplay. Agregar atributos o parámetros no hace nada, y al dar clic lleva a Instagram.
- **Si se quiere autoplay:** usar MP4 propio con `autoplay muted loop playsinline` (o `data-play-on-view`), o Vimeo sin sonido.

### 2026-11-27 · Reemplazar una imagen con el mismo nombre no se ve en el sitio
- **Causa:** las imágenes se guardan en caché 7 días (`vercel.json`).
- **Regla:** al cambiar una foto, guardarla con un nombre nuevo y actualizar el HTML.

### 2026-11-27 · shape-outside no hacía nada (texto en línea recta)
- **Causa:** el elemento que flotaba era el `<figure>` que contiene al `<picture>`, y Chrome terminaba usando el rectángulo.
- **Solución:** hacer flotar la `<img>` misma (`figure` y `picture` con `display: contents`) y poner ahí `shape-outside: url(PNG con transparencia)`.

## Higgsfield: no se puede subir desde el sandbox
- **Síntoma:** el `curl PUT` a upload.higgsfield.ai regresa `000`.
- **Causa:** el proxy del sandbox bloquea ese host.
- **Solución:** usar `media_upload_widget` (Raúl vuelve a elegir el archivo). Los resultados tampoco se pueden descargar desde el sandbox: Raúl los descarga y los manda.

## Colorear una foto sin cambiar el rostro
- **Síntoma:** la colorización con IA (Nano Banana) retoca rasgos y expresión.
- **Solución:** colorear en LAB conservando la L original y pintando a/b con máscaras suaves por zona (piel, cabello, labios). Así la cara queda idéntica.

## `svh` no existe en el navegador de Instagram
- **Síntoma:** en /servicios, abierto desde Instagram, los círculos salían amontonados arriba, encima del título y del menú.
- **Causa:** el navegador interno de Instagram no entiende `100svh`. Toda la declaración `height` se descartaba y el espacio medía 0 px, así que la física acomodaba los círculos fuera de su espacio.
- **Solución:** poner antes una línea con `vh` como respaldo y un `min-height`. Además, el JS no arranca hasta que el espacio tenga tamaño (`measure()` regresa false) y vuelve a medir con ResizeObserver y en `load`. Los círculos están ocultos hasta `.is-ready`.

## Los embeds de Instagram no se ven en las pruebas locales
- **Síntoma:** en Playwright los reels salen vacíos.
- **Causa:** el sandbox no tiene acceso a instagram.com.
- **Solución:** el tamaño de los embeds se calcula con la proporción medida en capturas de Raúl (alto ≈ 1.25 × ancho + 170 px) y lo confirma Raúl en su equipo.

## Igualar fotos del equipo por la cabeza, no por la altura
- **Síntoma:** con la misma altura de foto, una persona se ve más chica si la foto es de cuerpo más completo.
- **Solución:** recortar todas más o menos a la cintura y medir el ancho de la cabeza. Ojo: no usar `sed` con un valor numérico que aparezca en otra regla (cambió por error el factor de Luigi).
