const HDR=(t,a,y,s,col)=>pop(t,a,()=>{rr(-430,-60,860,120,26,INK,0);tx(s,0,18,44,col||YEL,'center',MONO)},540,y);
const LACI=(x,y,isi,col)=>{rr(x-140,y-100,280,200,20,W);rr(x-140,y-20,280,12,0,INK,0);if(isi)rr(x-80,y-80,160,50,10,col,0)};
const V=[[LIL,(t,q)=>{pill(t,.2,220,250,'MITOS',RED,W,240);head(t,.5,['no-cache =','nggak disimpan?'],400,104);HDR(t,1.2,760,'Cache-Control: no-cache');LACI(540,1050,false)}],
[CRM,(t,q)=>{tx('Fakta: MDN',80,300,100);HDR(t,.5,460,'no-cache');LACI(300,760,true,TEAL);tx('disimpan',300,920,40,INK,'center');if(t>q[1]){server(800,760,.7,t);arrow(450,760,650,760,INK,12,seg(t,q[1],q[1]+.6));balon(t,q[1]+.6,620,1080,560,['masih sama?'],YEL,INK,1,48)}}],
[ORG,(t,q)=>{tx('Dilarang simpan?',80,300,90,W);HDR(t,.5,500,'no-store',W);LACI(540,800,false);mark(540,800,1,'x')}],
[TEAL,(t,q)=>{tx('max-age',80,300,110,W);HDR(t,.5,480,'max-age=60');jam(540,800,.9,0,seg(t,1,4)*60);tx('60 detik: langsung pakai',540,1020,48,W,'center')}],
[SKY,(t,q)=>{tx('Pilih sesuai isi',80,300,96);rows(t,520,210,[[.6,'1','halaman saldo','no-store',RED],[2.2,'2','logo web','max-age panjang',TEAL],[3.6,'3','sering berubah','no-cache',ORG]])}],
[YEL,(t,q)=>{head(t,.2,['no-cache =','simpan, tanya dulu'],300,100);LACI(320,950,true,TEAL);server(780,950,.6,t)}]];
