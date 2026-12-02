---
title: "Clarity"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
type: resource
summary: "Agent Skill sumber terbuka dan editor pelayar peribadi yang menukar lapan belas peraturan penulisan yang lebih jelas kepada mod draf, tulis semula dan semakan bagi prosa."
url: https://clarity.addy.ie/
source_code: https://github.com/addyosmani/clarity
author: "Addy Osmani"
author_url: https://addyosmani.com/
resource_type: [agent skill, application]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, critical-thinking]
technology: [generative-ai, prompt-engineering, open-source]
assessment: [feedback]
discipline: [writing education]
audience: [instructors, learners, researchers, instructional designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [education-agent-skills, id-toolbox]
translation_of: "resources/clarity"
source_updated: "2026-09-24T05:29:55-04:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, generative-ai, prompt-engineering, feedback, assessment, writing-education]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**Clarity** memasangkan satu Agent Skill dengan editor pelayar, kedua-duanya dibina di sekitar lapan belas peraturan penulisan yang "mendapat pembacanya". Kemahiran itu dipasang ke dalam agen pengekodan seperti Claude Code dan Codex dengan `npx skills add addyosmani/clarity`, dan kemudian berfungsi dalam tiga mod: mod semakan mengkritik draf dan membiarkan fail itu tidak disentuh, mod tulis semula menyunting draf di tempatnya, dan mod temu bual mengajukan soalan kepada penulis terlebih dahulu dan menulis bersama daripada jawapannya. [[feedback|Maklum balas]] yang diterima penulis ditujukan kepada substansi sebelum gaya. Peraturan itu menanyakan untuk siapa tulisan itu dan apa yang sudah diketahui pembacanya, mendesak dakwaan berbanding subjek dan perkara khusus berbanding abstraksi, dan menganggap pengisian sebagai masalah tidak mengetahui tujuan tulisan itu dan bukan masalah kosa kata.

Editor pelayar berjalan secara tempatan dalam halaman dan tidak memuat naik draf. Ia melaporkan ciri-ciri prosa tulisan mesin, kebolehbacaan, dan jurang substantif, yang menjadikannya berguna untuk menyemak teks yang dihasilkan [[generative-ai|AI generatif]] sebelum sampai kepada pembaca. Projek itu menegaskan bahawa tujuannya ialah penulisan yang kekal jelas milik penulis sendiri dan bukan prosa yang direkayasa untuk lulus [[ai-detection|pengesanan AI]], satu perbezaan yang akan dikenali pensyarah apabila mereka menetapkan dasar tentang [[writing-education|penulisan]] berbantuan AI.

## Apa yang perlu diketahui sebelum menerima pakainya

Repositori itu menerbitkan protokol penilaian, sampel sebelum-dan-selepas dalam `samples/`, dan fail rujukan di sebalik kemahiran itu, jadi penyemak boleh memeriksa bagaimana peraturan itu berkelakuan dan bukan menerima dakwaan secara percaya; halaman ini tidak mengulang apa-apa hasil yang diukur. Penulisnya ialah Addy Osmani, lesennya MIT, dan karyanya bebas dan bukan produk mana-mana institusi. Ia muda dan aktif: dicipta pada Ogos 2026, 54 komit, tiga terbitan dengan yang terbaharu pada versi 0.2.1 pada September itu, dan kira-kira 250 bintang semasa diperiksa pada September 2026. Tiga penyumbang telah menggabungkan perubahan. Arahan kemahiran dimuatkan ke dalam agen yang sudah dijalankan pembaca, jadi kaveat [[prompt-engineering|kejuruteraan prompt]] yang biasa terpakai: kualiti kritiknya bergantung pada draf yang diserahkan kepadanya.
