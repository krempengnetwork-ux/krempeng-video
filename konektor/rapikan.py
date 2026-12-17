"""Rapikan jadwal.json: paling banyak 1 video tayang per hari, jam 08.00 WIB.

Alasan: upload banyak video mirip setiap hari adalah pola yang disebut di aturan spam
dan "inauthentic content" YouTube. Satu video per hari jauh lebih aman.

  python3 konektor/rapikan.py      rapikan jadwal.json (video yang sudah di YouTube tidak dipindah)

Dipakai juga oleh konektor/youtube.py, konektor/gabung.py, dan kode/jadwalkan.py.
"""
import datetime as d, json, os, sys

WIB = d.timezone(d.timedelta(hours=7))
JAM = "08-00"
PER_HARI = 1
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "jadwal.json")


def waktu(k):
    return d.datetime.strptime(k, "%Y-%m-%d_%H-%M").replace(tzinfo=WIB)


def rapikan(j, tetap):
    """Kunci di `tetap` tidak dipindah. Video lain diurutkan menurut jadwal lamanya,
    lalu diberi satu slot per hari jam 08.00, mulai besok atau sehari setelah video tetap terakhir."""
    hasil = {k: j[k] for k in j if k in tetap}
    sisa = [j[k] for k in sorted(j) if k not in tetap]
    besok = (d.datetime.now(WIB) + d.timedelta(days=1)).date()
    akhir = max((waktu(k).date() for k in hasil), default=besok - d.timedelta(days=1))
    hari = max(besok, akhir + d.timedelta(days=1))
    for v in sisa:
        k = f"{hari}_{JAM}"
        while k in hasil:
            hari += d.timedelta(days=1)
            k = f"{hari}_{JAM}"
        hasil[k] = v
        hari += d.timedelta(days=1)
    return dict(sorted(hasil.items()))


def kunci_youtube(j):
    return {k for k, v in j.items() if v.get("youtube")}


if __name__ == "__main__":
    j = json.load(open(P))
    baru = rapikan(j, kunci_youtube(j))
    json.dump(baru, open(P, "w"), ensure_ascii=False, indent=2)
    belum = [k for k, v in baru.items() if not v.get("youtube")]
    print(f"{len(baru)} video di jadwal, {len(belum)} belum di YouTube, terakhir tayang {max(baru)[:10]}")
