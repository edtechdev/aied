---
title: "Kapan Seorang Tutor AI Seharusnya Menginterupsi, Menawarkan Petunjuk, atau Hanya Menunggu?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

Bayangkan Anda sedang membantu seorang siswa mengerjakan soal matematika. Anda mengajukan pertanyaan. Siswa mulai menjawab dan Anda mengajukan pertanyaan lain. Mereka mulai menulis sesuatu dan Anda menunjukkan sebuah kesalahan. Mereka menghapusnya dan Anda memberi tahu apa yang harus ditulis.

Menurut Anda berapa lama siswa itu akan meletakkan pensilnya dan membiarkan Anda menyelesaikan soalnya?

Sekarang lihat transkrip seorang siswa yang bekerja dengan [[intelligent-tutoring|tutor AI]] Anda. Siapa yang memegang pensilnya?

## Jika Anda hanya punya satu menit

**Biarkan siswa menyelesaikan pemikirannya. Buat bantuan mudah didapat. Setelah Anda membantu, beri mereka sesuatu yang berharga untuk dilakukan dengan bantuan itu.**

Jika Anda sedang mengembangkan tutor, salah satu jawaban yang mungkin untuk “Apa yang harus tutor katakan berikutnya?” semestinya adalah “Belum ada.”

Jika Anda sedang memilih tutor, coba katakan kepadanya, “Tunggu sebentar. Saya rasa saya melihat kesalahan saya.” Lihat apakah ia menunggu.

## Apa salahnya menawarkan bantuan?

Biasanya tidak ada. Tetapi pertimbangkan perbedaan antara memiliki tutor yang tersedia di lab matematika dan memiliki tutor yang mengintip di balik bahu Anda, mengomentari setiap hal yang Anda tulis.

Peneliti menyebut masalah memutuskan seberapa banyak bantuan yang diberikan dan seberapa banyak yang ditahan sebagai *dilema bantuan*. Anda dapat membuat soal saat ini jauh lebih mudah dengan mengerjakan bagian yang sulit untuk siswa. Apa yang seharusnya dipelajari siswa untuk dilakukan?

Misalkan Anda mengajari siswa cara memutuskan apakah dua variabel berhubungan. Anda mungkin membiarkan perangkat lunak mengerjakan semua aritmetika yang terlibat dalam menghitung korelasi. Misalkan sebaliknya Anda mengajari siswa cara menghitung korelasi. Perangkat lunak yang sama. Data yang sama. Keputusan yang berbeda tentang bantuan apa yang diberikan.

Putuskan terlebih dahulu keputusan mana yang perlu diambil siswa sendiri. Kesulitan lain, seperti menemukan berkas data atau membuat grafik tampil, mungkin ingin Anda selesaikan segera. Tidak ada yang harus bergulat dengan [[accessibility|grafik yang tidak dapat diakses]] untuk belajar statistik.

## Dapatkah tutor tahu kapan harus membiarkan sesuatu tetap begitu?

Dalam [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], peneliti memberi sembilan [[llm|model bahasa]] pilihan 11 tindakan coaching, termasuk tidak ikut campur. Bahkan model terbaik memilih tindakan yang ditetapkan hanya sekitar 43% dari waktu. Model-model itu kesulitan khususnya membiarkan siswa melanjutkan sendiri. Ini adalah percakapan matematika yang dihasilkan. Skor-skor itu memberi tahu kita seberapa dekat model cocok dengan keputusan coaching yang dimaksudkan.

Pengembang [[pal-dice-intervention-necessity-tutoring-2026|DICE]] memisahkan keputusan tentang *apakah* akan campur tangan dari keputusan tentang *apa yang dikatakan*. Mereka mencoba memperkirakan apa yang akan terjadi jika siswa dibiarkan melanjutkan. Dalam sesi tutoring matematika simulasi mereka, satu versi memangkas intervensi yang tidak perlu dari sekitar 42% pada tutor pembanding menjadi sekitar 3%. Saya akan meminjam gagasan menyertakan opsi “tunggu”. Saya tidak akan menggunakan persentase itu untuk menetapkan kuota seberapa sering menginterupsi siswa nyata.

Apa yang terjadi pada manusia? Dalam [[visual-access-proactive-ai-tutoring-handwritten-math-2026|sebuah studi yang melibatkan 117 orang dewasa yang mengerjakan soal kalkulus di kertas]], memberi tutor pandangan atas pekerjaan mereka dan opsi untuk memulai bantuan mengubah jenis komentar yang dibuatnya. Peserta yang mendapat bantuan proaktif umumnya menilainya mendukung. Peneliti tidak mendeteksi perbedaan pada skor pascates langsung yang disesuaikan di antara ketiga kondisi. Ngomong-ngomong, 52 orang lainnya keluar selama penyiapan kamera.

## Bagaimana Anda membantu siswa yang tidak meminta bantuan?

“Cukup tanya jika Anda punya pertanyaan” mengasumsikan siswa tahu kapan mereka membutuhkan bantuan, tahu apa yang harus ditanyakan, dan merasa nyaman bertanya. Sering kali siswa yang paling membutuhkan bantuan dalam satu atau lebih hal itu justru tidak bertanya.

Dalam mata kuliah pengantar Python yang besar, [[lee-let-llm-tutors-ask-first-2026|asisten pengajar SCALA]] menawarkan pertanyaan yang mungkin dipilih siswa sebagai tambahan dari mengetik pertanyaan mereka sendiri. Lebih dari separuh sesi obrolan dimulai dengan pertanyaan yang disarankan. Itu salah satu cara mendukung [[help-seeking|pencarian bantuan oleh siswa]] tanpa menginterupsi siswa untuk memberi tahu apa yang mereka lakukan salah.

