---
title: "Bagaimana AI Dapat Membantu Saya Memberikan Umpan Balik yang Lebih Baik dalam Skala Besar?"
created: "2026-09-16T15:58:20-04:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

Anggap Anda mengajar lima kelas dari satu mata kuliah dengan 30 siswa di setiap kelas. Anda menghabiskan hanya 10 menit memberi setiap siswa [[feedback|umpan balik individual]] pada satu tugas.

Itu 25 jam. Untuk satu tugas.

Sekarang anggap AI bisa memberi semua 150 siswa satu halaman komentar dalam beberapa menit. Bagaimana Anda mencari tahu apakah itu merupakan peningkatan?

Berikut pertanyaan yang mungkin Anda tanyakan kepada siswa saat berikutnya bertemu mereka.

> Apa yang Anda lakukan secara berbeda sebagai hasil dari umpan balik yang Anda terima pada tugas terakhir? Bisakah Anda menunjukkan contohnya?

Ngomong-ngomong, jika mereka tidak dapat memikirkan apa pun, kapan kesempatan berikutnya yang Anda beri kepada mereka untuk menggunakannya?

## Versi singkat

**Beri siswa sesuatu untuk dilakukan dengan umpan balik itu selama mereka masih bisa memakainya.** Komentar sehari sebelum tugas dikumpulkan mungkin jauh lebih berharga daripada satu halaman komentar dua minggu setelah dinilai.

Saya akan memakai AI untuk membantu siswa mendapatkan putaran pertama latihan, membantu saya mengidentifikasi masalah yang dialami beberapa siswa, dan membantu saya menyusun atau memperbaiki komentar. Saya akan mulai kecil. Coba satu kriteria pada satu tugas, minta siswa melakukan sesuatu dengan saran itu, dan lihat apa yang mereka lakukan pada tugas berikutnya.

## Pekerjaan siapa yang membaik?

Dalam [[farrokhnia-genai-feedback-student-revisions-2026|eksperimen pada 70 mahasiswa universitas yang menulis esai argumentatif dalam bahasa Persia]], salah satu cara memberi prompt kepada ChatGPT menghasilkan umpan balik dengan penilaian lebih tinggi daripada prompt yang lebih sederhana atau dosen berpengalaman. Apakah siswa yang mendapat umpan balik berperingkat lebih tinggi membuat perbaikan lebih besar dalam esai mereka? Peneliti tidak menemukan keuntungan itu.

Pertanyaan berbeda adalah apakah siswa dapat melakukan pekerjaan lebih baik pada tulisan yang *baru*. Dalam [[genai-feedback-design-multisite-experiment|studi pada 1.176 mahasiswa tingkat pertama di 48 kelas di empat universitas]], siswa mengerjakan argumen ilmiah. Sebagian menerima komentar AI secara langsung. Yang lain mengevaluasi pekerjaan mereka sendiri lebih dahulu. Kelompok lain mengevaluasi pekerjaan mereka, mendapat [[peer-assessment|umpan balik teman sebaya]], lalu mendapat umpan balik AI. Ada juga kelompok hanya teman sebaya.

Pada tugas berikutnya tanpa AI, kelompok yang mengevaluasi pekerjaan mereka sebelum mendapat komentar AI berbuat lebih baik daripada kelompok yang menerima komentar AI secara langsung. Itu perubahan yang bisa Anda coba di hampir semua mata kuliah. Ia tidak memerlukan model AI yang berbeda.

## Biarkan siswa lebih dahulu

Misalnya, sebelum meminta AI mengomentari laporan laboratorium, minta siswa melakukan hal berikut.

- Garis bawahi kesimpulan Anda.
- Soroti observasi atau pengukuran tertentu yang paling mendukungnya.
- Tandai dengan tanda tanya pernyataan yang Anda ragukan.
- Tentang apa Anda menginginkan pendapat kedua?

Anda mungkin terkejut betapa banyak yang direvisi sebelum siapa pun memberikan umpan balik. Jika teman sekelas membaca laporan berikutnya, minta teman itu menunjuk bukti yang menurutnya mendukung kesimpulan. Apakah mereka memilih bukti yang sama?

[[scaffolding-srl-feedback-genai-human-peers|Gu dan rekan]] menemukan keuntungan kecil aktivitas AI terstruktur dibandingkan tinjauan teman sebaya pada ukuran [[feedback-literacy|literasi umpan balik]]. Keduanya melibatkan dukungan untuk memakai umpan balik. Kemampuan menilai pekerjaan orang lain dan kesempatan mendapat respons langsung atas pertanyaan Anda sendiri memberi alasan baik untuk memasukkan keduanya.

