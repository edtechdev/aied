---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Perangkat reproduksibilitas berlisensi MIT untuk arsitektur tutoring ES-LLMs: aturan pedagogis, benchmark keselamatan 24 skenario, simulator mahasiswa sintetis, rubrik evaluasi, dan juri multi-LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**ES-LLMs Research Toolkit** adalah repositori reproduksibilitas resmi untuk arsitektur [[intelligent-tutoring|tutoring cerdas]] yang dijelaskan dalam [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], yang memisahkan keputusan [[pedagogy|pedagogis]] dari perumusan balasan. Kodenya berlisensi MIT dan diorganisasi sebagai perangkat penelitian, bukan tutor yang siap dipakai: ia memuat orkestrator berbasis aturan dan agen khusus, benchmark [[pedagogical-safety|keselamatan pedagogis]] berisi 24 skenario, [[simulation|simulator]] Monte Carlo dengan empat arketipe mahasiswa sintetis, juri multi-LLM dengan rubrik tujuh dimensi, dan materi evaluasi manusia yang dipakai dalam makalah.

## Apa yang dapat Anda lakukan dengannya

Folder `benchmark` memuat himpunan keselamatan 24 skenario, termasuk kasus penyalahgunaan petunjuk dan pengalihan dari topik, dalam bentuk JSON. `simulator` menjalankan sesi mahasiswa sintetis dalam jumlah besar dari parameter BKT. `evaluator` memuat prompt juri dan skrip untuk menilai log dialog dengan enam model terdepan, sedangkan `metrics` menghitung efisiensi petunjuk dan kepatuhan pada batasan. Folder `evaluation` memuat rubrik manusia, dan folder `examples` menyertakan skor pakar yang dianonimkan serta keluaran simulasi. Sebuah notebook Colab mendemonstrasikan pipeline, dan sandbox publik ditautkan dari repositori.

## Untuk siapa

Peneliti yang ingin mereproduksi atau membantah perbandingan dalam makalah, dan pengembang yang membangun tutor [[llm|LLM]] penuh batasan yang ingin contoh kerja orkestrator deterministik dengan satu langkah perumusan. Perancang pembelajaran dapat membaca aturan dan [[rubrics|rubrik]] untuk melihat seperti apa kebijakan tutoring [[agentic-ai|multi-agen]] yang dapat diaudit, tetapi repositori ini bukan aplikasi siap pakai untuk mata kuliah.

## Catatan dan peringatan

Perangkat ini adalah prototipe penelitian, bukan integrasi LMS atau layanan tutoring terkelola. Menjalankannya memerlukan Python dan, untuk juri LLM serta renderer, kunci API penyedia; lisensi MIT mencakup kodenya, bukan penggunaan model. Sandbox dan data evaluasi adalah rilis penulis sendiri, dan repositori ini tidak memiliki rilis bertag serta memiliki dua bintang saat diperiksa pada 27 November 2026, jadi perlakukan sebagai paket reproduksibilitas awal, bukan produk terpelihara. Benchmark dan rubrik mengodekan aturan pedagogis makalah ini; memakainya untuk menilai tutor lain mengandaikan aturan itu adalah standar yang tepat, yang justru merupakan pertanyaan yang harus diuji oleh evaluasi terpisah.

## Konsep terkait

[[intelligent-tutoring|Tutoring cerdas]], [[llm|model bahasa besar]], [[agentic-ai|AI agensik]], [[knowledge-tracing|pelacakan pengetahuan]], [[assessment|penilaian]], [[explainable-ai|AI yang dapat dijelaskan]]
