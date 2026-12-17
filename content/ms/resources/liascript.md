---
title: "LiaScript"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/liascript"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Dialek Markdown terbuka yang menukar fail teks biasa menjadi kursus interaktif dalam pelayar, dengan kuiz dan kod yang boleh dijalankan, bersama pembantu berbilang agen untuk membina kursus dengannya."
url: https://liascript.github.io/
source_code: https://github.com/LiaScript/LiaScript
author: "André Dietrich and contributors"
resource_type: [open format or specification, developer tool, collection of tools]
access: [free]
license: "BSD-3-Clause"
last_verified: "2026-09-24"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source]
audience: [instructors, learners, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [lesson-md]
connected_videos: [liascript-hello]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [learning-design, open-source, online-teaching-and-learning, active-learning, cs-education, edtech-platform]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**LiaScript** ialah dialek Markdown yang diperluas berserta jurubahasa baginya. Satu fail teks biasa menjadi kursus interaktif: dokumen yang sama boleh dibaca sebagai naratif, dimainkan sebagai slaid, atau dijalankan sebagai kursus, semuanya dalam pelayar. Tiada apa-apa perlu dipasang untuk menulis atau membacanya.

## Apa yang boleh anda lakukan dengannya

Kuiz datang dalam bentuk yang dijangka oleh guru, termasuk aneka pilihan, soalan matriks, input teks, menu lungsur dan teks berisi tempat kosong, ditulis terus dalam Markdown. Blok kod boleh dijadikan boleh diedit dan boleh dijalankan untuk tutorial [[cs-education|pengaturcaraan]], dan sistem makro membungkus pustaka JavaScript menjadi blok boleh guna semula supaya gambar rajah interaktif tidak memerlukan kod daripada setiap pengarang. Kursus dihoskan di mana-mana sahaja pengarang sudah menyimpan teks, tanpa perkhidmatan yang mengikat, dan semuanya berjalan di sebelah klien, jadi kursus yang sudah dimuatkan berfungsi di luar talian. LiaScript Exporter membungkusnya sebagai SCORM untuk Moodle, ILIAS dan [[edtech-platform|sistem pengurusan pembelajaran]] lain.

## Agen pengajaran untuk membina kursus

Projek ini juga menerbitkan **[agen pengajaran](https://github.com/LiaScript/teaching-agent)** untuk mengarang kursus LiaScript, berlesen Boost Software License 1.0. Empat agen untuk pengajaran, reka bentuk visual, semakan pelajar dan penerbitan bekerja mengelilingi satu fail projek yang menyimpan keadaan kursus, dengan aliran kerja yang mengutamakan takrifan: objektif, khalayak dan didaktik diselesaikan sebelum apa-apa bahan ditulis, dan gerbang pengesahan menyusul. Draf boleh disemak daripada persona pelajar yang dinamakan untuk memeriksa [[cognitive-load-theory|beban kognitif]] dan pengetahuan sedia ada yang diandaikan. Agen ini tidak terikat pada satu editor, menjana konfigurasi untuk Claude Code, Copilot, Codex, Cursor atau sembang web daripada satu spesifikasi, dan repositori itu sekali gus berfungsi sebagai contoh kerja, kerana ia menyimpan kursus enam unit tentang Arahan NIS2 EU dan dokumen yang menerangkan cara ia dihasilkan.

## Nota dan kaveat

LiaScript percuma, tanpa tahap berbayar dan tanpa keperluan akaun, dan dibangunkan secara terbuka di bawah BSD-3-Clause, jadi institusi boleh menghosnya sendiri dan mengubah suainya. Ciri Live Classroom wajar diteliti sebelum anda bergantung padanya secara besar-besaran, kerana penyegerakan masa nyata menggunakan perkhidmatan berkongsi dan bukannya pemaparan setempat semata-mata. Agen pengajaran itu masih muda dan kurang digunakan, jadi anggaplah ia sebagai prototaip yang berfungsi dan bukannya produk yang disokong.