Untuk tugas singkat, Anda mungkin hanya bertanya, "Bagian mana dari ini yang paling perlu saya periksa, dan mengapa?"

## Coba ini pada alat AI Anda sendiri

Berikut latihan kecil yang bisa Anda pakai di lokakarya fakultas. Ini adalah data dan respons contoh yang dibuat-buat.

**Tugasnya.** Gunakan hasil survei kelas kami untuk membuat satu klaim. Jelaskan satu keterbatasan buktinya.

**Draf siswa.** "Dua puluh dari 25 siswa yang menjawab survei mengatakan mereka menonton video tinjauan. Ini membuktikan bahwa menonton video meningkatkan nilai tes kami."

Beri alat itu tugas dan drafnya. Untuk percobaan pertama, minta ia memberi umpan balik kepada siswa. Untuk percobaan kedua, coba berikut.

> Berikan umpan balik tentang penggunaan bukti. Kutip bagian pekerjaan siswa yang Anda tanggapi. Identifikasi satu hal yang dilakukan siswa dengan baik. Ajukan satu pertanyaan yang akan membantu siswa memutuskan apa yang harus direvisi. Serahkan penulisan ulang kepada siswa. Jika ada informasi yang hilang, sebutkan apa yang hilang.

Sekarang lihat apa yang ia lakukan.

| Jika komentarnya berbunyi... | Apa yang akan saya lakukan dengannya |
| --- | --- |
| "Analisis yang luar biasa! Pertimbangkan menambahkan lebih banyak detail pendukung." | Hapus pujian untuk analisis yang belum dilakukan siswa. Detail mana yang hilang? |
| "Ubah 'membuktikan' menjadi 'menyarankan'." | Tanyakan apakah survei memuat *informasi apa pun* tentang nilai tes. Mengubah kata kerja tetap menyisakan klaim yang tidak didukung. |
| "Anda melaporkan baik jumlah yang menonton maupun jumlah yang menjawab. Apa yang survei katakan tentang nilai tes mereka?" | Simpan. Siswa punya pertanyaan spesifik untuk diselidiki. |
| "Berikut paragraf yang direvisi..." | Simpan untuk kemungkinan aktivitas perbandingan nanti. Lihat apa yang bisa dilakukan siswa lebih dulu. |

**Beri juga versi revisinya.** "Sebagian besar siswa yang menjawab mengatakan mereka menonton video. Kami tidak menanyakan nilai tes mereka."

Apakah alat itu mengenali bahwa siswa sudah menangani masalahnya? Atau ia menghasilkan satu halaman saran lagi karena Anda meminta umpan balik?

Lalu coba ide yang sama pada tugas berbeda tanpa AI. "Sebagian besar siswa yang datang ke sesi tinjauan mengatakan itu membantu. Bisakah kita menyimpulkan mereka berbuat lebih baik pada ujian?" Tanyakan kepada siswa informasi tambahan apa yang mereka inginkan dan mengapa.

Anda bisa memakai pertanyaan terakhir itu dengan seluruh kelas dalam beberapa menit. Jika sebagian besar siswa melewatkannya, saya akan meluangkan beberapa menit kelas untuk itu. Saya tidak akan mengirim 150 komentar individual lagi.

## Bagian mana dari ini yang bisa dilakukan AI untuk Anda?

**Sebelum siswa mengumpulkan.** Sediakan tugas, kriteria [[rubrics|rubrik]] yang relevan, dan satu atau dua contoh. Biarkan siswa memeriksa apakah mereka sudah menjawab pertanyaannya atau melewatkan informasi wajib. Minta sistem menunjuk bagian yang relevan. Hasil kosong atau "Saya tidak bisa memastikan" bisa menjadi jawaban yang sangat masuk akal.

**Saat Anda meninjau pekerjaan.** Coba minta AI mengkritik draf komentar *Anda*. "Apa yang saya anggap sudah bisa dilakukan siswa? Apakah ada langkah berikutnya yang spesifik?" Dalam [[learner-centered-feedback-ai|studi pada 21 dosen yang memakai PolyFeed]], guru memakai alat itu untuk mengidentifikasi kelalaian dan juga menghabiskan waktu menurunkan pujian dan menghapus saran. Sertakan waktu itu dalam perkiraan waktu yang dihemat.

**Sebelum merilis komentar.** Baca contoh apa yang akan dilihat siswa, termasuk komentar tentang pendekatan tidak biasa tetapi valid. Pertahankan kendali atas penilaian yang memengaruhi nilai, rujukan, atau catatan permanen. [[becerra-aicofe-feedback-2026|AICoFE]] menggambarkan bagaimana guru dapat memilih dan menyunting saran dari beberapa model. Dalam [[wang-triadic-llm-teacher-k12-writing-2026|studi menulis K-12 selama dua tahun]], pemilihan dan penyuntingan oleh guru berasosiasi dengan hasil menulis yang lebih kuat. Itu studi observasional, jadi kita tidak dapat mengisolasi efek suntingan guru.

