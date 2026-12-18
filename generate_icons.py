from PIL import Image
from pathlib import Path

source = Image.open("assets/everyday-icon.png").convert("RGBA")

sizes = {
    "mdpi": 108,
    "hdpi": 162,
    "xhdpi": 216,
    "xxhdpi": 324,
    "xxxhdpi": 432
}

for density, size in sizes.items():
    folder = Path(f"android/app/src/main/res/mipmap-{density}")
    folder.mkdir(parents=True, exist_ok=True)

    icon = source.resize((size, size), Image.Resampling.LANCZOS)
    icon.save(folder / "ic_launcher_foreground.png")

print("Adaptive foreground icons generated!")
