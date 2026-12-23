const stb=(x,y,s)=>at(x,y,s,0,()=>{rr(-110,-35,220,70,16,INK,0);disc(70,0,8,GRN,0);tx('STB',-40,12,32,W,'center')});
const P=[[180,'TV',ORG],[400,'laptop',SKY],[620,'AP',YEL],[840,'printer',PNK]];
const ports=(t,only,lc=INK)=>{swbox(540,620,1,t);P.forEach(([x,n,k],i)=>{line(330+i*70,660,x,940,lc,8);rr(x-90,940,180,100,20,k,8);tx(n,x,1005,36,INK,'center');const on=!only||i==0;if(on){const p=(t*.8+i*.1)%1;pkt(lerp(330+i*70,x,p),lerp(660,940,p),RED)}})};
const V=[[PNK,(t,q)=>{tv(540,560,.9,()=>{tx('LIVE',0,20,70,RED,'center')});stb(540,820,1.2);laptop(540,1150,1,t);if(t>1.8)tx('lemot...',800,1160,60,RED,'center')}],
[INK,(t,q)=>{tx('Multicast',80,300,104,W);if(t<q[0]+3)tx('1 kiriman, banyak penonton',80,400,46,GRY);ports(t,false,GRY);if(t>q[1])pill(t,q[1],540,1240,'switch polos: ke semua port',RED,W,700)}],
[CRM,(t,q)=>{tx('Kebagian semua',80,300,96);ports(t,false);[1,2,3].forEach((i,j)=>{if(t>1+j*.5)mark(P[i][0],1100,.55,'x')});if(t>2.8)tx('dibuang, tapi jalur kepakai',540,1280,50,INK,'center')}],
[TEAL,(t,q)=>{tx('IGMP snooping',80,300,100,W);ports(t,t>q[1]);balon(t,.8,300,440,420,['mau channel ini'],W,INK,-1,38)}],
[GRN,(t,q)=>{tx('Cek di switch',80,300,100,W);pop(t,.4,()=>{rr(-420,-110,840,220,30,W);tx('Menu: IGMP Snooping',0,-10,48,INK,'center');tx('biasanya sudah Enable',0,55,40,TEAL,'center','Poppins',500)},540,600);if(t>q[1])verdict(t,q[1],['Switch polos? Colok STB','langsung ke router, bandingkan'],INK,920)}]];
