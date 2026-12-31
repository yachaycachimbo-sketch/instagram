import sys,json,subprocess,time,math
from playwright.sync_api import sync_playwright
FPS=24
def page(pw,v):
    b=pw.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    p=b.new_page(viewport={'width':1080,'height':1920});p.on('pageerror',lambda e:print('ERR',e));p.on('console',lambda m:print('LOG',m.text) if m.type=='error' else None)
    p.goto(f'file:///home/user/voxel2/page.html?v={v}');p.wait_for_function('window.ready',timeout=30000);p.wait_for_timeout(300);return b,p
mode,v=sys.argv[1],sys.argv[2]
if mode=='join':
    n=int(sys.argv[3]);info=json.load(open(f'{v}.info.json'));g=info['gap'];total=info['total']
    open(f'{v}.txt','w').write(''.join(f"file '{v}_p{k}.mp4'\n" for k in range(n)))
    if g['len']:
        af=f"[1:a]atrim=0:{g['at']},asetpts=PTS-STARTPTS[x];aevalsrc=0:d={g['len']}:s=44100[s];[1:a]atrim={g['at']},asetpts=PTS-STARTPTS[y];[x][s][y]concat=n=3:v=0:a=1,loudnorm=I=-15:TP=-1.5,apad=whole_dur={total}[a]"
    else:
        af=f"[1:a]loudnorm=I=-15:TP=-1.5,apad=whole_dur={total}[a]"
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-i',f'{v}.txt','-i',f'{v}.mp3','-filter_complex',af,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-shortest','-movflags','+faststart',f'{v}.mp4'],check=True)
    sys.exit()
with sync_playwright() as pw:
    b,p=page(pw,v);info=p.evaluate('window.info');json.dump(info,open(f'{v}.info.json','w'));N=int(info['total']*FPS)
    if mode=='stills':
        for i,t in enumerate(map(float,sys.argv[3:])):
            p.evaluate(f'frame({t})');p.screenshot(path=f'st_{v}_{i}.jpg',type='jpeg',quality=80)
    else:
        k,n=int(sys.argv[3]),int(sys.argv[4]);lo,hi=N*k//n,N*(k+1)//n
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-threads','1',f'{v}_p{k}.mp4'],stdin=subprocess.PIPE)
        for f in range(lo,hi):
            p.evaluate(f'frame({f/FPS})');ff.stdin.write(p.screenshot(type='jpeg',quality=90))
        ff.stdin.close();assert ff.wait()==0
