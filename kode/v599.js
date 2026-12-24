const AQ='#3EC1D3',LM='#B5E550';
const kab=(y,col,lab,p)=>{if(p<=0)return;rr(80,y-28,920*p,56,28,col,8);if(p>.9)tx(lab,110,y+14,36,INK)};
const inti=(x,y,r,col,lab)=>{disc(x,y,150,col,10);disc(x,y,r,W,8);tx(lab,x,y+230,42,INK,'center')};
const V=[[W,(t,q)=>{tx('Warna kabel fiber',80,300,84);kab(520,YEL,'kuning',eo(seg(t,.5,1.2)));kab(660,ORG,'oranye',eo(seg(t,.9,1.6)));kab(800,AQ,'biru muda (aqua)',eo(seg(t,1.3,2)));if(t>q[0]*.6)big(t,q[0]*.6,1050,'= jenis serat',90,RED)}],
[YEL,(t,q)=>{tx('Single mode',80,300,96);inti(540,720,14,W,'inti \u00b1 9 \u00b5m');pill(t,q[0]*.6,540,1150,'biasanya jarak jauh',INK,W,560)}],
[AQ,(t,q)=>{tx('Multimode',80,300,96);inti(300,720,62,W,'62,5 \u00b5m');inti(780,720,50,W,'50 \u00b5m');pill(t,.8,300,1100,'OM1/OM2 oranye',ORG,INK,420);pill(t,1.2,780,1100,'OM3/OM4 aqua',W,INK,400);if(t>q[1])pill(t,q[1],540,1260,'biasanya jarak pendek',INK,W,560)}],
[CRM,(t,q)=>{tx('Jangan dicampur',80,300,92);tabel(t,440,['','Single','Multi'],[[.5,'Jaket','kuning','oranye/aqua'],[1,'Inti','9 \u00b5m','50/62,5 \u00b5m']],INK,INK,120);if(t>q[1]){kotak(t,q[1],300,1050,380,200,'#2E6FD8',()=>tx('UPC',0,20,64,W,'center'));kotak(t,q[1]+.3,780,1050,380,200,GRN,()=>tx('APC',0,20,64,W,'center'));mark(540,1050,.9,'x')}}],
[TEAL,(t,q)=>{head(t,.2,['Samakan','warnanya'],330,108,W);kab(760,YEL,'jaket',eo(seg(t,.8,1.5)));kotak(t,1.4,540,960,500,150,'#2E6FD8',()=>tx('konektor',0,18,50,W,'center'));verdict(t,q[0]*.7,['Cocokkan dengan yang','sudah terpasang'],INK,1150)}]];
