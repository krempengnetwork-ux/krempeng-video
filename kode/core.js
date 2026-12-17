const c=document.getElementById('c').getContext('2d',{alpha:false}),INK='#16213A',W='#fff',RED='#E5432D',TEAL='#0B7A75',YEL='#FFC93C',GRN='#1FA85B';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-(1-x)**3,io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,
back=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2,lerp=(a,b,p)=>a+(b-a)*p;
function at(x,y,s,r,f){c.save();c.translate(x,y);c.rotate(r||0);c.scale(s,s);f();c.restore()}
function rr(x,y,w,h,r,fill,lw=12,st=INK){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke()}}
function tx(s,x,y,sz,col=INK,al='left',f='Poppins',w=700){c.font=`${w} ${sz}px "${f}"`;c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(s,x,y)}
function head(t,t0,lines,y=330,sz=104,col=INK,x0=80){lines.forEach((l,i)=>{const p=seg(t,t0+i*.16,t0+i*.16+.4);if(p<=0)return;c.save();c.globalAlpha=cl(p*3);tx(l,x0,y+i*sz*1.13+(1-eo(p))*70,sz,col);c.restore()})}
function wifi(x,y,s,col,n=3){at(x,y,s,0,()=>{c.strokeStyle=c.fillStyle=col;c.lineWidth=15;c.lineCap='round';c.beginPath();c.arc(0,0,11,0,7);c.fill();for(let i=1;i<=3;i++){c.globalAlpha=i<=n?1:.2;c.beginPath();c.arc(0,0,i*32,-Math.PI*.75,-Math.PI*.25);c.stroke()}})}
function router(x,y,s,m,t){at(x,y,s,m=='bad'?Math.sin(t*38)*.025:0,()=>{
 for(const d of[-1,1])at(d*105,-70,1,d*(.16+.05*Math.sin(t*4+d)),()=>{rr(-13,-135,26,140,13,INK,0);c.beginPath();c.arc(0,-135,20,0,7);c.fillStyle=m=='bad'?RED:YEL;c.fill();c.lineWidth=9;c.strokeStyle=INK;c.stroke()});
 rr(-165,-85,330,175,44,W);const bl=t%2.7<.12?.12:1;
 for(const d of[-1,1]){at(d*58,-18,1,0,()=>{c.scale(1,bl);c.beginPath();c.arc(0,0,17,0,7);c.fillStyle=INK;c.fill()});
  if(m=='bad'){c.beginPath();c.moveTo(d*82,-58);c.lineTo(d*38,-46);c.lineWidth=10;c.lineCap='round';c.strokeStyle=INK;c.stroke()}}
 c.lineWidth=10;c.lineCap='round';c.strokeStyle=INK;c.beginPath();m=='bad'?c.arc(0,40,22,Math.PI*1.15,Math.PI*1.85):c.arc(0,4,26,.4,Math.PI-.4);c.stroke();
 for(let i=0;i<3;i++){c.beginPath();c.arc(-30+i*30,64,8,0,7);c.fillStyle=(t*3+i)%3<1.5?(m=='bad'?RED:GRN):'#C9D0DA';c.fill()}})}
function phone(x,y,s,t,full){at(x,y,s,0,()=>{rr(-190,-340,380,680,54,INK,0);rr(-164,-312,328,624,34,W,0);
 wifi(118,-258,.42,INK);tx('18:15',-138,-256,32);
 rr(-140,-215,280,200,20,INK,0);at(0,-115,1,t*5,()=>{c.lineWidth=16;c.lineCap='round';c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(0,0,46,0,7);c.stroke();c.strokeStyle=YEL;c.beginPath();c.arc(0,0,46,0,1.7);c.stroke()});
 rr(-140,8,280,14,7,'#D5DAE2',0);rr(-140,8,62,14,7,RED,0);
 for(let i=0;i<3;i++){rr(-140,60+i*78,92,58,12,'#D5DAE2',0);rr(-32,66+i*78,172,16,8,'#D5DAE2',0);rr(-32,94+i*78,110,16,8,'#E7EAEF',0)}})}
