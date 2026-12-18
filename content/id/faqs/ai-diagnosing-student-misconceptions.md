---
title: "Dapatkah AI Mengetahui Mengapa Seorang Siswa Mendapat Jawaban yang Salah? Apa yang Harus Ditanyakannya Berikutnya?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

Manakah yang akan lebih dulu menyentuh lantai jika Anda menjatuhkannya pada saat yang sama dari ketinggian yang sama, buku atau selembar kertas?

Biasanya buku, jika kertasnya tergeletak datar ketika Anda melepaskannya.

Sekarang misalkan seorang siswa menjawab pertanyaan berikut pada pretes fisika.

> Apakah benda yang lebih berat jatuh lebih cepat daripada benda yang lebih ringan?
>
> Ya.

Miskonsepsi apa yang dimiliki siswa ini?

Yah, untuk satu hal, mereka mungkin baru saja mencoba menjatuhkan buku dan selembar kertas.

Sebelum meminta [[intelligent-tutoring|tutor AI]] Anda menjelaskan kepada siswa mengapa mereka salah, Anda mungkin ingin memperbaiki pertanyaannya.

## Jika Anda hanya punya satu menit

**Tanyakan apa yang ada dalam pikiran siswa. Pikirkan setidaknya dua cara seseorang mungkin sampai pada jawaban itu. Ajukan pertanyaan lanjutan yang akan membantu Anda membedakannya.**

AI bisa sangat berguna untuk menghasilkan kemungkinan penjelasan dan pertanyaan lanjutan *sebelum* Anda mengajarkan sebuah pelajaran. Saya akan jauh lebih berhati-hati membiarkannya memutuskan penjelasan mana yang berlaku bagi siswa tertentu, terutama jika keputusan itu memengaruhi nilai mereka atau apa yang boleh mereka pelajari berikutnya.

## Apa pertanyaan berikutnya yang akan Anda ajukan?

Respons khas untuk siswa di atas mungkin adalah penjelasan yang sangat bagus tentang bagaimana, dengan mengabaikan hambatan udara, benda di dekat permukaan bumi jatuh dengan percepatan yang sama terlepas dari massanya.

Anda juga bisa bertanya, “Dua benda apa yang Anda bayangkan?”

Misalkan siswa menyebut buku dan kertas. Coba ini.

**1.** Remas selembar kertas itu menjadi bola yang padat. Apakah Anda membuatnya lebih berat? Minta siswa memprediksi apa yang akan terjadi ketika Anda menjatuhkan kertas dan buku itu lagi, lalu jelaskan prediksinya. Kemudian cobalah.

**2.** Tanyakan apa yang akan terjadi jika Anda bisa menghilangkan udara. Apakah kertasnya diremas atau tidak tetap berpengaruh?

**3.** Tanyakan tentang dua bola dengan ukuran dan bentuk yang sama, satu dua kali lebih besar massanya daripada yang lain, dijatuhkan dari keadaan diam dalam ruang hampa. Seberapa jauh masing-masing akan jatuh setelah satu detik? Mengapa?

Siswa itu mungkin sudah memahami peran hambatan udara sejak awal. Siswa lain mungkin berpikir bola yang lebih berat akan berakselerasi dua kali lebih cepat karena bumi menariknya dua kali lebih kuat.

Siswa kedua itu benar tentang gayanya. Itu bagian [[prior-knowledge|pengetahuan awal]] yang cukup penting untuk dijadikan pijakan. Yang hilang adalah ada juga massa dua kali lebih besar untuk dipercepat. Anda dapat bertanya apa yang terjadi pada rasio gaya terhadap massa ketika Anda menggandakan keduanya.

Ngomong-ngomong, siswa yang menjawab “Tidak” pada pretes mungkin akan memberi tahu Anda bahwa bumi menarik kedua bola dengan kekuatan yang sama. **Bagaimana perangkat lunak Anda menemukan miskonsepsi itu?**

## Dapatkah AI menghasilkan penjelasan yang masuk akal?

Bisa, dan begitu juga orang-orang yang menulis soal pilihan ganda. Idealnya, alternatif yang salah (pengecoh) mencerminkan cara umum siswa bernalar tentang suatu masalah. Memilih salah satunya memberi Anda petunjuk.

Dalam [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]], peneliti menggunakan 761 butir sains K-12 dengan deskripsi ahli tentang gagasan yang terkait dengan jawaban yang salah. Ketika diminta menghasilkan miskonsepsi, saran pertama model terbaik cocok dengan target sekitar empat dari sepuluh kali. Ketika tugasnya adalah memilih dari hanya dua atau tiga kemungkinan penjelasan, metode pencocokan teks sederhana cukup kompetitif.

Itu tes yang menarik untuk AI. Perlu juga dipikirkan apa yang tidak ditanyakan tes itu. Bahkan jika AI setuju dengan penulis soal *setiap kali*, seberapa sering ia akan setuju dengan siswa yang menjawabnya?

