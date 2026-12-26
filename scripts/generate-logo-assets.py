"""
Generate every Orchestware logo / icon / social asset from the master logo.

Master source: brand/orchestware-logo-master.png (the original 1254x1254 logo).

Nothing is redrawn: each variant is derived from the master pixels, so the
circle strokes, the </> brackets, the baton, the proportions and the colours
stay exactly as in the original. The off-white paper background is removed
with a "colour to alpha" pass (the same maths as GIMP's Colour-to-Alpha), which
keeps the soft anti-aliased edges of the hand-drawn strokes.

Usage (from the project root):
    pip install pillow numpy
    python scripts/generate-logo-assets.py

Outputs go to public/logos, public/icons and public/images.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
MASTER = ROOT / "brand" / "orchestware-logo-master.png"
FONTS = ROOT / "scripts" / "fonts"
LOGOS = ROOT / "public" / "logos"
ICONS = ROOT / "public" / "icons"
IMAGES = ROOT / "public" / "images"

# Site palette, taken from the original orchestware.html CSS.
CREAM = (246, 243, 234)  # --bg  #F6F3EA
SAND = (239, 230, 211)  # #EFE6D3 (hero gradient end)
INK = (11, 11, 15)  # --ink #0B0B0F
MUTE = (98, 101, 107)  # --mute #62656B
MAROON = (139, 30, 45)  # #8B1E2D


def colour_to_alpha(img: Image.Image) -> Image.Image:
    """Remove the paper background, keeping anti-aliased stroke edges."""
    px = np.asarray(img.convert("RGB")).astype(np.float64)
    h, w, _ = px.shape
    # Background colour = median of the four corner patches.
    k = 24
    corners = np.concatenate(
        [px[:k, :k], px[:k, -k:], px[-k:, :k], px[-k:, -k:]]
    ).reshape(-1, 3)
    bg = np.median(corners, axis=0)

    # Ink is always darker than the paper, so only the "darker" branch of
    # colour-to-alpha applies; lighter specks are paper texture.
    darker = np.where(px < bg, (bg - px) / np.maximum(bg, 1), 0)
    alpha = np.max(darker, axis=2)
    # The master has faint scan lines along its outer edge: clear the frame.
    edge = 16
    alpha[:edge, :] = alpha[-edge:, :] = 0
    alpha[:, :edge] = alpha[:, -edge:] = 0
    safe = np.where(alpha > 0, alpha, 1)[..., None]
    rgb = np.clip((px - bg) / safe + bg, 0, 255)
    # Paper texture / vignette is not ink: fade out faint alpha with a soft
    # floor (0.10 -> 0.18) so stroke edges stay smooth but the paper vanishes.
    alpha = alpha * np.clip((alpha - 0.10) / 0.08, 0, 1)
    out = np.dstack([rgb, alpha * 255]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def resize(img: Image.Image, size) -> Image.Image:
    """Resize RGBA with premultiplied alpha so edges do not fringe."""
    if isinstance(size, int):
        size = (size, size)
    return img.convert("RGBa").resize(size, Image.LANCZOS).convert("RGBA")


def tight_square(img: Image.Image, pad_ratio: float) -> Image.Image:
    """Crop to the visible mark, then pad to a centred square."""
    bbox = img.getchannel("A").point(lambda a: 255 if a > 10 else 0).getbbox()
    mark = img.crop(bbox)
    side = int(max(mark.size) * (1 + pad_ratio * 2))
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
    return canvas


def on_background(mark: Image.Image, size: int, bg, scale: float) -> Image.Image:
    """Opaque square tile with the mark centred at `scale` of the tile."""
    tile = Image.new("RGBA", (size, size), bg + (255,))
    m = resize(mark, int(size * scale))
    tile.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    return tile


def disc_badge(mark: Image.Image, size: int, scale: float = 0.78) -> Image.Image:
    """Cream disc behind the mark: the same treatment the site's dark nav uses
    (.brand img { background:#F6F3EA; border-radius:50% })."""
    ss = size * 4  # supersample for a smooth circle edge
    badge = Image.new("RGBA", (ss, ss), (0, 0, 0, 0))
    ImageDraw.Draw(badge).ellipse((0, 0, ss - 1, ss - 1), fill=CREAM + (255,))
    m = resize(mark, int(ss * scale))
    badge.alpha_composite(m, ((ss - m.width) // 2, (ss - m.height) // 2))
    return resize(badge, size)


def font(name: str, size: int, weight: int) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(FONTS / name), size)
    try:
        f.set_variation_by_axes([weight] if "Playfair" in name else [14, weight])
    except Exception:
        pass
    return f


def og_image(mark: Image.Image) -> Image.Image:
    """1200x630 social card using the hero's own palette and copy."""
    W, H = 1200, 630
    # Hero background: linear-gradient(160deg, #F6F3EA 45%, #EFE6D3)
    y, x = np.mgrid[0:H, 0:W].astype(np.float64)
    ang = np.deg2rad(160 - 90)
    t = (x * np.cos(ang) + y * np.sin(ang))
    t = (t - t.min()) / (t.max() - t.min())
    t = np.clip((t - 0.45) / 0.55, 0, 1)[..., None]
    grad = (np.array(CREAM) * (1 - t) + np.array(SAND) * t).astype(np.uint8)
    card = Image.fromarray(grad, "RGB").convert("RGBA")

    m = resize(mark, 400)
    card.alpha_composite(m, (W - 400 - 70, (H - 400) // 2))

    d = ImageDraw.Draw(card)
    d.text((80, 92), "Orchestware", font=font("Inter.ttf", 34, 700), fill=INK)
    head = font("PlayfairDisplay.ttf", 72, 600)
    d.text((80, 190), "Make Your Business", font=head, fill=INK)
    d.text((80, 278), "Work Smarter.", font=head, fill=INK)
    sub = font("Inter.ttf", 26, 500)
    d.text((80, 410), "AI Workflow Intelligence & Automation,", font=sub, fill=MUTE)
    d.text((80, 448), "with web and mobile engineering.", font=sub, fill=MUTE)
    d.text((80, 530), "orchestware.com", font=font("Inter.ttf", 22, 600), fill=MAROON)
    return card.convert("RGB")


def main():
    for p in (LOGOS, ICONS, IMAGES):
        p.mkdir(parents=True, exist_ok=True)

    master = Image.open(MASTER)
    clear = colour_to_alpha(master)

    # --- Logos -----------------------------------------------------------
    # Original framing (same margins as the master) on a transparent canvas.
    framed = clear
    resize(framed, 1024).save(LOGOS / "orchestware-logo.png", optimize=True)
    # Tight mark (circle only) for icons and tight placements.
    mark = tight_square(clear, pad_ratio=0.04)
    # Compact navigation / hero mark. Framed like the 160px logo embedded in
    # the original HTML: the circle fills the square with a ~2% margin.
    site_mark = tight_square(clear, pad_ratio=0.02)
    resize(site_mark, 96).save(LOGOS / "orchestware-mark-96.png", optimize=True)
    resize(site_mark, 320).save(LOGOS / "orchestware-mark-320.png", optimize=True)
    resize(mark, 512).save(LOGOS / "orchestware-mark.png", optimize=True)
    # Light backgrounds: transparent mark as-is (slate + maroon on light).
    resize(mark, 512).save(LOGOS / "orchestware-mark-light-bg.png", optimize=True)
    # Dark backgrounds: cream disc badge, as the site's dark nav does.
    disc_badge(mark, 512).save(LOGOS / "orchestware-mark-dark-bg.png", optimize=True)

    # --- Icons -----------------------------------------------------------
    badge = disc_badge(mark, 512, scale=0.9)
    # 48/96/192 are multiples of 48px, the sizes Google Search prefers.
    for s in (16, 32, 48, 96, 192):
        resize(badge, s).save(ICONS / f"favicon-{s}.png", optimize=True)
    ico_sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
    resize(badge, 256).save(ICONS / "favicon.ico", sizes=ico_sizes)
    # Also at the site root: Google and many tools request /favicon.ico.
    resize(badge, 256).save(ROOT / "public" / "favicon.ico", sizes=ico_sizes)
    # Apple touch icon: opaque (iOS fills transparency with black).
    on_background(mark, 180, CREAM, 0.80).convert("RGB").save(
        ICONS / "apple-touch-icon.png", optimize=True
    )
    # PWA / Android icons (maskable-safe: mark inside the central 80%).
    for s in (192, 512):
        on_background(mark, s, CREAM, 0.74).convert("RGB").save(
            ICONS / f"icon-{s}.png", optimize=True
        )

    # --- Social / Open Graph ---------------------------------------------
    # Profile image: square, survives circular cropping on social platforms.
    on_background(mark, 1024, CREAM, 0.70).convert("RGB").save(
        IMAGES / "orchestware-social-profile.png", optimize=True
    )
    og_image(mark).save(IMAGES / "og-image.png", optimize=True)

    print("Assets written to public/logos, public/icons, public/images")


if __name__ == "__main__":
    main()
