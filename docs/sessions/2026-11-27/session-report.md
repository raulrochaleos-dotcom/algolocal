# Reporte de sesión — 2026-11-27

- **Participantes:** Raúl Rocha Leos + Claude
- **Plan ejecutado:** [2026-11-27-modularizacion-seo-documentacion](../../plan/2026-11-27-modularizacion-seo-documentacion.md)

## Resumen

1. **Diseño:** se definió una dirección hiper minimalista para algolocal.mx en el lienzo de diseño. Fondo blanco, isotipo de 4 círculos pequeño en la portada, logotipo `ALGOLOCAL` en Poppins Bold de 35 px y Maja como primer cliente.
2. **Repositorio:** se creó `raulrochaleos-dotcom/algolocal` con el primer commit (README) y un sitio de un solo archivo (`Sitio ALGOLOCAL v1`).
3. **Modularización:** el `index.html` de un solo archivo se separó en HTML, 4 hojas de CSS (tokens, base, componentes, secciones) y 1 archivo de JS.
4. **SEO:** se agregaron canonical absoluto, meta robots, Open Graph completo con imagen de 1200×630, Twitter Card, JSON-LD (`Organization`, `WebSite`, `WebPage`), `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`, `404.html` e íconos.
5. **Documentación:** se agregaron `AGENTS.md` y `CLAUDE.md` (idénticos) y la carpeta `docs/` con handoff, gotchas, sesiones, planes y referencias.