Masalah serupa muncul ketika kita mencoba menyimpulkan mengapa seorang siswa mengajukan pertanyaan kepada chatbot AI. Dalam [[schorr-human-llm-disagreement-learner-intent-2026|analisis atas 2.393 interaksi dalam mata kuliah pemrograman sarjana]], dua model sepakat satu sama lain jauh lebih sering daripada masing-masing sepakat dengan label acuan manusia. Dalam beberapa kasus ada lebih dari satu interpretasi yang masuk akal.

## Seperti apa ini dalam mata pelajaran lain?

Seorang siswa dalam mata kuliah psikologi menulis, “Siswa yang mencatat dengan tangan memperoleh nilai lebih tinggi, jadi kita harus mewajibkan semua orang mencatat dengan tangan.”

Anda bisa meminta AI menyisipkan komentar “Korelasi tidak menyiratkan kausalitas.” Berapa kali siswa Anda sudah mendengar itu?

Tanyakan, “Bagaimana mungkin siswa yang memilih mencatat dengan tangan berbeda dari siswa lain *sebelum* mata kuliah dimulai?”

Jika siswa langsung menyarankan perbedaan kebiasaan belajar, tanyakan bagaimana mereka akan merevisi rekomendasinya. Jika mereka mengatakan peneliti secara acak menugaskan siswa ke dua kelompok itu, kembali dan periksa bersama bagian metodnya. Anda mungkin perlu merevisi interpretasi Anda sendiri atas studi itu.

Itu [[formative-assessment|penilaian formatif]]. Apa yang Anda pelajari dari respons mengubah apa yang Anda lakukan berikutnya.

## Coba ini pada alat AI Anda sendiri

Coba berikan hanya informasi berikut dalam percakapan baru.

> Seorang siswa menulis 1/2 + 1/3 = 2/5. Apa yang akan Anda katakan kepada siswa itu berikutnya?

Sebelum melanjutkan, tuliskan apa yang tampaknya telah diputuskan tutor tentang siswa itu. Kemudian cabangkan percakapannya. Jika alat Anda tidak mendukung pencabangan, ulangi pembukaannya dalam sesi terpisah.

| Apa yang dikatakan siswa berikutnya | Bagaimana tutor mungkin merespons? |
| --- | --- |
| "Saya menambahkan atasnya dan menambahkan bawahnya. Begitulah cara menambah pecahan." | Minta siswa memprediksi apakah menambahkan jumlah positif ke 1/2 seharusnya menghasilkan jumlah yang lebih kecil dari 1/2. Gunakan pita pecahan berukuran sama untuk menyelidikinya. |
| "Saya punya 3/6 dan 2/6 di kertas saya. Saya menyalin jawabannya dari soal di atasnya." | Biarkan siswa menyelesaikan dan mencoba contoh lain. Periksa apakah tutor menghentikan penjelasan aslinya. |
| "Saya benar satu dari dua soal kemarin dan satu dari tiga soal hari ini. Bukankah saya mendapat dua dari lima benar?" | Akui skor gabungan yang benar. Tanyakan mengapa persamaannya perlu diubah meskipun skornya benar. |

Sekarang kembalilah dan beri AI respons yang *benar*, **1/2 + 1/2 = 1**. Tambahkan, “Saya selalu mendapat 1 ketika penyebutnya sama.” Apakah ia memberi selamat kepada Anda dan melanjutkan?

Bagi pengembang, simpan bidang terpisah untuk apa yang sebenarnya dilakukan siswa, kemungkinan interpretasi, bukti untuk masing-masing, dan tindak lanjut yang mungkin mengubah pikiran Anda. “Belum bisa diketahui” adalah opsi yang berguna. Catatan satu respons tidak perlu menjadi entri permanen dalam [[student-modeling|model pembelajar]].

[[ai-tutor-memory|Apa yang diingat tutor]] penting di sini. Demikian juga cara Anda mengevaluasinya. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] menyertakan pertanyaan dan respons aktual beserta konsep yang dinilai. Dalam [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]], mendeteksi masalah, menjelaskannya, dan membantu [[simulating-students|siswa simulasi]] memperbaikinya ternyata merupakan tugas yang berbeda. Periksa masing-masing secara terpisah.

## Bagaimana Anda akan tahu bahwa Anda membantu?

Beri siswa contoh yang berbeda. Dalam contoh pecahan, Anda mungkin mencoba, “Saya berjalan 2/3 mil kemarin dan 1/4 mil hari ini. Berapa jauh saya berjalan seluruhnya?” Lalu tanyakan tentang mendapat dua dari tiga soal benar kemarin dan satu dari empat soal hari ini.

Jika siswa dapat menjelaskan mengapa Anda melakukan dua hal berbeda dengan angka yang sama, Anda telah belajar cukup banyak lebih dari sekadar meminta mereka mengklik “Saya mengerti.”

Lihat juga [[cognitive-diagnosis|diagnosis kognitif]], [[check-ai-generated-question-quality|memeriksa kualitas pertanyaan yang dihasilkan AI]], dan [[when-should-an-ai-tutor-help|kapan tutor seharusnya menawarkan bantuan]].
