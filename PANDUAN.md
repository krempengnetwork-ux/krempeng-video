# Panduan bikin video harian

Channel: Perjalanan Krempeng (YouTube). Topik: jaringan komputer buat pemula, bahasa santai (lo, nggak).
Video yang sudah dijadwalkan disimpan di GitHub dulu. GitHub Actions (`konektor/youtube.py`) memasukkannya ke YouTube sebagai Private dengan jam tayang, langsung tiap ada push `jadwal.json`, plus cadangan jam 10.17, 13.47, 15.17, dan 22.47 WIB. **Yang tayang 5 video per hari, bareng jam 07.00 WIB** (permintaan pemilik channel, 21 Des 2026; `konektor/rapikan.py` merapikan jadwal otomatis). Tiap push `jadwal.json` langsung menjalankan upload, jadi video masuk YouTube begitu selesai.

## Kenapa tiap video harus beda (wajib dibaca)
Aturan spam YouTube menyebut contoh pelanggaran: channel dengan musik latar yang sama persis dan gambar AI berulang di banyak video, tiap video membacakan naskah AI. Aturan monetisasi juga menolak channel yang isinya banyak konten template yang mirip-mirip. Sampai video 429, semua video memakai musik, suara, struktur 5 adegan, dan kalimat penutup yang sama. Itu yang harus berhenti. Dengan 5 video tayang per hari, aturan di bawah makin penting: lima video di hari yang sama wajib beda topik dan bentuk.
- Satu video bagus lebih berharga dari sepuluh yang mirip. Jangan mengejar jumlah.
- Musik sekarang otomatis beda per nomor video (`buat.py`). Jangan dikembalikan ke satu musik.
- Struktur: 3 sampai 7 adegan, panjang 25 sampai 58 detik, sesuai kebutuhan topik. Jangan selalu 5 adegan dan 2 kalimat.
- Kalimat penutup bebas dan harus nyambung dengan topik. Jangan pakai kalimat penutup yang sama dengan video lain.
- Variasikan bentuk: demo langkah di layar, perbandingan dua hal, mitos vs fakta, kasus lalu solusi, kuis singkat, peta konsep. Jangan dua video berurutan di jadwal punya bentuk yang sama.
- Gaya gambar boleh tetap dikenali (logo, warna utama), tapi tata letak dan pembuka tiap video harus berbeda.
- Tes sebelum jadwal: kalau judul video ini ditukar dengan video lain dan tidak ada yang sadar, video ini belum cukup beda. Ubah atau batalkan.

## Bahan dari pemilik channel
Kalau folder `dari-pemilik/` berisi catatan, cerita kasus, atau rekaman suara dari pemilik channel, utamakan itu: bikin video dari kasus nyatanya, dan sebut sebagai cerita pemilik channel hanya kalau memang tertulis di catatannya. Jangan mengarang pengalaman pribadi pemilik channel. Karena masuk otomatis tanpa dicek lagi, video harus sudah benar sebelum di-push. File video dan entri jadwalnya harus ada di commit yang sama. Entri yang punya `youtube` sudah ada di YouTube; jangan diubah. Isi `youtube` dan `diunggah` diurus konektor.
Apa pun yang masuk `jadwal.json` di branch main akan tayang tanpa dicek orang lagi. Lebih baik sedikit daripada salah.

## Langkah
1. `bash kode/siapkan.sh`, lalu `python3 kode/jadwalkan.py status`.
2. Bikin stok ke depan, sebanyak yang bisa dikerjakan dengan baik dalam satu sesi. Stok tidak dibatasi. Berhenti kalau ide yang layak habis, bukan karena jadwal sudah panjang; `jadwalkan.py tambah` otomatis memakai slot kosong paling awal.
3. Cari dulu perkembangan terbaru di web, lalu pilih topik yang belum ada di daftar judul. Aturannya di "Materi harus mengikuti zaman".
4. Tambah naskah di akhir `kode/naskah.py` dengan `N.update({'NN':[[kalimat, ...], ...]})`: 3-7 adegan, 1-3 kalimat pendek per adegan. Total 25-58 detik. Penutup harus khusus topik itu, bukan kalimat yang sama dengan video lain (lihat bagian "Kenapa tiap video harus beda").
5. Bikin `kode/vNN.js` berisi `const V=[[warna,(t,q)=>{...}], ...]`, satu entri per adegan. `t` detik dalam adegan, `q[i]` waktu mulai kalimat ke-i. Contoh: v04.js sampai v09.js. Fungsi gambar ada di core.js.
6. Baca ulang naskahnya: kalimat pendek, satu ide per kalimat, enak diucapkan.
7. `python3 kode/buat.py cek NN`, lalu LIHAT gambar `kode/kerja/cekNN.jpg` dan baca transkripnya.
8. `python3 kode/buat.py render NN`, lalu `python3 kode/jadwalkan.py tambah NN info.json`.
9. Commit dan push ke main. Cek semua link video di jadwal.json bisa dibuka (HTTP 200).

