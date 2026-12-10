---
title: "Teacher Hive"
created: "2026-11-10T23:05:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Platform hosting gratis yang dibuat Tony Vincent, tempat guru menerbitkan aplikasi web kelas yang dihasilkan AI, membagikannya lewat tautan atau kode QR, dan menjelajahi ratusan aplikasi buatan guru lain."
url: https://teacherhive.app/
author: "Tony Vincent"
author_url: https://teacherhive.app/about
resource_type: [app gallery, collection of tools]
access: [freemium]
last_verified: "2026-11-10"
foundations: [teacher-ai-competency]
technology: [generative-ai]
audience: [instructors, instructional designers]
discipline: [teacher education]
level: [k 12]
translation_of: resources/teacher-hive
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-10"
    agent: hermes-agent
connected_concepts: [teacher-ai-competency, generative-ai, vibe-coding, ai-literacy, professional-training]

---


*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**Teacher Hive** adalah platform hosting dan berbagi untuk aplikasi kelas buatan guru, dibangun oleh Tony Vincent. Premisnya: bagian sulit dari AI di kelas bukan lagi membuat model menulis aplikasi kecil, melainkan menemukan tempat agar aplikasi itu berjalan di jaringan sekolah dan mudah dibuka siswa. Guru menempelkan atau mengunggah satu berkas HTML yang dihasilkan ChatGPT, Claude, atau Gemini, dan Teacher Hive menyajikannya di tautan publik pendek dengan ikon dan kode QR. Menjelajah, menandai, mengikuti, dan menerbitkan gratis; tingkat Pro berbayar menaikkan batas penyimpanan dan aplikasi.

## Apa yang dapat Anda lakukan dengannya

**Jelajahi** aplikasi yang diterbitkan menurut koleksi — jeda otak, ELA, matematika, sains, ilmu sosial, alat guru — lalu **Terbitkan** aplikasi dengan menempelkan HTML, menambahkan nama, deskripsi, ikon, dan atribusi AI. Setiap aplikasi mendapat halaman info dengan tombol Luncurkan dan tampilan QR, dan terbuka tanpa branding atau login siswa. Lapisan **Superpowers** opsional menambahkan respons tersimpan, panggilan AI, surel, dan penyimpanan berkas, diukur menurut paket. Untuk satu aplikasi yang tidak memerlukan galeri, dua alternatif gratis bekerja dengan seret dan lepas: [Cloudflare Drop](https://www.cloudflare.com/drop/) menerbitkan folder, zip, atau satu berkas HTML ke URL workers.dev tanpa akun, asalkan penerapannya diklaim dalam 60 menit, dan [Netlify Drop](https://app.netlify.com/drop) menerbitkan masukan yang sama ke tautan publik pada paket gratisnya.

## Untuk siapa

Guru K–12 yang telah menggunakan [[generative-ai|AI generatif]] untuk membangun alat kecil dan memerlukan tempat hosting yang andal adalah audiens utamanya; platform ini dirancang untuk [[vibe-coding|vibe coding]] alih-alih untuk pengembang. Perancang pembelajaran dan pendidik guru dapat menggunakan koleksinya sebagai contoh dan sebagai cara bertaruhan rendah untuk membangun [[teacher-ai-competency|kompetensi AI guru]].

## Catatan dan peringatan

Member dan Builder gratis (Builder: 50 aplikasi, 50 MB); Pro adalah \$10 per bulan atau \$60 per tahun untuk 500 aplikasi. Aksesnya freemium.

Privasi adalah klaim yang lebih kuat, tetapi klaim itu memindahkan tanggung jawab kepada guru. Teacher Hive tidak membuat akun siswa, tidak meminta informasi pribadi siswa, dan tidak menjalankan skrip [[learning-analytics|analitik]] atau iklan di dalam aplikasi yang diterbitkan. Karena aplikasi bersifat publik lewat tautan, ketentuannya menjadikan guru bertanggung jawab memastikan aplikasi mereka tidak mengumpulkan nama, surel, ID siswa, atau lokasi. Cakupan aksesibilitas (WCAG 2.2 AA) berlaku untuk halaman Teacher Hive sendiri, bukan untuk aplikasi buatan guru, yang belum diuji. Tidak ada lisensi [[open-source|sumber terbuka]] yang dinyatakan, dan waktu aktif serta retensi data tidak dijamin.
