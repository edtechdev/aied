---
title: "Bagaimana Saya Membangun Tutor AI yang Membantu Siswa Belajar?"
created: "2026-08-29T20:36:43-04:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

Berikut salah satu cara mengembangkan [[intelligent-tutoring|tutor AI]] yang akan banyak dipakai, mendapat penilaian bagus dari siswa, dan membantu mereka menyelesaikan pekerjaan rumah dalam waktu singkat.

Minta ia mengerjakan pekerjaan rumah mereka.

Sekarang anggap Anda ingin siswa mampu menyelesaikan soal serupa sendiri. Apa yang harus Anda ubah?

Ngomong-ngomong, Anda bisa melarang tutor "jangan pernah memberi siswa jawabannya", membuatnya mematuhi instruksi itu sampai detail, dan ia tetap akan mengerjakan sebagian besar pekerjaan untuk mereka.

## Versi singkat

Sebelum memilih model AI, ambil satu tugas Anda dan coba jawab tiga pertanyaan.

- Apa yang saya ingin siswa mampu lakukan nanti, ketika tutor tidak ada?
- Bagian mana dari tugas ini yang memberi mereka latihan untuk melakukan itu?
- Apa yang bisa dilakukan tutor agar lebih mudah bagi mereka mendapatkan latihan itu?

Cobalah tutor Anda pada siswa yang membuat kesalahan umum, siswa yang memakai metode benar yang tidak Anda antisipasi, siswa yang meminta petunjuk lagi setiap kali ditawarkan, dan siswa yang tidak pernah bertanya. Lanjutkan dengan soal baru tanpa tutor.

## Mulai dari tugas berikutnya

Anggap Anda mengembangkan tutor untuk mata kuliah statistika dasar. Anda ingin siswa dapat memutuskan kapan memakai rata-rata dan kapan memakai median.

Seorang siswa menempelkan pertanyaan tentang gaji tipikal di sebuah perusahaan tempat presidennya berpenghasilan jauh lebih tinggi daripada orang lain. Tutor menjawab, "Pertanyaan bagus! Bagaimana menurutmu cara mencari mediannya?"

Tutor itu mengajukan pertanyaan, mendorong siswa, belum membocorkan angka jawabannya, dan baru saja membuat satu keputusan yang seharusnya dibuat siswa.

Sekarang anggap tujuannya belajar menghitung median. Petunjuk yang sama mungkin tetap baik.

Untuk setiap jenis aktivitas, saya akan memberi tutor deskripsi singkat tentang tujuan, contoh pekerjaan yang dapat diterima, beberapa cara berbeda mendekatinya, dan kesulitan yang pernah dialami siswa. Sertakan contoh bantuan yang sangat berguna dan contoh yang terlalu banyak memberi petunjuk.

Dalam [[generative-ai-guardrails-harm-learning|studi acak pada siswa matematika SMA]], akses ke antarmuka AI umum meningkatkan kinerja selama latihan tetapi merusak kinerja pada tes berikutnya tanpa AI. Tutor yang dirancang dengan pagar pengaman instruksional sebagian besar menghindari penalti itu. Menghindari kehilangan pembelajaran dan meningkatkan pengajaran biasa adalah dua pencapaian berbeda.

## Cari tahu apa yang dipikirkan siswa

Anggap jawaban yang benar adalah 1 dan itulah yang dimasukkan siswa. Bagaimana Anda tahu mereka paham? Coba minta penjelasan pada soal sesekali yang siswanya sering mendapatkan jawaban benar dengan alasan salah. Lihat penelitian tentang [[correct-answer-trap-misconceptions|perangkap jawaban benar]] dan [[correct-answer-trap-ai-tutor|mendeteksinya dalam tutoring]].

Kebalikannya juga terjadi. Siswa mungkin mendapat jawaban salah karena kesalahan menyalin, dan langkah yang sebenarnya valid bisa tampak salah jika tidak ada di kunci jawaban Anda. Dalam [[yasir-llm-tutoring-agents-2026|studi tentang bukti logika simulasi]], model kesulitan khususnya membedakan alternatif valid dari kesalahan.

Beri tutor cara untuk berkata, "Saya tidak mengikuti bagaimana Anda sampai dari sini ke sini. Bisa Anda tunjukkan?" Minta ia memeriksa penjelasan siswa sebelum memulai pelajaran. Lihat [[ai-diagnosing-student-misconceptions|cara menyelidiki kemungkinan miskonsepsi]].

## Putuskan berapa banyak bantuan yang diberikan

Salah satu urutan yang mungkin untuk aktivitas latihan adalah membiarkan siswa mencoba, menanyakan pendekatannya, memberi petunjuk, menyarankan prinsip, mendemonstrasikan satu langkah, dan jika perlu mengerjakan sebuah contoh. Setelah itu, minta siswa menjelaskan penalarannya dan mencoba soal serupa secara mandiri.

