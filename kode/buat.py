"""Bikin video dari naskah.py dan vNN.js.
  python3 buat.py cek NN      bikin audio, gambar cek kerja/cekNN.jpg, dan transkrip suara
  python3 buat.py render NN   bikin ../video/NN.mp4
"""
import sys,os,json,base64,subprocess,wave,unicodedata,warnings;warnings.filterwarnings('ignore')
import numpy as np
D=os.path.dirname(os.path.abspath(__file__))+'/';W=D+'kerja/';os.makedirs(W,exist_ok=True);os.chdir(D)
R=44100
MUSIK='''def add(t,x,g):
    i=int(t*R);x=x[:max(0,N-i)];o[i:i+len(x)]+=g*x
def tone(f,d,dec,h=.25):
    t=np.arange(int(d*R))/R;return (np.sin(2*np.pi*f*t)+h*np.sin(4*np.pi*f*t))*np.exp(-t*dec)*np.minimum(1,t*300)
# Musik berbeda tiap video (tempo, kunci nada, dan progresi dipilih dari nomor video), supaya channel
# tidak memakai musik latar yang persis sama di semua video.
P=[[(48,[60,64,67,71]),(45,[57,60,64,67]),(41,[57,60,65,69]),(43,[59,62,67,69])],
   [(45,[57,60,64,67]),(41,[57,60,65,69]),(48,[60,64,67,72]),(43,[59,62,67,71])],
   [(50,[62,65,69,72]),(43,[59,62,67,71]),(48,[60,64,67,72]),(45,[57,60,64,69])],
   [(41,[57,60,65,69]),(43,[59,62,67,71]),(45,[57,60,64,67]),(40,[55,59,64,67])],
   [(48,[60,63,67,70]),(44,[56,60,63,68]),(46,[58,62,65,70]),(43,[59,62,67,71])],
   [(43,[59,62,67,71]),(40,[55,59,64,67]),(48,[60,64,67,72]),(50,[62,66,69,72])]]
b=60/[88,96,104,112,120,92][VID%6];geser=[0,2,-3,5,-2,3,0,-5][VID%8];m=lambda n:440*2**((n+geser-69)/12)
ch=P[(VID//6)%len(P)]
'''
from naskah import N
def suara():
    """Suara cowok kalem (Supertonic 3, karakter nomor 9). Video 01-75 memakai suara lama."""
    global T,C
    import sherpa_onnx as s
    m=D+'suara/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
    T=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=2,supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=m+'duration_predictor.int8.onnx',text_encoder=m+'text_encoder.int8.onnx',vector_estimator=m+'vector_estimator.int8.onnx',vocoder=m+'vocoder.int8.onnx',tts_json=m+'tts.json',unicode_indexer=m+'unicode_indexer.bin',voice_style=m+'voice.bin'))))
    assert T.sample_rate==R
    C=s.GenerationConfig();C.sid=9;C.speed=.93;C.num_steps=12;C.extra={'lang':'id'}
def say(t):
    import scipy.signal as g
    x=np.array(T.generate(t,C).samples)
    x=g.sosfilt(g.butter(2,65,'highpass',fs=R,output='sos'),x)
    nz=np.where(abs(x)>.012)[0];return x[max(0,nz[0]-900):nz[-1]+3000]
def peramban(p):
    """Pakai browser bawaan Playwright; kalau versinya tidak ada, pakai yang sudah terpasang."""
    v='/opt/pw-browsers/chromium_headless_shell'
    return v if os.path.exists(v) else None
