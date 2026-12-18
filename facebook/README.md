# Konektor Facebook

Konektor Facebook untuk Halaman Facebook channel. Terpisah dari konektor YouTube dan TikTok: semua filenya ada di folder `facebook/` ini dan workflow `.github/workflows/facebook.yml`. Video dan jadwal YouTube cuma dibaca, tidak pernah diubah.

- **Video pendek** Perjalanan Krempeng dikirim sebagai **Reels**, hanya yang sudah tayang di YouTube, urut sesuai jadwal, 1 per hari jam 08.13 WIB.
- **Episode Arsip Dongeng Nusantara** dari `dongeng/jadwal-dongeng.json` dikirim jam 06.13 WIB dan dijadwalkan Facebook tayang **tepat jam 07.00 WIB** di tanggalnya.
- Facebook mengambil video sendiri dari link GitHub, jadi file video tidak lewat konektor ini.

## 1. Aplikasi Meta
1. Buka https://developers.facebook.com, login dengan akun yang mengelola Halaman, lalu **My Apps > Create App**.
2. Nama aplikasi: `krempeng-upload`. Pilih use case **Manage everything on your Page** (atau tipe **Business**).
3. Di **App settings > Basic**: catat **App ID** dan **App Secret**. Isi **Privacy Policy URL** dengan https://github.com/krempengnetwork-ux/krempeng-video/blob/main/facebook/PRIVASI.md, lalu **Save**.
4. Buka **Tools > Graph API Explorer**. Pilih aplikasi `krempeng-upload`, klik **Get User Access Token**, centang izin:
   `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `publish_video` (tambahkan `business_management` kalau Halaman ada di Business Portfolio).
   Klik **Generate Access Token**, login, pilih Halaman channel, izinkan. Salin token yang muncul.
5. **Page ID**: di Graph API Explorer jalankan `me/accounts`, salin `id` Halaman channel.

## 2. Kunci di GitHub
Di repository krempeng-video: **Settings > Secrets and variables > Actions** (https://github.com/krempengnetwork-ux/krempeng-video/settings/secrets/actions).

Tab **Variables**:
| Nama | Isi |
|---|---|
| `FB_APP_ID` | App ID |
| `FB_PAGE_ID` | Page ID |

Tab **Secrets**:
| Nama | Isi |
|---|---|
| `FB_APP_SECRET` | App Secret |
| `FB_USER_TOKEN` | token dari Graph API Explorer (berlaku sekitar 1 jam) |
| `FB_GH_PAT` | fine-grained token GitHub, hanya untuk repository krempeng-video, izin **Secrets: Read and write** |

## 3. Login (sekali saja)
1. Segera setelah menyimpan `FB_USER_TOKEN`: **Actions > Kirim ke Facebook > Run workflow**, pilih `masuk`.
2. Konektor menukarnya jadi kunci Halaman yang tidak kedaluwarsa dan menyimpannya sebagai Secret `FB_PAGE_TOKEN`.
3. Setelah berhasil, hapus Secret `FB_USER_TOKEN`.

Kunci Halaman berhenti berlaku kalau password Facebook diganti, izin aplikasi dicabut, atau akun tidak lagi mengelola Halaman. Ulangi langkah 1 dan 3.

## 4. Pakai
1. Jalankan `cek`.
2. Jalankan `pendek` dengan jumlah `1`. Buka Halaman dari akun lain (atau jendela penyamaran): Reels harus kelihatan publik.
   Kalau cuma kelihatan oleh kamu, ubah aplikasi Meta dari **Development** ke **Live** (butuh Privacy Policy URL dari langkah 1.3).
3. Kalau sudah benar, nyalakan otomatis: tambahkan Variable `FB_OTOMATIS` berisi `ya`.

## Catatan kiriman
`facebook/facebook.json` mencatat video yang sudah dikirim supaya tidak dobel. Untuk mengirim ulang satu video, hapus entrinya.
Episode dongeng yang tanggalnya sudah lewat tidak dikirim mundur.
