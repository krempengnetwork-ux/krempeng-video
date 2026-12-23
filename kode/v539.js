const KL=['import asyncio as a, time','async def p(i):','  time.sleep(1)','async def main():','  await a.gather(p(1), p(2), p(3))','a.run(main())'];
const KC=KL.map((l,i)=>i==2?'  await a.sleep(1)':l);
const lajur=(t,y,par,col)=>{[0,1,2].forEach(i=>{const x0=par?200:200+i*260,w=par?780:260,p=eo(seg(t,.3+(par?0:i*.5),.8+(par?0:i*.5)));rr(x0,y+i*95,w*p,75,16,col,p>0?8:0);tx('p('+(i+1)+')',90,y+i*95+52,40,INK,'left',MONO)})};
const V=[[ORG,(t,q)=>{tx('async, tapi',80,300,100);tx('kok lambat?',80,420,100);pop(t,.6,()=>{jam(0,0,1.4,0,Math.min(3,t)*20)},540,820);big(t,1.2,1180,Math.min(3,t*1.2).toFixed(1)+' detik',110,INK)}],
[INK,(t,q)=>{tx('lambat.py',80,300,92,W);panelKode(t,.3,400,'lambat.py',KL,[[.9,2]],40);if(t>q[1])hasil(t,q[1],940,[['$ time python3 lambat.py',GRY],['real  0m3.074s','#FF7F6B']])}],
[CRM,(t,q)=>{tx('Satu kasir:',80,300,92);tx('event loop',80,410,92,TEAL);if(t>q[1]){lajur(t-q[1],620,0,RED);tx('kasir ketiduran',540,1000,56,RED,'center');tx('\u2192 tugas lain antre',540,1080,48,INK,'center')}else orang(540,800,1.3,TEAL)}],
[TEAL,(t,q)=>{tx('Ganti 1 baris',80,300,96,W);panelKode(t,.3,400,'cepat.py',KC,[[.6,2]],40);if(t>q[1])hasil(t,q[1],940,[['$ time python3 cepat.py',GRY],['real  0m1.079s',G]])}],
[YEL,(t,q)=>{tx('Yang suka bikin',80,300,88);tx('diam juga:',80,400,88);pill(t,.8,540,580,'requests.get()',INK,W,620);pill(t,1.2,540,700,'baca file besar',INK,W,620);verdict(t,q[1],['1 baris yang diam,','semua ikut antre'],RED,900)}]];
