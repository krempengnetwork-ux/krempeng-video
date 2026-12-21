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
- Kenapa client nggak perlu milih port sendiri (port sementara)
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
- Event loop: kenapa satu fungsi lambat bikin semua nunggu
- Connection refused vs timed out: artinya beda
- Connection reset: lawan bicara nutup mendadak
- Broken pipe: ngomong ke telepon yang sudah ditutup
- Nutup koneksi yang benar dan arti TIME_WAIT
- Keepalive: cara tahu lawan bicara masih ada
- Soket Unix: ngobrol antar aplikasi tanpa lewat jaringan
- Modul ipaddress Python: ngitung subnet tanpa salah
- getaddrinfo: satu nama bisa punya banyak alamat
- Happy Eyeballs: lomba IPv4 dan IPv6 waktu buka web
- Bikin program cek internet hidup atau mati sederhana
- Soket dengan QUIC: apa yang beda dari TCP dan UDP
- Checksum: cara tahu data rusak di jalan

## B. Cara kerja TCP dan web
- Nomor urut TCP: paket datang acak, kok filenya rapi
- Jendela TCP: kenapa jarak jauh bikin download nggak maksimal
- Slow start: kenapa download pelan dulu baru kencang
- Congestion control: jalan macet, semua ngerem bareng
- Bufferbloat: ping naik pas ada yang upload
- L4S: usaha baru menurunkan antrean internet
- Head-of-line blocking: satu macet, belakang ikut nunggu
- Latency vs bandwidth: pipa besar tetap butuh waktu
- Kecepatan cahaya di fiber dan batas ping ke luar negeri
- Yang terjadi dalam 1 detik setelah ngetik alamat web
- Kode 200, 301, 404, 500: cara web ngasih tahu masalah
- 502, 503, 504: siapa yang salah sebenarnya
- 429 Too Many Requests: kenapa lo disuruh pelan
- GET vs POST: beda minta dan ngirim
- Header HTTP: catatan kecil di tiap permintaan
- Cookie vs token: cara web ingat lo
- Cache browser: kenapa web lama masih muncul
- CORS: error yang bikin pemula pusing
- WebSocket: chat masuk tanpa refresh
- Server-Sent Events: teks jawaban AI muncul sedikit-sedikit
- WebRTC: video call yang bisa langsung antar perangkat
- STUN dan TURN: cari jalan di balik NAT
- Streaming video ganti kualitas sendiri: adaptive bitrate
- HTTP/2 multiplexing: satu jalan banyak kiriman
- Kompresi: kenapa file teks dikirim lebih kecil
- robots.txt dan bot AI: papan izin di depan web
- Apa isi sertifikat web dan siapa yang tanda tangan
- Encrypted Client Hello: nyembunyiin nama web yang dituju
- mTLS: dua-duanya harus nunjukin identitas

## C. API dan data
- API itu apa: pelayan antara aplikasi dan dapur
- REST, GraphQL, gRPC: beda cara pesan menu
- JSON: kenapa satu koma bisa bikin error
- YAML: kenapa spasi bisa bikin sistem gagal
- Webhook vs polling: dikabari atau nanya terus
- Kunci API jangan ditaruh di kode: simpan di mana
- Kunci terlanjur tersebar: langkah pertama yang benar
- Rate limit: kenapa API membatasi
- Idempotent: tombol bayar ketekan dua kali
- Pagination: data sejuta baris nggak dikirim sekaligus
- MQTT: bahasa hemat alat rumah pintar
- Antrean pesan: pesanan ramai nggak hilang
- Protobuf vs JSON: ukuran dan kecepatan

## D. Otomasi jaringan
- Kenapa teknisi jaringan sekarang belajar Python
- Ganti setelan 50 switch: manual vs skrip
- Netmiko, NAPALM, Nornir: beda tugasnya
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
- ip a, ip r: ganti ifconfig yang lama
- ss: lihat port yang terbuka di komputer sendiri
- curl -v: lihat percakapan browser dan server
- dig: baca jawaban DNS baris per baris
- mtr: ping dan traceroute jadi satu
- iperf3: ukur kecepatan dalam rumah tanpa internet
- tcpdump di komputer sendiri: filter yang paling berguna
- Wireshark: baca satu koneksi dari awal sampai tutup
- SSH key: masuk server tanpa ngetik password
- scp, rsync, sftp: pilih yang mana buat mindahin file
- netcat: tes port di komputer sendiri
- File hosts: ganti alamat sebelum tanya DNS
- systemd: bikin program nyala lagi setelah mati
- nftables: urutan aturan itu penting
- Test-NetConnection di Windows: cek port tanpa instal

