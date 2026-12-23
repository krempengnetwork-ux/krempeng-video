"""Kelola ../jadwal.json.
  python3 jadwalkan.py status                       stok dan slot kosong sampai besok malam
  python3 jadwalkan.py tambah NN info.json          pasang video NN di slot kosong paling awal (mulai besok)
info.json: {"title": "...", "intro": "2-3 kalimat isi video", "ajakan": "pertanyaan atau ajakan khusus topik ini",
            "hashtags": ["#TopikUtama", "..."], "tags": ["kata kunci pencarian", "..."],
            "kini": "hal terbaru soal topik ini yang dipakai di video", "sumber": ["https://... yang dibuka hari ini"]}
kini dan sumber wajib (lihat "Materi harus mengikuti zaman" di PANDUAN.md), dicatat di ../SUMBER.md, tidak masuk deskripsi.
Judul, intro, ajakan, dan susunan hashtag wajib beda dari semua video lain.
"""
import sys,json,os,re,difflib,datetime as d
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","konektor"))
from rapikan import rapikan,kunci_youtube,slot_kosong,JAM
os.chdir(os.path.dirname(os.path.abspath(__file__)));P='../jadwal.json';J=json.load(open(P))
S=JAM  # 5 video tayang per hari (lihat konektor/rapikan.py)
U="https://raw.githubusercontent.com/krempengnetwork-ux/krempeng-video/main/video/"
AI="Animasi dan suara dibuat dengan bantuan AI."
B=["jaringan","networking","belajar jaringan","perjalanan krempeng"]
WIB=d.datetime.now(d.timezone.utc)+d.timedelta(hours=7)
besok=WIB.date()+d.timedelta(days=1)
stok=sum(k[:10]>=str(besok) for k in J)
kosong=[slot_kosong(J,besok)]
def daftar():
    HR=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];o=['# Stok video Perjalanan Krempeng','',f'Total di jadwal: **{len(J)} video**. Tekan judul untuk menonton.'];t=''
    for k,v in sorted(J.items()):
        if k[:10]!=t:t=k[:10];x=d.date.fromisoformat(t);o+=['',f"## {HR[x.weekday()]}, {x.strftime('%d-%m-%Y')}",'','| Jam (WIB) | Video |','|---|---|']
        u=f"https://www.youtube.com/watch?v={v['youtube']}" if v.get('youtube') else 'video/'+v['video'].split('/')[-1]
        o.append(f"| {k[11:].replace('-','.')} | [{v['title'].replace('|','/')}]({u}) |")
    open('../STOK.md','w').write('\n'.join(o)+'\n')
if sys.argv[1]=='status':
    daftar()
    print(f'stok {stok} video belum tayang, tanpa batas')
    print('slot mulai',besok,'| slot kosong besok:',[k for k in kosong if k.startswith(str(besok))])
    print('nomor berikutnya: %02d'%(max(int(v['video'][-6:-4]) if v['video'][-7]=='/' else int(v['video'].split('/')[-1][:-4]) for v in J.values())+1))
    print('ide berikutnya: baca ../IDE.md')
    print('judul yang sudah ada:');[print(' ',k,v['title']) for k,v in sorted(J.items())]
else:
    n,i=sys.argv[2],json.load(open(sys.argv[3]))
    assert os.path.getsize(f'../video/{n}.mp4')>500000,'video belum ada'
    assert 0<len(i['title'])<=90 and '<' not in i['title'],'judul tidak sesuai'
    assert not any(v['title']==i['title'] or v['video']==U+n+'.mp4' for v in J.values()),'sudah ada di jadwal'
    for f in('intro','ajakan','hashtags','tags'):assert i.get(f),f'isi {f} di info.json'
    assert not any(x in i['intro']+i['ajakan'] for x in '<>'),'YouTube menolak tanda < dan > di deskripsi, ganti dengan kata'
    assert len(i['intro'])>=80 and len(i['ajakan'])>=20,'intro minimal 80 huruf, ajakan minimal 20 huruf'
    assert len(i.get('kini',''))>=40 and i.get('sumber') and all(re.match(r'https?://\S+\.\S+',u) for u in i['sumber']),'ATURAN BARU: materi harus mengikuti zaman. Baca lagi bagian "Materi harus mengikuti zaman" di PANDUAN.md, cek kondisi terbaru topik ini di web, perbaiki naskah kalau perlu, lalu isi "kini" dan "sumber"'
    H=i['hashtags'];assert 3<=len(H)<=5 and len({h.lower() for h in H})==len(H) and all(re.fullmatch(r'#\w+',h) for h in H),'pakai 3-5 hashtag tanpa spasi'
    bersih=lambda x:re.sub(r'[^a-z0-9 ]','',x.lower())
    for k,v in J.items():
        bagian=v['description'].split('\n\n')
        for nama,baru,lama,batas in(('judul',i['title'],v['title'],.75),('intro',i['intro'],bagian[0],.7),('ajakan',i['ajakan'],bagian[1],.8)):
            m=difflib.SequenceMatcher(None,bersih(baru),bersih(lama)).ratio()
            assert m<batas,f'{nama} terlalu mirip dengan {k} ({m:.0%}): {lama}'
        sama={h.lower() for h in H}&{h.lower() for h in re.findall(r'#\w+',v['description'])}
        assert len(sama)<=2,f'hashtag terlalu sama dengan {k}: {sama}'
    J['9999-12-31_08-00']=dict(video=U+n+'.mp4',title=i['title'],description='\n\n'.join([i['intro'],i['ajakan'],AI,' '.join(H)]),tags=B+i['tags'])
    J=rapikan(J,kunci_youtube(J));slot=next(k for k,v in J.items() if v['video']==U+n+'.mp4')
    json.dump(J,open(P,'w'),ensure_ascii=False,indent=2);print(n,'->',slot,i['title']);daftar()
    open('../SUMBER.md','a').write(f"- **{n}** {i['title']} (dicek {WIB.date()}): {i['kini']} Sumber: {' '.join(i['sumber'])}\n")
    print('Lanjut: bank ide baru ada di IDE.md (buku, pemrograman jaringan, otomasi). Baca aturannya dulu. Ide belum habis.')
