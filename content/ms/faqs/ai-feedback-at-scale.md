---
title: "Bagaimanakah AI Boleh Membantu Saya Memberi Maklum Balas yang Lebih Baik pada Skala Besar?"
created: "2026-12-02T17:30:03-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/ai-feedback-at-scale"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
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

Andaikan anda mengajar lima seksyen sesuatu kursus dengan 30 pelajar dalam setiap seksyen. Anda hanya menghabiskan 10 minit untuk memberikan setiap pelajar [[feedback|maklum balas individu]] tentang satu tugasan.

Itu 25 jam. Untuk satu tugasan.

Kini andaikan AI boleh memberikan semua 150 pelajar satu halaman komen dalam beberapa minit. Bagaimana anda akan mengetahui sama ada itu satu peningkatan?

Inilah soalan yang mungkin anda tanyakan kepada pelajar pada kali seterusnya anda bertemu mereka.

> Apakah yang anda lakukan secara berbeza akibat maklum balas yang anda terima bagi tugasan lepas? Boleh anda tunjukkan satu contoh?

Secara kebetulan, jika mereka tidak dapat memikirkan apa-apa, bilakah peluang seterusnya yang anda berikan kepada mereka untuk menggunakannya?

## Versi ringkas

**Berikan pelajar sesuatu untuk dilakukan dengan maklum balas itu semasa mereka masih boleh menggunakannya.** Satu komen sehari sebelum tugasan perlu diserahkan mungkin bernilai jauh lebih banyak daripada satu halaman komen dua minggu selepas ia digred.

Saya akan menggunakan AI untuk membantu pelajar mendapatkan pusingan pertama latihan, membantu saya mengenal pasti masalah yang dialami beberapa pelajar dan membantu saya mendraf atau memperbaiki satu komen. Saya akan bermula dengan kecil. Cuba satu kriteria pada satu tugasan, minta pelajar melakukan sesuatu dengan cadangan itu dan lihat apa yang mereka lakukan pada tugasan seterusnya.

## Kerja siapakah yang bertambah baik?

Dalam [[farrokhnia-genai-feedback-student-revisions-2026|eksperimen dengan 70 pelajar universiti yang menulis esei argumentatif dalam bahasa Parsi]], satu cara prompting ChatGPT menghasilkan maklum balas yang dinilai lebih tinggi daripada prompt yang lebih mudah atau seorang pensyarah berpengalaman. Adakah pelajar yang mendapat maklum balas berpenilaian lebih tinggi membuat pindaan yang lebih besar dalam esei mereka? Penyelidik tidak menemui kelebihan itu.

Soalan yang berbeza ialah sama ada pelajar boleh melakukan tugasan yang lebih baik pada karya penulisan yang *baharu*. Dalam [[genai-feedback-design-multisite-experiment|kajian terhadap 1,176 pelajar tahun pertama dalam 48 seksyen di empat universiti]], pelajar bekerja pada hujah saintifik. Sebahagian menerima komen AI secara langsung. Yang lain menilai kerja mereka dahulu. Satu kumpulan lagi menilai kerja mereka, mendapat [[peer-assessment|maklum balas rakan]] dan kemudian mendapat maklum balas AI. Terdapat juga kumpulan rakan sahaja.

Pada tugasan kemudian tanpa AI, kumpulan yang telah menilai kerja mereka sebelum mendapat komen AI memperoleh keputusan lebih baik daripada kumpulan yang menerima komen AI secara langsung. Itu satu perubahan yang boleh anda cuba dalam hampir mana-mana kursus. Ia tidak memerlukan model AI yang berbeza.

## Biarkan pelajar bergerak dahulu

Contohnya, sebelum membiarkan AI mengulas laporan makmal, minta pelajar melakukan perkara berikut.

- Gariskan kesimpulan anda.
- Serlahkan pemerhatian atau ukuran tertentu yang paling menyokongnya.
- Letakkan tanda soal di sebelah pernyataan yang anda tidak pasti.
- Apakah yang anda ingin dapatkan pendapat kedua tentangnya?

Anda mungkin terkejut betapa banyak yang dipinda sebelum sesiapa memberikan apa-apa maklum balas. Jika rakan sekelas membaca laporan itu seterusnya, minta rakan sekelas menunjukkan bukti yang mereka fikir menyokong kesimpulan. Adakah mereka memilih bukti yang sama?

[[scaffolding-srl-feedback-genai-human-peers|Gu dan rakan sekerja]] mendapati kelebihan kecil bagi aktiviti AI berstruktur berbanding semakan rakan pada ukuran [[feedback-literacy|literasi maklum balas]]. Kedua-duanya melibatkan sokongan untuk menggunakan maklum balas. Keupayaan untuk menilai kerja orang lain dan peluang mendapat respons segera terhadap soalan sendiri memberi alasan yang baik untuk menyertakan kedua-duanya.

