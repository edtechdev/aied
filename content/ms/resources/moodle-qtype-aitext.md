---
title: "Jenis Soalan Teks AI Moodle"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/moodle-qtype-aitext"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Jenis soalan Moodle sumber terbuka (GPL v3) yang menggred jawapan teks bebas dengan model bahasa besar terhadap prompt setiap soalan dan skema pemarkahan pilihan, menggunakan OpenAI, Azure atau model Ollama yang dihoskan sendiri, dan memaparkan maklum balas AI kepada penggred manusia."
url: https://github.com/marcusgreen/moodle-qtype_aitext
source_code: https://github.com/marcusgreen/moodle-qtype_aitext
author: "Marcus Green"
resource_type: [developer tool]
access: [free]
license: "GPL v3 or later"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
assessment: [automated-essay-scoring, ai-feedback-quality, formative-assessment]
foundations: [academic-integrity]
audience: [instructors, educational technology developers, administrators]
level: [higher ed, k 12]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [automated-essay-scoring, ai-feedback-quality, formative-assessment, assessment-validity, open-source, academic-integrity]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Kebanyakan integrasi kuiz AI menghantar setiap jawapan ke panggilan penggredan yang tetap. Jenis soalan Moodle ini melakukan sebaliknya: pensyarah menulis [[rubrics|rubrik]]. Setiap soalan membawa **prompt** yang memberitahu model cara menilai respons dan **skema pemarkahan** pilihan yang menerangkan cara markah diberikan, supaya item "tulis satu ayat dalam bentuk lampau" boleh menetapkan sepuluh markah untuk tiada kesalahan, sifar untuk tatabahasa yang rosak, dan tolak satu markah bagi setiap salah ejaan. Model mengembalikan markah dan [[feedback|maklum balas]], dan pensyarah boleh melihat maklum balas itu di sebelah respons semasa menanda secara manual.

## Apa yang boleh anda lakukan dengannya

Tambah soalan AIText pada mana-mana kuiz Moodle, tulis prompt dan skema pemarkahan, dan uji prompt dengan **prompt tester** AJAX dalam borang penyuntingan dan bukannya berulang-alik melalui percubaan pratonton. Penggredan berjalan melalui dua tingkah laku soalan pendamping (segera dan tertunda) yang mesti dipasang bersama jenis soalan itu, yang mengasingkan penandaan AI daripada tingkah laku teras Moodle; percubaan sedia ada yang menggunakan tingkah laku `interactivecountback` legasi akan berhijrah semasa naik taraf. Jika model tidak dapat dicapai, penggredan merosot dan bukannya menghasilkan ralat, jadi sesuatu percubaan tidak hilang. Oleh kerana soalan itu ialah jenis kuiz asli, keputusan masuk ke buku gred seperti item lain, yang diperlukan oleh pasukan kursus sebelum menganggap [[automated-assessment|penilaian automatik]] sebagai perintis dan bukannya demo.

Reka bentuk itu juga meletakkan rubrik di tempat [[ai-feedback-quality|kualiti maklum balas]] ditentukan: dalam prompt, yang ditulis oleh pensyarah, dan bukannya dalam lalai vendor. Kriteria itu boleh diperiksa dan disemak semula, walaupun had kualitinya ialah rubrik itu sendiri, dan prompt yang kabur menghasilkan penandaan yang kabur. Institusi menggunakannya untuk semakan kerap dan berisiko rendah yang menjadi asas [[formative-assessment|pentaksiran formatif]], di mana manusia sebaliknya perlu membaca empat puluh jawapan pendek setiap malam.

## Untuk siapa

Pentadbir dan pembangun Moodle yang sudah menjalankan laman itu, pensyarah yang mahukan penandaan AI tanpa platform berasingan atau lesen komersial, dan penyelidik yang memerlukan saluran penggredan yang boleh dikawal untuk dikaji. Ia memerlukan Moodle 4.5 atau lebih baru dan akses API kepada model, sama ada OpenAI atau Azure melalui subsistem AI Moodle, atau instans Ollama yang dihoskan sendiri melalui Local AI Manager, yang mengekalkan teks pelajar pada infrastruktur tempatan. Pemalam ini diselenggara oleh Marcus Green, terdapat di pasaran pemalam Moodle, dan mempunyai 33 bintang dan 36 fork pada masa penulisan.

## Nota dan kaveat

[[open-source|Sumber terbuka]] di bawah GPL v3 atau lebih baru, tetapi percuma tidak bermakna percuma untuk dijalankan: seseorang membayar untuk API model, dan kualiti penandaan bergantung kepada pilihan model dan [[prompt-engineering|reka bentuk prompt]]. Jawapan teks bebas meninggalkan pelayan Moodle apabila penyedia jauh digunakan, jadi perjanjian data institusi menentukan apa yang boleh dihantar; laluan Ollama yang dihoskan sendiri wujud untuk laman yang tidak boleh menghantar kerja pelajar keluar. Repositori menyatakan tiada kajian ketepatan atau persetujuan yang diterbitkan, jadi pemalam itu tidak boleh diguna pakai atas andaian bahawa penandaan [[llm|LLM]] setara dengan penandaan manusia. [[assessment-validity|Kesahan]] perlu ditetapkan secara tempatan terhadap skor manusia sebelum mana-mana gred membawa wajaran. Tingkah laku pendamping ialah kebergantungan keras: memasang jenis soalan sahaja akan meninggalkan soalan tidak boleh digred.
