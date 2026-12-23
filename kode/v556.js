const TH=[['1','Nama muncul','beacon & probe',SKY],['2','Izin & daftar','auth & association',YEL],['3','Salaman 4 langkah','bikin kunci',PNK],['4','Minta IP','DHCP',GRN]];
const tangga=(t,act,a0)=>TH.forEach(([n,s,d,k],i)=>{const y=560+i*200,cur=i==act,done=i<act;pop(t,a0+i*.3,()=>{rr(-460,-80,920,160,32,cur?INK:(done?'#E3E7ED':W),10);disc(-370,0,46,cur?YEL:INK,0);tx(n,-370,18,52,cur?INK:W,'center');tx(s,-290,-6,48,cur?YEL:INK);tx(d,-290,44,36,cur?W:INK,'left','Poppins',500)},540,y)});
const V=[[INK,(t,q)=>{tx('Ketuk nama WiFi',80,300,92,W);tx('\u2192 tersambung',80,410,92,YEL);tangga(t,-1,1.2);if(t>3.4)pill(t,3.4,540,1360,'tiap tahap punya gejala gagal',RED,W,760)}],
[SKY,(t,q)=>{tx('Tahap 1',80,300,100);tangga(t,0,-5);if(t>q[0]+1.8)verdict(t,q[0]+1.8,['Nama nggak muncul?','Jarak atau pita frekuensi'],INK,1290)}],
[PNK,(t,q)=>{tx('Tahap 2 & 3',80,300,100);tangga(t,t>q[1]?2:1,-5);if(t>q[1]+2.5)verdict(t,q[1]+2.5,['Password salah?','Gagalnya di tahap 3'],RED,1290)}],
[GRN,(t,q)=>{tx('Tahap 4',80,300,100,W);tangga(t,3,-5);if(t>q[0]+2.2)verdict(t,q[0]+2.2,['Nyangkut "mendapatkan IP"?','Cek DHCP router'],INK,1290)}],
[TEAL,(t,q)=>{head(t,.2,['Gagalnya di','tahap berapa?'],330,104,W);[1,2,3,4].forEach(i=>pop(t,1+i*.25,()=>{disc(0,0,70,W,10);tx(''+i,0,28,80,INK,'center')},150+i*195,800));verdict(t,2.8,['Setengah masalah','langsung kebuka'],INK,1000,YEL)}]];