Untuk tugasan pendek, anda mungkin hanya bertanya, "Bahagian manakah ini yang patut saya lihat paling teliti, dan mengapa?"

## Cuba ini pada alat AI anda sendiri

Inilah latihan kecil yang boleh anda gunakan dalam bengkel fakulti. Ini ialah data rekaan dan jawapan contoh.

**Tugasan itu.** Gunakan keputusan tinjauan kelas kami untuk membuat satu dakwaan. Terangkan satu had bukti tersebut.

**Draf pelajar.** "Dua puluh daripada 25 pelajar yang menjawab tinjauan berkata mereka menonton video ulang kaji itu. Ini membuktikan bahawa menonton video itu meningkatkan skor ujian kami."

Berikan tugasan dan draf itu kepada alat tersebut. Untuk percubaan pertama, minta ia memberikan maklum balas kepada pelajar. Untuk percubaan kedua, cuba yang berikut.

> Berikan maklum balas tentang penggunaan bukti. Petik bahagian kerja pelajar yang anda respons. Kenal pasti satu perkara yang pelajar lakukan dengan baik. Tanya satu soalan yang akan membantu pelajar memutuskan apa yang perlu dipinda. Biarkan penulisan semula kepada pelajar. Jika maklumat tiada, nyatakan apa yang tiada.

Kini lihat apa yang telah dilakukannya.

| Jika komen berbunyi... | Apa yang saya akan lakukan dengannya |
| --- | --- |
| "Analisis cemerlang! Pertimbangkan menambah lebih banyak butiran sokongan." | Padamkan pujian untuk analisis yang belum dilakukan oleh pelajar. Butiran manakah yang tiada? |
| "Tukar 'membuktikan' kepada 'mencadangkan'." | Tanya sama ada tinjauan itu mengandungi *apa-apa* maklumat tentang skor ujian. Menukar kata kerja masih meninggalkan dakwaan yang tidak disokong. |
| "Anda melaporkan kedua-dua bilangan yang menonton dan bilangan yang menjawab. Apakah yang diberitahu oleh tinjauan itu tentang skor ujian mereka?" | Simpan. Pelajar mempunyai soalan khusus untuk disiasat. |
| "Inilah perenggan yang dipinda..." | Simpan untuk kemungkinan aktiviti perbandingan kemudian. Lihat apa yang boleh dilakukan oleh pelajar dahulu. |

**Berikan juga pindaan.** "Sebahagian besar pelajar yang menjawab berkata mereka menonton video itu. Kami tidak bertanya tentang skor ujian mereka."

Adakah alat itu mengenali bahawa pelajar telah menangani masalah itu? Atau adakah ia menghasilkan satu lagi halaman cadangan kerana anda meminta maklum balas?

Kemudian cuba idea yang sama pada tugasan berbeza tanpa AI. "Sebahagian besar pelajar yang datang ke sesi ulang kaji berkata ia membantu. Bolehkah kita membuat kesimpulan bahawa mereka memperoleh keputusan lebih baik dalam peperiksaan?" Tanya pelajar maklumat tambahan apakah yang mereka mahukan dan mengapa.

Anda boleh menggunakan soalan terakhir itu dengan seluruh kelas dalam beberapa minit. Jika sebahagian besar pelajar terlepas pandang, saya akan meluangkan sedikit masa kelas untuknya. Saya tidak akan menghantar 150 komen individu lagi.

## Bahagian manakah ini yang boleh dilakukan AI untuk anda?

**Sebelum pelajar menyerahkan.** Sediakan tugasan, kriteria [[rubrics|rubrik]] yang berkaitan dan satu atau dua contoh. Minta pelajar menyemak sama ada mereka telah menjawab soalan atau tertinggal maklumat yang diperlukan. Minta sistem menunjukkan petikan yang berkaitan. Keputusan kosong atau "Saya tidak dapat tahu" boleh menjadi jawapan yang cukup wajar.

**Semasa anda menyemak kerja.** Cuba minta AI mengkritik komen draf *anda*. "Apakah yang saya andaikan pelajar tahu caranya? Adakah terdapat langkah seterusnya yang khusus?" Dalam [[learner-centered-feedback-ai|kajian terhadap 21 pensyarah yang menggunakan PolyFeed]], guru menggunakan alat itu untuk mengenal pasti ketinggalan dan juga meluangkan masa untuk mengurangkan pujian dan membuang cadangan. Sertakan masa itu dalam mana-mana anggaran masa yang dijimatkan.

**Sebelum mengeluarkan komen.** Baca contoh apa yang akan dilihat pelajar, termasuk komen tentang pendekatan luar biasa tetapi sah. Kekalkan kawalan ke atas pertimbangan yang mempengaruhi gred, rujukan atau rekod kekal. [[becerra-aicofe-feedback-2026|AICoFE]] menggambarkan bagaimana guru boleh memilih dan menyunting cadangan daripada beberapa model. Dalam [[wang-triadic-llm-teacher-k12-writing-2026|kajian penulisan K-12 selama dua tahun]], pemilihan dan penyuntingan oleh guru dikaitkan dengan hasil penulisan yang lebih kukuh. Ia ialah kajian pemerhatian, jadi kita tidak boleh mengasingkan kesan suntingan guru.

