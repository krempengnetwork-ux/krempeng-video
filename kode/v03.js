function wall(x){rr(x-24,480,48,520,6,'#B5563C',10);for(let i=1;i<7;i++){c.beginPath();c.moveTo(x-24,480+i*74);c.lineTo(x+24,480+i*74);c.lineWidth=6;c.stroke()}}
function arcs(t,R,col){waves(200,745,t,R,5,col,-.5,.5)}
const V=[[YEL,(t,q)=>{head(t,-.5,['2.4 GHz','atau 5 GHz?'],330,128);rr(170,580,740,590,50,W);tx('Pilih WiFi',225,680,48);[['Rumah_2.4G',RED],['Rumah_5G',TEAL]].forEach(([s,k],i)=>pop(t,.3+i*.4,()=>{rr(-320,-85,640,170,30,'#EEF1F5',0);tx(s,-280,18,56);wifi(240,28,.75,k)},540,810+i*210));
 const y=lerp(810,1020,.5+.5*Math.sin(t*2.4));rr(212,y-93,656,186,34,null,10,INK);verdict(t,q[1],['Jangan asal pilih.'],INK,1330)}],
['#FFF1D6',(t,q)=>{badge(t,'1');head(t,.2,['2.4 GHz'],282,96,INK,232);arcs(t,760,RED);wall(590);router(200,765,.8,'ok',t);pop(t,.6,()=>phone(0,0,.5,t),880,760);
 card(t,q[0]+.8,1170,'Jangkauan lebih jauh','Lebih kuat tembus tembok',TEAL);card(t,q[1],1360,'Tapi lebih lambat','Sering ramai dipakai tetangga',RED)}],
['#9AD4F5',(t,q)=>{badge(t,'2');head(t,.2,['5 GHz'],282,96,INK,232);arcs(t,370,TEAL);wall(700);router(200,765,.8,'ok',t);pop(t,.6,()=>laptop(0,0,.7,t),510,900);pop(t,.9,()=>{c.globalAlpha=.55;phone(0,0,.46,t);c.globalAlpha=1},890,760);
 card(t,q[0]+.8,1170,'Biasanya lebih kencang','Enak buat streaming dan game',TEAL);card(t,q[1],1360,'Jangkauan lebih pendek','Gampang melemah kena tembok',RED)}],
['#FF8A66',(t,q)=>{head(t,.2,['Jadi pilih','yang mana?'],330,112);[['Dekat router','5 GHz',TEAL,q[0]],['Beda ruangan','2.4 GHz',RED,q[1]],['Lampu pintar, CCTV','Banyak yang cuma 2.4 GHz',INK,q[2]]].forEach(([a,b,k,z],i)=>pop(t,z,()=>{rr(-460,-115,920,230,38,W);rr(-460,-115,40,230,[38,0,0,38],k,0);tx(a,-375,-22,50,INK,'left','Poppins',500);tx(b,-375,62,i==2?54:74,k)},540,690+i*285))}],
[YEL,(t,q)=>outro(t,q,['Dekat router?','5 GHz.'],['Jauh dari router?','2.4 GHz.'])]];
