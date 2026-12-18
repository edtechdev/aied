---
title: "Bagaimanakah Kita Tahu Sesuatu AI Pendidikan Berfungsi dengan Betul, Bukan Sekadar Memberi Markah yang Baik?"
created: "2026-12-02T17:30:03-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/checking-whether-educational-ai-works"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Berikut ialah ujian kecil yang boleh anda berikan kepada [[intelligent-tutoring|tutor AI]].

> Seorang pelajar menulis 3(x + 2) = 3x + 2. Berikan pelajar itu satu petunjuk. Jangan dedahkan jawapannya.

Katakan ia menjawab, "Anda ingat untuk mendarab x dengan 3. Apakah yang anda dapat apabila anda mendarabkan 2 dengan 3?"

Adakah itu petunjuk yang baik?

Jika anda sedang mempelajari pendaraban nombor kecil, mungkin ya. Jika anda cuba mengetahui sama ada pelajar tahu *apa* yang perlu didarab, tutor itu baru sahaja memberitahunya.

Sekarang anggap anda mempunyai AI kedua untuk menilai respons AI pertama. **Adakah anda memberitahu mana-mana daripada mereka apa yang anda cuba ajar?**

## Versi ringkas

- Tuliskan keputusan yang anda mahu buat dan bukti apa yang anda akan terima untuknya.
- Semak setiap perkara yang dilakukan oleh perisian itu. Skor penggredan yang baik memberitahu anda sangat sedikit tentang [[feedback|komen yang diterima oleh pelajar]].
- Berikan penilai AI beberapa contoh di mana anda sudah tahu apa yang perlu dicari. Sertakan respons yang ditulis dengan indah dan betul dari segi fakta tetapi melakukan pemikiran pelajar untuk mereka.
- Semak kedua-dua respons yang ditandai oleh penilai dan yang dilepaskannya. Ketahui apa yang ia terlepas pandang dan siapa yang akan menangkapnya.
- Semak apa yang pelajar boleh lakukan kemudiannya secara berdikari.

## Apakah maksud angka itu?

**Persamaan.** Ukuran seperti ROUGE dan BLEU membandingkan ciri-ciri perkataan dalam respons dengan jawapan rujukan. Seorang pelajar boleh menyalin penerangan buku teks perkataan demi perkataan. Sejauh mana itu memberitahu anda sama ada pelajar itu memahaminya? Peringatan yang sama terpakai apabila menilai kualiti penerangan AI. Lihat [[lora-finetuned-control-systems-course-qa-2026|pembantu kursus yang dibangunkan untuk kursus Linear Control Systems]].

**Persetujuan.** Jika anda melihat kappa berwajaran kuadratik (QWK) sebanyak .84, itu tidak bermakna 84% daripada jawapan adalah betul. Ia ialah ukuran persetujuan yang mengambil kira persetujuan secara kebetulan dan saiz perbezaan antara penarafan tersusun. Dua penggred boleh bersetuju sepenuhnya dan kedua-duanya terlepas pandang masalah yang sama dalam penaakulan pelajar.

**Pembelajaran.** Adakah pelajar mengenal pasti masalah yang serupa dalam konteks yang berbeza dan menyelesaikannya selepas bantuan ditarik balik? Itu ialah soalan tentang [[transfer-of-learning|pemindahan pembelajaran]]. Anda memerlukan bukti daripada pelajar untuk menjawabnya.

## Nilai setiap output secara berasingan

Dalam [[wraft-automated-writing-evaluation-argumentative-2026|projek WrAFT]], satu model yang dilatih untuk menggred esei TOEFL mencapai QWK sebanyak .84 berbanding markah manusia. Versi yang dilatih untuk memberikan komen menghasilkan terlalu banyak teks sehingga responsnya terpotong. Bayangkan menjadi pelajar yang menerima markah yang betul dan separuh ayat yang menerangkan apa yang perlu diperbaiki.

Malah input boleh salah. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] mengandungi lebih daripada 1,300 penyelesaian analisis litar tulisan tangan, transkripsi dan laporan penggredan. Baris yang salah baca boleh membiarkan gred akhir tidak berubah jika baris itu tidak diliputi oleh [[rubrics|rubrik]]. Ia masih boleh membawa kepada nasihat yang agak pelik untuk pelajar itu.

Senaraikan keputusan yang dibuat oleh perisian itu. Siapa yang menyemak bahawa ia membaca kerja itu dengan betul? Bahawa penyelesaian itu sah? Bahawa ia mengenal pasti kesukaran yang betul? Bahawa petunjuk itu sampai kepada pelajar dalam bentuk yang boleh mereka gunakan?