function laptop(x,y,s,t,nw){at(x,y,s,0,()=>{rr(-130,-95,260,170,20,INK,0);rr(-112,-77,224,134,8,W,0);tx('>_',-92,-20,54,TEAL,'left','DejaVu Sans Mono');if(!nw)wifi(78,-38,.36,INK);rr(-165,75,330,30,15,INK,0)})}
function cloud(x,y,s,t){at(x,y+Math.sin(t*2)*6,s,0,()=>{const b=[[-95,20,62],[-30,-35,82],[62,-12,70],[108,32,50]];c.beginPath();b.forEach(([a,d,r])=>{c.moveTo(a+r,d);c.arc(a,d,r,0,7)});c.roundRect(-150,20,305,62,31);c.lineWidth=24;c.strokeStyle=INK;c.stroke();c.fillStyle=W;c.fill();tx('INTERNET',3,36,44,INK,'center')})}
function dash(x1,x2,y,col=INK){c.save();c.setLineDash([4,26]);c.lineCap='round';c.lineWidth=10;c.strokeStyle=col;c.beginPath();c.moveTo(x1,y);c.lineTo(x2,y);c.stroke();c.restore()}
function pkt(x,y,col,r=0,a=1){c.save();c.globalAlpha=a;at(x,y,1,r,()=>{rr(-30,-21,60,42,9,col,8);c.beginPath();c.moveTo(-26,-16);c.lineTo(0,5);c.lineTo(26,-16);c.lineWidth=7;c.stroke()});c.restore()}
function pings(t,P,x1,x2,y){for(const q of P){const p=(t-q.t)/q.d;if(p<0||p>1)continue;if(q.c==RED){const g=cl(p/.45),f=seg(p,.45,1);pkt(lerp(x1,lerp(x1,x2,.55),eo(g)),y+f*f*130,RED,f*2.4,1-seg(p,.8,1))}else pkt(p<.5?lerp(x1,x2,io(p*2)):lerp(x2,x1,io(p*2-1)),y,q.c)}}
function term(t,t0,cmd,P,y){const p=back(seg(t,t0,t0+.45));if(p<=0)return;at(540,y+235,p,0,()=>{c.translate(-540,-235);rr(80,0,920,470,30,INK,0);rr(80,0,920,62,[30,30,0,0],'#2A3856',0);tx('Command Prompt',112,43,30,'#C9D0DA','left','Poppins',500);
 const n=Math.floor(cl((t-t0-.5)/.9)*cmd.length),done=n>=cmd.length;tx('> '+cmd.slice(0,n)+(t%.8<.4&&!P.some(q=>t>q.t+q.d)?'_':''),112,136,46,YEL,'left','DejaVu Sans Mono');
 P.forEach((q,i)=>{if(t>=q.t+q.d){const yy=216+i*66,k=seg(t,q.t+q.d,q.t+q.d+.2);c.save();c.globalAlpha=k;if(q.c==RED)tx('Request timed out.',112,yy,40,'#FF7F6B','left','DejaVu Sans Mono');else{tx('Reply',112,yy,40,'#C9D0DA','left','DejaVu Sans Mono');rr(290,yy-29,q.w,34,8,q.c,0);tx('time='+q.ms+'ms',Math.max(290+q.w+24,0),yy,40,q.c==YEL?YEL:W,'left','DejaVu Sans Mono')}c.restore()}})})}
function verdict(t,t0,lines,bg,y=1345,col=W){const p=back(seg(t,t0,t0+.45));if(p<=0)return;const h=44+lines.length*66;at(540,y+h/2,p,0,()=>{rr(-460,-h/2,920,h,32,bg,10);c.font='700 48px "Poppins"';const z=Math.min(48,Math.floor(48*840/Math.max(...lines.map(l=>c.measureText(l).width))));lines.forEach((l,i)=>tx(l,-420,-h/2+70+i*66,z,col))})}
function badge(t,n){const p=back(seg(t,.15,.6));at(142,250,p,(1-p)*-1.5,()=>{c.beginPath();c.arc(0,0,64,0,7);c.fillStyle=INK;c.fill();tx(n,0,27,78,YEL,'center')})}
const G='#4FD08A';
const LG=new Image();LG.src='logo.jpg';function logo(x,y,z){c.save();c.beginPath();c.roundRect(x-z/2,y-z/2,z,z,z*.22);c.clip();c.imageSmoothingQuality='high';c.drawImage(LG,110,95,430,430,x-z/2,y-z/2,z,z);c.restore()}

