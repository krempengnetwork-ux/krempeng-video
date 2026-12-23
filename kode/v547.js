const NODE=[['Penerbit',540,520,ORG],['Log publik',820,860,YEL],['Browser',540,1200,SKY],['Pemilik web',260,860,PNK]];
const peta=(t,n,hi)=>{[[0,1,2],[1,2,3],[3,1,4]].forEach(([a,b,m])=>{if(n>=m){const[,x,y]=NODE[a],[,x2,y2]=NODE[b];arrow(x,y,lerp(x,x2,.6),lerp(y,y2,.6),INK,10)}});for(let i=0;i<n;i++){const[a,x,y,k]=NODE[i];pop(t,i==n-1?.4:-1,()=>{rr(-170,-70,340,140,70,i==hi?INK:W,10);tx(a,0,16,44,i==hi?W:INK,'center')},x,y)}};
const buku=(x,y,s)=>at(x,y,s,0,()=>{rr(-110,-140,220,280,16,YEL,10);for(let i=0;i<5;i++)rr(-75,-100+i*50,150,16,8,INK,0)});
const V=[[CRM,(t,q)=>{head(t,.2,['Siapa yang ngawasin','pembuat sertifikat?'],330,80);pop(t,1.4,()=>buku(0,0,1.6),540,860);if(t>2.4)tx('buku catatan publik',540,1220,64,TEAL,'center')}],
[YEL,(t,q)=>{tx('1. Dicatat',80,300,90);peta(t,2,1);if(t>q[1])verdict(t,q[1],['Cuma bisa ditambah,','nggak bisa dihapus'],INK,1330)}],
[SKY,(t,q)=>{tx('2. Browser minta bukti',80,300,80);peta(t,3,2);if(t>q[1])pill(t,q[1],540,1400,'belum dicatat = bisa ditolak',RED,W,760)}],
[PNK,(t,q)=>{tx('3. Pemilik web ngecek',80,300,80);peta(t,4,3);if(t>q[1])verdict(t,q[1],['Sertifikat yang nggak','pernah diminta? Ketahuan'],INK,1330)}],
[TEAL,(t,q)=>{tx('Android 17:',80,300,96,W);tx('cek ini bawaan',80,410,96,YEL);phone(540,860,.8,t);if(t>q[1])verdict(t,q[1],['Sertifikat palsu','susah sembunyi'],INK,1280,YEL)}]];
