"""Genera la imagen que sale al compartir el link de cada guía (WhatsApp, X, LinkedIn).

Uso, desde frontend/:  python3 scripts/imagenes-compartir.py [--todas]
Sin --todas hace sólo las que faltan. Necesita Pillow y Playwright con Chromium.
Lee slug, h1 y tema de src/recursos y escribe public/compartir/<slug>.jpg
(las de inglés en public/compartir/en/). El build de la web no lo usa.
"""
import html
import io
import re
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
PUB = RAIZ / "public"
ANUNCIOS = [["ad-01b", "ad-05", "ad-04b"], ["ad-03b", "ad-07b", "ad-08c"], ["ad-10", "ad-02b", "ad-03b"], ["ad-08c", "ad-05", "ad-01b"]]
POSTS = [["post-09", "post-07", "post-04"], ["post-05", "post-08-b", "post-10-b"], ["post-04", "post-03", "post-09"]]
LUGARES = [(632, 150, -9), (782, 105, 0), (932, 150, 9)]


def guias():
    yield "recursos", "Guías de marketing con IA para tu negocio", "Publicidad", "es"
    for archivo in sorted((RAIZ / "src/recursos").glob("*.ts")):
        texto = archivo.read_text()
        for m in re.finditer(r'^\s+slug: "([^"]+)",(.*?)^\s+tema: "([^"]+)"', texto, re.M | re.S):
            h1 = re.search(r'^\s+h1: "((?:[^"\\]|\\.)+)"', m[2], re.M)[1]
            yield m[1], h1, m[3], "en" if archivo.stem == "en" else "es"


def pagina(h1, tema, idioma, n):
    carpeta, grupos = ("posts", POSTS) if tema in ("Redes", "Videos") else ("ads", ANUNCIOS)
    tarjetas = "".join(
        f'<img class=c src="{(PUB / "creatives-v3" / carpeta / (p + ".webp")).as_uri()}" style="left:{x}px;top:{y}px;transform:rotate({r}deg);z-index:{int(r == 0) + 1}">'
        for p, (x, y, r) in zip(grupos[n % len(grupos)], LUGARES))
    pie = "Free guide" if idioma == "en" else "Guía gratis"
    return f"""<meta charset=utf8><style>
@font-face{{font-family:Outfit;src:url({(PUB / 'fonts/Outfit-VariableFont_wght.woff2').as_uri()});font-weight:100 900}}
@font-face{{font-family:Jakarta;src:url({(PUB / 'fonts/PlusJakartaSans-VariableFont_wght.woff2').as_uri()});font-weight:200 800}}
*{{margin:0;box-sizing:border-box}}
body{{width:1200px;height:630px;overflow:hidden;position:relative;font-family:Jakarta;color:#0d1522;background:radial-gradient(circle at 60% 45%,#fbfbfc,#e2e4e7 75%,#cfd2d6)}}
b{{position:absolute;left:60px;top:48px;font:600 40px Outfit;letter-spacing:-.02em}}
h1{{position:absolute;left:60px;top:140px;width:530px;font:600 66px/1.04 Outfit;letter-spacing:-.03em;text-wrap:balance}}
.c{{position:absolute;width:212px;height:377px;border-radius:20px;object-fit:cover;box-shadow:0 18px 40px rgba(13,21,34,.28)}}
.p{{position:absolute;left:60px;bottom:0;width:190px;height:122px;overflow:hidden}}
p{{position:absolute;left:275px;bottom:40px;font-size:24px;font-weight:500;color:#4b5563}}
</style><b>Postty</b><h1>{html.escape(h1)}</h1>{tarjetas}<div class=p><img src="{(PUB / 'mascot.png').as_uri()}" width=190></div><p>{pie} · posttyai.com</p>"""


def main():
    tmp = RAIZ / ".imagen-compartir.html"
    hechas = 0
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1200, "height": 630})
        for n, (slug, h1, tema, idioma) in enumerate(guias()):
            destino = PUB / "compartir" / ("en" if idioma == "en" else "") / f"{slug}.jpg"
            if destino.exists() and "--todas" not in sys.argv:
                continue
            tmp.write_text(pagina(h1, tema, idioma, n))
            pg.goto(tmp.as_uri())
            pg.evaluate("""async () => { await document.fonts.ready;
              const h = document.querySelector('h1'); let s = 66;
              while ((h.offsetHeight > 345 || h.scrollWidth > 530) && s > 34) h.style.fontSize = --s + 'px'; }""")
            destino.parent.mkdir(parents=True, exist_ok=True)
            Image.open(io.BytesIO(pg.screenshot())).convert("RGB").save(destino, quality=84, optimize=True, progressive=True)
            hechas += 1
        nav.close()
    tmp.unlink(missing_ok=True)
    print(f"{hechas} imágenes nuevas, {n + 1} guías")


main()
