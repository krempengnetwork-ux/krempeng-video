"""Konektor Facebook buatan sendiri untuk Perjalanan Krempeng dan Arsip Dongeng Nusantara. Tanpa pustaka tambahan.
  python3 facebook.py masuk       tukar FB_USER_TOKEN jadi kunci Halaman yang tidak kedaluwarsa, lalu simpan ke Secrets
  python3 facebook.py cek         cek login Halaman dan daftar video yang belum dikirim
  python3 facebook.py pendek N    kirim N video pendek berikutnya sebagai Reels (yang sudah tayang di YouTube)
  python3 facebook.py dongeng     kirim episode Arsip Dongeng yang jadwalnya hari ini atau ke depan (dijadwalkan jam tayangnya)
Video, judul, dan deskripsi cuma DIBACA (jadwal.json dan dongeng/). Yang ditulis hanya facebook/facebook.json.
Facebook mengambil video sendiri dari link publik GitHub, jadi file video tidak lewat konektor ini.
Kunci tidak pernah dicetak atau disimpan di file.
"""
import datetime, json, os, subprocess, sys, time, urllib.error, urllib.parse, urllib.request

VER = os.environ.get("FB_VERSI", "v21.0")
GRAPH = os.environ.get("FB_API_URL", "https://graph.facebook.com") + "/" + VER
GRAPH_VIDEO = os.environ.get("FB_VIDEO_URL", "https://graph-video.facebook.com") + "/" + VER
RUPLOAD = os.environ.get("FB_RUPLOAD_URL", "https://rupload.facebook.com") + "/video-upload/" + VER
SUMBER = "https://raw.githubusercontent.com/krempengnetwork-ux/krempeng-video/main/"
JADWAL = os.environ.get("FB_JADWAL_URL", SUMBER + "jadwal.json")
DONGENG = os.environ.get("FB_DONGENG_URL", SUMBER + "dongeng/jadwal-dongeng.json")
CATATAN = os.path.join(os.path.dirname(os.path.abspath(__file__)), "facebook.json")
WIB = datetime.timezone(datetime.timedelta(hours=7))
PAKET = 5          # paling banyak per jalan; Facebook menandai kiriman beruntun sebagai spam
JEDA = float(os.environ.get("FB_JEDA", "20"))


class Gagal(Exception):
    pass


def env(nama):
    v = os.environ.get(nama, "").strip()
    if not v:
        raise Gagal(f"{nama} belum diisi")
    return v


def samarkan(*nilai):
    if os.environ.get("GITHUB_ACTIONS"):
        for v in nilai:
            print(f"::add-mask::{v}", flush=True)


def buka(url, data=None, headers=None, method=None, coba=1):
    """Pesan error tidak memuat alamat, karena alamatnya bisa berisi kunci."""
    for n in range(1, coba + 1):
        try:
            r = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
            with urllib.request.urlopen(r, timeout=600) as x:
                return x.status, x.read()
        except urllib.error.HTTPError as e:
            if e.code >= 500 and n < coba:
                time.sleep(5 * n)
                continue
            return e.code, e.read()
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            if n < coba:
                time.sleep(5 * n)
                continue
            raise Gagal(f"koneksi gagal: {getattr(e, 'reason', e)}")


def jawab(status, b):
    try:
        j = json.loads(b)
    except ValueError:
        raise Gagal(f"jawaban Facebook tidak dikenali (HTTP {status})")
    if isinstance(j, dict) and j.get("error"):
        e = j["error"]
        kode = e.get("code")
        if kode == 190:
            raise Gagal("login Halaman tidak berlaku. Ulangi langkah masuk (lihat README).")
        if kode in (10, 200, 3, 100) and "permission" in str(e.get("message", "")).lower():
            raise Gagal("izin kurang. Pastikan token punya pages_manage_posts, pages_read_engagement, "
                        "pages_show_list, dan publish_video.")
        if kode in (4, 17, 32, 368):
            raise Gagal("Facebook membatasi kiriman sementara. Lanjutkan nanti.")
        raise Gagal(f"Facebook menolak: {kode} {e.get('message', '')}")
    return j


