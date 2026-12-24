const DV=[[200,560,'A','laptop'],[880,560,'B','pc'],[880,1000,'P','printer'],[200,1000,'D','tv']],SW=[540,780];
function map(t,tab,fl,hl){DV.forEach(([x,y,n,k],i)=>{line(x,y,SW[0]+(x<540?-120:120),SW[1],hl.includes(i)?RED:INK,10)});swbox(SW[0],SW[1],.75,t);
 DV.forEach(([x,y,n,k],i)=>{if(k=='laptop'||k=='pc')laptop(x,y,.55,t);else if(k=='printer')printer(x,y,.55,t);else tv(x,y,.35);pill(t,0,x,y+(y<700?-110:120),'port '+(i+1)+' \u00b7 '+n,hl.includes(i)?RED:INK,W,240)});
 fl.forEach(([i,p,col])=>{if(p<=0||p>=1)return;const[x,y]=DV[i],src=fl.src;const a=p<.5?[lerp(DV[src][0],SW[0],p*2),lerp(DV[src][1],SW[1],p*2)]:[lerp(SW[0],x,p*2-1),lerp(SW[1],y,p*2-1)];pkt(a[0],a[1],col)});
 rr(80,1230,920,90+tab.length*70,26,W,10);tx('Tabel MAC',110,1290,40,TEAL);tab.forEach(([m,pt],i)=>{tx(m,110,1360+i*70,40,INK,'left',MONO);tx(pt,960,1360+i*70,40,RED,'right')})}
const F=(src,L)=>{L.src=src;return L};
const V=[[CRM,(t,q)=>{tx('Switch belajar',80,300,92);map(t,[],[],[]);}],
[CRM,(t,q)=>{tx('Catat pengirim',80,300,92);const p=seg(t,.5,2.5);map(t,t>q[0]*.6?[['MAC laptop A','port 1']]:[],F(0,[[2,p,YEL]]),[0])}],
[CRM,(t,q)=>{tx('Belum tahu? Sebar',80,300,84);const p=seg(t,.3,2.6);map(t,[['MAC laptop A','port 1']],F(0,[[1,p,ORG],[2,p,ORG],[3,p,ORG]]),[1,2,3])}],
[CRM,(t,q)=>{tx('Balasan dicatat',80,300,88);const p=seg(t,.3,2.3),p2=seg(t,q[1],q[1]+2);map(t,t>q[0]*.5?[['MAC laptop A','port 1'],['MAC printer','port 3']]:[['MAC laptop A','port 1']],t<q[1]?F(2,[[0,p,GRN]]):F(0,[[2,p2,YEL]]),t<q[1]?[2]:[0,2])}],
[TEAL,(t,q)=>{head(t,.2,['Rajin','mencatat'],330,110,W);jam(540,820,1,0,(t*12)%60);pill(t,1,540,1100,'aging: 300 detik (Cisco)',YEL,INK,620);if(t>q[1])verdict(t,q[1],['Bukan tahu semuanya,','tapi rajin mencatat'],INK,1220)}]];
