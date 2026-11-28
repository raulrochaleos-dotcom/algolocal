#!/usr/bin/env python3
"""Copia los bloques de partials/ a todas las páginas HTML.

Cada página marca dónde va cada bloque con:
    <!-- partial:NOMBRE -->  …  <!-- /partial:NOMBRE -->
y aquí se reemplaza todo lo de en medio por partials/NOMBRE.html.

Uso:  python3 scripts/sync-partials.py
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PARTIALS = ROOT / "partials"
SKIP = {"partials", "docs", "node_modules", ".git", ".claude"}


def pages():
    for path in ROOT.rglob("*.html"):
        if not SKIP.intersection(path.relative_to(ROOT).parts):
            yield path


def main():
    blocks = {p.stem: p.read_text(encoding="utf-8").strip() for p in PARTIALS.glob("*.html")}
    changed = 0
    for page in pages():
        text = page.read_text(encoding="utf-8")
        new = text
        for name, block in blocks.items():
            pattern = re.compile(
                r"<!-- partial:%s -->.*?<!-- /partial:%s -->" % (name, name), re.S
            )
            new = pattern.sub(lambda _m: block, new)
        if new != text:
            page.write_text(new, encoding="utf-8")
            changed += 1
            print("actualizada:", page.relative_to(ROOT))
    print(f"{changed} página(s) actualizada(s)")


if __name__ == "__main__":
    sys.exit(main())
