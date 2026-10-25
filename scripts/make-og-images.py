"""Create 1200x630 JPEG Open Graph images from key event/service photos."""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "images" / "og"
SOURCES = {
    "home.jpg": ROOT / "images" / "og.jpg",
    "wedding.jpg": ROOT / "images" / "wedding" / "stage.png",
    "graduation.jpg": ROOT / "images" / "graduation" / "stage.png",
    "birthdays.jpg": ROOT / "images" / "birthdays" / "stage.png",
    "anniversary.jpg": ROOT / "images" / "anniversary" / "dinner.png",
    "services.jpg": ROOT / "images" / "planning" / "cover.png",
    "dj.jpg": ROOT / "images" / "dj" / "cover.png",
    "reviews.jpg": ROOT / "images" / "anniversary" / "dinner.png",
    "contact.jpg": ROOT / "images" / "emcee" / "cover.png",
    "gallery.jpg": ROOT / "images" / "wedding" / "dance.png",
    "social.jpg": ROOT / "images" / "dj" / "cover.png",
}


def cover_resize(src: Path, dest: Path, size=(1200, 630)) -> None:
    img = Image.open(src).convert("RGB")
    target_w, target_h = size
    scale = max(target_w / img.width, target_h / img.height)
    resized = img.resize((int(img.width * scale), int(img.height * scale)), Image.Resampling.LANCZOS)
    left = (resized.width - target_w) // 2
    top = (resized.height - target_h) // 2
    cropped = resized.crop((left, top, left + target_w, top + target_h))
    dest.parent.mkdir(parents=True, exist_ok=True)
    cropped.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"{dest.name} <- {src.relative_to(ROOT)} ({dest.stat().st_size // 1024} KB)")


def main() -> None:
    for name, src in SOURCES.items():
        if not src.exists():
            print("skip missing", src)
            continue
        cover_resize(src, OUT / name)


if __name__ == "__main__":
    main()
