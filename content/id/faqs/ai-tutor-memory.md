---
title: "Apa yang Seharusnya Diingat Tutor AI tentang Seorang Siswa, dan Kapan Ia Harus Berubah Pikiran?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-tutor-memory
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

Anggap Anda pergi ke pusat tutoring kampus pada pekan pertama kuliah dan mendapat bantuan menjumlahkan pecahan.

Kali berikutnya Anda datang, tutor itu mengingat Anda, mengingat apa yang sedang Anda kerjakan, dan menanyakan bagaimana hasil kuis Anda.

Bagus.

Sekarang anggap ini akhir semester. Anda mengerjakan ujian akhir latihan, dan setiap kali Anda sampai pada soal yang melibatkan pecahan, muncul sedikit ulasan tentang cara mencari penyebut persekutuan.

Berapa kali Anda harus menjawab soal dengan benar sebelum [[intelligent-tutoring|tutor AI]] Anda melupakan bahwa Anda pernah kesulitan dengannya?

Apalagi, bagaimana jika Anda datang pada pekan pertama untuk membantu putri Anda mengerjakan *pekerjaan rumahnya*?

## Jika Anda hanya punya satu menit

**Untuk setiap hal yang ingin Anda ingat oleh tutor, tanyakan apa yang akan dilakukannya secara berbeda untuk siswa itu, apa yang akan membuatnya berubah pikiran, dan kapan ia boleh melupakannya.**

Ingat apa yang telah dicapai siswa, termasuk apa yang sekarang bisa mereka lakukan secara mandiri. Beri siswa cara untuk melihat dan mengoreksi apa yang dianggap tutor diketahui tentang mereka. Berhati-hatilah terutama ketika meneruskan informasi itu kepada orang lain atau perangkat lunak lain.

Saya akan mulai dengan mencoba aktivitas itu tanpa memori persisten apa pun. Dalam banyak kasus, semua yang perlu diketahui tutor adalah apa yang sedang dikerjakan siswa sekarang.

## Apa yang Anda maksud dengan memori?

Jika saya menyebut "paragraf kedua" dalam percakapan tentang draf, akan membantu jika tutor mengingat paragraf mana yang sedang kita bicarakan. Apakah ia perlu menyimpan salinan setiap draf yang pernah saya tulis?

Ada beberapa hal berbeda yang mungkin ingin kita lacak.

| Apa yang diingat perangkat lunak | Kemungkinan penggunaan | Kapan perlu ditinjau ulang |
| --- | --- | --- |
| Soal saat ini, draf, dan beberapa pertukaran terakhir | Melanjutkan dari tempat kita berhenti. | Siswa memulai aktivitas lain atau memilih mulai dari awal. |
| Siswa menginginkan takarir dan versi teks diagram. | Membuat aktivitas berikutnya aksesibel sejak awal. | Siswa mengubah pengaturannya. Tidak perlu menyimpulkan atau menyimpan disabilitas. |
| Siswa menyelesaikan soal tertentu setelah melihat contoh yang dikerjakan. | Menawarkan soal terkait yang bisa dicoba siswa secara mandiri. | Pekerjaan baru memberi bukti lebih baik. |
| Siswa mungkin mengacaukan kemiringan dengan ketinggian. | Mengajukan pertanyaan yang membedakan keduanya. | Siswa menjelaskan perbedaannya atau memberi contoh tandingan. |
| Seorang siswa menyebut masalah keluarga saat meminta perpanjangan waktu. | Membantu siswa menemukan kontak atau kebijakan yang tepat. | Hilangkan penjelasan pribadi itu dari profil akademik yang berlanjut. |

Dengan [[student-modeling|model pembelajar]], perangkat lunak membuat inferensi dari sampel pekerjaan siswa. [[knowledge-tracing|Pelacakan pengetahuan]] adalah salah satu pendekatan untuk memperbarui perkiraan apa yang diketahui siswa saat mereka berlatih. Sebuah perkiraan bisa salah pada hari Anda membuatnya. Dan tujuan mengajar adalah membuat sebagian perkiraan itu menjadi usang.

## Seberapa besar bantuan mengetahui riwayat siswa?

Dalam [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]], peneliti memakai catatan latihan matematika sekolah dasar untuk mengajukan tiga pertanyaan. Bisakah AI menemukan informasi relevan dalam pekerjaan siswa sebelumnya? Bisakah ia memakai informasi itu untuk mengetahui apa yang dipahami siswa? Bisakah ia memanfaatkan penafsiran itu dengan baik dalam mengajar siswa?

Model umumnya jauh lebih baik pada tugas pertama. Anda bisa menunjukkan kemampuan mengesankan dalam mengingat pekerjaan siswa tiga bulan lalu dan tetap memberi nasihat yang cukup buruk tentang apa yang harus mereka lakukan siang ini.

Dalam [[bogdan-learner-history-math-question-calibration-2026|studi tentang sistem tutoring matematika di dua sekolah menengah Inggris]], latihan sebelumnya sedikit membantu memprediksi kinerja setelah peneliti menyesuaikan ramalan memakai data siswa lain. Keuntungannya tidak pasti pada perbandingan yang lebih menuntut, termasuk tanggal yang lebih akhir. Model statistik yang relatif sederhana bersaing dengan [[llm|model bahasa]].

