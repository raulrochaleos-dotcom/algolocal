# Referencia — Base de SEO de algolocal.mx

> Decisiones técnicas y las fuentes públicas que las respaldan. Actualizar cuando cambie una decisión.

## Decisiones

| Tema | Decisión | Fuente |
|------|----------|--------|
| Dominio canónico | `https://algolocal.mx/` (sin `www`, con HTTPS y barra final) | Google Search Central — *How to specify a canonical URL* |
| Canonical | `<link rel="canonical">` **absoluto** y **autorreferente** en cada página | Ídem: "use absolute paths", "include a rel=canonical link on the canonical page itself" |
| robots.txt | `Allow: /` para todos, `Disallow: /docs/`, línea `Sitemap:` con URL completa | Google — *How to write and submit a robots.txt file*; *How Google interprets the robots.txt specification* |
| Robots ≠ canonical | No usar robots.txt para canonicalizar | Google — guía de canonical |
| sitemap.xml | Solo URLs canónicas e indexables, con `lastmod` | sitemaps.org |
| Open Graph | `og:title`, `og:type`, `og:image`, `og:url` (requeridos) + `og:description`, `og:site_name`, `og:locale=es_MX`; imagen con `og:image:width/height/type/alt` | ogp.me |
| Imagen OG | 1200×630 PNG en `/assets/img/og/og-default.png`, URL absoluta HTTPS | ogp.me; skill `seo-social-cards` (1.91:1) |
| Twitter/X | `summary_large_image` con título, descripción, imagen y alt | Documentación de X Cards; skill `seo-social-cards` |
| Datos estructurados | JSON-LD con `@graph`: `Organization` + `WebSite` + `WebPage`, `@id` estables (`/#organization`, `/#website`, `/#webpage`) | Google — *Organization structured data* (sin propiedades obligatorias; añadir las relevantes); skill `schema-tier1.md` |
| LocalBusiness | **Aún no**: requiere dirección, teléfono y horario confirmados. No inventar datos | Skill `seo-local` ("never fabricate") |
| `sameAs` | Solo perfiles confirmados por Raúl: Instagram `@algolocal_` | Skill `schema-tier1.md` |
| llms.txt | H1 (único requerido) + blockquote de resumen + secciones `##` con listas de links; sección `Optional` para lo secundario | llmstxt.org (v2, ago-2026) |
| Expectativas | Google Search **ignora llms.txt**; OG no es factor de ranking (mejora cómo se ve al compartir) | Skill `seo-ai-discovery` y `seo-social-cards` (citan a Google) |

## Archivos involucrados

- `index.html` → `<head>`: title, description, canonical, robots meta, OG, Twitter, íconos, JSON-LD.
- `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`, `404.html` (con `noindex`).
- `assets/img/og/og-default.png`, `assets/img/brand/*`.

## Cómo validar (una vez publicado)

1. **Rich Results Test** de Google → pegar `https://algolocal.mx/`.
2. **Validador de schema.org** → validator.schema.org.
3. **Depurador de compartir de Facebook** → para la vista previa OG.
4. **Search Console** → *Inspección de URL* y enviar el sitemap.

## Herramienta de referencia

Skill `Hainrixz/claude-seo-ai` (GitHub). Se consultaron: `references/platforms/static.md`, `references/schema-tier1.md`, `references/ai-crawlers.md`, `schema/jsonld-templates/*`, `skills/seo-social-cards`, `skills/seo-ai-discovery`, `skills/seo-local`.
