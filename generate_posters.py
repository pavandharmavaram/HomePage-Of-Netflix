"""
Generates simple gradient-based placeholder poster images (no copyrighted
content) to stand in for movie/show artwork in the homepage clone.
Run once during development; the output PNGs are committed to /assets/images.
"""
from PIL import Image, ImageDraw, ImageFont
import random

random.seed(42)

W, H = 300, 450

# A palette of gradient pairs (top color -> bottom color)
palettes = [
    ((229, 9, 20), (20, 20, 20)),      # netflix red -> black
    ((15, 32, 94), (5, 5, 20)),        # deep blue -> black
    ((94, 15, 74), (10, 5, 15)),       # magenta -> black
    ((10, 90, 60), (5, 15, 10)),       # emerald -> black
    ((120, 70, 10), (15, 10, 5)),      # amber -> black
    ((60, 10, 110), (10, 5, 20)),      # violet -> black
    ((10, 70, 110), (5, 10, 20)),      # teal -> black
    ((110, 20, 20), (10, 5, 5)),       # maroon -> black
]

labels = [
    "Title One", "Title Two", "Title Three", "Title Four", "Title Five",
    "Title Six", "Title Seven", "Title Eight", "Title Nine", "Title Ten",
    "Title Eleven", "Title Twelve", "Title Thirteen", "Title Fourteen",
    "Title Fifteen", "Title Sixteen", "Title Seventeen", "Title Eighteen",
    "Title Nineteen", "Title Twenty", "Title 21", "Title 22", "Title 23",
    "Title 24", "Title 25", "Title 26", "Title 27", "Title 28",
]

def make_gradient(w, h, top, bottom):
    base = Image.new("RGB", (w, h), top)
    top_arr = top
    bottom_arr = bottom
    for y in range(h):
        t = y / h
        r = int(top_arr[0] + (bottom_arr[0] - top_arr[0]) * t)
        g = int(top_arr[1] + (bottom_arr[1] - top_arr[1]) * t)
        b = int(top_arr[2] + (bottom_arr[2] - top_arr[2]) * t)
        for x in range(w):
            base.putpixel((x, y), (r, g, b))
    return base

try:
    font_big = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 26)
    font_small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 16)
except Exception:
    font_big = ImageFont.load_default()
    font_small = ImageFont.load_default()

for i, label in enumerate(labels):
    top, bottom = palettes[i % len(palettes)]
    img = make_gradient(W, H, top, bottom)
    draw = ImageDraw.Draw(img)

    # subtle diagonal shape for visual interest
    draw.polygon(
        [(0, H), (W, H * 0.6), (W, H), (0, H)],
        fill=(bottom[0] + 10, bottom[1] + 10, bottom[2] + 10)
    )

    # centered label
    bbox = draw.textbbox((0, 0), label, font=font_big)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((W - tw) / 2, (H - th) / 2 - 20), label, font=font_big, fill=(255, 255, 255))

    tag = "ORIGINAL" if i % 3 == 0 else ("SERIES" if i % 2 == 0 else "FILM")
    bbox2 = draw.textbbox((0, 0), tag, font=font_small)
    tw2 = bbox2[2] - bbox2[0]
    draw.text(((W - tw2) / 2, (H - th) / 2 + 20), tag, font=font_small, fill=(220, 220, 220))

    img.save(f"assets/images/poster_{i+1:02d}.jpg", quality=85)

# Hero backdrop images (wide, for the banner rotation)
hero_palettes = [
    ((60, 5, 10), (10, 5, 5)),
    ((5, 25, 45), (5, 5, 10)),
    ((45, 20, 5), (10, 5, 5)),
]
hero_labels = ["Featured Original", "New This Week", "Top Pick For You"]

HW, HH = 1600, 900
for i, label in enumerate(hero_labels):
    top, bottom = hero_palettes[i]
    img = make_gradient(HW, HH, top, bottom)
    draw = ImageDraw.Draw(img)
    font_hero = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 70) if font_big else font_big
    bbox = draw.textbbox((0, 0), label, font=font_hero)
    tw, th = bbox[2]-bbox[0], bbox[3]-bbox[1]
    draw.text((100, HH*0.35), label, font=font_hero, fill=(255,255,255))
    img.save(f"assets/images/hero_{i+1}.jpg", quality=85)

print("done")
