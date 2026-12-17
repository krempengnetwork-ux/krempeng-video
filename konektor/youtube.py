"""Konektor YouTube buatan sendiri untuk Perjalanan Krempeng. Tanpa pustaka tambahan.
  python3 konektor/youtube.py cek          cek login, channel, dan stok yang belum masuk YouTube
  python3 konektor/youtube.py upload N     jadwalkan N video berikutnya dari jadwal.json
Kunci dibaca dari YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN. Jangan pernah dicetak atau disimpan di repository.
"""
import datetime as d, json, os, sys, time, urllib.error, urllib.parse, urllib.request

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


PER_HARI = 100  # permintaan pemilik channel: paling banyak 100 upload per hari (WIB)


def upload(auth, kunci, v):
    berkas = os.path.join(ROOT, "video", os.path.basename(v["video"]))
    with open(berkas, "rb") as f:
        isi = f.read()
    meta = {
        "snippet": {"title": v["title"], "description": v["description"], "tags": v["tags"], "categoryId": "27",
                    "defaultLanguage": "id", "defaultAudioLanguage": "id"},
        "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": False,
                   "publishAt": waktu(kunci).astimezone(d.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")},
    }
    h, _ = minta(f"{API}/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", json.dumps(meta).encode(),
                 {**auth, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4",
                  "X-Upload-Content-Length": str(len(isi))}, "POST", coba=3)
    # Isi video dikirim sekali saja, supaya gangguan jaringan tidak membuat video dobel.
    _, b = minta(h["Location"], isi, {**auth, "Content-Type": "video/mp4"}, "PUT")
    return json.loads(b)["id"]


def main():
    perintah = sys.argv[1] if len(sys.argv) > 1 else "cek"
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
    if perintah != "upload":
        raise Gagal("perintah hanya cek atau upload")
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