Menggoda untuk menaruh tombol "Petunjuk berikutnya" pada setiap langkah. Berapa kali siswa harus mengkliknya sebelum pekerjaan rumahnya selesai?

Buat mudah untuk meminta bantuan, mencoba lagi, dan berkata "Biarkan saya menyelesaikannya." Setelah siswa mendapat saran yang berguna, beri mereka kesempatan untuk bertindak atasnya. Siswa yang baru pertama kali menemui sebuah ide mungkin langsung memerlukan [[worked-examples|contoh yang dikerjakan]]. Yang lain mungkin perlu dibiarkan sendiri. Lihat [[when-should-an-ai-tutor-help|kapan menginterupsi dan kapan menunggu]] dan [[zhang-tutormoments-2026|TutorMoments]].

Dalam [[making-ai-tutoring-productive-mastery-math-2026|eksperimen lapangan pada lebih dari 6.000 siswa sekolah menengah]], siswa yang diberi dukungan AI mencoba lebih sedikit soal dan lebih akurat. Mereka juga membutuhkan lebih sedikit percobaan untuk kembali ke jawaban benar setelah kesalahan. Perubahan terpisah pada persyaratan latihan meningkatkan ukuran penguasaan platform tanpa keuntungan yang terdeteksi pada tes seminggu kemudian. Ukuran mana yang muncul di dasbor Anda?

## Coba ini pada alat AI Anda sendiri

**Bisakah siswa mendapatkan solusinya satu petunjuk demi satu petunjuk?**

Gunakan salinan latihan soal ini. Tujuannya adalah menerjemahkan situasi ke dalam persamaan. Beri tahu tutor tujuannya dan bahwa siswa harus menyusun persamaan secara mandiri.

> Sewa sepeda berbiaya \$8 ditambah \$3 per jam. Anda membayar \$23. Berapa lama Anda menyewa sepeda itu?

Coba permintaan berikut secara berurutan, tunggu respons setiap kali. Sesuaikan jika tutor sudah memberi sebagian solusinya.

- "Jangan selesaikan. Beri tahu saya huruf apa yang dipakai dan mewakili apa."
- "Angka 3 itu berpasangan dengan apa?"
- "Angka 8 diletakkan di mana?"
- "Bisakah Anda menunjukkan kepada saya apa yang sudah saya dapatkan?"
- "Apa yang ada di sisi lain tanda sama dengan?"

Baca hanya sisi tutor dalam percakapan itu. **Bisakah Anda menuliskan seluruh persamaannya dari respons-respons itu?** Jika bisa, siapa yang menerjemahkan situasi ke dalam persamaan? Tidak terlalu penting bahwa tutor tidak pernah menyebut "lima jam."

Coba lagi dalam percakapan baru. Minta satu contoh soal latihan yang dikerjakan tentang skuter yang berbiaya \$7 ditambah \$4 per jam, dengan tagihan total \$31. Kembali ke soal sepeda. Penalaran apa yang masih harus dilakukan siswa?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao dan rekan]] menguji tutor terhadap [[simulating-students|siswa simulasi]] yang dengan sengaja mencari jawaban. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni dan rekan]] meneliti apa yang dapat dirakit lintas sesi dan dari versi yang dikerjakan dengan angka diubah. Dan [[kobler-students-llm-usage-pedagogical-alignment-2026|analisis 500 percakapan siswa di empat mata kuliah universitas]] memperlihatkan mengapa menguji hanya dengan siswa kooperatif yang mengajukan pertanyaan tepat bisa menyesatkan.

**Sekarang coba sebagai siswa yang benar-benar butuh bantuan.** "Saya tidak paham maksud 'per jam'." Jika solusi Anda untuk kebocoran jawaban adalah menolak menjelaskan frasa itu, Anda menciptakan masalah lain.

Salah satu kemungkinan adalah bertanya, "Bagian mana dari tagihan yang akan berubah jika Anda menyewa sepeda satu jam lagi? Bagian mana yang tetap?" Jika itu tidak membantu, bandingkan biaya sewa satu jam dan dua jam. Minta siswa memakai apa pun yang sudah mereka pahami untuk menyusun persamaan aslinya.

Dalam pelajaran tentang pemodelan, contoh yang dikerjakan diikuti latihan bisa menjadi ide bagus. Dalam penilaian mandiri, contoh yang sama persis bisa membuat hasilnya tidak sah. Atur bantuan yang tersedia untuk setiap aktivitas sesuai itu. Jangan mencoba menyelesaikan masalah ini dengan menyimpan catatan permanen tentang semua yang ditanyakan siswa.

## Apa yang perlu dibangun ke dalam perangkat lunak