## F. Desain jaringan dan routing
- Tabel routing: kenapa jalan yang paling spesifik menang (sudah dibuat, 21-12-2026)
- Default route: jalan terakhir kalau nggak tahu (sudah dibuat, 21-12-2026)
- OSPF: semua router punya peta yang sama
- BGP komunitas: label kecil penentu jalur
- Anycast: satu alamat, banyak lokasi
- VRRP: gateway cadangan langsung gantiin
- STP: kenapa port switch baru nyala setelah beberapa detik
- LACP: dua kabel jadi satu jalur
- VXLAN: VLAN yang bisa lewat antar gedung
- Spine-leaf: bentuk jaringan pusat data
- Jaringan buat AI: kenapa antar GPU butuh jalur khusus
- SD-WAN: pilih jalur per aplikasi
- SASE: pengaman pindah dari kantor ke cloud
- CIDR: cara baca /24 tanpa hafalan
- Bagi satu jaringan jadi empat: hitung bareng
- IPv6 SLAAC: alat bikin alamat sendiri
- Alamat link-local fe80: selalu ada, jangan panik
- Dual stack vs NAT64: dua jalan ke IPv6
- DHCP relay: satu server buat banyak VLAN
- DHCP snooping: cegah pembagi IP palsu
- Multicast IPTV: kenapa switch murah bisa kebanjiran

## G. Nirkabel dan seluler
- CSMA/CA: kenapa WiFi harus gantian ngomong
- Hidden node: dua HP nggak saling dengar
- Airtime: satu HP lambat bikin semua nunggu (sudah dibuat, 21-12-2026)
- Target Wake Time: alat pintar baterainya awet
- DFS: kenapa WiFi 5 GHz tiba-tiba pindah channel
- Antena banyak: bukan berarti lebih jauh
- Roaming 802.11k, v, r: pindah titik tanpa putus
- OpenRoaming: WiFi umum tanpa halaman login
- Carrier aggregation: 4G gabungin beberapa jalur
- Network slicing 5G: satu jaringan banyak jalur khusus
- HP langsung ke satelit: sampai mana kemampuannya
- 6G: yang sudah pasti dan yang masih rencana
- WiFi HaLow dan LoRa: jauh tapi pelan
- Bluetooth vs WiFi: kenapa bisa saling ganggu
- UWB: cari barang sampai hitungan sentimeter

## H. Keamanan buat bertahan
- Hash vs enkripsi: beda dan kenapa password di-hash
- Garam di password: kenapa password sama hasilnya beda (sudah dibuat, 21-12-2026)
- Kunci publik dan privat: gembok yang boleh disebar
- Tanda tangan digital: bukan gambar tanda tangan
- Zero trust: di dalam kantor pun dicek
- Segmentasi: satu laptop kena, yang lain selamat
- SPF, DKIM, DMARC: cegah orang ngaku jadi email kantor lo
- DNS filtering: nyaring situs berbahaya di rumah
- IDS vs IPS: alarm atau penjaga pintu
- Honeypot: umpan buat kenal serangan
- Log disimpan di tempat lain: kenapa penting
- SBOM: daftar bahan sebuah aplikasi
- Serangan rantai pasok: paket kode populer disusupi
- Typosquatting: salah ketik nama paket atau web
- Password manager: kenapa satu kunci utama lebih aman
- Kebocoran data: langkah 10 menit pertama
- Infostealer: kenapa sesi login bisa dicuri
- Ransomware: kenapa backup harus terpisah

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
- Kabel LAN digigit tikus: cara nyari titiknya
- Petir dan kabel jaringan: kapan cabut
- Pindah provider: urutan biar nggak lama putus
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
- JSON vs CSV: kapan pakai yang mana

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
- Feature flag: mematikan satu fitur tanpa pasang ulang
- Object storage vs harddisk server: foto pengguna taruh di mana
- Jadwal perawatan: cara ngabarin orang sebelum internet dimatikan
- Ganti giliran jaga malam: catatan serah terima yang cukup
- Baca changelog sebelum update: tiga kata yang dicari
- Contoh laporan gangguan satu halaman buat bos yang bukan orang IT
