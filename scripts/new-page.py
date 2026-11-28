#!/usr/bin/env python3
"""Genera una página interna con el <head> completo de SEO, la barra superior,
el menú (marcador de partial) y el pie de contacto. El contenido de <main>
se pasa como archivo.

Se usó para crear /proyectos, /servicios, /nosotros y /contacto. Después de
crear una página: correr scripts/sync-partials.py y sumarla a sitemap.xml.

Uso:
  python3 scripts/new-page.py RUTA.html "Título" "Descripción" /url main.html TipoSchema [--sin-pie]
  (TipoSchema: WebPage, CollectionPage, AboutPage, ContactPage…)
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://algolocal.mx"
OG = SITE + "/assets/img/og/og-default.png"
OG_ALT = "Isotipo de ALGOLOCAL: cuatro círculos rojo, verde, azul y amarillo sobre fondo blanco."
VERSION = "X"  # se reemplaza por la versión vigente de los assets

FOOTER = """
  <footer class="contact" id="contacto">
    <div class="dots dots--small" aria-hidden="true">
      <span class="dots__dot dots__dot--red"></span>
      <span class="dots__dot dots__dot--green"></span>
      <span class="dots__dot dots__dot--blue"></span>
      <span class="dots__dot dots__dot--yellow"></span>
    </div>
    <h2 class="contact__title">¿Hacemos algo juntos?</h2>
    <address class="contact__links">
      <a href="mailto:raulrochaleos@algolocal.mx">raulrochaleos@algolocal.mx</a>
      <a href="https://www.instagram.com/algolocal_/" target="_blank" rel="noopener">Instagram · @algolocal_</a>
    </address>
    <small class="contact__legal">© <span data-year>2026</span> ALGOLOCAL · León, Guanajuato, México</small>
  </footer>
"""


def build(title, description, url, main_html, page_type, footer=True):
    full = title + " — ALGOLOCAL"
    canonical = SITE + url
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": page_type,
                "@id": canonical + "#webpage",
                "url": canonical,
                "name": full,
                "description": description,
                "inLanguage": "es-MX",
                "isPartOf": {"@id": SITE + "/#website"},
                "about": {"@id": SITE + "/#organization"},
                "breadcrumb": {"@id": canonical + "#breadcrumb"},
            },
            {
                "@type": "BreadcrumbList",
                "@id": canonical + "#breadcrumb",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Inicio", "item": SITE + "/"},
                    {"@type": "ListItem", "position": 2, "name": title, "item": canonical},
                ],
            },
        ],
    }
    css = "\n".join(
        f'  <link rel="stylesheet" href="/assets/css/{n}.css?v={VERSION}">'
        for n in ("tokens", "base", "components", "menu", "sections", "pages")
    )
    return f"""<!doctype html>
<html lang="es-MX" prefix="og: https://ogp.me/ns#">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <!-- ===== SEO básico ===== -->
  <title>{full}</title>
  <meta name="description" content="{description}">
  <link rel="canonical" href="{canonical}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#FFFFFF">

  <!-- ===== Open Graph ===== -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="ALGOLOCAL">
  <meta property="og:locale" content="es_MX">
  <meta property="og:url" content="{canonical}">
  <meta property="og:title" content="{full}">
  <meta property="og:description" content="{description}">
  <meta property="og:image" content="{OG}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{OG_ALT}">

  <!-- ===== X / Twitter Cards ===== -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{full}">
  <meta name="twitter:description" content="{description}">
  <meta name="twitter:image" content="{OG}">
  <meta name="twitter:image:alt" content="{OG_ALT}">

  <!-- ===== Íconos y manifest ===== -->
  <link rel="icon" href="/assets/img/brand/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/img/brand/favicon-48.png" type="image/png" sizes="48x48">
  <link rel="apple-touch-icon" href="/assets/img/brand/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <!-- ===== Tipografía ===== -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">

  <!-- ===== Estilos ===== -->
{css}

  <!-- ===== Datos estructurados ===== -->
  <script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False, indent=2)}
  </script>

  <script src="/assets/js/main.js?v={VERSION}" defer></script>
</head>
<body>

<!-- partial:menu -->
<!-- /partial:menu -->

  <nav class="gallery-bar" aria-label="Navegación">
    <a class="gallery-bar__home" href="/" aria-label="ALGOLOCAL, ir al inicio">
      <span class="dots dots--small" aria-hidden="true">
        <span class="dots__dot dots__dot--red"></span>
        <span class="dots__dot dots__dot--green"></span>
        <span class="dots__dot dots__dot--blue"></span>
        <span class="dots__dot dots__dot--yellow"></span>
      </span>
    </a>
  </nav>

  <main class="page">
{main_html.rstrip()}
  </main>
{FOOTER if footer else ""}
</body>
</html>
"""


def main(argv):
    if len(argv) < 7:
        print(__doc__)
        return 1
    path, title, description, url, main_file, page_type = argv[1:7]
    footer = "--sin-pie" not in argv
    html = build(title, description, url, (ROOT / main_file).read_text(encoding="utf-8"), page_type, footer)
    (ROOT / path).write_text(html, encoding="utf-8")
    print("creada:", path)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
