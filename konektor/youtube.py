"""Konektor YouTube buatan sendiri untuk Perjalanan Krempeng. Tanpa pustaka tambahan.
  python3 konektor/youtube.py cek          cek login, channel, dan stok yang belum masuk YouTube
  python3 konektor/youtube.py upload N     rapikan jadwal (5 video per hari), lalu jadwalkan N video berikutnya
  python3 konektor/youtube.py upload-pagi 2026-12-19_08-00
                                           upload semua yang belum di YouTube, tayang mulai jam itu, selang 1 menit.
                                           Kalau jam itu sudah lewat (sisa karena batas harian), langsung Public.
  python3 konektor/youtube.py jadwal-ulang pindahkan video yang sudah di YouTube tapi belum tayang
                                           ke jadwal 5 video per hari (butuh izin youtube.force-ssl)
Kunci dibaca dari YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN. Jangan pernah dicetak atau disimpan di repository.
"""
import datetime as d, json, os, sys, time, urllib.error, urllib.parse, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rapikan import rapikan, kunci_youtube

CHANNEL = "UCd9zVL06SpMQ8pbXorwyQDw"  # Perjalanan Krempeng
TOKEN = os.environ.get("YT_TOKEN_URL", "https://oauth2.googleapis.com/token")
API = os.environ.get("YT_API_URL", "https://www.googleapis.com")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JADWAL = os.path.join(ROOT, "jadwal.json")
WIB = d.timezone(d.timedelta(hours=7))


class Gagal(Exception):
    pass


def minta(url, data=None, headers=None, method=None, coba=1):
    for n in range(1, coba + 1):
        try:
            r = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
            with urllib.request.urlopen(r, timeout=300) as x:
                return x.headers, x.read()
        except urllib.error.HTTPError as e:
            isi = e.read().decode(errors="replace")
            if e.code >= 500 and n < coba:
                time.sleep(5 * n)
                continue
            try:
                j = json.loads(isi)
                g = j.get("error")
                pesan = g.get("message") if isinstance(g, dict) else f"{g}: {j.get('error_description', '')}"
            except ValueError:
                pesan = "jawaban tidak dikenali"
            raise Gagal(f"Google menjawab {e.code}: {pesan}")
        except urllib.error.URLError as e:
            if n < coba:
                time.sleep(5 * n)
                continue
            raise Gagal(f"tidak bisa menghubungi Google: {e.reason}")


def masuk():
    kunci = {k: os.environ.get("YT_" + k.upper(), "").strip() for k in ("client_id", "client_secret", "refresh_token")}
    kosong = [k for k, v in kunci.items() if not v]
    if kosong:
        raise Gagal("kunci belum diisi: " + ", ".join("YT_" + k.upper() for k in kosong))
    _, b = minta(TOKEN, urllib.parse.urlencode({**kunci, "grant_type": "refresh_token"}).encode(), coba=3)
    return {"Authorization": "Bearer " + json.loads(b)["access_token"]}


def ambil(auth, jalur, **q):
    return json.loads(minta(f"{API}/youtube/v3/{jalur}?{urllib.parse.urlencode(q)}", headers=auth, coba=3)[1])


def cek_channel(auth):
    c = ambil(auth, "channels", part="snippet,contentDetails", mine="true").get("items") or []
    if not c or c[0]["id"] != CHANNEL:
        nama = c[0]["snippet"]["title"] if c else "tidak ada channel"
        raise Gagal(f"login masuk ke channel yang salah ({nama}). Ulangi izin dan pilih Perjalanan Krempeng.")
    return c[0]["contentDetails"]["relatedPlaylists"]["uploads"]


def judul_di_youtube(auth, playlist):
    ada, hal = {}, None
    while True:
        q = dict(part="snippet", playlistId=playlist, maxResults=50)
        if hal:
            q["pageToken"] = hal
        r = ambil(auth, "playlistItems", **q)
        for i in r.get("items", []):
            ada[i["snippet"]["title"].strip().lower()] = i["snippet"]["resourceId"]["videoId"]
        hal = r.get("nextPageToken")
        if not hal:
            return ada


