const SP=[[300,560],[780,560]],LF=[[160,980],[420,980],[680,980],[940,980]];
const sw=(x,y,s,k,n)=>at(x,y,s,0,()=>{rr(-100,-40,200,80,18,k,8);tx(n,0,14,34,W,'center')});
const fab=(t,a,hl)=>{LF.forEach((l,i)=>SP.forEach((p,j)=>{if(t>a+i*.15)line(l[0],l[1]-40,p[0],p[1]+40,hl&&hl(i,j)?YEL:GRY,hl&&hl(i,j)?14:7)}));SP.forEach((p,j)=>sw(p[0],p[1],1,INK,'spine'));LF.forEach((l,i)=>{sw(l[0],l[1],1,TEAL,'leaf');server(l[0],l[1]+170,.35,t,2)})};
const V=[[INK,(t,q)=>{for(let i=0;i<5;i++)server(140+i*200,700,.55,t+i,3);if(t>2)tx('spine-leaf',540,1150,110,YEL,'center')}],
[CRM,(t,q)=>{tx('Dua lapisan',80,300,100);if(t>.4)LF.forEach(l=>{sw(l[0],l[1],1,TEAL,'leaf');server(l[0],l[1]+170,.35,t,2)});if(t>q[1])fab(t,q[1],null)}],
[TEAL,(t,q)=>{tx('Lompatannya sama',80,300,84,W);const k=Math.floor(t/1.6)%3;const pairs=[[0,3,0],[1,2,1],[3,0,1]];const[a,b,s]=pairs[k];fab(t,-9,(i,j)=>(i==a||i==b)&&j==s);tx('leaf \u2192 spine \u2192 leaf',540,1350,56,W,'center');if(t>q[1])pill(t,q[1],540,1450,'waktu bisa ditebak',INK,W,480)}],
[LIL,(t,q)=>{tx('Semua jalur aktif',80,300,92);fab(t,-9,(i,j)=>true);const p=(t*.7)%1;LF.forEach((l,i)=>{const s=SP[(i+Math.floor(t*2))%2];disc(lerp(l[0],s[0],p),lerp(l[1]-40,s[1]+40,p),14,RED,0)});pill(t,.6,540,1440,'beda dari STP: semua kepake',INK,W,700)}],
[GRN,(t,q)=>{tx('Mau nambah?',80,300,100,W);rows(t,460,190,[[.4,'+','Butuh kapasitas','tambah spine',INK],[1.4,'+','Kehabisan port','tambah leaf',INK]]);if(t>q[1])verdict(t,q[1],['Ketemu di lowongan kerja?','Sekarang lo tahu bentuknya'],INK,1000)}]];
