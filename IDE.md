# Bank ide video

Dipakai setelah membaca PANDUAN.md. Satu baris = satu video = satu pertanyaan. Sebelum dipakai, cek `python3 kode/jadwalkan.py status`: kalau jawabannya sudah ada di video lain, lewati. Kalau bank ini menipis, cari ide baru lewat "Tempat mencari ide" dan tambahkan ke bagian yang cocok.

## Aturan ide dari buku
- Buku dan dokumen dipakai untuk menemukan TOPIK dan mengecek fakta. Penjelasan, contoh, gambar, dan kode harus buatan sendiri. Jangan menyalin atau menerjemahkan kalimat, kode, gambar, atau urutan bab.
- Jangan pakai salinan bajakan. Cukup daftar isi resmi, contoh yang dibuka penerbit, dan buku yang memang gratis.
- Jangan bilang "menurut buku X" kecuali halamannya benar-benar dibuka. Link yang dibuka masuk "sumber".
- Buku lama: cek dulu apakah isinya masih berlaku sekarang.

## Aturan video pemrograman
- Penonton pemula. Mulai dari masalah yang kelihatan ("chat kok bisa langsung sampai?"), baru kodenya.
- Paling banyak 6 baris kode di layar, ukuran huruf minimal 40, baris yang dibahas disorot. Narasi menjelaskan artinya, bukan mengeja kodenya.
- Kode yang tampil WAJIB dijalankan dulu di sini dan hasil di layar sama dengan hasil aslinya. Kalau butuh alat jaringan yang tidak ada, jelaskan konsepnya saja tanpa pura-pura menampilkan hasil.
- Contoh cuma untuk komputer sendiri (127.0.0.1) atau jaringan sendiri. Tidak ada pemindai jaringan orang, penyadap, pembanjir, penebak password, atau pengambil data web tanpa izin. Jangan menampilkan password di dalam kode.
- Susunan per sesi: kira-kira sepertiga pemrograman dan otomasi, sepertiga kabar dan teknologi yang sedang berubah, sepertiga masalah sehari-hari. Selang-seling, jangan satu jenis berturut-turut lebih dari dua.

## Tempat mencari ide
- Buku gratis dan resmi: Beej's Guide to Network Programming (beej.us/guide/bgnet), High Performance Browser Networking (hpbn.co), dokumentasi Python (docs.python.org/id: HOWTO soket, socket, asyncio, ipaddress, ssl, http), situs penulis Computer Networking: A Top-Down Approach edisi 9 (gaia.cs.umass.edu/kurose_ross), Computer Networks: A Systems Approach (book.systemsapproach.org), Pemrograman Jaringan Komputer dengan Python (repository.petra.ac.id/21575).
- Daftar isi buku lain: Foundations of Python Network Programming, Network Programmability and Automation edisi 2, Mastering Python Networking, Hands-On Cisco Automation with Python (2026), TCP/IP Illustrated, UNIX Network Programming, Network Warrior, The Practice of Network Security Monitoring, Designing Data-Intensive Applications, Site Reliability Engineering (sre.google/books).
- Standar dan dokumen: rfc-editor.org, ietf.org, wi-fi.org, MDN, web.dev, dokumentasi Cloudflare, Microsoft Learn, Android, Apple, MikroTik, Cisco, Wireshark, Ansible.
- Indonesia: Komdigi, BSSN, OJK, APJII, IDN-IX, PANDI, operator.
- Pertanyaan orang: forum bantuan resmi, saran pencarian, komentar video sendiri. Ambil pertanyaannya, bukan kalimat atau nama orangnya.

## A. Dasar pemrograman jaringan
- Socket itu apa: colokan tempat aplikasi ngobrol
- Server 6 baris di laptop sendiri pakai Python
- bind, listen, accept: tiga langkah server siap nerima tamu
- Kenapa client nggak perlu milih port sendiri (port sementara) (sudah dibuat, video 451)
- "Address already in use": kenapa server nggak bisa nyala lagi
- 127.0.0.1 vs 0.0.0.0: kenapa aplikasi cuma kebuka di laptop sendiri
- localhost bisa, dari HP nggak bisa: tiga hal yang dicek
- TCP nggak kenal batas pesan: kenapa dua pesan bisa nempel
- Kenapa data diterima sepotong-sepotong dan cara nyusunnya
- Batas pesan: pakai panjang di depan atau tanda di akhir
- Byte vs teks: kenapa harus encode sebelum dikirim
- Huruf berubah jadi simbol aneh: salah encoding
- Big endian vs little endian: urutan angka di jaringan
- Mengirim UDP: nggak ada jaminan sampai, terus gimana aplikasinya
- Kenapa program diam nggak bergerak: blocking
- Timeout: jangan biarkan aplikasi nunggu selamanya
- Coba ulang yang sopan: jeda makin lama, plus acak
- Satu server banyak client: thread, proses, atau async
- async di Python: satu pelayan banyak meja
- Event loop: kenapa satu fungsi lambat bikin semua nunggu (sudah dibuat, video 539)
- Connection refused vs timed out: artinya beda
- Connection reset: lawan bicara nutup mendadak
- Broken pipe: ngomong ke telepon yang sudah ditutup (sudah dibuat, video 503)
- Nutup koneksi yang benar dan arti TIME_WAIT
- Keepalive: cara tahu lawan bicara masih ada
- Soket Unix: ngobrol antar aplikasi tanpa lewat jaringan (sudah dibuat, video 507)
- Modul ipaddress Python: ngitung subnet tanpa salah
- getaddrinfo: satu nama bisa punya banyak alamat
- Happy Eyeballs: lomba IPv4 dan IPv6 waktu buka web (sudah dibuat, video 455)
- Bikin program cek internet hidup atau mati sederhana
- Soket dengan QUIC: apa yang beda dari TCP dan UDP
- Checksum: cara tahu data rusak di jalan (sudah dibuat, video 548)

