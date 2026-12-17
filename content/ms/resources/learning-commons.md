---
title: "Learning Commons"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/learning-commons"
source_updated: "2026-11-05T02:05:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Infrastruktur AI terbuka untuk produk pendidikan: graf pengetahuan bagi standard dan kurikulum, penilai untuk menilai output LLM, kemahiran agen yang tidak terikat pada satu model untuk aliran kerja guru, dan Curriculum Sync untuk memuatkan kurikulum ke dalam sistem pengurusan pembelajaran."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-11-04"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**Learning Commons** menerbitkan tiga alat terbuka untuk meletakkan ciri AI di atas kandungan kurikulum sebenar — **[[knowledge-graph|Graf Pengetahuan]]** bagi standard akademik, kurikulum dan penyelidikan sains pembelajaran, pustaka **Penilai** untuk menilai teks yang dijana, dan **[[agentic-ai|Kemahiran Agen]]** yang tidak terikat pada satu model untuk aliran kerja guru yang lazim — dan mengendalikan platform yang menambah Curriculum Sync untuk memuatkan kurikulum ke dalam [[edtech-platform|sistem pengurusan pembelajaran]].

## Apa yang boleh anda lakukan dengannya

**Selaraskan kandungan yang dijana dengan sesuatu standard.** Graf Pengetahuan memodelkan standard, [[curriculum-design|kurikulum]] dan penyelidikan sebagai entiti dan hubungan di bawah satu skema bersama. Sesuatu produk boleh mencari standard yang patut disasarkan oleh satu item, merentasi hubungan prasyarat, atau mendasarkan kandungan tutor pada kurikulum yang sepatutnya diajar, tanpa membina dan menyelenggara saluran paip data sendiri.

**Nilaikan output yang dijana sebelum pelajar melihatnya.** **Penilai** mengukur atribut [[llm|output LLM]] — kerumitan teks, [[feedback|maklum balas]], penjajaran dengan standard dan kemahiran tahan lama — dan diedarkan sebagai SDK Python dan TypeScript di npm dan PyPI. Dalam amalan ia berfungsi sebagai semakan regresi apabila prompt atau model berubah, sebagai perbandingan merentas model calon, atau sebagai penapis pada item dan penerangan yang dijana.

**Bungkus aliran kerja guru.** **Kemahiran Agen** mengumpulkan arahan, rujukan dan [[guardrails|pagar keselamatan]] dalam format terbuka yang tidak terikat pada satu model: semakan kefahaman, pembezaan pelajaran berlapis, rancangan pelajaran yang sejajar dengan standard, dan persediaan pelajaran. Ia boleh dimasukkan ke dalam rangka kerja agen atau dibaca sebagai templat kerja tentang berapa banyak struktur yang diperlukan oleh aliran kerja bilik darjah yang boleh diharap.

**Pindahkan kurikulum ke dalam sistem pengurusan pembelajaran.** Curriculum Sync ialah langkah platform yang menukar peta standard menjadi sesuatu yang benar-benar boleh digunakan oleh sesuatu kursus dalam LMS.

## Untuk siapa ia

Pembangun yang membina ciri AI ke dalam produk kurikulum dan [[assessment|pentaksiran]], serta pasukan kurikulum atau standard yang membekalkan data yang menjadi asas penjajaran produk tersebut. [[teacher-role|Pengajar]] boleh menggunakan Kemahiran Agen itu sendiri, tetapi rangka kerja repositori ini sendiri ialah infrastruktur untuk orang yang menghantar alat.

## Nota dan kaveat

Bersifat [[open-source|sumber terbuka]] tidak menjadikan datanya terbuka. Kod Graf Pengetahuan dan Penilai berlesen MIT dan Kemahiran Agen berlesen Apache-2.0, manakala setiap set data membawa label aksesnya sendiri — Terbuka, Terbuka + Berpagar, atau Berpagar — dan kandungan Berpagar tidak diliputi oleh lesen terbuka yang disebut oleh repositori itu, jadi semak katalog set data sebelum menganggap anda mempunyai hak penggunaan semula. Kandungan prompt Penilai berlesen CC BY 4.0, tetapi korpus CLEAR dan PERSUADE 2.0 yang beranotasi yang digunakannya berlesen CC BY-NC-SA 4.0. Platform itu dan set data di belakangnya memerlukan akaun.