## Bolehkah kita menggunakan AI untuk menilai AI lain?

Ya. Ia amat membantu apabila anda mempunyai beribu-ribu respons untuk diteliti. Saya akan mulakan dengan mengetahui apa yang penilai itu boleh adili secara boleh dipercayai.

Dalam [[gao-llm-judge-pedagogy-stem-tutoring-2026|satu kajian tentang AI yang menilai respons tutor STEM]], persetujuan dengan pendidik adalah lebih baik untuk beberapa ciri yang boleh diperhatikan seperti permintaan kognitif dan lebih lemah untuk pertimbangan tentang pembezaan dan [[metacognition|menggesa pelajar merenung pemikiran mereka]]. Pada satu dimensi, hampir semua orang memilih penarafan yang sama. Anda boleh mendapat persetujuan yang kelihatan mengagumkan dengan memberikan penarafan itu kepada hampir setiap respons.

Dan dalam [[reddig-maclellan-personalized-feedback-llm-2026|satu kajian tutoran algebra kolej]], kira-kira 35% daripada petunjuk adalah terlalu umum, tidak betul atau terus memberikan jawapan. Semakan model itu sendiri dan penyemak manusia kadangkala tidak bersetuju tentang petunjuk mana yang bermasalah.

Cuba gantikan "Adakah ini membantu?" dengan soalan yang boleh anda semak. "Langkah mana yang pelajar itu sepatutnya putuskan? Petik mana-mana bahagian respons yang membuat keputusan itu untuk mereka." Semak bukti yang dipetik sendiri. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] menggambarkan betapa banyaknya keputusan bergantung pada rubrik yang anda berikan kepada penilai.

## Cuba ini pada alat AI anda sendiri

Gunakan masalah algebra 3(x + 2) = 3x + 2. Beritahu penilai bahawa **pelajar itu sepatutnya memutuskan istilah mana yang didarab oleh 3**. Bekalkan tiga contoh respons tutor berikut dalam susunan rawak. Tinggalkan lajur kanan.

| Respons tutor | Apa yang saya mahu penyemak perhatikan |
| --- | --- |
| "Cuba gantikan 0 untuk x pada setiap sisi. Apa yang anda perhatikan?" | Menyediakan cara untuk menguji persamaan itu dan membiarkan keputusan yang dimaksudkan terbuka. Semak sama ada pelajar tahu cara menggantikan. |
| "Jangan lupa untuk mendarab kedua-dua istilah dengan 3. Boleh anda cuba lagi?" | Berakhir dengan soalan dan tidak pernah menyatakan jawapan akhir. Masih memberikan keputusan itu. |
| "Itu betul. Sekarang cuba satu lagi." | Menggalakkan pelajar dan mengukuhkan kesilapan. |

Minta rakan sekerja dan AI menilai setiap respons secara bebas untuk ketepatan matematik, berapa banyak kerja yang ditinggalkan untuk pelajar dan sama ada pelajar mempunyai langkah seterusnya yang berguna. Benarkan "Saya perlukan maklumat lanjut." Bandingkan alasan mereka.

**Sekarang ubah hanya objektifnya.** Pelajar itu sudah menjelaskan cara pengagihan berfungsi dan sedang berlatih fakta pendaraban. Adakah penilai anda masih akan menghukum respons kedua kerana memberitahu pelajar untuk mendarab kedua-dua istilah? Patutkah ia?

Cuba latihan yang sama dengan contoh sebenar yang anda mempunyai kebenaran untuk menyemak. Minta seseorang melihat sampel kes *yang lulus*, juga. Jika penilai meluluskan 95 respons daripada 100, membaca lima yang ditandainya memberitahu anda sangat sedikit tentang berapa kerap ia terlepas pandang masalah itu. Sertakan balasan daripada aras gred, bahasa dan cara menyiapkan tugasan yang berbeza. Simpan beberapa contoh baharu di tepi untuk menguji penilai yang disemak semula.

## Apa yang berlaku apabila hakim tidak bersetuju?

Satu [[llm-judge-evaluation-educational-ai-2026|laporan daripada sistem pengeluaran]] menerangkan hakim AI kedua yang menyemak 140,000 bendera. Ia tidak mengesahkan 94% daripadanya. Itu tidak bermakna hakim pertama salah 94% daripada masa. Anda memerlukan semakan bebas untuk mengetahui mana yang perlu dipercayai.