**Setelah siswa merevisi.** Cari perubahan penalaran dalam [[writing-education|tulisan]]. Dalam [[tian-coders-disagree-icap-feedback-2026|studi tentang 100 komentar AI pada tulisan]], dua orang yang memakai [[icap-framework|kerangka ICAP]] sepakat tentang tingkat berpikir yang diminta dalam 73 kasus. Bahkan "tambahkan contoh" bisa berarti menyalin contoh yang sudah disediakan atau memikirkan sendiri. Anda dapat belajar lebih banyak dengan melihat contoh yang ditambahkan siswa dan bertanya mengapa mereka memilihnya.

## Apakah ini berhasil di luar mata kuliah menulis?

Anggap seorang siswa mengirimkan bukti matematika dan melewatkan satu langkah. "Nyatakan teorema mana yang membenarkan perpindahan dari baris 3 ke baris 4, dan tunjukkan bahwa syaratnya terpenuhi" memberi siswa sesuatu untuk dilakukan. Menyediakan teorema dan penerapannya mungkin justru sudah melengkapi buktinya.

Dalam [[gohr-formative-feedback-undergraduate-math-2026|studi tentang umpan balik matematika sarjana]], menyediakan skema penilaian dan contoh yang dikerjakan memperbaiki kesesuaian antara nilai model dan nilai pakar. Studi itu memakai 65 latihan yang ditulis penulis dan evaluator AI untuk menilai komentar. Seberapa baik siswa belajar menulis bukti berikutnya masih menjadi pertanyaan terbuka.

## Bagaimana jika siswa hanya menerima setiap saran?

Beri mereka beberapa nasihat buruk untuk latihan menolaknya. Contoh "membuktikan" menjadi "menyarankan" di atas bisa dipakai. Minta siswa menemukan saran yang akan mereka terima, ubah, atau tolak, dan jelaskan keputusan mereka dengan pekerjaan atau kriterianya. **Beri kredit untuk keputusan yang didukung baik untuk membiarkan sesuatu apa adanya.**

Dalam [[hawkins-feedback-literacy-ai-essay-writing|studi kecil yang melibatkan 32 mahasiswa psikologi]], kurang dari sepertiga memeriksa keluaran AI terhadap sumber internet lain. Mengetahui kapan dan bagaimana memeriksa adalah bagian dari apa yang perlu kita ajarkan. Lihat [[zhan-boud-dawson-genai-feedback-engagement|kerangka ini untuk membantu siswa meminta, menafsirkan, dan memakai umpan balik]] dan [[feedback-futures-genai|kumpulan penelitian ini tentang umpan balik dan pertimbangan manusia]].

Jangan menganggap siswa Anda berbagi preferensi AI juga. Dalam [[fong-chatgpt-feedback-evaluations-2026|perbandingan 45 komentar dosen]], peringkat ChatGPT tentang seberapa konstruktif komentar itu hanya berkorelasi moderat dengan peringkat siswa. Dan [[meyer-teacher-ai-feedback-writing-2026|studi pada 391 siswa sekolah menengah Jerman]] tidak menemukan perbedaan yang signifikan secara statistik antarkondisi pada revisi atau tulisan berikutnya. Waktu, mata pelajaran, siswa, dan kesempatan untuk merevisi semuanya perlu diperhatikan.

## Apa yang perlu dicoba pekan ini

Pilih komentar yang sudah Anda ketik lebih dari beberapa kali. Ubah menjadi pertanyaan yang dapat ditanyakan siswa kepada diri mereka sendiri. Taruh di tugas itu *sebelum* mereka mengumpulkannya. Jika Anda mau, biarkan siswa meminta pendapat kedua dari AI tentang satu pertanyaan itu.

Untuk pengembang, buat mudah bagi siswa untuk melihat bagian asli, saran, dan revisi mereka bersama-sama. Beri mereka cara menolak saran dan bertanya kepada manusia. Harap sertakan cara bagi perangkat lunak untuk berkata "Anda sudah menangani ini."

Untuk dosen, bandingkan pekerjaan asli dan revisi, periksa keterampilan itu lagi pada tugas berikutnya, dan lacak waktu Anda sendiri, termasuk waktu memperbaiki komentar AI. Lihat [[ai-feedback-quality|kualitas umpan balik AI]], [[writing-instruction-ai-best-practices|mengajar menulis dengan AI]], [[assessment-validity|validitas penilaian]], dan [[redesign-assessment-ai-era|merancang ulang penilaian]].
