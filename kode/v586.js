const P3=[['Aplikasi baru','ngoper ke login',ORG],['Penyedia akun','login + izin',TEAL],['Token akses','izin terbatas',GRN]];
function peta3(t,on){P3.forEach(([a,b,col],i)=>{const y=560+i*280,akt=on.includes(i);if(i)arrow(540,y-190,540,y-110,akt?INK:GRY,14,1);rr(140,y-90,800,180,36,akt?col:W,10,akt?INK:GRY);tx(a,190,y-8,58,akt?W:INK);tx(b,190,y+52,40,akt?W:GRY,'left','Poppins',500)})}
const V=[[LIL,(t,q)=>{tx('Masuk pakai akun',80,300,88);pop(t,.6,()=>{rr(-330,-70,660,140,70,W,10);disc(-250,0,34,RED,0);tx('Masuk dengan akun',-190,16,46,INK)},540,640);if(t>q[0]*.45){kunci(540,960,1,false,YEL);tx('password lo?',540,1200,72,RED,'center')}}],
[CRM,(t,q)=>{tx('Peta login',80,300,96);peta3(t,[0])}],
[CRM,(t,q)=>{tx('Peta login',80,300,96);peta3(t,[1]);if(t>q[0]*.55)pill(t,q[0]*.55,540,1430,'izin: baca kalender',INK,W,560)}],
[CRM,(t,q)=>{tx('Peta login',80,300,96);peta3(t,[2]);if(t>q[1])pill(t,q[1],540,1430,'terbatas + ada kedaluwarsa',INK,W,700)}],
[SKY,(t,q)=>{tx('Hasilnya',80,300,100);rows(t,480,210,[[.5,'v','Password aman','nggak sampai ke aplikasi',GRN],[q[0]*.55,'v','Token bisa dicabut','dari setelan akun',GRN]])}],
[TEAL,(t,q)=>{head(t,.2,['Baca izinnya','sebelum setuju'],330,104,W);kunci(540,880,1.2,false,W);verdict(t,1.8,['Itu kunci yang','lo titipkan'],INK,1130)}]];
