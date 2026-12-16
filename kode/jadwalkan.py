"""Kelola ../jadwal.json.
  python3 jadwalkan.py status                       stok dan slot kosong sampai besok malam
  python3 jadwalkan.py tambah NN info.json          pasang video NN di slot kosong paling awal (mulai besok)
info.json: {"title": "...", "intro": "...", "tags": ["...", "..."]}
"""
import sys,json,os,datetime as d
os.chdir(os.path.dirname(os.path.abspath(__file__)));P='../jadwal.json';J=json.load(open(P))
S=["08-00","08-30","09-00","09-30","10-00"]
U="https://raw.githubusercontent.com/krempengnetwork-ux/krempeng-video/main/video/"
F="\n\nPunya kasus jaringan sendiri? Tulis di komentar.\nSubscribe buat kasus berikutnya.\n\nAnimasi dan suara dibuat dengan bantuan AI.\n\n#jaringan #networking #wifi #shorts"
B=["jaringan","networking","belajar jaringan","perjalanan krempeng"]
WIB=d.datetime.now(d.timezone.utc)+d.timedelta(hours=7)
# lewat jam 23 WIB, Zapier sudah mengambil jadwal besok, jadi mulai dari lusa
besok=WIB.date()+d.timedelta(days=2 if WIB.hour>=23 else 1)
BATAS=70  # stok paling banyak, sekitar 14 hari
stok=sum(k[:10]>=str(besok) for k in J)
kosong=[k for i in range(30) for s in S if (k:=f"{besok+d.timedelta(days=i)}_{s}") not in J]
if sys.argv[1]=='status':
    print(f'stok {stok} dari {BATAS}, masih boleh tambah {max(0,BATAS-stok)}')
    print('slot mulai',besok,'| slot kosong besok:',[k for k in kosong if k.startswith(str(besok))])
    print('nomor berikutnya: %02d'%(max(int(v['video'][-6:-4]) if v['video'][-7]=='/' else int(v['video'].split('/')[-1][:-4]) for v in J.values())+1))
    print('judul yang sudah ada:');[print(' ',k,v['title']) for k,v in sorted(J.items())]
else:
    n,i=sys.argv[2],json.load(open(sys.argv[3]))
    assert stok<BATAS,'stok sudah penuh'
    assert os.path.getsize(f'../video/{n}.mp4')>500000,'video belum ada'
    assert 0<len(i['title'])<=90 and '<' not in i['title'],'judul tidak sesuai'
    assert not any(v['title']==i['title'] or v['video']==U+n+'.mp4' for v in J.values()),'sudah ada di jadwal'
    J[kosong[0]]=dict(video=U+n+'.mp4',title=i['title'],description=i['intro']+F,tags=B+i['tags'])
    json.dump(dict(sorted(J.items())),open(P,'w'),ensure_ascii=False,indent=2);print(n,'->',kosong[0],i['title'])
