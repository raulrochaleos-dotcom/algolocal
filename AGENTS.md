# Instrucciones para agentes — ALGOLOCAL (algolocal.mx)

> **`AGENTS.md` y `CLAUDE.md` son espejos: deben ser idénticos en TODO momento.**
> Solo se editan **con autorización explícita de Raúl Rocha Leos**. Si un agente necesita cambiar algo aquí, primero lo propone y espera el "sí".

---

## 1. Contexto del proyecto

- **Qué es:** el sitio web oficial de **ALGOLOCAL**, productora audiovisual y de marketing con sede en León, Guanajuato, México.
- **Dominio:** `https://algolocal.mx/` (dominio canónico, sin `www`). Comprado a través de Google; el correo `@algolocal.mx` vive en Google Workspace.
- **Responsable:** Raúl Rocha Leos — Director Creativo y Productor Ejecutivo.
- **Objetivo del sitio:** mostrar el trabajo de ALGOLOCAL (portafolio por cliente) y facilitar el contacto para cotizar. **Solo servicios audiovisuales y de marketing.** Nada de representación de atletas.
- **Cliente principal en portada:** Maja (2 reels verticales, fotografía y un documental detrás de cámaras). Después se irán sumando más clientes.

## 2. Identidad visual (no negociable)

- **Hiper minimalista.** Fondo 100 % blanco. Mucho espacio. Letras pequeñas: si las letras son grandes, el espacio se siente apretado.
- **Isotipo:** 4 círculos en cuadrícula 2×2 — rojo y verde arriba, azul y amarillo abajo. En la portada aparece solo, muy pequeño (14 px).
- **Logotipo:** `ALGOLOCAL` en mayúsculas, **Poppins Bold (700)**, letras juntas, en negro, 35 px.
- **Colores de marca:** rojo `#E02E25`, verde `#33A752`, azul `#2D6EE0`, amarillo `#F3B300`. Repartirlos parejo; el rojo nunca domina.
- **Textos:** español de México, tuteo ("tú"), tono cercano. Títulos con pregunta llevan siempre `¿` y `?`.
- **Videos:** se reproducen solos, sin sonido y en loop cuando es posible. Lo grande en la página es el trabajo (videos y fotos), no el texto.

## 3. Personalidad de trabajo

- **MODULARIDAD y ORDEN** en todo: un archivo, una responsabilidad; todo separado por carpetas; nada de archivos monolíticos.
- **Didáctico:** cuando haya un proceso manual que el agente no pueda hacer (DNS, cuentas, pagos, subir archivos), explicarlo paso a paso, en lenguaje simple.
- **Verificar antes de asumir:** SIEMPRE revisar documentación pública oficial antes de afirmar algo desde la memoria (Google Search Central, ogp.me, schema.org, llmstxt.org, docs del hosting, etc.). Citar la fuente en `docs/reference/` cuando la decisión sea importante.
- **Nunca inventar datos** (dirección, teléfono, links, métricas). Si falta un dato, dejar un `PENDIENTE` visible y anotarlo en `docs/handoff.md`.

## 4. Estructura del repositorio

```
/
├── index.html              Página principal (solo marcado; sin CSS ni JS en línea)
├── 404.html                Página de error (noindex)
├── robots.txt              Reglas para rastreadores
├── sitemap.xml             URLs canónicas indexables
├── llms.txt                Resumen del sitio para asistentes de IA (llmstxt.org)
├── site.webmanifest        Manifest (íconos, colores)
├── AGENTS.md / CLAUDE.md   Instrucciones para agentes (espejos)
├── README.md               Resumen para humanos
├── assets/
│   ├── css/
│   │   ├── tokens.css      Variables (colores, tipografía, espaciado)
│   │   ├── base.css        Reset y estilos globales
│   │   ├── components.css  Piezas reutilizables (isotipo, medios)
│   │   └── sections.css    Estilos por sección, en orden de aparición
│   ├── js/
│   │   └── main.js         Comportamiento (carga diferida de Instagram, año)
│   └── img/
│       ├── brand/          Isotipo, favicon, íconos, logo para schema
│       ├── og/             Imágenes para redes sociales (1200×630)
│       └── clients/<cliente>/  Fotos por cliente (crear al recibirlas)
└── docs/
    ├── handoff.md          Pendientes para la siguiente sesión
    ├── gotchas.md          Errores ya encontrados y cómo evitarlos
    ├── sessions/AAAA-MM-DD/  Reporte de cada sesión, una carpeta por fecha
    ├── plan/               Planes propuestos por Raúl (uno por archivo)
    └── reference/          Decisiones técnicas y fuentes consultadas
```

## 5. Flujo de trabajo por sesión (obligatorio)

**Al iniciar una sesión:**
1. Leer `AGENTS.md` (o `CLAUDE.md`), `docs/handoff.md` y `docs/gotchas.md`.
2. Si Raúl propone un plan, guardarlo en `docs/plan/AAAA-MM-DD-tema.md` antes de ejecutarlo.

**Durante la sesión:**
3. Cada error nuevo, bloqueo o sorpresa → anotarlo en `docs/gotchas.md` (síntoma, causa, solución).
4. Mantener la estructura de carpetas. Si algo nuevo no tiene carpeta, crearla con un nombre claro.

**Al cerrar la sesión:**
5. Crear o actualizar `docs/sessions/AAAA-MM-DD/session-report.md` (qué se hizo, decisiones, archivos tocados, commits).
6. Reescribir `docs/handoff.md` con lo que queda pendiente y quién lo debe hacer (agente o Raúl).
7. Commit con mensaje claro en español y push a `main`.

## 6. Reglas técnicas

- **HTML:** sin `style=""` ni `<script>` en línea, salvo el bloque JSON-LD. Semántico (`header`, `main`, `section`, `footer`, `address`).
- **CSS:** valores repetidos van a `tokens.css`. Nombres tipo BEM (`bloque__elemento--variante`).
- **JS:** vanilla, sin dependencias, funciones pequeñas con un solo propósito, cargado con `defer`.
- **SEO en cada página nueva:** `<title>` único, `meta description`, `link rel="canonical"` absoluto y autorreferente, Open Graph completo (incluye `og:image` 1200×630 con `width`, `height` y `alt`), Twitter Card, JSON-LD con `@id` estables (`https://algolocal.mx/#organization`, etc.). Añadir la URL a `sitemap.xml` y, si aplica, a `llms.txt`.
- **Imágenes:** con `alt` descriptivo, `width`/`height` y `loading="lazy"` fuera de la primera pantalla.
- **Videos pesados nunca en el repo.** Documental en Vimeo; reels por Instagram (o Vimeo si se quiere autoplay limpio).
- **Git:** rama `main`. Commits pequeños y descriptivos.

## 7. Qué NO hacer

- No editar `AGENTS.md`/`CLAUDE.md` sin autorización.
- No cambiar los name servers ni borrar registros MX del dominio (rompe el correo).
- No meter contraseñas, tokens ni datos privados en el repo.
- No inventar `sameAs`, direcciones, teléfonos ni reseñas en el schema.
