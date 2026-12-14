#!/usr/bin/env python3
"""Mark up screenshots and put them side by side.

Usage: python3 mark.py spec.json out.png

spec.json:
{
  "heading": "optional line across the top",
  "height": 700,                          # panel height in the output, optional
  "panels": [
    {
      "image": "/abs/path/shot.png",
      "title": "Before",                  # optional, over the panel
      "subtitle": "optional grey line under the title",
      "color": "red",                     # title colour: red, green or black
      "crop": [x, y, w, h],               # optional, in source pixels
      "marks": [                          # in source pixels, before the crop
        {"box": [x, y, w, h]},
        {"oval": [x, y, w, h]},
        {"label": "Short text", "at": [x, y]}
      ]
    }
  ]
}

Marks are red. Place labels beside what they point at, never on top of it.
"""
import json
import sys

from PIL import Image, ImageDraw, ImageFont

COLORS = {"red": (214, 40, 40), "green": (30, 120, 60), "black": (30, 30, 30), "grey": (90, 90, 90)}
FONTS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/Library/Fonts/Arial Bold.ttf",
]
GAP = 40
PAD = 12


def font(size):
    for path in FONTS:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            pass
    return ImageFont.load_default(size)


def draw_marks(img, marks):
    draw = ImageDraw.Draw(img)
    # Line and text size follow the source image size so marks read the same at any scale.
    line = max(3, img.width // 300)
    text = font(max(18, img.width // 45))
    red = COLORS["red"]
    for m in marks:
        if "box" in m:
            x, y, w, h = m["box"]
            draw.rectangle([x, y, x + w, y + h], outline=red, width=line)
        elif "oval" in m:
            x, y, w, h = m["oval"]
            draw.ellipse([x, y, x + w, y + h], outline=red, width=line)
        elif "label" in m:
            draw.multiline_text(tuple(m["at"]), m["label"], fill=red, font=text, spacing=6)
    return img


def make_panel(p, height):
    img = Image.open(p["image"]).convert("RGB")
    img = draw_marks(img, p.get("marks", []))
    if "crop" in p:
        x, y, w, h = p["crop"]
        img = img.crop((x, y, x + w, y + h))
    img = img.resize((round(img.width * height / img.height), height), Image.LANCZOS)

    title, subtitle = p.get("title"), p.get("subtitle")
    if not (title or subtitle):
        return img
    tf, sf = font(36), font(26)
    top = PAD + (46 if title else 0) + (36 if subtitle else 0)
    out = Image.new("RGB", (img.width, img.height + top), "white")
    d = ImageDraw.Draw(out)
    y = PAD
    if title:
        d.text((PAD, y), title, fill=COLORS[p.get("color", "black")], font=tf)
        y += 46
    if subtitle:
        d.text((PAD, y), subtitle, fill=COLORS["grey"], font=sf)
    out.paste(img, (0, top))
    return out


def main(spec_path, out_path):
    spec = json.load(open(spec_path))
    panels = [make_panel(p, spec.get("height", 700)) for p in spec["panels"]]
    head = 70 if spec.get("heading") else 0
    width = sum(p.width for p in panels) + GAP * (len(panels) - 1)
    out = Image.new("RGB", (width, max(p.height for p in panels) + head), "white")
    if head:
        ImageDraw.Draw(out).text((PAD, PAD), spec["heading"], fill=COLORS["red"], font=font(40))
    x = 0
    for p in panels:
        out.paste(p, (x, head))
        x += p.width + GAP
    out.save(out_path)
    print(out_path)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