def audio(v):
    T=0;tl=[];clips=[]
    for s in N[v]:
        q=.4;cs=[]
        for t in s:
            x=say(t)
            cs.append(round(q,2));clips.append((T+q,x*.11/np.sqrt((x**2).mean())));q+=len(x)/R+.45
        tl.append(dict(t0=round(T,3),cues=cs));T+=q+.35
    T+=.9;json.dump(dict(scenes=tl,dur=T),open(W+f'tl{v}.json','w'))
    M=int(T*R);o=np.zeros(M);vo=np.zeros(M);rng=np.random.default_rng(1)
    g={'np':np,'R':R,'N':M,'o':o,'rng':rng,'VID':int(v)};exec(MUSIK,g);add,tone,ch,m,b=[g[k] for k in('add','tone','ch','m','b')]
    k=0
    while k*b<T-1:
        r,c=ch[(k//4)%4]
        if k%2==0:add(k*b,tone(m(r),.9,4),.16)
        for j in(0,1):add((k+j/2)*b,tone(m(c[(k*2+j)%4]+12),.5,8),.045)
        n=rng.standard_normal(2500)*np.exp(-np.arange(2500)/350);add((k+.5)*b,np.diff(n,prepend=0),.025);k+=1
    for s in tl[1:]:
        n=int(.5*R);add(s['t0'],np.convolve(rng.standard_normal(n),np.ones(12)/12,'same')*np.sin(np.linspace(0,np.pi,n))**2,.22)
    for s in tl:
        for q in s['cues'][1:]:add(s['t0']+q,tone(784,.2,22),.16)
    o*=np.minimum(1,(M-np.arange(M))/(1.5*R));o*=.5/abs(o).max()
    for t,x in clips:i=int(t*R);x=x[:M-i];vo[i:i+len(x)]+=x
    w=int(.25*R);e=np.clip(np.convolve((abs(vo)>.01).astype(float),np.ones(w)/w,'same')*2.5,0,1)
    o=np.tanh((vo+o*(1-.78*e)*.5)*1.15);o*=.85/abs(o).max()
    f=wave.open(W+f'a{v}.wav','wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(R);f.writeframes((o*32767).astype('<i2').tobytes());print('audio',v,round(T,1),'detik')
def halaman(p,v):
    tl=json.load(open(W+f'tl{v}.json'))
    open(D+f'_p{v}.html','w').write(f'<body style="margin:0"><canvas id=c width=1080 height=1920></canvas><script src=core.js></script><script src=v{v}.js></script><script>start(V,{json.dumps(tl)})</script>')
    g=p.chromium.launch(args=['--allow-file-access-from-files'],executable_path=peramban(p)).new_page();g.on('pageerror',lambda e:print('ERROR JS:',e));g.goto('file://'+D+f'_p{v}.html')
    g.evaluate("()=>{for(const f of ['700 20px Poppins','500 20px Poppins','700 20px \"DejaVu Sans Mono\"'])c.font=f,c.fillText('a',0,0)}");g.evaluate('LG.decode()')
    return tl,lambda T:base64.b64decode(g.evaluate(f"grab({T})"))
def cek(v):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        tl,get=halaman(p,v);e=[s['t0'] for s in tl['scenes'][1:]]+[tl['dur']]
        for i,T in enumerate(e):open(W+f'q{v}_{i}.jpg','wb').write(get(T-.1))
    subprocess.run(f"ffmpeg -v error -y -i {W}q{v}_%d.jpg -vf scale=400:-1,tile={len(e)}x1 -frames:v 1 {W}cek{v}.jpg",shell=True,check=True)
    try:
        import sherpa_onnx as s
        w=D+'suara/wh/base-';r=s.OfflineRecognizer.from_whisper(encoder=w+'encoder.onnx',decoder=w+'decoder.onnx',tokens=w+'tokens.txt',language='id')
        x=np.frombuffer(wave.open(W+f'a{v}.wav').readframes(-1),'<i2')/32768;e=[0]+e
        for a,b in zip(e,e[1:]):
            t=r.create_stream();t.accept_waveform(R,x[int(a*R):int(b*R)].astype('f4'));r.decode_stream(t);print('TRANSKRIP',t.result.text)
    except Exception as E:print('transkrip gagal:',E)
    print('lihat',W+f'cek{v}.jpg')
def bagian(v,h):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        tl,get=halaman(p,v);n=int(tl['dur']*30);a,z=(0,n//2) if h==0 else (n//2,n)
        f=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 18 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 {W}x{v}_{h}.mp4',shell=True,stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(get(i/30))
        f.stdin.close();sys.exit(f.wait())
def render(v):
    P=[subprocess.Popen([sys.executable,__file__,'_b',v,h]) for h in '01']
    assert all(p.wait()==0 for p in P),'render gagal'
    open(W+f'l{v}.txt','w').write(f"file x{v}_0.mp4\nfile x{v}_1.mp4\n");o=D+f'../video/{v}.mp4'
    subprocess.run(f'ffmpeg -v error -y -f concat -i {W}l{v}.txt -i {W}a{v}.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:a aac -b:a 160k -shortest -movflags +faststart {o}',shell=True,check=True)
    subprocess.run(f'ffprobe -v error -show_entries format=duration,size -of compact {o}',shell=True)
if __name__=='__main__':
    c,v=sys.argv[1:3]
    if c in('cek','render') and int(v)<=75:sys.exit('Video 01-75 memakai suara lama dan sudah di YouTube, jangan dibuat ulang.')
    if c=='cek':suara();audio(v);cek(v)
    elif c=='render':render(v)
    elif c=='_b':bagian(v,int(sys.argv[3]))
