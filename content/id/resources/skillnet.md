---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Pembuat kursus sumber terbuka yang dihosting sendiri, yang mengubah topik atau dokumen yang diunggah menjadi pelajaran, latihan, tutor yang berpijak pada sumber, dan antarmuka yang dibuat saat itu juga dengan OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**SkillNet** adalah sistem kursus adaptif [[open-source|sumber terbuka]] dari proyek ANFAIA, dirilis di bawah Apache 2.0 dan dijalankan di infrastruktur Anda sendiri dengan Docker. Anda memberinya topik atau mengunggah materi PDF, DOCX, Markdown, atau TXT; ia membangun kursus dengan pelajaran dan latihan, mengisinya dengan tutor yang mengambil sumber yang terdaftar dan mengembalikan provenans, serta mencatat pendaftaran, percobaan, dan penguasaan. Situs ini menyebut rilis tersebut masih dalam pengembangan.

## Apa yang dapat Anda lakukan dengannya

Bagian yang membedakan adalah antarmukanya. SkillNet menyusun setiap pengalaman belajar dengan [OpenUI](https://github.com/thesysdev/openui), kerangka UI generatif yang OpenUI Lang-nya adalah format ringkas berorientasi streaming untuk markup antarmuka yang dihasilkan model; pustaka komponen diubah menjadi instruksi prompt, dan perender menggambar hasilnya saat token tiba. SkillNet mematok paket aslinya, `@openuidev/react-lang@0.2.9` dan `@openuidev/lang-core@0.2.10`, pada versi persis, menghasilkan prompt dari katalog komponen frontend-nya sendiri dalam langkah build, dan merender dialek yang dikembalikan di atas komponen yang ia daftarkan sendiri. Dokumen adaptasinya membiarkan lapisan reaktif mati: tidak ada penyedia alat, tidak ada aksi, tidak ada pembaruan status yang mengalir balik ke model, sehingga antarmuka berbeda per pembelajar tetapi tidak saling berbicara. Komponen pembelajaran berasal dari subset Didact yang dipatok, pustaka komponen React yang dibangun untuk pengajaran. Ketika penyedia dikonfigurasi, ia juga menghasilkan podcast, infografik, dek slide, dan video bernarasi, dan REST API plus adaptor A2A dan MCP opsional memungkinkan alat lain mengendalikannya.

## Untuk siapa

Tim [[adaptive-learning|pembelajaran adaptif]] yang ingin memeriksa dan menghosting seluruh tumpukan alih-alih memanggil API; instruktur dan perancang kursus yang lebih suka mengunggah materi mereka sendiri daripada memulai dari model kosong; dan pengembang yang tertarik pada [[generative-ai|UI generatif]] sebagai pola kerja, karena ini produk pembelajaran rilis yang merender antarmuka hasil model, bukan teks hasil model. Ia juga cocok untuk orientasi organisasi, yang oleh situs dicantumkan bersama kelas dan studi individu.

## Catatan dan peringatan

Hosting sendiri adalah model aksesnya: perangkat lunaknya gratis, tetapi inferensi model Anda yang membayar, melalui penyedia yang kompatibel dengan OpenAI atau model lokal. OpenUI berada pada API 0.2.x yang oleh para integratornya sendiri diperkirakan akan rusak, karena itu SkillNet mematok versi persis dan memelihara uji penyimpangan. Lapisan reaktif yang dimatikan adalah batas nyata pada [[personalized-learning|personalisasi]]: sistem dapat mengubah antarmuka mana yang dilihat pembelajar, bukan membiarkannya bertindak melaluinya dan mengirimkan umpan baliknya. Bingkai situs sendiri adalah bahwa menghasilkan pengalaman interaktif dengan baik masih mahal dan lambat, dan contoh-contoh paling awal adalah demonstrasi, bukan kemampuan umum.

## Konsep terkait

- [[generative-ai|AI Generatif]]
- [[adaptive-learning|Pembelajaran Adaptif]]
- [[personalized-learning|Pembelajaran yang Dipersonalisasi]]
- [[open-source|Sumber Terbuka]]
