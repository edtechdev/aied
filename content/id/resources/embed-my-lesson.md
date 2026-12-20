---
title: "EmbedMy Lesson"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-13T14:40:00-05:00"
type: resource
summary: "Aplikasi dan konektor sumber terbuka untuk ChatGPT, Claude dan Grok yang mengubah pelajaran yang dideskripsikan menjadi aktivitas H5P yang dapat dimainkan — salah satu dari 55 jenis konten — di dalam balasan obrolan, dan mengembalikan berkas .h5p untuk Moodle atau WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**EmbedMy Lesson** menempatkan penyusunan H5P di dalam obrolan AI. Deskripsikan kuis, video interaktif atau skenario bercabang, dan balasannya membawa aktivitas yang berfungsi dan dapat dimainkan langsung di tempat, plus berkas `.h5p` untuk dimasukkan ke Moodle, WordPress atau situs H5P lain. Ini berjalan sebagai konektor untuk ChatGPT, Claude dan Grok; alamat untuk obrolan yang menerima konektor khusus adalah `https://mcp.embed-my.org/mcp`.

## Apa yang dapat Anda lakukan dengannya

**Bangun [[formative-assessment|pemeriksaan]] tanpa pemasangan H5P.** Aktivitas H5P biasanya memerlukan situs H5P untuk menyusunnya. Di sini aktivitasnya ditulis oleh obrolan dan dibangun di peramban, sehingga kuis lima soal, tugas seret kata, kumpulan kartu dialog atau buku interaktif tiba di balasan tanpa apa pun yang perlu dihosting. Aplikasi ini mengenal 55 jenis konten H5P, memintanya berdasarkan nama atau memilih satu dari deskripsi.

**Ubah materi Anda sendiri menjadi aktivitas.** Titik awalnya bisa berupa topik, teks yang ditempel, PDF atau video dari YouTube atau Vimeo. Untuk video, obrolan tidak menonton klipnya: Anda menyebutkan durasinya dan apa isinya, lalu ia menempatkan pertanyaan pada waktu yang kemudian Anda periksa dengan memutar aktivitasnya sampai selesai.

**Bawa hasilnya ke tempat lain.** Setiap kartu mengunduh paket `.h5p` standar, sehingga artefak yang dibuat dalam obrolan dapat dikirimkan melalui [[learning-design|desain kursus]] dan LMS milik institusi sendiri.

**Iterasi dengan meminta.** "Buat pertanyaan kedua lebih mudah" menghasilkan kartu baru dengan aktivitas yang diubah, bukan sesi penyunting.

## Untuk siapa

Pengajar dan perancang pembelajaran yang menginginkan interaktivitas bergaya H5P tetapi tanpa server, tanpa pemasangan plugin dan tanpa editor H5P yang harus dipelajari. Ini juga cocok bagi siapa pun yang sudah memakai [[generative-ai|AI generatif]] untuk materi pelajaran dan menginginkan keluarannya dalam format portabel alih-alih dinding teks. Aplikasi obrolan yang menerima konektor adalah satu-satunya prasyarat, dan langganan itulah biaya sebenarnya.

## Catatan dan peringatan

Ini gratis, berlisensi MIT dan tidak perlu akun; situsnya menyatakan berkas tetap di perangkat dan server tidak menyimpan apa pun, dengan perincian di halaman privasinya. Klaim efisiensinya — bahwa sekitar 70% aktivitas ditulis oleh pembangunan di peramban, 1,730 token dibandingkan 5,680 untuk pelajaran yang sama jika diminta langsung — adalah pengukuran proyek itu sendiri atas keluaran [[llm|model]], berguna sebagai arah, bukan sebagai tolok ukur. Pertanyaan yang dihasilkan adalah milik obrolan, jadi setiap aktivitas perlu diperiksa sebelum pembelajar menemuinya. Paketnya dibangun dengan pustaka H5P terkini dan memerlukan Moodle 4.5.11, 5.0.7, 5.1.4 atau lebih baru, atau plugin H5P WordPress 1.17 atau lebih baru. Situs ini tidak berafiliasi dengan H5P Group.

## Konsep terkait

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
