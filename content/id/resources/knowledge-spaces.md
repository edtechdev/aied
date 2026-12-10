---
title: "Knowledge Spaces"
type: resource
summary: "Rangkaian sepuluh Claude Code Agent Skill gratis berlisensi MIT yang mengubah materi mata kuliah menjadi graf pengetahuan Knowledge Space Theory, asesmen adaptif, dan rencana pengajaran terpersonalisasi."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**Knowledge Spaces** adalah rangkaian sepuluh Claude Code Agent Skill dari Vanderbilt Data Science Institute yang menerapkan pipeline lengkap Knowledge Space Theory atas materi mata kuliah itu sendiri. Cukup berikan silabus, buku teks, atau dokumen standar, dan skill-skill itu mengekstrak butir pengetahuan atomik, mengusulkan relasi prasyarat, membangun keadaan pengetahuan yang layak, lalu memakai struktur tersebut untuk asesmen adaptif dan perencanaan pengajaran. Keluarannya adalah [[knowledge-graph|graf pengetahuan]] JSON.

## Apa yang dapat Anda lakukan dengannya

Empat fase mengorganisasi skill-skill itu. Analisis domain mengekstrak butir dan menguraikan tujuan pembelajaran; konstruksi struktur membangun relasi prasyarat dan menyebutkan keadaan layak, tepi, dan jalur belajar; aplikasi mencakup asesmen adaptif dengan BLIM atau PoLIM, pembuatan materi terpersonalisasi, dan perencanaan kuliah tepat waktu; pemeliharaan memperbarui struktur ketika [[curriculum-design|kurikulum]] berubah. Satu skill validasi memeriksa sifat matematis dan pendidikan sebelum struktur dipakai. Proyek ini mendasarkan pipeline pada Knowledge Space Theory, KST berbasis kompetensi, Analisis Konsep Formal, dan Evidence-Centered Design, dengan bibliografi lebih dari 60 rujukan.

## Untuk siapa

Dosen yang ingin melihat struktur prasyarat di balik suatu mata kuliah, [[learning-design|perancang pembelajaran]] yang membangun jalur [[adaptive-learning|adaptif]], dan pengembang yang membutuhkan model berprinsip alih-alih pelabelan ad hoc. Peneliti dapat memakai pipeline untuk menghasilkan struktur guna diteliti, tetapi sebaiknya memperlakukan graf yang dihasilkan sebagai hipotesis, bukan model domain yang tervalidasi.

## Catatan dan peringatan

Repositori ini berlisensi MIT dan gratis untuk dikloning, tetapi bukan alat mandiri: ia memerlukan Claude Code CLI dan Python 3.9 atau lebih baru, dan penggunaan skill menghabiskan kuota model Anthropic, sehingga perangkat lunaknya gratis sementara inferensinya tidak. Claude bertindak sebagai pakar domain ketika mengusulkan prasyarat, dan skill validasi memeriksa sifat matematis dan pendidikan internal, bukan apakah relasi itu benar untuk kurikulum tertentu; dosen tetap harus meninjau grafnya. Proyek ini masih muda — tiga commit, tanpa rilis, serta 35 bintang dan 5 fork saat diperiksa pada 27 November 2026 — dan catatan kontribusinya sendiri mencantumkan validasi empiris dengan data mahasiswa nyata dan integrasi LMS sebagai pekerjaan yang belum selesai.

## Konsep terkait

[[adaptive-learning|Pembelajaran adaptif]], [[knowledge-graph|graf pengetahuan]], [[assessment|penilaian]], [[personalized-learning|pembelajaran yang dipersonalisasi]], [[learning-analytics|analitik pembelajaran]], [[curriculum-design|desain kurikulum]], [[intelligent-tutoring|tutoring cerdas]]
