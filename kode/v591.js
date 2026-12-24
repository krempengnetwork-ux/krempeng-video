const atom=(x,y,s,t)=>at(x,y,s,0,()=>{disc(0,0,22,RED,0);c.lineWidth=8;c.strokeStyle=INK;for(let k=0;k<3;k++){c.save();c.rotate(k*1.047+t*.6);c.beginPath();c.ellipse(0,0,90,32,0,0,7);c.stroke();c.restore()}});
function peta(t,L,hl){const on=i=>L>=i,a=i=>hl<0||hl==i?1:.35;
 c.save();c.globalAlpha=a(0);if(on(0)){rr(140,420,800,190,36,W,10);atom(270,515,.85,t);tx('Stratum 0',400,505,56);tx('jam atom, GPS',400,560,38,INK,'left','Poppins',500)}c.restore();
 c.save();c.globalAlpha=a(1);if(on(1)){arrow(540,615,540,680,INK,12,1);rr(140,690,800,170,36,TEAL,10);server(270,775,.32,t,3);tx('Stratum 1',400,770,56,W);tx('server di jam itu',400,825,38,W,'left','Poppins',500)}c.restore();
 c.save();c.globalAlpha=a(2);if(on(2)){[300,780].forEach(x=>arrow(540,865,x,935,INK,12,1));[300,780].forEach(x=>{rr(x-200,945,400,130,30,SKY,10);tx('Stratum 2',x,1028,46,INK,'center')});[[170,'laptop'],[420,'hp'],[660,'router'],[910,'pc']].forEach(([x,k],i)=>{arrow(x<540?300:780,1080,x,1140,INK,10,1);if(k=='laptop'||k=='pc')laptop(x,1220,.5,t);else if(k=='hp')phone(x,1230,.2,t);else router(x,1220,.32,'ok',t)});tx('... sampai 15',540,1340,44,INK,'center')}c.restore()}
const V=[[CRM,(t,q)=>{tx('Peta jam NTP',80,300,96);peta(t,seg(t,.8,2.2)*2,-1);if(t>q[0]*.3)jam(860,300,.45,10,10)}],
[CRM,(t,q)=>{tx('Paling atas',80,300,96);peta(t,t>q[1]?1:0,t>q[1]?1:0)}],
[CRM,(t,q)=>{tx('Turun ke bawah',80,300,96);peta(t,2,2);if(t>q[1])kotak(t,q[1],540,1435,860,110,RED,()=>tx('Stratum 16 = belum sinkron',0,16,48,W,'center'))}],
[INK,(t,q)=>{head(t,.2,['Jam ngaco?','cek NTP dulu'],330,104,W);jam(540,820,1.1,3,t*40%60);[['Log',250],['Jadwal',540],['Sertifikat',830]].forEach(([s,x],i)=>pill(t,1.6+i*.5,x,1130,s,YEL,INK,260));verdict(t,q[0]+1.5,['Semua butuh jam yang benar'],TEAL,1260)}]];
