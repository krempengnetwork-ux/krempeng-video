const slot=(t,y,full)=>{for(let i=0;i<60;i++){const x=110+(i%12)*72,yy=y+Math.floor(i/12)*72;rr(x,yy,56,56,10,i<full?ORG:W,5)}};
const V=[[INK,(t,q)=>{tx('WiFi tamu kafe',80,300,92,W);phone(540,780,.7,t);if(t>1.5)pill(t,1.5,540,1110,'Obtaining IP address...',RED,W,640);if(t>3)tx('kok bisa?',540,1300,80,YEL,'center')}],
[CRM,(t,q)=>{tx('IP itu disewa',80,300,96);kotak(t,.5,540,560,920,200,W,()=>{tx('192.168.1.57',-410,-15,52,INK,'left',MONO);tx('sewa: 8 hari',-410,55,44,RED,'left','Poppins',500)});if(t>q[1])verdict(t,q[1],['HP pengunjung kemarin','masih megang jatah'],INK,800)}],
[YEL,(t,q)=>{tx('\u00b1 250 alamat',80,300,96);slot(t,480,Math.min(60,Math.floor(t*14)));if(t>3)big(t,3,1050,'habis',120,RED)}],
[TEAL,(t,q)=>{tx('Pendekin sewa',80,300,96,W);tabel(t,440,['Contoh Microsoft','sewa',''],[[.8,'HP keluar masuk','8 jam',''],[1.6,'Komputer kantor','8 hari','']],INK,INK,130);if(t>q[1])pill(t,q[1],540,920,'masih kurang? perbesar rentang',YEL,INK,780)}],
[ORG,(t,q)=>{head(t,.2,['Jaringan tamu =','parkiran kafe'],330,96);verdict(t,1.8,['Jangan biarkan mobil','kemarin masih nginep'],INK,700)}]];
