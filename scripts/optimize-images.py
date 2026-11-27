#!/usr/bin/env python3
"""
optimize-images.py — Prepara fotos para la web (ALGOLOCAL).

Genera, para cada foto:
  - Horizontal: WebP en 1280/1920/2560 px + JPG de 1920 (respaldo).
  - Vertical:   WebP en 800/1200/1600 px  + JPG de 1200 (respaldo).
Respeta la orientación EXIF y nunca agranda una foto.

Uso:
  python3 scripts/optimize-images.py <carpeta_destino> <origen.jpg>=<nombre> [...]
Ejemplo:
  python3 scripts/optimize-images.py assets/img/clients/maja \\
      ~/Fotos/DSC0001.jpg=maja-12-globos

Imprime una línea JSON por foto con nombre, orientación y medidas del JPG,
lista para armar el <picture> en el HTML.
"""
import json
import os
import sys

from PIL import Image, ImageOps

WIDTHS = {"h": (1280, 1920, 2560), "v": (800, 1200, 1600)}
FALLBACK = {"h": 1920, "v": 1200}


def optimize(src: str, dest_dir: str, name: str) -> dict:
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    o = "h" if im.width >= im.height else "v"
    made = []
    jpg = None
    for w in WIDTHS[o]:
        w = min(w, im.width)
        if w in made:
            continue
        made.append(w)
        h = round(im.height * w / im.width)
        r = im.resize((w, h), Image.LANCZOS)
        r.save(os.path.join(dest_dir, f"{name}-{w}.webp"), "WEBP", quality=78, method=6)
        if w == min(FALLBACK[o], im.width):
            r.save(os.path.join(dest_dir, f"{name}-{w}.jpg"), "JPEG", quality=80, optimize=True, progressive=True)
            jpg = {"w": w, "h": h}
    return {"name": name, "o": o, "widths": made, "jpg": jpg}


def main() -> None:
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    dest = sys.argv[1]
    os.makedirs(dest, exist_ok=True)
    for arg in sys.argv[2:]:
        src, name = arg.rsplit("=", 1)
        print(json.dumps(optimize(os.path.expanduser(src), dest, name)))


if __name__ == "__main__":
    main()
