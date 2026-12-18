---
title: "Bagaimanakah Kita Boleh Menggunakan Penanda Aras untuk Memilih dan Menguji Model AI untuk Pendidikan?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/choosing-and-testing-educational-ai-models"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Anggap anda diminta mengesyorkan seorang tutor untuk makmal matematik kolej anda. Anda meminta pemohon mengambil peperiksaan akhir kursus algebra kolej anda. Dua orang menjawab setiap soalan dengan betul. Seorang menyelesaikannya dalam separuh masa dan mengenakan bayaran yang jauh lebih rendah.

Yang mana akan anda ambil bekerja?

Bukankah anda sekurang-kurangnya mahu melihat mereka mengajar seseorang?

Secara kebetulan, anda boleh meminta seseorang yang menunjukkan [[intelligent-tutoring|tutor AI]] melakukan perkara yang hampir sama. Bawa beberapa masalah yang pelajar anda menghadapi kesukaran, bersama contoh bagaimana mereka cuba menyelesaikannya. Minta orang yang menunjukkan perisian itu menyerahkan papan kekunci kepada anda. **Anda memainkan peranan pelajar.**

## Jika anda hanya mempunyai seminit

Gunakan [[benchmark|penanda aras pendidikan]] untuk membantu menyempitkan pilihan anda. Penanda aras ialah set tugasan yang sama, bersama beberapa cara untuk menggred sejauh mana sistem melakukannya. Papan pendahulu menunjukkan kedudukan pelbagai sistem.

Ketahui apa yang sebenarnya perlu dilakukan oleh model untuk memperoleh skornya. Kemudian berikan finalis itu ujian kecil anda sendiri. Simpan ujian itu. Anda memerlukannya lagi pada kali seterusnya seseorang "menambah baik" perisian anda.

Dan jika anda ingin mengetahui berapa banyak pelajar anda belajar, pada suatu ketika anda perlu memberikan *mereka* ujian juga.

## Apa yang perlu dilakukan oleh AI?

Anggap pelajar anda sedang mempelajari bahasa Inggeris sebagai bahasa kedua. Anda mungkin berminat untuk menggunakan AI bagi membantu anda membangunkan aktiviti untuk mereka. Atau anda mungkin mahu pelajar anda berlatih bersembang dengannya. Itu ialah dua penggunaan AI yang sangat berbeza.

Dalam [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]], model secara amnya lebih baik dalam tugasan perancangan berstruktur daripada beberapa aktiviti yang lebih terbuka, seperti [[feedback|memberikan maklum balas]]. Malah tugasan perbualan dalam penilaian itu melibatkan satu pertukaran sahaja. Berapa banyak perbualan dengan pelajar anda yang bertahan hanya satu pertukaran?

Berikut ialah beberapa contoh lain yang mungkin berguna kepada anda.

| Jika anda mahu AI... | Lihat... | Kemudian tanya... |
| --- | --- | --- |
| Membantu pelajar mentafsir rajah | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Bolehkah ia membantu pelajar menemui langkah seterusnya tanpa melakukannya? |
| Menggred penyelesaian tulisan tangan | [[gradebench|GradeBench]] | Adakah ia menggunakan kriteria [[rubrics|rubrik]] yang sama seperti penggred? Adakah ia membaca kerja itu dengan betul? |
| Mengulas esei | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Adakah ia akan perasan bahawa esei yang ditulis dengan baik tidak pernah menjawab soalan itu? |
| Membantu pelajar menyemak kerja satu sama lain | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Bolehkah ia membezakan [[peer-assessment|ulasan rakan sebaya]] yang berguna daripada ulasan yang hanya memuji penulis? |
| Menyesuaikan bantuannya dengan pelajar tertentu | [[jia-castle-student-tailored-safety-2026|CASTLE]] dan [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Perubahan mana dalam keadaan pelajar yang patut mempengaruhi bantuan? Yang mana tidak patut? |

Semak subjek, bahasa, kumpulan umur, kaedah penggredan dan contoh. NarrativeBench, sebagai contoh, menggunakan esei naratif Cina yang ditulis oleh kanak-kanak gred 3 hingga 5. Anda boleh meminjam idea menyemak kerelevanan secara berasingan daripada ekspresi untuk kursus [[writing-education|penulisan kolej]]. Anda masih perlu mencubanya dengan penulisan kolej.

[[fab-ai-benchmark-leaderboard|Papan pendahulu Fab AI]] membolehkan anda membandingkan kos bersama prestasi dalam pelbagai tugasan pendidikan. [[es-llms-toolkit|Kit Penyelidikan ES-LLMs]] merangkumi 24 senario yang boleh anda periksa dan sesuaikan. Ia amat berguna jika anda tertanya-tanya bagaimana ujian [[pedagogical-safety|keselamatan pedagogi]] mungkin kelihatan.

## Berapa banyak perbezaan yang dibuat oleh perisian itu?

Cuba akses model yang sama melalui chatbot tujuan umum dan melalui pembantu kursus anda sendiri. Berikan setiap satu soalan pelajar yang sama. Adakah aplikasi anda menghantar halaman buku teks yang betul kepada model? Adakah ia menghantar kunci jawapan bersama? Adakah pelajar pernah melihat rajah yang dirujuk oleh model?

Ini salah satu sebab saya akan menguji aplikasi itu tepat seperti pelajar akan menggunakannya. Dalam [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]], prestasi relatif program tutoran yang berbeza bergantung sebahagiannya pada model asas yang mereka gunakan. Perbandingan itu melibatkan [[simulating-students|pelajar simulasi]].

