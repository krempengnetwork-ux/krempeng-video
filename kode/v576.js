const nas=(x,y,s)=>at(x,y,s,0,()=>{rr(-110,-150,220,300,24,W);for(let i=0;i<3;i++){rr(-80,-110+i*80,160,56,10,GRY,0);disc(55,-82+i*80,10,GRN,0)}});
const jalur=(t,a,b,multi,putus)=>{laptop(200,a,1,t,1);nas(880,a,.9);const ys=[a-40,a+40];ys.forEach((y,i)=>{const mati=putus&&i==1;line(330,y,770,y,mati?GRY:INK,12);if(!mati&&(multi||i==0)){for(let k=0;k<3;k++)pkt(lerp(340,760,((t*.5+k/3)%1)),y,i?ORG:YEL)}});if(putus)tx('\u2702',550,a+60,60,RED,'center')};
const V=[[LIL,(t,q)=>{tx('2 kabel ke NAS,',80,300,84);tx('kok mentok?',80,400,84,RED);jalur(t,780,0,0,0);pill(t,q[0]*.7,540,1100,'ada 2 cara gabung jalur',INK,W,640)}],
[CRM,(t,q)=>{tx('1. Gabung kabel',80,300,88);tx('(teaming / LACP)',80,390,56,TEAL);jalur(t,720,0,0,0);if(t>q[1])verdict(t,q[1],['Satu koneksi =','satu kabel'],RED,1000)}],
[SKY,(t,q)=>{tx('2. SMB Multichannel',80,300,80);jalur(t,720,0,1,0);if(t>q[1])verdict(t,q[1],['Satu file,','dua jalur barengan'],GRN,1000)}],
[YEL,(t,q)=>{tx('Syaratnya',80,300,100);rows(t,480,200,[[.6,'v','SMB 3 dua pihak','Windows: nyala bawaan',GRN],[1.6,'v','Kartu jaringan sama','jenis dan kecepatan',GRN]]);if(t>q[1])card(t,q[1],1000,'NAS harus dukung','cek setelan SMB di NAS',INK)}],
[CRM,(t,q)=>{tx('Bonus',80,300,100);jalur(t,720,0,1,t>1.2);if(t>2)verdict(t,2,['Copy jalan terus'],TEAL,1000)}],
[TEAL,(t,q)=>{head(t,.2,['Cek multichannel','dulu'],330,96,W);nas(540,860,1);verdict(t,1.6,['Sebelum ngoprek switch'],INK,1120)}]];
