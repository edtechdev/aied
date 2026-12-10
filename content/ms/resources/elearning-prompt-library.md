---
title: "Pustaka Prompt eLearning dan ActionMap Prompt Studio"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/elearning-prompt-library"
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Dua repositori reka bentuk pengajaran Sunil Iyer: pustaka 22 prompt AI salin-tampal yang setiap satunya ditag dengan teori pembelajaran yang diterapkannya, dan ActionMap Prompt Studio, pembina dalam pelayar sahaja yang menukar matlamat prestasi dan SOP menjadi prompt JSON serta memaparkan balasan model dalam cangkerang capaian yang tetap."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT (the prompt library; the studio states none)"
last_verified: "2026-11-28"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**eLearning Prompt Library** ialah repositori GitHub oleh Sunil Iyer yang mengumpulkan [[prompt-engineering|prompt AI]] yang ditulis untuk pereka pengajaran, pembangun eLearning dan pengurus projek L&D. Dua puluh dua fail prompt berada dalam tujuh folder kategori — [[learning-design|reka bentuk pengajaran]], pembangunan kandungan, Articulate Storyline dan Rise, pentaksiran, pengurusan projek, QA dan semakan, serta media AI. Setiap fail ialah blok salin-dan-tampal dengan pemegang tempat dalam kurungan, dan setiap satunya menamakan [[learning-theories|teori pembelajaran]] yang diterapkannya; dokumen rujukan iringan menyenaraikan enam puluh teori dalam enam keluarga. Bingkai penulis ialah prompt generik menghasilkan kandungan yang kelihatan bersifat pengajaran tanpa berasas pada cara orang belajar, dan menandakan setiap prompt dengan teori bernama itulah yang menjadikan set itu boleh digunakan.

**ActionMap Prompt Studio** ialah iringan dalam pelayar sahaja oleh penulis yang sama, di [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Ia mengambil matlamat prestasi dan prosedur sumber, memilih teori primer dan sekunder daripada set enam puluh teori yang sama, dan memasang prompt induk yang outputnya terhad kepada JSON. Prompt itu disalin ke Gemini, Claude atau [[generative-ai|ChatGPT]] secara manual; balasannya ditampal semula; dan cangkerang kursus yang tetap memaparkannya menjadi satu fail `.html` kendiri. Tiada apa yang berjalan pada pelayan, dan tiada kunci API terlibat.

## Apa yang boleh anda lakukan dengannya

Pustaka ini disusun mengikut tugas pengeluaran dan bukan mengikut alat. Prompt reka bentuk pengajarannya meliputi analisis jurang terhadap [[bloom-taxonomy|taksonomi Bloom]], audit beban kognitif, menukar nota SME menjadi rancangan pelajaran, memilih teori, merancang modul sembilan peristiwa Gagné, pemetaan tindakan dan audit kebolehcapaian UDL. Prompt kandungan membina cangkerang papan cerita, skrip naratif dan semakan motivasi ARCS. Prompt Storyline dan Rise menangani logik pencetus, urutan blok Rise dan spesifikasi interaksi HTML5; prompt pentaksiran meliputi senario bercabang, bank soalan dan perancangan penilaian Kirkpatrick; dan dua prompt pengurusan projek serta dua prompt QA melengkapkan set itu.

Prompt itu tidak terikat pada alat — README menyatakan ia berjalan dalam Claude, ChatGPT atau Gemini — dan panduan sumbangan meminta setiap penulis memberikan tiga hingga lima "Nota" pendek yang membawa petua lelaran.

Studio itu menukar set teori yang sama menjadi laluan pengeluaran dengan tiga langkah. Anda memasukkan matlamat dan SOP; enjin keputusan memilih teori dan membenamkan peraturan kata kerja Bloom Semakan serta siling kebolehbacaan gred 8 ke dalam prompt; anda menyalin prompt itu ke dalam model dan menampal JSON kembali. Cangkerang kemudian membekalkan susun atur, jadi model yang menulis markup lemah tidak boleh merosakkan halaman.

Repositorinya menyertakan dua eksport yang dibuat daripada satu dokumen sumber, iaitu SOP respons pancingan data: halaman kajian pasif dengan kad selak dan penggredan Betul/Salah, dan simulasi berpeta tindakan yang dibuka pada e-mel eksekutif palsu dan melaporkan akibat pada garis masa. Pasangan itu ialah demonstrasi paling jelas bagi dakwaan penulis, dan ia perbandingan penulis sendiri dan bukan ujian bebas.

Output ialah satu fail HTML, yang menurut README sesuai untuk hosting web, terapan Rise 360 atau pembalutan SCORM.

## Untuk siapa ia

Pereka pengajaran dan pembangun teknologi pendidikan yang mahukan titik permulaan bertag teori dan bukan kotak prompt kosong, serta pasukan L&D yang membina kursus Articulate Rise atau Storyline. Ia sesuai untuk seseorang yang sudah tahu teori mana yang sesuai dengan sesuatu projek dan mahukan perancah prompt itu. Ia set pengeluaran profesional yang menyasarkan pembelajaran dewasa dan [[professional-training|tempat kerja]], bukan alat bilik darjah untuk pelajar.

Studio itu sesuai untuk orang yang sama pada peringkat kemudian, apabila hasil serahan ialah senario dan bukan dokumen. Ia meminta prosedur sumber, jadi ia alat tempat kerja atau pematuhan sebelum ia menjadi alat pengajaran.

## Nota dan kaveat

- **Kiraannya tidak sepadan.** Lencana README pustaka dan jadual kategorinya kedua-duanya menyatakan 23 prompt; repositori mengandungi 22 fail prompt Markdown, dan jadual indeksnya sendiri berhenti pada 22.
- **Penandaan teori ialah pemetaan penulis sendiri.** Tiada apa yang mengesahkan bahawa sesuatu prompt menerapkan teori yang dinamakannya. "Berasaskan bukti" dan "sedia produksi" ialah dakwaan penulis, dan setiap output masih memerlukan semakan kandungan subjek sebelum masuk ke dalam kursus. Pustaka enam puluh teori studio itu ialah pemetaan tidak disahkan yang sama.
- **Kebolehcapaian ialah dakwaan, bukan audit.** Cangkerang studio diperihalkan sebagai terkunci dan mematuhi WCAG 2.1 AA, dan tiada semakan pihak ketiga dilaporkan. Anggapnya sebagai titik permulaan yang lebih baik daripada halaman yang ditulis model, bukan sebagai rekod pematuhan.
- **Perbandingan demo ialah milik penulis.** Dua eksport daripada satu SOP menunjukkan halaman pasif di sebelah simulasi berpeta tindakan; sama ada yang kedua mengajar lebih banyak tidak diukur.
- **Pelesenan berbeza antara keduanya.** Pustaka prompt berlesen MIT, bebas disalin dan diadaptasi dengan atribusi. Repositori studio tidak menyatakan lesen, jadi kodnya boleh dibaca tetapi tidak berlesen untuk penggunaan semula.
- **Sangat baharu dan belum disemak.** Pustaka mempunyai seorang penyumbang dan dua bintang dan dicipta pada 15 November 2026; studio dicipta pada 26 November 2026 dengan lapan commit dan dua bintang. Tiada keluaran diterbitkan bagi kedua-duanya. Kiraan penggunaan ialah seperti yang dibaca pada 28 November 2026.
- **Bergantung pada model.** Kualiti output studio bergantung pada JSON yang dikembalikan model; balasan yang cacat dan pilihan teori yang tidak sesuai kedua-duanya masuk ke dalam cangkerang tanpa perubahan.