def get(alamat, **isi):
    return jawab(*buka(alamat + "?" + urllib.parse.urlencode(isi), coba=3))


def post(alamat, coba=1, headers=None, **isi):
    return jawab(*buka(alamat, urllib.parse.urlencode(isi).encode(),
                       {"Content-Type": "application/x-www-form-urlencoded", **(headers or {})}, "POST", coba))


def simpan_kunci(nilai):
    env("GH_TOKEN")
    r = subprocess.run(["gh", "secret", "set", "FB_PAGE_TOKEN", "--repo", env("GITHUB_REPOSITORY")],
                       input=nilai, text=True, capture_output=True)
    if r.returncode:
        raise Gagal("tidak bisa menyimpan kunci ke Secrets. Cek GH_PAT: harus punya izin Secrets Read and write "
                    "untuk repository ini dan belum kedaluwarsa.")


def masuk():
    """Token pengguna (sejam) -> token pengguna jangka panjang -> token Halaman yang tidak kedaluwarsa."""
    pendek = env("FB_USER_TOKEN")
    samarkan(pendek)
    j = get(f"{GRAPH}/oauth/access_token", grant_type="fb_exchange_token", client_id=env("FB_APP_ID"),
            client_secret=env("FB_APP_SECRET"), fb_exchange_token=pendek)
    panjang = j.get("access_token") or ""
    if not panjang:
        raise Gagal("Facebook tidak memberi token jangka panjang")
    samarkan(panjang)
    halaman = get(f"{GRAPH}/me/accounts", access_token=panjang, fields="id,name,access_token,tasks").get("data") or []
    cocok = [h for h in halaman if h.get("id") == env("FB_PAGE_ID")]
    if not cocok:
        nama = ", ".join(f"{h.get('name')} ({h.get('id')})" for h in halaman) or "tidak ada"
        raise Gagal(f"Halaman FB_PAGE_ID tidak ditemukan di akun ini. Halaman yang bisa dikelola: {nama}")
    h = cocok[0]
    samarkan(h["access_token"])
    if "CREATE_CONTENT" not in (h.get("tasks") or []):
        raise Gagal("akun ini tidak punya izin membuat konten di Halaman tersebut")
    simpan_kunci(h["access_token"])
    print(f"Berhasil: kunci Halaman \"{h.get('name')}\" tersimpan di Secrets FB_PAGE_TOKEN. Hapus FB_USER_TOKEN.")


def token():
    t = env("FB_PAGE_TOKEN")
    samarkan(t)
    return t


def cek_halaman(t):
    h = get(f"{GRAPH}/{env('FB_PAGE_ID')}", fields="id,name", access_token=t)
    if h.get("id") != env("FB_PAGE_ID"):
        raise Gagal("token ini bukan untuk Halaman FB_PAGE_ID")
    return h


def baca_catatan():
    if not os.path.exists(CATATAN):
        return {"pendek": {}, "dongeng": {}}
    with open(CATATAN) as f:
        c = json.load(f)
    c.setdefault("pendek", {}); c.setdefault("dongeng", {})
    return c


def simpan_catatan(c):
    with open(CATATAN + ".tmp", "w") as f:
        json.dump(c, f, ensure_ascii=False, indent=2)
    os.replace(CATATAN + ".tmp", CATATAN)


def ambil_json(url, wajib=True):
    s, b = buka(url, coba=3)
    if s == 404 and not wajib:
        return {}
    if s != 200:
        raise Gagal(f"{url.split('/')[-1]} tidak bisa dibuka (HTTP {s})")
    return json.loads(b)


def link_hidup(url):
    s, _ = buka(url, method="HEAD", coba=2)
    return s == 200


def antrean_pendek(catatan):
    """Video pendek yang sudah ada di YouTube, urut sesuai jadwal, yang belum dikirim ke Facebook."""
    j = ambil_json(JADWAL)
    return [(k, v) for k, v in sorted(j.items()) if v.get("youtube") and k not in catatan["pendek"]]


