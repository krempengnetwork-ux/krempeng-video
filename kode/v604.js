function petaN(t,on){const M=[540,820];
 if(on>=1){rr(M[0]-220,M[1]-110,440,220,40,YEL,11);tx('YANG',M[0],M[1]-10,80,INK,'center');tx('model data',M[0],M[1]+55,38,INK,'center','Poppins',500)}
 if(on>=2){arrow(300,560,390,700,INK,12,1);rr(80,420,440,150,34,TEAL,10);tx('NETCONF',300,495,56,W,'center');tx('XML + lock',300,545,34,W,'center','Poppins',500)}
 if(on>=3){arrow(780,560,690,700,INK,12,1);rr(560,420,440,150,34,SKY,10);tx('RESTCONF',780,495,56,INK,'center');tx('HTTP: JSON/XML',780,545,34,INK,'center','Poppins',500)}
 if(on>=1){line(540,930,540,1040,INK,10);router(540,1130,.6,'ok',t)}}
const V=[[W,(t,q)=>{tx('CLI buat manusia',80,300,88);kotak(t,.5,540,680,880,330,INK,()=>{['Gi0/1  up   up','Gi0/2  down down','Vlan10 up   up'].forEach((s,i)=>tx(s,-400,-70+i*70,44,G,'left',MONO))});if(t>q[0]*.55)big(t,q[0]*.55,1050,'mesin? susah baca',80,RED)}],
[CRM,(t,q)=>{tx('Pusatnya: YANG',80,300,88);petaN(t,1);pill(t,q[0]*.6,540,1350,'interface, IP, ...',INK,W,520);if(t>q[1])pill(t,q[1],540,560,'YANG \u2260 YAML',RED,W,400)}],
[CRM,(t,q)=>{tx('Jalur 1',80,300,96);petaN(t,2)}],
[CRM,(t,q)=>{tx('Jalur 2',80,300,96);petaN(t,3);if(t>q[1])pill(t,q[1],540,1350,'pintu lain, data sama',INK,YEL,560)}],
[TEAL,(t,q)=>{head(t,.2,['Mesin butuh','formulir'],330,108,W);kotak(t,1,540,860,820,260,W,()=>{['interface: Gi0/1','ip: 192.168.1.1','status: up'].forEach((s,i)=>tx(s,-370,-60+i*66,42,INK,'left',MONO))});verdict(t,q[0]*.6,['CLI tetap ada,','buat manusia'],INK,1150)}]];
