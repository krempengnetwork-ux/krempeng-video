import sys,json,base64,subprocess
from playwright.sync_api import sync_playwright
v=sys.argv[1];tl=json.load(open(f'tl{v}.json'))
open(f'p{v}.html','w').write(f'<body style="margin:0"><canvas id=c width=1080 height=1920></canvas><script src=core.js></script><script src=v{v}.js></script><script>start(V,{json.dumps(tl)})</script>')
with sync_playwright() as p:
    g=p.chromium.launch(args=['--allow-file-access-from-files']).new_page();g.on('pageerror',lambda e:print(e));g.goto(f'file:///home/claude/v/p{v}.html')
    g.evaluate("()=>{for(const f of ['700 20px Poppins','500 20px Poppins','700 20px \"DejaVu Sans Mono\"'])c.font=f,c.fillText('a',0,0}".replace("0,0}","0,0)}"));g.evaluate('LG.decode()')
    get=lambda T:base64.b64decode(g.evaluate(f"grab({T})"))
    if sys.argv[2]=='s':
        e=[s['t0'] for s in tl['scenes'][1:]]+[tl['dur']]
        for i,T in enumerate(e):open(f'q{v}_{i}.jpg','wb').write(get(T-.1))
    else:
        n=int(tl['dur']*30);h=int(sys.argv[2]);a,z=(0,n//2) if h==0 else (n//2,n)
        f=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 18 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 x{v}_{h}.mp4',shell=True,stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(get(i/30))
        f.stdin.close();sys.exit(f.wait())
