const KG=['pabrik = 64 * 1000**3','print(round(pabrik / 1024**3, 1))','print(1000**3, 1024**3)'];
const fd=(x,y,s,lbl)=>at(x,y,s,0,()=>{rr(-70,-230,140,90,14,GRY,10);rr(-110,-150,220,380,40,TEAL,12);tx(lbl,0,60,64,W,'center')});
const V=[[SKY,(t,q)=>{fd(300,760,1,'64 GB');arrow(450,760,620,760,INK,14,seg(t,.8,1.4));laptop(820,760,1.1,t,1);pill(t,1.6,820,960,'59,6 GB',RED,W,300);if(t>q[0]*.7)tx('hilang ke mana?',540,1250,80,RED,'center')}],
[CRM,(t,q)=>{tx('Beda hitungan',80,300,96);card(t,.6,560,'Pabrik','giga = 1000 \u00d7 1000 \u00d7 1000',TEAL);if(t>q[1])card(t,q[1],780,'Windows','pakai 1024, tulisannya tetap GB',ORG)}],
[INK,(t,q)=>{tx('Dihitung Python',80,300,92,W);panelKode(t,.3,400,'ukuran.py',KG,[[.8,0],[q[0]*.7,1],[q[1]+1,2]],40,72);hasil(t,q[1],760,[['59.6',G,56]].concat(t>q[1]+1.2?[['1000000000 1073741824',G,44]]:[]))}],
[YEL,(t,q)=>{tx('Nama resminya',80,300,96);tabel(t,440,['','basis','simbol'],[[.6,'kilo / kibi','1000 / 1024','kB / KiB'],[1.2,'mega / mebi','10^6 / 2^20','MB / MiB'],[1.8,'giga / gibi','10^9 / 2^30','GB / GiB']],TEAL,RED,130);if(t>q[1])big(t,q[1],1100,'1 GiB \u2248 1,07 GB',80,INK)}],
[TEAL,(t,q)=>{head(t,.2,['Cek satuannya,','bukan barangnya'],330,100,W);fd(540,900,.9,'GiB?')}]];
