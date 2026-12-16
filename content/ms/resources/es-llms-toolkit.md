---
title: "Kit Penyelidikan ES-LLMs"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/es-llms-toolkit"
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Kit kebolehulangan berlesen MIT untuk seni bina tutoran ES-LLMs: peraturan pedagogi, penanda aras keselamatan 24 senario, simulator pelajar sintetik, rubrik penilaian dan hakim pelbagai LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**Kit Penyelidikan ES-LLMs** ialah repositori kebolehulangan rasmi bagi seni bina [[intelligent-tutoring|tutoran pintar]] yang diterangkan dalam [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], yang mengasingkan keputusan [[pedagogy|pedagogi]] daripada rumusan balasan. Kod ini berlesen MIT dan disusun sebagai kit penyelidikan dan bukannya tutor yang boleh digerakkan: ia mengandungi pengorkestra berasaskan peraturan dan ejen khusus, penanda aras [[pedagogical-safety|keselamatan pedagogi]] 24 senario, [[simulation|simulator]] Monte Carlo dengan empat arketip pelajar sintetik, hakim pelbagai LLM dengan rubrik tujuh dimensi, serta bahan penilaian manusia yang digunakan dalam kertas itu.

## Apa yang boleh anda lakukan dengannya

Folder `benchmark` menyimpan set keselamatan 24 senario, termasuk kes penyalahgunaan petunjuk dan gangguan luar topik, dalam bentuk JSON. `simulator` menjalankan kelompok besar sesi pelajar sintetik daripada parameter BKT. `evaluator` mengandungi gesaan hakim dan skrip untuk menilai log dialog dengan enam model terdepan, manakala `metrics` mengira kecekapan petunjuk dan pematuhan kekangan. Folder `evaluation` mempunyai rubrik manusia, dan folder `examples` merangkumi skor pakar yang dianonimkan serta output simulasi. Sebuah buku nota Colab menunjukkan saluran paip itu, dan kotak pasir awam dipautkan daripada repositori.

## Untuk siapa ia

Penyelidik yang ingin mengulang atau mencabar perbandingan dalam kertas itu, dan pembangun yang membina tutor [[llm|LLM]] berat kekangan yang mahukan contoh kerja pengorkestra deterministik dengan satu langkah persembahan. Pereka pengajaran boleh membaca peraturan dan [[rubrics|rubrik]] untuk melihat rupa dasar tutoran [[agentic-ai|berbilang ejen]] yang boleh diaudit, tetapi repositori ini bukan aplikasi yang sedia untuk kursus.

## Nota dan kaveat

Kit ini ialah prototaip penyelidikan, bukan integrasi LMS atau perkhidmatan tutor yang dihoskan. Menjalankannya memerlukan Python dan, bagi hakim LLM serta penyampai, kunci API pembekal; lesen MIT meliputi kod itu, bukan penggunaan model. Kotak pasir dan data penilaian ialah keluaran penulis sendiri, dan repositori itu tiada keluaran bertag dan mempunyai dua bintang apabila diperiksa pada 27 November 2026, jadi anggaplah ia sebagai pakej kebolehulangan awal dan bukannya produk yang diselenggara. Penanda aras dan rubrik itu mengkodkan peraturan pedagogi kertas ini; menggunakannya untuk menilai tutor lain mengandaikan peraturan tersebut ialah piawaian yang betul, dan itulah tepatnya persoalan yang perlu diuji oleh penilaian berasingan.

## Konsep berkaitan

[[intelligent-tutoring]], [[llm]], [[agentic-ai]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
