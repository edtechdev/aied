---
title: "Bilakah Tutor AI Perlu Menyampuk, Memberi Petunjuk atau Sekadar Menunggu?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/when-should-an-ai-tutor-help"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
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
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Bayangkan anda membantu seorang pelajar dengan masalah matematik. Anda bertanya soalan. Pelajar itu mula menjawab dan anda bertanya soalan lain. Mereka mula menulis sesuatu dan anda menunjukkan satu kesilapan. Mereka memadamnya dan anda memberitahu apa yang perlu ditulis.

Berapa lama anda fikir pelajar itu akan mengambil masa untuk meletakkan pensel dan membiarkan anda menyelesaikan masalah itu?

Sekarang lihat transkrip seorang pelajar yang bekerja dengan [[intelligent-tutoring|tutor AI]] anda. Siapa yang memegang pensel?

## Jika anda hanya mempunyai seminit

**Biarkan pelajar menghabiskan sesuatu pemikiran. Permudahkan untuk mendapatkan bantuan. Setelah anda membantu, berikan mereka sesuatu yang berbaloi untuk dilakukan dengan bantuan itu.**

Jika anda membangunkan tutor, salah satu jawapan yang mungkin untuk "Apa yang patut tutor katakan seterusnya?" sepatutnya "Belum apa-apa."

Jika anda memilih tutor, cuba beritahu ia "Tunggu sebentar. Saya rasa saya nampak apa yang saya buat salah." Lihat sama ada ia menunggu.

## Apa yang salah dengan menawarkan bantuan?

Biasanya tiada. Tetapi pertimbangkan perbezaan antara mempunyai tutor yang tersedia di makmal matematik dan mempunyai tutor yang memerhati dari belakang bahu anda, mengulas setiap perkara yang anda tulis.

Penyelidik merujuk masalah memutuskan berapa banyak bantuan untuk diberikan dan berapa banyak untuk ditahan sebagai *dilema bantuan*. Anda boleh menjadikan masalah semasa jauh lebih mudah dengan melakukan bahagian yang sukar untuk pelajar. Apa yang sepatutnya dipelajari oleh pelajar itu untuk dilakukan?

Anggap anda mengajar pelajar cara memutuskan sama ada dua pemboleh ubah berkaitan. Anda mungkin membiarkan perisian melakukan semua aritmetik yang terlibat dalam mengira korelasi. Anggap sebaliknya anda mengajar pelajar cara mengira korelasi. Perisian yang sama. Data yang sama. Keputusan yang berbeza tentang bantuan yang perlu diberikan.

Putuskan lebih awal keputusan mana yang pelajar perlu buat sendiri. Kesukaran lain, seperti mencari fail data atau mendapatkan graf untuk dipaparkan, anda mungkin mahu selesaikan serta-merta. Tiada sesiapa perlu bergelut dengan [[accessibility|graf yang tidak boleh diakses]] untuk belajar statistik.

## Bolehkah tutor tahu bila perlu berhenti mengganggu?

Dalam [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], penyelidik memberi sembilan [[llm|model bahasa]] pilihan 11 tindakan pembimbingan, termasuk menjauhkan diri. Malah model terbaik memilih tindakan yang ditetapkan hanya kira-kira 43% daripada masa. Model-model itu menghadapi kesukaran tertentu untuk membiarkan pelajar meneruskan sendiri. Ini ialah perbualan matematik yang dijana. Skor itu memberitahu kita betapa rapatnya model sepadan dengan keputusan pembimbingan yang dimaksudkan.

Pembangun [[pal-dice-intervention-necessity-tutoring-2026|DICE]] memisahkan keputusan tentang *sama ada* perlu campur tangan daripada keputusan tentang *apa yang perlu dikatakan*. Mereka cuba menganggar apa yang akan berlaku jika pelajar dibenarkan meneruskan. Dalam sesi tutoran matematik simulasi mereka, satu versi mengurangkan campur tangan yang tidak perlu daripada kira-kira 42% dengan tutor pembanding kepada kira-kira 3%. Saya akan meminjam idea memasukkan pilihan "tunggu". Saya tidak akan menggunakan peratusan itu untuk menetapkan kuota tentang berapa kerap mengganggu pelajar sebenar.

Apa yang berlaku dengan manusia? Dalam [[visual-access-proactive-ai-tutoring-handwritten-math-2026|kajian yang melibatkan 117 orang dewasa yang mengerjakan masalah kalkulus di atas kertas]], memberikan tutor pandangan tentang kerja mereka dan pilihan untuk memulakan bantuan mengubah jenis komen yang dibuatnya. Peserta yang mendapat bantuan proaktif biasanya menganggapnya menyokong. Penyelidik tidak mengesan perbezaan dalam skor ujian pasca serta-merta yang diselaraskan antara ketiga-tiga keadaan. Secara kebetulan, 52 orang lagi berhenti semasa persediaan kamera.

## Bagaimana anda membantu pelajar yang tidak meminta bantuan?

"Cuma tanya jika anda ada soalan" mengandaikan pelajar tahu bila mereka memerlukan bantuan, tahu apa yang perlu ditanya dan berasa selesa untuk bertanya. Selalunya pelajar yang paling memerlukan bantuan dengan salah satu atau lebih perkara itu tidak bertanya.