let S=[],TL=null;
function start(scenes,tl){TL=tl;S=scenes.map((x,i)=>[tl.scenes[i].t0,x[0],x[1],tl.scenes[i].cues])}
function scene(i,T){c.fillStyle=S[i][1];c.fillRect(0,0,1080,1920);S[i][2](T-S[i][0],S[i][3])}
function frame(T){let i=S.length-1;while(S[i][0]>T)i--;const k=(T-S[i][0])/.5;if(i&&k<1){scene(i-1,T);c.save();c.beginPath();c.arc(540,1920,io(k)*2050,0,7);c.clip();scene(i,T);c.restore()}else scene(i,T);if(i<S.length-1)logo(945,130,100)}
function grab(T){frame(T);return document.getElementById('c').toDataURL('image/jpeg',.92).slice(23)}
function pop(t,a,f,x,y,r=0){const p=back(seg(t,a,a+.45));if(p>0)at(x,y,p,r,f)}
function card(t,a,y,top,sub,col){pop(t,a,()=>{rr(-460,-82,920,164,34,col,10);tx(top,-415,-8,54,W);tx(sub,-415,50,38,W,'left','Poppins',500)},540,y)}
function cable(pts,col=INK){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineWidth=12;c.lineJoin='round';c.strokeStyle=col;c.stroke()}
function path(pts,p){let L=0,d=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);d.push(l);L+=l}let q=p*L;for(let i=0;i<d.length;i++){if(q<=d[i])return[lerp(pts[i][0],pts[i+1][0],q/d[i]),lerp(pts[i][1],pts[i+1][1],q/d[i])];q-=d[i]}return pts[pts.length-1]}
function swbox(x,y,s,t){at(x,y,s,0,()=>{rr(-260,-62,520,124,26,W);for(let i=0;i<6;i++){rr(-228+i*62,-18,46,44,8,INK,0);c.beginPath();c.arc(-205+i*62,-36,7,0,7);c.fillStyle=(t*4+i*1.7)%3<1.6?GRN:'#C9D0DA';c.fill()}tx('SWITCH',194,12,22,INK,'center')})}
function ap(x,y,s,t){at(x,y,s,0,()=>{c.beginPath();c.ellipse(0,0,150,62,0,0,7);c.fillStyle=W;c.fill();c.lineWidth=12;c.strokeStyle=INK;c.stroke();c.beginPath();c.ellipse(0,-6,60,20,0,0,7);c.lineWidth=8;c.strokeStyle=t%1<.6?GRN:'#C9D0DA';c.stroke()})}
function waves(x,y,t,R,n,col,a0,a1){for(let i=0;i<n;i++){const k=((t*.45+i/n)%1);c.save();c.globalAlpha=Math.sin(k*Math.PI)*.95;c.lineWidth=14;c.lineCap='round';c.strokeStyle=col;c.beginPath();c.arc(x,y,60+k*(R-60),a0,a1);c.stroke();c.restore()}}
function outro(t,q,l1,l2){head(t,.2,l1,330,92);head(t,q[0]+1.6,l2,590,92,RED);const j=Math.abs(Math.sin(t*4))*-28;router(330,1130+j,.98,'ok',t);pop(t,.8,()=>logo(0,0,330),790,1060);verdict(t,q[1],['Follow buat kasus berikutnya'],INK,1350)}
// list of white rows with a coloured number/mark, one per cue
function rows(t,y0,dy,L){L.forEach(([z,mark,a,b,col])=>{const i=L.findIndex(l=>l[2]===a);pop(t,z,()=>{rr(-460,-92,920,184,36,W);c.beginPath();c.arc(-370,0,52,0,7);c.fillStyle=col;c.fill();if(mark=='x'||mark=='v'){c.lineWidth=14;c.lineCap=c.lineJoin='round';c.strokeStyle=W;c.beginPath();if(mark=='x'){c.moveTo(-390,-20);c.lineTo(-350,20);c.moveTo(-350,-20);c.lineTo(-390,20)}else{c.moveTo(-393,2);c.lineTo(-376,20);c.lineTo(-346,-18)}c.stroke()}else tx(mark,-370,20,56,W,'center');tx(a,-290,b?-6:18,50);if(b)tx(b,-290,48,36,INK,'left','Poppins',500)},540,y0+i*dy)})}
function big(t,a,y,s,sz,col){pop(t,a,()=>tx(s,0,sz*.35,sz,col,'center'),540,y)}
function pill(t,a,x,y,s,col,fc=W,w=0){pop(t,a,()=>{c.font='700 42px Poppins';const k=w||c.measureText(s).width+70;rr(-k/2,-42,k,84,42,col,8);tx(s,0,15,42,fc,'center')},x,y)}
function house(x,y,s,n){at(x,y,s,0,()=>{rr(-95,-60,190,160,10,W);c.beginPath();c.moveTo(-125,-55);c.lineTo(0,-150);c.lineTo(125,-55);c.closePath();c.fillStyle=RED;c.fill();c.lineWidth=12;c.lineJoin='round';c.strokeStyle=INK;c.stroke();tx(n,0,48,64,INK,'center')})}
// ---- gambar tambahan, dipakai mulai v16 ----
const MONO='DejaVu Sans Mono',CRM='#FFF1D6',SKY='#9AD4F5',ORG='#FF8A66',GRY='#C9D0DA',PNK='#F7B7C8',LIL='#C9B6F2';
function line(x1,y1,x2,y2,col=INK,w=12){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=w;c.lineCap='round';c.strokeStyle=col;c.stroke()}
function arrow(x1,y1,x2,y2,col=INK,w=14,p=1){if(p<=0)return;const X=lerp(x1,x2,p),Y=lerp(y1,y2,p),a=Math.atan2(y2-y1,x2-x1),h=w*2.2;line(x1,y1,X,Y,col,w);line(X,Y,X-Math.cos(a-.65)*h,Y-Math.sin(a-.65)*h,col,w);line(X,Y,X-Math.cos(a+.65)*h,Y-Math.sin(a+.65)*h,col,w)}
function disc(x,y,r,fill,lw=12){c.beginPath();c.arc(x,y,r,0,7);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}}
function mark(x,y,s,k,col){at(x,y,s,0,()=>{disc(0,0,52,col||(k=='x'?RED:GRN),0);c.lineWidth=15;c.lineCap=c.lineJoin='round';c.strokeStyle=W;c.beginPath();if(k=='x'){c.moveTo(-20,-20);c.lineTo(20,20);c.moveTo(20,-20);c.lineTo(-20,20)}else{c.moveTo(-23,2);c.lineTo(-6,20);c.lineTo(24,-18)}c.stroke()})}
function tv(x,y,s,f,bg=SKY){at(x,y,s,0,()=>{rr(-250,-160,500,300,24,INK,0);c.save();c.beginPath();c.roundRect(-228,-138,456,256,10);c.clip();c.fillStyle=bg;c.fillRect(-228,-138,456,256);f&&f();c.restore();rr(-30,140,60,40,0,INK,0);rr(-120,172,240,24,12,INK,0)})}
function server(x,y,s,t,n=3){at(x,y,s,0,()=>{for(let i=0;i<n;i++){const Y=(i-n/2)*112;rr(-130,Y,260,100,18,W);rr(-100,Y+30,120,14,7,GRY,0);rr(-100,Y+56,84,14,7,'#E3E7ED',0);disc(82,Y+50,14,(t*3+i)%3<1.8?GRN:GRY,0)}})}
function cctv(x,y,s,a=0){at(x,y,s,0,()=>{rr(-170,-110,40,170,8,INK,0);line(-140,-20,-60,-20,INK,26);at(0,0,1,a,()=>{rr(-100,-62,230,110,26,W);rr(-120,-84,230,34,14,INK,0);disc(118,-6,38,INK,0);disc(118,-6,16,RED,0)})})}
function printer(x,y,s,t){at(x,y,s,0,()=>{rr(-80,-130,160,90,6,W,10);rr(-140,-60,280,140,22,GRY);rr(-92,30,184,96,6,W,10);rr(-62,56,124,12,6,GRY,0);rr(-62,82,90,12,6,GRY,0);disc(100,-22,12,t%1<.5?GRN:INK,0)})}
function orang(x,y,s,col=TEAL){at(x,y,s,0,()=>{c.beginPath();c.roundRect(-85,10,170,150,[85,85,14,14]);c.fillStyle=col;c.fill();c.lineWidth=12;c.strokeStyle=INK;c.stroke();disc(0,-55,58,'#FFD9B8');disc(-19,-56,7,INK,0);disc(19,-56,7,INK,0);c.beginPath();c.arc(0,-46,18,.4,2.74);c.lineWidth=7;c.strokeStyle=INK;c.stroke()})}
function jam(x,y,s,h,m){at(x,y,s,0,()=>{disc(0,0,150,W,16);for(let i=0;i<12;i++){const a=i*Math.PI/6;line(Math.cos(a)*118,Math.sin(a)*118,Math.cos(a)*130,Math.sin(a)*130,INK,8)}const A=h/12*6.2832-1.5708,B=m/60*6.2832-1.5708;line(0,0,Math.cos(A)*62,Math.sin(A)*62,INK,16);line(0,0,Math.cos(B)*98,Math.sin(B)*98,RED,11);disc(0,0,13,INK,0)})}
function tembok(x,y,w,h,col=ORG){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=col;c.fillRect(x,y,w,h);c.strokeStyle=INK;c.lineWidth=7;const b=52;for(let j=0;j*b<h;j++){c.strokeRect(x-10,y+j*b,w+20,b);for(let i=-1;i*104<w+104;i++){const X=x+i*104+(j%2)*52;c.beginPath();c.moveTo(X,y+j*b);c.lineTo(X,y+j*b+b);c.stroke()}}c.restore();c.lineWidth=12;c.strokeStyle=INK;c.strokeRect(x,y,w,h)}
function perisai(x,y,s,col=TEAL,k='v'){at(x,y,s,0,()=>{c.beginPath();c.moveTo(0,-150);c.lineTo(125,-105);c.lineTo(125,10);c.quadraticCurveTo(115,110,0,165);c.quadraticCurveTo(-115,110,-125,10);c.lineTo(-125,-105);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=16;c.lineJoin='round';c.strokeStyle=INK;c.stroke();if(k=='v'||k=='x'){c.lineWidth=26;c.lineCap='round';c.strokeStyle=W;c.beginPath();if(k=='v'){c.moveTo(-52,0);c.lineTo(-14,42);c.lineTo(56,-40)}else{c.moveTo(-42,-42);c.lineTo(42,42);c.moveTo(42,-42);c.lineTo(-42,42)}c.stroke()}else if(k)tx(k,0,28,80,W,'center')})}
function kunci(x,y,s,buka,col=YEL){at(x,y,s,0,()=>{c.beginPath();c.lineWidth=26;c.lineCap='round';c.strokeStyle=INK;c.moveTo(-52,-10);c.lineTo(-52,-60);c.arc(0,-60,52,Math.PI,0);c.lineTo(52,buka?-50:-10);c.stroke();rr(-90,-20,180,140,26,col);disc(0,40,17,INK,0);rr(-7,42,14,42,7,INK,0)})}
// balon obrolan: k=-1 ekor kiri, 1 ekor kanan
function balon(t,a,x,y,w,L,col=W,fc=INK,k=-1,sz=44){pop(t,a,()=>{const h=44+L.length*sz*1.28;c.beginPath();c.moveTo(k*(w/2-110),h/2-6);c.lineTo(k*(w/2-60),h/2+46);c.lineTo(k*(w/2-40),h/2-6);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=10;c.lineJoin='round';c.strokeStyle=INK;c.stroke();rr(-w/2,-h/2,w,h,34,col,10);c.beginPath();c.moveTo(k*(w/2-104),h/2-9);c.lineTo(k*(w/2-46),h/2-9);c.lineWidth=12;c.strokeStyle=col;c.stroke();L.forEach((l,i)=>tx(l,-w/2+38,-h/2+26+sz*.9+i*sz*1.28,sz,fc))},x,y)}
// kotak dengan isi bebas, titik nol di tengah kotak
function kotak(t,a,x,y,w,h,col,f,r=32){pop(t,a,()=>{rr(-w/2,-h/2,w,h,r,col,11);f&&f()},x,y)}
// tabel banding: H judul 3 kolom, R baris [waktu,a,b,c]
function tabel(t,y,H,R,c1=TEAL,c2=RED,dy=120){rr(80,y,920,100+R.length*dy,30,W,11);c.save();c.beginPath();c.roundRect(86,y+6,908,94,[25,25,0,0]);c.fillStyle=INK;c.fill();c.restore();tx(H[0],120,y+68,38,GRY);tx(H[1],560,y+68,44,YEL,'center');tx(H[2],830,y+68,44,YEL,'center');R.forEach(([z,a,b,d],i)=>{const Y=y+100+i*dy;if(i)line(110,Y,970,Y,'#E3E7ED',5);c.save();c.globalAlpha=seg(t,z,z+.3);tx(a,120,Y+dy/2+14,38,INK,'left','Poppins',500);tx(b,560,Y+dy/2+15,42,c1,'center');tx(d,830,Y+dy/2+15,42,c2,'center');c.restore()})}
function konsol(y,h,L,judul='Terminal'){rr(80,y,920,h,30,INK,0);rr(80,y,920,62,[30,30,0,0],'#2A3856',0);tx(judul,112,y+43,30,GRY,'left','Poppins',500);L.forEach(([s,on,col,sz],i)=>{if(on>0){const n=Math.ceil(s.length*cl(on));tx(s.slice(0,n),112,y+132+i*66,sz||38,col||GRY,'left',MONO)}})}
function tutup(t,q,y=1350){verdict(t,q[1],['Follow buat kasus berikutnya'],INK,y)}
// panel kode: L baris kode, hl [[waktu, nomor baris], ...] baris yang disorot mulai waktu itu
function panelKode(t,a,y,judul,L,hl=[],sz=40,lh=66){const h=92+L.length*lh;pop(t,a,()=>{c.translate(-540,-h/2);rr(80,0,920,h,30,INK,0);rr(80,0,920,62,[30,30,0,0],'#2A3856',0);[RED,YEL,GRN].forEach((k,i)=>disc(118+i*34,31,10,k,0));tx(judul,230,43,30,GRY,'left','Poppins',500);let s=-1;hl.forEach(([z,i])=>{if(t>=z)s=i});if(s>=0)rr(92,80+s*lh,896,lh-4,12,'#3B4F80',0);L.forEach((l,i)=>tx(l,112,80+i*lh+lh*.66,sz,i==s?YEL:W,'left',MONO))},540,y+h/2)}
function hasil(t,a,y,L,judul='Hasil'){const h=86+L.length*62;pop(t,a,()=>{rr(-460,-h/2,920,h,28,'#0E1628',0);tx(judul,-428,-h/2+46,32,GRY,'left','Poppins',500);L.forEach((l,i)=>{const[A,B,C]=Array.isArray(l)?l:[l];tx(A,-428,-h/2+104+i*62,C||42,B||G,'left',MONO)})},540,y+h/2)}
// judul otomatis dikecilkan supaya tidak lewat x=1000
{const head0=head;head=function(t,t0,lines,y=330,sz=104,col=INK,x0=80){c.font=`700 ${sz}px "Poppins"`;const w=Math.max(...lines.map(l=>c.measureText(l).width));head0(t,t0,lines,y,w>1000-x0?Math.floor(sz*(1000-x0)/w):sz,col,x0)}}
