const V=[[YEL,(t,q)=>{head(t,-.5,['Router, switch,','access point?'],330,118);pop(t,.2,()=>router(0,0,.9,'ok',t),540,760);pop(t,.7,()=>swbox(0,0,1,t),540,980);pop(t,1.2,()=>ap(0,0,1.1,t),540,1180);verdict(t,q[1],['Mirip, tapi tugasnya beda.'],INK,1330)}],
['#FFF1D6',(t,q)=>{badge(t,'1');head(t,.2,['Router'],282,96,INK,232);const a=[[230,720],[540,720],[850,720]];dash(330,400,720);dash(690,730,720);laptop(190,600,.75,t);phone(190,860,.32,t);router(540,735,.9,'ok',t);cloud(865,720,.72,t);
 const k=(t*.5)%1;if(t>.6)pkt(...path([[315,720],[740,720]],k<.5?io(k*2):io(2-k*2)),YEL);tx('RUMAH LO',190,1030,36,INK,'center');tx('INTERNET',865,1030,36,INK,'center');
 if(t>q[0])card(t,q[0]+.6,1170,'Penghubung jaringan','Rumah lo ke internet',TEAL);card(t,q[1],1360,'Pengatur jalan','Nentuin data lewat mana',INK)}],
['#9AD4F5',(t,q)=>{badge(t,'2');head(t,.2,['Switch'],282,96,INK,232);const X=[170,417,663,910];X.forEach((x,i)=>cable([[x,890],[x,760],[370+i*110,760],[370+i*110,600]]));swbox(540,560,1.25,t);
 X.forEach((x,i)=>pop(t,.4+i*.15,()=>laptop(0,0,.68,t,1),x,930));['PC 1','PC 2','PC 3','PC 4'].forEach((s,i)=>tx(s,X[i],1050,38,INK,'center'));
 if(t>q[1]-.3){const k=((t-q[1]+.3)/1.9)%1,A=[[170,890],[170,760],[370,760],[370,600]],B=[[590,600],[590,760],[663,760],[663,890]];pkt(...(k<.5?path(A,io(k*2)):path(B,io(k*2-1))),YEL)}
 card(t,q[0]+.6,1170,'Nambah colokan kabel','PC, printer, CCTV',TEAL);card(t,q[1],1360,'Kirim ke tujuan','Data sampai ke perangkat yang pas',INK)}],
['#FF8A66',(t,q)=>{badge(t,'3');head(t,.2,['Access point'],282,92,INK,232);waves(540,500,t,470,4,W,.35,Math.PI-.35);ap(540,480,1.25,t);[[200,900,.36],[540,960,.36],[880,900,.36]].forEach(([x,y,s],i)=>pop(t,.5+i*.2,()=>phone(0,0,s,t),x,y));
 card(t,q[0]+.5,1200,'Pemancar WiFi','Bikin sinyalnya nyebar',TEAL);card(t,q[1],1390,'Tanpa kabel','HP dan laptop tinggal nyambung',INK)}],
[TEAL,(t,q)=>{head(t,.2,['Di rumah, sering','jadi satu alat'],330,98,W);router(540,870,1.4,'ok',t);[['Router',RED],['Switch',INK],['Access point',YEL]].forEach(([s,k],i)=>pop(t,q[0]+1.2+i*.4,()=>{rr(-190,-46,380,92,46,k,8);tx(s,0,17,46,k==YEL?INK:W,'center')},[270,540,790][i],[1090,1200,1090][i],[-.05,0,.05][i]));verdict(t,q[1],['Makanya semua disebut router.'],INK,1350)}],
[YEL,(t,q)=>outro(t,q,['Kurang colokan?','Tambah switch.'],['Kurang sinyal?','Access point.'])]];
