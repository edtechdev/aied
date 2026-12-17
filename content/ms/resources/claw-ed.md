---
title: "Claw-ED"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/claw-ed"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Pembantu pengajaran AI local-first yang menukar kurikulum anda sendiri menjadi draf pelajaran, bahan pelajar dan slaid yang boleh diedit, menggunakan model pilihan anda."
url: https://sirhanmacx.github.io/Claw-ED
source_code: https://github.com/SirhanMacx/Claw-ED
author: "SirhanMacx (MacxLabs)"
author_url: https://macxlabs.app/
resource_type: [custom app builder, developer tool, application, collection of tools]
access: [free]
license: "MIT (original code; third-party components keep their own terms)"
last_verified: "2026-09-23"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source]
audience: [instructors]
level: [k 12]
confidence: high
connected_resources: [education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [learning-design, online-teaching-and-learning, open-source, teacher-ai-competency]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**Claw-ED** ialah pembantu pengajaran local-first yang menyusun draf pelajaran daripada bahan kurikulum anda sendiri. Guru mengimport sumbernya, meminta sebuah pelajaran, lalu menerima draf yang boleh diedit berserta bahan untuk pelajar dan slaid, dijana dengan mana-mana model yang dipilih guru itu dan bukan dengan satu pembekal tetap.

## Apa yang boleh anda lakukan dengannya

Aliran kerjanya bermula daripada import hingga draf, semakan dan eksport, dan draf dianggap sebagai titik permulaan yang diedit oleh guru, bukan bahan edaran yang sudah siap. Tugas pelajaran dimasukkan ke dalam baris giliran dan boleh dipulihkan, jadi penjanaan panjang yang gagal boleh disambung semula dan bukan dimulakan semula, dan artifak yang dijana boleh dimuat turun. Ia juga mendedahkan alatnya kepada [[agentic-ai|agen]] melalui pelayan MCP dan boleh bersambung ke Google Drive, jadi sesebuah sekolah boleh menyambungkannya ke storan dan penjadualan sedia ada.

Projek ini sengaja tidak terikat kepada satu model. Ia mendokumenkan model Ollama setempat, laluan OpenRouter bajet dan pilihan berhost secara bersebelahan, dan panduan modelnya bertarikh, yang menjelaskan bahawa cadangan itu ialah titik permulaan berasaskan katalog dan bukan penilaian kualiti yang diberi skor oleh guru.

## Nota dan kaveat

Perisian ini percuma dan [[open-source|sumber terbuka]] di bawah lesen MIT untuk kod asalnya, walaupun komponen pihak ketiga mengekalkan terma masing-masing, dan menjalankannya bermakna anda membayar inferens model sendiri jika menggunakan model berhost. Projek ini melabelkan dirinya sebagai beta yang disemak oleh guru dan menyatakan dengan jelas dalam README-nya bahawa lulus CI tidak membuktikan kualiti pengajaran merentas model hidup, iaitu cara yang betul untuk membaca suite ujian yang hijau dalam bidang ini: ia mengesahkan perisian, bukan [[pedagogy|pedagogi]]. Ia diselenggara oleh MacxLabs dan menerima contoh pelajaran yang disemak guru sebagai sumbangan.
