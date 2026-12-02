"""Renderiza cada .html de una carpeta a PNG (1080x1350 por defecto).
Uso: python3 sistema/render.py CARPETA_HTML CARPETA_PNG
Requiere: playwright + Chrome, y las fuentes en ./fuentes (ver README)."""
import re, sys, pathlib
from playwright.sync_api import sync_playwright
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
F = pathlib.Path(__file__).resolve().parent / 'fuentes'
css = "".join(f"@font-face{{font-family:'Space Grotesk';font-weight:{w};src:url('file://{F}/space-grotesk-latin-{w}-normal.woff2')}}" for w in (500, 700))
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
    for f in sorted(src.glob('*.html')):
        html = f.read_text().replace('<head>', f'<head><style>{css}</style>', 1)
        tmp = out / (f.stem + '.tmp.html'); tmp.write_text(html)
        m = re.search(r'width:\s*(\d+)px;\s*height:\s*(\d+)px', html)
        w, h = (int(m.group(1)), int(m.group(2))) if m else (1080, 1350)
        p = b.new_page(viewport={'width': w, 'height': h}); p.goto('file://' + str(tmp)); p.wait_for_timeout(400)
        p.screenshot(path=str(out / (f.stem + '.png'))); p.close(); tmp.unlink()
        print(f.stem + '.png')
    b.close()
