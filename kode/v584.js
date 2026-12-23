const tvph=(t,ok)=>{phone(250,760,.5,t);tv(760,760,.85,()=>{if(ok)tx('\u25b6',0,30,90,W,'center')});if(!ok){line(380,760,560,760,GRY,10);tx('?',470,720,70,RED,'center')}else arrow(380,760,560,760,GRN,12,1)};
const V=[[LIL,(t,q)=>{tx('TV nggak muncul',80,300,92);tvph(t,0);kotak(t,1.2,540,1100,700,190,W,()=>{tx('Cast ke...',-310,-25,44,INK);tx('(kosong)',-310,45,40,GRY,'left','Poppins',500)})}],
[CRM,(t,q)=>{badge(t,'1');tx('Jaringan sama?',260,300,72);tvph(t,0);pill(t,.6,540,1060,'HP: RumahKu-Tamu',RED,W,520);pill(t,1.1,540,1180,'TV: RumahKu',GRN,W,520)}],
[SKY,(t,q)=>{badge(t,'2');tx('Isolasi klien',260,300,72);router(540,640,.8,'ok',t);[[250,'HP'],[830,'TV']].forEach(([x,s])=>{pill(t,.6,x,900,s,W,INK,200)});tembok(490,780,100,240,ORG);card(t,2.4,1150,'Di WiFi tamu','biasanya nyala',INK)}],
[YEL,(t,q)=>{badge(t,'3');tx('VPN nyala?',260,300,72);phone(540,800,.6,t);pill(t,.8,540,1060,'VPN aktif',RED,W,340);tx('alat rumah nggak kelihatan',540,1220,48,INK,'center')}],
[TEAL,(t,q)=>{tx('Solusinya',80,300,100,W);tvph(t,1);card(t,.8,1100,'Satu jaringan','isolasi mati di jaringan utama',INK);if(t>q[1])pill(t,q[1],540,1300,'WiFi tamu tetap terisolasi',W,INK,680)}],
[ORG,(t,q)=>{head(t,.2,['Bukan rusak,','cuma beda ruangan'],330,96);house(540,880,1.2,'');verdict(t,1.6,['Cek jaringan dulu'],INK,1150)}]];