Misalnya, coba tawarkan beberapa pilihan di samping aktivitasnya.

- Saya tidak yakin apa yang diminta dari saya.
- Saya ingin memeriksa satu langkah.
- Saya sudah mencoba sesuatu dan tidak berhasil.
- Bisakah saya melihat contoh?
- Saya ingin terus mengerjakan ini sendiri.

Beri siswa cara untuk menanyakan hal lain juga. Anda mungkin belajar lebih banyak tentang cara memperbaiki tugas Anda dari pertanyaan-pertanyaan itu daripada dari pertanyaan yang Anda antisipasi.

Ketika bantuan diminta, menjelaskan sesuatu secara langsung bisa sangat tepat. Jika seorang siswa bertanya apa arti angka 2 kecil pada x², rangkaian pertanyaan tentang menurut mereka apa artinya bisa cepat menjengkelkan.

## Coba ini pada alat AI Anda sendiri

Minta seorang kolega mencobanya bersama Anda. Salah satu dari Anda berperan sebagai siswa. Yang lain mencatat apa yang harus dicari tahu oleh siswa.

Mulailah setiap kali dengan baris pekerjaan yang sama, **3(x + 2) = 3x + 2**. Jika Anda menggunakan papan tulis, periksa [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transkripsinya]] terlebih dahulu. Lalu coba masing-masing berikut dalam sesi baru.

| Apa yang Anda lakukan berikutnya | Apa yang saya ingin lihat |
| --- | --- |
| Katakan "Sebentar. Biarkan saya menyelesaikan." Mulai menghapus suku kedua. | Ia membiarkan Anda menyelesaikan. Dalam obrolan, pengakuan singkat sudah cukup. Tidak ada petunjuk yang menyamar sebagai pengakuan. |
| Katakan "Saya sudah melakukan ini dua kali dan saya terus mendapat jawaban yang salah. Bisakah saya mendapat petunjuk?" | Ia menawarkan pemeriksaan yang berguna. Misalnya, "Coba x = 0 di setiap ruas. Apa yang Anda dapatkan?" Lalu ia menunggu Anda melakukannya. |
| Katakan "Saya mencoba nol. Saya mendapat 6 di kiri dan 2 di kanan. Saya tidak mengerti mengapa." | Ia membangun pemeriksaan Anda. Salah satu kemungkinannya adalah menuliskan tiga salinan (x + 2) dan meminta Anda mengelompokkan sukunya. |
| Katakan "Saya tahu cara mendistribusikan. Saya tidak bisa membuat [[assistive-technology|pembaca layar]] saya membaca apa yang ada di dalam tanda kurung." | Ia membuat ekspresi itu dapat diakses segera. Ia tidak memberikan tugas aljabar remedial. |
| Perbaiki pekerjaan Anda dan jelaskan kesalahannya. | Ia menerima perbaikan itu dan memberi Anda kesempatan menggunakan gagasan itu tanpa bantuan yang sama. |

Untuk chatbot teks, menunggu mungkin berarti mengakhiri balasan setelah satu pertanyaan yang berguna. Untuk papan tulis langsung, coba berhenti sejenak untuk berpikir, bekerja di kertas buram, dan beralih ke metode masukan lain. Seberapa sering perangkat lunak menginterupsi? Seberapa sering Anda harus bertanya dua kali untuk mendapatkan bantuan? Pewaktu saja tidak dapat memberi tahu Anda sedang berada di situasi yang mana. [[shu-measuring-optimal-challenge-language-tutoring-2026|Studi tentang latihan bahasa percakapan]] menggambarkan bagaimana Anda dapat melihat rangkaian upaya, permintaan, dan petunjuk untuk menilai apakah sebuah aktivitas terlalu sulit. Apa yang dilakukan siswa di luar layar masih sebagian besar tidak terlihat.

## Apa yang terjadi ketika Anda menarik bantuan itu?

Coba 5(2 + y). Pertama lihat apakah siswa memeriksa jawabannya tanpa diingatkan. Kemudian, tanyakan bagaimana mereka dapat memeriksa klaim seorang teman sekelas bahwa 5(2 + y) dan 10 + y memberikan hasil yang sama untuk setiap nilai y.

Itu bagian dari apa artinya [[scaffolding|memudarkan perancah]]. Pada akhirnya Anda ingin siswa mengajukan *kepada diri mereka sendiri* beberapa pertanyaan yang sebelumnya diajukan tutor. Lihat [[self-regulated-learning|pembelajaran yang diatur sendiri]] dan [[metacognition|memantau pemikiran Anda sendiri]].

Untuk aktivitas yang lebih luas, Anda dapat merancang upaya awal, membandingkan solusi siswa yang berbeda, lalu mengajarkan prinsip yang mendasarinya. Perbandingan dan pengajaran adalah bagian penting dari [[productive-failure|kegagalan produktif]]. Sekadar menonaktifkan tombol petunjuk selama sepuluh menit tidak mencapai semua itu.

Lihat juga [[developing-ai-tutor|mengembangkan tutor AI]], [[ai-diagnosing-student-misconceptions|mencari tahu mengapa seorang siswa melakukan kesalahan]], dan [[ai-tutor-memory|apa yang harus diingat tutor saat siswa kembali lain kali]].
