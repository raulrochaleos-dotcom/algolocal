# algolocal

Sitio web de **ALGOLOCAL**, productora audiovisual y de marketing en León, Guanajuato. Se publica en **https://algolocal.mx/**.

Es un sitio estático: HTML, CSS y JS sin dependencias ni paso de build.

## Estructura rápida

- `index.html`: página principal.
- `assets/css`: estilos, separados en tokens, base, componentes y secciones.
- `assets/js`: comportamiento.
- `assets/img`: marca, imágenes para redes y fotos por cliente.
- `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`: SEO y descubrimiento.
- `docs/`: handoff, gotchas, reportes por sesión, planes y referencias.

## Verlo en tu computadora

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Para agentes

Lee primero [`AGENTS.md`](AGENTS.md) (es idéntico a `CLAUDE.md`), luego [`docs/handoff.md`](docs/handoff.md) y [`docs/gotchas.md`](docs/gotchas.md).
