"""Rapikan jadwal.json: paling banyak 5 video tayang per hari (permintaan pemilik channel, 21 Des 2026).

Jam tayang: kelimanya jam 07.00 WIB (07.00-07.04), permintaan pemilik channel. Video yang sudah di YouTube tidak dipindah.
Video yang belum di YouTube diberi slot kosong paling awal mulai besok, di hari yang tayangnya
masih di bawah 5 (hari lama yang sudah berisi lebih dari 5 dibiarkan, tidak ditambah).
Tetap wajib: tiap video beda topik, bentuk, dan penutupnya (lihat PANDUAN.md), supaya tidak dianggap spam.

  python3 konektor/rapikan.py      rapikan jadwal.json

Dipakai juga oleh konektor/youtube.py, konektor/gabung.py, dan kode/jadwalkan.py.
"""
import collections, datetime as d, json, os, sys

WIB = d.timezone(d.timedelta(hours=7))
JAM = ["07-00", "07-01", "07-02", "07-03", "07-04"]  # tayang bareng jam 07.00 (YouTube butuh menit yang beda)
PER_HARI = 5
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "jadwal.json")


def waktu(k):
    return d.datetime.strptime(k, "%Y-%m-%d_%H-%M").replace(tzinfo=WIB)


def slot_kosong(terisi, mulai):
    """Slot pertama mulai tanggal `mulai` yang belum terisi, di hari yang isinya masih < PER_HARI."""
    per_hari = collections.Counter(k[:10] for k in terisi)
    hari = mulai
    while True:
        if per_hari[str(hari)] < PER_HARI:
            for j in JAM:
                k = f"{hari}_{j}"
                if k not in terisi:
                    return k
        hari += d.timedelta(days=1)


def rapikan(j, tetap):
    """Kunci di `tetap` tidak dipindah. Video lain, urut jadwal lamanya, diberi slot kosong paling awal mulai besok."""
    hasil = {k: j[k] for k in j if k in tetap}
    besok = (d.datetime.now(WIB) + d.timedelta(days=1)).date()
    for k in sorted(j):
        if k not in tetap:
            hasil[slot_kosong(hasil, besok)] = j[k]
    return dict(sorted(hasil.items()))


def kunci_youtube(j):
    return {k for k, v in j.items() if v.get("youtube")}


if __name__ == "__main__":
    j = json.load(open(P))
    baru = rapikan(j, kunci_youtube(j))
    json.dump(baru, open(P, "w"), ensure_ascii=False, indent=2)
    belum = [k for k, v in baru.items() if not v.get("youtube")]
    print(f"{len(baru)} video di jadwal, {len(belum)} belum di YouTube, terakhir tayang {max(baru)[:10]}")