def kirim_reel(t, v):
    pid = env("FB_PAGE_ID")
    mulai = post(f"{GRAPH}/{pid}/video_reels", upload_phase="start", access_token=t, coba=2)
    vid = mulai.get("video_id")
    if not vid:
        raise Gagal("Facebook tidak memberi ID video")
    hasil = jawab(*buka(f"{RUPLOAD}/{vid}", b"", {"Authorization": "OAuth " + t, "file_url": v["video"]}, "POST", 2))
    if not hasil.get("success"):
        raise Gagal("Facebook gagal mengambil file video")
    post(f"{GRAPH}/{pid}/video_reels", upload_phase="finish", video_id=vid, video_state="PUBLISHED",
         description=v["description"], title=v["title"], access_token=t, coba=2)
    return vid


def status_video(t, vid):
    s = get(f"{GRAPH}/{vid}", fields="status", access_token=t).get("status") or {}
    return s.get("video_status") or "?"


def pendek(n):
    t = token(); cek_halaman(t)
    catatan = baca_catatan()
    daftar = antrean_pendek(catatan)[:min(n, PAKET)]
    if not daftar:
        print("Tidak ada video pendek baru untuk Facebook."); return
    for i, (k, v) in enumerate(daftar):
        if not link_hidup(v["video"]):
            print(f"Lewati {k}: link video tidak bisa dibuka"); continue
        if i: time.sleep(JEDA)
        vid = kirim_reel(t, v)
        catatan["pendek"][k] = {"judul": v["title"], "facebook": vid, "dikirim": datetime.datetime.now(WIB).isoformat(timespec="minutes"),
                                "status": status_video(t, vid)}
        simpan_catatan(catatan)
        print(f"Terkirim {k}: {v['title']} (ID {vid})")


def dongeng():
    t = token(); cek_halaman(t)
    catatan = baca_catatan()
    j = ambil_json(DONGENG, wajib=False)
    sekarang = datetime.datetime.now(WIB)
    for tgl, v in sorted(j.items()):
        if tgl in catatan["dongeng"]:
            continue
        jam = datetime.datetime.fromisoformat(f"{tgl}T{v.get('jam', '07:00')}:00+07:00")
        if jam.date() < sekarang.date():
            continue  # tanggalnya lewat; tidak dikirim mundur
        if not link_hidup(v["video"]):
            print(f"Lewati {tgl}: link video tidak bisa dibuka"); continue
        isi = dict(file_url=v["video"], title=v["title"], description=v["description"], access_token=t)
        selisih = (jam - sekarang).total_seconds()
        if selisih > 15 * 60:  # Facebook menerima jadwal 10 menit sampai 30 hari ke depan
            if selisih > 29 * 86400:
                continue
            isi.update(published="false", scheduled_publish_time=str(int(jam.timestamp())))
        h = post(f"{GRAPH_VIDEO}/{env('FB_PAGE_ID')}/videos", coba=2, **isi)
        catatan["dongeng"][tgl] = {"episode": v.get("episode"), "judul": v["title"], "facebook": h.get("id"),
                                   "tayang": jam.isoformat(timespec="minutes"),
                                   "cara": "dijadwalkan" if "scheduled_publish_time" in isi else "langsung"}
        simpan_catatan(catatan)
        print(f"Episode {v.get('episode')} {'dijadwalkan' if 'scheduled_publish_time' in isi else 'terkirim'}: {v['title']}")


def cek():
    t = token(); h = cek_halaman(t)
    catatan = baca_catatan()
    print(f"Login OK: Halaman \"{h['name']}\"")
    print(f"Video pendek belum dikirim: {len(antrean_pendek(catatan))}")
    j = ambil_json(DONGENG, wajib=False)
    print(f"Episode dongeng terjadwal belum dikirim: {len([x for x in j if x not in catatan['dongeng']])}")


def main():
    perintah = (sys.argv[1] if len(sys.argv) > 1 else "cek").strip()
    n = int(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2].strip().isdigit() else 1
    try:
        {"masuk": masuk, "cek": cek, "dongeng": dongeng, "pendek": lambda: pendek(n)}[perintah]()
    except KeyError:
        print(f"Perintah tidak dikenal: {perintah}"); sys.exit(2)
    except Gagal as e:
        print(f"GAGAL: {e}"); sys.exit(1)


if __name__ == "__main__":
    main()
