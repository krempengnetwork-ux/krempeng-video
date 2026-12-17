const W8=[['Putih oranye','#E88A2E',1],['Oranye','#E88A2E',0],['Putih hijau','#1FA85B',1],['Biru','#2F6FD6',0],['Putih biru','#2F6FD6',1],['Hijau','#1FA85B',0],['Putih coklat','#8A5A3B',1],['Coklat','#8A5A3B',0]];
function kw(x,y,w,h,i,hl){const [,k,p]=W8[i];rr(x-w/2,y,w,h,8,p?W:k,0);if(p){c.save();c.beginPath();c.roundRect(x-w/2,y,w,h,8);c.clip();c.fillStyle=k;for(let j=-1;j<h/46+1;j++){c.beginPath();c.moveTo(x-w/2,y+j*46);c.lineTo(x+w/2,y+j*46-22);c.lineTo(x+w/2,y+j*46);c.lineTo(x-w/2,y+j*46+22);c.closePath();c.fill()}c.restore()}rr(x-w/2,y,w,h,8,null,hl?14:8,hl?RED:INK)}
function plug(x,y,s,n,hl){at(x,y,s,0,()=>{rr(-330,-180,660,300,30,'rgba(255,255,255,.75)',12);for(let i=0;i<8;i++){const X=-273+i*78;if(i<n)kw(X,-120,50,470,i,hl&&hl.includes(i));rr(X-19,-165,38,80,6,YEL,6);tx(i+1+'',X,-205,42,INK,'center')}})}
const BG=SKY;
function babak(t,a,b,q,bg){head(t,.2,[a,b],300,104);const n=t<q[0]+1?bg[0]:t<q[0]+2.2?bg[1]:t<q[1]+.6?bg[2]:bg[3];}
function nomor(t,q,o){[0,1,2,3].forEach(i=>{const z=i<2?q[0]+(o?.5:1.3)+i*1.2:q[1]+.3+(i-2)*1.2,j=i+o;kotak(t,z,310+(i%2)*460,1110+Math.floor(i/2)*150,430,125,W,()=>{kw(-165,-42,44,84,j);tx(j+1+'. '+W8[j][0],-125,14,37)},24)});let n=o;[0,1,2,3].forEach(i=>{const z=i<2?q[0]+(o?.5:1.3)+i*1.2:q[1]+.3+(i-2)*1.2;if(t>z)n=o+i+1});return n}
const V=[[CRM,(t,q)=>{head(t,-.5,['8 warna kabel,','jangan ketukar'],330,112);plug(540,790,1.2,8);verdict(t,q[1],['Ini urutan T568B.'],INK,1290)}],
[SKY,(t,q)=>{head(t,.2,['Nomor 1 sampai 4'],310,98);const n=nomor(t,q,0);plug(540,640,.95,n)}],
[SKY,(t,q)=>{head(t,.2,['Nomor 5 sampai 8'],310,98);const n=nomor(t,q,4);plug(540,640,.95,n)}],
[ORG,(t,q)=>{head(t,.2,['Paling sering','salah di sini'],300,110);plug(540,790,1.15,8,t>q[0]+1.4?[2,5]:[]);verdict(t,q[0]+2.2,['Hijau diapit: nomor 3 dan 6.','Biru di tengah: 4 dan 5.'],INK,1250)}],
[YEL,(t,q)=>{head(t,.2,['Dua ujung sama,','lalu dites'],330,106);plug(290,740,.6,8);plug(790,740,.6,8);kotak(t,q[0]+2,330,1110,420,260,INK,()=>{tx('Penguji kabel',0,-70,44,W,'center');for(let i=0;i<8;i++){disc(-157+i*45,5,15,Math.floor(t*6)%8>=i?G:'#2A3856',0);tx(i+1+'',-157+i*45,70,34,GRY,'center')}});pop(t,.7,()=>logo(0,0,210),780,1110);tutup(t,q)}]];