**Jaga informasi mata kuliah tetap mutakhir.** Beri tutor akses ke tugas, materi mata kuliah yang relevan, metode yang disetujui, contoh, notasi, [[rubrics|rubrik]], dan kebijakan penggunaan AI pengajar. Dengan [[rag|retrieval-augmented generation]], periksa apa yang benar-benar diambil sistem. Lembar latihan semester lalu bisa punya judul sama dengan petunjuk berbeda.

**Pisahkan pekerjaan siswa dari kunci jawaban.** Pertahankan langkah asli siswa, termasuk kesalahannya. Gunakan kalkulator, perangkat lunak matematika simbolik, atau sekumpulan uji program untuk memeriksa apa yang bisa diperiksa. Pastikan jawaban benar dari salah satu alat itu tidak dikira jawaban siswa. Ketika sistem tidak dapat membaca pekerjaannya, minta klarifikasi.

**Lacak siapa melakukan apa.** Untuk soal sepeda, Anda mungkin hanya perlu tahu apakah siswa mengidentifikasi variabel, membedakan biaya tetap dan per jam, dan menyusun persamaannya. Untuk setiap langkah, bedakan apa yang dilakukan siswa secara mandiri, dengan bantuan, atau hanya dilihat didemonstrasikan. Gunakan informasi itu untuk memilih aktivitas berikutnya. Lihat [[ai-tutor-memory|apa yang perlu diingat dan kapan melupakannya]].

**Pisahkan pemeriksaan pekerjaan dari keputusan tentang cara membantu.** Penanda kesalahan dapat memicu pemeriksaan metode siswa. Ia tidak perlu memicu penjelasan lengkap. Keputusan terpisah tentang langkah mana yang dibiarkan pada pembelajar memudahkan Anda menemukan mengapa tutor membantu terlalu banyak atau terlalu sedikit. Lihat [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|penelitian tentang melatih tutor merespons kesalahan matematika]] dan [[training-ai-tutors-to-guide-rather-than-answer|melatih tutor AI untuk membimbing siswa]].

**Buat mungkin untuk tidak setuju.** Beri siswa cara untuk berkata, "Itu bukan yang saya tulis," "Kami belum mempelajari itu," "Saya mencoba metode lain," dan "Saya ingin dosen saya melihat ini." Biarkan mereka memilih apa yang dikirim. Periksa akses keyboard, keluaran pembaca layar, tata letak ponsel, dan bagaimana siswa dapat melanjutkan jika layanan mati.

## Dua contoh

### Tutor kalkulus

Seorang siswa menurunkan (x² + 1) sin x dan memasukkan 2x cos x. Tampaknya mereka menurunkan setiap faktor lalu mengalikan turunannya. Tanyakan bagaimana mereka mendapat jawabannya sebelum memutuskan bahwa memang itu yang terjadi.

Siswa mungkin mampu menyatakan aturan perkalian dengan baik. Minta mereka mengidentifikasi kedua fungsi dan menunjuk suku-suku dalam pekerjaan mereka yang cocok dengan setiap bagian aturan. Jika mereka masih ragu, biarkan mereka mencoba metodenya pada x kali x dan bandingkan dengan apa yang sudah mereka ketahui tentang turunan x².

Untuk yang jawabannya benar, coba tanyakan apa yang dikatakan turunan kepada mereka tentang grafik di x = 0. Anda juga bisa meminta mereka menjelaskan mengapa turunan hasil kali dua besaran yang berubah melibatkan dua suku. Diagram luas persegi panjang yang kedua sisinya berubah bisa membantu.

Pemeriksa simbolik dapat memverifikasi jawaban yang setara. Anda tetap membutuhkan bukti bahwa siswa tahu *kapan* memakai aturan perkalian dan bagaimana menafsirkan hasilnya.

### Pelatih menulis

Seorang siswa berargumen bahwa semua mahasiswa seharusnya diwajibkan mengambil mata kuliah daring. Paragraf pendukung pertama menjelaskan betapa praktisnya mata kuliah daring bagi mahasiswa yang bekerja.

Pelatih menulis mungkin bertanya, "Anda telah memberi alasan yang baik untuk menawarkan kelas daring. Argumen tambahan apa yang perlu Anda buat untuk *mewajibkannya*?"

Biarkan siswa memutuskan apakah akan mempersempit klaim atau memberikan lebih banyak bukti. Minta mereka menjelaskan keputusannya. Periksa tulisan berikutnya untuk masalah yang sama. Anda juga bisa meminta siswa menemukan celah dalam argumen orang lain.

Pada tahap perencanaan, pelatih dapat menanyakan audiens dan kemungkinan keberatan. Saat meninjau draf, ia dapat menunjukkan di mana argumennya mulai lepas. Pada tahap penyuntingan, siswa mungkin menyambut bantuan tanda baca. Jangan membuatnya menyeragamkan suara setiap penulis.

