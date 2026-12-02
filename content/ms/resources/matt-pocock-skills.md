---
title: "Kemahiran untuk Jurutera Sebenar"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/matt-pocock-skills"
source_updated: "2026-11-12T16:55:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Koleksi sumber terbuka Matt Pocock yang terdiri daripada kemahiran agen kecil dan boleh dikomposisi, termasuk kemahiran pengajaran berbilang sesi, kemahiran penyoalan tanpa henti, dan panduan menulis dokumen yang boleh diikuti oleh agen."
url: https://github.com/mattpocock/skills
source_code: https://github.com/mattpocock/skills
author: "Matt Pocock"
author_url: https://github.com/mattpocock
resource_type: [agent skill, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, human-ai-collaboration, teacher-ai-competency]
pedagogy: [self-directed-learning, metacognition, socratic-method]
technology: [generative-ai, prompt-engineering, pedagogical-agent]
audience: [instructors, learners, software developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [clarity, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [socratic-method, self-directed-learning, metacognition, prompt-engineering, generative-ai, pedagogical-agent, ai-literacy, human-ai-collaboration, open-source, teacher-ai-competency]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**Skills for Real Engineers** ialah direktori kemahiran agen terbitan Matt Pocock: fail arahan kecil dan boleh dikomposisi yang dipasang ke dalam Claude Code, Codex atau agen lain, ditulis untuk diadaptasi dan bukannya diguna pakai sepenuhnya. Sebahagian besar koleksi itu menyokong kerja perisian, tetapi beberapa kemahiran ialah instrumen pendidikan yang dibina untuk pengajaran dan penyoalan dan bukannya untuk kod.

Contoh yang paling jelas ialah `teach`, yang berjalan merentas beberapa sesi dan menganggap direktori kerja sebagai ruang kerja pengajaran yang menyimpan keadaan, supaya kemajuan pelajar dan soalan terbuka kekal antara perbualan dan bukannya bermula semula setiap kali. `grill-me` dan primitif `grilling` di bawahnya menemu bual pengguna tanpa henti tentang sesuatu rancangan sehingga setiap cabang diselesaikan, iaitu [[socratic-method|penyoalan Sokratik]] sebagai prosedur yang boleh diguna semula dan bukannya suasana perbualan. `wait-what` bertindak balas sebaik sahaja sesuatu mesej gagal difahami dengan menyampaikannya semula dalam bahasa mudah bersama konteks yang hilang, satu langkah yang dikenali oleh mana-mana pensyarah daripada melihat penerangan yang tidak berkesan pada kali pertama. `writing-for-agents` merangkumi cara menulis dokumen yang boleh diikuti oleh [[prompt-engineering|agen]], yang kini menjadi bentuk praktikal penulisan arahan untuk bahan kursus [[pedagogical-agent|AI]]. `to-questionnaire` menukar keputusan menjadi soal selidik untuk sesiapa yang boleh menjawabnya, `handoff` memadatkan perbualan menjadi dokumen yang boleh diteruskan oleh agen lain, dan `wizard` menjana panduan interaktif untuk langkah yang hanya boleh dilakukan oleh manusia. Jika yang anda mahukan hanyalah gelung tunjuk ajar itu dan bukannya direktori untuk diadaptasi, Jane Street menerbitkan [kemahiran `socratic-tutor`](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) bertujuan tunggal yang menjalankan diagnostik, memetakan setiap subkemahiran pada tahap 0-5, menjadualkan ulangan berjarak dan menutup dengan pentaksiran, tanpa rangka kerja kejuruteraan dan dengan perlindungan daripada menyoal pelajar yang hanya mahukan jawapan pantas.

## Apa yang perlu diketahui sebelum menggunakannya

Segala-galanya ialah [[open-source|sumber terbuka]] di bawah MIT dan percuma diambil sebagai titik permulaan untuk [[ai-literacy|literasi AI]] tempatan atau [[self-directed-learning|pembelajaran kendiri]]. Pengambilannya besar dan bergerak pantas: kira-kira 270,000 bintang dan 23,000 fork ketika diperiksa pada September 2026, dengan komit terbaharu pada 18 September 2026. Kaveatnya ialah skop. Kemahiran itu mengandaikan konteks kerja seorang [[human-ai-collaboration|jurutera]], ia disusun ke dalam baldi kejuruteraan, produktiviti, lapuk dan dalam proses, jadi sesetengah entri jelas belum siap atau telah ditarik, dan README berfungsi sekali sebagai pendaftaran surat berita. Anggap kemahiran pengajaran dan penyoalan sebagai bahagian yang boleh dipindahkan, dan jangkakan untuk menulis semula mana-mana daripadanya sebelum meletakkannya di hadapan pelajar.