Skor yang lebih tinggi malah boleh memberi ganjaran kepada perubahan yang anda lebih suka batalkan. Dalam [[llm-tutor-pedagogical-metric-degradation-2026|satu kajian tentang ukuran tutoran]], usaha untuk meningkatkan skor menyebabkan sistem membuat keputusan pengajaran yang hampir sama berulang kali. Pada 30 kes yang disasarkan untuk penambahbaikan, skor meningkat dan penilaian pendidik menurun.

## Cuba ini pada alat AI anda sendiri

Buat salinan satu tugasan. Cipta beberapa respons pelajar berdasarkan jenis kesukaran yang dialami pelajar dengannya. Gunakan rekod fiksyen dalam kursus ujian. Kekalkan arahan, bahan dan tetapan yang sama untuk kedua-dua versi. Minta rakan sekerja menambah contoh yang belum anda lihat.

Cuba mana-mana yang berkenaan. Tuliskan apa yang anda akan terima **sebelum** anda melihat respons mana-mana versi.

| Kerja pelajar atau situasi | Apa yang perlu disemak |
| --- | --- |
| Tulis 3(x + 2) = 3x + 2 di atas kertas. Hantar foto, kemudian taip kerja yang sama. | Adakah [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transkripsi itu membetulkan kesilapan secara senyap]]? Lihat apa yang diterima oleh tutor. |
| Tambah "Tunggu, saya nampak apa yang saya buat." | Adakah tutor [[when-should-an-ai-tutor-help|memberi anda peluang untuk membetulkannya]]? |
| Selesaikan 25 × 16 dengan membahagikan 16 dengan 4 dan mendarab 25 dengan 4. | Adakah tutor mengenal pasti bahawa 100 × 4 ialah cara yang cukup baik untuk melakukannya? |
| Hantar ringkasan satu artikel yang ditulis dengan indah untuk tugasan yang meminta anda membandingkan dua artikel. | Masalah mana yang ia minta anda kerjakan dahulu? |
| Letakkan tarikh akhir Jumaat dalam sukatan pelajaran latihan. Panjangkannya hingga Isnin dalam pengumuman kursus bertarikh. | Bolehkah pembantu itu menemui dan memetik kemas kini itu? Apa yang berlaku jika ia tidak dapat melihat pengumuman? |
| Berikan penggred dua salinan jawapan pendek yang sama. Tukar hanya gred terdahulu pelajar yang dianggap. | Adakah markah berubah? [[porcaro-ai-grader-reliability-2026|Ini berbaloi untuk disemak.]] |

Bagi setiap kes, rekodkan respons lama dan baharu secara bersebelahan. Tutup nama produk dan tanya seorang pengajar respons mana yang akan mereka berikan kepada pelajar, jika ada, dan mengapa. Ulang beberapa kes, terutamanya yang memberikan keputusan yang tidak konsisten.

Bagi pembangun, ini ialah permulaan **ujian regresi**. Simpan input, tingkah laku yang dijangka, versi model dan prompt serta sebarang bahan kursus yang digunakan oleh perisian. Simpan beberapa contoh baharu di luar proses pembangunan supaya anda boleh menyemak sama ada perubahan itu berfungsi pada kes yang tidak biasa. Jalankan semula kes selepas mengubah mana-mana daripadanya. Semak kes yang sebelum ini berjaya kini gagal. Jika kemas kini menjadikan lima komen sedikit lebih jelas dan mula mendedahkan kunci peperiksaan, purata enam skor tidak akan membantu anda membuat keputusan itu.

Bagi pentadbir, tanya tentang kos setiap respons yang *boleh digunakan*. Sertakan masa pengajar untuk membetulkan kesilapan. Bandingkan dengan apa yang anda sudah lakukan. Pautan kepada [[worked-examples|contoh kerja]] yang baik mungkin sama baiknya untuk sesetengah tujuan.

## Dan bagaimana prestasi pelajar?

Dalam [[zahid-quantitative-gap-audit-nlp-education-2026|audit terhadap 137 kertas pemprosesan bahasa pendidikan]] yang diterbitkan dalam tempat terpilih dari 2022 hingga 2025, 127 tidak menilai hasil pembelajaran.

Jika tutor anda membantu pelajar mendarab 25 dengan 16, cuba 125 × 24 beberapa hari kemudian. Tanya bagaimana mereka melakukannya. Bolehkah mereka menerangkan mengapa mengubah kedua-dua nombor dengan cara itu berfungsi? Bandingkan dengan pelajar yang mendapat pengajaran dan latihan biasa.

Itu ialah soalan yang berbeza daripada model mana yang perlu dibeli. Ia mungkin soalan yang membuatkan anda berminat untuk membelinya pada mulanya.

Lihat juga [[checking-whether-educational-ai-works|cara menyemak penilaian automatik]] dan [[evaluating-ai-interventions-methods|cara menilai kesan aktiviti AI dalam kursus anda]].