## B. Cara kerja TCP dan web
- Nomor urut TCP: paket datang acak, kok filenya rapi
- Jendela TCP: kenapa jarak jauh bikin download nggak maksimal (sudah dibuat, video 520)
- Slow start: kenapa download pelan dulu baru kencang (sudah dibuat, video 441)
- Congestion control: jalan macet, semua ngerem bareng (sudah dibuat, video 550)
- Bufferbloat: ping naik pas ada yang upload
- L4S: usaha baru menurunkan antrean internet
- Head-of-line blocking: satu macet, belakang ikut nunggu
- Latency vs bandwidth: pipa besar tetap butuh waktu
- Kecepatan cahaya di fiber dan batas ping ke luar negeri
- Yang terjadi dalam 1 detik setelah ngetik alamat web
- Kode 200, 301, 404, 500: cara web ngasih tahu masalah
- 502, 503, 504: siapa yang salah sebenarnya
- 429 Too Many Requests: kenapa lo disuruh pelan
- GET vs POST: beda minta dan ngirim (sudah dibuat, video 461)
- Header HTTP: catatan kecil di tiap permintaan
- Cookie vs token: cara web ingat lo
- Cache browser: kenapa web lama masih muncul (sudah dibuat, video 445)
- CORS: error yang bikin pemula pusing
- WebSocket: chat masuk tanpa refresh (sudah dibuat, video 498)
- Server-Sent Events: teks jawaban AI muncul sedikit-sedikit
- WebRTC: video call yang bisa langsung antar perangkat
- STUN dan TURN: cari jalan di balik NAT (sudah dibuat, video 490)
- Streaming video ganti kualitas sendiri: adaptive bitrate (sudah dibuat, video 446)
- HTTP/2 multiplexing: satu jalan banyak kiriman (sudah dibuat, video 484)
- Kompresi: kenapa file teks dikirim lebih kecil (sudah dibuat, video 447)
- robots.txt dan bot AI: papan izin di depan web
- Apa isi sertifikat web dan siapa yang tanda tangan
- Encrypted Client Hello: nyembunyiin nama web yang dituju
- mTLS: dua-duanya harus nunjukin identitas (sudah dibuat, video 545)

## C. API dan data
- API itu apa: pelayan antara aplikasi dan dapur
- REST, GraphQL, gRPC: beda cara pesan menu (sudah dibuat, video 522)
- JSON: kenapa satu koma bisa bikin error
- YAML: kenapa spasi bisa bikin sistem gagal
- Webhook vs polling: dikabari atau nanya terus
- Kunci API jangan ditaruh di kode: simpan di mana (sudah dibuat, video 464)
- Kunci terlanjur tersebar: langkah pertama yang benar (sudah dibuat, video 464)
- Rate limit: kenapa API membatasi (sudah dibuat, video 552)
- Idempotent: tombol bayar ketekan dua kali
- Pagination: data sejuta baris nggak dikirim sekaligus (sudah dibuat, video 487)
- MQTT: bahasa hemat alat rumah pintar (sudah dibuat, video 504)
- Antrean pesan: pesanan ramai nggak hilang
- Protobuf vs JSON: ukuran dan kecepatan (sudah dibuat, video 494)

## D. Otomasi jaringan
- Kenapa teknisi jaringan sekarang belajar Python
- Ganti setelan 50 switch: manual vs skrip
- Netmiko, NAPALM, Nornir: beda tugasnya (sudah dibuat, video 543)
- Ansible: nulis hasil yang dimau, bukan langkahnya
- Template setelan: satu pola, banyak cabang
- Git buat setelan router: tahu siapa ngubah apa
- NETCONF, RESTCONF, YANG: setelan yang bisa dibaca mesin
- Telemetry vs SNMP: dikirim terus atau ditanya
- Infrastructure as Code: kantor baru tinggal jalanin file
- Source of truth: satu catatan yang dipercaya semua alat
- Dry run: lihat dulu sebelum dijalankan
- Rollback: siapkan jalan mundur sebelum ngubah
- Uji perubahan di lab virtual dulu
- Configuration drift: setelan pelan-pelan beda sendiri
- Cron: skrip cek jaringan tiap pagi
- Baca log ribuan baris: cari pola, bukan baca satu-satu
- Regex buat teknisi: nyaring alamat IP dari log
- Digital twin jaringan: kembaran buat latihan
- AI bikin skrip jaringan: tiga hal yang wajib dicek manusia
- MCP: cara AI nyambung ke alat jaringan, dan batas izinnya
- Agen AI buat jaringan: baca dulu, ubah belakangan
- Ujian jaringan kini menyertakan AI dan otomasi: apa artinya buat pemula (cek pengumuman resmi)

