# Panduan bikin video harian

Channel: Perjalanan Krempeng (YouTube). Topik: jaringan komputer buat pemula, bahasa santai (lo, nggak).
Begitu `jadwal.json` di-push ke main, GitHub Actions (`konektor/youtube.py`) langsung memasukkan semua video baru ke YouTube sebagai Private dengan jam tayang. Tiap hari 5 video jadi Public otomatis jam 08.00, 08.30, 09.00, 09.30, 10.00 WIB. Karena langsung masuk, video harus sudah benar sebelum di-push. File video dan entri jadwalnya harus ada di commit yang sama. Entri yang punya `youtube` sudah ada di YouTube; jangan diubah.
Apa pun yang masuk `jadwal.json` di branch main akan tayang tanpa dicek orang lagi. Lebih baik sedikit daripada salah.

## Langkah
1. `bash kode/siapkan.sh`, lalu `python3 kode/jadwalkan.py status`.
2. Bikin stok ke depan, sebanyak yang bisa dikerjakan dengan baik dalam satu sesi, sampai stok 70 video (lihat `status`). Jangan berhenti hanya karena besok sudah penuh; `jadwalkan.py tambah` otomatis memakai slot kosong paling awal.
3. Pilih topik yang belum ada di daftar judul. Ide di bawah.
4. Tambah naskah di akhir `kode/naskah.py` dengan `N.update({'NN':[[kalimat, kalimat], ...]})`: 5 adegan, tiap adegan 2 kalimat pendek. Total 32-50 detik. Adegan terakhir selalu ditutup 'Follow, buat kasus berikutnya.'
5. Bikin `kode/vNN.js` berisi `const V=[[warna,(t,q)=>{...}], ...]`, satu entri per adegan. `t` detik dalam adegan, `q[i]` waktu mulai kalimat ke-i. Contoh: v04.js sampai v09.js. Fungsi gambar ada di core.js.
6. `python3 kode/buat.py fonem NN`. Huruf e: ə seperti "benar", ɛ seperti "bebek". Kalau salah, tambah pasangan di daftar F dalam buat.py.
7. `python3 kode/buat.py cek NN`, lalu LIHAT gambar `kode/kerja/cekNN.jpg` dan baca transkripnya.
8. `python3 kode/buat.py render NN`, lalu `python3 kode/jadwalkan.py tambah NN info.json`.
9. Commit dan push ke main. Cek semua link video di jadwal.json bisa dibuka (HTTP 200).

## Ejaan narasi
waifai, i-pe ditulis "ai pi", HP "ha pe", DNS "de en es", TV "ti fi", CCTV "si si ti fi", switch "swic", access point "akses poin", provider "provaider", gigahertz "giga hers", VLAN "vilan", byte "bait", download "daunlod". Angka ditulis huruf.

## Tata letak (1080x1920)
- Teks mulai x=80, jangan lewat x=1000. Judul 2 baris: ukuran 92 muat sekitar 17 huruf per baris, 108 sekitar 15.
- Isi di antara y=200 dan y=1500, sisanya ketutup tombol aplikasi. Logo ada di kanan atas (y 80-180).
- Teks tidak boleh kepotong, ketumpuk, atau ketutup gambar.

## Judul, deskripsi, hashtag
- Semuanya wajib beda dari video lain; `jadwalkan.py tambah` menolak yang mirip. Kalau ditolak, tulis ulang, jangan cuma ganti satu kata.
- Judul: 35-70 huruf, kata kunci utama di depan, sebut masalah atau manfaat nyata. Jangan menjanjikan hal yang tidak dijawab di video, jangan huruf besar semua. Variasikan bentuknya: pertanyaan, perbandingan, kesalahan umum, langkah, angka.
- intro: 2-3 kalimat yang merangkum jawaban video, pakai kata yang biasa diketik orang saat mencari.
- ajakan: pertanyaan khusus topik itu supaya orang mau komentar. Jangan pakai kalimat yang sama berulang.
- hashtags: 3-5, dari yang paling spesifik ke umum, misalnya #DHCP #IPAddress #BelajarJaringan. Harus sesuai isi. Jangan pakai #viral, #fyp, atau merek yang tidak dibahas. Paling banyak 2 hashtag sama dengan video lain.

## Syarat masuk jadwal
- Fakta teknis benar. Kalau ragu, cari sumber resmi atau ganti topik. Pakai "biasanya" atau "bisa jadi" kalau tidak selalu berlaku.
- Tidak ada topik menembus, menyadap, atau memakai jaringan orang lain, tidak ada cara melewati blokir, tidak ada pekerjaan listrik.
- Tidak ada merek yang dijelekkan, harga, berita, orang sungguhan, atau klaim pengalaman pribadi pemilik channel.
- IP contoh: 192.168.1.x untuk lokal, 203.0.113.x untuk publik.
- Topik dan susunan gambar tidak mengulang video sebelumnya. Variasikan pembuka dan bentuk adegan.
- Kalau satu video gagal dicek, jangan dijadwalkan.

## Ide topik
DHCP; subnet mask; gateway; ping dan latency; jitter dan packet loss buat game; channel WiFi; kabel Cat5e vs Cat6; kabel straight dan cross; PoE; MAC address; NAT; port; firewall; bedanya modem dan router; mesh vs extender; WiFi 5 vs WiFi 6; SSID; WPA2 vs WPA3; ganti password WiFi yang kuat; jaringan tamu; QoS; traceroute; ipconfig; flush DNS; IP conflict; IPv4 vs IPv6; topologi star; LAN, MAN, WAN; bandwidth vs throughput; upload vs download; speedtest yang benar; server dan client; HTTP vs HTTPS; cloud; update firmware router; ganti password admin router; nama WiFi yang aman; patch panel; crimping RJ45 urutan T568B; switch managed vs unmanaged; loop di switch; CCTV IP; NAS; fiber vs tembaga; ONT; bridge mode; IP statis vs dinamis. Tambahan: apa itu hotspot; tethering; WiFi Direct; beda 2.4 GHz channel 1, 6, 11; lebar channel 20/40/80 MHz; beamforming; MU-MIMO; roaming WiFi; dBm dan kekuatan sinyal; UTP vs STP; panjang maksimal kabel LAN; RJ45 vs RJ11; UPS buat router; apa itu ISP; IXP; CDN; proxy buat cache; load balancing dua internet; failover; PPPoE; CGNAT; port forwarding dan risikonya; UPnP; DMZ; ARP; TCP vs UDP; model OSI singkat; SSH vs Telnet; SNMP; syslog; backup konfigurasi router; dokumentasi jaringan; label kabel; topologi warnet, kos, dan toko; smart TV pakai kabel atau WiFi; game online pakai kabel.
