---
title: "Apa Saja Temuan Utama dari Penelitian AI dalam Pendidikan, dan Apa yang Seharusnya Kita Lakukan Secara Berbeda?"
created: "2026-12-11T20:33:00-05:00"
updated: "2026-12-12T20:30:00-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
contributors: [editor]
confidence: high
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
ai_assist:
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-11"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

## Jika Anda hanya punya satu menit

Mungkin temuan terpenting dari [[ai-education|penelitian AI dalam pendidikan]] adalah bahwa **AI dapat membantu Anda tampil lebih baik pada suatu tugas sambil membuat Anda kurang mampu mengerjakan pekerjaan serupa sendirian.**

AI juga dapat membantu Anda belajar melakukan hal-hal yang sebelumnya tidak bisa Anda lakukan.

Sebagai contoh, misalkan Anda memberi hampir 1.000 siswa [[secondary-education|sekolah menengah]] beberapa soal matematika untuk dilatih. Sebagian siswa boleh memakai buku teks dan catatan mereka, sebagian lain juga boleh memakai [[conversational-ai|chatbot]] AI serbaguna, dan kelompok ketiga mendapat akses ke [[intelligent-tutoring|tutor AI]] yang dirancang dengan bantuan guru mereka.

**Menurut Anda kelompok mana yang akan tampil paling baik pada ujian berikutnya ketika tidak ada siswa yang boleh memakai AI?**

Inilah yang ditemukan [[generative-ai-guardrails-harm-learning|Bastani dan rekan-rekan (2025)]].

| Siswa yang memakai… | Kinerja pada soal latihan | Kinerja pada ujian berikutnya tanpa AI |
| --- | --- | --- |
| Tanpa AI | Kelompok pembanding | Kelompok pembanding |
| Chatbot AI serbaguna | 48% lebih tinggi | 17% lebih rendah |
| Tutor AI yang dirancang untuk mendukung pembelajaran | 127% lebih tinggi | Tidak ada perbedaan signifikan |

Kedua alat AI memakai model dasar yang sama (GPT-4). Para guru membantu merancang salah satunya agar memberikan petunjuk, mengantisipasi kesalahan umum, dan membimbing siswa melewati soal. Yang lain mirip dengan yang mungkin ditemui siswa saat memakai chatbot serbaguna. Angka persentase tersebut adalah selisih relatif terhadap kelompok yang berlatih tanpa AI.

Sebagai catatan, perhatikan bahwa bahkan siswa yang tampil **127% lebih baik** pada soal latihan mereka tidak tampil jauh lebih baik pada ujian.

Namun dalam [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|eksperimen lain yang melibatkan mahasiswa fisika]], siswa yang memakai tutor AI yang dirancang khusus memperoleh lebih dari dua kali lipat [[learning-gains|perolehan belajar]] median siswa yang mengikuti kelas [[active-learning|pembelajaran aktif]], dalam waktu lebih singkat. Ini berlaku untuk dua pelajaran tertentu, dengan pembelajaran diukur tak lama setelahnya.

Jadi, apakah AI membantu atau merugikan pembelajaran?

Nah, apakah orang lain membantu Anda mengerjakan pekerjaan rumah membantu atau merugikan pembelajaran Anda?

Jawabannya mungkin cukup bergantung pada apa yang Anda dan orang lain itu lakukan.

Jika saya harus merangkum implikasi ribuan artikel penelitian menjadi beberapa rekomendasi, rekomendasinya adalah sebagai berikut.

- **Perhatikan apa yang sedang dipelajari orang yang memakai AI.** Menyelesaikan suatu aktivitas pendidikan dengan berhasil dan belajar dari aktivitas itu adalah dua hal yang berbeda.
- **Pakai AI untuk menciptakan kesempatan tambahan untuk berlatih, mendapat [[feedback|umpan balik]], mengeksplorasi gagasan, dan menerapkan apa yang sedang Anda pelajari.** Berhati-hatilah terutama dalam memakainya untuk menghilangkan kesempatan-kesempatan itu.
- **Jangan menganggap Anda akan mengenali ketika AI keliru, atau ketika Anda menjadi terlalu bergantung padanya.** Kita tidak terlalu pandai dalam keduanya (lihat [[automation-bias|bias otomasi]] dan [[metacognition|metakognisi]]).
- **Pertimbangkan ulang sebagian praktik pendidikan kita yang sudah ada.** AI memperlihatkan masalah pada cara kita selama ini mengajar, menilai, memotivasi, dan mendukung siswa.
- **Pelajari lebih lanjut tentang bagaimana orang belajar.** Memahami pembelajaran, motivasi, perilaku manusia, dan pengajaran yang efektif mungkin akan lebih lama berguna bagi Anda daripada mengetahui cara memakai alat AI tertentu.

## Anda siapa?