6. **Plugin `claude-seo-ai`:** instalado a nivel proyecto (`.claude/settings.json`). Ver `docs/reference/tooling-claude-seo-ai.md`.
7. **Plugin `ui-ux-pro-max`:** se instaló a nivel proyecto y se hizo una pasada de UX: hover de 200 ms, aparición sutil al hacer scroll, áreas táctiles, espacio reservado para los reels y pruebas en 4 anchos. Ver `docs/reference/ui-ux-review.md`.
8. **Vercel, SSR y Edge:** se agregaron `vercel.json` (preset Other, sin instalación), `.vercelignore`, `scripts/check-deploy-safety.sh` y la skill de proyecto `vercel-static-safe`. El sitio no tiene SSR ni funciones. Ver `docs/reference/vercel-ssr-edge.md`.
9. **Loader:** la portada de los 4 puntos ahora es un loader (`assets/css/loader.css` + `initLoader()` en `main.js`). Dura como mínimo 0.6 s y como máximo 2.5 s; espera a `load` y a las fuentes. Al cerrar, ALGOLOCAL ocupa la primera pantalla.
10. **Portada con scroll natural:** se quitó el loader que se desvanecía. La portada vuelve a ser una sección normal que sube con el scroll; los puntos laten mientras carga (0.6 a 2.5 s) y luego se quedan quietos. `loader.css` pasó a ser `hero.css`.
11. **Latido más lento:** el ciclo pasó de 1.2 s a 2.4 s, con 0.3 s de desfase entre puntos (`--pulse-cycle`, `--pulse-stagger`). Se detiene al terminar el ciclo en curso para no cortarse a la mitad; en total dura unos 3.5 a 4 s. No bloquea el scroll.
12. **Documental a pantalla completa:** el documental de YouTube (`v532ZYiGLCs`) ocupa todo el ancho y alto de la pantalla, en autoplay sin sonido y en loop. El botón "Ver con sonido" lo muestra completo con controles. Va entre la ficha de Maja y los reels. Se eliminaron los estilos `client__bts-*`, que ya no se usaban.
13. **Fotos de Maja a pantalla completa:** 5 fotos optimizadas en WebP (1280/1920/2560) más un JPG de 1920 como respaldo; pasaron de 6.8 a 24 MB por foto a entre 33 y 240 KB. Van una tras otra, a pantalla completa, después del documental (`.photo-full`). No se usó la 6.ª foto (540×360) por baja resolución.
14. **Orden y caché:** el orden ahora es reels → documental → fotos. Se corrigió la caché de CSS/JS, que hacía ver el documental chico en el sitio publicado, y se agregó `?v=` para forzar la versión nueva.
15. **Logo animado de Maja:** el .mov ProRes 4444 (4096×3112, 5 s, logo blanco con transparencia, 56 MB) se recortó y se pasó a negro sobre blanco: MP4 H.264 de 50 KB y WebM VP9 de 40 KB a 1200×160, más un póster con el cuadro final. Reemplaza el texto "Maja", se reproduce una vez al entrar en pantalla y se queda en el último cuadro. La ficha del cliente y la etiqueta de los reels quedaron pegadas a la izquierda (ancho completo con margen lateral).
16. **Views y espaciado:** debajo de cada reel va un ícono de ojo con las reproducciones (3.1M el del globo, 1.6M el del stand). Supuesto: el reel 1 es el del globo y el 2 el del stand; falta que Raúl lo confirme. Se redujo el espacio entre ALGOLOCAL y la sección de clientes (de unos 300 px a 72 px).
17. **Reels más grandes:** de 360 px a 540 px de ancho, el máximo que permite el embed de Instagram (`--reel-w`). La sección de reels ocupa la pantalla completa, con los reels centrados verticalmente.
18. **Galería de fotos aparte:** en el inicio queda solo una foto de portada (`.photo-cover`) con el botón "Ver las 5 fotos", que lleva a la página nueva `clientes/maja/fotos.html` (URL `/clientes/maja/fotos`). Esa página tiene SEO completo (canonical, OG, `CollectionPage` + `BreadcrumbList`), barra con el isotipo y "Volver", y estilos en `assets/css/gallery.css`. Se agregó a `sitemap.xml` y a `llms.txt`.
19. **Nuevo link del documental:** se cambió el video de YouTube de `v532ZYiGLCs` a `2nsvZWmI-oM` (https://www.youtube.com/watch?v=2nsvZWmI-oM) en el embed, el `playlist` del loop y `data-youtube-id`.
20. **Views más notorias:** la cifra pasó de 12 px a 32 px en negrita (`--fs-views`), con un ícono de ojo del mismo tamaño y la etiqueta "VIEWS" pequeña. Es una excepción aprobada a la regla de letras pequeñas.
21. **Views en azul ALGOLOCAL:** la cifra y el ícono van en `--brand-blue` (#2D6EE0), con contraste suficiente para texto grande.
22. **Álbum ampliado a 11 fotos:** se agregaron 6 fotos (5 verticales y 1 horizontal). Las verticales van lado a lado en filas de 2 y de 3 a la altura de la pantalla (`.photo-row`); en celular, cada una a pantalla completa. La horizontal del stand va a pantalla completa. Se actualizó el conteo en el inicio, la galería, las meta descripciones y `llms.txt`.
23. **Álbum a 24 fotos:** se agregaron 13 fotos (5 horizontales a pantalla completa y 8 verticales en filas de 2 y 3). Se creó `scripts/optimize-images.py` para optimizar fotos de forma repetible (WebP en varios tamaños + JPG de respaldo, respeta EXIF, nunca agranda). Los textos alternativos solo describen lo que se ve, sin suponer roles ni nombres.
24. **Ajuste del álbum (22 fotos):** se eliminaron `maja-12-globos-colores` y `maja-15-canasta-retrato` (la 1.ª y la 4.ª del último lote, junto con sus archivos). `maja-14-canasta` pasó al final, a pantalla completa y firmada con el logo de ALGOLOCAL (`.photo-sign`: isotipo + nombre en blanco, abajo a la izquierda). Supuesto: "primera, cuarta y tercera" se refieren al último lote de 13 fotos.
25. **Corrección del álbum:** Raúl aclaró que había que eliminar la 5.ª foto del lote, no la 4.ª. Se eliminó `maja-16-equipo` y se restauró `maja-15-canasta-retrato`, que ahora es la portada del inicio y la primera foto del álbum (recorte centrado en la cara, `object-position: center 50%`). El álbum sigue con 22 fotos.
26. **Corrección final del álbum:** los números eran por el orden del álbum publicado, no del último lote. Se restauraron las fotos 12, 14, 15 y 16 a sus lugares y se aplicó: eliminar la 1.ª (`maja-01-despegue`) y la 5.ª (`maja-05-retrato`), con sus archivos; la 4.ª (`maja-04-vuelo`) pasa a ser la portada del inicio y la primera del álbum (también OG y JSON-LD); la 3.ª (`maja-03-quemadores`) va al final con el logo de ALGOLOCAL. Quedan 22 fotos.
27. **Celular: collage y reels lado a lado.** En pantallas de hasta 640 px, la galería pasa a ser un collage de 2 columnas: las fotos horizontales ocupan el ancho completo y las verticales, la mitad. Los dos reels quedan uno al lado del otro en la misma pantalla, con los views en 20 px. La computadora no cambia. Versión de assets: `?v=20261127o`.
28. **Créditos del proyecto Maja.** Nuevo componente `.credits` (`<dl>`) en `components.css`. En el inicio, al final de la sección Maja, van tres créditos: dirección, producción y edición (Raúl Rocha Leos); videografía (Andres Alcalá Márquez, Ismael Velázquez Frausto y Raúl Rocha Leos); fotografía (Luigi Cardona Pérez). En la galería solo va el crédito de fotografía, en el encabezado, y en el JSON-LD queda como `creator` (Person). Versión de assets: `?v=20261127p`.
29. **Crédito de talento.** Se agregó "Talento: Jorge Ortiz · @jorgeob" como primer crédito, con enlace a su Instagram. En computadora los créditos pasan a 4 columnas. Versión de assets: `?v=20261127q`.
30. **Foto 23 para llenar el hueco del collage.** Se agregó `maja-25-logo-interior` (el logo visto desde dentro del globo) antes de la última foto. El último trío pasa a ser una fila de 4 (`.photo-row--4`, `sizes` 25vw en computadora). En celular cierra el hueco: quedan 2 + 2 y luego la foto firmada. Se actualizó el conteo a 23 fotos en el inicio, la galería y `llms.txt`. Versión de assets: `?v=20261127r`.
31. **Nueva portada (por retroalimentación: "parece que está cargando").** Se quitó el latido de "cargando" y su JS (`initHeroLoading`). Ahora los cuatro puntos caen y rebotan (una vez); después, uno tras otro, se transforman en figuras: círculo → cuadrado → triángulo → rombo → círculo (ciclo de 10 s). El logotipo ALGOLOCAL y la línea descriptiva pasaron a la portada, sin animación y siempre sólidos; desapareció la sección `.brand` aparte. Abajo hay un "Desliza" con una línea que baja (enlace a `#maja`). Si el usuario pide reducir movimiento, no se anima nada. Versión de assets: `?v=20261127s`.
32. **Figuras al azar.** Las figuras ya no siguen un orden fijo. `heroShapes()` en `main.js` cambia un punto a la vez cada 1.3 s: elige al azar el punto (nunca el mismo dos veces seguidas) y la figura (nunca la que ya tiene), y la transición CSS dura 0.9 s. Se pausa si la portada no está en pantalla o la pestaña está oculta. Versión de assets: `?v=20261127t`.
33. **Más aire entre isotipo y logotipo.** `--hero-gap` pasó de 28 px a 72 px y luego a `clamp(150px, 26vh, 280px)` (unos 230 px en computadora y 220 px en celular). Versión de assets: `?v=20261127v`.
34. **Logotipo justo arriba de "Desliza" y más colores de marca.** En la portada, los puntos quedan al centro y `.hero__brand` (ALGOLOCAL + descripción) va abajo, a `--hero-brand-bottom: 136px`. Colores: "01 · Cliente" en azul (`.label--blue`, en el inicio y en la galería); "Contenido vertical" con un punto verde (`.label--dot-green`); cada crédito lleva un punto (rojo, verde, azul, amarillo); la gota de "Desliza" cambia de color en cada caída. El verde y el amarillo van como punto, no como texto, porque en letra de 11 px no contrastan sobre blanco. Versión de assets: `?v=20261127w`.
35. **El isotipo no baja.** Raúl pidió que los puntos se queden donde estaban, arriba (~1/3 de la pantalla), no al centro. Se resolvió con `--hero-dots-lift: 34vh` como relleno inferior de `.hero`. Versión de assets: `?v=20261127x`.
36. **Talento al final de los créditos.** Nuevo orden: dirección, producción y edición; videografía; fotografía; talento.
37. **Nombres en color.** En los créditos, Raúl Rocha Leos va en azul y Luigi Cardona Pérez en rojo (también en la galería), con `.credits__person--blue/--red`. Versión de assets: `?v=20261127y`.
38. **Cambio de lugar en la galería.** `maja-09-contenedor` y `maja-06-noche` intercambiaron posición: el contenedor va ahora en el par junto a la luna, y el globo de noche abre el trío. Cada lugar conserva su `sizes`.
39. **Corrección de colores en créditos.** Raúl se refería al punto, no a la letra. Los nombres regresan a negro y el punto se asigna por fila (`.credits__row--blue/--red/...`): Dirección (Raúl) azul, Videografía verde, Fotografía (Luigi) rojo, Talento amarillo. Versión de assets: `?v=20261127z`.
40. **Sin logo en la última foto.** Se quitó la firma de ALGOLOCAL (`.photo-sign`) de `maja-03-quemadores`; la foto sigue al final. Los estilos `.photo-sign` se quedan en el CSS por si se usan después.
41. **Isotipo en el centro exacto y más grande.** Se quitó `--hero-dots-lift`: los puntos quedan en el centro de la pantalla. Crecen de 14 a 20 px (separación de 8 px) solo en la portada (`--hero-dot-size`, `--hero-dot-gap`). AGENTS.md y CLAUDE.md todavía dicen 14 px: hay que pedir autorización para actualizarlos. Versión de assets: `?v=20261127za`.
42. **Videografía, una persona por línea.** Andrés (con acento, confirmado por Raúl), Ismael y Raúl van cada uno en su propia línea (`.credits__person`). Versión de assets: `?v=20261127zb`.
43. **Nuevo caso: "México en el Mundial" (Diego Rocas Antillón).** El plan quedó en `docs/plan/2026-11-27-caso-diego-rocas-antillon.md`.
    - **Página nueva:** `/clientes/diego-rocas-antillon` con hero oscuro, la historia, el documental (bloque principal), los 3 bloques de gestión, patrocinadores (Mega Rey como principal), aliado Proclip, créditos y CTA.
    - **Estilos:** van en `assets/css/case.css`. La barra superior `.gallery-bar` se movió a `components.css` porque ya la comparten dos páginas. Hay tokens nuevos: `--fs-display`, `--fs-headline` y `--fs-lead`.
    - **Inicio:** "02 · Cliente" con un bloque oscuro (`.case-cover`) que lleva al caso.
    - **Material faltante:** no hay foto, teaser ni logos. Quedaron placeholders con "PENDIENTE" visible y los patrocinadores escritos como texto en negro.
    - **Indexación:** la página está en `noindex` y fuera de `sitemap.xml` y `llms.txt` hasta que llegue el material.
    - **No se publicaron** montos, contratos ni métricas.
    - Versión de assets: `?v=20261127zc`.
44. **Tráiler del documental en el caso.** Del .mov 4K de 55 s (128 MB) se sacaron estas piezas:
    - **Tráiler web:** 720p con sonido, 13 MB, `preload="none"`, en el bloque del documental.
    - **Loop del hero:** fragmento de 12.5 a 40 s, sin audio. Pesa 3.3 MB en 540p (celular) y 5.6 MB en 720p.
    - **Fotos fijas:** póster del hero, póster del tráiler y la imagen OG de 1200×630.
    - **Portada del caso en el inicio:** usa el loop de 540p con `data-play-on-view`.
    - **Movimiento reducido:** con `respectReducedMotion()` en main.js, el loop se detiene y queda el póster.
    - **Publicación:** la página pasa a `index, follow` y se agregó a `sitemap.xml` y `llms.txt`, con `VideoObject` como tráiler en el JSON-LD.
    - **Pendiente:** solo faltan los logos de los patrocinadores.
    - Versión de assets: `?v=20261127zd`.
45. **Fotos del deck de patrocinio en el caso.** Del PDF "DIEGO ROCAS ANTILLÓN" (Canva, mayo 2026) se tomaron:
    - El retrato en el gimnasio, en "La historia", con un layout de texto e imagen.
    - Tres fotos de entrenamiento como tira bajo "Contenido previo al mundial".
    - El dato "Strawberry Arena" en el bloque de Estocolmo.
    No se usaron las tarifas, el dato de espectadores, los mockups de uniforme (traen marcas que no son patrocinadores confirmados) ni el teléfono. El PDF dice "Tricampeón nacional" y el brief dice "bicampeón nacional en duplas": se dejó lo del brief y se le preguntó a Raúl. El PDF no trae logos de los patrocinadores. Versión de assets: `?v=20261127ze`.

## Decisiones

| Decisión | Motivo |
|----------|--------|
| Canónico `https://algolocal.mx/` sin `www` | Más corto; se redirige `www` desde el hosting (pendiente) |
| `Organization` y no `LocalBusiness` | Faltan dirección completa, teléfono y horario; no se inventan |
| Instagram se carga solo al acercarse a los reels | La portada carga más rápido |
| Fotos y documental quedan comentados en el HTML | No publicar cuadros vacíos; se activan al tener el material |
| Se quitó "Festival del Globo 2026" | No estaba confirmado |
| Se ocultó `/docs/` en robots.txt | No son contenido público (ver handoff #3) |

## Fuentes consultadas

Google Search Central (canonical, robots.txt, Organization), ogp.me, llmstxt.org v2 y la skill `Hainrixz/claude-seo-ai`. El detalle está en [`docs/reference/seo-baseline.md`](../../reference/seo-baseline.md).

## Verificación

- El JSON-LD se valida con `scripts/validate-jsonld.mjs` de la skill: 0 errores y 0 propiedades obligatorias faltantes. Solo sugiere dos recomendadas que no aplican: `Person.sameAs`, sin dato confirmado, y `WebSite.potentialAction`, porque el sitio no tiene buscador.
- `sitemap.xml` es XML válido y `site.webmanifest` es JSON válido.
- Todas las rutas locales existen. La única excepción es la foto de ejemplo dentro del bloque comentado.
- Se probó en Chrome a 1440 px y 390 px. Los reels de Instagram no cargan en local por falta de red, lo cual es esperado.

## Archivos

Nuevos: `AGENTS.md`, `CLAUDE.md`, `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`, `assets/css/*`, `assets/js/main.js`, `assets/img/brand/*`, `assets/img/og/og-default.png` y `docs/**`.
Modificados: `index.html`, `README.md`.

## Problemas encontrados

Ver [`docs/gotchas.md`](../../gotchas.md). Hubo un push rechazado hasta instalar la Claude GitHub App, el dominio de Google ahora se gestiona con Squarespace, y hubo límites para insertar videos en el lienzo de diseño.
46. **Créditos completos del caso México en el Mundial.** Hay 15 filas (`.credits--grid`, una rejilla que se acomoda sola).
    - **Por instrucción de Raúl:** dirección y producción, Raúl; cámara y edición, Leo Olvera; dirección y supervisión de edición, Raúl e Ismael Velázquez Frausto ("Mayo").
    - **Del post de Instagram:** el resto del equipo. Quien no tiene nombre confirmado aparece con su @ y enlace a Instagram.
    - **JSON-LD:** se agregó `editor` (Leo Olvera).
    - **CSS:** el punto de cada rol queda alineado con la primera línea.
    - Versión de assets: `?v=20261127zf`.
47. **Maja en el inicio.** El logotipo animado de Maja va centrado y más grande: 460 px en lugar de 260 (`--client-logo-w-home`). "01 · Cliente" sube de 11 a 15 px (`--fs-client-label`) y sigue a la izquierda. Se quitó la línea entre la portada y el primer cliente (`.client:first-child .client__head`). Versión de assets: `?v=20261127zh`.
48. **"DOCUMENTAL" gigante en la portada del caso en el inicio.** Sustituye a "México en el Mundial" como título del bloque oscuro. Va en mayúsculas y llena el ancho de la pantalla: `--fs-giant` es 14.6vw en computadora y 14vw en celular, medido sin desbordar en 360, 390, 1024, 1440 y 1920 px. La etiqueta de arriba queda "México en el Mundial · En postproducción". Versión de assets: `?v=20261127zk`.
49. **Entrada de la portada en secuencia.** La pantalla empieza en blanco, caen los cuatro puntos y luego ALGOLOCAL aparece poco a poco: 1.6 s de fundido que empieza a los 1.7 s, con la descripción 0.5 s después. Al final (3.4 s) aparece "Desliza" y empiezan las figuras al azar. Los tiempos están en `--brand-in-start`, `--brand-in-dur` y `--shapes-start`, y en `SHAPES_START_MS` de main.js. Con movimiento reducido, todo aparece de inmediato. Versión de assets: `?v=20261127zl`.
50. **ALGOLOCAL "pintado" al entrar.** Cuando tocan piso los puntos (1.2 s), ALGOLOCAL se descubre del centro hacia los lados durante 3 s, de borroso a nítido, relleno con los 4 colores de marca. A los 4.4 s el color se desvanece durante 1.8 s y queda en negro sólido. "Desliza" y las figuras empiezan a los 6 s.
    - **Cómo está hecho:** la capa de color es un `::after` con `content: attr(data-text)` y `background-clip: text`. El h1 es `inline-block` para que el degradado mida lo que mide la palabra.
    - **Tiempos:** `--paint-*` en tokens.css y `SHAPES_START_MS` en main.js.
    - Versión de assets: `?v=20261127zn`.
51. **Se descarta el efecto de pintura** (no le gustó a Raúl). Se vuelve al difuminado simple: ALGOLOCAL pasa de opacidad 0 a 1 en 3 s, `ease-in-out`, en negro, desde 1.2 s. La descripción hace lo mismo desde 2.2 s. "Desliza" y las figuras empiezan a los 5 s. Versión de assets: `?v=20261127zo`.
52. **Figuras por rondas y el evento bajo "DOCUMENTAL".**
    - **Figuras:** `heroShapes()` ahora cambia los 4 puntos por rondas. En cada ronda cada punto cambia una vez, en un orden al azar (Fisher–Yates), y la ronda nueva no empieza con el último punto de la anterior. Así ningún punto repite hasta que cambiaron todos.
    - **Portada del caso en el inicio:** debajo de "DOCUMENTAL" se agregó "Mundial de HYROX 2026 · Estocolmo" con la bandera de Suecia en SVG (no emoji: en Windows sale como letras).
    - Versión de assets: `?v=20261127zp`.
53. **Las figuras empiezan al caer los puntos.** `SHAPES_START_MS` pasa a 1600 ms, sin esperar a ALGOLOCAL. "Desliza" sigue a los 5 s con su propio token, `--cue-start`. Versión de assets: `?v=20261127zq`.
54. **Más variedad en las figuras, evento más grande y foco de colores.**
    - **Figuras:** `freshShape()` elige entre las figuras que no tiene ningún otro punto, así las 4 tienden a ser distintas. Si no queda ninguna libre, cualquiera menos la actual.
    - **Evento:** "Mundial de HYROX 2026 · Estocolmo" sube a `clamp(22px, 4.6vw, 72px)`.
    - **"DOCUMENTAL":** ya no se pone gris al pasar el cursor (el `a:hover` global lo pintaba con `--color-muted`). Ahora, por donde pasa el cursor, las letras se pintan con los 4 colores acomodados como el isotipo. Cómo está hecho:
      - `colorSpotlight()` en main.js; solo funciona con mouse (`hover: hover`).
      - Dos capas de fondo con `background-clip: text`.
      - `@property --spot` para que el foco crezca y se encoja suave.
    - Versión de assets: `?v=20261127zr`.    - **Ajuste:** con 4 figuras para 4 puntos, cualquier cambio repetía una figura. Se sumaron pentágono y hexágono (6 en total) para que siempre haya figuras libres. Todas las figuras usan polígonos de 6 puntos en el mismo orden para que `clip-path` se transforme suave.
55. **Ajustes de la portada del caso.** "Mundial de HYROX 2026 · Estocolmo" queda centrado. El foco bajo el cursor en "DOCUMENTAL" pasa a un solo color: rojo ALGOLOCAL (`--spot-color`). Versión de assets: `?v=20261127zt`.
56. **Caso Diego con el estilo del deck y logos reales de patrocinadores.**
    - **Logos:** el PDF no traía logos de los patrocinadores (sus mockups de uniforme usan marcas que no patrocinaron). Se sacaron de los cuadros 4K del tráiler: Grupo Megarey en 1.5 s; Suelas Aplasa, WAYFAR y P&L Grupo Comercial en 8.5 s. Se pasaron a negro de una sola tinta con transparencia (`assets/img/clients/diego-rocas-antillon/sponsors/`). Proclip sigue como texto porque no aparece en el tráiler.
    - **Del deck se tomó:**
      - El nombre "DIEGO ROCAS" sólido + "ANTILLÓN" en contorno.
      - La sección "México en alto": se armó la bandera (con su máscara) sobre la ciudad en blanco y negro.
      - "18 JUNIO" con "JUNIO" en contorno sobre la foto de la Strawberry Arena.
      - El tríptico PRE / DURANTE / POST competencia en el bloque del documental. Pre es foto del deck; durante y post son cuadros del tráiler.
      - La foto "Hagamos historia" de fondo del CTA.
      - Una foto en blanco y negro de la serie documental en la tira.
    - **Letra de titulares del caso:** Bebas Neue (SIL OFL), alojada en `assets/fonts/bebas-neue/` con su licencia. Se bajó con `npm pack @fontsource/bebas-neue`, porque Google Fonts no carga en el entorno de prueba.
    - **No se usó del deck:** tarifas, "+50,000 espectadores", mockups de uniforme, el logo de HYROX ni el teléfono.
    - Versión de assets: `?v=20261127zw`.
57. **Portada del caso Diego con foto.** El hero de `/clientes/diego-rocas-antillon` cambia el loop del tráiler por el retrato de Diego recargado en el rack de mancuernas. Lleva un degradado oscuro a la izquierda y abajo para que se lea el texto.
    - **Para no repetir la foto:** en "La historia" va ahora la foto del trineo, y la tira queda con 2 fotos (`.case-strip--2`).
    - **Video:** se borró `hero-loop-720.mp4`, que ya no se usaba. El loop de 540p sigue en la portada del caso en el inicio.
    - Versión de assets: `?v=20261127zx`.
58. **Se quita "México en alto"** (no le gustó a Raúl): se borraron la sección, sus estilos y las imágenes `mexico-en-alto-*`. Versión de assets: `?v=20261127zy`.
59. **Caso Diego: orden y logos.** "18 JUNIO" pasa a ser la segunda pantalla y "La historia" la tercera. Los logos de los patrocinadores quedan centrados y más grandes:
    - Megarey: `clamp(200px, 24vw, 340px)` de alto.
    - Aplasa y P&L: hasta 96 px.
    - WAYFAR: hasta 52 px.
    - Versión de assets: `?v=20261127zz`.
60. **Nuevo cliente: Moana · Costa Rica** (`#moana`, después de Maja). Cobertura diaria tipo vlog de un viaje en grupo.
    - **Contenido:** 3 reels de Instagram en fila, en este orden: `DboNCi-JCqD`, `DbvaS_dRpim`, `Dbs0vBzRPp2`. Se reutiliza el componente `.reel` / `.client__reels` de Maja. El modificador `.client__reels--3` pone los 3 en fila con `--reel-w-3: 400px`, porque Instagram no deja que el embed mida menos de 326 px.
    - **Clases nuevas:** `.reel__caption` (texto bajo cada reel) y `.client__handle` (@moana.hauu).
    - **Numeración:** Diego pasa a "03 · Cliente".
    - **PENDIENTE visible:** la descripción y el "Día X · excursión" de cada reel. El brief trae los marcadores sin llenar y no se inventaron.
    - **Autoplay:** los embeds de Instagram no lo permiten (ni con atributos ni con parámetros). Se avisó a Raúl con alternativas y no se cambió el enfoque sin su visto bueno. Los reels de Maja tampoco se reproducen solos por la misma razón.
    - **Celular:** responsivo pendiente por instrucción. Por ahora los 3 reels van uno debajo de otro para no salirse de la pantalla.
    - **llms.txt:** se agregó Moana.
    - Versión de assets: `?v=20261128a`.
61. **Moana va después de Diego.** Orden: 01 Maja, 02 Diego Rocas Antillón, 03 Moana.
62. **Moana se quita del sitio por ahora** (lo pidió Raúl). Se borraron la sección de `index.html` y su línea en `llms.txt`. Los estilos (`.client__reels--3`, `.reel__caption`, `.client__handle`, `--reel-w-3`) se quedan para cuando regrese. El marcado completo está en el commit `0a222c6` y se recupera con `git show 0a222c6:index.html`.
63. **Caso Diego: otra foto para "DURANTE".** La anterior (cara en la máquina de remo) no le gustó a Raúl. Ahora va un cuadro del tráiler (16 s) con el atleta de gorra roja empujando el trineo. El archivo tiene nombre nuevo (`fase-durante-trineo-*`) para que el caché de 7 días de las imágenes no muestre la vieja.
64. **Tríptico: palabras abajo.** "PRE COMPETENCIA", "DURANTE" y "POST COMPETENCIA" pasan a la parte de abajo de cada foto para no tapar las caras. Versión de assets: `?v=20261128b`.
65. **Tríptico: POST en blanco y negro.** Con `.case-phase--bw` (filtro gris), solo "DURANTE" queda a color. Versión de assets: `?v=20261128c`.
66. **Tríptico completo en blanco y negro.** "DURANTE" también lleva `.case-phase--bw`. Versión de assets: `?v=20261128d`.
67. **Menú a pantalla completa (opción B) y 4 subpáginas.** El plan está en `docs/plan/2026-11-27-subpaginas-y-menu.md`.
    - **Menú:** botón "Menú" fijo arriba a la derecha. Abre una pantalla blanca con Proyectos (rojo), Servicios (verde), Nosotros (azul) y Contacto (amarillo), más el correo y el Instagram. Se cierra con "Cerrar", con Esc o al elegir una opción, y marca la página actual con `aria-current`.
      - Archivos: `partials/menu.html`, `assets/css/menu.css` e `initMenu()` en main.js.
      - `scripts/sync-partials.py` copia el menú a todas las páginas, entre marcadores `<!-- partial:menu -->`.
      - `partials/` queda fuera del deploy (`.vercelignore`).
    - **Páginas nuevas** (generadas con `scripts/new-page.py`, que arma el head completo de SEO; estilos en `assets/css/pages.css`):
      - `/proyectos`: Maja y México en el Mundial.
      - `/servicios`: 4 servicios, cada uno con su caso real.
      - `/nosotros`: datos confirmados; foto y presentación de Raúl en PENDIENTE.
      - `/contacto`.
    - **Barras superiores:** se quitó el "← Volver" de las páginas internas (el isotipo lleva al inicio y el menú hace lo demás).
    - **SEO:** `sitemap.xml` y `llms.txt` actualizados.
    - **Sin cambio:** las direcciones `/clientes/…` siguen igual hasta que Raúl decida.
    - Versión de assets: `?v=20261128e`.
68. **Menú abierto: azul, letras blancas y centrado.** Fondo `--brand-blue`, palabras y pie en blanco, todo centrado. El punto azul (Nosotros) lleva un aro blanco para verse. "Cerrar" va blanco sobre el azul. Versión de assets: `?v=20261128f`.
69. **Corrección:** Raúl se refería al botón, no al menú abierto. El menú abierto regresa a blanco con letras negras alineadas a la izquierda. El botón "Menú" / "Cerrar" va arriba al centro, azul ALGOLOCAL con letras blancas. Versión de assets: `?v=20261128g`.
70. **En el inicio, el botón "Menú" aparece con el mismo difuminado que ALGOLOCAL:** empieza a los 1.2 s y dura 3 s. Va en hero.css, que solo carga el inicio. En las demás páginas el botón aparece normal. Versión de assets: `?v=20261128h`.
71. **El botón "Menú" se va al bajar la página y regresa al subir.** Clase `.is-away` desde `initMenu()`: se desliza hacia arriba y se desvanece. Versión de assets: `?v=20261128i`.
72. **/nosotros con la foto y la presentación de Raúl.**
    - **Foto:** fondo blanco, en `assets/img/team/` en 600, 900 y 1200 px.
    - **Texto:** en su voz, tomado de sus historias de Instagram ("me dedico a conectar", ver, escuchar y contar historias, "personas que luchan por sus sueños") y del tono de la marca (directo y cálido). No se incluyó la mención a Dios.
    - **Opciones:** se le dieron 3 opciones de tono para elegir.
    - Versión de assets: `?v=20261128j`.
73. **Raúl confirma la opción A** del texto de /nosotros (la que ya estaba publicada).
74. **/nosotros: foto sin fondo, texto en azul y franja divisoria.**
    - **Foto:** se recortó con `rembg` (modelo isnet-general-use) y quedó en PNG con transparencia: 900 px cuantizado a 132 KB, más WebP con alfa en 600, 900 y 1200 px. Los nombres son nuevos para que el caché no muestre la foto anterior.
    - **Texto:** el bloque de Raúl va en azul ALGOLOCAL (`.about--blue`).
    - **Franja:** `.page-band` es una franja azul de borde a borde (`--band-h: 24px`) antes del equipo, que después se llenará con Luigi, Andrés y Mayo.
    - **Higgsfield:** las versiones con bigote y sonrisa (Seedream 5.5 y Nano Banana Pro) no se pueden descargar desde el entorno porque el proxy bloquea los dominios de Higgsfield. Si Raúl elige una, la tiene que mandar.
    - Versión de assets: `?v=20261128k`.
75. **Ajustes en /nosotros.** La descripción baja a 14 px y va en negro. Solo el nombre y el cargo quedan en azul. La franja azul queda pegada justo al final de la foto. Versión de assets: `?v=20261128l`.
76. **/nosotros: el texto sigue la silueta de Raúl.** En computadora la foto va corrida 10vw a la derecha y el texto rodea el contorno con `shape-outside` sobre el PNG sin fondo (`shape-margin: 28px`).
    - **Detalle técnico:** la imagen tiene que ser la que flota (`figure` y `picture` con `display: contents`). Si flota el `figure`, Chrome no aplica el contorno y el texto queda en línea recta.
    - **Celular:** sin cambio, el texto va arriba y la foto abajo.
    - Versión de assets: `?v=20261128n`.
77. **/nosotros: foto más al centro y texto sin encimarse en el brazo.** El PNG nuevo (`raul-rocha-leos-silueta-*`) lleva un 12 % de margen transparente a la derecha. Así el `shape-margin` (40 px) tiene espacio dentro de la caja de la imagen y el texto se separa del brazo; antes el contorno se cortaba en la orilla de la foto y el texto tocaba el brazo. La foto se corre `--about-shift: 20vw`. Versión de assets: `?v=20261128o`.
78. **/nosotros en celular: primero la foto (centrada) y después el texto.** La franja queda debajo del texto, con aire. Versión de assets: `?v=20261128p`.
79. **/nosotros en celular: la franja azul va justo debajo de la foto y después el texto** (`.page-band--mobile` dentro de `.about`). En computadora sigue `.page-band--desktop`, pegada al final de la foto. Versión de assets: `?v=20261128q`.
80. **/contacto: encuesta breve "¿Nos cuentas de tu empresa?".** Pide nombre, correo o WhatsApp y tres preguntas:
    - **Descripción de la empresa:** texto libre.
    - **Trabajadores:** 1–10, 11–50, 51–250 o más de 250.
    - **Facturación anual en MXN:** hasta $4 M, de $4 a $100 M, de $100 a $250 M, más de $250 M o "prefiero no decir". Los rangos siguen la estratificación MIPYME de Economía.
    - **Envío:** el sitio no tiene servidor, así que `initContactForm()` valida los campos y abre la app de correo con las respuestas ya escritas (mailto a raulrochaleos@algolocal.mx). Para que llegue sin abrir el correo haría falta un servicio de formularios (pendiente de decidir).
    - Versión de assets: `?v=20261128r`.
81. **/contacto reordenado.** La página empieza con la encuesta: "Contacto" + h1 "Cuéntanos de tu empresa", sin pregunta. Se quitó "¿Hacemos algo juntos?". La tipografía de la encuesta es más bold: etiquetas en 700 y en negro, respuestas en 600, opciones con borde negro de 2 px y texto en 700. Al final queda solo "Datos de contacto" (correo, Instagram y León). Versión de assets: `?v=20261128s`.
82. **Encuesta de /contacto ajustada.** La facturación ahora va en rangos más graduales: hasta $1M, $1–4M, $4–10M, $10–25M, $25–50M, $50–100M, $100–250M, más de $250M y "Prefiero no decir". Se agregó la pregunta 2, "¿Qué servicio necesitas?", de opción múltiple: Producción audiovisual, Fotografía, Documental, Contenido para redes, Proyecto completo y "Aún no lo sé". Hay que marcar al menos una (validado con `syncRequireOne` en main.js), y las elegidas van en el correo. Versión de assets: `?v=20261128t`.
83. **Encuesta centrada y sin bold.** Tanto la encuesta como "Datos de contacto" quedan centrados. Se quitó el bold: etiquetas en 500, bordes de 1 px y opciones en peso normal. Cada pregunta tiene su color de marca con la clase `brief__q--{color}` y la variable `--q-color`: 1 rojo, 2 verde, 3 azul, 4 amarillo. El color se usa en el punto junto a la pregunta (que sigue en negro) y en el relleno de la opción elegida. En amarillo el texto va en negro para que se lea. Versión de assets: `?v=20261128u`.
84. **Encuesta, pregunta 2.** La opción "Proyecto completo" se cambió por "Estrategia de marketing", porque la anterior era ambigua.
85. **"Estrategia de marketing" pasa al primer lugar** entre las opciones de servicio, como la opción principal.
86. **Preguntas de la encuesta con signos ¿?** Quedan así: "1. ¿A qué se dedica tu empresa?", "2. ¿Qué servicio necesitas?", "3. ¿Cuántas personas trabajan ahí?" y "4. ¿Cuánto factura al año? (MXN)".
87. **El correo de contacto pasa a `contacto@algolocal.mx`** y reemplaza a raulrochaleos@ en todo el sitio: menú (partial), pies de página, CTAs, 404, JSON-LD (email y contactPoint), llms.txt, el formulario (`TO` en main.js) y la plantilla `scripts/new-page.py`. Versión de assets: `?v=20261128v`.
88. **Texto de ayuda de la pregunta 1 con signos ¿?** Queda como "¿Qué hacen, a quién le venden y qué te gustaría lograr?".
89. **Propuesta de Servicios: "Cuatro círculos, cuatro servicios"** (plan en `docs/plan/2026-11-27-servicios-propuesta.md`). Vista previa en `/servicios-propuesta`, con `noindex` y fuera del sitemap. Lleva su propio CSS en `assets/css/services.css`. La página tiene:
    - Portada: el isotipo en 2×2 como mapa. Los círculos se transforman por turnos en su figura: rombo para Estrategia, cuadro para Producción, play para Documental y hexágono para Redes.
    - Una sección por servicio: pregunta, respuesta, "Qué incluye" (sacado de las fases de la propuesta Elabs), trabajo real y liga al caso.
    - "Cómo trabajamos", en 4 pasos.
    - Cierre "¿Cuál es tu círculo?": cada círculo abre /contacto con el servicio ya marcado (`?servicio=`, con `preselectService` en main.js).
    - Versión de assets: `?v=20261128w`.
90. **/nosotros: Andrés Alcalá Márquez, con el amarillo.** Su bloque es el espejo del de Raúl: foto a la derecha y el texto rodea la silueta por la izquierda. Su nombre y su cargo van en amarillo y lleva franja amarilla. Va con su propia descripción.
    - Foto: por ahora en blanco y negro (`andres-alcala-marquez-silueta-bn-*`), sin fondo y con 12 % de margen transparente a la izquierda.
    - CSS: el contorno de cada silueta va en `--about-shape` (`.about--raul`, `.about--andres`), el espejo en `.about--right` y la franja en `.page-band--yellow`.
    - Versión de assets: `?v=20261128x`.
91. **Foto de Andrés a color, sin cambiar el rostro.** No se usó la imagen generada por IA, porque altera la cara. Se coloreó a mano en el espacio LAB: la luminosidad (L) es la de la foto original, igual pixel por pixel, y solo se agregó color en piel, cabello y labios con máscaras suaves. Se quitó el fondo con el mismo recorte. Archivos `andres-alcala-marquez-silueta-color-*`; se borraron los `-bn-`. Versión de assets: `?v=20261128y`.
92. **Foto de Andrés con más color.** Piel más cálida y cabello café, con el rostro igual: la L sigue siendo la original. Archivos `-color2-`, por la caché de imágenes. Versión de assets: `?v=20261128z`.
93. **La foto de Andrés ahora mide lo mismo de alto que la de Raúl.**
    - Computadora: `--about-photo-w: 396px` en `.about--andres`, 612 px de alto en las dos.
    - Celular: el `max-width` es el 80.5 % del de Raúl.
    - Versión de assets: `?v=20261129a`.
94. **Andrés queda en el centro exacto de la página (computadora).** Se usa `padding-right: calc(50% - var(--about-photo-w) * 0.44)`; el 0.44 compensa el 12 % de margen transparente. El texto lleva `padding-left: 6vw`. Versión de assets: `?v=20261129b`.
95. **Andrés centrado también en celular y tablet.** La figura lleva `margin-inline: auto` y la imagen `translateX(-6%)`, que compensa el margen transparente. Versión de assets: `?v=20261129d`.
96. **Reels de Maja: likes en lugar de reproducciones.** Se usan las capturas de Raúl: 2,003 en el del globo y 1,591 en el del stand, con un ícono de corazón y la etiqueta "likes". Las reproducciones (3.1M y 1.6M) no se podían confirmar.
97. **Reels de Maja: vuelven las reproducciones y se agregan los likes correctos.** Raúl confirmó el orden. Debajo de las reproducciones va una línea más chica con corazón: 875 likes en el globo y 983 en el stand, según el embed de Instagram. Los 2,003 y 1,591 eran de otros reels. Versión de assets: `?v=20261129e`.
98. **Likes de los reels según la app de Instagram.** Raúl aclaró que el reel del fuego es el del globo y que el de Jorge es el del stand. Quedan 2,003 y 1,591 likes. El embed muestra 875 y 983, cifras distintas a las de la app.
99. **Se quitaron los likes de los reels** a pedido de Raúl. Quedan solo las reproducciones (3.1M y 1.6M). Versión de assets: `?v=20261129f`.
100. **La propuesta de Servicios ya es /servicios.** Raúl la aprobó ("Actualízalo").
    - `servicios.html` se regeneró con `new-page.py`: indexable, con canonical a /servicios y con `services.css`.
    - Se borró `servicios-propuesta.html` y quedó una redirección 301 de /servicios-propuesta a /servicios en `vercel.json`.
    - Se quitaron de `pages.css` los estilos viejos `.service*` y se actualizó llms.txt.
    - Versión de assets: `?v=20261129g`.
101. **/servicios: los cuatro círculos flotan y cada uno abre su servicio** como panel a pantalla completa que crece desde el círculo. Se agregaron `floatingCircles()` y `servicePanels()` en main.js y el botón "Cotiza este servicio" en cada panel. Se quitó el cambio automático de figuras; queda el cambio al pasar el cursor. Versión de assets: `?v=20261129i`.
102. **/servicios con física real.**
    - Los círculos son cuerpos con masa según su área y flotan sin gravedad.
    - Los choques entre ellos son elásticos: conservan momento y energía, y la dirección de salida depende del ángulo del golpe. Contra las paredes rebotan como espejo.
    - Hay 4 sub-pasos por cuadro para que no se atraviesen.
    - Se pueden agarrar y aventar con el mouse o el dedo; luego frenan suave a su velocidad de crucero. Un toque sin arrastrar abre el servicio.
    - El nombre del servicio va dentro del círculo, en blanco. Flotando ya no cambian de figura.
    - Versión de assets: `?v=20261129j`.
103. **/servicios: arreglo para el navegador de Instagram.** Se agregó el respaldo `vh` para `svh`, la medición robusta con ResizeObserver y el ocultar los círculos hasta `.is-ready` (ver gotchas). También se quitaron los números de los círculos: solo dicen el nombre del servicio. Versión de assets: `?v=20261129k`.
104. **/servicios:** el título ahora es "¿Cómo trabajamos?", con sus signos. Los círculos de "¿Cuál es tu círculo?" son más chicos y van los 4 en una sola fila, también en celular. Versión de assets: `?v=20261129l`.
105. **Encuesta de /contacto, versión 3.**
    - Nueva pregunta 2: "¿Cuál es tu objetivo?", de opción múltiple y obligatoria. Opciones: Posicionar mi marca, Vender un producto, Vender un servicio, Lanzar algo nuevo, Conseguir más clientes, Crecer en redes sociales, Contar la historia de mi marca, Cubrir un evento, Atraer patrocinadores y Otro.
    - Las preguntas se renumeraron (1 a 5) y los colores van azul, rojo, verde, amarillo y azul.
    - Los datos ahora son "Tu correo" (obligatorio, tipo email) y "WhatsApp" (opcional).
    - El texto de entrada ahora dice "Cinco preguntas rápidas…".
    - Al enviar, la encuesta se oculta y aparece un mensaje de lista de espera: se revisa la propuesta, después llega un correo para agendar Google Meet, y la elaboración de la propuesta cuesta $2,550 MXN. También recuerda darle enviar al correo que se abrió.
    - Versión de assets: `?v=20261129n`.
106. **Portada de Diego en celular: el texto ya no toca al sujeto.** El orden ahora es nombre y título arriba, la foto en medio (fundida en negro arriba y abajo con mask-image) y el texto y la etiqueta abajo. Se quitó el degradado que iba encima de la foto. La versión de computadora no cambió. Versión de assets: `?v=20261129o`.
107. **Portada de Diego en celular, según el boceto de Raúl.** La foto vuelve a ocupar toda la pantalla, pero arranca 120 px más abajo y se funde con el negro, para que la cabeza nunca quede debajo del título. El título va hasta arriba, en el negro. La descripción y la etiqueta van en una columna angosta a la izquierda (41 %), junto a la cara y sin tocarla. Se revisó en pantallas de 375×667, 390×844 y 430×932. Versión de assets: `?v=20261129q`.
108. **Portada de Diego en celular, proporción en tercios.**
    - Arriba va el título más grande (19vw), con el corte fijo "México en / el Mundial" (`<br>`).
    - En medio, la descripción en una columna del 42 %, junto a la cara.
    - Abajo, la etiqueta pegada al margen inferior (`margin-top: auto`).
    - La portada cabe completa en la primera pantalla: mide `100svh - 80px`, el alto de la barra superior.
    - La foto arranca al 32 % y se funde con el negro.
    - Versión de assets: `?v=20261129r`.
109. **/nosotros: Luigi Cardona Pérez, con el rojo.**
    - Se le quitó el fondo con rembg isnet, se recortó la franja de Instagram de abajo y se limpió el halo azul del cabello.
    - Su bloque va como el de Raúl: foto a la izquierda y el texto rodea la silueta. Nombre, cargo ("Fotógrafo") y franja en rojo.
    - Mide 612 px de alto, igual que Raúl (`--about-photo-w: 461px`).
    - La descripción queda como PENDIENTE.
    - Se corrigió el ancho de Andrés en celular (factor 0.757) para que los tres midan lo mismo de alto.
    - Versión de assets: `?v=20261129s`.
110. **Luigi más chico y centrado.** Mide ≈85 % del alto de Raúl: 521 px en computadora y 348 px en celular. Queda en el centro exacto de la página en todos los tamaños.
    - Computadora: `padding-left: calc(50% - w * 0.44)`.
    - Celular: `translateX(6%)` más `margin-inline: auto`.
    - Versión de assets: `?v=20261129t`.
111. Se quitó de /nosotros la lista "Equipo · Con quién hemos trabajado" (HTML y CSS `.about-team*`). En /contacto, el texto de la pregunta 1 ahora va centrado y el borde de cada opción toma el color de su pregunta (`--q-color`). Versión de assets: `?v=20261129u`.
112. **Fotos de /nosotros con la misma temperatura de color.** La referencia es la de Raúl: piel con a≈15 y b≈20 en LAB.
    - Luigi: se le dio más calidez y saturación en medios tonos y piel, se quitó el tinte azul y se subieron un poco los medios. Archivos `-v2-`.
    - Andrés: un poco más cálido, con la L intacta, así que el rostro queda igual. Archivos `-color3-`.
    - Medición en la piel después del ajuste: Raúl (14.7, 19.6), Andrés (14.4, 18.9), Luigi (12.9, 18.0).
    - Versión de assets: `?v=20261129v`.
113. **Reels de Maja: caben en la pantalla junto con sus views.** El ancho del reel depende del alto de la pantalla: `--reel-w: clamp(326px, calc((100vh - 290px) / 1.25), 540px)`. El embed mide ≈ 1.25 × ancho + 170 px. El espacio reservado mientras carga se calcula igual. Por ejemplo, en una laptop de 760 px de alto cada reel mide 376 px de ancho (antes 540). Versión de assets: `?v=20261129w`.
114. **Inicio: menos aire entre los créditos de Maja y "02 · Cliente".** El padding inferior de `.credits` pasó de 120 px a 40 px. La etiqueta "02 · Cliente" ahora va en rojo (`.label--red`); "01 · Cliente" sigue en azul. Versión de assets: `?v=20261129x`.
115. **Portada "Documental" en el inicio: el video queda de fondo.** Opacidad 0.38 (0.48 al pasar el cursor) sobre negro, más `blur(2px) brightness(0.8)` y `scale(1.04)` para que no se note lo pixeleado. Versión de assets: `?v=20261129y`.
116. **"Mundial de HYROX 2026 · Estocolmo" más chico y centrado.** Tamaño `clamp(15px, 2.3vw, 34px)` (antes hasta 72 px) y `margin-top: -10px` para pegarlo a "DOCUMENTAL". La bandera va con posición absoluta a la derecha, así que el centrado es el del texto solo. Versión de assets: `?v=20261129z`.
117. **/nosotros: el texto de Andrés se recarga a la derecha** (`text-align: right`): cada renglón termina pegado a su contorno con shape-outside, en espejo de Raúl. Versión de assets: `?v=20261130a`.
118. **/nosotros: Andrés y su texto se centran juntos, como bloque.** La columna de texto mide ≈400 px y va junto a la foto, con el mismo margen a cada lado: en 1280 px quedan 246 y 242 px. Antes solo la foto iba centrada. Versión de assets: `?v=20261130b`.
119. **Bio de Raúl, primer párrafo:** "La respuesta corta: me dedico a conectar." cambió a "Con el tiempo entendí que me dedico a conectar." (opción 1 elegida por Raúl).
120. **Bio de Raúl, segundo párrafo** (opción C elegida por Raúl): ahora dice "Veo a las personas, las escucho y cuento sus historias con cámara y con estrategia, para que lleguen a donde tienen que llegar." Se quitó "con el equipo que haga falta".
121. **Bio de Raúl:** "Muchas veces me preguntan a qué me dedico y me congelo. Con el tiempo entendí que me dedico a CONECTAR." "Conectar" va en mayúsculas y en azul (`.about__key`). Versión de assets: `?v=20261130c`.
122. **Precio de la propuesta en /contacto:** ahora dice "$2,550 MXN + IVA", como confirmó Raúl. En la bio de Andrés, "PRESENTE" va en mayúsculas y en amarillo (`.about__key`, que toma el color de cada persona). Versión de assets: `?v=20261130d`.
123. **Sin zonas muertas** (opciones B, C, D y F; sin WhatsApp).
    - **Pie global** como partial (`partials/footer.html`, con marcador en `new-page.py`): botón azul "Cotiza tu proyecto" y mini menú Proyectos · Servicios · Nosotros · Contacto.
    - **`.next-step` al final de cada página**, con color rotando:
        - Inicio → Servicios
        - Servicios → Nosotros
        - Nosotros → Proyectos
        - Proyectos → Servicios
        - Diego → Maja
        - Fotos de Maja → Diego
    - **`.inline-cta` a media página:** después de los reels de Maja ("¿Quieres contenido así para tu marca?") y después del tráiler de Diego ("¿Tienes una historia que contar?"). Las dos abren la encuesta con su servicio ya marcado.
    - **`.brief__next` en el mensaje final de /contacto:** ligas a proyectos y al equipo.
    - Versión de assets: `?v=20261130e`.
124. "Mira nuestros proyectos" cambió a "Ve nuestros proyectos" (en /nosotros y en el mensaje final de /contacto).
125. **Caso Diego: nueva sección "Detrás de cámara · Así lo filmamos".**
    - 13 fotos del rodaje de las entrevistas, en `assets/img/clients/diego-rocas-antillon/bts/` (webp de 900 y 1600, y jpg de 1600).
    - Va después del bloque del documental.
    - Cuadrícula editorial (`.case-bts`): una foto ancha 21:9 y luego dos de 3:2, que se repiten; en celular, una columna.
    - En los alt no se nombra a nadie que no aparezca en la claqueta.
    - Versión de assets: `?v=20261130f`.
126. **Créditos de Diego:** se agregó a Gaby (@gabriacbdo) como cámara 2 en la fila "Cámara", y su nombre también aparece en "Video de entrevistas". Su nombre completo queda pendiente.
127. /servicios: "Qué incluye" ahora es "¿Qué incluye?" en los 4 servicios.
128. **Caso Diego: "Detrás de cámara" pasó al final, justo antes de los créditos.** Así primero se ve lo que hicimos (documental, proyecto completo, patrocinadores y Proclip) y después cómo lo hicimos.
129. **Nuevo caso: Toño Navarro · "Toda una vida en 1:30"** (`/clientes/tono-navarro`).
    - Es el video de presentación del político de San Francisco del Rincón. Raúl hizo la dirección creativa (preproducción), la dirección en set y la edición. La grabación fue de Difraxion Group.
    - La idea: Toño frente a sus versiones de 15 y 23 años, creadas con IA a partir de fotos suyas.
    - Datos de trayectoria tomados de fuentes públicas: Wikipedia, La Silla Rota (22/07 y 22/09/2026) y CEonline.
    - La página tiene: portada (fotograma del video), El reto, La idea (fotograma con las versiones), El video (mp4 de 720p, 9 MB, con `preload="none"`), Nuestra parte y Créditos.
    - Imágenes en `assets/img/clients/tono-navarro/`, sin los subtítulos (recortadas), y OG en `og-tono-navarro.jpg`. JSON-LD de tipo VideoObject.
    - Se agregó a /proyectos (03), al sitemap y a llms.txt. "Siguiente proyecto" de Diego ahora lleva a Toño, y el de Toño a Maja.
    - Versión de assets: `?v=20261130g`.
    - Nota: el nombre correcto de la productora es "Difraxion Group" (León, Gto.); Raúl escribió "difeaxion".
130. **Caso de Toño, ajustes pedidos por Raúl.**
    - Portada: ahora es el logotipo de Toño Navarro sobre fondo blanco (`.case-logo-hero`). El logo se sacó del primer segundo del video como PNG con transparencia (`logo-tono-navarro-v2.png`).
    - Se quitaron los fotogramas fijos, que se veían pixeleados.
    - "La idea" ahora es un clip de 8 s en loop que se reproduce solo y sin sonido (`versiones-loop.mp4`, 0.9 MB, `data-play-on-view`).
    - El video completo usa el logo como imagen previa.
    - La tarjeta de /proyectos y la imagen OG muestran el logo sobre blanco.
    - Versión de assets: `?v=20261130h`.
131. **Caso de Toño, segunda ronda.**
    - Menos espacio muerto: portada sin alto mínimo y secciones `.case-section--tight` de 56 px. La página bajó de 5,685 px a 3,337 px.
    - La etiqueta dice "Marketing político · San Francisco del Rincón, Gto.", y también se agregó "Marketing político" en /proyectos y en llms.txt.
    - En la pregunta del reto, ¿ va en rojo y ? en azul (`.q-mark--*`).
    - Se quitó el clip en loop, que duplicaba el video: ahora solo está el video con sonido, dentro de "La idea", y se eliminó la sección "El video".
    - Versión de assets: `?v=20261130i`.
132. **Caso de Toño:** "El reto" y "La idea" van lado a lado en computadora (`.case-duo`, dos columnas) y una debajo de otra en celular. El video con sonido queda debajo, en su banda oscura. Solo el ? final va en azul. Versión de assets: `?v=20261130j`.
133. **Inicio: se agregó "03 · Cliente · Toño Navarro"** (etiqueta verde), después de Diego. Va como tarjeta blanca con el logotipo (`.logo-cover`), con "Marketing político · San Francisco del Rincón, Gto.", "Toda una vida en 1:30" y "Ver el caso". Regla de Raúl: todos los proyectos van en la página principal, en orden, uno debajo del otro. Versión de assets: `?v=20261130k`.
134. **Nuevo caso: Regalando Sonrisas** (`/clientes/regalando-sonrisas`), como responsabilidad social.
    - ALGOLOCAL dona su servicio desde 2023 y 2026 es su cuarta edición. Los textos salen de lo que contó Raúl.
    - La página tiene: portada, "¿Qué es Regalando Sonrisas?" junto a "Nuestra parte", el video de YouTube (embed youtube-nocookie, lazy) y "De la cartita al regalo" en 4 pasos.
    - Se agregó en el inicio (04 · Cliente, amarillo), en /proyectos (04), en el sitemap y en llms.txt. "Siguiente proyecto": Toño lleva a Regalando Sonrisas y esta a Maja.
    - **PENDIENTE: el logotipo.** Por ahora el nombre va en texto en la portada, en la tarjeta del inicio y en /proyectos. La imagen OG es la genérica.
    - Versión de assets: `?v=20261130l`.
135. **Regalando Sonrisas: ya lleva el logotipo.**
    - Se sacó de una foto de pantalla que mandó Raúl: se recortó, se corrigió la iluminación (dividiendo entre el fondo desenfocado), se subió un poco la saturación, se volvió transparente el fondo blanco y se quitaron las manchitas. Archivo: `assets/img/clients/regalando-sonrisas/logo.png` (959×584).
    - Se muestra a 380 px como máximo, donde se ve nítido.
    - Está en la portada del caso, en la tarjeta del inicio, en /proyectos (`tarjeta-1600`) y en la imagen OG (`og-regalando-sonrisas.jpg`).
    - Se intentó redibujarlo con colores planos, pero se descartó porque deformaba el logo.
    - Versión de assets: `?v=20261130n`.
136. **Inicio: Toño y Regalando Sonrisas muestran su contenido, no solo el logo** (`.client-feature`). Arriba va una línea con el logo chico y "Ver el caso"; debajo, el video.
    - Toño: clip de 12 s en loop, sin sonido y en autoplay (`inicio-loop.mp4`, 1.3 MB, sin subtítulos).
    - Regalando Sonrisas: el video de YouTube embebido con autoplay, sin sonido y en loop.
    - Versión de assets: `?v=20261130o`.
137. **/nosotros: Ismael Velázquez Frausto, "Mayo", con el verde.**
    - Va como Andrés: foto a la derecha, texto recargado a la derecha siguiendo su silueta y el bloque centrado.
    - Su descripción va sin "Soy Mayo". "VIVIR" va en mayúsculas y en verde (`.about__key`), igual que CONECTAR y PRESENTE.
    - Cargo: "Mayo · Dirección de narrativa y video", tomado de los créditos de Diego (Raúl debe confirmarlo).
    - Se le quitó el fondo con rembg. Mide 612 px de alto, igual que Raúl.
    - Versión de assets: `?v=20261130p`.
138. **Mayo: se cambió la foto** por la nueva que mandó Raúl. Se le quitó el fondo y la línea verde de abajo. Archivos `-v2-` por la caché. Versión de assets: `?v=20261130q`.
139. **/nosotros: Luis Gabriel Hernández, "Cachi", en naranja.**
    - Va como Raúl: foto a la izquierda, texto a la derecha siguiendo su silueta y el bloque centrado.
    - El naranja `--accent-orange: #F2761D` es un color nuevo, fuera de la paleta de 4, pedido por Raúl.
    - Se le quitó el fondo con rembg. Mide 612 px de alto, como los demás.
    - Su descripción y su cargo quedan como PENDIENTE.
    - Versión de assets: `?v=20261130r`.
140. **Cachi ya tiene descripción.** Nombre completo: Luis Gabriel Hernández López. Cargo: "Cachi · Estrategia creativa y desarrollo comercial". "ENTENDER" va en naranja como palabra clave.
141. **Cachi del mismo tamaño que los demás.** Su foto llegaba hasta la cadera, así que a la misma altura su cabeza se veía más chica (109 px de ancho contra unos 140 px de los demás). Se recortó al 78 % de alto, a la cintura como los demás, y ahora tiene `--about-photo-w: 502px` (612 px de alto) y factor 1.02 en celular. Archivos `-v2-`.
    - Se corrigió también el factor de Luigi en celular (0.748), que un `sed` había cambiado por error.
    - Versión de assets: `?v=20261130s`.
142. Se quitó el apodo "Cachi" del cargo y del alt. Ahora dice "Estrategia creativa y desarrollo comercial".
143. **/servicios: los círculos que flotan cambian de figura al pasar el mouse** (rombo, cuadro, play y hexágono), igual que los de "¿Cuál es tu círculo?". Crecen a `scale(1.22)` para que el nombre en blanco quede encima de la figura. Versión de assets: `?v=20261130t`.
144. **Auditoría de diseño del sitio (PDF).** Capturas de las 10 páginas (escritorio 1440 y celular 390), estudio del lenguaje gráfico (7 recursos), matriz por página y 6 oportunidades con opciones A/B/C. Entregado a Raúl; no se guarda en el repo por peso.
145. **Descripción de Luigi en /nosotros.** Cargo "Director de arte y fotógrafo", etiqueta "Arte y fotografía", palabra clave ENTENDER en rojo. Su bloque (foto + texto) ahora se centra junto, como Raúl y Cachi. Versión de assets: `?v=20261130u`.
146. Luigi: la palabra destacada cambia a EXPERIMENTACIÓN (en rojo); ENTENDER queda solo para Cachi.
147. **(1 dic) Caso nuevo: Moana · Una semana en Costa Rica** (`/clientes/moana`). Sigue la estructura del borrador de Raúl, pero con el estilo del sitio: blanco, Poppins y ¿? completos, sin texto sobre video.
    - **Orden:** portada con "Moana" y el video grande, luego las cifras (8 días, 2 destinos, 7 países, 12+ experiencias), el reto y la idea lado a lado, el recorrido (Santa Teresa → La Fortuna, 8 experiencias), "Costa Rica, toma por toma" con 15 tomas, créditos y siguiente proyecto (Maja).
    - **Datos:** salen del borrador de Raúl y de lo que contó antes (grababa todo el día, editaba esa noche y publicaba al día siguiente).
    - **Sin publicar todavía:** los reels y el aftermovie. No llegaron archivos ni reproducciones; se preguntó a Raúl.
    - **Componentes nuevos en `case.css`:** `.case-hero-loop` (21:9 en computadora y 4:5 en celular), `.case-facts`, `.case-route` y `.case-loops` (2 columnas, con tomas anchas a 21:9). Token nuevo: `--fs-fact`.
148. **Las 16 tomas favoritas, en loop.** Son del DJI Mini 4 Pro y una de la Osmo Action 6.
    - **Formato:** H.264 a 30 fps, sin audio, `-preset veryfast` y `+faststart`. Portada a 1600×900 (CRF 30, 2.1 MB). Tomas anchas a 1280×720 (CRF 29). Las demás a 960×540 (CRF 30–32). Total: 17 MB.
    - **Loop sin salto:** se cruzan los últimos 0.5–0.8 s con el inicio del tramo (`xfade`). Script de referencia: el tramo se corta de `s` a `s+L+F`, se divide en A (`F` a `L+F`) y B (`0` a `F`), y se hace `xfade` de A con B con duración `F` y offset `L-F`.
    - **Pósters:** el primer cuadro de cada loop, en JPG.
    - **JS nuevo:** `playWhileVisible()` para `video[data-play-visible]`. Reproduce cada video mientras se ve y lo pausa al salir. Con `preload="none"`, cada archivo se descarga hasta que aparece. Si la persona pidió menos movimiento, se quedan los pósters.
149. **Inicio: 05 · Cliente Moana** (etiqueta azul, sigue la rotación) al final de los clientes, con el loop de portada a 21:9. Clases nuevas: `.client-feature--blue` y `.client-feature__media--wide`.
150. **Proyectos y SEO.** Tarjeta 05 en /proyectos, con el grupo flotando, a 3:2 en JPG y WebP. El siguiente proyecto de Regalando Sonrisas ahora es Moana. También: OG `og-moana.jpg` de 1200×630, JSON-LD (WebPage + CreativeWork + Breadcrumb), `sitemap.xml` y `llms.txt`. Versión de assets: `?v=20261201a`.
151. **(1 dic) Moana: Isla Tortuga de portada y nuevo orden de tomas** (lo pidió Raúl).
    - **La isla:** va arriba del caso, en el 05 del inicio, en la tarjeta de /proyectos y en el OG (`og-moana-isla.jpg`). Archivos nuevos: `isla-tortuga.mp4`, a 1600×900 y 0.8 MB, y `tarjeta-isla-*`. Los nombres son nuevos por el caché de 7 días de las imágenes.
    - **Recorte:** a 21:9, el encuadre sube (`object-position: 50% 18%`) para no cortar la cima. Clases: `.case-hero-loop--top` y `.client-feature__media--top`.
    - **Galería:** volcán a todo lo ancho; luego snorkel y camioncito; lancha cenital y río; barco estacionado y coche. Después siguen las demás: playa con selva (antes portada, ahora a todo lo ancho), surf cenital, playa, lancha llegando, grupo flotando, surf (a todo lo ancho), cascada y grupo en la arena.
    - **Limpieza:** se renombró `hero-playa-selva` a `playa-selva`. Se borraron `isla-arrecife.*`, `tarjeta-*` (grupo flotando) y `og-moana.jpg`, que ya no se usaban.
    - Versión de assets: `?v=20261201b`.
152. **(1 dic) Moana: "Contenido diario" con 4 reels de Instagram.** Raúl mandó los links: `DbvaS_dRpim`, `Dbs0vBzRPp2`, `DboNCi-JCqD` y `Db879DBx54A`. Se quitaron los parámetros de rastreo de las URLs y se respetó su orden.
    - **Lugar:** después del reto y la idea, que explican que el recap salía cada mañana en Instagram, y antes del recorrido.
    - **Componente nuevo, `.case-reels`:** los 4 van en una fila (332 px cada uno a 1440 px de pantalla). Si no caben, se deslizan de lado con snap; en celular se ve uno y se asoma el siguiente. El script de Instagram ya se cargaba de forma diferida desde `main.js`. No se pusieron reproducciones, porque no llegaron.
    - **Colores:** el recorrido pasa a azul (punto y flecha) y "Contenido diario" va en amarillo, para repartir los colores.
    - En la caja de pruebas no hay acceso a Instagram: el acomodo se revisó simulando el tamaño del embed.
    - Versión de assets: `?v=20261201c`.
153. **(1 dic) Moana: portada COSTA RICA con la recopilación de todas las tomas, y directo a las publicaciones** (lo pidió Raúl: "se pierde mucho").
    - **Se quitaron:** las cifras, el reto y la idea, el recorrido y la galería.
    - **Queda:** portada (etiqueta "Moana · Video de viaje", título "Costa Rica" en mayúsculas con `.case-logo-hero__title--caps` y la fecha), recopilación, "Publicaciones favoritas del viaje" (4 reels), créditos y siguiente proyecto.
    - **Recopilación:** 16 tomas, en el orden de Raúl (volcán, isla, snorkel, camioncito, lancha cenital, río, barco, coche, y luego las demás). Cada tramo dura 2.4 s y se funde con el siguiente en 0.4 s; el final se funde con el inicio, así que el loop no tiene salto. Dura 32 s, es automática, sin sonido y solo corre mientras se ve.
    - **Dos encuadres, cada uno ajustado por toma:**
      - Computadora: 21:9 a 1512×648, CRF 34, 5.6 MB.
      - Celular: 4:5 a 640×800, CRF 33, 3.3 MB.
      - El navegador elige con `<source media="(min-width: 900px)">`.
      - El script de referencia está en el punto 148 (mismo `xfade`); los recortes salen de `crop` con la posición elegida en cada toma.
    - **Archivos:** se borraron los 15 loops sueltos y sus pósters. Se quedan `isla-tortuga.*` (portada en el inicio) y `tarjeta-isla-*`.
    - **JSON-LD:** nuevo VideoObject `#recopilacion`. Título de la página: "Costa Rica · Video de viaje para Moana".
    - Versión de assets: `?v=20261201d`.
154. **(1 dic) Moana: portada a pantalla completa, proceso y reels más anchos** (lo pidió Raúl).
    - **Portada (`.case-hero-full`):** el video llena la pantalla (`100svh`) con COSTA RICA, la etiqueta y la fecha encima, en blanco, sobre una capa ligera de negro. Abajo van "Desliza" y un botón discreto de Pausar/Reproducir.
    - **Recopilación nueva en dos formatos, con el mismo orden y tramos:**
      - 16:9 a 1440×810, CRF 35, 5.2 MB, para pantallas horizontales.
      - 9:16 a 540×960, CRF 33, 3.5 MB, para verticales, con un encuadre por toma; se recentraron el coche y la cascada.
      - La fuente se elige con `media="(orientation: landscape)"`. El póster vertical se pone por JS.
      - Se borraron los archivos 21:9 y 4:5.
    - **Autoplay para todos:** `heroAutoplay()` en `main.js`. Pausa al salir de pantalla; si se bloquea, en Safari se cambia por `<img>` con el MP4. `respectReducedMotion()` ya no detiene esta portada. Token nuevo: `--fs-hero-title`.
    - **Proceso:** "¿Cómo lo vivimos?" va después de las publicaciones, con 4 pasos en `.case-work--4`: Preproducción, Producción, Postproducción inmediata, y Aftermovie y recap. Raúl tiene que revisar el texto.
    - **Reels:** rejilla de 2 columnas de hasta 540 px, cada tarjeta con su propia altura y el encabezado centrado (`.case-section__head--center`). En celular, una columna.
    - **CSS retirado:** `.case-hero-loop` y `.case-logo-hero__title--caps`, que ya no se usaban.
    - Versión de assets: `?v=20261201f`.
155. **(1 dic) Costa Rica · Moana pasa al número 3** (lo pidió Raúl). Nuevo orden: 01 Maja, 02 Diego, 03 Costa Rica, 04 Toño, 05 Regalando.
    - **Inicio:** el bloque se movió después de Diego. Se renumeró y se ajustaron los colores para seguir la rotación (03 verde, 04 amarillo, 05 azul), con los modificadores de `.client-feature` que corresponden.
    - **/proyectos:** la tarjeta va en el lugar 03; Toño queda en 04 y Regalando en 05.
    - **Siguiente proyecto:** Diego → Costa Rica → Toño → Regalando → Maja.
    - `llms.txt` sigue el mismo orden. Solo cambió HTML, así que no hizo falta subir la versión de assets.
156. **(1 dic) Costa Rica en el inicio con la misma portada del caso, ajustes de títulos y nuevo orden** (lo pidió Raúl).
    - **Inicio, 03:** en lugar del loop de la isla, va la portada del caso a pantalla completa: la recopilación con "Moana · Video de viaje", COSTA RICA, la fecha y "Ver el caso". Todo el bloque es un enlace, y el botón de pausar queda encima.
      - Los estilos de `.case-hero-full` pasaron de `case.css` a `components.css` para usarse en las dos páginas. Variante nueva: `.case-hero-full__link` y `__cta`.
      - En el inicio el video usa `preload="none"`: se descarga cuando aparece y se comparte en caché con el caso.
      - `heroAutoplay()` ahora atiende todas las portadas con `data-autoplay-always`, a través de `setupAutoplayVideo()`.
      - Se borraron `isla-tortuga.mp4` y `.jpg`, que ya no se usaban, y las clases `client-feature__media--wide` y `--top`.
    - **Caso:**
      - "Publicaciones favoritas del viaje" va en un solo renglón con `.case-section__title--one-line`; en pantallas angostas se achica para caber.
      - "¿Cómo lo VIVIMOS?": VIVIMOS en mayúsculas y verde (`.case-key--green`) y el signo en negro. El título y el párrafo van centrados.
    - **Orden:** 04 Regalando Sonrisas (amarillo) y 05 Toño Navarro (azul). El siguiente proyecto de Costa Rica es Regalando; luego Toño y después Maja. `llms.txt` sigue el mismo orden.
    - **Arreglo:** al mover el CSS quedó una llave de `@media` fuera de lugar y las reglas del enlace no se aplicaban en computadora. Se corrigió y se revisó que todas las llaves de los CSS estén balanceadas.
    - Versión de assets: `?v=20261201h`.
157. **(1 dic) Menú: sin el recuadro azul en "Proyectos"** (lo pidió Raúl).
    - **JS:** `open()` y `close()` en `initMenu()` distinguen si se usó teclado (`e.detail === 0`) o mouse. Con mouse, el foco va al menú completo, sin contorno; con teclado se queda el contorno del primer enlace, por accesibilidad.
    - **Marcado:** `partials/menu.html` lleva `tabindex="-1"` en `.site-menu`, sincronizado en las 11 páginas.
    - **CSS:** `.site-menu:focus { outline: none; }`.
    - Versión de assets: `?v=20261201i`.
