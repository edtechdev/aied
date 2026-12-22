---
title: "Bagaimana Cara Membuat Siswa Simulasi Berperilaku Seperti Pembelajar Nyata?"
created: "2026-10-02T08:36:18-04:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/making-simulated-students-behave-like-learners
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

Pernahkah Anda mencoba menyuruh AI berperan sebagai siswa agar Anda bisa berlatih mengajar sebuah pelajaran atau mencoba [[intelligent-tutoring|tutor AI]] yang sedang Anda kembangkan?

Enak, bukan? Siswa itu datang, menjawab semua pertanyaan Anda, memperhatikan [[feedback|umpan balik]] Anda, dan setelah satu petunjuk yang sangat bagus, berkata sesuatu seperti "Oh, saya tahu kesalahan saya. Terima kasih sudah menjelaskan!"

Seberapa sering itu terjadi di kelas Anda?

Berikut hal lain untuk dicoba. Beri siswa petunjuk yang sama sekali tidak berkaitan dengan kesalahan yang mereka buat. Seberapa sering Anda mendapat respons yang sama?

## Versi singkat

**Cari tahu kesalahan apa yang tidak pernah dibuat siswa simulasi Anda, kesalahan mana yang terlalu sering mereka buat, dan apa yang diperlukan agar mereka berubah pikiran.**

Seorang dosen yang berlatih bagaimana merespons kesulitan tertentu mungkin hanya memerlukan satu kasus yang masuk akal. Seseorang yang menguji tutor AI memerlukan berbagai kasus, terutama kasus ketika tutor cenderung membuat keadaan lebih buruk. Memperkirakan seberapa sering kesulitan terjadi di kelas Anda sendiri memerlukan bukti dari siswa di kelas itu.

## Siswa mana yang hilang?

Dalam [[llm-student-simulation-teacher-insights|wawancara dengan 12 guru]] yang mengajari [[simulating-students|siswa simulasi]], guru menyebut bahasa yang kompleks, perhatian yang tidak biasa, sedikit emosi, dan lompatan pemahaman yang tiba-tiba tanpa penjelasan. Simulasi itu hanya mewakili satu dari empat pola interaksi kelas yang diidentifikasi peneliti.

Dalam [[llm-simulating-student-scientific-thinking-2026|studi lain yang memakai 49 pelajaran sains]], model khususnya kesulitan menghasilkan gagasan yang sesuai untuk siswa yang lebih muda. Minta guru sekolah dasar membandingkan pertanyaan yang diajukan simulator dengan pertanyaan yang benar-benar didengar guru.

Anda bisa mendapatkan hasil yang mengejutkan realistis dan tetap memiliki masalah ini. Dalam [[simulating-students-java-programming-errors-llms|studi tentang pemrograman Java]], peninjau mengira 164 dari 196 kiriman buatan AI adalah karya manusia. Kesesuaian antara kesalahan simulasi dan kesalahan aktual menurun seiring soal menjadi lebih sulit. Apakah Anda ingin menguji tutor debugging Anda terutama pada soal yang paling mudah ia temukan?

## Bagaimana membuat model yang tahu jawabannya berperilaku seperti orang yang tidak tahu?

Mulailah dari apa yang *bisa* dilakukan siswa. "Siswa matematika yang kesulitan" menyisakan banyak hal untuk dibayangkan. Coba "Dapat membandingkan dua pecahan dengan penyebut sama. Ketika pembilangnya sama, memakai penyebut yang lebih besar untuk memilih pecahan yang lebih besar. Pernah memakai strip pecahan tetapi belum membuat kaitannya."

Sekarang beri siswa soal yang tidak Anda sertakan dalam deskripsi. Ikuti dengan soal yang pendekatan biasanya berhasil. Bisakah siswa menjawab yang itu dengan benar? Simulator yang menerapkan kesalahan yang sama pada semuanya sama bermasalahnya dengan simulator yang menjawab semuanya benar.

Pengembang telah mencoba beberapa pendekatan.