## E. Linux dan alat terminal
- ip a, ip r: ganti ifconfig yang lama (sudah dibuat, video 518)
- ss: lihat port yang terbuka di komputer sendiri
- curl -v: lihat percakapan browser dan server (sudah dibuat, video 478)
- dig: baca jawaban DNS baris per baris
- mtr: ping dan traceroute jadi satu
- iperf3: ukur kecepatan dalam rumah tanpa internet
- tcpdump di komputer sendiri: filter yang paling berguna
- Wireshark: baca satu koneksi dari awal sampai tutup
- SSH key: masuk server tanpa ngetik password (sudah dibuat, video 481)
- scp, rsync, sftp: pilih yang mana buat mindahin file
- netcat: tes port di komputer sendiri
- File hosts: ganti alamat sebelum tanya DNS
- systemd: bikin program nyala lagi setelah mati
- nftables: urutan aturan itu penting
- Test-NetConnection di Windows: cek port tanpa instal

## F. Desain jaringan dan routing
- Tabel routing: kenapa jalan yang paling spesifik menang (sudah dibuat, 21-12-2026)
- Default route: jalan terakhir kalau nggak tahu (sudah dibuat, 21-12-2026)
- OSPF: semua router punya peta yang sama (sudah dibuat, video 515)
- BGP komunitas: label kecil penentu jalur
- Anycast: satu alamat, banyak lokasi (sudah dibuat, video 443)
- VRRP: gateway cadangan langsung gantiin (sudah dibuat, video 450)
- STP: kenapa port switch baru nyala setelah beberapa detik (sudah dibuat, video 444)
- LACP: dua kabel jadi satu jalur (sudah dibuat, video 170; video 514 tidak sengaja dobel)
- VXLAN: VLAN yang bisa lewat antar gedung (sudah dibuat, video 549)
- Spine-leaf: bentuk jaringan pusat data
- Jaringan buat AI: kenapa antar GPU butuh jalur khusus (sudah dibuat, video 523)
- SD-WAN: pilih jalur per aplikasi (sudah dibuat, video 485)
- SASE: pengaman pindah dari kantor ke cloud (sudah dibuat, video 551)
- CIDR: cara baca /24 tanpa hafalan
- Bagi satu jaringan jadi empat: hitung bareng
- IPv6 SLAAC: alat bikin alamat sendiri (sudah dibuat, video 501)
- Alamat link-local fe80: selalu ada, jangan panik (sudah dibuat, video 474)
- Dual stack vs NAT64: dua jalan ke IPv6 (NAT64/464XLAT sudah dibuat, video 540)
- DHCP relay: satu server buat banyak VLAN
- DHCP snooping: cegah pembagi IP palsu
- Multicast IPTV: kenapa switch murah bisa kebanjiran

## G. Nirkabel dan seluler
- CSMA/CA: kenapa WiFi harus gantian ngomong (sudah dibuat, video 511)
- Hidden node: dua HP nggak saling dengar (sudah dibuat, video 453)
- Airtime: satu HP lambat bikin semua nunggu (sudah dibuat, 21-12-2026)
- Target Wake Time: alat pintar baterainya awet (sudah dibuat, video 471)
- DFS: kenapa WiFi 5 GHz tiba-tiba pindah channel
- Antena banyak: bukan berarti lebih jauh (sudah dibuat, video 519)
- Roaming 802.11k, v, r: pindah titik tanpa putus (sudah dibuat, video 537)
- OpenRoaming: WiFi umum tanpa halaman login (sudah dibuat, video 483)
- Carrier aggregation: 4G gabungin beberapa jalur (sudah dibuat, video 505)
- Network slicing 5G: satu jaringan banyak jalur khusus
- HP langsung ke satelit: sampai mana kemampuannya
- 6G: yang sudah pasti dan yang masih rencana (sudah dibuat, video 454)
- WiFi HaLow dan LoRa: jauh tapi pelan (sudah dibuat, video 509)
- Bluetooth vs WiFi: kenapa bisa saling ganggu
- UWB: cari barang sampai hitungan sentimeter (sudah dibuat, video 466)

## H. Keamanan buat bertahan
- Hash vs enkripsi: beda dan kenapa password di-hash (sudah dibuat, video 499)
- Garam di password: kenapa password sama hasilnya beda (sudah dibuat, 21-12-2026)
- Kunci publik dan privat: gembok yang boleh disebar (sudah dibuat, video 481)
- Tanda tangan digital: bukan gambar tanda tangan (sudah dibuat, video 470)
- Zero trust: di dalam kantor pun dicek
- Segmentasi: satu laptop kena, yang lain selamat (sudah dibuat, video 510)
- SPF, DKIM, DMARC: cegah orang ngaku jadi email kantor lo (sudah dibuat, video 442)
- DNS filtering: nyaring situs berbahaya di rumah (sudah dibuat, video 506)
- IDS vs IPS: alarm atau penjaga pintu (sudah dibuat, video 467)
- Honeypot: umpan buat kenal serangan (sudah dibuat, video 500)
- Log disimpan di tempat lain: kenapa penting
- SBOM: daftar bahan sebuah aplikasi (sudah dibuat, video 508)
- Serangan rantai pasok: paket kode populer disusupi (sudah dibuat, video 538)
- Typosquatting: salah ketik nama paket atau web (sudah dibuat, video 449)
- Password manager: kenapa satu kunci utama lebih aman
- Kebocoran data: langkah 10 menit pertama
- Infostealer: kenapa sesi login bisa dicuri
- Ransomware: kenapa backup harus terpisah (sudah dibuat, video 452)

