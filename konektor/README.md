# Kunci konektor YouTube

Catatan ini cuma menjelaskan kunci mana yang diambil dari mana. **Jangan pernah menulis isi kuncinya di sini**, karena repository ini Public.

| Nama di GitHub | Ambil dari | Ciri-ciri | Rahasia? |
|---|---|---|---|
| `YT_CLIENT_ID` | Google Cloud > Clients > nama aplikasi | angka di depan, berakhir `.apps.googleusercontent.com` | Tidak |
| `YT_CLIENT_SECRET` | Google Cloud > Clients > Client secrets > Add secret | diawali `GOCSPX-` | **Ya** |
| `YT_REFRESH_TOKEN` | OAuth Playground > Step 2 > kotak Refresh token | diawali `1//` | **Ya** |

Yang **tidak** dipakai: Authorization code (diawali `4/`) dan Access token (diawali `ya29.`).

## Kalau perlu bikin lagi

1. [Google Cloud > Clients](https://console.cloud.google.com/auth/clients): pakai akun Google pemilik Perjalanan Krempeng. Tekan ikon salin, jangan diblok manual.
2. [OAuth Playground](https://developers.google.com/oauthplayground): ikon gerigi > Use your own OAuth credentials > isi Client ID dan Secret. Scope:
   `https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/youtube.force-ssl`

   `youtube.force-ssl` dibutuhkan perintah `jadwal-ulang` untuk mengubah jam tayang video yang sudah terjadwal. Tanpa itu, upload tetap jalan, tapi video yang sudah di YouTube tidak bisa dipindah.
3. Authorize APIs > pilih Perjalanan Krempeng > Exchange authorization code for tokens (sekali saja) > salin Refresh token.
4. [GitHub > Secrets](https://github.com/krempengnetwork-ux/krempeng-video/settings/secrets/actions): ikon pensil > tempel > Update secret.

## Arti error

- `invalid_client`: `YT_CLIENT_SECRET` atau `YT_CLIENT_ID` salah, terpotong, atau kebawa tulisan lain.
- `invalid_grant`: `YT_REFRESH_TOKEN` salah atau izinnya sudah dicabut. Ulangi langkah 2 dan 3.
- `login masuk ke channel yang salah`: ulangi langkah 3 dan pilih Perjalanan Krempeng.

Kalau kunci pernah tampil di screenshot atau chat: bikin Secret baru, simpan di GitHub, lalu hapus Secret lama di Google Cloud.