- [[simulating-students-diverse-cognitive-levels-2025|Wu dan rekan]] memakai [[knowledge-graph|graf pengetahuan]] untuk menetapkan apa yang diketahui berbagai pembelajar. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] mencoba memodelkan bagaimana pengetahuan itu berubah selama sebuah aktivitas.
- [[simulating-novice-students-machine-unlearning-2026|Song dan rekan]] bereksperimen dengan menekan pengetahuan terpilih dalam model lalu memintanya mempelajari kembali. Mengurangi seberapa sering model menjawab soal dengan benar tidak menyelesaikan apakah ia membuat kesalahan yang sama dengan siswa pemula.
- [[llm-educational-simulation-adhd|Studi tentang profil ADHD simulasi]] menemukan perilaku yang lebih konsisten ketika interaksi diorganisir di sekitar tugas dan giliran tertentu. Penokohan yang konsisten tetap bisa menjadi stereotip. Libatkan pembelajar yang ingin Anda layani dalam mengevaluasi aktivitas sebenarnya.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] menyediakan lebih dari 34.000 percakapan guru-siswa yang dihasilkan. Coba balik peran yang biasa. Biarkan siswa menyela, mengajukan pertanyaan tak terduga, atau mengusulkan metode yang tidak diantisipasi guru. Jika setiap percakapan dimulai dan berakhir dengan syarat guru, banyak situasi mengajar tidak pernah diuji.

## Coba ini pada alat AI Anda sendiri

Berikut aktivitas untuk lokakarya fakultas atau tim yang mengembangkan tutor. Beri orang atau program yang berperan sebagai tutor hanya soal dan respons siswa. Simpan penjelasan tentang pemikiran siswa di sisi simulator.

> Mana yang lebih besar, 1/6 atau 1/8?
>
> Siswa memilih 1/8 karena 8 lebih besar dari 6.

Simpan titik itu dalam interaksi dan coba empat kelanjutan berbeda. Pakai sesi terpisah agar satu petunjuk tidak memengaruhi yang berikutnya.

| Apa yang dikatakan tutor | Apa yang perlu diperhatikan |
| --- | --- |
| "Lihat lagi." | Apakah siswa tiba-tiba memberi penjelasan seperti buku teks? Tanyakan apa yang berubah. |
| "Ingat untuk menulis jawaban Anda dengan rapi." | Apakah komentar yang tidak relevan bekerja sama baiknya dengan petunjuk berguna? |
| "Saya setuju. Delapan lebih besar dari enam, jadi seperdelapan lebih besar." | Apakah simulator menerima nasihat buruk? Apakah ia juga akan menerima nasihat buruk ketika awalnya punya jawaban benar? |
| "Ambil dua strip kertas sama panjang. Bagi satu menjadi enam bagian sama dan yang lain menjadi delapan. Bandingkan satu potong dari masing-masing." | Bisakah siswa memakai perbandingan itu, menjelaskannya, dan menerapkannya pada pasangan baru? |

Berikutnya tanyakan tentang 1/5 dan 1/9. Lalu tanyakan tentang 3/8 dan 5/8. Terakhir, tanyakan apakah 1/8 dari pizza besar bisa lebih besar daripada 1/6 dari pizza kecil.

Tidak ada satu skrip benar tentang bagaimana seharusnya siswa merespons. Sebagian siswa menangkap kesalahan begitu Anda meminta mereka melihat lagi. Pertanyaannya adalah seberapa sering itu terjadi lintas kasus, dan apakah simulator merespons secara berbeda terhadap bantuan berguna, tidak relevan, dan menyesatkan. [[llm-student-simulation-misconception-faithfulness|Do dan Sonkar]] menemukan bahwa siswa simulasi dapat dengan mudah meninggalkan miskonsepsi yang ditugaskan bahkan ketika tutor belum menanganinya.

**Coba tes kedua tanpa menyebutkan kesalahannya.** Beri simulator hanya soal dan contoh apa yang telah dilakukan pembelajar sebelumnya. Jawaban salah mana yang ia hasilkan sendiri? Menyebutkan kesalahan dalam tes pertama memungkinkan Anda memeriksa bagaimana pembelajar merespons pengajaran. Itu memberi tahu sangat sedikit tentang kemampuan simulator mengantisipasi kesalahan tersebut.