## Materi harus mengikuti zaman
Permintaan pemilik channel: gaya gambar, suara, dan format TETAP seperti sekarang; yang harus selalu baru adalah materinya.
- Di awal sesi, cari di web 3-5 kali dengan bulan dan tahun berjalan: WiFi dan router, internet rumah di Indonesia, keamanan dan penipuan online, sistem operasi HP dan laptop, serta teknologi kantor dan cloud. Utamakan badan standar, regulator, pembuat sistem operasi, dan media teknologi dari 6 bulan terakhir.
- Minimal separuh video baru membahas hal yang sedang berubah atau ramai sekarang. Sisanya boleh konsep dasar, asal contohnya, alatnya, dan sarannya sesuai kondisi sekarang (misalnya menu HP versi baru, WPA3, WiFi 7, bukan alat yang sudah ditinggalkan).
- Sebelum menulis naskah tiap video, cek apakah jawabannya masih berlaku hari ini. Isi "kini" (apa yang terbaru) dan "sumber" (link yang benar-benar dibuka) di info.json; tanpa itu video ditolak.
- Video bisa tayang berminggu-minggu setelah dibuat. Jelaskan arti perubahannya buat penonton, jangan cuma kabar. Hindari "hari ini", "minggu ini", "baru saja", jadwal rilis yang belum pasti, dan angka yang cepat berubah. Kalau masih rencana atau draf, bilang masih rencana.
- Jangan menyebut teknologi sudah tersedia di Indonesia kalau sumbernya cuma dari luar negeri.
- Satu perkembangan cukup satu video, kecuali sudutnya benar-benar beda. Jangan bikin topik lama dengan judul baru.
- Arah yang layak dicek (status bisa sudah berubah, cari lagi): WiFi 8 fokusnya kestabilan, perlu nunggu atau tidak; WiFi 7 dan MLO; WiFi 6E dan izin pita 6 GHz di Indonesia; internet rumah 5G tanpa kabel (FWA) vs fiber; port 2.5G di rumah; passkey pengganti password; DNS terenkripsi; Matter dan Thread buat alat rumah pintar; eSIM; internet satelit; penipuan pakai suara atau gambar AI; AI di HP vs di cloud; enkripsi tahan komputer kuantum; router lama yang tidak dapat update keamanan; otomasi dan AI buat teknisi jaringan; IPv6 di provider; 5G SA; WiFi calling.

## Ejaan narasi
Suara sekarang cowok kalem. Tulis **ejaan biasa**, jangan ikut gaya fonetis di naskah 01-75 (bukan "waifai" atau "ha pe").
- Aman ditulis apa adanya: WiFi, HP, IP, IP address, DNS, CCTV, TV, router, switch, access point, provider, download, upload, game, server, Command Prompt, RJ45, UTP, Mbps.
- Angka selalu ditulis huruf: "lima giga hertz", "port empat empat tiga", "seratus Mbps". Alamat IP: "satu sembilan dua, titik satu enam delapan, titik satu, titik satu".
- Ditulis cara bacanya: HTTPS "ha te te pe es", TCP "te ce pe", UDP "u de pe", DHCP "de ha ce pe", QoS "kyu o es", WPA3 "we pe a tiga", ipconfig "ai pi konfig", packet loss "peket los", megabyte "mega bait".
- Teks di layar tetap memakai ejaan asli.
- YAML ditulis "yamel", CORS ditulis "kors". ECH dan CCNA meleset terus: taruh di layar, jangan diucapkan.
- File `vNN.js`: huruf beraksen ditulis `\u00e9`, bukan langsung, karena bisa berubah jadi simbol aneh.
- Singkatan lain: cek di transkrip. Kalau transkripnya jauh meleset, ganti ejaannya atau pakai kata lain.

## Tata letak (1080x1920)
- Teks mulai x=80, jangan lewat x=1000. Judul 2 baris: ukuran 92 muat sekitar 17 huruf per baris, 108 sekitar 15.
- Isi di antara y=200 dan y=1500, sisanya ketutup tombol aplikasi. Logo ada di kanan atas (y 80-180).
- Teks tidak boleh kepotong, ketumpuk, atau ketutup gambar.

## Judul, deskripsi, hashtag
- Semuanya wajib beda dari video lain; `jadwalkan.py tambah` menolak yang mirip. Kalau ditolak, tulis ulang, jangan cuma ganti satu kata.
- Judul: 35-70 huruf, kata kunci utama di depan, sebut masalah atau manfaat nyata. Jangan menjanjikan hal yang tidak dijawab di video, jangan huruf besar semua. Variasikan bentuknya: pertanyaan, perbandingan, kesalahan umum, langkah, angka.
- intro: 2-3 kalimat yang merangkum jawaban video, pakai kata yang biasa diketik orang saat mencari.
- ajakan: pertanyaan khusus topik itu supaya orang mau komentar. Jangan pakai kalimat yang sama berulang.
- Jangan pakai tanda < atau > di intro dan ajakan (misalnya menu "Settings > Windows Update"): YouTube menolak deskripsinya dan antrean upload macet. Tulis "Settings, lalu Windows Update". `jadwalkan.py tambah` sekarang menolaknya.
- hashtags: 3-5, dari yang paling spesifik ke umum, misalnya #DHCP #IPAddress #BelajarJaringan. Harus sesuai isi. Jangan pakai #viral, #fyp, atau merek yang tidak dibahas. Paling banyak 2 hashtag sama dengan video lain.

