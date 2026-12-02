"""Renderiza un reel 1080x1920 a partir de un HTML con frame(t) y un JSON de tiempos, y le pone el audio COMPLETO.
Uso: python3 sistema/reel/render_reel.py reel.html tiempos.json voz.mp3 salida.mp4
tiempos.json: {"T":[limites de escena en s], "EV":[eventos del desarrollo], "ANS":s, "BADGE":s, "total":s}
"""
import sys, json, subprocess, os, pathlib, tempfile
from playwright.sync_api import sync_playwright
html, cfgf, voz, salida = map(os.path.abspath, sys.argv[1:5])
cfg = json.load(open(cfgf)); T = cfg['T']; fps = 30
work = pathlib.Path(tempfile.mkdtemp()); lst = []
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
    p = b.new_page(viewport={'width':1080,'height':1920}); p.goto('file://'+html); p.wait_for_timeout(600)
    p.evaluate(f"setup({json.dumps(T)},{cfg['total']}); window.EV={json.dumps(cfg.get('EV'))}; window.ANS={json.dumps(cfg.get('ANS'))}; window.BADGE={json.dumps(cfg.get('BADGE'))}")
    for i in range(len(T)-1):
        a, z = T[i], T[i+1]; n = round((z-a)*fps); tmp = work/f's{i}.tmp.mp4'
        ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-',
             '-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',str(tmp)], stdin=subprocess.PIPE)
        for f in range(n):
            p.evaluate(f'frame({a+f/fps})'); ff.stdin.write(p.screenshot(type='jpeg', quality=92))
        ff.stdin.close()
        if ff.wait() != 0: sys.exit(f'falló escena {i}')
        os.replace(tmp, work/f's{i}.mp4'); lst.append(f"file 's{i}.mp4'"); print('escena', i, n, flush=True)
    b.close()
(work/'list.txt').write_text('\n'.join(lst))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(work/'list.txt'),'-c','copy',str(work/'mudo.mp4')], check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(work/'mudo.mp4'),'-i',voz,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k',
                '-af','apad','-shortest','-movflags','+faststart',salida+'.tmp.mp4'], check=True)
os.replace(salida+'.tmp.mp4', salida); print('listo', salida)
