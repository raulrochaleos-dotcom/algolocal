# Plan — Fotos de Maja en una página aparte

- **Propuesto por:** Raúl Rocha Leos
- **Fecha:** 2026-11-27
- **Estado:** ✅ Ejecutado

## Lo que se pidió

En la página principal va solo una foto de portada. Al darle clic, abre una página con todas las fotos.

## Cómo

- Inicio: una foto a pantalla completa (el despegue) como enlace, con el texto "Fotografía · Ver las 5 fotos".
- Página nueva: `/clientes/maja/fotos` (archivo `clientes/maja/fotos.html`; Vercel quita el `.html` con `cleanUrls`).
- La página nueva lleva SEO completo: title, description, canonical, OG, JSON-LD (`CollectionPage` + `BreadcrumbList`), y se agrega a `sitemap.xml` y a `llms.txt`.
