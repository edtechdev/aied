---
title: "Membina Buku Teks Pintar"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/intelligent-textbooks"
source_updated: "2026-10-10T11:10:00-04:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Panduan sumber terbuka Dan McCreary untuk membina buku teks pintar: buku teks dalam talian dengan carian, navigasi, glosari, kuiz, graf konsep dan simulasi terbenam, dibina dengan MkDocs Material dan AI generatif, bersama pustaka iringan MicroSim interaktif yang dijana AI."
url: https://dmccreary.github.io/intelligent-textbooks/
source_code: https://github.com/dmccreary/intelligent-textbooks
author: "Dan McCreary"
resource_type: [ebook or guide, collection of activities]
access: [free]
license: "MIT (site content); CC BY-SA for MicroSims"
last_verified: "2026-10-10"
foundations: [curriculum-design, learning-design, design-thinking, misconceptions]
pedagogy: [active-learning, constructivist, self-directed-learning]
technology: [generative-ai, simulation, knowledge-graph, open-source, vibe-coding]
ethics: [accessibility]
assessment: [formative-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
connected_resources: [pedagogical-promptbook, id-toolbox, claw-ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [curriculum-design, learning-design, pedagogical-patterns, generative-ai, simulation, knowledge-graph, vibe-coding, open-source, design-thinking, educational-development]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Laman **Intelligent Textbooks** ialah panduan langkah demi langkah Dan McCreary untuk membina *buku teks pintar* — buku teks dalam talian yang melangkaui PDF statik dengan menambah carian, navigasi laman, glosari istilah, jadual kandungan, pengurusan kuiz, formula yang dipaparkan, pratonton media sosial, pemeriksaan pautan, dan **graf konsep** yang mudah digambarkan yang menunjukkan semua konsep dalam sesuatu kursus serta kebergantungannya. Panduan ini berhujah bahawa banyak kursus hari ini boleh memperoleh manfaat daripada buku teks dalam talian berkualiti tinggi dengan ciri-ciri ini, dan ia menunjukkan cara membinanya menggunakan sistem binaan [MkDocs](http://mkdocs.com/) yang dipasangkan dengan tema Material dan AI generatif untuk mencipta serta menyelenggara kandungan.

Langkah penentunya ialah buku teks itu *dikarang dalam Markdown dan dijana oleh AI*, satu contoh konkrit corak [[vibe-coding|pengarangan berbantukan AI]] yang diterapkan pada [[curriculum-design|kandungan kursus]]: daripada menyelenggara laman besar secara manual, anda menerangkan kursus itu dan membiarkan AI generatif menghasilkan serta menyelenggara halamannya, manakala rantaian alat mengendalikan navigasi, carian dan graf konsep. Sebuah pustaka [Claude Code Skills](https://dmccreary.github.io/ibook-skills/) iringan mendakwa boleh mengautomasikan lebih 90% daripada tugasan yang diperlukan untuk membina buku teks tahap-2 daripada penerangan sesuatu kursus.

## Sumber iringan: MicroSims

Rakan semula jadi panduan ini ialah pustaka **MicroSims** McCreary di <https://dmccreary.github.io/microsims/> (sumber: [github.com/dmccreary/microsims](https://github.com/dmccreary/microsims)), yang membekalkan simulasi interaktif yang dibenamkan oleh buku teks pintar. *MicroSim* (mikro-simulasi) ialah simulasi interaktif ringkas yang dijana dengan AI untuk membantu guru menerangkan sesuatu konsep, dan ia boleh dibenamkan dalam buku teks pintar atau mana-mana laman yang menerima `iframe`. MicroSim menonjol kerana tiga sebab: **penjanaan berbantukan AI** (corak reka bentuk terpiawai menukar penerangan sesuatu simulasi dalam bahasa semula jadi menjadi aset yang boleh dikongsi), **penyepaduan sejagat** (satu elemen HTML `iframe` sahaja memasukkannya ke mana-mana halaman), dan **kod yang telus dan boleh diubah suai** (tiada kotak hitam — satu klik membuka simulasi itu dalam editor web, dan lesen Creative Commons membolehkan kebanyakan guru menggunakannya tanpa bayaran lesen). Istilah ini dicipta oleh Valerie Lockhart pada 2023 selepas beliau mendapati guru dan pelajar boleh membina simulasi dengan pustaka JavaScript p5.js dengan sedikit atau tanpa latihan.

Projek ini juga menerbitkan Skema JSON untuk metadata MicroSim supaya alat AI boleh menjana penerang yang boleh dicari, dengan daftar MicroSim berfaset dalam rancangan. Sebuah kertas kajian yang menerangkan rangka kerja itu — *MicroSims: A Framework for AI-Generated, Scalable Educational Simulations with Universal Embedding and Adaptive Learning Support* — ada di arXiv ([2511.19864](https://arxiv.org/abs/2511.19864)). Simulasi contoh termasuk Bouncing Ball, Projectile Motion, String Harmonics, Conway's Game of Life, Euler's Formula dan carta pulangan pasaran saham, setiap satunya berjalan secara langsung di laman itu.

## Untuk siapa ia

Pengajar dan pereka pengajaran yang ingin membina atau menyelenggara buku teks sesuatu kursus, terutamanya dalam pendidikan tinggi dan latihan profesional, serta pembangun fakulti dan sesiapa sahaja yang menggunakan AI generatif untuk mengarang kandungan pendidikan. Ia sesuai untuk pendidik yang selesa dengan aliran kerja Markdown-dan-Git (atau sanggup mempelajarinya) dan yang mahu AI mengendalikan saluran paip laman — carian, navigasi, graf konsep — supaya mereka boleh menumpukan perhatian pada pedagogi.

## Nota dan kaveat

Ini ialah panduan dan rantaian alat seorang pengamal, bukan kajian yang disemak rakan setara — ia mengemukakan aliran kerja dan rasional pendidikannya sendiri ("buku teks pintar membimbing pelajar melalui konsep dalam pencarian mereka untuk pengetahuan") dan bukannya bukti hasil pembelajaran. Kertas kajian MicroSim ialah perkara yang paling hampir dengan sokongan empirikal, dan ia diterbitkan sendiri di arXiv. Kedua-dua projek bersumber terbuka (repositori intelligent-textbooks melaporkan lesen MIT dan 38 bintang; MicroSims melaporkan lesen Creative Commons dan 13 bintang) dan diselenggara secara aktif. Graf konsep dan struktur yang mengutamakan glosari memang berguna untuk kebolehtemuan, tetapi panduan ini mengandaikan aliran kerja pengarangan yang agak teknikal — MkDocs, Git dan perkakas AI generatif — yang mungkin menjadi halangan bagi sesetengah ahli fakulti. Sehingga tarikh pengingesan, daftar bagi MicroSim masih hanya dalam rancangan, jadi mencari simulasi sedia ada yang tertentu bergantung pada carian dan navigasi laman itu sendiri.
