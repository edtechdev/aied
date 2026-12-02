---
title: "idstack"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/idstack"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Satu set sumber terbuka sebelas kemahiran Claude Code yang mengaudit sesuatu kursus terhadap asas bukti reka bentuk pengajaran, sambil menandakan setiap cadangan dengan tahap buktinya."
url: https://idstack.org/
source_code: https://github.com/savvides/idstack
author: "savvides"
resource_type: [agent skill, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking, ai-literacy]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source, generative-ai, prompt-engineering]
ethics: [accessibility, universal-design-for-learning, bias-mitigation]
assessment: [assessment, formative-assessment, feedback]
audience: [instructional designers, instructors, curriculum designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [learning-design, design-thinking, online-teaching-and-learning, accessibility, universal-design-for-learning, assessment, generative-ai, open-source]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**idstack** ialah koleksi sumber terbuka sebelas kemahiran untuk [[learning-design|reka bentuk pengajaran]] berasaskan bukti, yang diedarkan sebagai pemalam Claude Code dengan sambungan panel sisi Chrome sebagai pendamping. Daripada merangka sesuatu kursus, kemahiran itu mengauditnya: ia mengelaskan objektif terhadap [[bloom-taxonomy|taksonomi Bloom]] yang disemak semula, menyemak penjajaran konstruktif antara objektif, aktiviti dan pentaksiran, menandakan masalah beban kognitif, dan menyemak kebolehcapaian terhadap WCAG 2.1 AA serta Universal Design for Learning. Setiap cadangan membawa tahap bukti, daripada T1 untuk meta-analisis dan percubaan rawak hingga T5 untuk pendapat pakar. Projek itu menyatakan bahawa petikannya bersumber daripada 108 kajian semakan rakan sebaya merentas sebelas domain penyelidikan; angka itu ialah dakwaan projek sendiri, dan bibliografinya diterbitkan dalam Markdown supaya penyemak boleh menyemaknya.

Kursus masuk melalui sambungan Canvas API, fail IMS Common Cartridge, pakej SCORM, eksport PDF daripada alat pengarangan, atau dokumen yang ditampal. Manifes projek yang dikongsi mengingati kursus itu merentas sesi, dan kemahiran saluran paip merangkaikan peringkat reka bentuk sambil melangkau kerja yang telah siap. Ulasan dilaporkan terhadap lapan piawaian Quality Matters dan kerangka Community of Inquiry, yang memisahkan kehadiran pengajaran, sosial dan kognitif, kemudian meletakkan cadangan mengikut keparahan.

## Apa yang perlu diketahui sebelum menggunakannya

Pemalam ini memerlukan Claude Code dan shell bash untuk dipasang; PowerShell dan cmd tidak dapat menjalankan skrip persediaan, dan Python 3 disyorkan untuk trend skor. Data kursus kekal dalam folder projek pada mesin pembaca sendiri, dan hanya keluar melalui integrasi yang dipanggil oleh pengguna, seperti panggilan Canvas API. Inferens langsung sambungan Chrome memerlukan kunci API Google AI Studio percuma pembaca sendiri, walaupun mod simulasi menunjukkannya tanpa kunci itu. Projek itu melabel dirinya beta pada versi 3.5.1.0 dan memberi amaran tentang perubahan yang memecahkan sesuatu antara versi kecil, dan ia diterbitkan di bawah akaun GitHub savvides dan bukannya oleh pengarang bernama.