## I. Server, cloud, dan operasional
- Serverless: servernya tetap ada
- Edge computing: hitung di dekat pengguna
- Docker network: kenapa dua container nggak nyambung
- Kubernetes Service: alamat tetap buat yang selalu berganti
- Health check: server hidup belum tentu sehat
- Circuit breaker: berhenti nanya ke layanan yang tumbang
- Autoscaling: server nambah waktu ramai
- Blue-green dan canary: update tanpa mati
- P95 dan P99: rata-rata bisa nipu
- MTTR dan MTBF: cara ngukur gangguan
- Biaya keluar data cloud: kenapa perlu dihitung
- Rencana pemulihan: RPO dan RTO
- Laporan setelah gangguan tanpa nyalahin orang
- Home server pakai komputer bekas: mulai dari mana

## J. Masalah sehari-hari dan Indonesia
- WiFi kos dipakai banyak orang: bagi rata gimana
- Game cloud: butuh cepat atau butuh stabil
- Live streaming patah: bitrate vs upload
- Meeting putus pas pindah kamar
- CCTV rekamannya bolong: hitung kebutuhan upload
- Mesin kasir tetap jalan waktu internet mati
- Sekolah 30 laptop satu kelas: apa yang macet duluan
- Pilih paket internet: baca yang kecil-kecil
- Domain .id: yang dicek sebelum beli
- Server dalam negeri vs luar: beda ping
- Aplikasi bank nggak jalan waktu VPN nyala
- NAT tipe ketat di konsol game
- Kabel LAN digigit tikus: cara nyari titiknya (sudah dibuat, video 517)
- Petir dan kabel jaringan: kapan cabut
- Pindah provider: urutan biar nggak lama putus (sudah dibuat, video 542)
- Kontrol orang tua di router: bisa apa dan batasnya

## K. Belajar dan karier
- Lab jaringan gratis di laptop biasa
- Project portofolio jaringan buat pemula
- Cara baca pesan error berbahasa Inggris
- Cara nanya di forum biar dijawab
- NOC, SOC, network engineer, SRE: beda kerjanya
- Baca dokumentasi resmi tanpa pusing
- Bikin runbook: catatan yang bisa dipakai jam 3 pagi
- Pakai AI buat belajar jaringan tanpa ditipu jawabannya

## L. Tambahan 17-12-2026 (belum dibuat)
- Minta AI menulis skrip jaringan: tiga hal yang dicek sebelum dijalankan (beda dari video 182 dan 188)
- NTLM dimatikan di Windows: folder kantor dan printer lama yang bisa kena (cek pengumuman Microsoft)
- Target kecepatan internet rumah dari Komdigi vs kenyataan di rumah (angka cepat berubah, bahas cara ngukurnya)
- Deteksi penipuan di aplikasi Telepon dan Pesan Google: sudah ada di Indonesia atau belum (cek halaman bantuan)
- JSON vs CSV: kapan pakai yang mana (sudah dibuat, video 475)

## M. Tambahan 18-12-2026 (belum dibuat)
- Scam Detection di aplikasi Telepon Google: sudah ada di sebagian Pixel di Indonesia, apa yang dicek (blog.google, Desember 2026)
- Jeda 3 jam di Perlindungan Lanjutan Android: kapan dipakai dan risikonya (beda dari video Perlindungan Lanjutan)
- Genset ada tapi nggak nyala waktu listrik padam: kenapa cadangan daya harus diuji (kejadian pusat data 2026)
- Python 3.15 memakai UTF-8 dari awal: file lama yang bisa berubah hurufnya (beda dari video encoding)
- TaskGroup di asyncio: satu tugas gagal, yang lain ikut dihentikan
- safe_substitute vs substitute: kapan template boleh bolong
- iperf3 -R: kenapa hasil upload dan download WiFi bisa beda
- Penandatanganan NTLM wajib mulai 2027: alat kantor lama yang perlu didata (cek KB Microsoft, jadwal bisa berubah)
- Izin relokasi kabel fiber: kenapa internet bisa mati waktu ada galian jalan

## M. Tambahan 18-12-2026 (belum dibuat; ide bagian I dan K di atas sudah dipakai video 401-428)
- Snapshot bukan backup: kapan dipakai, kapan bahaya (cek dokumentasi pembuat VM)
- Uji beban di server sendiri sebelum promo: yang dilihat apa
- Feature flag: mematikan satu fitur tanpa pasang ulang (sudah dibuat, video 479)
- Object storage vs harddisk server: foto pengguna taruh di mana (sudah dibuat, video 526)
- Jadwal perawatan: cara ngabarin orang sebelum internet dimatikan (sudah dibuat, video 496)
- Ganti giliran jaga malam: catatan serah terima yang cukup
- Baca changelog sebelum update: tiga kata yang dicari
- Contoh laporan gangguan satu halaman buat bos yang bukan orang IT

