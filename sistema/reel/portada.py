"""Portadas 1080x1920 de los reels: se ven en los primeros 0.5 s del video (así las toma cada red).
Uso: python3 sistema/reel/portada.py portadas.json   (lista de {carpeta, etiqueta, titulo, emoji, gancho})
El texto queda dentro de la zona que Instagram muestra en el perfil (y entre 300 y 1620).
"""
import json, sys, pathlib, subprocess
from playwright.sync_api import sync_playwright

RAIZ = pathlib.Path(__file__).resolve().parents[2]

def html(c):
    fuente = (RAIZ / 'sistema/fuentes/space-grotesk-latin-700-normal.woff2').as_uri()
    titulo = c['titulo'].replace('[', '<span>').replace(']', '</span>')
    return f"""<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:SG;font-weight:700;src:url('{fuente}')}}
body{{margin:0;width:1080px;height:1920px;background:#0B2545;color:#fff;font-family:SG,sans-serif;font-weight:700;text-align:center;overflow:hidden;position:relative}}
.z{{position:absolute;left:60px;right:60px;top:320px;height:1280px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}}
.e{{background:#13315C;color:#F5B700;border-radius:999px;padding:18px 44px;font-size:42px;letter-spacing:.1em}}
.m{{width:330px;height:330px;border-radius:50%;background:#13315C;display:flex;align-items:center;justify-content:center;font-size:190px}}
h1{{margin:0;font-size:{c.get('px', 138)}px;line-height:1.02;letter-spacing:-.02em}} h1 span{{color:#F5B700}}
.g{{background:#F5B700;color:#0B2545;border-radius:28px;padding:30px 60px;font-size:66px}}
.b{{position:absolute;top:1640px;left:0;right:0;font-size:44px}} .b span{{color:#F5B700}}
</style><body><div class="z"><div class="e">{c['etiqueta']}</div><div class="m">{c['emoji']}</div><h1>{titulo}</h1><div class="g">{c['gancho']}</div></div>
<div class="b">Mente<span>Pre</span> · @mentepre.pe</div></body>"""

def main(cfg):
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        p = b.new_page(viewport={'width': 1080, 'height': 1920})
        for c in json.load(open(cfg)):
            d = RAIZ / 'reels' / c['carpeta']
            (d / 'portada.html').write_text(html(c))
            p.goto((d / 'portada.html').as_uri()); p.wait_for_timeout(500)
            p.screenshot(path=str(d / 'portada.png'))
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(d / 'mentepre_reel.mp4'), '-i', str(d / 'portada.png'),
                            '-filter_complex', "[0][1]overlay=enable='lt(t,0.5)'", '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20',
                            '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', str(d / 'mentepre_reel_portada.mp4')], check=True)
        b.close()

main(sys.argv[1])
