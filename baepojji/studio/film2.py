import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
src=open('scene.js',encoding='utf8').read()+open('scene2.js',encoding='utf8').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.add_init_script('window.TXT='+__import__('json').dumps(''.join(sorted(set(src)))))
    pg.goto('file://'+os.getcwd()+'/page2.html');pg.evaluate('ready')
    grab=lambda i,t:base64.b64decode(pg.evaluate('([i,t])=>{frame(i,t);return c.toDataURL("image/jpeg",.93)}',[i,t]).split(',')[1])
    if mode=='avatar':
        open('jobseeker-ep1-cover.png','wb').write(base64.b64decode(pg.evaluate('()=>{cover2();const k=document.createElement("canvas");k.width=1080,k.height=1920;k.getContext("2d").drawImage(c,0,0);return k.toDataURL()}').split(',')[1]))
    elif mode=='test':
        for a in sys.argv[2:]:
            i,t=a.split(':');open(f'u_{i}_{t}.jpg','wb').write(grab(int(i),float(t)))
    else:
        D=pg.evaluate('S.map(s=>s[1])')
        for i in map(int,sys.argv[2:]):
            f=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=in_range=full:out_range=tv,format=yuv420p -c:v libx264 -crf 17 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 tmpp{i}.mp4'.split(),stdin=subprocess.PIPE)
            for n in range(round(D[i]*30)):f.stdin.write(grab(i,n/30))
            f.stdin.close();assert f.wait()==0;os.rename(f'tmpp{i}.mp4',f'p{i}.mp4')
    b.close()