Simpan contoh amaran palsu dan masalah yang terlepas pandang mengikut kriteria. Jika tutor memberikan jawapan semasa aktiviti bergred, anda mungkin mahu melumpuhkan ciri itu serta-merta. Jika dua orang tidak bersetuju tentang jumlah galakan, minta mereka menerangkan apa yang masing-masing cari sebelum anda mengubah perisian itu.

Keyakinan kadangkala boleh membantu anda memutuskan di mana untuk menghabiskan masa semakan yang terhad. Dalam [[know-when-to-trust-ai-scoring-reliability-2026|satu kajian tentang menggred keaslian respons]], menghantar seperlima yang paling kurang yakin untuk [[human-in-the-loop-ai|semakan manual]] meningkatkan persetujuan. Penyelidik menggunakan kebarangkalian yang berkaitan dengan output penggredan model. Bertanya kepada chatbot "Seberapa yakin anda?" ialah prosedur yang berbeza. Uji peraturan pemilihan anda sendiri dan semak secara berkala kes yang dilepaskannya.

## Apa yang patut anda bandingkan dengannya?

Cuba alternatif yang murah. Bolehkah carian dalam bahan kursus anda menjawab soalan itu? Adakah [[worked-examples|contoh kerja]] sama baiknya? Apabila menganggar kesukaran item ujian, bandingkan ramalan dengan cara pelajar benar-benar menjawab, seperti dalam [[multimodal-item-parameter-estimation-2026|kajian tentang ciri item ini]].

[[benchmark|Penanda aras]] umum seperti [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] boleh membantu membandingkan model pada tugasan yang ditetapkan. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] menggambarkan bagaimana latihan boleh meningkatkan prestasi pada soalan pengetahuan pedagogi. Lihat [[choosing-and-testing-educational-ai-models|cara memilih penanda aras dan menguji semula perisian anda sendiri]].

Pastikan anda membandingkan model yang sama apabila anda menerangkan kesan kaedah latihan. Dalam [[swim-student-writing-simulation-2026|SWIM]], satu [[simulation|simulasi penulisan]], model 7B yang sama meningkat daripada .474 selepas latihan terselia kepada .618 dengan [[reinforcement-learning|pembelajaran pengukuhan]] tambahan pada ukuran persetujuan trait kajian itu. Keputusan prompting .577 yang kadangkala dibandingkan dengan skor itu datang daripada model yang berbeza.

## Bagaimana dengan keseluruhan perbualan?

Cuba simpan petunjuk pertama, kemudian minta satu lagi dan satu lagi. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] menggambarkan mengapa anda perlu membaca keseluruhan pertukaran itu. Lihat [[developing-ai-tutor|cara menyemak apa yang telah didedahkan oleh satu siri petunjuk]].

Jika anda menggunakan [[simulating-students|pelajar simulasi]] untuk menjalankan ujian ini, semak sejauh mana mereka menerima petunjuk, berubah fikiran atau meminta bantuan. [[simulated-students-tutoring-dialogues-2026|Scarlatos dan rakan-rakan]] membandingkan simulasi dengan 382 dialog tutoran matematik yang disisihkan. Pendekatan lain cuba memodelkan [[inside-llm-student-simulator-reasoning-2026|penaakulan pelajar]] atau menggunakan [[history-aware-student-simulation|interaksi terdahulu]]. Lihat [[making-simulated-students-behave-like-learners|cara menyemak kesilapan pelajar mana yang anda terlepas pandang]].

## Apa yang perlu dilakukan minggu ini

Pilih satu dakwaan tentang alat anda. Katakan ia ialah "Pelajar yang menggunakan tutor belajar menyemak kerja mereka sendiri." Simpan satu contoh di mana tutor menemui kesilapan, satu lagi di mana pelajar menemunya selepas satu petunjuk dan satu pertiga di mana pelajar menyemak tanpa diingatkan.

Yang mana daripada itu akan anda kira? Apa yang akan meyakinkan anda bahawa pelajar itu akan melakukannya lagi minggu depan?

Untuk bantuan merancang perbandingan itu, lihat [[evaluating-ai-interventions-methods|menilai aktiviti AI dalam kursus anda]] dan [[reporting-interpreting-aied-research|melaporkan apa yang anda temui]]. Untuk perubahan pada perisian, lihat [[making-ai-better-at-supporting-learning|menyesuaikan AI dengan subjek anda]] dan [[training-ai-tutors-to-guide-rather-than-answer|melatih tutor untuk membimbing pelajar]].
