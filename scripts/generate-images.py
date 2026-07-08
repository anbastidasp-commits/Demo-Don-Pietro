#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera el set de imágenes (fotografía gastronómica) de Don Pietro con Gemini
"Nano Banana" y las guarda como JPEG en public/images.

Uso:
    python generate-images.py            # modelo flash (rápido)
    python generate-images.py --pro      # modelo pro (mayor calidad)
    python generate-images.py --only hero-1.jpg signature-lasagna.jpg
Resumible: omite las imágenes que ya existen (salvo --force).
"""

import argparse
import io
import os
import sys
import time
from pathlib import Path

# ---- Cargar GEMINI_API_KEY desde ~/.claude/.env (igual que el skill) ----
def load_env():
    for env_path in [
        Path.home() / ".claude" / ".env",
        Path.home() / ".claude" / "skills" / ".env",
    ]:
        if env_path.exists():
            for line in env_path.read_text(encoding="utf-8").splitlines():
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    k, v = line.split("=", 1)
                    os.environ.setdefault(k, v.strip("\"'"))

load_env()

try:
    from google import genai
    from google.genai import types
    from PIL import Image
except ImportError as e:
    print(f"Falta dependencia: {e}. Instala: pip install google-genai pillow")
    sys.exit(1)

API_KEY = os.environ.get("GEMINI_API_KEY")
if not API_KEY:
    print("Error: GEMINI_API_KEY no está configurada.")
    sys.exit(1)

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "images"
OUT_DIR.mkdir(parents=True, exist_ok=True)

STYLE = (
    "Professional food photography for a traditional Italian pizzeria, "
    "warm natural lighting, rustic trattoria aesthetic, wooden and marble surfaces, "
    "fresh basil and herbs, shallow depth of field, appetizing, ultra detailed, "
    "editorial magazine quality, warm cream and tomato-red color palette, cozy and inviting. "
    "No text, no watermark, no logos, no people's faces in close-up unless specified."
)

# (archivo, aspect_ratio soportado {1:1,4:3,3:4,16:9,9:16}, sujeto)
SPECS = [
    ("hero-1.jpg", "3:4", "Top-down overhead shot of an artisanal Margherita pizza on a rustic wooden board, melted fresh mozzarella, fresh basil, San Marzano tomato sauce"),
    ("hero-2.jpg", "3:4", "A wood-fired pizza fresh out of the oven, bubbling melted cheese, slightly charred leopard-spotted crust, steam rising, dark moody background"),
    ("hero-3.jpg", "1:1", "Flat lay of fresh pizza ingredients: ripe red tomatoes, fresh basil, mozzarella balls, flour and olive oil on a marble surface"),
    ("hero-4.jpg", "1:1", "Close-up of a baker's hands kneading artisanal pizza dough on a flour-dusted wooden table"),
    ("hero-5.jpg", "3:4", "Close-up of a pepperoni pizza, crispy curled pepperoni with oil pools, golden melted cheese, rustic"),
    ("about-1.jpg", "3:4", "Cozy interior of a traditional Italian pizzeria with a glowing wood-fired brick oven, warm ambient lighting, wooden tables and chairs"),
    ("about-2.jpg", "1:1", "Artisanal pizza dough being hand-stretched on a flour-dusted table, flour dust floating in warm light"),
    ("menu-entradas.jpg", "4:3", "Italian appetizers: golden cheesy garlic bread and fresh tomato basil bruschetta on a wooden serving board"),
    ("menu-pizzas.jpg", "4:3", "An artisanal pizza next to a baked lasagna served together on a rustic table, very appetizing"),
    ("menu-otros.jpg", "4:3", "A slice of classic tiramisu with cocoa dusting beside refreshing cold lemonade drinks, warm cafe setting"),
    ("signature-margherita.jpg", "4:3", "A perfect Margherita pizza with tomato, fresh mozzarella and basil on a rustic board, slightly overhead"),
    ("signature-pepperoni.jpg", "4:3", "A delicious pepperoni pizza, golden melted cheese, crispy pepperoni, rustic presentation"),
    ("signature-cuatroquesos.jpg", "4:3", "A four-cheese pizza, golden bubbly mozzarella parmesan gouda and blue cheese, rustic board"),
    ("signature-lasagna.jpg", "4:3", "A baked Italian lasagna with layers of pasta, meat ragù and bechamel, gratinated golden top, on a plate"),
    ("signature-vegetariana.jpg", "4:3", "A colorful vegetarian pizza with bell peppers, mushrooms, red onion, black olives and basil"),
    ("gallery-1.jpg", "3:4", "A pizza cut into slices being served, melty cheese pull, rustic wooden table"),
    ("gallery-2.jpg", "1:1", "Detail of a wood-fired pizza oven with bright flames glowing inside, warm orange light"),
    ("gallery-3.jpg", "3:4", "Friends enjoying pizza together at a cozy Italian restaurant table, warm candid atmosphere, soft focus"),
    ("gallery-4.jpg", "3:4", "A table set with several artisanal pizzas, drinks and sides, top-down feast spread"),
    ("gallery-5.jpg", "3:4", "Extreme close-up cheese pull from a hot slice of pizza, melted mozzarella stretching, steam"),
    ("gallery-6.jpg", "1:1", "Fresh Italian ingredients arranged: tomatoes, basil, garlic, olive oil and parmesan on a marble counter"),
]

FLASH = "gemini-2.5-flash-image"
PRO = "gemini-3-pro-image-preview"

SAFETY = [
    types.SafetySetting(category="HARM_CATEGORY_HATE_SPEECH", threshold="BLOCK_ONLY_HIGH"),
    types.SafetySetting(category="HARM_CATEGORY_DANGEROUS_CONTENT", threshold="BLOCK_ONLY_HIGH"),
    types.SafetySetting(category="HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold="BLOCK_ONLY_HIGH"),
    types.SafetySetting(category="HARM_CATEGORY_HARASSMENT", threshold="BLOCK_ONLY_HIGH"),
]


def extract_image(response):
    for cand in (response.candidates or []):
        if not getattr(cand, "content", None):
            continue
        for part in (cand.content.parts or []):
            inline = getattr(part, "inline_data", None)
            if inline and inline.mime_type and inline.mime_type.startswith("image/"):
                return inline.data
    return None


def generate(client, model, fname, ratio, subject, retries=2):
    prompt = f"{subject}. {STYLE}"
    for attempt in range(1, retries + 2):
        try:
            resp = client.models.generate_content(
                model=model,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_modalities=["IMAGE", "TEXT"],
                    image_config=types.ImageConfig(aspect_ratio=ratio),
                    safety_settings=SAFETY,
                ),
            )
            data = extract_image(resp)
            if not data:
                raise RuntimeError("respuesta sin imagen")
            img = Image.open(io.BytesIO(data)).convert("RGB")
            out = OUT_DIR / fname
            img.save(out, "JPEG", quality=88, optimize=True)
            kb = out.stat().st_size // 1024
            print(f"  ok  {fname}  ({img.width}x{img.height}, {kb} KB)")
            return True
        except Exception as e:
            print(f"  .. intento {attempt} falló para {fname}: {e}")
            time.sleep(3 * attempt)
    print(f"  XX {fname} no se pudo generar")
    return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pro", action="store_true", help="usar gemini-3-pro-image-preview")
    ap.add_argument("--force", action="store_true", help="regenerar aunque exista")
    ap.add_argument("--only", nargs="*", help="solo estos archivos")
    args = ap.parse_args()

    model = PRO if args.pro else FLASH
    client = genai.Client(api_key=API_KEY)

    specs = SPECS
    if args.only:
        wanted = set(args.only)
        specs = [s for s in SPECS if s[0] in wanted]

    print(f"Modelo: {model}")
    print(f"Salida: {OUT_DIR}")
    print(f"Imágenes a procesar: {len(specs)}\n")

    ok = 0
    skipped = 0
    failed = []
    for i, (fname, ratio, subject) in enumerate(specs, 1):
        dest = OUT_DIR / fname
        if dest.exists() and dest.stat().st_size > 0 and not args.force:
            print(f"[{i}/{len(specs)}] skip (ya existe) {fname}")
            skipped += 1
            continue
        print(f"[{i}/{len(specs)}] {fname} ({ratio})")
        if generate(client, model, fname, ratio, subject):
            ok += 1
        else:
            failed.append(fname)
        time.sleep(1.5)

    print(f"\nListo: {ok} generadas, {skipped} omitidas, {len(failed)} fallidas")
    if failed:
        print("Fallidas:", ", ".join(failed))
        sys.exit(2)


if __name__ == "__main__":
    main()