## N. Tambahan 21-12-2026 (belum dibuat)
- Satu catatan DNS kosong bikin ribuan aplikasi mati: dua petugas otomatis saling mendahului (gangguan AWS Oktober 2025, beda dari video 448 dan 479) (sudah dibuat, video 492)
- Android 17: operator bisa mematikan 2G dari awal, apa artinya buat HP lama (beda dari video 125; cek operator Indonesia dulu)
- Google minta aplikasi menjelaskan kenapa butuh lokasi mulai Januari 2027 (cek pengumuman resmi Google Play)
- Baterai menara seluler: kenapa sinyal HP ikut hilang beberapa jam setelah listrik padam (sudah dibuat, video 488)
- HTTP keep-alive: kenapa buka halaman kedua lebih cepat dari yang pertama (sudah dibuat, video 495)
- dig +trace: siapa saja yang ditanya sebelum alamat web ketemu (sudah dibuat, video 493)
- HSTS: kenapa ngetik alamat tanpa https tetap aman di sebagian web (sudah dibuat, video 491)
- Domain lupa diperpanjang: apa yang terjadi hari demi hari (cek kebijakan PANDI terbaru) (sudah dibuat, video 489)
- Object storage vs harddisk server: foto pengguna taruh di mana (sudah dibuat, video 526)
- Jadwal perawatan: contoh pesan ke karyawan sebelum internet dimatikan (sudah dibuat, video 496)
- Pagination: kenapa data sejuta baris nggak dikirim sekaligus (sudah dibuat, video 487)
- Protobuf vs JSON: ukuran datanya dihitung langsung di Python (sudah dibuat, video 494)
- STUN dan TURN: kenapa video call kadang lewat server, kadang langsung (sudah dibuat, video 490)
- Kabel udara semrawut dirapikan: yang perlu disiapkan pelanggan waktu provider memindah jalur (sudah dibuat, video 502)

## O. Catatan 23-12-2026
- Banyak ide lama di bagian A-K sudah dibuat tanpa ditandai. Sebelum pakai satu ide, grep judul di `python3 kode/jadwalkan.py status`.
- Android 17 Intrusion Logging sudah dibuat (video 497).
- Sebelum pakai ide, cek juga nama lain topiknya di daftar judul (contoh: LACP = Link Aggregation). Video 514 (23-12) ternyata dobel dengan video 170.
- Sudah dibuat 23-12: Base64 bukan enkripsi (512), AduanNomor.id (513), internet dedicated vs rumah (516), WiFi 7 khusus 20 MHz (521).

## P. Tambahan 23-12-2026 (belum dibuat, cek dulu nama lain di daftar judul)
- Spine-leaf: bentuk jaringan pusat data, kenapa semua jalur sama jauhnya (sudah dibuat, video 527)
- Telemetry vs SNMP: alat jaringan lapor sendiri atau ditanya tiap lima menit (sudah dibuat, video 529)
- Antrean pesan (message queue): pesanan ramai nggak hilang waktu server sibuk (sudah dibuat, video 532)
- Object storage vs harddisk server: foto pengguna taruh di mana (sudah dibuat, video 526)
- Baca changelog sebelum update: kata BREAKING, deprecated, security (sudah dibuat, video 530)
- Mesin kasir tetap jalan waktu internet mati: mode offline dan sinkron belakangan (sudah dibuat, video 524)
- Domain .id: yang dicek sebelum beli (cek aturan PANDI terbaru) (sebagian dibahas di video 534 soal .ai.id)
- Pindah provider internet: urutan biar putusnya sebentar (sudah dibuat, video 542)
- rsync vs scp: kirim ulang cuma yang berubah (sudah dibuat, video 525)
- DHCP relay: satu server DHCP buat banyak VLAN (sudah dibuat, video 531)
- IGMP snooping: kenapa IPTV bikin switch murah kebanjiran (sudah dibuat, video 528)
- Network slicing 5G: yang sudah jalan dan yang masih rencana (cek operator Indonesia) (sudah dibuat, video 533)
- Wi-Fi Alliance dan Bluetooth SIG kerja bareng soal berbagi pita 6 GHz (sudah dibuat, video 541)
- Sudah dibuat 23-12 juga: urutan DNS-TCP-TLS-GET dan hitungan bolak-balik (535).
- Ide baru belum dibuat: SMB Multichannel (beda dari video Link Aggregation), Keep a Changelog 2.0 penanda Breaking (sebagian di 530), Wi-Fi/Bluetooth koeksistensi 6 GHz, pindah provider tanpa lama putus.

