---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Kelas laboratorium jarak jauh bersumber terbuka yang berjalan sepenuhnya di peramban: siswa bergabung lewat tautan, berbagi peralatan nyata di sebuah stasiun, dan bekerja bersama dalam ruang, dengan server pengembangan lokal yang memungkinkan agen AI membangun lab dan agen tutor menjawab siswa selama lab berlangsung."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**edrys-Lite** adalah kelas laboratorium jarak jauh yang berjalan sepenuhnya di peramban. Seorang [[teacher-role|pengajar]] menulis kelas sebagai berkas `lab.yml` yang menamai ruang, stasiun, dan modulnya; siswa membuka tautan, dan siapa pun yang memegang stasiun membagikan peralatan nyata — sebuah Arduino, robot, instrumen serial — kepada semua orang di ruang itu melalui koneksi peer-to-peer. Tidak ada yang perlu dipasang di server, tidak ada basis data, dan tidak ada akun: identitas adalah pasangan kunci yang dibuat di peramban, dan keadaan kelas disinkronkan dengan CRDT sehingga dua siswa yang menyunting kode yang sama tidak saling menimpa.

Di tempat WebRTC diblokir oleh jaringan, kelas dapat beralih ke relay WebSocket, dan itulah satu-satunya bagian infrastruktur yang mungkin perlu dijalankan sendiri oleh institusi.

## Apa yang dapat Anda lakukan dengannya

**Stasiun** adalah tab peramban yang tersambung ke perangkat keras. **Ruang** mengelompokkan siswa dan dapat dipindahkan, dipecah menjadi sesi kelompok kecil, atau dikunci sehingga hanya pengajar yang memindahkan orang di antaranya. **Modul** adalah panel — editor, terminal, plotter data serial, permukaan video, kuis — dan modul saling berbicara melalui API waktu-nyata yang kecil, sehingga pengukuran sebuah stasiun dapat muncul di grafik siswa dan kode siswa dapat berjalan di papan stasiun. Proyek ini menyertakan pustaka modul dan templat lab: sistem tertanam untuk sebuah mata kuliah di TU Bergakademie Freiberg, robotika ROS2, starter web-serial, templat Arduino Alvik.

Hal ini menjadikannya [[virtual-labs|laboratorium jarak jauh]] bagi kelas yang memang memiliki perangkat keras tetapi tidak cukup banyak, bukan [[simulation|simulator]]. Perangkatnya tetap nyata; yang pindah ke daring adalah meja laboratorium, antrean, dan ruangnya.

### Dua agen

Proyek ini menambahkan lapisan AI pada akhir 2026, dan kedua agen sengaja dibuat asimetris.

**Agen pengajar** berjalan di server pengembangan lokal (`edrys-dev`) dan merupakan agen pengodean Anda sendiri — Claude Code atau Copilot — yang tersambung lewat MCP. Agen ini menyunting `lab.yml` dan modul Anda dari panel obrolan yang dipasang di samping kelas yang sedang berjalan, dan dapat membaca kelas yang berjalan: ruang, pengguna, modul mana mengirim pesan apa, dan galat dari kode Anda sendiri. Tombol “Execute” yang tidak tersambung ke apa pun akan terlihat sebagai pesan yang tidak pernah tiba, bukan sebagai dugaan dari konfigurasi.

**[[pedagogical-agent|Agen tutor]]** ditawarkan kepada siswa lewat tombol di bilah kelas. Agen ini menjawab pertanyaan tentang lab dalam bahasa siswa, memberi petunjuk alih-alih solusi, membaca `lab.yml` saat ini dan apa pun yang dibagikan modul di ruang siswa tersebut. Berkas `tutor.md` di samping berkas lab mengarahkannya — “tugas 2 tentang nilai tunda, jangan beri angkanya” — dan siswa tidak pernah menerima berkas itu.

Setiap pertanyaan memulai proses terpisah tanpa alat, tanpa server MCP, dan tanpa setelan Anda, di folder kosong, sehingga siswa tidak dapat menjangkau berkas atau shell Anda lewat tutor. Untuk agen yang tidak memiliki satu sakelar “tanpa alat”, server menonaktifkan setiap alat dan membuang jawaban apa pun yang tetap memakainya. Batas laju berlaku per siswa per jam dan per kelas, obrolan dienkripsi antara peramban dan tab pengajar, dan siswa diberi tahu bahwa AI yang menjawab dan bahwa pengajar dapat membaca percakapannya.

## Untuk siapa

Mata kuliah yang sudah memiliki peralatan tetapi tidak dapat menampung semua orang di depannya: sistem tertanam, robotika, kendali dan instrumentasi, serta versi sekolah dari masalah yang sama ketika satu Arduino melayani satu kelas. Ini juga untuk pengembang yang ingin membangun modul lab alih-alih platform — modulnya adalah komponen web biasa, dan berkas kelasnya adalah dokumen YAML pendek.

## Catatan dan peringatan

Perangkat lunaknya gratis di bawah Mozilla Public License 2.0. **Agennya tidak gratis dalam pengertian yang sama**: setiap pertanyaan menggunakan kredit pada akun tempat agen itu masuk, dan menjawab sebuah kelas dengan paket Claude atau [[generative-ai|ChatGPT]] pribadi dapat melanggar ketentuannya, jadi sebuah kelas memerlukan kunci API. Tutor membutuhkan Node.js 20 atau lebih baru dan agen pengodean lokal, yang berarti mesin pengajar adalah bagian dari kelas — tabnya harus tetap terbuka selama siswa bekerja.

Batasannya jujur. Tutor tidak dapat melihat layar atau terminal siswa, jadi ia meminta mereka menempelkan keluaran. `tutor.md` bukan tempat menyimpan rahasia, karena siswa yang gigih mungkin membujuk tutor untuk mengulanginya. Kedua agen bisa membuat kesalahan, dan proyeknya mengatakan itu: cobalah lab sebagai siswa di peramban kedua lebih dulu, baca kode apa pun yang ditulis agen sebelum dijalankan di stasiun, dan pantau pertanyaannya selama sesi-sesi pertama.

Platformnya sendiri dijelaskan dalam sebuah bab konferensi — Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, dalam Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, hlm. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Bab itu bukan akses terbuka, jadi semua di atas berasal dari dokumentasi, repositori, dan blog proyek itu sendiri; abstraknya menggambarkan arsitektur yang sama — WebRTC untuk transport, Yjs untuk keadaan terdistribusi, desain tanpa server yang dibela atas dasar skalabilitas dan ketahanan, dan berbagi modul sebagai OER.

## Mengapa ia pantas berada di samping laboratorium virtual dan jarak jauh

Ini adalah implementasi konkret dari konfigurasi yang terus dijelaskan literatur tetapi jarang dibangun: peralatan nyata, akses jarak jauh, beberapa siswa pada satu rig, tanpa server yang harus dipelihara. Ia juga membawa [[pedagogy|pedagogi]] dengan cara yang sama seperti meja lab — kerja desainnya ada di berkas kelas dan tugasnya, bukan di platform — dan itulah celah yang disebut [[meta-analysis-systematic-review|tinjauan cakupan]] tentang laboratorium jarak jauh. Dan ia menempatkan bantuan [[llm|LLM]] di tempat literatur paling tipis, di dalam sesi laboratorium alih-alih di sampingnya, dengan pemisahan eksplisit antara agen yang membangun dan agen yang membantu.
