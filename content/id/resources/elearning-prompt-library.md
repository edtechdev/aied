---
title: "Pustaka Prompt eLearning dan ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Dua repositori desain instruksional karya Sunil Iyer: pustaka 22 prompt AI siap salin-tempel yang masing-masing ditandai teori belajar yang diterapkannya, dan ActionMap Prompt Studio, pembangun khusus peramban yang mengubah tujuan kinerja dan SOP menjadi prompt JSON lalu merender balasan model dalam cangkang aksesibel yang tetap."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**Pustaka Prompt eLearning** adalah repositori GitHub karya Sunil Iyer yang mengumpulkan [[prompt-engineering|prompt AI]] yang ditulis untuk perancang instruksional, pengembang eLearning, dan manajer proyek L&D. Dua puluh dua berkas prompt berada dalam 7 folder kategori — [[learning-design|desain instruksional]], pengembangan konten, Articulate Storyline dan Rise, penilaian, manajemen proyek, jaminan mutu dan tinjauan, serta media AI. Setiap berkas adalah blok salin-tempel dengan placeholder dalam tanda kurung siku, dan setiap berkas menyebutkan [[learning-theories|teori belajar]] yang diterapkannya; dokumen referensi pendamping mendaftar 60 teori dalam 6 keluarga. Kerangka pemikiran penulis adalah bahwa prompt generik menghasilkan konten yang tampak instruksional tanpa berakar pada cara orang belajar, dan bahwa menandai setiap prompt dengan teori yang disebutkan adalah yang membuat kumpulan ini dapat digunakan.

**ActionMap Prompt Studio** adalah pendamping karya penulis yang sama dan hanya berjalan di peramban, di [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Alat ini menerima tujuan kinerja dan prosedur sumber, memilih teori primer dan sekunder dari kumpulan 60 teori yang sama, lalu menyusun prompt induk yang keluarannya dibatasi pada JSON. Prompt itu disalin secara manual ke Gemini, Claude, atau [[generative-ai|ChatGPT]]; balasannya ditempel kembali; dan cangkang kursus yang tetap merendernya menjadi satu berkas `.html` mandiri. Tidak ada yang berjalan di server, dan tidak ada kunci API yang terlibat.

## Apa yang dapat Anda lakukan dengannya

Pustaka ini disusun menurut tugas produksi, bukan menurut alat. Prompt desain instruksionalnya mencakup analisis kesenjangan terhadap [[bloom-taxonomy|taksonomi Bloom]], audit beban kognitif, pengubahan catatan SME menjadi rencana pelajaran, pemilihan teori, perencanaan modul sembilan peristiwa Gagné, pemetaan tindakan, dan audit aksesibilitas UDL. Prompt konten membangun kerangka storyboard, naskah narasi, dan tinjauan motivasi ARCS. Prompt Storyline dan Rise membahas logika pemicu, urutan blok Rise, dan spesifikasi interaksi HTML5; prompt penilaian mencakup skenario bercabang, bank soal, dan perencanaan evaluasi Kirkpatrick; dan dua prompt manajemen proyek serta dua prompt jaminan mutu melengkapi kumpulan ini.

Prompt-prompt itu tidak terikat alat — README menyatakan prompt tersebut berjalan di Claude, ChatGPT, atau Gemini — dan panduan kontribusi meminta setiap penulis menyertakan tiga sampai lima "Catatan" singkat berisi kiat iterasi.

Studio mengubah kumpulan teori yang sama menjadi jalur produksi dengan tiga langkah. Anda memasukkan tujuan dan SOP; mesin keputusan memilih teorinya dan menyematkan aturan kata kerja Bloom Revisi serta batas keterbacaan kelas 8 ke dalam prompt; Anda menyalin prompt itu ke sebuah model dan menempelkan JSON-nya kembali. Cangkang kemudian menyediakan tata letaknya, sehingga model yang menulis markup buruk tidak dapat merusak halaman.

Repositorinya memuat dua ekspor yang dibuat dari satu dokumen sumber, yakni SOP respons phishing: halaman belajar pasif dengan kartu balik dan penilaian Benar/Salah, serta simulasi yang dipetakan tindakan yang dibuka dengan surel eksekutif palsu dan melaporkan konsekuensinya pada garis waktu. Pasangan itu adalah demonstrasi paling jelas atas klaim penulis, dan itu perbandingan penulis sendiri, bukan uji independen.

Keluarannya adalah satu berkas HTML, yang menurut README cocok untuk hosting web, penyematan Rise 360, atau pembungkusan SCORM.

## Untuk siapa

Untuk perancang instruksional dan pengembang teknologi pendidikan yang menginginkan titik awal bertanda teori ketimbang kotak prompt kosong, serta tim L&D yang membangun kursus Articulate Rise atau Storyline. Cocok bagi orang yang sudah tahu teori mana yang pas untuk sebuah proyek dan menginginkan perancah prompt. Ini kumpulan produksi profesional yang diarahkan pada pembelajaran orang dewasa dan [[professional-training|di tempat kerja]], bukan alat kelas bagi siswa.

Studio cocok untuk orang yang sama pada tahap yang lebih lanjut, ketika hasil yang diserahkan adalah skenario, bukan dokumen. Alat ini meminta prosedur sumber, jadi ia alat kerja atau kepatuhan sebelum menjadi alat pengajaran.

## Catatan dan peringatan

- **Jumlahnya tidak cocok.** Lencana README dan tabel kategorinya sama-sama menyebut 23 prompt; repositori berisi 22 berkas prompt Markdown, dan tabel indeksnya sendiri berhenti di 22.
- **Penandaan teori adalah pemetaan penulis sendiri.** Tidak ada yang memvalidasi bahwa sebuah prompt menerapkan teori yang disebutkannya. "Berbasis bukti" dan "siap produksi" adalah klaim penulis, dan setiap keluaran tetap perlu diperiksa oleh ahli bidang sebelum masuk ke kursus. Pustaka 60 teori di studio adalah pemetaan tak tervalidasi yang sama.
- **Aksesibilitas adalah klaim, bukan audit.** Cangkang studio digambarkan terkunci dan sesuai WCAG 2.1 AA, dan tidak ada pemeriksaan pihak ketiga yang dilaporkan. Perlakukan itu sebagai titik awal yang lebih baik daripada halaman tulisan model, bukan sebagai catatan kepatuhan.
- **Perbandingan demo adalah milik penulis.** Dua ekspor dari satu SOP menampilkan halaman pasif di samping simulasi yang dipetakan tindakan; apakah yang kedua lebih banyak mengajarkan tidak diukur.
- **Lisensinya berbeda antara keduanya.** Pustaka prompt berlisensi MIT, bebas disalin dan diadaptasi dengan atribusi. Repositori studio tidak menyatakan lisensi, jadi kodenya dapat dibaca tetapi tidak berlisensi untuk digunakan kembali.
- **Sangat muda dan belum ditinjau.** Pustaka memiliki satu kontributor dan dua bintang serta dibuat pada 15 November 2026; studio dibuat pada 26 November 2026 dengan delapan commit dan dua bintang. Tidak ada rilis yang diterbitkan untuk keduanya. Angka adopsi adalah sebagaimana dibaca pada 28 November 2026.
- **Bergantung pada model.** Mutu keluaran studio bergantung pada JSON yang dikembalikan model; balasan yang cacat dan pilihan teori yang tidak cocok keduanya masuk ke cangkang tanpa perubahan.
