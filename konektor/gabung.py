"""Pindahkan catatan upload dari salinan jadwal (argumen 1) ke jadwal.json terbaru, tanpa mengubah isi lain."""
import json, os, sys

P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "jadwal.json")
lama, baru = json.load(open(sys.argv[1])), json.load(open(P))
for k, v in lama.items():
    if v.get("youtube") and k in baru and baru[k]["title"] == v["title"]:
        for f in ("youtube", "diunggah"):
            if v.get(f):
                baru[k][f] = v[f]
json.dump(baru, open(P, "w"), ensure_ascii=False, indent=2)
