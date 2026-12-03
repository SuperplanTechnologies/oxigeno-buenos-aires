"""
Generate pixel-aligned architectural ink/graphite line-art "Antes" plates
for all 18 Street View renders in public/renders/ -> public/renders/before/.

Every building cornice, window grid, vanishing point, and sidewalk line aligns
100% pixel-for-pixel with its photorealistic Biocentro counterpart.
"""
import os
import glob
import numpy as np
from PIL import Image, ImageFilter

RENDERS_DIR = r"d:\C - OXIGENO\public\renders"
OUT_DIR = os.path.join(RENDERS_DIR, "before")
os.makedirs(OUT_DIR, exist_ok=True)


def make_architectural_lineart(img_rgb: Image.Image) -> Image.Image:
    # Work at clean resolution matching aspect ratio (keep exact same WxH for 1:1 alignment)
    arr = np.asarray(img_rgb, dtype=np.float32) / 255.0
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Luminance (Rec. 709)
    lum = 0.2126 * r + 0.7152 * g + 0.0722 * b

    # Detect lush vegetation (green leaves & purple jacaranda blossoms) so we can
    # soften noisy foliage texture into lighter schematic lines while keeping
    # architectural concrete/stone/window edges razor sharp.
    green_excess = np.clip(g - np.maximum(r, b) * 0.92, 0.0, 1.0)
    purple_excess = np.clip(np.minimum(r, b) - g * 1.02, 0.0, 1.0)
    veg_mask = np.clip((green_excess * 4.5 + purple_excess * 3.5), 0.0, 1.0)

    # 1. Color-dodge architectural pencil sketch base
    lum_u8 = np.clip(lum * 255.0, 0, 255).astype(np.uint8)
    lum_img = Image.fromarray(lum_u8, mode="L")
    inv_blur = Image.fromarray(255 - lum_u8, mode="L").filter(ImageFilter.GaussianBlur(radius=9))
    inv_blur_f = np.asarray(inv_blur, dtype=np.float32) / 255.0

    # Color dodge: lum / (1 - inv_blur)
    dodge = np.clip(lum / np.maximum(1.0 - inv_blur_f, 0.04), 0.0, 1.0)
    # Increase contrast of pencil strokes slightly
    dodge = np.clip((dodge - 0.12) / 0.88, 0.0, 1.0)
    dodge = np.power(dodge, 1.35)

    # 2. Crisp Sobel technical ink lines (Rotring 0.25mm look)
    # Slight pre-smooth to avoid JPEG noise
    smooth = np.asarray(lum_img.filter(ImageFilter.GaussianBlur(radius=0.8)), dtype=np.float32) / 255.0
    gx = (
        -1.0 * smooth[:-2, :-2] + 1.0 * smooth[:-2, 2:]
        -2.0 * smooth[1:-1, :-2] + 2.0 * smooth[1:-1, 2:]
        -1.0 * smooth[2:, :-2] + 1.0 * smooth[2:, 2:]
    )
    gy = (
        -1.0 * smooth[:-2, :-2] - 2.0 * smooth[:-2, 1:-1] - 1.0 * smooth[:-2, 2:]
        + 1.0 * smooth[2:, :-2] + 2.0 * smooth[2:, 1:-1] + 1.0 * smooth[2:, 2:]
    )
    grad = np.zeros_like(smooth)
    grad[1:-1, 1:-1] = np.sqrt(gx * gx + gy * gy)

    # Attenuate heavy edge noise on vegetation so architecture dominates the linework
    edge_weight = 1.0 - 0.45 * veg_mask
    ink = np.clip(1.0 - np.power(np.clip(grad * 2.1 * edge_weight, 0.0, 1.0), 0.85), 0.0, 1.0)

    # 3. Subtle architectural grey massing wash (ambient occlusion depth)
    # Keep paper bright (#eef1f4) and shadow massing cool slate (#98a2ae)
    massing = 0.72 + 0.28 * lum
    # Lighten vegetation areas slightly in the Before massing so green reads as "proposed"
    massing = np.clip(massing + 0.10 * veg_mask, 0.0, 1.0)

    # Combine: pencil dodge * crisp ink * subtle architectural wash
    combined = np.clip(dodge * 0.55 + 0.45, 0.0, 1.0) * ink * massing

    # Map to cool architectural drafting paper palette:
    # dark ink (#1c232d) -> cool drafting paper (#edf0f3)
    paper_r, paper_g, paper_b = 0.935, 0.945, 0.958
    ink_r, ink_g, ink_b = 0.11, 0.14, 0.18

    out = np.empty_like(arr)
    out[:, :, 0] = ink_r + combined * (paper_r - ink_r)
    out[:, :, 1] = ink_g + combined * (paper_g - ink_g)
    out[:, :, 2] = ink_b + combined * (paper_b - ink_b)

    return Image.fromarray(np.clip(out * 255.0, 0, 255).astype(np.uint8), mode="RGB")


def main():
    files = sorted(glob.glob(os.path.join(RENDERS_DIR, "*.jpg")))
    print(f"Generating pixel-aligned architectural line-art for {len(files)} Street View renders...")
    for path in files:
        fname = os.path.basename(path)
        out_path = os.path.join(OUT_DIR, fname)
        with Image.open(path) as im:
            im_rgb = im.convert("RGB")
            line_im = make_architectural_lineart(im_rgb)
            line_im.save(out_path, "JPEG", quality=86, optimize=True)
        print(f"  OK -> before/{fname} ({os.path.getsize(out_path) // 1024} KB)")
    print("DONE!")


if __name__ == "__main__":
    main()
