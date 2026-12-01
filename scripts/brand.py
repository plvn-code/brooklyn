"""BROOKLYN — favicon (icon.png), apple-icon.png and opengraph-image.jpg.
Mark: a serif «B» (Didot, like the «BROOKLYN» showroom sign), black on white. Link preview: three reel frames +
the wordmark «BROOKLYN» with an italic «Shop».
Run: ~/Desktop/nudes/research/.venv/bin/python -I scripts/brand.py"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "src", "app")
DIDOT = "/System/Library/Fonts/Supplemental/Didot.ttc"


def font(size, index=0):
    return ImageFont.truetype(DIDOT, size, index=index)


def spaced(draw, text, f, cx, cy, track, fill):
    widths = [draw.textlength(ch, font=f) for ch in text]
    total = sum(widths) + track * (len(text) - 1)
    x = cx - total / 2
    top = cy - (f.getbbox("B")[3] + f.getbbox("B")[1]) / 2
    for ch, w in zip(text, widths):
        draw.text((x, top), ch, font=f, fill=fill)
        x += w + track
    return cx + total / 2


def mark(size, bg=(255, 255, 255, 255), fg=(17, 17, 17, 255)):
    s = size * 4
    im = Image.new("RGBA", (s, s), bg)
    d = ImageDraw.Draw(im)
    spaced(d, "B", font(round(s * 0.78)), s / 2, s / 2, 0, fg)
    return im.resize((size, size), Image.LANCZOS)


mark(64).save(os.path.join(APP, "icon.png"))
mark(180).convert("RGB").save(os.path.join(APP, "apple-icon.png"))

og = Image.new("RGB", (1200, 630), (255, 255, 255))
for i, fid in enumerate(["DgTEc8low_m_0", "Db5LFRbo_4l_0", "Dd_eV9ANBWQ_0"]):
    ph = Image.open(os.path.join(ROOT, "public", "images", "ed", f"{fid}.webp")).convert("RGB")
    ph = ph.resize((400, round(400 * ph.height / ph.width)), Image.LANCZOS)
    y = round((ph.height - 630) * 0.3)
    og.paste(ph.crop((0, y, 400, y + 630)), (i * 400, 0))
og = Image.alpha_composite(og.convert("RGBA"), Image.new("RGBA", (1200, 630), (0, 0, 0, 96)))
d = ImageDraw.Draw(og)
right = spaced(d, "BROOKLYN", font(112), 600, 280, 18, (255, 255, 255, 255))
d.text((right - 150, 335), "Shop", font=font(56, 1), fill=(255, 255, 255, 255))
spaced(d, "ЖІНОЧИЙ ОДЯГ · ІВАНО-ФРАНКІВСЬК", ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 22, index=0), 600, 470, 5, (255, 255, 255, 255))
og.convert("RGB").save(os.path.join(APP, "opengraph-image.jpg"), quality=86)
print("ok")