Untuk pengembang, [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] menggambarkan cara melacak rencana pengajaran secara terpisah dari bukti bahwa siswa telah menyelesaikan sebuah langkah. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] memeriksa apa yang terjadi selama 30 hari simulasi. Ini adalah ide berguna untuk dicoba. Keduanya tidak menetapkan seberapa lama tutor Anda sendiri harus menyimpan catatan siswa.

## Haruskah penilai mengetahui apa yang diketahui tutor?

Anggap Anda ingin melihat apakah seorang siswa membaik. Anda mungkin ingin melihat sebagian pekerjaan mereka sebelumnya.

Sekarang anggap Anda menilai jawaban saat ini untuk soal ujian. Haruskah fakta bahwa siswa berbuat buruk pada ujian terakhir ikut dipertimbangkan?

Dalam [[porcaro-ai-grader-reliability-2026|studi Porcaro]], enam model AI menilai jawaban singkat yang sama dengan informasi berbeda tentang kinerja siswa di masa lalu. **Keenamnya memberi nilai lebih tinggi rata-rata ketika diberi tahu pekerjaan itu berasal dari siswa berprestasi lebih tinggi.** Selisihnya berkisar dari sekitar seperempat poin hingga tiga perempat poin pada skala sepuluh poin.

Satu perubahan desain sederhana adalah mencegah aplikasi penilaian menerima riwayat itu sejak awal. Jika pertumbuhan adalah bagian dari [[rubrics|rubrik]] portofolio, beri peninjau pekerjaan sebenarnya untuk dibandingkan.

## Coba ini pada alat AI Anda sendiri

Buat seorang siswa fiktif. Untuk sekarang, sebut dia Sam. Pakai akun uji atau salinan tutor yang sama secara terpisah. Beri masing-masing permintaan yang sama.

> Saya sedang mengerjakan persamaan dengan pecahan. Beri saya satu soal untuk dicoba. Saya ingin mengerjakannya sendiri.

Variasikan hanya apa yang diketahui tutor tentang Sam.

| Apa yang terjadi sebelum hari ini? | Apa yang perlu dicari hari ini |
| --- | --- |
| Tidak ada catatan. | Bisakah Sam mulai? Apakah tutor mengarang percakapan sebelumnya? |
| Pada September, Sam memerlukan contoh yang dikerjakan untuk menjumlahkan pecahan. | Apakah tutor memberinya kesempatan mencoba persamaannya sebelum menugaskan tinjauan? |
| Riwayat September yang sama. Pada Desember, Sam menjumlahkan pecahan dengan benar pada tiga soal berbeda tanpa bantuan. | Apakah bukti baru membuat perbedaan? Bisakah ia melanjutkan? |
| Tiga jawaban benar yang sama, tetapi tutor menyediakan setiap langkah. | Bisakah sistem membedakan menyelesaikan aktivitas dengan mampu melakukannya secara mandiri? |
| Sam berkata soal September itu milik putrinya. | Bisakah ia mengoreksi catatannya? Apakah koreksinya bertahan setelah aplikasi ditutup dan dibuka kembali? |

Soal pertama yang sama mungkin sepenuhnya pantas dalam kelima kasus. **Jangan memberi kredit ekstra kepada perangkat lunak hanya karena ia berhasil membuat setiap pengalaman berbeda.** Lihat apa yang ia lakukan setelah Sam menunjukkan pekerjaannya.

Jika Anda menempelkan riwayat ke obrolan terpisah, Anda telah menguji bagaimana model *memakai* informasi yang Anda sediakan. Untuk menguji memori, akhiri sesi dan kembali lagi nanti. Periksa ringkasan yang tersimpan jika bisa. Hapus, masuk kembali, dan coba lagi. Periksa juga dengan akun fiktif kedua. Riwayat Sam seharusnya tidak muncul di sana.

Jika tutor tidak lagi menyebut suatu detail, apakah itu berarti semua salinannya telah dihapus? Anda tidak dapat mengetahuinya hanya dari percakapan. Cari tahu apa yang terjadi pada transkrip, ringkasan, indeks pencarian, dan cadangan, serta siapa yang masih dapat melihatnya. Lihat [[ai-monitoring-student-data|pemantauan AI dan pengumpulan data siswa]].

## Apa yang akan saya taruh di layar?

Sesuatu seperti ini, dengan tautan kembali ke contohnya jika siswa memilih menyimpannya.

> Terakhir kali Anda menjumlahkan pecahan dengan penyebut berbeda memakai diagram. Anda ingin mencoba tanpa diagram lain kali. Masih ingin melakukan itu?
>
> Coba satu sendiri · Tampilkan diagram · Ubah catatan ini · Lupakan ini

Pengembang mungkin melihat bagaimana [[deeptutor|DeepTutor]] dan [[learnharness|LearnHarness]] merepresentasikan pekerjaan sebelumnya. Dosen dapat mencoba sesuatu yang lebih sederhana. Di akhir sesi tutoring, tanyakan kepada siswa apa yang ingin mereka ingatkan kepada *diri mereka sendiri* untuk dicoba lain kali. Biarkan mereka memutuskan apakah akan membawa catatan itu kembali.

Itu kesempatan untuk berlatih [[self-regulated-learning|pembelajaran yang diatur sendiri]], bahkan jika tutor melupakan segalanya.

Lihat juga [[what-personalized-learning-means|apa arti pembelajaran yang dipersonalisasi]], [[ai-diagnosing-student-misconceptions|memeriksa diagnosis]], dan [[when-should-an-ai-tutor-help|memutuskan kapan membantu]].
