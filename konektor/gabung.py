"""Pindahkan catatan upload dari salinan jadwal (argumen 1) ke jadwal.json terbaru, lalu rapikan jadwalnya.

Video dicocokkan lewat judul. Video yang sudah di YouTube ditaruh di jam tayang yang tercatat
di salinan (jam itu yang dipakai YouTube). Sisanya dirapikan: 5 video per hari (konektor/rapikan.py).
"""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rapikan import P, rapikan, kunci_youtube

lama, baru = json.load(open(sys.argv[1])), json.load(open(P))
for k, v in lama.items():
    if not v.get("youtube"):
        continue
    asal = next((x for x, w in baru.items() if w["title"] == v["title"]), None)
    if asal is None:
        continue
    isi = baru.pop(asal)
    for f in ("youtube", "diunggah"):
        if v.get(f):
            isi[f] = v[f]
    if k in baru:
        # Slot itu dipakai video lain yang belum di YouTube. Kunci sementara ini tetap terurut
        # di tempat yang sama, lalu rapikan() memberinya slot baru.
        baru[k + "_"] = baru.pop(k)
    baru[k] = isi
json.dump(rapikan(baru, kunci_youtube(baru)), open(P, "w"), ensure_ascii=False, indent=2)
