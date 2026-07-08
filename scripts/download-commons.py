#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Descarga fotos reales y relevantes desde Wikimedia Commons (API abierta, sin key),
las recorta a la proporción correcta y guarda como JPEG en public/images.
Registra créditos/licencias en public/images/CREDITS.md (atribución responsable).

Uso:
    python download-commons.py [--force] [--only hero-1.jpg ...]
"""

import argparse
import io
import json
import ssl
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

from PIL import Image

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "images"
OUT_DIR.mkdir(parents=True, exist_ok=True)

CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE
UA = "DonPietroPizzeria/1.0 (landing demo; contact donpietro_pizzeria@hotmail.com)"

BAD = ("logo", "map", "diagram", "chart", "icon", "sign", "menu card",
       "poster", "label", ".svg", "coat of arms", "flag")

# (archivo, w, h, [términos de búsqueda en orden de preferencia])
SPECS = [
    ("hero-1.jpg", 900, 1200, ["Margherita pizza", "pizza margherita"]),
    ("hero-2.jpg", 900, 1200, ["Neapolitan pizza", "Pizza napoletana"]),
    ("hero-3.jpg", 1000, 1000, ["tomato basil mozzarella", "Caprese ingredients", "fresh tomatoes basil"]),
    ("hero-4.jpg", 1000, 1000, ["pizza dough ball flour", "rolling pizza dough", "fresh pizza dough"]),
    ("hero-5.jpg", 900, 1200, ["pepperoni pizza", "salami pizza"]),
    ("about-1.jpg", 900, 1200, ["trattoria dining room", "ristorante interior italy", "restaurant dining room rustic", "osteria interior"]),
    ("about-2.jpg", 1000, 1000, ["pizza dough", "stretching pizza dough"]),
    ("menu-entradas.jpg", 1200, 900, ["bruschetta", "garlic bread"]),
    ("menu-pizzas.jpg", 1200, 900, ["pizza", "Italian pizza"]),
    ("menu-otros.jpg", 1200, 900, ["tiramisu", "tiramisù dessert"]),
    ("signature-margherita.jpg", 1200, 900, ["Margherita pizza", "pizza margherita"]),
    ("signature-pepperoni.jpg", 1200, 900, ["pepperoni pizza", "salami pizza"]),
    ("signature-cuatroquesos.jpg", 1200, 900, ["quattro formaggi pizza", "four cheese pizza"]),
    ("signature-lasagna.jpg", 1200, 900, ["Lasagne al forno", "lasagna"]),
    ("signature-vegetariana.jpg", 1200, 900, ["vegetarian pizza", "vegetable pizza", "pizza ortolana"]),
    ("gallery-1.jpg", 900, 1200, ["pizza slice", "slice of pizza"]),
    ("gallery-2.jpg", 1000, 1000, ["wood fired pizza oven", "pizza oven fire"]),
    ("gallery-3.jpg", 900, 1200, ["people eating pizza", "friends eating pizza", "family dinner pizza"]),
    ("gallery-4.jpg", 900, 1200, ["pizza on wooden table", "whole pizza table", "homemade pizza table"]),
    ("gallery-5.jpg", 900, 1200, ["mozzarella pizza cheese", "cheese pizza closeup"]),
    ("gallery-6.jpg", 1000, 1000, ["Italian food ingredients", "tomatoes basil garlic"]),
]


def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=45, context=CTX) as r:
        return json.loads(r.read())


def search(term, n=10):
    j = api({
        "action": "query", "format": "json",
        "generator": "search",
        "gsrsearch": term, "gsrlimit": str(n), "gsrnamespace": "6",
        "prop": "imageinfo",
        "iiprop": "url|mime|size|extmetadata",
        "iiurlwidth": "1600",
        "iiextmetadatafilter": "Artist|LicenseShortName|LicenseUrl",
    })
    pages = (j.get("query") or {}).get("pages") or {}
    # ordenar por índice de búsqueda
    items = sorted(pages.values(), key=lambda p: p.get("index", 999))
    out = []
    for p in items:
        title = p.get("title", "")
        ii = (p.get("imageinfo") or [{}])[0]
        mime = ii.get("mime", "")
        w = ii.get("width", 0)
        if "jpeg" not in mime:
            continue
        if w < 800:
            continue
        if any(b in title.lower() for b in BAD):
            continue
        meta = ii.get("extmetadata") or {}
        out.append({
            "title": title,
            "thumb": ii.get("thumburl"),
            "page": ii.get("descriptionurl"),
            "artist": _clean(meta.get("Artist", {}).get("value", "")),
            "license": meta.get("LicenseShortName", {}).get("value", ""),
        })
    return out


def _clean(html):
    import re
    return re.sub(r"<[^>]+>", "", html or "").strip()[:80]


STOP = {"pizza", "the", "of", "at", "and", "italian", "food", "dessert", "fresh"}


def keyword_rank(results, term):
    """Pone primero los resultados cuyo título contiene una palabra clave del término."""
    words = [w for w in term.lower().split() if w not in STOP and len(w) > 3]
    def score(res):
        t = res["title"].lower()
        return sum(1 for w in words if w in t)
    return sorted(results, key=score, reverse=True)


def download(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60, context=CTX) as r:
        return r.read()


def save_jpeg(data, dest, w, h):
    img = Image.open(io.BytesIO(data)).convert("RGB")
    sw, sh = img.size
    target, src = w / h, sw / sh
    if src > target:
        nw = int(sh * target); x = (sw - nw) // 2
        img = img.crop((x, 0, x + nw, sh))
    else:
        nh = int(sw / target); y = (sh - nh) // 2
        img = img.crop((0, y, sw, y + nh))
    img = img.resize((w, h), Image.LANCZOS)
    img.save(dest, "JPEG", quality=86, optimize=True)
    return dest.stat().st_size


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--only", nargs="*")
    args = ap.parse_args()

    specs = SPECS
    if args.only:
        wanted = set(args.only)
        specs = [s for s in SPECS if s[0] in wanted]

    credits = []
    ok = skipped = 0
    failed = []
    used = set()  # títulos ya usados -> evita imágenes repetidas

    for i, (fname, w, h, terms) in enumerate(specs, 1):
        dest = OUT_DIR / fname
        if dest.exists() and dest.stat().st_size > 0 and not args.force:
            print(f"[{i}/{len(specs)}] skip {fname}")
            skipped += 1
            continue

        done = False
        for term in terms:
            try:
                results = keyword_rank(search(term, n=14), term)
            except Exception as e:
                print(f"   search '{term}' err: {e}")
                continue
            for res in results:
                if not res["thumb"] or res["title"] in used:
                    continue
                try:
                    data = download(res["thumb"])
                    if len(data) < 12000:
                        continue
                    kb = save_jpeg(data, dest, w, h) // 1024
                    print(f"[{i}/{len(specs)}] ok {fname}  ('{term}' -> {res['title'][:40]}, {kb} KB)")
                    credits.append((fname, res))
                    used.add(res["title"])
                    done = True
                    break
                except Exception as e:
                    print(f"   dl err {res['title'][:30]}: {e}")
            if done:
                break

        if done:
            ok += 1
        else:
            failed.append(fname)
        time.sleep(0.4)

    # créditos
    cfile = OUT_DIR / "CREDITS.md"
    existing = cfile.read_text(encoding="utf-8") if cfile.exists() and args.only else ""
    lines = ["# Créditos de imágenes (Wikimedia Commons)\n",
             "Fotos de demostración. Para uso comercial respeta la licencia (atribución) ",
             "o reemplázalas por fotos propias de Don Pietro.\n"]
    for fname, res in credits:
        lines.append(f"- **{fname}** — {res['title']} · {res['artist'] or 'autor n/d'} · "
                     f"{res['license'] or 'licencia n/d'} · {res['page']}")
    cfile.write_text((existing + "\n" if existing else "") + "\n".join(lines) + "\n", encoding="utf-8")

    print(f"\nListo: {ok} ok, {skipped} omitidas, {len(failed)} fallidas")
    if failed:
        print("Fallidas:", ", ".join(failed))


if __name__ == "__main__":
    main()
