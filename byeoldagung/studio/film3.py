import sys,base64,subprocess,os,json,time
from playwright.sync_api import sync_playwright
EP=os.environ['EP'];m=sys.argv[1];src=open('gung.js').read()+open(f'episodes/{EP}/scene.js').read()+'0123456789'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda e:e.type=='error' and print(e.text[:300]))
    pg.add_init_script('window.TXT='+json.dumps(''.join(sorted(set(src)))));pg.goto('file://'+os.getcwd()+'/page3d.html');pg.evaluate('ready')
    dec=lambda u:base64.b64decode(u.split(',')[1]);grab=lambda i,t:dec(pg.evaluate('([i,t])=>{frame3(i,t);return c.toDataURL("image/jpeg",.93)}',[i,t]))
    if m=='cover':open('cover3.png','wb').write(dec(pg.evaluate('()=>{cover3();return c.toDataURL()}')))
    elif m=='profile':open('dagung-profile.png','wb').write(dec(pg.evaluate('profile3()')))
    elif m=='test':
        t0=time.time()
        for a in sys.argv[2:]:
            i,t=a.split(':');open(f'v_{i}_{t}.jpg','wb').write(grab(int(i),float(t)))
        print('sec/frame',(time.time()-t0)/len(sys.argv[2:]))
    elif m=='count':print(len(pg.evaluate('DUR')))
    else:
        D=pg.evaluate('DUR')
        for i in map(int,sys.argv[2:]):
            if os.path.exists(f'q{i}.mp4'):continue
            f=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=in_range=full:out_range=tv,format=yuv420p -c:v libx264 -crf 18 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 tmpq{i}.mp4'.split(),stdin=subprocess.PIPE)
            for n in range(round(D[i]*30)):f.stdin.write(grab(i,n/30))
            f.stdin.close();assert f.wait()==0;os.rename(f'tmpq{i}.mp4',f'q{i}.mp4');print('done',i,flush=True)
    b.close()
