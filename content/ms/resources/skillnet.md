---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
translation_of: "resources/skillnet"
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Pembina kursus sumber terbuka yang dihos sendiri, yang menukar topik atau dokumen yang dimuat naik menjadi pelajaran, latihan, tutor berasaskan sumber dan antara muka yang dijana serta-merta dengan OpenUI."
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
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**SkillNet** ialah sistem kursus adaptif [[open-source|sumber terbuka]] daripada projek ANFAIA, dikeluarkan di bawah Apache 2.0 dan dijalankan pada infrastruktur anda sendiri dengan Docker. Anda memberinya topik atau memuat naik bahan PDF, DOCX, Markdown atau TXT; ia membina kursus dengan pelajaran dan latihan, melengkapkannya dengan tutor yang mendapatkan semula sumber yang didaftarkan dan memulangkan provenans, serta merekodkan pendaftaran, percubaan dan penguasaan. Laman itu melabelkan keluaran ini sebagai dalam pembangunan.

## Apa yang boleh anda lakukan dengannya

Bahagian yang membezakannya ialah antara muka. SkillNet menyusun setiap pengalaman pembelajaran dengan [OpenUI](https://github.com/thesysdev/openui), rangka kerja UI generatif yang OpenUI Lang-nya ialah format padat dan mengutamakan penstriman untuk penanda antara muka yang dikeluarkan model; pustaka komponen ditukar menjadi arahan prompt, dan pemapar melukis hasilnya apabila token tiba. SkillNet memin tepat pakej sebenar, `@openuidev/react-lang@0.2.9` dan `@openuidev/lang-core@0.2.10`, pada versi tepat, menjana prompt daripada katalog komponen frontendnya sendiri dalam langkah binaan, dan memaparkan dialek yang dipulangkan pada komponen yang didaftarkannya sendiri. Dokumen penyesuaiannya mengekalkan lapisan reaktif dimatikan: tiada pembekal alat, tiada tindakan, tiada kemas kini keadaan yang mengalir kembali kepada model, jadi antara muka berbeza mengikut pelajar tetapi tidak berinteraksi antara satu sama lain. Komponen pembelajaran datang daripada subset Didact yang dipin, pustaka komponen React yang dibina untuk pengajaran. Apabila pembekal dikonfigurasikan, ia juga menjana podcast, infografik, dek slaid dan video bernarasi, dan API REST serta penyesuai A2A dan MCP pilihan membolehkan alat lain mengendalikannya.

## Untuk siapa ia

Pasukan [[adaptive-learning|pembelajaran adaptif]] yang mahu memeriksa dan menghos seluruh timbunan dan bukan memanggil API; pengajar dan pereka kursus yang lebih suka memuat naik bahan sendiri daripada bermula daripada model kosong; dan pembangun yang berminat dalam [[generative-ai|UI generatif]] sebagai corak yang berfungsi, kerana ini ialah produk pembelajaran yang telah dikeluarkan yang memaparkan antara muka yang dijana model dan bukan teks yang dijana model. Ia juga sesuai untuk orientasi organisasi, yang disenaraikan oleh laman itu bersama bilik darjah dan pembelajaran individu.

## Nota dan kaveat

Penghosan sendiri ialah model akses: perisian itu percuma, tetapi inferens model perlu anda bayar sendiri, melalui pembekal serasi OpenAI atau model tempatan. OpenUI berada pada API 0.2.x yang dijangka rosak oleh integratornya sendiri, sebab itu SkillNet memin versi tepat dan menyimpan ujian hanyutan. Lapisan reaktif yang dimatikan ialah had sebenar pada [[personalized-learning|pemperibadian]]: sistem boleh menukar antara muka yang dilihat pelajar, bukan membenarkannya bertindak melaluinya dan menyalurkan itu kembali. Rangka kerja laman itu sendiri ialah menghasilkan pengalaman interaktif yang baik masih mahal dan lambat, dan contoh terawal ialah demonstrasi dan bukan keupayaan umum.

## Konsep berkaitan

- [[generative-ai|AI generatif]]
- [[adaptive-learning|Pembelajaran adaptif]]
- [[personalized-learning|Pembelajaran peribadi]]
- [[open-source|Sumber terbuka]]