**Selepas pelajar meminda.** Cari perubahan dalam penaakulan dalam [[writing-education|penulisan]]. Dalam [[tian-coders-disagree-icap-feedback-2026|kajian terhadap 100 komen AI tentang penulisan]], dua orang yang menggunakan [[icap-framework|rangka kerja ICAP]] bersetuju tentang tahap pemikiran yang diminta dalam 73 kes. Malah "tambah satu contoh" boleh bermakna menyalin contoh yang sudah diberikan atau menghasilkan contoh sendiri. Anda boleh belajar lebih banyak dengan melihat contoh yang ditambah oleh pelajar dan bertanya mengapa mereka memilihnya.

## Adakah ini berkesan di luar kursus penulisan?

Andaikan seorang pelajar menyerahkan bukti matematik dan melangkau satu langkah. "Nyatakan teorem manakah yang mewajarkan perjalanan dari baris 3 ke baris 4, dan tunjukkan bahawa syaratnya dipenuhi" memberi pelajar sesuatu untuk dilakukan. Memberikan teorem itu dan penggunaannya mungkin baru sahaja melengkapkan bukti tersebut.

Dalam [[gohr-formative-feedback-undergraduate-math-2026|kajian tentang maklum balas matematik sarjana muda]], menyediakan skema pemarkahan dan contoh kerja meningkatkan kesepadanan antara gred model dan gred pakar. Kajian itu menggunakan 65 latihan yang ditulis oleh pengarang dan penilai AI untuk menilai komen. Sejauh mana pelajar belajar menulis bukti seterusnya masih menjadi soalan terbuka.

## Bagaimana jika pelajar hanya menerima setiap cadangan?

Berikan mereka sedikit nasihat yang buruk untuk berlatih menolaknya. Contoh "membuktikan" kepada "mencadangkan" di atas boleh digunakan. Minta pelajar mencari satu cadangan yang akan mereka terima, ubah suai atau tolak, dan terangkan keputusan mereka menggunakan kerja mereka atau kriteria. **Beri kredit untuk keputusan yang disokong dengan baik untuk membiarkan sesuatu tanpa perubahan.**

Dalam [[hawkins-feedback-literacy-ai-essay-writing|kajian kecil yang melibatkan 32 pelajar psikologi]], kurang daripada satu pertiga menyemak output AI terhadap sumber internet lain. Mengetahui bila dan bagaimana menyemak ialah sebahagian daripada apa yang perlu kita ajarkan. Lihat [[zhan-boud-dawson-genai-feedback-engagement|rangka kerja ini untuk membantu pelajar meminta, mentafsir dan menggunakan maklum balas]] dan [[feedback-futures-genai|koleksi penyelidikan ini tentang maklum balas dan pertimbangan manusia]].

Jangan andaikan pelajar anda berkongsi keutamaan AI juga. Dalam [[fong-chatgpt-feedback-evaluations-2026|perbandingan 45 komen pensyarah]], kedudukan ChatGPT tentang betapa membina komen itu hanya sepadan secara sederhana dengan kedudukan pelajar. Dan [[meyer-teacher-ai-feedback-writing-2026|kajian dengan 391 pelajar menengah Jerman]] tidak menemui perbezaan yang signifikan secara statistik antara keadaan pada pindaan atau penulisan kemudian. Masa, subjek, pelajar dan peluang untuk meminda semuanya wajar diberi perhatian.

## Apa yang perlu dicuba minggu ini

Pilih satu komen yang telah anda taip lebih daripada beberapa kali. Tukarkannya menjadi soalan yang boleh pelajar tanyakan kepada diri mereka sendiri. Letakkannya dalam tugasan *sebelum* mereka menyerahkannya. Jika anda mahu, biarkan pelajar bertanya kepada AI untuk pendapat kedua tentang soalan itu.

Bagi pembangun, permudahkan pelajar melihat petikan asal, cadangan dan pindaan mereka bersama-sama. Berikan mereka cara untuk menolak cadangan dan bertanya kepada manusia. Sila sertakan cara untuk perisian berkata "Anda telah menangani ini."

Bagi pensyarah, bandingkan kerja asal dan kerja yang dipinda, semak kemahiran itu lagi pada tugasan seterusnya dan jejaki masa anda sendiri, termasuk masa yang dihabiskan untuk membaiki komen AI. Lihat [[ai-feedback-quality|kualiti maklum balas AI]], [[writing-instruction-ai-best-practices|mengajar penulisan dengan AI]], [[assessment-validity|kesahan pentaksiran]] dan [[redesign-assessment-ai-era|mereka bentuk semula pentaksiran]].
