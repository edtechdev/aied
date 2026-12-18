---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "Infrastruktur AI terbuka untuk produk pendidikan: knowledge graph tentang standar dan kurikulum, evaluator untuk menilai keluaran LLM, keterampilan agen yang agnostik model untuk alur kerja guru, dan Curriculum Sync untuk memuat kurikulum ke dalam sistem manajemen pembelajaran."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**Learning Commons** menerbitkan tiga alat terbuka untuk menambahkan fitur AI di atas konten kurikulum yang nyata — sebuah **[[knowledge-graph|Knowledge Graph]]** tentang standar akademik, kurikulum, dan riset ilmu pembelajaran, pustaka **Evaluators** untuk menilai teks yang dihasilkan, dan **[[agentic-ai|Agent Skills]]** yang agnostik model untuk alur kerja guru yang umum — serta menjalankan platform yang menambahkan Curriculum Sync untuk memuat kurikulum ke dalam [[edtech-platform|sistem manajemen pembelajaran]].

## Apa yang bisa Anda lakukan dengannya

**Selaraskan konten yang dihasilkan dengan sebuah standar.** Knowledge Graph memodelkan standar, [[curriculum-design|kurikulum]], dan riset sebagai entitas dan relasi di bawah satu skema bersama. Sebuah produk dapat mencari standar yang harus menjadi sasaran suatu item, menelusuri relasi prasyarat, atau mendasarkan konten tutor pada kurikulum yang seharusnya diajarkan, tanpa membangun dan merawat pipeline data sendiri.

**Nilai keluaran yang dihasilkan sebelum dilihat siswa.** **Evaluators** mengukur atribut [[llm|keluaran LLM]] — kompleksitas teks, [[feedback|umpan balik]], keselarasan dengan standar, dan keterampilan yang tahan lama — dan tersedia sebagai SDK Python dan TypeScript di npm dan PyPI. Dalam praktiknya alat ini berfungsi sebagai pemeriksaan regresi ketika prompt atau model berubah, sebagai perbandingan antar kandidat model, atau sebagai penyaring pada item dan penjelasan yang dihasilkan.

**Kemas alur kerja guru dengan Agent Skills.** Learning Commons menerbitkan [Agent Skills](https://github.com/learning-commons-org/agent-skills), keterampilan terbuka yang agnostik model yang membantu asisten AI menghasilkan materi ajar K-12 selaras standar dengan memaketkan instruksi, referensi, dan [[guardrails]] untuk alur kerja guru tertentu. Rangkaian saat ini mencakup lima pekerjaan: menghasilkan pemeriksaan pemahaman matematika singkat, mengaudit dan memperbaiki rencana pelajaran yang sudah ada terhadap standar yang dikutipnya, mendiferensiasi pelajaran ke dalam tingkatan kemahiran di bawah/pada/di atas, membuat rencana pelajaran yang selaras standar, dan menyiapkan guru untuk mengantisipasi kesulitan siswa dalam pelajaran yang sudah ada. Keterampilan ini memakai format Agent Skills terbuka — dapat dipasang dengan `npx skills add learning-commons-org/agent-skills` dan dapat digunakan di Claude Code, Cursor, atau Codex — dan dapat memanfaatkan Knowledge Graph melalui server MCP opsional. Repositori ini menyertakan rubrik evaluasi di `evals/`, dan [dokumentasi](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) menjelaskan keterampilan dan kasus penggunaannya; keterampilan dan rubrik awal dikembangkan bersama Anthropic.

**Pindahkan kurikulum ke sistem manajemen pembelajaran.** Curriculum Sync adalah langkah platform yang mengubah peta standar menjadi sesuatu yang benar-benar dapat dipakai sebuah kursus di LMS.

## Untuk siapa

Pengembang yang membangun fitur AI ke dalam produk kurikulum dan [[assessment|asesmen]], serta tim kurikulum atau standar yang memasok data yang menjadi acuan produk tersebut. [[teacher-role|Pengajar]] dapat menggunakan Agent Skills sendiri, tetapi pembingkaian repositori ini adalah infrastruktur bagi orang-orang yang merilis alat.

## Catatan dan peringatan

Terbuka dalam hal [[open-source|sumber]] tidak membuat datanya terbuka. Kode Knowledge Graph dan Evaluator berlisensi MIT dan Agent Skills Apache-2.0, sementara setiap dataset membawa label aksesnya sendiri — Open, Open + Gated, atau Gated — dan konten Gated tidak dicakup lisensi terbuka yang dikutip repositori, jadi periksa katalog dataset sebelum mengasumsikan hak penggunaan ulang. Konten prompt Evaluator berlisensi CC BY 4.0, tetapi korpus beranotasi CLEAR dan PERSUADE 2.0 yang digunakannya berlisensi CC BY-NC-SA 4.0. Platform dan dataset di baliknya memerlukan akun.