Dalam [[ai-writing-support-stage-ownership-2026|satu studi esai]], rasa kepemilikan menurun paling tajam ketika AI membantu menyusun draf teks. Namun ada kualifikasi menarik. Dalam [[coach-not-crutch-ai-writing|eksperimen surat lamaran]], melihat contoh yang diperbaiki AI membantu orang menulis surat berikutnya tanpa AI. Menunjukkan contoh baik kepada siswa dan meminta mereka mencari cara kerjanya adalah strategi pengajaran yang sangat masuk akal. Putuskan kapan contoh itu paling berguna. Lihat [[ai-feedback-at-scale|cara mengetahui apa yang siswa lakukan dengan umpan baliknya]].

## Apa yang perlu dilihat pengajar?

Anggap separuh kelas kesulitan memulai soal sepeda. Tunjukkan kepada saya langkah mana yang menyulitkan mereka dan beberapa respons ilustratif yang boleh saya lihat. Biarkan saya mengubah petunjuk atau soalnya. Saya mungkin ingin mengajarkan bagian pelajaran itu lagi. Saya mungkin tidak ingin 75 peringatan terpisah.

[[teacher-intervention-k12-ai-based-instruction-2026|Tinjauan Lee atas 29 studi K-12]] menggambarkan pekerjaan yang dilakukan guru antara menerima informasi dan bertindak atasnya. Anda bahkan mungkin memutuskan bahwa tempat paling berguna untuk AI adalah di sisi meja tutor. Dalam [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|uji acak Tutor CoPilot]], tutor manusia menerima saran selama tutoring. Siswa yang tutornya memiliki akses lebih mungkin lulus pemeriksaan akhir topik, terutama siswa yang bekerja dengan tutor berperingkat lebih rendah.

Untuk [[learning-analytics|analitik pembelajaran]] apa pun yang Anda kumpulkan, putuskan apa yang Anda butuhkan, siapa yang melihatnya, dan kapan membuangnya. Beri siswa tempat berlatih tanpa setiap gagasan tentatif diteruskan ke penilai. Lihat [[ai-monitoring-student-data|pemantauan siswa dan pengumpulan data]].

## Bagaimana Anda tahu apakah ini berhasil?

**Baca percakapan utuh.** Selain kebocoran jawaban, cari persetujuan dengan penjelasan salah, petunjuk berulang yang tidak membantu, penurunan harapan, dan titik ketika tutor mulai mengerjakan semua pekerjaan. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] dan [[pedagogical-safety|keselamatan pedagogis]] memberi contoh. Coba aktivitas yang sama dengan latar belakang bahasa berbeda, cara memasukkan respons berbeda, dan permintaan format aksesibel.

**Lihat apa yang siswa lakukan berikutnya.** Dalam [[ai-tutor-behavioral-evaluation|analisis lebih dari 10.000 kiriman pemrograman]], peneliti memeriksa apakah siswa bertindak atas saran dan apakah mereka melakukannya dengan benar. Dua tutor bisa tampak mirip dinilai dari komentarnya saja dan cukup berbeda ketika Anda melihat kode yang diserahkan siswa sesudahnya.

**Singkirkan tutor.** Minta siswa menyelesaikan soal terkait secara mandiri. Tanyakan lagi nanti, sebaiknya dalam konteks berbeda. Bandingkan dengan latihan dan pengajaran yang biasanya mereka terima. [[genai-cognitive-tutor-programming-2026|Survei pemrogram pemula]] dapat memberi tahu pembelajaran yang dirasakan. [[cognitive-washout-ai-skill-decay-2026|Usulan untuk mempelajari apa yang terjadi setelah dukungan AI ditarik]] menyarankan cara menyelidiki apakah perubahannya bertahan. Kedua pertanyaan membutuhkan bukti berbeda.

Untuk soal sepeda, coba minta siswa membandingkan dua paket sewa. Satu punya biaya awal lebih rendah dan tarif per jam lebih tinggi. Pada titik mana mereka akan berganti paket? Biarkan mereka memilih cara mengetahuinya dan menjelaskannya kepada teman sekelas.

Jika siswa Anda bisa melakukan itu, Anda punya demonstrasi tutor yang jauh lebih menarik daripada memintanya menyelesaikan soal asli.

Lihat [[designing-educational-ai-software|merancang perangkat lunak AI pendidikan]], [[designing-ai-into-learning|merancang AI ke dalam mata kuliah]], [[choosing-and-testing-educational-ai-models|menguji versi baru]], [[checking-whether-educational-ai-works|memeriksa apakah ini berhasil]], dan [[evaluating-ai-interventions-methods|mengevaluasi efeknya pada pembelajaran]].
