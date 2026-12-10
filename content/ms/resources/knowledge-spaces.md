---
title: "Knowledge Spaces"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/knowledge-spaces"
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Suite percuma berlesen MIT yang mengandungi sepuluh Claude Code Agent Skill dan menukar bahan kursus menjadi graf pengetahuan Teori Ruang Pengetahuan, pentaksiran adaptif dan pelan pengajaran yang diperibadikan."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**Knowledge Spaces** ialah suite sepuluh Claude Code Agent Skill daripada Vanderbilt Data Science Institute yang melaksanakan saluran paip Teori Ruang Pengetahuan yang lengkap ke atas bahan kursus itu sendiri. Berikan sukatan pelajaran, buku teks atau dokumen standard, dan kemahiran itu mengekstrak item pengetahuan atom, mencadangkan hubungan prasyarat, membina keadaan pengetahuan yang boleh dilaksanakan, lalu menggunakan struktur itu untuk pentaksiran adaptif dan perancangan pengajaran. Outputnya ialah [[knowledge-graph|graf pengetahuan]] JSON.

## Apa yang boleh anda lakukan dengannya

Empat fasa menyusun kemahiran ini. Analisis domain mengekstrak item dan menguraikan objektif pembelajaran; pembinaan struktur membina hubungan prasyarat dan menyenaraikan keadaan, pinggiran dan laluan pembelajaran yang boleh dilaksanakan; aplikasi merangkumi pentaksiran adaptif dengan BLIM atau PoLIM, penjanaan bahan yang diperibadikan dan perancangan kuliah tepat pada masanya; penyelenggaraan mengemas kini struktur apabila [[curriculum-design|kurikulum]] berubah. Satu kemahiran pengesahan menyemak sifat matematik dan pendidikan sebelum struktur itu digunakan. Projek ini mendasarkan saluran paip itu pada Teori Ruang Pengetahuan, KST Berasaskan Kompetensi, Analisis Konsep Formal dan Reka Bentuk Berpusat Bukti, dengan bibliografi lebih daripada 60 rujukan.

## Untuk siapa ia

Pengajar yang ingin melihat struktur prasyarat di sebalik sesuatu kursus, [[learning-design|pereka pengajaran]] yang membina laluan [[adaptive-learning|adaptif]], dan pembangun yang memerlukan model berprinsip dan bukannya penandaan secara ad hoc. Penyelidik boleh menggunakan saluran paip ini untuk menjana struktur bagi tujuan kajian, tetapi harus menganggap graf yang terhasil sebagai hipotesis dan bukannya model domain yang sudah disahkan.

## Nota dan kaveat

Repositori ini berlesen MIT dan percuma untuk diklon, tetapi ia bukan alat berdiri sendiri: ia memerlukan CLI Claude Code dan Python 3.9 atau lebih baharu, dan penggunaan kemahiran ini memakan penggunaan model Anthropic, jadi perisiannya percuma tetapi inferensnya tidak. Claude bertindak sebagai pakar domain apabila mencadangkan prasyarat, dan kemahiran pengesahan menyemak sifat matematik serta pendidikan dalaman, bukan sama ada hubungan itu betul bagi sesuatu kurikulum tertentu; seorang pengajar masih perlu menyemak graf itu. Projek ini masih muda — tiga komit, tiada keluaran, dan 35 bintang serta 5 fork apabila diperiksa pada 27 November 2026 — dan nota penyumbangannya sendiri menyenaraikan pengesahan empirikal terhadap data pelajar sebenar dan penyepaduan LMS sebagai kerja yang belum selesai.

## Konsep berkaitan

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design]], [[intelligent-tutoring]]
