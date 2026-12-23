const KT=['bit = 10 * 1000**4 * 8','detik = bit / (100 * 1000**2)','print(detik, round(detik/86400, 1))'];
const truk=(x,y,s)=>at(x,y,s,0,()=>{rr(-180,-90,240,150,16,ORG,10);rr(60,-40,120,100,16,YEL,10);disc(-110,70,34,INK,0);disc(110,70,34,INK,0);tx('10 TB',-60,10,44,INK,'center')});
const V=[[YEL,(t,q)=>{pill(t,.1,220,250,'KUIS',INK,YEL,220);tx('Pindahin 10 TB',80,400,84);if(t>q[1]){card(t,q[1],640,'A. Internet 100 Mbps','upload ke kota sebelah',TEAL);card(t,q[1]+.8,850,'B. Kurir','harddisk sampai besok',ORG);truk(540,1150,1)}}],
[INK,(t,q)=>{tx('Dihitung Python',80,300,88,W);panelKode(t,.3,400,'waktu.py',KT,[[.8,0],[q[0]*.7,1],[q[1],2]],40,72);if(t>q[1])hasil(t,q[1]+.3,720,[['800000.0 9.3',G,56]]);if(t>q[1]+1.5)big(t,q[1]+1.5,1080,'\u00b1 9,3 hari',110,YEL)}],
[CRM,(t,q)=>{pill(t,.1,540,260,'Jawaban: B',RED,W,460);truk(540,600,1.2);tabel(t,820,['','sampai','muatan'],[[.8,'Kurir','lambat','raksasa'],[1.6,'Internet','cepat','sempit']],TEAL,RED,130)}],
[SKY,(t,q)=>{tx('Cloud juga begitu',80,300,88);server(300,700,.8,t);truk(720,700,.8);card(t,1,980,'Kotak kirim fisik','pernah disewakan cloud besar',INK);card(t,2.6,1180,'Kini (AWS)','nggak dijual ke pelanggan baru',RED)}],
[TEAL,(t,q)=>{head(t,.2,['Hitung dulu','sebelum upload'],330,104,W);truk(540,880,1.2);verdict(t,1.8,['Kadang jalur tercepat','itu jalan raya'],INK,1120)}]];
