const kotakMasuk=(x,y,s,baca)=>at(x,y,s,0,()=>{rr(-170,-150,340,300,26,W);for(let i=0;i<3;i++){rr(-140,-110+i*85,280,64,12,i<baca?'#E3E7ED':YEL,0);tx(i<baca?'dibaca':'baru',-120,-68+i*85,32,INK)}});
const V=[[LIL,(t,q)=>{phone(280,760,.55,t);laptop(780,760,1.1,t,1);pill(t,.8,280,1020,'sudah dibaca',GRN,W,340);pill(t,1.4,780,1020,'masih belum',RED,W,340);if(t>q[0]*.65)verdict(t,q[0]*.65,['POP atau IMAP?'],INK,1200)}],
[CRM,(t,q)=>{tx('POP',80,300,110);tx('dirancang buat 1 komputer',80,400,52,TEAL);server(220,780,.7,t);arrow(360,780,640,780,INK,14,seg(t,.8,1.5));laptop(800,780,1,t,1);if(t>q[1])rows(t,1040,200,[[q[1],'x','Status baca','nggak ikut',RED],[q[1]+.6,'x','Folder & terkirim','cuma di satu alat',RED]])}],
[SKY,(t,q)=>{tx('IMAP',80,300,110);server(540,700,.7,t);[[220,'HP'],[540,'laptop'],[860,'tablet']].forEach(([x,s],i)=>{line(540,800,x,960,INK,8);pill(t,.6+i*.3,x,1000,s,W,INK,240)});if(t>q[1])kotakMasuk(540,1270,.9,2)}],
[CRM,(t,q)=>{tx('IMAP + hapus',80,300,100);server(540,720,.8,t);card(t,.6,1020,'Hilang dari server','cuma kalau lo hapus sendiri',INK)}],
[TEAL,(t,q)=>{head(t,.2,['Lebih dari','satu perangkat?'],330,100,W);big(t,1.4,900,'pilih IMAP',120,YEL)}]];
