---
title: "Repertoire"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/repertoire"
source_updated: "2026-11-19T10:52:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Aplikasi web untuk membina tugasan AI langkah demi langkah yang membolehkan pensyarah menetapkan peranan model dan pagar penggunaan pelajar, sementara identiti pelajar dikekalkan di luar konteks model."
url: https://repertoirebuilder.org/
author: "Joseph Slade"
author_url: https://repertoirebuilder.org/overview
resource_type: [custom app builder, application]
access: [free with account]
last_verified: "2026-11-19"
foundations: [learning-design]
technology: [llm]
ethics: [privacy, ai-use-disclosure]
audience: [instructors, instructional designers]
level: [higher ed]
connected_resources: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [learning-design, guardrails, ai-use-disclosure]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Pembina untuk tugasan bersepadu AI, dibina oleh Joseph Slade di Oregon State University dan dikendalikan oleh AI Education Labs, Inc. Premisnya ialah alternatif kepada [[conversational-ai|chatbot]] tanpa sekatan bukan larangan tetapi struktur: pensyarah menentukan langkah yang dilalui pelajar, memutuskan peranan yang dimainkan model pada setiap langkah, dan menetapkan sejauh mana pelajar boleh bergantung padanya. Tugasan itu kemudian diterbitkan sebagai pautan sertai dan bukannya diedarkan sebagai dokumen prompt.

## Apa yang boleh anda lakukan dengannya

- **Tetapkan peranan model bagi setiap tugasan.** Pembina itu menawarkan pratetap tutor, penyoal [[socratic-method|Sokratik]], penyedia maklum balas dan pembantu penyelidikan, serta prompt tersuai, supaya pembantu itu berkelakuan seperti yang diperlukan oleh tugasan.
- **Letakkan pagar antara langkah.** Sesuatu langkah boleh mewajibkan pelajar menjelaskan penaakulan mereka sebelum meneruskan, dan bantuan AI boleh dihadkan bagi setiap langkah — antara muka menunjukkan baki kiraan dan bukannya akses tanpa had.
- **Pilih permukaan kerja.** Pelajar menulis pada halaman dokumen dengan komen di jidar, dengan susun atur sembang dan buku nota tersedia apabila ia lebih sesuai dengan tugasan daripada halaman.
- **Terbitkan dan pantau penaakulan, bukan hanya output.** Pautan sertai mendaftarkan pelajar, kemajuan disimpan semasa mereka meneruskan kerja, dan pensyarah boleh membaca transkrip setiap pelajar dan mengeksportnya sebagai CSV atau Markdown.
- **Draf dengan AI, kemudian perhalusi.** Persediaan boleh bermula daripada beberapa soalan, tugasan sedia ada yang dimuat naik atau tugasan sebelumnya, dengan pembantu di pihak pensyarah mengisi draf pertama.

Contoh yang diterbitkan menunjukkan julat yang dimaksudkan: tugasan bukti dan kesaksian dalam fizik, latihan [[biology-education|biologi]] yang mendiagnosis kesilapan penaakulan dalam penjelasan seorang pelatih AI, dan tugasan psikologi yang menyemak sama ada sesuatu berita menggambarkan reka bentuk sesuatu kajian.

## Untuk siapa ia

Pensyarah dalam [[higher-ed|pendidikan tinggi]] yang mahu [[learning-design|reka bentuk pengajaran]] membawa [[educational-policy-ai|dasar AI]] — iaitu, yang lebih suka mengehadkan cara model boleh digunakan dalam sesuatu tugasan daripada mengawal sama ada ia digunakan. Pagar dan tetapan peranan ialah ungkapan [[guardrails|pagar keselamatan]] pada masa reka bentuk, dan aplikasi ini disasarkan kepada kerja kursus dan bukannya penggunaan sembang institusi.

## Nota dan kaveat

- **Peringkat rintis.** Terma menyatakan perkhidmatan ini kini disediakan secara percuma untuk rintis dan pelan berbayar mungkin diperkenalkan dengan notis, serta ciri mungkin berubah atau ditarik balik. Tiada halaman harga awam; anda hanya sampai ke harga selepas mendaftar masuk.
- **Dakwaan privasi itu bersifat seni bina, dan wajar dibaca dengan teliti.** Setiap pelajar mendapat pengecam sesi rawak bagi setiap tugasan, pemetaan daripada akaun pelajar kepada sesi kekal pada pelayan Repertoire, dan model menerima sesi tanpa nama, konteks tugasan dan tulisan pelajar. Kaveatnya ada dalam dasar itu sendiri: teks yang ditaip pelajar yang mengenal pasti mereka dihantar seperti teks lain, dan pensyarah kursus boleh membaca transkrip.
- **Inferens pihak ketiga.** Balasan dijana melalui Claude API Anthropic dengan OpenAI API sebagai sandaran, di bawah terma komersial yang menurut dasar itu mengecualikan latihan ke atas input dan output API setakat September 2026. Institusi patut mengesahkannya melalui perjanjiannya sendiri dan bukannya melalui halaman web.
- **Ia bukan penggred.** Dasar dan terma kedua-duanya menyifatkan pertimbangan pembantu seperti "objective met" sebagai bantuan kepada pensyarah; gred dan keputusan akademik kekal dengan pensyarah dan institusi, dan keputusan tentang [[ai-use-disclosure|mendedahkan penggunaan AI]] kepada pelajar diserahkan kepada pensyarah.
- **Dihoskan di AS.** Data terletak di Google Cloud Firestore dengan pengehosan Vercel, dan dasar itu menangani kewajipan FERPA apabila perkhidmatan mengendalikan rekod pendidikan; pengguna di luar Amerika Syarikat diberitahu bahawa data mereka diproses di sana.
