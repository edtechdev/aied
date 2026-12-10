---
title: "Primer"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/primer"
source_updated: "2026-11-13T17:40:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Sistem pengarangan sumber terbuka daripada Wharton's Generative AI Labs yang menukar temu bual berstruktur dengan seorang pendidik kepada simulasi pembelajaran adaptif yang boleh dijalankan, dengan agen mentor, latihan dan maklum balasnya sendiri."
url: https://gail.wharton.upenn.edu/primer/
source_code: https://github.com/wharton-generative-ai-labs/primer
author: "Wharton Generative AI Labs, University of Pennsylvania"
author_url: https://gail.wharton.upenn.edu/
resource_type: [custom app builder, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-11-13"
foundations: [learning-design, agentic-ai]
pedagogy: [scaffolding]
technology: [generative-ai, simulation]
audience: [instructors, instructional designers, faculty developers, researchers, software developers]
level: [higher ed]
connected_concepts: [simulation, open-source, agentic-ai, learning-design, scaffolding, teacher-role]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Primer ialah [[open-source|sistem sumber terbuka]] untuk membina [[simulation|simulasi]] pendidikan dengan menerangkan sesuatu pelajaran kepada AI dan bukan memprogramkannya. Pertimbangan pendidik menetapkan apa yang diajar oleh simulasi: temu bual mencungkil apa yang pensyarah tahu tentang pelajaran dan pelajar, dokumen reka bentuk menjadikan pengetahuan itu boleh disemak, dan tiada apa-apa dibina sehingga pendidik meluluskannya.

## Apa yang boleh anda lakukan dengannya

Temu bual berjalan satu soalan pada satu masa: pelajaran, tahap dan [[prior-knowledge|pengetahuan sedia ada]] pelajar, [[misconceptions|salah faham]] lazim, pendekatan pensyarah, dan cara kejayaan akan ditaksir. Pendidik boleh bercakap atau menaip, dan boleh memuat naik sukatan pelajaran, rancangan pelajaran atau [[rubrics|rubrik]]. Yang kembali ialah dokumen reka bentuk yang merangkumi objektif, aliran senario, watak, taruhan dan logik penyesuaian, yang disemak dan diluluskan pendidik seperti mereka meluluskan rancangan pelajaran. Lima agen kemudian membinanya: Intake, Design, Casting Director, Image Generation, dan Experience Builder, yang memasang hasilnya untuk seorang pelajar atau seluruh kelas.

Semasa berjalan, tiga agen berhadapan dengan pelajar. Seorang mentor mengaktifkan pengetahuan sedia ada dan mencungkil salah faham. Agen latihan memainkan rakan main peranan atau tutee teachback, di mana pelajar menerangkan sesuatu konsep dan menyemak semula penerangan itu apabila dipersoal. Agen maklum balas bekerja daripada transkrip, membincangkan detik tertentu dan cara pembelajaran itu berterusan di luar senario. Setiap agen mempunyai watak dalam dunia dan lapisan pengajaran yang menjejaki matlamat dan mengumpul bukti, dan pendidik mendapat laporan individu dan agregat.

## Untuk siapa ia

Pensyarah, pereka bentuk pengajaran dan pembangun fakulti boleh menerangkan sesuatu pelajaran secara terperinci tanpa perlu menulis kod untuknya. Penyelidik yang mengkaji pengarangan pendidik-dalam-gelung atau [[agentic-ai|aliran kerja berbilang agen]] mendapat sistem yang berfungsi untuk diperiksa, dan pembangun boleh melanjutkannya, kerana prompt, templat, senarai semak, corak orkestrasi dan kod TypeScript semuanya sumber terbuka.

## Nota dan kaveat

Penulis menyebut Primer sebagai prototaip eksperimen dan bukan produk bilik darjah yang telah disemak. Ia belum dinilai sebagai intervensi pembelajaran dalam bilik darjah, dan tiada sesiapa menyemaknya untuk FERPA, COPPA, undang-undang privasi pelajar negeri atau dasar daerah, jadi institusi yang menggunakannya dengan pelajar memikul semakan itu. Perisian ini berlesen MIT dan percuma, tetapi menjalankan simulasi memerlukan akses model, yang memakan kos. Kerana ia neutral model dan berjalan pada model setempat atau berat terbuka, ia boleh digunakan di tempat peraturan privasi lebih ketat. Kertas putih tentang seni bina dan prompt dipautkan dari halaman projek. Repositori itu mempunyai 98 bintang dan 16 cabang apabila diperiksa pada November 2026.
