import sys,json,base64,subprocess,warnings;warnings.filterwarnings('ignore')
exec(open('n.py').read().split("\nfor k,t in L:")[0]);exec(open('naskah.py').read())
F[:0]=[('lˈɛmah','ləmˈah'),('rˌoutˈɛrɲa','roˈutərɲa'),('tˈɛŋah','təŋˈah'),('tˈɛbal','təbˈal'),('pˈɛrlu','pərlˈu'),('bˈɛli ','bəlˈi '),('disˈɛbar','disˈəbar'),('mənˌɛrdʒ','mənərdʒ'),('bˈɛsar','bəsˈar'),('kˈɛtʃil','kətʃˈil'),('bˈɛlas','bəlˈas'),('tˈɛnaŋ','tənˈaŋ'),('sərvˈɛrɲa','sˈərvərɲa'),('kətˈɛmu','kətˈəmu'),('ˈadrəs','ˈadrɛs'),('dˈɛtik','dətˈik'),('ˈɛmpat','əmpˈat'),('mənˈɛmbus','mənˈəmbus'),('pˈɛndək','pˈɛndɛk'),('dˈɛkat','dəkˈat'),('sˈɛriŋ','sˈəriŋ'),('disˈɛbut','disˈəbut'),('ˈaksəs','ˈaksɛs'),('intˈɛrnət','intˈɛrnɛt')]
v=sys.argv[1];R=44100
if sys.argv[2]=='audio':
    T=0;tl=[];clips=[]
    for s in N[v]:
        q=.4;cs=[]
        for t in s:
            x=say(t);nz=np.where(abs(x)>.01)[0];x=x[max(0,nz[0]-400):nz[-1]+1500];x=np.interp(np.arange(len(x)*2)/2,np.arange(len(x)),x)
            cs.append(round(q,2));clips.append((T+q,x*.11/np.sqrt((x**2).mean())));q+=len(x)/R+.45
        tl.append(dict(t0=round(T,3),cues=cs));T+=q+.35
    T+=.9;json.dump(dict(scenes=tl,dur=T),open(f'tl{v}.json','w'))
    M=int(T*R);o=np.zeros(M);vo=np.zeros(M);rng=np.random.default_rng(1)
    src=open('a.py').read();g={'np':np,'R':R,'N':M,'o':o,'rng':rng}
    exec(src[src.index("def add"):src.index("k=0\n")],g);add,tone,ch,m,b=[g[k] for k in('add','tone','ch','m','b')]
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
    o=np.tanh((vo+o*(1-.72*e)*.8)*1.15);o*=.85/abs(o).max()
    f=wave.open(f'a{v}.wav','wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(R);f.writeframes((o*32767).astype('<i2').tobytes());print(v,round(T,1),tl);sys.exit()