## Q. Catatan 23-12-2026 sore
- Sudah dibuat: urutan aturan firewall first match (536), RT/RW Net legal vs ilegal (544), cek admin router dari luar pakai data HP (546), Certificate Transparency (547).
- Ide baru belum dibuat (cek nama lain di daftar judul dulu):
- VLAN vs VXLAN: kenapa pusat data butuh lebih dari 4094 VLAN (sudah dibuat, video 549)
- SASE: pengaman kantor pindah ke cloud, bedanya sama VPN kantor (sudah dibuat, video 551)
- Congestion control: kenapa semua koneksi ngerem bareng waktu jalur penuh (sudah dibuat, video 550)
- Router habis masa dukungan di rumah orang tua: daftar cek waktu mudik (SANS ISC Des 2026; beda dari video router lama nggak dapat update)
- Local Network Protection Android 17 sudah dibuat (29-12); jangan diulang
- Batch approval rilis npm dan min-release-age: cara tim kecil ngerem update otomatis (TuxCare Des 2026)
- Getaddrinfo: satu nama banyak alamat (butuh mesin yang punya IPv6 buat demo; kalau tidak ada, jelaskan konsep saja)
- Sudah dibuat juga 23-12 sore: token bucket 429 (552), Delivery Optimization Windows (553), mitos kabel Cat8 (554), kuis jumbo frame (555), 4 tahap WiFi tersambung (556).
- Ide baru belum dibuat: WPA3 SAE vs WPA2 PSK kenapa tebak password offline lebih susah; Private DNS di Android vs DNS di router; DHCP lease time kantor ramai tamu; Wi-Fi 7 MLO di HP yang beredar (cek spesifikasi resmi); Starlink/satelit langsung ke HP status Indonesia (cek Komdigi).

## R. Catatan 24-12-2026 dini hari
- Sudah dibuat: port istimewa di bawah 1024 (558), peta jalan email SMTP/MX (559), kabel vs mesh vs powerline (560), kuis Tap to Share Android 17 (561), daftar cek router rumah orang tua (562), kuis beda subnet (563), Connection reset by peer (564), mitos hidden SSID dan filter MAC (565), kabel solid vs serabut (566), Your clock is behind (567), pertanyaan DNS 29 byte (568), alamat IPv6 sementara (569), kuis tulisan di badan kabel/AWG (570), mitos mode penyamaran (571), percent-encoding %20 (572), SNI dan header Host (573), Wireshark Follow TCP Stream (574), kuis GPON (575), SMB Multichannel (576), tabel conntrack penuh (577), reservasi DHCP vs statis (578), GB vs GiB (579), DNSSEC (580), mitos gembok HTTPS (581), IP sebagai satu angka 32 bit (582), POP vs IMAP (583), cast ke TV gagal/AP isolation (584), kuis 10 TB vs kurir (585), peta OAuth (586).
- Hati-hati dobel: DHCP liar sudah ada (2026-12-19, 'Awas DHCP Liar'); grep juga sinonim Indonesia sebelum bikin.
- Catatan sesi: fetch halaman web hanya lancar untuk URL yang muncul di hasil WebSearch; cari dulu, baru buka.
- Ide baru belum dibuat: WiFi 8 NPCA (tunggu sumber teknis yang jelas); bug driver WiFi chip router dan pentingnya update (tunggu konfirmasi vendor); ss di Linux buat lihat port terbuka.

## S. Catatan 24-12-2026 pagi
- Sudah dibuat: rilis bertahap dari gangguan Azure Des 2026 (587), kuis TTL ping 64/128 (588), punycode Sirilik (589, DOBEL dengan video 2027-01-05 "Tes Mata", sudah di YouTube), Request timed out vs unreachable (590), peta stratum NTP (591), mitos /30 vs /31 RFC 3021 (592), peta tabel MAC switch (593), profil Public/Private Windows (594), kuis kartu vs transfer dibujuk GSMA 2026 (595), urlsplit nama host link (596).
- WAJIB: sebelum pakai ide, grep juga DESKRIPSI di jadwal.json, bukan cuma judul. Contoh: `python3 -c "import json;J=json.load(open('jadwal.json'));[print(k,v['title']) for k,v in J.items() if 'kata' in v['description'].lower()]"`. Video 589 dan 587 lolos cek judul tapi topiknya sudah ada (punycode 01-05, rilis bertahap 12-20).
- Ide Adaptive connectivity Pixel (kuota berkurang saat WiFi) DIBATALKAN: konsepnya sama dengan video 2026-12-20_07-38 (Connectivity Assist iPhone).
- Fetch en.wikipedia.org sering minta izin dan macet; pakai sumber lain.
- Ide baru belum dibuat (cek deskripsi dulu): microwave dan WiFi 2,4 GHz (cari sumber resmi frekuensi 2,45 GHz); Private DNS Android Otomatis vs isi hostname (hati-hati dobel dengan video DNS penyaring 01-17); APJII Des 2026 soal kualitas layanan internet; posko telekomunikasi Nataru Komdigi (beda dari video konser).
- Sudah dibuat juga 24-12 pagi: peta frame Ethernet (597), kuis kelas IP vs CIDR (598), fiber single mode vs multimode (599), CRC-32 vs jumlah biasa (600), head-of-line blocking HTTP/2 (601), peringkasan rute /22 Python (602), kuis skor CVSS dari peringatan BSSN Des 2026 (603), peta NETCONF/RESTCONF/YANG (604), systemd Restart=on-failure (605), sesi cookie vs JWT (606).
- Ide belum dibuat (cek deskripsi dulu): tcpdump filter di komputer sendiri; mtr; netcat di localhost (hati-hati dobel dengan Test-NetConnection); nftables; DHCP DORA 4 pesan (cek dulu video DHCP Itu Apa); EPSS vs CVSS (lanjutan 603).

