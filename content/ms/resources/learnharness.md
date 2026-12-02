---
title: "LearnHarness"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/learnharness"
source_updated: "2026-11-02T07:40:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Aplikasi desktop percuma dan sumber terbuka (AGPL-3.0) yang membolehkan agen AI mengukur apa yang sudah difahami pelajar, merancang peta kebergantungan menuju matlamat, mengajar satu langkah penaakulan pada satu masa dan menyesuaikan latihan — dengan graf pengetahuan berterusan bagi proposisi dan rantaian penaakulan yang dibaca oleh sesi kemudian dan bukannya bermula semula."
url: https://learnharness.ai
source_code: https://github.com/amosblomqvist/learnharness
author: "Amos Blomqvist"
author_url: https://github.com/amosblomqvist
resource_type: [ai tutor, application]
access: [free]
license: "AGPL-3.0"
last_verified: "2026-11-02"
foundations: [agentic-ai]
pedagogy: [mastery-learning, scaffolding, productive-failure]
technology: [generative-ai, intelligent-tutoring, llm]
audience: [learners, instructors, educational technology developers]
confidence: high
connected_resources: [deeptutor]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_videos: [learnharness-agent-harness]
connected_concepts: [agentic-ai, intelligent-tutoring, mastery-learning, scaffolding]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**LearnHarness** ialah aplikasi desktop untuk pembelajaran [[agentic-ai|berbantukan agen]] yang menyusun sesuatu pelajaran mengelilingi [[prior-knowledge|apa yang sudah difahami pelajar]] dan bukannya mengelilingi senarai topik. Projek ini menerangkan empat langkah: **ukur**, menyiasat idea yang menjadi asas matlamat untuk mencari tempat kefahaman tamat; **rancang**, menerbitkan peta kebergantungan menuju matlamat dan memaparkannya sebagai peta pelajaran; **ajar**, mengerjakan satu langkah penaakulan pada satu masa melalui irama ramal–jelas–semak supaya kekeliruan dibaiki sebelum apa-apa dibina di atasnya; dan **latih**, aliran masalah yang disasarkan kepada kesukaran pelajar itu sendiri.

## Apa yang boleh anda lakukan dengannya

Input yang tersendiri ialah medan pemikiran: pelajar menulis atau mendiktekan penaakulan dan ketidakpastian mereka dan bukannya hanya menjawab, dan projek ini menganggapnya sebagai cara agen membayangkan penaakulan dan bukan sebagai rekod betul/salah. Ia juga boleh menyelidik soalan di latar belakang, menjana penerangan visual dan membina demonstrasi interaktif.

Yang terkumpul ialah [[knowledge-graph|graf pengetahuan]] bagi proposisi dan rantaian penaakulan, yang dipautkan kembali kepada sesi sumbernya dan dibaca oleh agen pengajaran serta latihan kemudian sebagai konteks; nota boleh diimport. Projek ini menyatakan bahawa graf itu menyimpan idea dan perkaitan, bukan penilaian keupayaan.

## Untuk siapa ia

Pelajar bebas yang mengerjakan bahan sukar, dan pengajar atau pembangun yang ingin melihat rupa [[intelligent-tutoring|tutor AI]] asli agen apabila prompt dan keadaannya boleh diperiksa. Ia ditulis dalam TypeScript, berjalan daripada kod sumber, dan ujiannya didokumenkan sebagai deterministik, tanpa panggilan model.

## Nota dan kaveat

Percuma meliputi perisian, bukan inferens: pelajar membawa kunci pembekal sendiri, langganan, CLI Claude Code setempat atau mana-mana titik akhir yang serasi OpenAI, dan membayar pembekal itu tanpa tokokan harga; meter langsung hanya menganggar kos API yang diketahui. Rekod, perbualan dan kunci kekal pada mesin sebagai fail biasa, tetapi projek ini memberi amaran bahawa storan setempat tidak bermakna pemprosesan luar talian, kerana permintaan model, dikte pilihan dan penyelidikan web semuanya mencapai perkhidmatan luar. Pemasang Windows x64 tidak ditandatangani, jadi Windows akan memberi amaran. Tiada kajian keberkesanan dilaporkan, jadi hujahnya bergantung pada rasional yang dinyatakan dan bukannya hasil yang diukur; repositori itu mempunyai kira-kira 4,800 bintang apabila diperiksa pada 2 November 2026.
