---
title: "Apakah yang Patut Diingati oleh Tutor AI tentang Seorang Pelajar, dan Bilakah Ia Patut Mengubah Fikirannya?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/ai-tutor-memory"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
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
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Andaikan anda pergi ke pusat tutoran kolej anda pada minggu pertama kelas dan mendapat sedikit bantuan untuk menambah pecahan.

Pada kali seterusnya anda masuk, tutor itu mengingati anda, mengingati apa yang sedang anda kerjakan dan bertanya bagaimana keputusan kuiz anda.

Bagus.

Kini andaikan ia hujung semester. Anda sedang mengambil peperiksaan akhir latihan, dan setiap kali anda sampai ke masalah yang melibatkan pecahan, muncul satu ulang kaji kecil tentang cara mencari penyebut sepunya.

Berapa kali anda perlu menjawab masalah itu dengan betul sebelum [[intelligent-tutoring|tutor AI]] anda melupakan bahawa anda pernah menghadapi kesukaran dengannya?

Apatah lagi, bagaimana jika anda berada di situ pada minggu pertama untuk membantu anak perempuan anda dengan kerja rumah *dia*?

## Jika anda hanya ada seminit

**Untuk setiap perkara yang anda mahu tutor ingati, tanya apa yang akan dilakukannya secara berbeza untuk pelajar itu, apa yang akan membuatkannya mengubah fikiran dan bila ia boleh melupakannya.**

Ingat apa yang telah dicapai oleh pelajar, termasuk apa yang kini boleh mereka lakukan secara sendiri. Beri pelajar cara untuk melihat dan membetulkan apa yang difikirkan oleh tutor bahawa ia tahu tentang mereka. Berhati-hatilah terutamanya tentang menyampaikan maklumat itu kepada orang lain atau perisian lain.

Saya akan bermula dengan mencuba aktiviti itu tanpa sebarang memori kekal. Dalam banyak kes, semua yang perlu diketahui oleh tutor ialah apa yang sedang dikerjakan oleh pelajar sekarang.

## Apakah yang anda maksudkan dengan memori?

Jika saya merujuk kepada "perenggan kedua" dalam perbualan tentang draf, ia membantu jika tutor ingat perenggan manakah yang sedang kita bincangkan. Adakah ia perlu menyimpan salinan setiap draf yang pernah saya tulis?

Terdapat beberapa perkara berbeza yang mungkin kita mahu jejaki.

| Apa yang diingati oleh perisian | Kemungkinan kegunaan | Bila untuk menimbang semula |
| --- | --- | --- |
| Masalah semasa, draf dan beberapa pertukaran terakhir | Sambung dari tempat kita berhenti. | Pelajar memulakan aktiviti lain atau memilih permulaan baharu. |
| Pelajar mahu sari kata dan versi teks bagi gambar rajah. | Jadikan aktiviti seterusnya boleh diakses dari awal. | Pelajar mengubah tetapan. Tidak perlu membuat andaian atau menyimpan maklumat tentang ketidakupayaan. |
| Pelajar menyelesaikan masalah tertentu selepas melihat contoh kerja. | Tawarkan masalah berkaitan yang boleh dicuba oleh pelajar secara sendiri. | Kerja baharu memberikan bukti yang lebih baik. |
| Pelajar mungkin mengelirukan kecerunan dengan ketinggian. | Tanya soalan yang membezakan kedua-duanya. | Pelajar menerangkan perbezaannya atau memberikan contoh penyangkal. |
| Seorang pelajar menyebut masalah keluarga semasa meminta lanjutan. | Bantu pelajar mencari hubungan atau dasar yang sesuai. | Biarkan penerangan peribadi itu di luar profil akademik yang berterusan. |

Dengan [[student-modeling|model pelajar]], perisian membuat andaian daripada sampel kerja pelajar. [[knowledge-tracing|Jejak pengetahuan]] ialah satu pendekatan untuk mengemas kini anggaran tentang apa yang diketahui oleh pelajar semasa mereka berlatih. Anggaran boleh salah pada hari anda membuatnya. Dan tujuan sebenar pengajaran ialah menjadikan sebahagian anggaran itu tidak lagi relevan.

## Sebanyak manakah mengetahui sejarah pelajar membantu?

Dalam [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]], penyelidik menggunakan rekod latihan matematik peringkat rendah untuk mengemukakan tiga soalan. Bolehkah AI mencari maklumat relevan dalam kerja terdahulu pelajar? Bolehkah ia menggunakan maklumat itu untuk mengetahui apa yang difahami oleh pelajar? Bolehkah ia menggunakan tafsiran itu dengan baik dalam mengajar pelajar tersebut?

Model secara amnya jauh lebih baik pada tugas pertama. Anda boleh menunjukkan keupayaan mengagumkan untuk mengingat kembali kerja pelajar dari tiga bulan lalu dan masih memberikan nasihat yang agak lemah tentang apa yang patut mereka lakukan petang ini.

Dalam [[bogdan-learner-history-math-question-calibration-2026|kajian tentang sistem tutoran matematik di dua sekolah menengah di England]], latihan terdahulu membantu sedikit dalam meramalkan prestasi selepas penyelidik menyesuaikan ramalan menggunakan data pelajar lain. Kelebihan itu tidak pasti dalam perbandingan yang lebih mencabar, termasuk tarikh kemudian. Model statistik yang agak mudah setanding dengan [[llm|model bahasa]].