## T. Catatan 24-12-2026 sore
- Sudah dibuat: random vs secrets (607), DBSC Chrome ikat cookie ke TPM (608), CVSS vs EPSS (609), SMS tilang elektronik palsu (610), kuis WPA3 SAE vs WPA2 offline (611), tcpdump tanda S/P/F/R (612), SMB signing NAS Windows 11 24H2 (613), microwave vs WiFi 2,4 GHz (614), lokasi perkiraan vs tepat aturan Google Play Jan 2027 (615), anggaran daya PoE (616), nama port /etc/services Python (617), lupakan jaringan WiFi tersimpan (618), VoLTE/4G Calling (619), mitos password manager (620), kuis MAC tujuan = gateway (621).
- Catatan teknis: container sesi ini tanpa IPv6 (demo getaddrinfo/dualstack tidak bisa); tcpdump bisa dipasang (apt-get install tcpdump) dan merekam -i lo. Teks non-ASCII di vNN.js (bullet, tanda panah) WAJIB ditulis \u2022 dst, kalau tidak jadi simbol aneh.
- Ide belum dibuat (cek deskripsi dulu): npm min-release-age (hati-hati dobel dengan video pip jeda 7 hari 12-20), mtr kolom Loss di hop tengah (hati-hati dobel dengan tracert 12-23), status 3G operator Indonesia (cari sumber operator), DNS bawaan provider vs DNS publik (JANGAN bahas cara melewati blokir), Local Network Permission Play Console untuk aplikasi Android 17, READ_CALL_LOG verifikasi telepon dilarang 27 Jan 2027, Flexible PoE/oversubscription, ss -tlnp di Linux (bedakan dari video 127.0.0.1 vs 0.0.0.0).

## U. Catatan 24-12-2026 malam
- Sudah dibuat: izin log panggilan Google Play 27 Jan 2027 (622), ss -tlnp (623), mitos loss di hop tengah mtr (624), kuis IPv6 /56 = 256 jaringan /64 (625), kode autentikator ditolak karena jam HP (626), kuis tiket pesawat murah OJK (627), negative caching NXDOMAIN SOA (628), peta port mirroring/SPAN (629), sticky session vs sesi bersama (630), mitos PTR/reverse DNS Gmail (631).
- Sudah ada, jangan diulang: WPS dimatikan (12-31), kuota hangus (12-29), celah chip WiFi MediaTek (12-27), notifikasi FCM (01-09), kabel laut (12-26).
- Catatan teknis: `ss` belum terpasang di container, pasang dengan `apt-get install -y iproute2`. Push yang bentrok dengan commit konektor: ambil jadwal.json dari origin, tambahkan entri baru, lalu jalankan `jadwalkan.py status` untuk menulis ulang STOK.md.
- Sudah dibuat juga: MAC acak bit lokal Python (632), OCSP vs CRL (633), DDNS (634), kuis SNR (635), SNMP vs NetFlow (636), IP nol di depan dibaca oktal (637), peta WireGuard (638), mitos Windows Server 2016 (639), kuis 700 MHz vs 2,6 GHz (640), SMB1 di Windows 11 (641).
- Sudah dibuat juga: header HTTP diintip Python vs Chromium (642), menu PMF (643), kuis grafik SNMP 5 menit vs lonjakan 30 detik (644). Slot 2027-02-14 07.03 dan 07.04 masih kosong: isi dengan bentuk mitos/peta/kasus.
- Ide belum dibuat (cek deskripsi dulu): Windows 10 LTSC 2021 habis update 12 Jan 2027; NTLM dimatikan (cek Microsoft); deteksi penipuan AI OJK (hati-hati dobel kloning suara 12-21).

## V. Catatan 25-12-2026 dini hari
- Sudah dibuat: mitos Enhanced Open/OWE (645), peta Wi-Fi Easy Connect (646), jam 2036/2038 Python (647), kasus GPS week rollover 10 bit (648), mitos BIMI/centang Gmail (649), redirect 301 vs 302 (650), kuis LLDP (651), peta SMS Retriever (652), MAC acak persisten vs non-persisten (653), kasus prefix IPv6 berganti RIPE-690 (654), mitos TLS 1.0 (655).
- Slot 2027-02-16 07.04 masih kosong. JANGAN isi dengan topik jam/waktu (15-02 sudah dua video soal waktu).
- Ide belum dibuat (sumber sudah dicek): Roughtime RFC 10049 (Okt 2026, Experimental): jam kasar yang bisa dibuktikan, nonce, minimal tiga server berantai (rfc-editor.org/rfc/rfc10049.html); taruh jauh dari video waktu lain.
- Catatan: batas 100 pencarian dan pembukaan halaman per sesi habis di sesi ini sekitar 02.30 WIB.

