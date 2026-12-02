---
title: "LESSON.md"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/lesson-md"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Format teks biasa terbuka untuk pelajaran eLearning berasaskan blok, bersama kemahiran agen yang menulis pelajaran, pentaksiran dan berkas kursus penuh dalam format itu."
url: https://lesson.md/
author: "Dan Bashaw (LXD Integral)"
author_url: https://lxdintegral.com/
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source, multimodal]
resource_type: [open format or specification, agent skill]
access: [free]
last_verified: "2026-09-20"
level: [higher ed]
audience: [instructional designers, curriculum designers, software developers, educational technology developers]
confidence: high
connected_resources: [id-toolbox, liascript]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [learning-design, open-source, online-teaching-and-learning, multimodal, educational-technology-developers, assessment, edtech-platform]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**LESSON.md** ialah format terbuka untuk kandungan eLearning berasaskan blok: fail Markdown dengan frontmatter YAML dan arahan `:::` untuk teks, imej dan semakan pengetahuan, yang boleh dibaca oleh manusia dan dihuraikan oleh mana-mana alat. Ia wujud kerana kandungan kursus lazimnya terkunci di dalam satu alat pengarangan, dan kerana [[llm|model bahasa besar]] hanya boleh membantu dengan pelajaran yang benar-benar boleh dibacanya.

## Apa yang boleh anda lakukan dengannya
Tulis pelajaran dalam mana-mana editor teks dan import ke dalam mana-mana alat yang menyokong format itu, tanpa salin-tampal dan pemformatan semula. Bahagian interaktif — semakan pengetahuan aneka pilihan dengan had percubaan dan maklum balas pada peringkat jawapan — dinyatakan sebagai sifat mudah dan bukannya melalui GUI. Fail `ASSESSMENT.md` iringan pada akar berkas menjadi [[assessment|pentaksiran]] kursus yang diberi markah. Projek ini juga menyertakan kemahiran `lesson-md` yang mengajar Claude, Codex atau [[agentic-ai|agen]] lain format ini, jadi menerangkan sesuatu kursus dalam bahasa biasa akan menghasilkan pelajaran, pentaksiran dan berkas penuh.

## Untuk siapa ia
Pereka pengajaran dan pencipta kursus yang mahu kandungan mereka bertahan apabila alat ditukar, vendor eLearning yang mahukan format import dan eksport yang sudah difahami pengguna mereka, dan sesiapa sahaja yang membina pengarangan berbantukan AI di atas format yang boleh dibaca. Penyumbang termasuk Dan Bashaw dari LXD Integral, dan format ini mempunyai log perubahan awam sehingga v1.8.
