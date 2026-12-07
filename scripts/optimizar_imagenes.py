#!/usr/bin/env python3
"""Optimize local raster images as WebP and remove originals after validation.

Run from the repository root with: py scripts\\optimizar_imagenes.py.
PDF and vector assets are left untouched.
"""

from pathlib import Path
import re

try:
    from PIL import Image, ImageOps
except ImportError as error:
    raise SystemExit("Install Pillow first with: py -m pip install Pillow") from error


ROOT = Path(__file__).resolve().parents[1]
SOURCE_FILES = [ROOT / "index.html"]
SOURCE_FILES.extend((ROOT / "js").rglob("*.js"))
SOURCE_FILES.extend((ROOT / "css").rglob("*.css"))
IMAGE_REFERENCE = re.compile(
    r"""(?P<quote>["'])(?P<path>img/(?:optimizadas/)?[^"']+?\.(?:png|jpe?g|webp))(?P=quote)""",
    re.IGNORECASE,
)
MAX_DIMENSION = 1920
WEBP_QUALITY = 82
SOURCE_IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg"}
IMAGE_ROOT = ROOT / "img"
OPTIMIZED_ROOT = IMAGE_ROOT / "optimizadas"


def optimized_path(source_path):
    source_relative = Path(source_path.removeprefix("img/"))
    return Path("img/optimizadas") / source_relative.with_suffix(".webp")


def source_path_for_optimized(optimized):
    source_relative = Path(optimized.removeprefix("img/optimizadas/")).with_suffix("")
    for extension in (".png", ".jpg", ".jpeg"):
        candidate = ROOT / Path("img") / source_relative.with_suffix(extension)
        if candidate.is_file():
            return candidate
    return None


def optimize_image(source, destination):
    destination.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original)
        image.thumbnail((MAX_DIMENSION, MAX_DIMENSION), Image.Resampling.LANCZOS)
        if image.mode not in ("RGB", "RGBA"):
            image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
        image.save(destination, "WEBP", quality=WEBP_QUALITY, method=6)


def register_source(sources, output_path, source):
    existing_source = sources.get(output_path)
    if existing_source is not None and existing_source != source:
        raise SystemExit(
            f"Multiple source images map to {output_path}: "
            f"{existing_source.relative_to(ROOT)} and {source.relative_to(ROOT)}"
        )
    sources[output_path] = source


def validate_optimized_image(path):
    with Image.open(path) as image:
        if image.format != "WEBP":
            raise ValueError(f"Expected a WebP image at {path.relative_to(ROOT)}")
        image.verify()


def main():
    contents = {path: path.read_text(encoding="utf-8") for path in SOURCE_FILES if path.is_file()}
    references = {}
    sources = {}
    for content in contents.values():
        for match in IMAGE_REFERENCE.finditer(content):
            image_path = match.group("path")
            output_path = image_path if image_path.startswith("img/optimizadas/") else optimized_path(image_path).as_posix()
            references[image_path] = output_path
            if image_path.startswith("img/optimizadas/"):
                source = source_path_for_optimized(image_path)
                if source is not None:
                    register_source(sources, output_path, source)
            else:
                register_source(sources, output_path, ROOT / Path(image_path))

    for source in IMAGE_ROOT.rglob("*"):
        if not source.is_file() or OPTIMIZED_ROOT in source.parents:
            continue
        if source.suffix.lower() not in SOURCE_IMAGE_EXTENSIONS:
            continue
        source_relative = source.relative_to(IMAGE_ROOT).as_posix()
        output_path = optimized_path(f"img/{source_relative}").as_posix()
        register_source(sources, output_path, source)

    missing_sources = []
    converted = []
    saved_bytes = 0
    for output_path, source in sources.items():
        destination = ROOT / Path(output_path)
        source_path = source.relative_to(ROOT).as_posix()
        if not source.is_file():
            missing_sources.append(source_path)
            continue
        if not destination.exists() or source.stat().st_mtime > destination.stat().st_mtime:
            optimize_image(source, destination)
            converted.append(source_path)
        validate_optimized_image(destination)
        saved_bytes += source.stat().st_size - destination.stat().st_size

    if missing_sources:
        raise SystemExit("Referenced source images not found:\n" + "\n".join(missing_sources))

    for path, content in contents.items():
        updated = IMAGE_REFERENCE.sub(
            lambda match: (
                f"{match.group('quote')}{references.get(match.group('path'), match.group('path'))}"
                f"{match.group('quote')}"
            ),
            content,
        )
        if updated != content:
            path.write_text(updated, encoding="utf-8", newline="")

    remaining_contents = "\n".join(
        path.read_text(encoding="utf-8") for path in contents
    )
    sources_to_remove = []
    for source in sources.values():
        source_reference = source.relative_to(ROOT).as_posix()
        if source_reference in remaining_contents:
            raise SystemExit(
                f"Source image is still referenced and was not removed: {source_reference}"
            )
        sources_to_remove.append(source)

    for source in sources_to_remove:
        source.unlink()

    print(
        f"Optimized {len(references)} image references "
        f"({len(converted)} newly converted); "
        f"saved approximately {saved_bytes / 1024 / 1024:.1f} MB; "
        f"removed {len(sources_to_remove)} original images."
    )


if __name__ == "__main__":
    main()