## W. Catatan 25-12-2026 pagi
- PERINGATAN: video 656 (backoff+jitter), 658 (kuis P95/p99), dan 659 (mitos 502) ternyata DOBEL topik dengan video 2026-12-19/20 ("Cara Aplikasi Coba Ulang yang Benar", "P95 Itu Apa?", "Error 502, 503, 504"); sudah masuk YouTube sebelum ketahuan. Penyebab: grep pakai regex "a\|b" di Python (tanda | dibaca huruf biasa, hasil 0 palsu). Cek dobel WAJIB pakai `k in teks` per kata, satu kata per kali, di judul+deskripsi+tags.
- Sudah dibuat: Windows 10 LTSC 2021 habis update (657), containerlab lab tiruan (660), Roughtime RFC 10049 (661), kuis modul SFP+ SR/LR/DAC (662), jasa lunasi pinjol bayar di depan (663), split-brain DNS (664), netsh wlan show wlanreport (665), mitos matikan IPv6 (666), SYN cookie (667).
- Sudah ada, jangan diulang: RPO/RTO (12-20), NAT type strict (12-20), kontrol orang tua router (12-20), syslog (12-30), Address already in use (12-20), Wake on LAN (12-18), MTU (12-19), cloud gaming (12-19), NOC/SOC (12-20).
- Sudah dibuat juga: WINS dihapus setelah Windows Server 2025 (668), kuis singkat IPv6 RFC 5952 (669), mitos ganti DNS (670), rute statis vs OSPF distance MikroTik (671), hairpin NAT (672), PXE boot (673), kuis FTP/FTPS/SFTP (674), iSCSI vs SMB (675), mitos tombol WiFi Control Center iPhone (676), kode bounce email 5.1.1 RFC 3463 (677), certificate pinning (678).
- Ide belum dibuat: LLMNR/NetBIOS menuju mati bawaan (pengumuman Microsoft 2022, cek status terbaru dulu); native VLAN mismatch; daya terima optik ONT (cari sumber ITU/vendor); port security switch.
- Slot 2027-02-21 07.02-07.04 masih kosong: hindari bentuk kasus dan peta (sudah dipakai 677 dan 678).
- Catatan sesi: batas 100 pencarian dan pembukaan halaman hampir habis sekitar 08.30 WIB.

## X. Catatan 25-12-2026 siang
- Sudah dibuat: kuis Rx Power ONT (679), port security protect/restrict/shutdown (680), mitos native VLAN (681), ETag/304 Python (682), RSRP/RSRQ/SINR modem 4G (683), peta CAA (684), kuis MSS 1460 (685), backhaul mesh (686), ARP basi setelah ganti router (687), router on a stick vs SVI (688), peta theft protection Android (689), kuis DTIM (690), mitos 0-RTT (691), kuis ULA fd00 (692), CRC error netstat -e (693), HTTP Range 206 Python (694), PoE aktif vs pasif (695), mitos mode pesawat iPhone (696).
- Ide belum dibuat (cek dulu): Nagle/TCP_NODELAY; LLMNR/NetBIOS (halaman Microsoft tidak bisa dibaca isinya, cari sumber lain); DHCPv6 vs SLAAC; LLDP-MED voice VLAN telepon IP.
- Catatan: kode di layar minimal ukuran 40 (video 682 dan 692 terlanjur 34). Slot 2027-02-25 belum terisi.
- Catatan sesi: batas 100 pencarian dan pembukaan halaman hampir habis sekitar 10.50 WIB 25-12.
- Catatan teknis: push sering bentrok dengan commit konektor; ambil jadwal.json dari origin, tambah entri baru, jalankan status, lanjut rebase.

## Y. Catatan 27-12-2026 pagi
- Sudah dibuat: Nagle vs TCP_NODELAY Python (697), voice VLAN LLDP-MED (698), salah ketik nama server & LLMNR (699), kuis /29 CCTV (700), Let's Encrypt 64 hari vs cron 60 hari / ARI (701), Safe Mode MikroTik & commit confirmed (702), mitos agen AI langsung admin / OWASP agentic (703), HMAC webhook Python (704), peta source of truth NetBox (705), kuis SSH host key berubah (706), WhatsApp pasca kuantum Des 2026 (707), chunked transfer encoding Python (708), port LAN kurang: switch vs router kedua (709), kuis UUID v4 vs v7 Python 3.14 (710), mitos phishing pasti salah ketik (711), peta captive portal RFC 8910 (712).
- Catatan teknis: Python 3.14 bisa dipasang dengan `uv python install 3.14` (buat demo uuid7 dll). openssh-client/server bisa dipasang apt untuk demo SSH di 127.0.0.1. Fetch docs.python.org/3/library/... sering minta izin dan gagal; pakai docs.python.org/3/_sources/library/NAMA.rst.txt (muncul di hasil WebSearch).
- Sudah dibuat juga: pengecek sisa hari sertifikat Python (713), router restart sendiri (714), hotspot 2,4 vs 5 GHz (715), kuis loopback 127.0.0.5 (716), mitos no-cache (717), gzip vs zstd Python 3.14 (718), peta eSIM SM-DP+ (719), sisa HTTP_PROXY bikin Connection refused (720), kuis DNS TC/TCP 53/1232 (721), TCP keepalive vs HTTP keep-alive (722).
- Slot 2027-03-02 07.01-07.04 masih kosong: hindari bentuk perbandingan (722) di 07.01.
- Catatan sesi: batas 100 pencarian dan pembukaan halaman hampir habis sekitar 10.00 WIB 27-12.
- Ide belum dibuat (cek deskripsi dulu): getaddrinfo (container tanpa IPv6, butuh cara lain); link pendek menyembunyikan tujuan (cari sumber resmi pratinjau link); 320 MHz WiFi 7 di Indonesia (cek dulu izin lebar kanal di 5925-6425 MHz, JANGAN asumsi).
