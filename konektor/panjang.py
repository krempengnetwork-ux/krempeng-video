"""Upload satu video panjang (horizontal) ke YouTube, terjadwal Public, lengkap dengan thumbnail.
  python3 konektor/panjang.py panjang/wifi-lemot.json
Data video di file json itu: title, description, tags, video, thumbnail, publishAt (opsional: categoryId, madeForKids).
Hasilnya (ID video) dicatat di file json yang sama, jadi video tidak pernah diupload dua kali.
Terpisah dari upload Shorts (youtube.py) dan tidak terpengaruh konektor/BERHENTI.txt.
"""
import datetime as d, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from youtube import API, Gagal, masuk, cek_channel, minta, ambil, STATUS_BISA_DIUBAH

p = sys.argv[1]
v = json.load(open(p))
folder = os.path.dirname(os.path.abspath(p))
auth = masuk()
cek_channel(auth)
print("Login berhasil: Perjalanan Krempeng.")
jam = d.datetime.fromisoformat(v["publishAt"]).astimezone(d.timezone.utc)
if not v.get("youtube"):
    if jam < d.datetime.now(d.timezone.utc) + d.timedelta(minutes=30):
        raise Gagal(f"jam tayang {v['publishAt']} sudah lewat atau terlalu dekat")
    isi = open(os.path.join(folder, v["video"]), "rb").read()
    meta = {"snippet": {"title": v["title"], "description": v["description"], "tags": v["tags"], "categoryId": str(v.get("categoryId", "27")),
                        "defaultLanguage": "id", "defaultAudioLanguage": "id"},
            "status": {"privacyStatus": "private", "publishAt": jam.strftime("%Y-%m-%dT%H:%M:%SZ"),
                       "selfDeclaredMadeForKids": bool(v.get("madeForKids", False))}}
    h, _ = minta(f"{API}/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", json.dumps(meta).encode(),
                 {**auth, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4",
                  "X-Upload-Content-Length": str(len(isi))}, "POST", coba=3)
    _, b = minta(h["Location"], isi, {**auth, "Content-Type": "video/mp4"}, "PUT")
    v["youtube"] = json.loads(b)["id"]
    v["mfk_ok"] = bool(v.get("madeForKids", False))
    json.dump(v, open(p, "w"), ensure_ascii=False, indent=1)
    print(f"Terupload, tayang Public {v['publishAt']}: https://www.youtube.com/watch?v={v['youtube']}")
if v.get("thumbnail") and not v.get("thumbnail_ok"):
    try:
        gambar = open(os.path.join(folder, v["thumbnail"]), "rb").read()
        minta(f"{API}/upload/youtube/v3/thumbnails/set?videoId={v['youtube']}", gambar,
              {**auth, "Content-Type": "image/jpeg" if v["thumbnail"].lower().endswith((".jpg", ".jpeg")) else "image/png"}, "POST", coba=3)
        v["thumbnail_ok"] = True
        print("Thumbnail terpasang.")
    except Gagal as e:
        v["thumbnail_gagal"] = str(e)
        print("Thumbnail gagal dipasang (videonya tetap aman):", e)
    json.dump(v, open(p, "w"), ensure_ascii=False, indent=1)

# Label "dibuat untuk anak-anak" disamakan dengan file json (berlaku juga untuk video yang sudah terupload).
mau = bool(v.get("madeForKids", False))
if v.get("youtube") and v.get("mfk_ok") is not mau:
    try:
        r = ambil(auth, "videos", part="status", id=v["youtube"]).get("items") or []
        if not r:
            raise Gagal("video tidak ditemukan")
        st = r[0]["status"]
        baru = {f: st[f] for f in STATUS_BISA_DIUBAH if f in st}
        baru["selfDeclaredMadeForKids"] = mau
        minta(f"{API}/youtube/v3/videos?part=status", json.dumps({"id": v["youtube"], "status": baru}).encode(),
              {**auth, "Content-Type": "application/json; charset=UTF-8"}, "PUT", coba=3)
        v["mfk_ok"] = mau
        v.pop("mfk_gagal", None)
        print("Label anak-anak diatur:", "untuk anak-anak" if mau else "bukan untuk anak-anak (semua umur)")
    except Gagal as e:
        v["mfk_gagal"] = str(e)
        print("Label anak-anak gagal diubah (videonya tetap aman):", e)
    json.dump(v, open(p, "w"), ensure_ascii=False, indent=1)
