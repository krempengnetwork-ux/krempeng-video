import numpy as np,wave,glob,sys
d=glob.glob('/home/claude/v/tts/vits-piper-id*/')[0];m=glob.glob(d+'*.onnx')[0]
from piper import PiperVoice,SynthesisConfig
V=PiperVoice.load(m,m+'.json');C=SynthesisConfig(length_scale=1.0,noise_scale=.6,noise_w_scale=.7)
import unicodedata
F=[('hˈɛrs','hˈɛrts'),('pˈɛnuh','pˈənuh'),('bˈɛlum','bəlˈum'),('tˈɛntu','təntˈu'),('kˈɛtik','kətˈik'),('dʒˈɛlək','dʒəlˈɛk'),('dˈɛŋan','dəŋˈan'),('lˈɛbih','ləbˈih'),('bənwˈit','bˈɛnwit'),('kˈomən prˈom','kəmˈɛn prˈom'),('bandˈiŋkan','bandˈiŋkan')]
def say(t):
    o=[]
    for p in V.phonemize(t):
        q=unicodedata.normalize('NFC',''.join(p))
        for a,b in F:q=q.replace(a,b)
        r=V.phoneme_ids_to_audio(V.phonemes_to_ids(list(q)),C)
        o+=[np.asarray(r[0] if isinstance(r,tuple) else r).ravel(),np.zeros(int(.16*V.config.sample_rate),'f4')]
    return np.concatenate(o[:-1])
L=[('1a','Sinyal waifai lo penuh, tapi internetnya lemot?'),('1b','Belum tentu salah provaider.'),
('2','Cari dulu, macetnya di mana.'),
('3a','Pertama, ping router lo. Buka komen prom, lalu ketik ping dan alamat router.'),('3b','Angkanya naik turun, atau putus? Kemungkinan masalahnya di waifai.'),
('4a','Kedua, ping internet. Ketik ping, delapan delapan delapan delapan.'),('4b','Kalau router stabil, tapi yang ini jelek, cek jalur internet, atau benwit yang penuh.'),
('5a','Ketiga, bandingkan kecepatan waifai dengan kabel.'),('5b','Kabel jauh lebih kencang? Coba pindah ke lima giga hers, atau ganti kanal waifai.'),
('6a','Ingat, sinyal penuh artinya sinyalnya kuat. Bukan internetnya yang kencang.'),('6b','Follow, buat kasus berikutnya.')]
for k,t in L:
    R=V.config.sample_rate;x=say(t);nz=np.where(abs(x)>.01)[0];x=x[max(0,nz[0]-400):nz[-1]+1500]
    np.save(f'/home/claude/v/n{k}.npy',x);print(k,R,round(len(x)/R,2),round(float(abs(x).max()),2))
