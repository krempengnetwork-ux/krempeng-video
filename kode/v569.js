const AD=[['fe80::1c2a','lokal saja',SKY],['2001:db8::10','alamat tetap',ORG],['2001:db8::9f3e','sementara, acak',GRN]];
function peta6(t,on,y0=560){laptop(540,y0,1,t,1);line(540,y0+110,540,y0+260+380,INK,8);AD.forEach(([a,b,col],i)=>{const y=y0+260+i*190,akt=on.includes(i);rr(110,y-70,860,150,30,akt?col:'#EFE3CA',10,akt?INK:GRY);c.save();c.globalAlpha=akt?1:.45;tx(a,150,y,48,INK,'left',MONO);tx(b,150,y+52,38,INK,'left','Poppins',500);c.restore()})}
const V=[[INK,(t,q)=>{tx('IPv6 lebih dari satu?',80,300,80,W);kotak(t,.5,540,700,920,420,'#0E1628',()=>{AD.forEach(([a],i)=>{if(t>.9+i*.4)tx('IPv6: '+a,-410,-90+i*90,44,G,'left',MONO)})});if(t>q[0]*.6)verdict(t,q[0]*.6,['Bukan error,','tiap alamat punya tugas'],TEAL,1080)}],
[CRM,(t,q)=>{tx('Peta alamat',80,300,96);peta6(t,[0])}],
[CRM,(t,q)=>{tx('Peta alamat',80,300,96);peta6(t,[1])}],
[CRM,(t,q)=>{tx('Peta alamat',80,300,96);peta6(t,[2]);if(t>q[1])pill(t,q[1],540,1460,'privasi: susah diikutin',INK,W,640)}],
[YEL,(t,q)=>{tx('Ganti rutin',80,300,100);jam(540,1120,.9,2,0);card(t,.8,560,'\u00b1 1 hari','buat koneksi baru',INK);card(t,1.6,760,'\u00b1 2 hari','masih berlaku',TEAL)}],
[TEAL,(t,q)=>{head(t,.2,['Router tetap','kenal semuanya'],330,104,W);router(540,860,1.1,'ok',t);verdict(t,q[0]*.55,['Yang disamarkan:','jejak di luar rumah'],INK,1130)}]];