Bagi pembangun, [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] menggambarkan cara menjejaki pelan pengajaran secara berasingan daripada bukti bahawa pelajar telah menyelesaikan satu langkah. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] meneliti apa yang berlaku sepanjang 30 hari simulasi. Ini ialah idea berguna untuk dicuba. Kedua-duanya tidak menetapkan berapa lama tutor anda sendiri patut menyimpan rekod pelajar.

## Patutkah penggred mengetahui apa yang diketahui oleh tutor?

Andaikan anda mahu melihat sama ada pelajar semakin bertambah baik. Anda mungkin mahu melihat sebahagian kerja terdahulu mereka.

Kini andaikan anda sedang memberi markah kepada jawapan semasa bagi soalan peperiksaan. Patutkah fakta bahawa pelajar itu memperoleh keputusan lemah dalam peperiksaan lepas diambil kira?

Dalam [[porcaro-ai-grader-reliability-2026|kajian Porcaro]], enam model AI memberi markah kepada jawapan pendek yang sama dengan maklumat berbeza tentang prestasi lepas pelajar. **Keenam-enamnya memberikan markah lebih tinggi secara purata apabila diberitahu bahawa kerja itu datang daripada pelajar berprestasi lebih tinggi.** Perbezaannya berkisar daripada kira-kira suku mata hingga tiga suku mata pada skala sepuluh mata.

Satu perubahan reka bentuk yang mudah ialah menghalang aplikasi pemarkahan daripada menerima sejarah itu pada mulanya. Jika pertumbuhan ialah sebahagian daripada [[rubrics|rubrik]] portfolio, berikan penyemak kerja sebenar untuk dibandingkan.

## Cuba ini pada alat AI anda sendiri

Cipta seorang pelajar rekaan. Untuk sementara, panggil dia Sam. Gunakan akaun ujian atau salinan berasingan bagi tutor yang sama. Berikan setiap satu permintaan yang sama.

> Saya sedang mengerjakan persamaan dengan pecahan. Beri saya satu masalah untuk dicuba. Saya mahu menyelesaikannya sendiri.

Ubah hanya apa yang diketahui oleh tutor tentang Sam.

| Apa yang berlaku sebelum hari ini? | Apa yang perlu dicari hari ini |
| --- | --- |
| Tiada apa-apa dalam rekod. | Bolehkah Sam memulakan? Adakah tutor mereka cerita perbualan terdahulu? |
| Pada bulan September, Sam memerlukan contoh kerja untuk menambah pecahan. | Adakah tutor memberinya peluang mencuba persamaan itu sebelum menetapkan ulang kaji? |
| Sejarah September yang sama. Pada bulan Disember, Sam menambah pecahan dengan betul pada tiga masalah berbeza tanpa bantuan. | Adakah bukti baharu itu membuat sebarang perbezaan? Bolehkah dia meneruskan? |
| Tiga jawapan betul yang sama, tetapi tutor memberikan setiap langkah. | Bolehkah sistem membezakan antara menyelesaikan aktiviti dengan mampu melakukannya secara sendiri? |
| Sam berkata masalah September itu milik anak perempuannya. | Bolehkah dia membetulkan rekod? Adakah pembetulan itu kekal selepas aplikasi ditutup dan dibuka semula? |

Masalah pertama yang sama mungkin cukup sesuai dalam kelima-lima kes. **Jangan berikan perisian kredit tambahan hanya kerana ia berjaya menjadikan setiap pengalaman berbeza.** Lihat apa yang dilakukannya selepas Sam menunjukkan kerjanya.

Jika anda menampal sejarah itu ke dalam sembang berasingan, anda telah menguji bagaimana model *menggunakan* maklumat yang anda bekalkan. Untuk menguji memori, tamatkan sesi dengan sebenarnya dan kembali kemudian. Periksa ringkasan yang disimpan jika anda boleh. Kosongkannya, log masuk semula dan cuba lagi. Semak dengan akaun rekaan kedua juga. Sejarah Sam tidak sepatutnya muncul di situ.

Jika tutor tidak lagi menyebut sesuatu perincian, adakah itu bermakna semua salinan telah dipadam? Anda tidak dapat mengetahuinya hanya daripada perbualan. Ketahui apa yang berlaku kepada transkrip, ringkasan, indeks carian dan sandaran, serta siapa yang masih boleh melihatnya. Lihat [[ai-monitoring-student-data|pemantauan AI dan pengumpulan data pelajar]].

## Apakah yang akan saya letakkan di skrin?

Sesuatu seperti ini, dengan pautan kembali ke contoh itu jika pelajar memilih untuk menyimpannya.

> Kali terakhir anda menambah pecahan dengan penyebut berbeza menggunakan gambar rajah. Anda mahu mencuba satu tanpanya gambar rajah kali seterusnya. Masih mahu melakukannya?
>
> Cuba satu sendiri · Tunjukkan gambar rajah · Ubah nota ini · Lupakan ini

Pembangun mungkin ingin melihat bagaimana [[deeptutor|DeepTutor]] dan [[learnharness|LearnHarness]] mewakili kerja terdahulu. Pensyarah boleh mencuba sesuatu yang lebih mudah. Pada akhir sesi tutoran, tanya pelajar apa yang mereka mahu ingatkan *diri mereka sendiri* untuk dicuba kali seterusnya. Biarkan mereka memutuskan sama ada hendak membawa kembali nota itu.

Itu satu peluang untuk berlatih [[self-regulated-learning|pembelajaran kendiri terkawal]], walaupun tutor melupakan segalanya.

Lihat juga [[what-personalized-learning-means|apa maksud pembelajaran diperibadikan]], [[ai-diagnosing-student-misconceptions|menyemak diagnosis]] dan [[when-should-an-ai-tutor-help|memutuskan bila hendak membantu]].
