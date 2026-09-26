#!/usr/bin/env python3
"""Składa Encounter Builder w jeden samodzielny plik HTML.

Użycie (z folderu kod-zrodlowy):
    python tools/build.py              -> dist/encounter-builder.html
    python tools/build.py --package    -> dodatkowo dist/Encounter Builder/ + Encounter-Builder.zip (paczka dla Windowsa)

Skrypt bierze src/index.html, wstawia w miejsce <link rel="stylesheet"> zawartość src/styles.css,
w miejsce bloku <!-- build:scripts --> wszystkie pliki JS (w tej samej kolejności co w index.html),
a ikonę assets/icon.png osadza jako favicon. Do zmniejszenia ikony i zrobienia icon.ico potrzebny jest
Pillow (pip install pillow); bez niego ikona zostanie osadzona w oryginalnym rozmiarze, a --package nie zadziała.
"""
import base64, io, re, shutil, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, DIST = ROOT / "src", ROOT / "dist"


def favicon_data_uri() -> str:
    raw = (ROOT / "assets" / "icon.png").read_bytes()
    try:
        from PIL import Image
        img = Image.open(io.BytesIO(raw)).convert("RGBA").resize((128, 128), Image.LANCZOS)
        buf = io.BytesIO()
        img.save(buf, "PNG", optimize=True)
        raw = buf.getvalue()
    except ImportError:
        pass
    return "data:image/png;base64," + base64.b64encode(raw).decode()


def build_html() -> str:
    html = (SRC / "index.html").read_text(encoding="utf-8")
    css = (SRC / "styles.css").read_text(encoding="utf-8")
    html = html.replace('<link rel="stylesheet" href="styles.css">', "<style>\n" + css + "</style>")
    html = html.replace('href="../assets/icon.png"', f'href="{favicon_data_uri()}"')

    block = re.search(r"<!-- build:scripts -->(.*?)<!-- /build:scripts -->\n?", html, re.S)
    parts = []
    for src in re.findall(r'<script src="([^"]+)"></script>', block.group(1)):
        code = (SRC / src).read_text(encoding="utf-8")
        parts.append(code if code.endswith("\n") else code + "\n")
    html = html[: block.start()] + "<script>\n" + "".join(parts) + "</script>\n" + html[block.end():]
    return html


def make_ico(target: Path) -> None:
    from PIL import Image
    Image.open(ROOT / "assets" / "icon.png").convert("RGBA").save(
        target, sizes=[(s, s) for s in (16, 24, 32, 48, 64, 128, 256)])


def package(html_path: Path) -> Path:
    app = DIST / "Encounter Builder"
    shutil.rmtree(app, ignore_errors=True)
    app.mkdir(parents=True)
    shutil.copy(html_path, app / "encounter-builder.html")
    make_ico(app / "icon.ico")
    for bat in (ROOT / "windows").glob("*.bat"):
        # Windows batch files need CRLF line endings
        (app / bat.name).write_bytes(bat.read_bytes().replace(b"\r\n", b"\n").replace(b"\n", b"\r\n"))
    zip_path = DIST / "Encounter-Builder.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(app.rglob("*")):
            z.write(f, f.relative_to(DIST))
    return zip_path


if __name__ == "__main__":
    DIST.mkdir(exist_ok=True)
    out = DIST / "encounter-builder.html"
    out.write_text(build_html(), encoding="utf-8")
    print(f"Zbudowano {out} ({out.stat().st_size // 1024} KB)")
    if "--package" in sys.argv:
        print(f"Paczka: {package(out)}")