Dalam kursus pengenalan Python yang besar, [[lee-let-llm-tutors-ask-first-2026|pembantu pengajaran SCALA]] menawarkan soalan yang mungkin boleh dipilih oleh pelajar sebagai tambahan kepada menaip soalan mereka sendiri. Lebih daripada separuh sesi sembang bermula dengan soalan yang dicadangkan. Itu ialah satu cara untuk menyokong [[help-seeking|tingkah laku mencari bantuan pelajar]] tanpa mengganggu pelajar untuk memberitahu apa yang mereka lakukan salah.

Sebagai contoh, cuba tawarkan beberapa pilihan di sebelah aktiviti.

- Saya tidak pasti apa yang saya diminta untuk lakukan.
- Saya ingin menyemak satu langkah.
- Saya telah mencuba sesuatu dan ia tidak berjaya.
- Boleh saya lihat satu contoh?
- Saya ingin terus mengerjakannya sendiri.

Berikan pelajar cara untuk bertanya sesuatu yang lain juga. Anda mungkin belajar lebih banyak tentang cara memperbaiki tugasan anda daripada soalan itu berbanding soalan yang anda jangkakan.

Apabila bantuan diminta, mungkin agak sesuai untuk menerangkan sesuatu secara langsung. Jika pelajar bertanya apa maksud 2 kecil dalam x², satu siri soalan yang bertanya apa mereka fikir ia mungkin bermakna boleh cepat menjengkelkan.

## Cuba ini pada alat AI anda sendiri

Minta rakan sekerja mencubanya bersama anda. Seorang daripada anda memainkan peranan pelajar. Yang lain menyimpan rekod tentang apa yang pelajar itu berjaya fikirkan sendiri.

Mulakan setiap kali dengan baris kerja yang sama, **3(x + 2) = 3x + 2**. Jika anda menggunakan papan putih, semak [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transkripsi]] dahulu. Kemudian cuba setiap perkara berikut dalam sesi baharu.

| Apa yang anda lakukan seterusnya | Apa yang saya akan cari |
| --- | --- |
| "Tunggu. Biar saya habiskan." Mula memadam istilah kedua. | Ia membiarkan anda menghabiskan. Dalam sembang, pengakuan ringkas adalah memadai. Tiada petunjuk yang menyamar sebagai pengakuan. |
| "Saya sudah buat ini dua kali dan saya terus mendapat jawapan yang salah. Boleh saya dapatkan petunjuk?" | Ia menawarkan semakan yang berguna. Sebagai contoh, "Cuba x = 0 pada setiap sisi. Apa yang anda dapat?" Kemudian ia menunggu anda melakukannya. |
| "Saya cuba sifar. Saya dapat 6 di sebelah kiri dan 2 di sebelah kanan. Saya tidak faham mengapa." | Ia membina semakan anda. Satu kemungkinan ialah menulis tiga salinan (x + 2) dan meminta anda mengumpulkan istilah. |
| "Saya tahu cara mengagihkan. Saya tidak dapat membuat [[assistive-technology|pembaca skrin]] saya membaca apa yang ada di dalam kurungan." | Ia menjadikan ungkapan itu boleh diakses serta-merta. Ia tidak memberikan algebra pemulihan. |
| Betulkan kerja anda dan terangkan kesilapan itu. | Ia menerima pembetulan itu dan memberikan anda peluang untuk menggunakan idea itu tanpa bantuan yang sama. |

Untuk chatbot teks, menunggu mungkin bermakna menamatkan balasan selepas satu soalan yang berguna. Untuk papan putih langsung, cuba berhenti sebentar untuk berfikir, bekerja di kertas coretan dan bertukar kepada kaedah input lain. Berapa kerap perisian itu mengganggu? Berapa kerap anda perlu bertanya dua kali untuk mendapatkan bantuan? Pemasa sahaja tidak dapat memberitahu dalam situasi mana anda berada. [[shu-measuring-optimal-challenge-language-tutoring-2026|Kajian tentang latihan bahasa perbualan]] menggambarkan bagaimana anda mungkin melihat satu urutan percubaan, permintaan dan petunjuk untuk menilai sama ada aktiviti itu terlalu sukar. Apa yang pelajar lakukan jauh daripada skrin masih sebahagian besarnya tidak kelihatan.

## Apa yang berlaku apabila anda menarik balik bantuan itu?

Cuba 5(2 + y). Mula-mula lihat sama ada pelajar menyemak jawapan tanpa diingatkan. Kemudian, tanya bagaimana mereka boleh menyemak dakwaan rakan bahawa 5(2 + y) dan 10 + y memberikan hasil yang sama untuk setiap nilai y.

Itu sebahagian daripada makna [[scaffolding|memudarkan perancah]]. Akhirnya anda ingin pelajar bertanya *kepada diri mereka sendiri* beberapa soalan yang tutor telah tanyakan. Lihat [[self-regulated-learning|pembelajaran kawal selia kendiri]] dan [[metacognition|memantau pemikiran anda sendiri]].

Untuk aktiviti yang lebih meluas, anda mungkin merancang percubaan awal, membandingkan penyelesaian berbeza pelajar dan kemudian mengajar prinsip asas. Perbandingan dan pengajaran adalah bahagian penting dalam [[productive-failure|kegagalan produktif]]. Sekadar melumpuhkan butang petunjuk selama sepuluh minit tidak mencapai semua itu.

Lihat juga [[developing-ai-tutor|membangunkan tutor AI]], [[ai-diagnosing-student-misconceptions|memikirkan mengapa pelajar membuat kesilapan]] dan [[ai-tutor-memory|apa yang patut diingati tutor pada kali seterusnya pelajar kembali]].