## Syarat masuk jadwal
- Fakta teknis benar. Kalau ragu, cari sumber resmi atau ganti topik. Pakai "biasanya" atau "bisa jadi" kalau tidak selalu berlaku.
- Tidak ada topik menembus, menyadap, atau memakai jaringan orang lain, tidak ada cara melewati blokir, tidak ada pekerjaan listrik.
- Tidak ada merek yang dijelekkan, harga, orang sungguhan, politik, kabar yang belum dikonfirmasi, atau klaim pengalaman pribadi pemilik channel.
- IP contoh: 192.168.1.x untuk lokal, 203.0.113.x untuk publik.
- Topik dan susunan gambar tidak mengulang video sebelumnya. Variasikan pembuka dan bentuk adegan.
- Kalau satu video gagal dicek, jangan dijadwalkan.

## Ide topik
**Pakai `IDE.md` dulu**: bank ide dari buku, dokumen resmi, dan masalah sehari-hari, termasuk pemrograman jaringan, plus aturan memakai buku dan menampilkan kode. Daftar di bawah ini daftar lama dan sebagian besar sudah dipakai.

DHCP; subnet mask; gateway; ping dan latency; jitter dan packet loss buat game; channel WiFi; kabel Cat5e vs Cat6; kabel straight dan cross; PoE; MAC address; NAT; port; firewall; bedanya modem dan router; mesh vs extender; WiFi 5 vs WiFi 6; SSID; WPA2 vs WPA3; ganti password WiFi yang kuat; jaringan tamu; QoS; traceroute; ipconfig; flush DNS; IP conflict; IPv4 vs IPv6; topologi star; LAN, MAN, WAN; bandwidth vs throughput; upload vs download; speedtest yang benar; server dan client; HTTP vs HTTPS; cloud; update firmware router; ganti password admin router; nama WiFi yang aman; patch panel; crimping RJ45 urutan T568B; switch managed vs unmanaged; loop di switch; CCTV IP; NAS; fiber vs tembaga; ONT; bridge mode; IP statis vs dinamis. Tambahan: apa itu hotspot; tethering; WiFi Direct; beda 2.4 GHz channel 1, 6, 11; lebar channel 20/40/80 MHz; beamforming; MU-MIMO; roaming WiFi; dBm dan kekuatan sinyal; UTP vs STP; panjang maksimal kabel LAN; RJ45 vs RJ11; UPS buat router; apa itu ISP; IXP; CDN; proxy buat cache; load balancing dua internet; failover; PPPoE; CGNAT; port forwarding dan risikonya; UPnP; DMZ; ARP; TCP vs UDP; model OSI singkat; SSH vs Telnet; SNMP; syslog; backup konfigurasi router; dokumentasi jaringan; label kabel; topologi warnet, kos, dan toko; smart TV pakai kabel atau WiFi; game online pakai kabel.

Kalau ide di atas habis, lanjut dari sini, satu video satu masalah nyata:
- Kasus rumah dan kos: WiFi putus tiap beberapa menit; satu kamar tanpa sinyal; HP ingat WiFi tapi gagal tersambung; jam laptop salah bikin web error; TV sering buffering; WiFi terhubung tapi lambat di satu HP saja; kapan router perlu diganti; batas jumlah perangkat; memindahkan modem dengan aman lewat provider; kabel LAN di bawah karpet; sinyal dan akuarium atau cermin.
- Kasus kantor dan toko: kasir putus saat ramai; printer jaringan hilang; IP printer berubah; memisah jaringan kasir dan tamu; folder berbagi tidak kebuka; telepon IP suara putus; denah titik access point; inventaris alat; jadwal perawatan; daftar cek sebelum panggil teknisi.
- Alat dan perintah: ipconfig /all; ping terus-menerus; nslookup; netstat; pathping; Wireshark buat belajar di jaringan sendiri; cable tester; tang crimping; tone tracer; label maker; adaptor USB LAN; aplikasi analisa WiFi.
- Konsep: broadcast, unicast, multicast; half dan full duplex; collision; MTU; TTL; three-way handshake; DNS cache; TTL DNS; record A dan CNAME; IP privat; APIPA 169.254; routing statis; OSPF dan BGP buat pemula; trunk dan access port; STP; link aggregation; Wake-on-LAN; captive portal; WPS dan kenapa dimatikan; 802.1X; zero trust; SLA dan uptime; redundansi; virtualisasi; container; load balancer web; reverse proxy; API.
- Keamanan buat pengguna: ciri web palsu; WiFi publik; VPN buat kerja; update otomatis; verifikasi dua langkah; perangkat pintar di jaringan terpisah; cek siapa yang tersambung ke WiFi sendiri; reset router sebelum dijual.
- Belajar dan karier: lab gratis pakai simulator; beda teknisi, network engineer, dan sysadmin; topik dasar sebelum sertifikasi; cara baca topologi; cara nulis laporan gangguan; kebiasaan backup sebelum ubah setelan.
