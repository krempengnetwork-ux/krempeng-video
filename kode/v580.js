const Z=[['. (akar)','kunci akar',INK],['.example','sidik jari kunci toko',TEAL],['toko.example','tanda tangan catatan',ORG]];
function rantai(t,on,putus){Z.forEach(([a,b,col],i)=>{const y=560+i*260,akt=on.includes(i);if(i){const br=putus&&i==2;line(540,y-170,540,y-90,br?RED:INK,14);if(br)tx('\u2716',600,y-110,60,RED)}rr(170,y-80,740,160,30,akt?col:W,10);tx(a,210,y-6,52,akt?W:INK,'left',MONO);tx(b,210,y+50,36,akt?W:GRY,'left','Poppins',500)})}
const V=[[INK,(t,q)=>{tx('Jawaban DNS palsu?',80,300,84,W);kotak(t,.5,540,620,920,160,W,()=>{tx('toko.example \u2192 203.0.113.66',-410,18,44,RED,'left',MONO)});pop(t,q[0]*.6,()=>{rr(-280,-90,560,180,30,YEL,10);tx('DNSSEC',0,30,90,INK,'center')},540,950);if(t>q[0]*.8)tx('= tanda tangan',540,1150,64,W,'center')}],
[CRM,(t,q)=>{tx('Rantai tanda tangan',80,300,84);rantai(t,[2],0)}],
[CRM,(t,q)=>{tx('Rantai tanda tangan',80,300,84);rantai(t,[1,2],0)}],
[CRM,(t,q)=>{tx('Rantai tanda tangan',80,300,84);rantai(t,[0,1,2],0);pill(t,1.5,540,1370,'kunci akar tertanam di resolver',INK,W,820)}],
[YEL,(t,q)=>{tx('Satu putus?',80,300,100);rantai(t,[0,1],1);hasil(t,1.4,1240,[['status: SERVFAIL','#FF7F6B',48]],'resolver')}],
[TEAL,(t,q)=>{head(t,.2,['Tanda tangan,','bukan enkripsi'],330,104,W);kunci(540,880,1.2,true,W);verdict(t,q[0]*.55,['Isi pertanyaan','tetap kelihatan'],INK,1150)}]];