- [Saya seorang siswa](#jika-anda-seorang-siswa)
- [Saya seorang pengajar atau guru](#jika-anda-seorang-pengajar-atau-guru)
- [Saya orang tua atau pengasuh](#jika-anda-orang-tua-atau-pengasuh)
- [Saya seorang perancang pembelajaran](#jika-anda-seorang-perancang-pembelajaran)
- [Saya menyediakan pengembangan fakultas atau profesional](#jika-anda-menyediakan-pengembangan-fakultas-atau-profesional)
- [Saya mengembangkan perangkat lunak pendidikan atau alat AI](#jika-anda-mengembangkan-perangkat-lunak-pendidikan-atau-alat-ai)
- [Saya administrator pendidikan atau pembuat kebijakan](#jika-anda-administrator-pendidikan-atau-pembuat-kebijakan)
- [Saya melakukan penelitian pendidikan](#jika-anda-melakukan-penelitian-pendidikan)

Anda mungkin juga akan menemukan sebagian saran untuk kelompok lain berguna.

## Jika Anda seorang siswa

**Versi singkat.** Sebagian cara paling menggoda untuk memakai AI agar sekolah lebih mudah juga dapat membuat Anda lebih sulit berhasil pada mata kuliah berikutnya dan dalam karier Anda. Untungnya, ada beberapa cara yang relatif sederhana untuk memakai AI yang benar-benar dapat membantu Anda belajar lebih banyak dan memanfaatkan waktu belajar Anda dengan lebih baik.

### Berapa banyak yang sebenarnya Anda pelajari?

Pikirkan tugas terakhir yang Anda selesaikan dengan bantuan AI.

- Jika Anda harus menyelesaikan tugas serupa besok tanpa AI, seberapa baik menurut Anda Anda akan mengerjakannya?
- Dapatkah Anda menjelaskan jawaban Anda kepada orang lain? Dapatkah Anda menjelaskan mengapa beberapa jawaban alternatif salah?
- Jika AI memberi Anda jawaban yang salah, seberapa besar kemungkinan Anda menyadarinya?
- Pernahkah Anda memperoleh nilai bagus pada pekerjaan rumah tetapi kemudian terkejut karena nilai ujian Anda atas materi yang sama buruk?

Sebelum membaca lebih jauh, Anda mungkin benar-benar mencoba menjawab salah satu soal dari tugas itu tanpa melihat jawaban Anda sebelumnya.

Bagaimana hasilnya?

### "Tapi saya memahami semua yang dijelaskan AI kepada saya."

Mungkin memang begitu. Sayangnya, memahami sesuatu saat orang lain menjelaskannya belum tentu berarti Anda akan dapat mengingat atau menerapkannya nanti.

Pernahkah Anda menonton seseorang memainkan alat musik, bermain olahraga, menggambar, atau menyelesaikan soal matematika dan berpikir itu tampak cukup mudah, sampai Anda mencobanya sendiri?

Sesuatu yang serupa terjadi ketika Anda belajar. Membaca ulang catatan, menonton video, dan membaca penjelasan buatan AI semuanya dapat memberi Anda *perasaan tahu* yang menyesatkan.

Psikolog mempelajari ini sebagai bagian dari [[metacognition|metakognisi]] (kemampuan kita memantau dan mengatur pemikiran serta pembelajaran kita sendiri).

Dalam satu [[kreijkes-llm-note-taking-reading-comprehension-2026|studi yang melibatkan siswa di tujuh sekolah menengah]], siswa mempelajari peristiwa sejarah dengan menulis catatan, berinteraksi dengan chatbot AI, atau melakukan keduanya.

Siswa merasa memakai chatbot lebih mudah, lebih menyenangkan, dan lebih membantu daripada menulis catatan.

Tiga hari kemudian, siswa memperoleh skor lebih tinggi setelah menulis catatan daripada setelah memakai chatbot saja pada **ketiga ukuran pembelajaran**, termasuk [[reading-education|pemahaman bacaan]].

Sayangnya, seberapa banyak Anda *merasa* sedang belajar belum tentu merupakan indikasi yang baik tentang seberapa banyak yang sebenarnya Anda pelajari.

### "Mengapa saya perlu mempelajari ini jika AI bisa melakukannya untuk saya?"

Itu sebenarnya pertanyaan yang bagus, dan pertanyaan yang seharusnya siap dijawab pengajar Anda.

Ada hal-hal tertentu yang mungkin tidak perlu lagi Anda habiskan banyak waktu untuk mempelajarinya di masa depan.

Namun, misalkan Anda mempekerjakan seseorang untuk menyiapkan pajak Anda, merancang jembatan, mendiagnosis kondisi medis, atau mengembangkan perangkat lunak untuk bisnis Anda.

Apakah Anda akan nyaman mempekerjakan seseorang yang tahu cara meminta AI melakukan hal-hal itu tetapi tidak dapat memberi tahu Anda apakah hasilnya benar?

Salah satu kesulitan menjadi [[reducing-over-reliance|terlalu bergantung pada AI]] ketika Anda baru pertama kali mempelajari sesuatu adalah Anda mungkin melewati sebagian pengalaman yang pada akhirnya akan memungkinkan Anda memakai AI secara efektif dan mengenali kesalahannya.

Semakin banyak yang Anda ketahui tentang suatu subjek, semakin besar potensi AI berguna bagi Anda.

### Beberapa saran untuk belajar dengan AI

**1. Coba jawab pertanyaannya sendiri lebih dulu.**

Bahkan jika Anda cukup yakin akan salah.

Mencoba menjawab pertanyaan dapat membantu Anda mengenali celah dalam pemahaman Anda dan memberi Anda sesuatu yang spesifik untuk dicari ketika Anda mendapat umpan balik.

Jika Anda sama sekali tidak tahu harus mulai dari mana, mintalah [[worked-examples|contoh yang dikerjakan]] tentang cara menyelesaikan soal serupa.

**2. Minta AI menguji Anda alih-alih hanya menjelaskan sesuatu kepada Anda.**

Salah satu strategi belajar paling efektif adalah [[retrieval-spacing-interleaving|latihan pengambilan]] (menguji diri sendiri).

Sebagai contoh, Anda mungkin mencoba prompt berikut dengan materi yang boleh Anda bagikan.

> Saya sedang belajar untuk ujian psikologi pengantar. Ajukan satu pertanyaan setiap kali berdasarkan tujuan pembelajaran ini. Sertakan situasi di mana saya harus menerapkan apa yang telah saya pelajari. Tunggu jawaban saya sebelum memberi umpan balik. Jika saya salah, bantu saya mencari tahu mengapa. Sesekali ajukan pertanyaan berbeda tentang sesuatu yang saya lewatkan sebelumnya.

Anda mungkin akan merasa ini lebih sulit daripada meminta AI membuatkan panduan belajar untuk Anda.

Itulah sebagian alasan melakukannya.

**3. Pakai AI untuk membantu Anda mencari tahu mengapa Anda salah.**

> Inilah cara saya mencoba menyelesaikan soal ini. Pada titik mana saya mulai salah? Jangan selesaikan sisa soalnya untuk saya dulu.

**4. Sebarkan belajar Anda selama beberapa hari.**

Minta AI membantu Anda merencanakan beberapa sesi belajar yang lebih singkat. Sesekali kembali dan latih materi dari awal semester.

Mampu menjawab pertanyaan lima menit setelah mempelajari sesuatu adalah pencapaian yang jauh lebih mudah daripada mampu menjawabnya dua pekan kemudian.

**5. Minta pendapat kedua (terutama ketika AI setuju dengan Anda).**

Alat AI kadang setuju dengan pengguna bahkan ketika pengguna salah (lihat [[ai-sycophancy|sikofansi AI]]).

Periksa informasi penting terhadap buku teks, materi kuliah, sumber asli, pengajar, tutor, dan sebagainya.

**6. Cari tahu penggunaan AI apa yang diizinkan pada setiap tugas.**

Sesuatu yang dianjurkan di satu mata kuliah mungkin dianggap menyontek di mata kuliah lain. Bahkan dalam mata kuliah yang sama, penggunaan AI yang pantas dapat berbeda dari tugas ke tugas.

Dan jika Anda memakai AI karena Anda kewalahan, bingung, tertinggal dalam pekerjaan, atau khawatir gagal, pertimbangkan memberi tahu pengajar Anda bahwa Anda mengalami kesulitan. Anda mungkin memiliki jauh lebih banyak pilihan untuk [[help-seeking|mendapat bantuan]] daripada yang Anda sadari.

### Sesuatu untuk dicoba pekan ini

Sebelum ujian berikutnya, perkirakan nilai yang akan Anda peroleh. Lalu kerjakan ujian latihan tanpa melihat catatan atau mendapat bantuan AI.

Bandingkan perkiraan dan nilai aktual Anda.

Anda mungkin mempelajari sesuatu yang jauh lebih berguna tentang cara bersiap untuk ujian Anda daripada yang akan Anda peroleh dari menghabiskan waktu yang sama untuk membaca ulang catatan.

**Lihat juga**

- [[study-with-ai|Bagaimana Saya Sebaiknya Memakai AI untuk Belajar secara Efektif?]]
- [[prepare-students-ai-careers|Bagaimana Saya Bersiap untuk Karier yang Melibatkan AI?]]
- [[verify-ai-output|Bagaimana Saya Dapat Memverifikasi Informasi yang Dihasilkan AI?]]
- [[cognitive-offloading|Offloading Kognitif]]
- [[help-seeking|Pencarian Bantuan]]

## Jika Anda seorang pengajar atau guru

**Versi singkat.** Jika ada satu hal yang saya sarankan untuk dilakukan sebagai respons terhadap AI, itu adalah mempertimbangkan ulang apa yang sebenarnya harus dilakukan siswa agar berhasil di mata kuliah Anda. Seberapa dekat hal itu dengan apa yang ingin Anda ajarkan kepada mereka?

### Eksperimen pikiran singkat

Bayangkan seorang siswa yang melakukan hal berikut.

- Tidak menghadiri kuliah Anda atau menonton [[video-education|video pengajaran]] Anda.
- Tidak membaca bacaan yang ditugaskan.
- Memakai AI untuk menyelesaikan sebagian besar pekerjaan rumah, makalah, dan kiriman diskusi.
- Menghafal cukup banyak informasi untuk lulus kuis atau ujian yang tersisa.
- Menyelesaikan semester dengan sedikit tambahan pengetahuan atau keterampilan.

Nilai apa yang berpotensi diperoleh siswa itu di mata kuliah Anda?

A? B? C?

Sekarang bayangkan siswa lain yang membaca semua bacaan, menghadiri kelas, bergulat dengan tugas, membuat kesalahan, mendapat umpan balik, dan meningkatkan pemahaman serta keterampilannya secara substansial sepanjang semester.

Bisakah siswa itu berpotensi memperoleh nilai lebih rendah daripada siswa pertama?

Jika bisa, Anda mungkin perlu mempertimbangkan ulang beberapa aspek desain mata kuliah dan praktik penilaian Anda.

Sebagai catatan, versi tertentu dari masalah ini sudah ada jauh sebelum ChatGPT.

### "Masalah terbesar saya dengan AI adalah siswa memakainya untuk menyontek."

Itu tentu kekhawatiran yang sah.

Namun, bayangkan besok seseorang menciptakan [[ai-detection|detektor AI]] yang sepenuhnya akurat dan bekerja dengan setiap alat AI saat ini dan di masa depan.

Berapa persentase siswa Anda yang sekarang akan melakukan hal berikut?

- Membaca bacaan yang ditugaskan?
- Mulai mengerjakan tugas lebih awal?
- Belajar dengan lebih efektif?
- Mencari bantuan ketika menghadapi kesulitan?
- Menerapkan umpan balik yang Anda berikan?
- Mengingat dan memakai apa yang mereka pelajari enam bulan setelah menyelesaikan mata kuliah Anda?

Menghilangkan satu cara menghindari pembelajaran belum tentu membuat siswa terlibat dalam aktivitas yang akan membantu mereka belajar.

Dan tentu saja kita saat ini tidak memiliki apa pun yang menyerupai detektor AI yang sepenuhnya akurat. Detektor yang ada dapat salah mengenali tulisan manusia, gagal mengenali tulisan buatan AI, dan memengaruhi sebagian kelompok siswa secara tidak proporsional. Saya menyarankan agar skor detektor tidak dipakai untuk menetapkan bahwa seorang siswa menyontek.

Lihat [[should-we-use-ai-detectors|Apakah Kita Perlu Memakai Detektor AI?]].

### Pertimbangkan ulang apa yang dinilai tugas Anda

Misalkan salah satu tujuan pembelajaran Anda adalah agar siswa mampu mengevaluasi kredibilitas informasi.

Anda mewajibkan siswa menulis makalah penelitian yang memuat lima sumber ilmiah.

Sebelumnya, dalam proses menyelesaikan tugas itu, siswa mungkin harus melakukan semua hal berikut.

1. Mengenali pertanyaan yang dapat diteliti.
2. Mencari informasi yang relevan.
3. Membaca dan membandingkan beberapa sumber.
4. Mengevaluasi kredibilitas sumber-sumber itu.
5. Mendamaikan temuan yang saling bertentangan.
6. Mengembangkan dan mengomunikasikan argumen berbasis bukti.

AI kini berpotensi menyelesaikan keenam langkah itu.

Bahkan jika makalah yang dihasilkan sangat baik, berapa banyak yang dapat Anda simpulkan tentang kemampuan siswa untuk melakukan salah satu hal itu?

Ini adalah persoalan [[assessment-validity|validitas penilaian]].

Anda mungkin mempertimbangkan memasukkan beberapa aktivitas berikut ke dalam tugas.

| Daripada sepenuhnya bergantung pada… | Anda mungkin juga meminta siswa… |
| --- | --- |
| Daftar pustaka | Menjelaskan mengapa mereka menyertakan satu sumber dan menolak sumber lain. |
| [[meta-analysis-systematic-review|Tinjauan pustaka]] | Mendamaikan dua temuan penelitian yang tampak bertentangan. |
| Soal matematika yang sudah dikerjakan | Mendiagnosis kesalahan dalam solusi orang lain. |
| Laporan praktikum | Menjelaskan hasil yang tidak terduga dan mengusulkan eksperimen lanjutan. |
| Program komputer | Mengubah program sebagai respons terhadap kebutuhan baru. |
| Kiriman diskusi | Menanggapi keberatan spesifik seorang teman kelas dan mempertimbangkan ulang posisi awal mereka. |
| Makalah akhir | Menjelaskan dua revisi substantif yang mereka lakukan dan alasannya. |

Tentu saja, AI juga berpotensi membantu siswa menyelesaikan aktivitas tambahan ini.

Itulah salah satu alasan saya tidak akan menghabiskan terlalu banyak waktu mencoba menciptakan tugas yang sepenuhnya kebal AI. Sebaliknya, cobalah mengumpulkan beberapa jenis bukti pembelajaran siswa yang berbeda, termasuk kesempatan bagi siswa untuk menunjukkan pemahaman mereka dalam kondisi yang sesuai dengan keterampilan yang Anda nilai.

Untuk [[asynchronous-online-courses-ai|mata kuliah daring asinkron]], ini mungkin mencakup konferensi individual singkat, penjelasan terekam yang aksesibel, kasus interaktif, atau kesempatan berkala untuk menerapkan materi yang telah dipelajari pada situasi yang tidak dikenal.

Lihat [[redesign-assessment-ai-era|Merancang Ulang Penilaian untuk Era AI]].

### Pertimbangkan ulang mengapa siswa Anda memakai AI

Jika seorang siswa memakai AI untuk menyelesaikan tugas Anda bagi mereka, apa yang menyebabkan perilaku itu?

Mungkin siswa…

- Melihat sedikit relevansi dalam tugas itu.
- Percaya semua orang lain memakai AI.
- Menunggu sampai menit terakhir.
- Tidak percaya mereka mampu menyelesaikan tugas itu dengan berhasil.
- Bekerja dua pekerjaan dan merawat anggota keluarga.
- Tidak tahu cara belajar atau memulai.
- Lebih khawatir kehilangan poin daripada tentang belajar.
- Telah menemukan bahwa mereka dapat memperoleh nilai lebih baik dengan meminta AI menyelesaikan tugas itu.

Apakah intervensi yang sama akan bekerja sama baiknya untuk kedelapan siswa ini?

Mungkin tidak.

Beberapa teori psikologis yang mapan dapat membantu kita memikirkan persoalan ini.

| Teori atau kerangka | Pertanyaan yang mungkin Anda ajukan tentang mata kuliah Anda |
| --- | --- |
| [[self-determination-theory|Teori Determinasi Diri]] | Apakah siswa memiliki pilihan yang bermakna? Kesempatan merasakan keberhasilan? Koneksi dengan orang lain? |
| [[theory-of-planned-behavior|Teori Perilaku Terencana]] | Apa yang diyakini siswa tentang memakai AI? Menurut mereka, apa yang dilakukan teman kelas? Seberapa mampu mereka merasa dapat menyelesaikan pekerjaannya sendiri? |
| [[self-efficacy|Efikasi Diri]] | Apakah siswa memiliki bukti yang cukup bahwa mereka dapat berhasil melalui usaha mereka sendiri? |
| [[self-regulated-learning|Pembelajaran yang Diatur Sendiri]] | Apakah siswa telah belajar cara merencanakan, memantau pemahaman mereka, mendapat bantuan, dan menyesuaikan strategi belajar mereka? |
| [[belonging|Rasa Memiliki Sosial]] | Apakah siswa merasa nyaman mengakui bahwa mereka mengalami kesulitan? |

Hal-hal ini menunjukkan jauh lebih banyak kemungkinan untuk menangani [[ai-misuse-learning-harm|penyalahgunaan AI]] daripada sekadar menambahkan satu paragraf lagi ke silabus Anda.

Sebagai contoh, jika penundaan ikut menyebabkan penyalahgunaan AI, Anda mungkin meminta siswa menyelesaikan lima menit pertama tugas besar selama kelas atau sebagai bagian dari aktivitas daring yang lebih awal.

Jika siswa meragukan kemampuan mereka untuk berhasil, berikan contoh perjuangan dan peningkatan siswa sebelumnya, kesempatan berlatih dengan risiko rendah, dan umpan balik yang benar-benar dapat mereka pakai sebelum menerima nilai akhir.

### "Tapi siswa akan memakai AI di karier mereka. Bukankah kita harus membiarkan mereka memakainya sekarang?"

Sering kali, ya.

Namun, pertimbangkan perbedaan antara apa yang mungkin dipelajari seorang akuntan berpengalaman dan seorang mahasiswa akuntansi pemula dari memakai AI untuk menyiapkan laporan keuangan.

Akuntan itu mungkin menghemat waktu menyelesaikan sesuatu yang sudah dipelajarinya. Mahasiswa itu mungkin menghemat waktu dengan melewati aktivitas yang seharusnya membuatnya belajar cara melakukannya.

Anda mungkin membedakan tiga tujuan pengajaran yang berbeda.

- **Belajar melakukan suatu keterampilan secara mandiri.** Minta siswa berlatih dan menunjukkan keterampilan itu sendiri, dengan dukungan pengajaran yang pantas.
- **Belajar melakukan suatu keterampilan dengan AI.** Ajari siswa cara memakai AI secara efektif dan cara mengenali serta memperbaiki kesalahannya.
- **Belajar kapan dan apakah akan memakai AI.** Minta siswa membandingkan alternatif dan membenarkan keputusan mereka.

Ketiganya berpotensi menjadi tujuan pembelajaran dalam mata kuliah yang sama.

### Buat kebijakan AI Anda lebih spesifik

Daripada hanya memberi tahu siswa bahwa AI diizinkan atau dilarang, berikan beberapa contoh yang terkait dengan tugas tertentu.

Sebagai contoh, untuk makalah penelitian, Anda mungkin memberi siswa pedoman berikut.

- **Dianjurkan.** Minta AI menyarankan kemungkinan kontraargumen terhadap tesis Anda sendiri.
- **Diizinkan dengan pengungkapan.** Dapatkan umpan balik tentang organisasi draf Anda dan jelaskan saran mana yang Anda masukkan.
- **Tidak diizinkan.** Mengumpulkan analisis buatan AI atas sumber yang belum Anda baca.

Jelaskan mengapa Anda membuat pembedaan ini dalam kaitannya dengan apa yang sedang dipelajari siswa. Lihat [[course-ai-policy|Mengembangkan Kebijakan AI Mata Kuliah]].

### Bagaimana dengan memakai AI sendiri?

Ada beberapa temuan yang menjanjikan di sini juga.

Dalam [[roy-chatgpt-lesson-preparation-nfer-2024|studi acak yang melibatkan 68 sekolah menengah di Inggris]], guru sains yang memakai ChatGPT menghabiskan sekitar 56 menit sepekan untuk menyiapkan pelajaran dan sumber daya bagi kelas yang diteliti, dibandingkan dengan 82 menit pada kelompok pembanding. Peninjau independen tidak menemukan perbedaan signifikan dalam mutu materinya.

Beberapa hal yang mungkin Anda coba pakai AI untuknya antara lain sebagai berikut.

- Menghasilkan contoh dan noncontoh dari konsep yang sulit.
- Mengenali potensi miskonsepsi atau aspek tugas yang membingungkan.
- Mengembangkan soal latihan tambahan dengan umpan balik.
- Membuat kasus dan skenario yang relevan dengan minat dan tujuan karier siswa.
- Menyarankan cara alternatif menjelaskan sesuatu yang membuat siswa kesulitan.
- Mengenali kemungkinan ketidakselarasan antara tujuan pembelajaran, aktivitas, dan penilaian Anda.

Saya akan jauh lebih berhati-hati dalam menyerahkan [[ai-grading-fairness-reliability|penilaian]], [[ai-feedback-at-scale|umpan balik yang berkonsekuensi]], dan keputusan tentang siswa individual kepada AI. Tinjau sendiri materi yang dihasilkan dan lindungi [[privacy|privasi siswa]].

Anda mungkin juga mempertimbangkan apa yang bisa Anda lakukan dengan waktu yang Anda hemat. Sebagai contoh, dapatkah Anda memakai sedikit lebih banyak waktu itu untuk berinteraksi dengan siswa yang mungkin menerima perhatian individual yang relatif sedikit?

### Sesuatu untuk dicoba sebelum semester berikutnya

Pilih satu tugas penting di mata kuliah Anda. Selesaikan sendiri tugas itu dengan memakai AI, dalam kondisi yang mirip dengan yang tersedia bagi siswa Anda.

Lalu ajukan pertanyaan-pertanyaan berikut kepada diri sendiri.

1. Apa yang harus saya ketahui untuk menyelesaikan tugas ini?
2. Apa yang bisa tetap berhasil saya lakukan meskipun saya sama sekali tidak tahu tentangnya?
3. Mana dari hal-hal itu yang sebenarnya ingin saya ajarkan kepada siswa saya?
4. Perubahan apa yang bisa saya lakukan untuk memberi siswa lebih banyak latihan dan memberi saya bukti pembelajaran mereka yang lebih baik?

**Lihat juga**

- [[reducing-over-reliance|Bagaimana Saya Mencegah Siswa Terlalu Bergantung pada AI?]]
- [[reduce-ai-cheating|Bagaimana Saya Dapat Mengurangi Kecurangan Terkait AI?]]
- [[incorporating-ai-literacy|Bagaimana Saya Dapat Memasukkan Literasi AI ke Mata Kuliah Saya?]]
- [[asynchronous-online-courses-ai|AI dalam Mata Kuliah Daring Asinkron]]
- [[what-not-to-do-ai-education|Apa yang Harus Dihindari Pendidik Saat Menggunakan AI?]]

## Jika Anda orang tua atau pengasuh

**Versi singkat.** Perhatikan setidaknya sama besarnya pada apa yang mulai mampu dilakukan anak Anda seperti pada nilai mereka dan apakah mereka sudah menyelesaikan pekerjaan rumah.

### Kapan Anda perlu khawatir?

Misalkan anak Anda dulu menghabiskan satu jam menyelesaikan pekerjaan rumah matematikanya, sering macet, dan sesekali meminta bantuan Anda.

Sekarang mereka menyelesaikan pekerjaan rumahnya dalam 15 menit, hampir semua benar, dan jarang meminta bantuan.

Apakah Anda akan menganggap itu kabar baik?

Bisa jadi memang. Mereka mungkin telah mengembangkan pemahaman yang jauh lebih baik tentang materinya.

Bisa juga berarti ada orang atau sesuatu lain yang semakin banyak mengerjakan pekerjaannya untuk mereka.

Dalam [[generative-ai-guardrails-harm-learning|eksperimen besar yang melibatkan siswa matematika sekolah menengah]], siswa yang mendapat akses ke chatbot AI serbaguna tampil 48% lebih baik pada soal latihan tetapi kemudian tampil 17% lebih buruk pada ujian tanpa AI daripada siswa yang berlatih tanpa alat itu.

### "Anak saya seharusnya tidak perlu bantuan dengan pekerjaan rumahnya."

Sebenarnya, mempelajari [[help-seeking|bagaimana dan kapan mendapat bantuan]] adalah keterampilan penting tersendiri.

Pertimbangkan beberapa cara berbeda Anda dapat membantu seorang anak belajar bersepeda.

Anda bisa memegang sepeda itu selama mereka belajar menjaga keseimbangan, menunjukkan cara memakai rem, atau membantu mereka bangkit lagi setelah jatuh.

Anda juga bisa menaruh mereka di kereta gandeng sepeda dan menariknya keliling lingkungan.

Anda mungkin akan jauh lebih maju dengan pendekatan yang terakhir.

Persoalan yang sama berlaku pada bantuan pekerjaan rumah dari orang tua, tutor, saudara, dan AI.

### Beberapa hal yang dapat Anda coba

- Sesekali minta anak Anda mengajari Anda sesuatu yang baru mereka pelajari.
- Tanyakan apa yang awalnya mereka anggap sulit dan apa yang membantu mereka memahaminya.
- Minta mereka menunjukkan satu contoh sesuatu yang keliru menurut AI.
- Dorong mereka mencoba mengerjakan soal sebelum meminta bantuan, bila pantas.
- Jika mereka kesulitan, bantu mereka merumuskan pertanyaan spesifik untuk guru mereka.
- Tanyakan kepada guru mereka penggunaan AI apa yang pantas untuk aktivitas yang mereka kerjakan.
- Cari tahu informasi apa yang dikumpulkan alat AI, untuk usia berapa alat itu dimaksudkan, dan pengawasan atau izin apa yang diperlukan.

Anda belum tentu harus mengetahui jawabannya sendiri untuk bisa membantu.

Sebagai contoh, dengan alat yang disetujui dan sesuai usia, Anda mungkin mengajukan pertanyaan berikut.

> Anak saya kesulitan memahami mengapa 1/4 lebih kecil daripada 1/3. Sarankan aktivitas yang bisa kami lakukan bersama dengan benda-benda yang ada di rumah. Sertakan beberapa pertanyaan yang bisa saya ajukan untuk mengetahui apa yang mereka pikirkan.

Anda mungkin akhirnya melipat dua kertas identik, satu menjadi tiga bagian dan satu lagi menjadi empat bagian. Minta anak Anda menebak kertas mana yang akan lebih besar sebelum Anda menumpuknya.

Sebagai catatan, meminta anak menjelaskan apa yang mereka pikirkan dapat jauh lebih informatif daripada sekadar mengetahui apakah jawaban mereka benar.

### Bagaimana jika anak saya dituduh memakai AI untuk menyontek?

Tanyakan bukti apa yang tersedia, apa yang dikatakan instruksi tugas, dan apakah anak Anda punya kesempatan menjelaskan pekerjaannya.

[[should-we-use-ai-detectors|Skor detektor AI]] semata tidak dapat menetapkan bahwa seorang siswa menyontek.

Dan jika anak Anda menjadi terlalu bergantung pada AI, cobalah cari tahu mengapa. [[anxiety-and-stress|Kecemasan]], kesulitan dengan materinya, kurangnya kepercayaan diri, tekanan waktu, dan ketidakpastian tentang harapan mungkin memerlukan jenis dukungan yang berbeda.

**Lihat juga**

- [[parents-and-families|Orang Tua dan Keluarga]]
- [[ai-guidance-children-under-13|Panduan Penggunaan AI untuk Anak di Bawah 13 Tahun]]
- [[ai-anxiety-wellbeing|Kecemasan dan Kesejahteraan Terkait AI]]

## Jika Anda seorang perancang pembelajaran

**Versi singkat.** Ketika memasukkan AI ke dalam aktivitas belajar, kenali dengan tepat aktivitas intelektual mana yang Anda pindahkan ke AI dan mana yang Anda biarkan untuk pembelajar.

### Siapa yang melakukan pembelajarannya?

Misalkan Anda telah mengembangkan pelajaran daring yang sebelumnya mengharuskan siswa melakukan hal berikut.

- Membaca beberapa artikel.
- Mengenali gagasan paling penting.
- Membandingkan penjelasan yang berbeda.
- Menyusun gagasan-gagasan itu menjadi peta konsep.
- Menjelaskan hubungan di antara konsep-konsepnya.

Anda memutuskan membuat pelajaran itu lebih menarik dan aksesibel dengan memasukkan alat AI yang meringkas artikel, mengenali gagasan utama, menghasilkan peta konsep, dan menjelaskan hubungan di antara konsep-konsepnya.

Siswa menyukainya. Mereka menyelesaikan aktivitas itu dalam separuh waktu.

Apa yang terjadi pada tujuan pembelajarannya?

Anda mungkin baru saja berhasil mengotomatiskan sebagian besar aktivitas belajarnya.

### "Tapi kita mengurangi beban kognitif."

Mengurangi [[cognitive-load-theory|beban kognitif]] memang dapat membantu, terutama bagi siswa yang belum akrab dengan suatu subjek.

Namun, implikasi pengajarannya cukup bergantung pada *aktivitas kognitif mana* yang Anda hilangkan.

Sebagai contoh, pertimbangkan dua penggunaan AI dalam mata kuliah sejarah.

- AI membantu siswa menavigasi kumpulan dokumen sejarah yang terorganisasi dengan buruk.
- AI mengenali perspektif yang bertentangan dalam dokumen-dokumen itu dan mengembangkan tafsiran tentang mengapa keduanya berbeda.

Jika tujuan pembelajarannya melibatkan penafsiran catatan sejarah yang bertentangan, ada perbedaan yang cukup penting antara kedua penggunaan ini.

Ringkasan buatan AI yang sama mungkin sangat membantu untuk satu tujuan pembelajaran dan kontraproduktif untuk tujuan lain.

Lihat [[cognitive-offloading|Offloading Kognitif]] dan [[worked-examples|Contoh yang Dikerjakan]].

### Pertimbangkan ulang apa yang merupakan aktivitas belajar interaktif

Salah satu kerangka yang menurut saya sangat berguna untuk memikirkan aktivitas pengajaran yang diperkaya AI adalah [[icap-framework|kerangka ICAP]] Michelene Chi.

Pertimbangkan empat cara berbeda memasukkan penjelasan buatan AI ke dalam pelajaran.

| Jenis keterlibatan | Contoh |
| --- | --- |
| Pasif | Membaca penjelasan buatan AI. |
| Aktif | Menyorot bagian penting dari penjelasan itu. |
| Konstruktif | Mengembangkan penjelasan alternatif atau mengenali asumsi yang tidak dinyatakan. |
| Interaktif | Bekerja dengan siswa lain untuk menyelesaikan ketidaksepakatan tentang penjelasan itu, dengan membangun penalaran satu sama lain. |

Sekadar berinteraksi dengan chatbot belum tentu merupakan keterlibatan interaktif dalam pengertian yang dimaksud kerangka ini. Seorang siswa dapat melakukan percakapan panjang dengan alat AI sambil menyumbang sangat sedikit pemikiran orisinal.

### Rancang untuk mengurangi ketergantungan pada dukungan pengajaran

Ada sejarah panjang penelitian tentang [[scaffolding|perancah]], [[worked-examples|contoh yang dikerjakan]], magang kognitif, dan latihan terbimbing yang sangat relevan untuk merancang aktivitas belajar berbantuan AI.

Sebagai contoh, Anda mungkin merancang urutan di mana siswa melakukan hal berikut.

1. Mempelajari contoh seseorang menyelesaikan soal dan menjelaskan keputusannya.
2. Menyelesaikan soal yang sebagian sudah dikerjakan.
3. Menyelesaikan soal dengan petunjuk yang tersedia.
4. Menyelesaikan soal serupa secara mandiri.
5. Menerapkan apa yang telah mereka pelajari pada situasi yang tidak dikenal.
6. Mengevaluasi solusi buatan AI yang memuat kesalahan yang masuk akal.

AI dapat berguna dalam mengembangkan dan mendukung setiap aktivitas itu.

Jumlah dan jenis bantuan yang dibutuhkan siswa akan sangat bervariasi menurut [[prior-knowledge|pengetahuan awal]] mereka. Mewajibkan pemula total bergulat tanpa batas sebelum menerima penjelasan apa pun bisa sama kontraproduktifnya dengan segera memberikan setiap jawaban.

### Pertimbangkan ulang apa yang Anda maksud dengan aksesibilitas

AI dapat memberikan bantuan yang sangat berguna untuk transkripsi, penerjemahan, representasi alternatif, pengorganisasian, membaca, dan komunikasi.

Berhati-hatilah dalam menganggap bahwa suatu akomodasi mengganggu pembelajaran hanya karena akomodasi itu mempermudah sesuatu.

Sebagai contoh, jika seorang siswa memakai [[speech-and-voice-technologies|teks-ke-ucapan]] untuk mengakses buku teks [[biology-education|biologi]], dan tujuan Anda adalah memahami respirasi sel, tujuan pendidikan apa yang dilayani dengan mempersulit siswa itu mengakses teksnya?

Jawabannya mungkin berbeda dalam aktivitas yang dirancang khusus untuk menilai kelancaran membaca mandiri.

Lihat [[ai-disabled-neurodivergent-learners|Bagaimana AI Dapat Mendukung Pembelajar Difabel dan Neurodivergen?]].

### Sesuatu untuk dicoba pada proyek desain Anda berikutnya

Tambahkan dua kolom ke dokumen keselarasan mata kuliah atau papan cerita Anda yang sudah ada.

| Tujuan pembelajaran | Apa yang sebenarnya dilakukan pembelajar? | Apa yang dilakukan AI? |
| --- | --- | --- |
| Mengevaluasi penjelasan yang bersaing | Mengenali asumsi dan menimbang bukti | Menyediakan penjelasan alternatif untuk dievaluasi |
| Mendiagnosis kesalahan | Menemukan dan menjelaskan kesalahannya | Menghasilkan contoh yang memuat kesalahan umum |
| Berkomunikasi dengan klien | Mengajukan pertanyaan dan menanggapi kekhawatiran | Menyimulasikan klien dengan kebutuhan tertentu |
| Mengembangkan argumen | Memilih bukti dan mempertahankan posisi | Mengajukan keberatan dan mengenali kemungkinan kelemahan |

Jika sebagian besar kata kerja dalam tujuan pembelajaran Anda telah berpindah ke kolom AI, Anda mungkin perlu meninjau ulang desain Anda.

**Lihat juga**

- [[designing-ai-into-learning|Merancang AI ke dalam Pembelajaran]]
- [[learning-design|Desain Pembelajaran]]
- [[transfer-of-learning|Transfer Pembelajaran]]
- [[universal-design-for-learning|Desain Universal untuk Pembelajaran]]

## Jika Anda menyediakan pengembangan fakultas atau profesional

**Versi singkat.** Pertimbangkan untuk menghabiskan lebih sedikit waktu pengembangan profesional Anda untuk mendemonstrasikan apa yang bisa dilakukan AI dan lebih banyak waktu untuk membantu pendidik mempertimbangkan ulang apa yang mereka minta siswa lakukan.

### Seberapa efektif lokakarya AI terakhir Anda?

Berapa persentase peserta yang kemudian melakukan salah satu hal berikut?

- Mengubah tugas atau penilaian.
- Mengubah cara mereka memberikan umpan balik.
- Memasukkan aktivitas [[ai-literacy|literasi AI]] ke dalam mata kuliah.
- Mengubah cara mereka menangani dugaan pelanggaran akademik.
- Mengumpulkan bukti pembelajaran siswa yang lebih baik.

Bagaimana Anda mengetahuinya?

Kita kadang membuat asumsi yang sama tentang pembelajaran fakultas seperti yang kita dorong agar dipertimbangkan ulang fakultas tentang pembelajaran siswa.

Kita memberikan presentasi, mendemonstrasikan beberapa alat yang menarik, membagikan daftar sumber daya, dan bertanya kepada peserta seberapa berguna pengalaman itu menurut mereka.

Lalu kita berharap mereka akan menerapkan apa yang mereka pelajari.

### "Fakultas perlu menjadi lebih nyaman memakai AI."

Sebagian memang perlu.

Yang lain mungkin perlu menjadi sedikit kurang nyaman dengan beberapa cara mereka sudah memakainya.

Dalam [[ai-literacy-assessment-misalignment|studi yang melibatkan 288 guru]], peneliti membandingkan literasi AI yang dilaporkan sendiri oleh guru dengan kinerja mereka pada asesmen literasi AI.

Di antara para peserta, 43 secara konsisten menilai diri mereka relatif tinggi sementara tampil kurang baik pada asesmen. Lima puluh sembilan lainnya menunjukkan pola sebaliknya. Secara keseluruhan, hubungan antara kompetensi yang dipersepsikan dan yang ditunjukkan lemah. Studi ini tersedia sebagai pracetak dan melibatkan guru K–12, jadi saya akan berhati-hati dalam menggeneralisasi angka pastinya ke fakultas [[higher-ed|perguruan tinggi]].

Meningkatkan kepercayaan diri dalam memakai AI dan meningkatkan kompetensi dalam memakai AI adalah tujuan pengembangan profesional yang berbeda.

### Beberapa alternatif untuk lokakarya alat AI tradisional

**1. Minta peserta mencoba menyelesaikan tugas mereka sendiri dengan memakai AI.**

Minta mereka mengenali apa yang bisa dihindari siswa untuk dipelajari sambil tetap berhasil menyelesaikan tugas itu.

Lalu beri mereka waktu untuk merancang ulang tugas itu.

**2. Minta peserta mengevaluasi beberapa contoh nyata.**

Berikut beberapa kemungkinan, dengan memakai contoh fiktif atau yang telah dideidentifikasi secara pantas bila perlu.

- Tiga makalah siswa, sebagian ditulis dengan bantuan AI.
- Beberapa soal pilihan ganda buatan AI yang memuat berbagai jenis masalah.
- Umpan balik buatan AI atas tanggapan siswa yang sengaja dibuat cacat.
- Kasus [[academic-integrity|integritas akademik]] siswa yang melibatkan bukti ambigu.
- Rencana pelajaran buatan AI yang tampak mengesankan tetapi menyediakan sedikit kesempatan bagi siswa untuk berlatih.

Minta peserta mengambil keputusan secara individual sebelum mendiskusikannya dengan kolega.

**3. Masukkan prediksi dan umpan balik ke dalam lokakarya Anda.**

Sebelum menyajikan temuan penelitian, minta peserta memprediksinya.

Sebagai contoh, dalam [[generative-ai-guardrails-harm-learning|eksperimen matematika sekolah menengah]], siswa berlatih dengan chatbot serbaguna, tutor AI yang dirancang khusus, atau tanpa AI. Menurut peserta, kelompok mana yang akan tampil paling baik pada ujian tanpa AI? Seberapa yakin mereka bahwa mereka dapat mengenali tulisan buatan AI?

Orang mungkin lebih cenderung mempertimbangkan ulang suatu keyakinan ketika mereka lebih dulu punya kesempatan menyadari bahwa mereka memegangnya.

Lihat [[refutation-text|Teks Refutasi]] dan [[misconceptions|Miskonsepsi]].

**4. Kembangkan komunitas belajar yang [[discipline-specific-aied|spesifik menurut disiplin]].**

Seorang pengajar bahasa Inggris, pengajar pengelasan, pengajar keperawatan, dan pengajar kalkulus mungkin memiliki kekhawatiran yang sangat berbeda tentang AI.

Beri peserta kesempatan bekerja dengan kolega pada masalah tertentu yang terkait dengan pengajaran disiplin mereka.

**5. Tindak lanjuti setelah lokakarya.**

Sebagai contoh, Anda mungkin menyelenggarakan program tiga sesi.

| Sesi | Aktivitas |
| --- | --- |
| Sebelum semester | Merancang ulang tugas yang sudah ada bersama kolega. |
| Selama semester | Memeriksa pekerjaan siswa, pertanyaan siswa, dan kesulitan yang tidak terduga. |
| Setelah semester | Mengevaluasi hasilnya, merevisi tugas, dan membagikan contoh. |

### Sesuatu untuk dipertimbangkan ulang

Misalkan setiap alat AI yang Anda demonstrasikan dalam lokakarya tahun lalu hilang besok.

Berapa banyak dari apa yang dipelajari peserta yang masih akan berguna bagi mereka?

Pengetahuan tentang [[assessment|desain penilaian]], [[motivation|motivasi siswa]], [[feedback|umpan balik]], [[learning-theories|ilmu pembelajaran]], [[accessibility|aksesibilitas]], [[verify-ai-output|verifikasi]], dan [[ethics|pengambilan keputusan etis]] mungkin akan bertahan melewati cukup banyak perubahan teknologi.

Saya akan menjadikan hal-hal itu tema berulang di sepanjang program pengembangan profesional AI.

**Lihat juga**

- [[faculty-development-ai|Bagaimana Saya Merancang Pengembangan Fakultas untuk AI yang Benar-benar Mengubah Praktik?]]
- [[faculty-ai-competencies|Kompetensi AI Fakultas]]
- [[educational-development|Pengembangan Pendidikan]]

## Jika Anda mengembangkan perangkat lunak pendidikan atau alat AI

**Versi singkat.** Salah satu fitur terpenting dari alat AI pendidikan mungkin adalah apa yang pada akhirnya dibantu untuk mampu dilakukan pembelajar tanpa alat itu.

### Apakah produk Anda akan lolos uji ini?

Misalkan siswa memakai aplikasi pendidikan Anda selama satu semester penuh.

Skor mereka di dalam aplikasi meningkat. Mereka menyelesaikan lebih banyak aktivitas. Mereka melaporkan bahwa aplikasi itu membantu. Guru melaporkan bahwa aplikasi itu menghemat waktu mereka.

Lalu seseorang secara independen menilai kemampuan siswa menerapkan apa yang telah mereka pelajari pada masalah yang tidak dikenal.

Tidak ada perbedaan antara siswa yang memakai aplikasi Anda dan siswa yang tidak.

Apakah Anda masih akan menganggap produk Anda berhasil?

Mungkin saja, bergantung pada tujuannya dan biayanya. Tetapi jika Anda mengklaim produk itu meningkatkan pembelajaran, Anda punya masalah.

### "Begitu AI di baliknya cukup cerdas, kita akan punya tutor yang sangat baik."

Bayangkan mempekerjakan tutor kalkulus yang dapat melakukan hal berikut.

- Menyelesaikan setiap soal di buku teks Anda dengan benar.
- Segera menghasilkan penjelasan untuk setiap solusi.
- Memberi siswa jawaban lengkap setiap kali mereka memintanya.

Tutor itu jarang mengetahui apa yang dipikirkan siswa, tidak menyadari ketika siswa menjadi semakin bergantung pada bantuan, dan tidak tahu apa yang diingat siswa dari satu sesi ke sesi berikutnya.

Apakah Anda akan menganggap orang itu tutor yang sangat baik?

Mengetahui banyak tentang suatu subjek dan mengetahui cara membantu orang lain mempelajari subjek itu adalah kompetensi yang berbeda.

Pembedaan ini memiliki sejarah panjang dalam penelitian pendidikan (lihat [[tpack|pengetahuan konten pedagogis dan TPACK]]).

### Setiap keputusan antarmuka berpotensi menjadi keputusan pengajaran

Pertimbangkan beberapa alternatif yang tersedia ketika siswa menghadapi soal yang sulit.

| Fitur | Alternatif yang layak diselidiki |
| --- | --- |
| Tampilkan jawaban | Tampilkan contoh yang dikerjakan yang terkait |
| Hasilkan penjelasan | Tanyakan lebih dulu apa yang menurut siswa sedang terjadi |
| Tulis ulang esai saya | Kenali satu bagian yang perlu diperjelas |
| Beri saya petunjuk lain | Minta siswa menerapkan petunjuk sebelumnya |
| Selamat! | Jelaskan bagian penalaran mana yang efektif |
| Lanjut ke pelajaran berikutnya | Jadwalkan kesempatan nanti untuk mengambil dan menerapkan konsep itu |
| Tampilkan skor penguasaan | Tunjukkan apa yang dapat dilakukan siswa secara mandiri dan dengan bantuan |

Ini adalah hipotesis desain yang layak diuji. Sebagian siswa membutuhkan pengajaran yang lebih eksplisit, dan menjadikan setiap interaksi rangkaian [[socratic-method|pertanyaan Sokrates]] tanpa akhir dapat membuat frustrasi dan tidak efektif.

### Pertimbangkan mengembangkan alat AI untuk orang yang membantu siswa belajar

Salah satu contoh yang lebih menarik adalah [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Alih-alih menggantikan tutor manusia dengan AI, peneliti mengembangkan alat AI yang memberikan saran kepada tutor manusia selama sesi bimbingan.

Dalam eksperimen acak, siswa yang tutornya mendapat akses ke alat itu **4 poin persentase lebih mungkin menunjukkan penguasaan** topik pada tiket keluar. Di antara siswa yang bekerja dengan tutor dengan penilaian lebih rendah, selisihnya 9 poin persentase.

Ini menunjukkan beberapa alternatif menarik untuk mengembangkan chatbot siswa serbaguna yang lain.

Sebagai contoh, bagaimana jika AI membantu pengajar atau tutor melakukan salah satu hal berikut?

- Mengenali miskonsepsi mendasar seorang siswa.
- Menemukan pertanyaan lanjutan yang berguna.
- Menyadari bahwa beberapa siswa mengalami kesulitan yang sama.
- Mengembangkan representasi berbeda dari konsep yang sulit.
- Mengetahui siswa mana yang tidak mendapat kesempatan berpartisipasi.

### Pertimbangkan ulang apa arti personalisasi

Memberi setiap siswa penjelasan yang sedikit berbeda tentang materi yang sama adalah salah satu bentuk [[personalized-learning|personalisasi]] yang relatif terbatas.

Misalkan dua siswa menjawab soal matematika yang sama dengan salah.

Yang satu tidak memahami pecahan. Yang lain memahami pecahan dengan sangat baik tetapi salah menafsirkan rumusan pertanyaannya.

Mereka mungkin memerlukan intervensi pengajaran yang berbeda.

[[adaptive-learning|Sistem adaptif]] yang benar-benar berguna harus membantu mengenali perbedaan itu, mengakui ketidakpastian tentang diagnosisnya, dan memberi siswa serta pengajar kesempatan mengoreksi asumsinya.

### Apa yang seharusnya Anda ukur?

Selain [[usability-research|kegunaan]], keterlibatan, penyelesaian, dan kepuasan, pertimbangkan mengukur hal-hal berikut.

- Kinerja pada asesmen yang dikembangkan secara independen.
- Retensi beberapa pekan atau bulan kemudian.
- [[transfer-of-learning|Transfer ke masalah dan situasi yang tidak dikenal]].
- Perubahan jumlah bantuan yang dibutuhkan siswa.
- Kemampuan siswa mengenali kesalahannya sendiri.
- Perbedaan hasil di antara siswa dengan tingkat pengetahuan awal, kemahiran bahasa, dan kebutuhan [[accessibility|aksesibilitas]] yang berbeda.
- Pekerjaan tambahan yang diciptakan sistem bagi pengajar.
- Apa yang terjadi ketika sistem memberikan panduan yang keliru atau tidak pantas.

Dan beri fakultas serta siswa kendali yang bermakna atas cara sistem beroperasi dan apa yang terjadi pada data mereka.

**Lihat juga**

- [[designing-educational-ai-software|Praktik Terbaik untuk Merancang Perangkat Lunak AI Pendidikan]]
- [[developing-ai-tutor|Mengembangkan Tutor AI]]
- [[what-personalized-learning-means|Apa Arti Pembelajaran yang Dipersonalisasi?]]
- [[checking-whether-educational-ai-works|Memeriksa Apakah AI Pendidikan Berfungsi]]
- [[pedagogical-safety|Keselamatan Pedagogis]]

## Jika Anda administrator pendidikan atau pembuat kebijakan

**Versi singkat.** Sebelum menghabiskan banyak uang untuk AI, kenali masalah pendidikan yang ingin Anda selesaikan dan bagaimana Anda akan menentukan apakah masalah itu sudah terselesaikan. Sertakan kemungkinan bahwa sesuatu selain AI adalah investasi yang lebih baik.

### Misalkan Anda punya tambahan \$100.000 untuk meningkatkan keberhasilan siswa.

Mana dari berikut ini yang akan Anda investasikan?

- Asisten AI di seluruh kampus.
- Tutor manusia tambahan.
- Asisten AI untuk tutor yang sudah ada.
- Layanan deteksi AI.
- Waktu pembebasan fakultas untuk merancang ulang mata kuliah dengan pendaftaran besar.
- Layanan penasihat akademik tambahan.
- Program pengembangan fakultas.
- Bantuan keuangan darurat untuk siswa.

Informasi apa yang Anda butuhkan untuk mengambil keputusan itu?

Sekarang pertimbangkan bagaimana institusi Anda saat ini mengambil keputusan tentang pembelian produk AI.

Apakah alternatif-alternatifnya dibandingkan satu sama lain?

### "Kita perlu strategi AI."

Mungkin memang perlu.

Anda mungkin juga ingin mempertimbangkan apakah strategi yang sudah ada untuk meningkatkan pembelajaran siswa, retensi, aksesibilitas, persiapan tenaga kerja, dan efektivitas fakultas sudah memadai dalam menangani peluang dan masalah yang terkait dengan AI.

Sebagai contoh, jika siswa tidak memanfaatkan layanan bimbingan yang sudah ada, menyediakan tutor AI 24 jam sehari mungkin membantu mengatasi kesulitan penjadwalan.

Namun mungkin jauh kurang membantu bagi siswa yang tidak menyadari bahwa mereka kesulitan, merasa malu meminta bantuan, atau tidak tahu cara merumuskan pertanyaan yang berguna.

Menyediakan akses ke sumber daya pendidikan dan membuat siswa memperoleh manfaat dari sumber daya itu adalah dua masalah yang berbeda.

Lihat [[help-seeking|Pencarian Bantuan]] dan [[student-support-and-success|Dukungan dan Keberhasilan Siswa]].

### Pertimbangkan ulang cara Anda mengembangkan kebijakan AI

Berikut cara yang relatif sederhana untuk mengevaluasi [[educational-policy-ai|kebijakan AI]] institusi Anda.

Beri sekelompok siswa, anggota fakultas, penasihat, dan administrator skenario yang sama.

Sebagai contoh, bayangkan seorang siswa melakukan masing-masing hal berikut.

- Memakai AI untuk menerjemahkan instruksi tugas.
- Memakai AI untuk menghasilkan kerangka makalah.
- Memakai AI untuk mengenali kesalahan tata bahasa.
- Memakai AI untuk menulis ulang beberapa paragraf.
- Memakai AI untuk menjelaskan mengapa program komputernya tidak berfungsi.
- Memakai AI untuk menghasilkan soal latihan dari catatannya.
- Memakai alat aksesibilitas yang memuat [[generative-ai|AI generatif]].

Minta peserta menunjukkan apakah setiap aktivitas diizinkan, dilarang, memerlukan pengungkapan, atau bergantung pada tugas tertentu.

Lalu bandingkan jawaban mereka.

Jika orang yang bertanggung jawab mengembangkan dan menegakkan kebijakan itu tidak dapat sepakat tentang cara menerapkannya pada situasi umum, Anda mungkin perlu mempertimbangkan ulang seberapa wajar mengharapkan siswa memahaminya.

### Berhati-hatilah khususnya pada keputusan otomatis yang memengaruhi siswa

Alat AI berpotensi membantu penilaian, bimbingan akademik, mengenali siswa yang kesulitan, dan mengalokasikan layanan dukungan.

Alat itu juga dapat merugikan kelompok siswa tertentu secara sistematis.

Sebagai contoh, dalam [[ai-scoring-language-bias-physics|studi atas 116 penjelasan tertulis tentang konsep fisika]], peneliti mengevaluasi 11 pendekatan [[automated-assessment|penilaian otomatis]] yang berbeda. Semuanya cenderung meremehkan pemahaman konseptual pada penjelasan dengan kualitas bahasa lebih rendah.

Menariknya, masalah serupa juga telah dikenali pada penilai manusia.

Skor akurasi atau kesepakatan secara keseluruhan dapat menyembunyikan perbedaan yang sangat berkonsekuensi dalam hal siapa yang menerima penilaian tidak akurat.

Untuk setiap penggunaan AI yang berkonsekuensi, saya ingin jawaban atas beberapa pertanyaan.

- Siapa yang bertanggung jawab meninjau keputusan?
- Bagaimana siswa dapat mempertanyakan atau mengajukan banding atas suatu keputusan?
- Seberapa sering sistem membuat kesalahan, dan pada siapa?
- Informasi apa yang dikumpulkan dan disimpan?
- Apa yang terjadi jika siswa tidak dapat atau lebih memilih tidak memakai sistem itu?
- Apa yang terjadi jika vendor mengubah ketentuan, model, atau harganya?

### Beberapa pertanyaan untuk vendor AI

1. Apa yang sebenarnya dipelajari siswa sebagai hasil memakai produk Anda?
2. Bagaimana pembelajaran itu diukur?
3. Apa yang dilakukan siswa di kelompok pembanding?
4. Seberapa baik siswa tampil ketika mereka tidak memakai produk Anda?
5. Berapa banyak yang mereka ingat beberapa pekan atau bulan kemudian?
6. Siswa mana yang paling sedikit memperoleh manfaat?
7. Apakah ada orang yang independen dari perusahaan Anda yang mereplikasi temuannya?
8. Waktu, pelatihan, dukungan, dan infrastruktur fakultas tambahan apa yang akan kami butuhkan?
9. Apakah kami akan memperoleh hasil serupa dengan memakai sesuatu yang jauh lebih murah?
10. Bukti apa yang akan meyakinkan Anda bahwa produk Anda tidak pantas untuk institusi kami?

Pertanyaan terakhir mungkin sangat menarik.

### Sesuatu yang layak diinvestasikan apa pun alat AI yang Anda beli

Beri fakultas waktu, bantuan, dan kesempatan bekerja dengan kolega dan perancang pembelajaran untuk memperbaiki mata kuliah dan penilaian mereka.

Investasi pada kemampuan anggota fakultas untuk merancang pengalaman belajar yang efektif, mengevaluasi bukti, dan memakai pertimbangan profesional mungkin akan terus memberi manfaat bagi siswa jauh setelah langganan AI Anda saat ini berakhir.

**Lihat juga**

- [[institutional-ai-policy|Bagaimana Cara Menulis dan Menerapkan Kebijakan AI Institusional?]]
- [[adopting-ai-options-and-issues|Pilihan dan Persoalan dalam Mengadopsi AI]]
- [[governance|Tata Kelola AI]]
- [[equity-in-ai-education|Keadilan dalam Pendidikan AI]]
- [[should-we-use-ai-detectors|Apakah Kita Perlu Memakai Detektor AI?]]

## Jika Anda melakukan penelitian pendidikan

**Versi singkat.** Kita bisa menggunakan jauh lebih banyak penelitian tentang bagaimana orang belajar, mengembangkan keahlian, mengubah perilaku, dan berinteraksi satu sama lain dalam lingkungan yang melibatkan AI. Sudah cukup banyak studi yang menunjukkan bahwa AI dapat menghasilkan sesuatu.

### Apa yang berhak disimpulkan seseorang dari studi Anda?

Misalkan Anda menemukan bahwa siswa yang memakai AI melakukan semua hal berikut.

- Menyelesaikan tugas lebih cepat.
- Menghasilkan makalah dengan kualitas lebih tinggi.
- Melaporkan kepuasan lebih besar.
- Melaporkan bahwa mereka belajar lebih banyak.
- Menerima nilai mata kuliah lebih tinggi.

Apakah Anda berhak menyimpulkan bahwa AI meningkatkan pembelajaran siswa?

Mungkin. Tetapi Anda juga bisa memperoleh kelima hasil itu dalam situasi di mana siswa belajar lebih sedikit.

Ini adalah salah satu masalah metodologis yang lebih berkonsekuensi dalam [[research-methods-aied|penelitian AI dalam pendidikan]].

### Pertimbangkan ulang variabel terikatnya

Pertimbangkan pembedaan berikut.

| Jika Anda tertarik pada… | Berhati-hatilah dalam sepenuhnya bergantung pada… | Pertimbangkan juga mengukur… |
| --- | --- | --- |
| Pembelajaran | Mutu pekerjaan berbantuan AI | Kinerja mandiri dan retensi tertunda |
| [[critical-thinking|Berpikir kritis]] | Skala berpikir kritis laporan diri | Evaluasi klaim dan bukti yang tidak dikenal |
| Literasi AI | Kepercayaan diri memakai AI | Deteksi dan koreksi kesalahan AI yang masuk akal |
| Metakognisi | Persepsi peningkatan | Akurasi prediksi tentang kinerja sendiri |
| Keterlibatan | Klik, pesan, dan waktu pada tugas | Penjelasan, revisi, pertanyaan, dan penalaran |
| [[ai-feedback-quality|Efektivitas umpan balik]] | Mutu umpan balik yang dihasilkan | Cara pembelajar memakai umpan balik dan tampil setelahnya |
| [[creativity|Kreativitas]] | Mutu produk yang dihasilkan | Penciptaan gagasan secara mandiri dan keragaman solusi setelahnya |
| Pengembangan fakultas | Kehadiran dan kepuasan | Perubahan [[pedagogy|praktik pengajaran]] dan [[student-experience|pengalaman siswa]] |
| Keadilan | Kinerja rata-rata | Perbedaan manfaat, kesalahan, dan akses antar kelompok |

Lihat [[self-report-measures|Ukuran Laporan Diri]] dan [[assessment-validity|Validitas Penilaian]].

### "Apakah AI meningkatkan pembelajaran?"

Apakah memakai buku meningkatkan pembelajaran?

Apakah bekerja dengan orang lain meningkatkan pembelajaran?

Apakah memakai internet meningkatkan pembelajaran?

Semua ini berpotensi menjadi pertanyaan yang dapat diteliti, meskipun Anda mungkin kesulitan mengetahui apa yang harus dilakukan dengan jawabannya.

Sistem AI dapat berfungsi sebagai buku teks, kunci jawaban, tutor, pasien simulasi, penyunting, kolaborator, kalkulator, mesin pencari, pelatih, atau seseorang yang menyelesaikan pekerjaan rumah Anda untuk Anda.

Kadang dalam percakapan yang sama.

Kita membutuhkan jauh lebih banyak kekhususan tentang apa yang dilakukan orang dengan AI, apa yang seharusnya mereka lakukan jika tidak memakainya, dan apa yang berubah sebagai akibatnya.

### Perhatikan lebih saksama kondisi pembanding

Misalkan tutor AI memberi siswa latihan individual, umpan balik segera, contoh yang dikerjakan, petunjuk, dan kesempatan memperbaiki kesalahan mereka.

Siswa di kelompok pembanding mendengarkan ceramah.

Jika kelompok AI tampil lebih baik, berapa banyak selisih itu dapat diatribusikan kepada AI?

Apa yang akan terjadi jika Anda memberi kelompok pembanding kesempatan latihan, umpan balik, contoh, dan petunjuk yang sama dengan memakai materi pengajaran konvensional?

Ini adalah variasi dari perdebatan yang sudah berlangsung puluhan tahun dalam penelitian teknologi pendidikan tentang kontribusi relatif media dan metode pengajaran.

AI mempersulit perdebatan itu, karena AI dapat secara dinamis ikut serta dalam dan mengubah metode pengajarannya sendiri.

### Pertimbangkan beberapa perspektif teoretis alternatif

Banyak pembahasan tentang AI melibatkan asumsi implisit bahwa pengetahuan adalah sesuatu yang dapat dipindahkan dari satu sistem pemrosesan informasi ke sistem lain.

Jika pembelajaran terutama terdiri dari menerima informasi yang akurat dan berformat pantas, masalah pendidikannya akan jauh lebih sederhana daripada kenyataannya.

Beberapa perspektif lain menyarankan pertanyaan penelitian yang berbeda.

| Perspektif teoretis | Contoh pertanyaan penelitian |
| --- | --- |
| [[constructivist|Konstruktivisme]] | Bagaimana bantuan AI memengaruhi pembentukan dan revisi penjelasan pembelajar sendiri? |
| [[sociocultural-learning|Pembelajaran Sosiokultural]] | Bagaimana AI mengubah partisipasi, magang, dialog, dan hubungan dalam suatu komunitas belajar? |
| [[distributed-cognition|Kognisi Terdistribusi]] | Kemampuan apa yang muncul dari aktivitas gabungan manusia, sistem AI, dan sumber daya lain? |
| [[embodied-learning|Pembelajaran Terwujud]] | Apa yang terjadi ketika manipulasi fisik, persepsi, eksperimen, dan tindakan digantikan oleh penjelasan berbasis bahasa? |
| [[situated-learning|Pembelajaran Tersituasi]] | Apakah pembelajar dapat menerapkan apa yang mereka pelajari melalui aktivitas berbantuan AI dalam situasi di mana pengetahuan itu benar-benar dibutuhkan? |
| [[self-determination-theory|Teori Determinasi Diri]] | Dalam kondisi apa AI mendukung atau melemahkan [[self-determination-theory|otonomi, kompetensi, dan hubungan]]? |
| [[activity-theory-aied|Teori Aktivitas]] | Bagaimana kehadiran AI mengubah tujuan, peran, aturan, dan pembagian kerja dalam suatu aktivitas pendidikan? |

Sebagai contoh, bayangkan mencoba mengajari seseorang bersepeda sepenuhnya melalui percakapan dengan tutor AI yang sangat berpengetahuan.

Sekarang pertimbangkan seberapa banyak pemahaman kita tentang konsep yang lebih abstrak (gaya, kesetimbangan, percepatan, limit, laju perubahan, dan sebagainya) mungkin juga melibatkan pengalaman bertindak terhadap dan berinteraksi dengan dunia.

Seperti apa kiranya tutor AI yang dirancang dari perspektif terwujud atau enaktif?

Mungkin tutor itu akan menghabiskan jauh lebih sedikit waktu menghasilkan penjelasan dan jauh lebih banyak waktu membuat siswa memanipulasi objek, membuat prediksi, mengamati fenomena, menguji gagasan, dan mempertimbangkan ulang tafsiran mereka.

Ini adalah kemungkinan teoretis dan desain yang khususnya ingin saya lihat diteliti.

### Beberapa pertanyaan penelitian yang ingin saya lihat lebih diperhatikan

- Apa yang terjadi ketika siswa mendapat akses ke AI sepanjang seluruh program gelar?
- Bagaimana siswa yang awalnya mengembangkan keahlian tanpa AI berbeda dari mereka yang mengembangkan keahlian dengan bantuan AI yang luas?
- Pengetahuan dan pengalaman seperti apa yang diperlukan untuk mengenali kesalahan buatan AI?
- Kapan [[cognitive-offloading|offloading kognitif]] membebaskan sumber daya untuk pemikiran yang lebih canggih, dan kapan ia mengganggu pengembangan keahlian?
- Bagaimana AI memengaruhi kemauan siswa untuk bertahan, mencari bantuan, menoleransi ketidakpastian, dan merevisi keyakinan mereka?
- Bagaimana interaksi yang luas dengan AI memengaruhi interaksi siswa dengan pengajar dan siswa lain?
- Dapatkah AI membantu pengajar menjadi guru yang lebih efektif bahkan ketika AI tidak lagi tersedia?
- Intervensi non-AI apa yang relatif murah dan menghasilkan luaran pendidikan yang setara atau lebih baik?
- Bagaimana kita dapat merancang AI pendidikan yang membantu orang menjadi semakin kurang bergantung pada bantuannya?
- Kemampuan pendidikan apa yang menjadi mungkin melalui [[human-ai-collaboration|kolaborasi manusia-AI]] yang berkelanjutan tetapi tidak dapat dicapai salah satu pihak secara mandiri?

Pertanyaan terakhir sangat penting. Mengukur kinerja mandiri adalah hal esensial ketika kita tertarik pada pengembangan kemampuan mandiri. Ukuran itu tidak menangkap semua yang mungkin sah-sah saja ingin kita ajarkan kepada siswa tentang bekerja dengan orang dan teknologi lain.

Kita membutuhkan ukuran yang baik untuk keduanya.

**Lihat juga**

- [[limitations-in-aied-research|Keterbatasan dalam Penelitian AI di Pendidikan]]
- [[research-gaps-aied|Kesenjangan Penting dalam Literatur Penelitian]]
- [[evaluating-ai-interventions-methods|Mengevaluasi Intervensi AI]]
- [[reporting-interpreting-aied-research|Praktik Terbaik untuk Melaporkan dan Menafsirkan Penelitian AI dalam Pendidikan]]
- [[theories-and-frameworks|Teori dan Kerangka]]

## Beberapa hal yang perlu diingat tentang penelitian AI dalam pendidikan

Memiliki ribuan artikel penelitian tentang suatu topik belum tentu berarti kita memiliki sebanyak itu bukti independen yang sama-sama andal yang mendukung suatu kesimpulan tertentu.

Sebagian artikel ini adalah eksperimen, sebagian survei, sebagian tinjauan pustaka, sebagian menjelaskan pengembangan teknologi baru, sebagian makalah teoretis, dan sebagian pracetak yang belum menjalani tinjauan sejawat.

Selain itu, cukup banyak [[history-of-aied|penelitian tentang AI dalam pendidikan yang mendahului peluncuran ChatGPT]].

Ada beberapa alasan untuk berhati-hati dalam menafsirkan temuan individual.

- Banyak studi melibatkan jumlah peserta yang relatif kecil di mata kuliah atau institusi tertentu.
- Banyak yang mengukur luaran yang relatif jangka pendek.
- Sebagian sangat bergantung pada persepsi peserta tentang pembelajaran mereka sendiri.
- Sebagian membandingkan pendekatan pengajaran yang sangat berbeda.
- Alat AI dapat berubah cukup banyak antara waktu suatu studi dilakukan dan waktu studinya diterbitkan.
- Siswa yang memilih memakai teknologi tertentu mungkin sudah berbeda dari mereka yang tidak.
- Peningkatan rata-rata dapat menyembunyikan perbedaan besar dalam hal siapa yang memperoleh manfaat dan siapa yang mengalami kesulitan.

Lihat [[limitations-in-aied-research|Keterbatasan dalam Penelitian AI di Pendidikan]] untuk informasi lebih lanjut.

Saya akan sangat berhati-hati dalam menggeneralisasi dari judul berita yang menyatakan bahwa AI meningkatkan atau merugikan pembelajaran sebesar persentase tertentu.

Namun, kita juga tidak harus menunggu sepuluh tahun lagi untuk mengambil keputusan pendidikan yang terinformasi.

Kita sudah memiliki puluhan tahun penelitian tentang pembelajaran, memori, motivasi, umpan balik, latihan, desain pengajaran, interaksi manusia-komputer, dan pengembangan keahlian yang dapat membantu menginformasikan keputusan itu.

AI memberi kita beberapa cara baru yang menarik untuk menerapkan, menyelidiki, dan kadang mempertimbangkan ulang penelitian itu.

## Satu pemikiran terakhir

Bayangkan Anda dapat memperoleh semua produk pendidikan orang lain.

Anda bisa memiliki semua tugas mereka yang sudah selesai, catatan mereka, makalah penelitian mereka, program komputer mereka, [[technical-and-professional-writing|laporan praktikum]] mereka, jawaban benar mereka atas soal ujian, dan sebagainya.

Apakah Anda kemudian memiliki pendidikan mereka?

Jelas ada beberapa hal yang cukup penting yang hilang.

Sekarang bayangkan Anda memiliki akses ke seseorang yang dapat memberi Anda penjelasan tambahan kapan pun Anda membutuhkannya, membantu Anda berlatih hal-hal yang membuat Anda kesulitan, menantang asumsi Anda, memperkenalkan Anda pada perspektif alternatif, menyimulasikan situasi yang mungkin Anda temui dalam karier Anda, dan memberi Anda umpan balik setiap kali Anda mencoba sesuatu yang baru.

Apa yang mungkin dapat Anda pelajari yang sebelumnya tidak bisa?

AI berpotensi membuat kedua skenario ini tersedia bagi jauh lebih banyak orang.

**Pengalaman mana dari keduanya yang kita rancang sistem pendidikan kita untuk mendorong, memberi imbalan, dan memungkinkan?**

## Ke mana selanjutnya

Jika Anda ingin menelusuri sebagian penelitian di balik rekomendasi ini, Anda mungkin bisa mulai dengan yang berikut.

- [[top-10-findings-ai-education-instructors|10 Temuan Utama dari Penelitian AI dalam Pendidikan]]
- [[addressing-common-misconceptions-ai-education|Miskonsepsi Umum tentang AI dalam Pendidikan]]
- [[does-ai-help-students-learn|Apakah AI Membantu Siswa Belajar?]]
- [[what-not-to-do-ai-education|Apa yang Harus Dihindari Pendidik Saat Menggunakan AI?]]
- [[making-ai-better-at-supporting-learning|Bagaimana Kita Dapat Membuat AI Lebih Baik dalam Mendukung Pembelajaran?]]
- [[interpreting-and-applying-aied-research|Cara Menafsirkan dan Menerapkan Penelitian AI dalam Pendidikan]]