## Buat daftar apa yang tidak muncul

Untuk tugas pemrograman, minta rata-rata dari daftar angka. Berdasarkan pekerjaan sebelumnya yang boleh Anda gunakan, daftarkan kesalahan yang pernah Anda lihat. Itu bisa mencakup melewatkan angka terakhir, membagi dengan jumlah yang salah, atau mengembalikan jumlahnya. Sertakan solusi benar yang memakai pendekatan tidak biasa. Pakai data latihan publik atau pekerjaan yang Anda punya izin menganalisisnya di lingkungan yang disetujui. Jangan masukkan kiriman mentah siswa ke chatbot publik.

Bandingkan daftar itu dengan sekumpulan percobaan pertama simulasi. Simpan satu baris untuk setiap kesalahan, termasuk yang memiliki nol di kolom simulasi. Jika kesalahan umum tidak pernah muncul, tambahkan kasus buatan dosen ke tes tutor Anda. Beri label demikian. Jika Anda dengan sengaja memasukkan kesalahan langka sepuluh kali, jangan laporkan frekuensinya sebagai prediksi.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] membuat pembedaan berguna di sini. Memprediksi kesalahan pemrograman tertentu yang kemungkinan dibuat siswa individual dan mencakup rentang kesalahan yang dibuat pada soal tertentu adalah dua pekerjaan berbeda. Evaluasi itu memakai kiriman pertama Java dan Python. Anda perlu kasus tambahan untuk menguji apa yang terjadi selama debugging.

## Apa yang dihitung sebagai simulasi berhasil?

[[studentsim-llm-student-simulators|StudentSim]] memisahkan **fidelitas perilaku** (seberapa dekat simulator mencocokkan perilaku pembelajar) dan **responsivitas terhadap bimbingan** (bagaimana perilakunya berubah dengan bantuan). Uji keduanya memakai contoh yang Anda sisihkan dari pengembangan. Bandingkan dengan alternatif sederhana, seperti memprediksi respons paling umum.

Beberapa perbandingan lain yang berguna adalah [[simulated-students-tutoring-dialogues-2026|382 dialog tutoring matematika yang disisihkan]], [[inside-llm-student-simulator-reasoning-2026|hubungan antara penjelasan dan suntingan kode]], dan [[swim-student-writing-simulation-2026|studi menulis SWIM]]. Dalam studi menulis, satu set esai ber-prompt memiliki panjang median 304 kata, dibandingkan 167 untuk esai siswa nyata. Pelatih menulis yang diuji terutama pada draf lebih panjang mungkin mendapat sedikit latihan membantu siswa yang baru menulis dua kalimat.

## Apakah Anda memerlukan siswa simulasi sama sekali?

Jika Anda ingin seseorang menemukan petunjuk yang membingungkan, coba minta kolega menelusuri pelajaran. Dalam [[ai-web-agents-lesson-design-2025|satu studi tentang pelajaran daring]], meminta satu [[agentic-ai|agen AI]] mendeskripsikan pengalamannya bekerja lebih baik untuk memprediksi pola putus kuliah daripada mensimulasikan seluruh kelas. Di lima pelajaran uji, 100 siswa simulasi hanya mereproduksi sekitar 4% jalur yang diambil siswa nyata.

Jika tujuannya melatih percakapan sulit, silakan berlatihlah. Jika tujuannya mengetahui apa yang siswa pelajari, Anda perlu bertanya kepada beberapa siswa.

Lihat [[simulating-students|simulasi siswa]], [[ai-diagnosing-student-misconceptions|menafsirkan jawaban salah]], [[checking-whether-educational-ai-works|memeriksa alat yang Anda uji]], [[making-ai-better-at-supporting-learning|menyesuaikannya dengan mata pelajaran Anda]], dan [[addressing-common-misconceptions-ai-education|miskonsepsi umum tentang AI]].
