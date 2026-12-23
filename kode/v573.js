const ST3=[['DNS','IP sama'],['SNI','pilih sertifikat'],['Host','pilih isi web']];
function rute(t,on){ST3.forEach(([a,b],i)=>{const x=200+i*340,akt=i==on,y=640;if(i)arrow(x-230,y,x-110,y,akt?RED:GRY,12,1);disc(x,y,100,akt?ORG:W,12);tx(a,x,y+16,44,INK,'center');c.save();c.globalAlpha=akt?1:.4;tx(b,x,y+170,36,INK,'center','Poppins',500);c.restore()})}
const gedung=(x,y,s)=>at(x,y,s,0,()=>{rr(-220,-300,440,600,20,W);for(let r=0;r<4;r++)for(let k=0;k<3;k++)rr(-170+k*120,-250+r*130,90,90,10,[SKY,ORG,YEL,LIL][(r+k)%4],8);rr(-50,200,100,100,8,INK,0)});
const V=[[INK,(t,q)=>{gedung(540,800,.8);pill(t,.6,540,380,'203.0.113.10',YEL,INK,460);['toko','blog','kursus','berita'].forEach((s,i)=>pill(t,1+i*.3,i%2?870:210,600+i*150,s,TEAL,W,240));if(t>q[0]*.75)tx('yang mana?',540,1300,80,YEL,'center')}],
[CRM,(t,q)=>{tx('Tiga papan nama',80,300,88);rute(t,0);card(t,.8,1000,'toko \u2192 203.0.113.10','blog \u2192 203.0.113.10',INK)}],
[CRM,(t,q)=>{tx('Tiga papan nama',80,300,88);rute(t,1);balon(t,.6,540,1020,800,['Halo, gw mau ke "toko"'],W,INK,-1,44);if(t>q[1])pill(t,q[1],540,1250,'sertifikat toko dikirim',GRN,W,620)}],
[CRM,(t,q)=>{tx('Tiga papan nama',80,300,88);rute(t,2);hasil(t,.6,900,[['GET / HTTP/1.1',W,44],['Host: toko',YEL,44]],'permintaan');if(t>q[0]*.6)pill(t,q[0]*.6,540,1250,'isi web toko dikirim',GRN,W,600)}],
[YEL,(t,q)=>{tx('Nama nggak dikenal?',80,300,84);kotak(t,.5,540,560,920,150,W,()=>{tx('https://203.0.113.10',-410,18,50,INK,'left',MONO)});arrow(540,660,540,780,INK,14,seg(t,1,1.5));card(t,1.6,900,'Web bawaan','bisa nyasar',RED)}],
[TEAL,(t,q)=>{head(t,.2,['Satu gedung,','banyak toko'],330,104,W);gedung(540,920,.75);verdict(t,1.8,['Pintunya: nama','yang lo sebut'],INK,1220)}]];
