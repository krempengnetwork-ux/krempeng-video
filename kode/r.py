import sys,base64,subprocess
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page();g.goto('file:///home/claude/v/p.html')
    g.evaluate("()=>{for(const f of ['700 20px Poppins','500 20px Poppins','700 20px \"DejaVu Sans Mono\"'])c.font=f,c.fillText('a',0,0)}")
    g.evaluate('LG.decode()')
    get=lambda T:base64.b64decode(g.evaluate(f"grab({T})"))
    if sys.argv[1]=='s':
        for T in sys.argv[2:]:open(f's{float(T):05.1f}.jpg','wb').write(get(T))
    else:
        n,a,z=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
        f=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 18 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 {n}.mp4',shell=True,stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(get(i/30))
        f.stdin.close();sys.exit(f.wait())
