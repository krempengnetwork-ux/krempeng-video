import numpy as np,wave
R=44100;N=int(56.1*R);o=np.zeros(N);rng=np.random.default_rng(1)
def add(t,x,g):
    i=int(t*R);x=x[:max(0,N-i)];o[i:i+len(x)]+=g*x
def tone(f,d,dec,h=.25):
    t=np.arange(int(d*R))/R;return (np.sin(2*np.pi*f*t)+h*np.sin(4*np.pi*f*t))*np.exp(-t*dec)*np.minimum(1,t*300)
b=60/104;m=lambda n:440*2**((n-69)/12)
ch=[(48,[60,64,67,71]),(45,[57,60,64,67]),(41,[57,60,65,69]),(43,[59,62,67,69])]
k=0
while k*b<55:
    r,c=ch[(k//4)%4]
    if k%2==0:add(k*b,tone(m(r),.9,4),.16)
    for j in(0,1):add((k+j/2)*b,tone(m(c[(k*2+j)%4]+12),.5,8),.045)
    n=rng.standard_normal(2500)*np.exp(-np.arange(2500)/350);add((k+.5)*b,np.diff(n,prepend=0),.025)
    k+=1
for t in(6.5,10.5,23.1,36.7,47.6):
    n=int(.5*R);w=np.convolve(rng.standard_normal(n),np.ones(12)/12,'same')*np.sin(np.linspace(0,np.pi,n))**2;add(t,w,.22)
ok=[14.2,15,26.9];slow=[16.5,28.5,30.4];bad=[17.6,29.6]
for t in ok:add(t,tone(1175,.25,16),.2)
for t in slow:add(t,tone(523,.35,10),.2)
for t in bad:add(t,tone(196,.2,9,.8),.25);add(t+.14,tone(147,.35,8,.8),.25)
for t in(1,2.1,3.6,17.9,30.6,42.1,42.8,52.7):add(t,tone(784,.2,22),.16)
o*=np.minimum(1,(N-np.arange(N))/(1.5*R));o*=.5/abs(o).max()
v=np.zeros(N);E=0
for k,t in dict([('1a',.3),('1b',3.9),('2',7.1),('3a',10.9),('3b',17.9),('4a',23.5),('4b',30.6),('5a',37.1),('5b',41.1),('6a',48),('6b',52.8)]).items():
    x=np.load(f'n{k}.npy').astype(float);x=np.interp(np.arange(len(x)*2)/2,np.arange(len(x)),x);x*=.11/np.sqrt((x**2).mean());i=int(t*R)
    assert t>=E,(k,E);E=t+len(x)/R;print(k,t,round(E,2));v[i:i+len(x)]+=x
w=int(.25*R);env=np.convolve((abs(v)>.01).astype(float),np.ones(w)/w,'same');env=np.clip(env*2.5,0,1)
o=v+o*(1-.72*env)*.8;o=np.tanh(o*1.15);o*=.85/abs(o).max()
w=wave.open('a.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((o*32767).astype('<i2').tobytes())