def waktu(kunci):
    return d.datetime.strptime(kunci, "%Y-%m-%d_%H-%M").replace(tzinfo=WIB)


def simpan(j):
    with open(JADWAL + ".tmp", "w") as f:
        json.dump(j, f, ensure_ascii=False, indent=2)
    os.replace(JADWAL + ".tmp", JADWAL)


PER_HARI = 100  # paling banyak 100 upload per hari (WIB). Ini upload Private terjadwal; yang tayang 5 per hari.


def upload(auth, kunci, v, publik=False):
    berkas = os.path.join(ROOT, "video", os.path.basename(v["video"]))
    with open(berkas, "rb") as f:
        isi = f.read()
    meta = {
        "snippet": {"title": v["title"], "description": v["description"], "tags": v["tags"], "categoryId": "27",
                    "defaultLanguage": "id", "defaultAudioLanguage": "id"},
        "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": False,
                   "publishAt": waktu(kunci).astimezone(d.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")},
    }
    if publik:  # perintah upload-semua: langsung Public, tanpa jadwal
        meta["status"] = {"privacyStatus": "public", "selfDeclaredMadeForKids": False}
    h, _ = minta(f"{API}/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", json.dumps(meta).encode(),
                 {**auth, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4",
                  "X-Upload-Content-Length": str(len(isi))}, "POST", coba=3)
    # Isi video dikirim sekali saja, supaya gangguan jaringan tidak membuat video dobel.
    _, b = minta(h["Location"], isi, {**auth, "Content-Type": "video/mp4"}, "PUT")
    return json.loads(b)["id"]


STATUS_BISA_DIUBAH = ("privacyStatus", "publishAt", "license", "embeddable", "publicStatsViewable",
                     "selfDeclaredMadeForKids", "containsSyntheticMedia")


def pindah_tayang(auth, vid, kunci):
    """Ubah jam tayang satu video Private terjadwal. Mengembalikan False kalau video sudah tidak Private."""
    r = ambil(auth, "videos", part="status", id=vid).get("items") or []
    if not r:
        raise Gagal(f"video {vid} tidak ditemukan di YouTube")
    st = r[0]["status"]
    if st.get("privacyStatus") != "private" or not st.get("publishAt"):
        return False
    baru = {f: st[f] for f in STATUS_BISA_DIUBAH if f in st}
    baru["publishAt"] = waktu(kunci).astimezone(d.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    minta(f"{API}/youtube/v3/videos?part=status", json.dumps({"id": vid, "status": baru}).encode(),
          {**auth, "Content-Type": "application/json; charset=UTF-8"}, "PUT", coba=3)
    return True


def jadwal_ulang(auth, j):
    """Video yang tayang lebih dari 2 jam lagi dipindah ke slot 5 video per hari.
    Berhenti di kegagalan pertama; jadwal.json hanya mencatat yang benar-benar berhasil dipindah."""
    batas = d.datetime.now(WIB) + d.timedelta(hours=2)
    tetap = {k for k, v in j.items() if v.get("youtube") and waktu(k) <= batas}
    rencana = rapikan(j, tetap)
    tujuan = {id(v): k for k, v in rencana.items()}
    antre = sorted(((tujuan[id(v)], k, v) for k, v in j.items()
                    if v.get("youtube") and k not in tetap and tujuan[id(v)] != k))
    hasil, pindah = {}, 0
    for i, (kb, kl, v) in enumerate(antre):
        try:
            ok = pindah_tayang(auth, v["youtube"], kb)
        except Gagal as e:
            print(f"Berhenti di {v['title']}: {e}")
            if "insufficient" in str(e).lower() or "403" in str(e):
                print("Kunci YouTube belum punya izin mengubah video. Ikuti konektor/README.md bagian izin youtube.force-ssl.")
            for _, kl2, v2 in antre[i:]:
                hasil[id(v2)] = kl2
            break
        hasil[id(v)] = kb if ok else kl
        pindah += ok
        print(("Dipindah" if ok else "Dilewati (sudah tayang)") + f" {v['title']}: {kl} -> {kb if ok else kl}")
    # Susun ulang: video YouTube di jam yang berlaku di YouTube, sisanya dirapikan setelahnya.
    baru = {}
    for k, v in j.items():
        if v.get("youtube"):
            kk = hasil.get(id(v), k)
            while kk in baru:  # bentrok dengan video yang belum sempat dipindah: geser 1 menit di catatan
                t = waktu(kk) + d.timedelta(minutes=1)
                kk = t.strftime("%Y-%m-%d_%H-%M")
            baru[kk] = v
    for k, v in j.items():
        if not v.get("youtube"):
            baru[k + "_"] = v
    baru = rapikan(baru, kunci_youtube(baru))
    print(f"{pindah} video dipindah jam tayangnya.")
    return baru


BERHENTI = os.path.join(ROOT, "konektor", "BERHENTI.txt")


def upload_semua(auth, j, hari):
    """Permintaan pemilik channel (18 Des 2026): upload semua video yang belum di YouTube, langsung Public,
    sampai YouTube menolak. Begitu ditolak, tulis konektor/BERHENTI.txt dan jangan upload lagi di jadwal mana pun."""
    antre = [k for k in sorted(j) if not j[k].get("youtube")]
    print(f"Upload semua: {len(antre)} video, langsung Public.")
    for n, k in enumerate(antre, 1):
        if not os.path.exists(os.path.join(ROOT, "video", os.path.basename(j[k]["video"]))):
            print(f"Dilewati {k}: file video belum ada")
            continue
        try:
            j[k]["youtube"] = upload(auth, k, j[k], publik=True)
        except Gagal as e:
            alasan = f"{d.datetime.now(WIB):%Y-%m-%d %H:%M} WIB, setelah {n - 1} video: {e}"
            open(BERHENTI, "w").write("Upload dihentikan karena YouTube menolak.\n" + alasan + "\n"
                                      "Hapus file ini kalau mau upload dijalankan lagi.\n")
            print("YouTube menolak, upload dihentikan dan tidak dilanjutkan lagi:", alasan)
            return
        j[k]["diunggah"] = hari
        simpan(j)
        print(f"Public {n}/{len(antre)}: {j[k]['title']} https://www.youtube.com/watch?v={j[k]['youtube']}")
    print("Semua video sudah di YouTube.")


def upload_pagi(auth, j, hari, mulai):
    """Permintaan pemilik channel (18 Des 2026 malam): semua video pendek yang belum di YouTube
    dijadwalkan tayang besok pagi, mulai jam `mulai`, selang 1 menit (kunci jadwal tetap unik).
    Kena batas harian YouTube: berhenti, dicoba lagi di jadwal berikutnya. Video yang baru masuk
    setelah jam tayangnya lewat langsung Public. Penolakan lain: tulis BERHENTI.txt."""
    slot = waktu(mulai)
    antre = [k for k in sorted(j) if not j[k].get("youtube")]
    print(f"Upload pagi: {len(antre)} video, tayang mulai {slot:%Y-%m-%d %H:%M} WIB.")
    for n, k in enumerate(antre, 1):
        v = j[k]
        if not os.path.exists(os.path.join(ROOT, "video", os.path.basename(v["video"]))):
            print(f"Dilewati {k}: file video belum ada")
            continue
        sekarang = d.datetime.now(WIB)
        publik = slot < sekarang + d.timedelta(minutes=20)
        if publik:
            slot = sekarang.replace(second=0, microsecond=0) + d.timedelta(minutes=1)
        while slot.strftime("%Y-%m-%d_%H-%M") in j and slot.strftime("%Y-%m-%d_%H-%M") != k:
            slot += d.timedelta(minutes=1)
        kunci = slot.strftime("%Y-%m-%d_%H-%M")
        try:
            vid = upload(auth, kunci, v, publik=publik)
        except Gagal as e:
            if "Video Uploads per day" in str(e) or "exceeded the number of videos" in str(e):
                print(f"Batas harian YouTube tercapai setelah {n - 1} video. Sisanya dicoba lagi di jadwal berikutnya.")
                return
            alasan = f"{sekarang:%Y-%m-%d %H:%M} WIB, setelah {n - 1} video: {e}"
            open(BERHENTI, "w").write("Upload dihentikan karena YouTube menolak.\n" + alasan + "\n"
                                      "Hapus file ini kalau mau upload dijalankan lagi.\n")
            print("YouTube menolak, upload dihentikan:", alasan)
            return
        del j[k]
        v["youtube"], v["diunggah"] = vid, hari
        j[kunci] = v
        simpan(dict(sorted(j.items())))
        print(f"{'Public' if publik else 'Terjadwal ' + kunci} {n}/{len(antre)}: {v['title']} https://www.youtube.com/watch?v={vid}")
        slot += d.timedelta(minutes=1)
    print("Semua video sudah di YouTube.")


def periksa(auth, j):
    """Cuma membaca: status upload dan pemrosesan semua video di YouTube (Short dan video panjang)."""
    import collections, glob
    daftar = {v["youtube"]: v["title"] for v in j.values() if v.get("youtube")}
    for f in glob.glob(os.path.join(ROOT, "panjang", "*.json")) + glob.glob(os.path.join(ROOT, "dongeng", "*.json")):
        try:
            v = json.load(open(f))
        except Exception:
            continue
        if isinstance(v, dict) and v.get("youtube"):
            daftar[v["youtube"]] = v.get("title", f)
    ids, hitung, aneh, ketemu = list(daftar), collections.Counter(), [], set()
    for i in range(0, len(ids), 50):
        for it in ambil(auth, "videos", part="status,processingDetails", id=",".join(ids[i:i + 50])).get("items", []):
            ketemu.add(it["id"])
            st, pr = it.get("status", {}), it.get("processingDetails", {})
            kunci = (st.get("uploadStatus"), pr.get("processingStatus"))
            hitung[kunci] += 1
            if kunci != ("processed", "succeeded") or st.get("failureReason") or st.get("rejectionReason"):
                aneh.append(f"  {it['id']} {kunci} gagal={st.get('failureReason')} tolak={st.get('rejectionReason')} "
                            f"privasi={st.get('privacyStatus')} tayang={st.get('publishAt')} | {daftar[it['id']]}")
    print(f"Diperiksa {len(ids)} video, ditemukan di YouTube {len(ketemu)}.")
    for k, n in hitung.most_common():
        print(f"  upload={k[0]} proses={k[1]}: {n} video")
    hilang = [x for x in ids if x not in ketemu]
    if hilang:
        print(f"Tidak ditemukan (sudah dihapus atau tidak bisa dilihat): {len(hilang)}")
        for x in hilang:
            print(" ", x, daftar[x])
    print(f"Bermasalah atau belum selesai diproses: {len(aneh)}")
    print("\n".join(aneh))


def main():
    perintah = sys.argv[1] if len(sys.argv) > 1 else "cek"
    if perintah.startswith("upload") and os.path.exists(BERHENTI):
        print("Upload tidak dijalankan:", open(BERHENTI).read())
        return
    auth = masuk()
    ada = judul_di_youtube(auth, cek_channel(auth))
    j = json.load(open(JADWAL))
    hari = d.datetime.now(WIB).strftime("%Y-%m-%d")
    # Video yang sudah dimasukkan Zapier atau sesi lain cukup dicatat, tidak di-upload lagi.
    for v in j.values():
        if not v.get("youtube") and v["title"].strip().lower() in ada:
            v["youtube"] = ada[v["title"].strip().lower()]
            v["diunggah"] = hari
    batas = d.datetime.now(WIB) + d.timedelta(minutes=30)
    antre = [k for k in sorted(j) if not j[k].get("youtube") and waktu(k) > batas]
    print(f"Login berhasil: Perjalanan Krempeng. {len(antre)} video belum masuk YouTube.")
    if perintah == "cek":
        for k in antre:
            print(" ", k, j[k]["title"])
        return
    if perintah == "hapus":
        # Hapus satu video yang sudah tidak dipakai (misalnya upload lama yang macet). Video yang ada di jadwal ditolak.
        import glob
        vid = sys.argv[2]
        dipakai = {v.get("youtube") for v in j.values()}
        for f in glob.glob(os.path.join(ROOT, "panjang", "*.json")) + glob.glob(os.path.join(ROOT, "dongeng", "*.json")):
            try:
                dipakai.add(json.load(open(f)).get("youtube"))
            except Exception:
                pass
        if vid in dipakai:
            raise Gagal(f"{vid} masih dipakai di jadwal, tidak dihapus")
        it = ambil(auth, "videos", part="snippet,status", id=vid).get("items") or []
        if not it:
            raise Gagal(f"{vid} tidak ditemukan di channel")
        minta(f"{API}/youtube/v3/videos?id={vid}", None, auth, "DELETE")
        print(f"Dihapus {vid}: {it[0]['snippet']['title']} ({it[0]['status'].get('uploadStatus')})")
        return
    if perintah == "ulang":
        # Upload ulang satu video yang macet diproses YouTube, di slot jadwal yang sama. Yang macet tidak dihapus.
        lama = sys.argv[2]
        k = next(k for k, v in j.items() if v.get("youtube") == lama)
        baru = upload(auth, k, j[k])
        j[k]["youtube"], j[k]["diunggah"] = baru, hari
        simpan(j)
        print(f"Diupload ulang {k}: {baru} (yang macet {lama} belum dihapus) | {j[k]['title']}")
        return
    if perintah == "periksa":
        periksa(auth, j)
        return
    if perintah == "jadwal-ulang":
        simpan(jadwal_ulang(auth, j))
        return
    if perintah == "upload-pagi":
        upload_pagi(auth, j, hari, sys.argv[2])
        return
    if perintah == "upload-semua":
        upload_semua(auth, j, hari)
        return
    if perintah != "upload":
        raise Gagal("perintah hanya cek, periksa, upload, upload-pagi, upload-semua, atau jadwal-ulang")
    j = rapikan(j, kunci_youtube(j))
    antre = [k for k in sorted(j) if not j[k].get("youtube") and waktu(k) > batas]
    simpan(j)
    sudah = sum(v.get("diunggah") == hari for v in j.values())
    jatah = max(0, min(int(sys.argv[2]), PER_HARI - sudah))
    print(f"Hari ini sudah {sudah} dari {PER_HARI} video, jatah sekarang {jatah}.")
    for k in antre[:jatah]:
        if not os.path.exists(os.path.join(ROOT, "video", os.path.basename(j[k]["video"]))):
            print(f"Dilewati {k}: file video belum ada")
            continue
        try:
            j[k]["youtube"] = upload(auth, k, j[k])
        except Gagal as e:
            if "exceeded the number of videos" not in str(e) and "Video Uploads per day" not in str(e):
                raise
            print("Batas harian YouTube atau Google tercapai, sisanya dicoba lagi di jadwal berikutnya.")
            break
        j[k]["diunggah"] = hari
        simpan(j)
        print(f"Terjadwal {k}: {j[k]['title']} https://www.youtube.com/watch?v={j[k]['youtube']}")


if __name__ == "__main__":
    try:
        main()
    except Gagal as e:
        sys.exit(f"GAGAL: {e}")
