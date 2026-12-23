const CL=['Foto stiker','Cek update','Masih didukung?','Matikan fitur','Ganti password'];
function papan(t,done,now,t0=.3){rr(140,440,800,920,40,W,12);rr(400,400,280,90,24,INK,0);CL.forEach((s,i)=>{const y=600+i*160,ok=i<done||(i<now&&t>t0+i*.2);rr(200,y-50,90,90,18,ok?GRN:W,10);if(ok){c.lineWidth=14;c.lineCap=c.lineJoin='round';c.strokeStyle=W;c.beginPath();c.moveTo(220,y-4);c.lineTo(240,y+18);c.lineTo(272,y-26);c.stroke()}tx(s,330,y+18,56,i==now-1||(now>done+1&&i>=done&&i<now)?RED:INK)})}
const V=[[TEAL,(t,q)=>{head(t,.2,['Main ke rumah','orang tua?'],330,100,W);house(540,820,1.6,'15m');if(t>q[1])card(t,q[1],1220,'\u00b1 50.000 router lama','dibajak barengan (2025)',RED)}],
[CRM,(t,q)=>{tx('Daftar cek',80,300,100);papan(t,0,1)}],
[CRM,(t,q)=>{tx('Daftar cek',80,300,100);papan(t,1,t<q[1]?2:3,0)}],
[CRM,(t,q)=>{tx('Daftar cek',80,300,100);papan(t,3,4,0)}],
[CRM,(t,q)=>{tx('Daftar cek',80,300,100);papan(t,4,5,0);if(t>q[0]*0+1.5)pill(t,1.5,540,1440,'WPA2 / WPA3 + jaringan tamu',INK,W,800)}],
[INK,(t,q)=>{head(t,.2,['Oleh-oleh','paling awet'],330,110,YEL);router(540,900,1.3,'ok',t);verdict(t,1.8,['Router yang nggak','gampang dibajak'],TEAL,1180)}]];
