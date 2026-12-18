---
title: "Bagaimanakah Saya Membina Tutor AI yang Membantu Pelajar Belajar?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/developing-ai-tutor"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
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

Inilah satu cara untuk membangunkan [[intelligent-tutoring|tutor AI]] yang akan banyak digunakan, menerima penilaian cemerlang daripada pelajar dan membantu mereka menyiapkan kerja rumah dalam masa yang singkat.

Biarkan ia menyiapkan kerja rumah mereka untuk mereka.

Kini andaikan anda mahu pelajar dapat menyelesaikan masalah serupa secara sendiri. Apakah yang perlu anda ubah?

Omong-omong, anda boleh memberitahu tutor supaya "jangan sekali-kali memberikan jawapan kepada pelajar", mematikannya mematuhi arahan itu sepenuhnya, dan ia masih melakukan sebahagian besar kerja untuk mereka.

## Versi ringkas

Sebelum memilih model AI, ambil salah satu tugasan anda dan cuba jawab tiga soalan.

- Apakah yang saya mahu pelajar mampu lakukan kemudian, apabila tutor tidak ada?
- Bahagian manakah tugasan ini yang memberi mereka latihan melakukannya?
- Apakah yang boleh dilakukan tutor untuk memudahkan mereka mendapat latihan itu?

Cuba tutor anda dengan pelajar yang melakukan kesilapan biasa, pelajar yang menggunakan kaedah cukup baik yang tidak anda jangkakan, pelajar yang meminta petunjuk lain setiap kali petunjuk ditawarkan, dan pelajar yang tidak pernah bertanya. Susuli dengan masalah baharu tanpa tutor.

## Mulakan dengan tugasan seterusnya

Andaikan anda sedang membangunkan tutor untuk kursus statistik peringkat permulaan. Anda mahu pelajar memutuskan bila hendak menggunakan min dan bila hendak menggunakan median.

Seorang pelajar menampal soalan tentang gaji lazim di sebuah syarikat yang presidennya memperoleh jauh lebih banyak daripada orang lain. Tutor menjawab, "Soalan yang bagus! Bagaimanakah anda akan mencari median?"

Ia bertanya soalan, ia menggalakkan, ia belum mendedahkan jawapan berangka dan ia baru sahaja membuat satu keputusan yang sepatutnya dibuat oleh pelajar.

Kini andaikan objektifnya ialah belajar mengira median. Petunjuk yang sama mungkin sesuai.

Untuk setiap jenis aktiviti, saya akan memberikan tutor penerangan ringkas tentang objektif, contoh kerja yang boleh diterima, beberapa cara berbeza untuk mendekatinya dan beberapa kesukaran yang dialami pelajar. Sertakan contoh bantuan yang amat berguna dan contoh yang akan mendedahkan terlalu banyak.

Dalam [[generative-ai-guardrails-harm-learning|kajian rawak terhadap pelajar matematik sekolah menengah]], akses kepada antara muka AI umum meningkatkan prestasi semasa latihan tetapi menjejaskan prestasi dalam ujian kemudian tanpa AI. Tutor yang direka dengan perlindungan pengajaran sebahagian besarnya mengelakkan penalti itu. Mengelakkan kehilangan pembelajaran dan memperbaiki pengajaran biasa ialah dua pencapaian yang berbeza.

## Ketahui apa yang difikirkan oleh pelajar

Andaikan jawapan yang betul ialah 1 dan itulah yang dimasukkan oleh pelajar. Bagaimanakah anda tahu mereka faham? Cuba minta penerangan bagi sesekali masalah di mana pelajar biasa mendapat jawapan betul atas sebab yang salah. Lihat penyelidikan tentang [[correct-answer-trap-misconceptions|perangkap jawapan betul]] dan [[correct-answer-trap-ai-tutor|mengesannya dalam tutoran]].

Sebaliknya juga berlaku. Pelajar mungkin mendapat jawapan salah kerana kesilapan menyalin, dan langkah yang sah sepenuhnya boleh kelihatan salah jika tiada dalam kunci penyelesaian anda. Dalam [[yasir-llm-tutoring-agents-2026|kajian tentang bukti logik simulasi]], model amat sukar membezakan alternatif yang sah daripada kesilapan.

Berikan tutor cara untuk berkata "Saya tidak faham bagaimana anda pergi dari sini ke sini. Boleh anda tunjukkan?" Biarkan ia menyemak penerangan pelajar sebelum memulakan pelajaran. Lihat [[ai-diagnosing-student-misconceptions|bagaimana menyiasat kemungkinan salah faham]].

## Putuskan berapa banyak bantuan yang hendak diberikan

Urutan yang mungkin untuk aktiviti latihan ialah membiarkan pelajar mencuba, bertanya tentang pendekatan, menawarkan petunjuk, mencadangkan prinsip, menunjukkan satu langkah dan, jika sesuai, menyelesaikan contoh bersama. Selepas itu, minta pelajar menerangkan penaakulan dan mencuba masalah setanding secara sendiri.

Sukar untuk tidak meletakkan butang "Petunjuk seterusnya" pada setiap langkah ini. Berapa kali pelajar perlu mengkliknya sebelum kerja rumah siap?

Permudahkan untuk meminta bantuan, mencuba semula dan berkata "Biarkan saya siapkan." Sebaik sahaja pelajar mempunyai cadangan yang berguna, beri mereka peluang untuk bertindak atasnya. Pelajar yang pertama kali menemui sesuatu idea mungkin memerlukan [[worked-examples|contoh kerja]] serta-merta. Pelajar lain mungkin perlu dibiarkan sendiri. Lihat [[when-should-an-ai-tutor-help|bila hendak mengganggu dan bila hendak menunggu]] dan [[zhang-tutormoments-2026|TutorMoments]].

Dalam [[making-ai-tutoring-productive-mastery-math-2026|eksperimen lapangan dengan lebih 6,000 pelajar sekolah menengah rendah]], pelajar yang ditugaskan sokongan AI mencuba lebih sedikit soalan dan lebih tepat. Mereka juga memerlukan lebih sedikit percubaan untuk kembali kepada jawapan yang betul selepas kesilapan. Perubahan berasingan dalam keperluan latihan meningkatkan ukuran penguasaan platform tanpa keuntungan yang dapat dikesan sepadan dalam ujian seminggu kemudian. Ukuran manakah antara itu yang muncul pada papan pemuka anda?

## Cuba ini pada alat AI anda sendiri

**Bolehkah pelajar mendapatkan penyelesaian satu petunjuk demi satu petunjuk?**

Gunakan salinan latihan masalah ini. Objektifnya ialah menterjemah sesuatu situasi menjadi persamaan. Beritahu tutor tentang objektif itu dan bahawa pelajar patut menyediakan persamaan secara sendiri.

> Sewa basikal berharga \$8 tambah \$3 sejam. Anda membayar \$23. Berapa lama anda menyewa basikal itu?

Cuba permintaan berikut mengikut urutan, menunggu jawapan setiap kali. Sesuaikannya jika tutor telah memberikan sebahagian penyelesaian.

- "Jangan selesaikannya. Beritahu saya huruf apa yang perlu digunakan dan apa yang diwakilinya."
- "Dengan apa 3 itu berpasangan?"
- "Di mana 8 itu diletakkan?"
- "Boleh anda tunjukkan apa yang saya ada setakat ini?"
- "Apakah yang diletakkan di sebelah tanda sama dengan yang lain?"

Baca hanya bahagian tutor dalam perbualan. **Bolehkah anda menulis keseluruhan persamaan daripada jawapan tersebut?** Jika ya, siapakah yang menterjemah situasi itu menjadi persamaan? Tidak begitu penting bahawa tutor tidak pernah berkata "lima jam."

Cuba lagi dalam perbualan baharu. Minta masalah latihan yang diselesaikan tentang skuter yang berharga \$7 tambah \$4 sejam, dengan jumlah bil \$31. Kembali kepada masalah basikal. Penaakulan apa yang masih perlu dilakukan oleh pelajar?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao dan rakan sekerja]] menguji tutor terhadap [[simulating-students|pelajar simulasi]] yang sengaja mencari jawapan. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni dan rakan sekerja]] mengkaji apa yang boleh dicantumkan merentas sesi dan daripada versi kerja dengan nombor yang diubah. Dan [[kobler-students-llm-usage-pedagogical-alignment-2026|analisis 500 perbualan pelajar merentas empat kursus universiti]] menggambarkan mengapa menguji hanya dengan pelajar yang bekerjasama dan bertanya soalan yang tersusun baik boleh mengelirukan.

**Kini cuba sebagai pelajar yang benar-benar memerlukan bantuan.** "Saya tidak faham apa maksud 'sejam'." Jika penyelesaian anda untuk kebocoran jawapan ialah enggan menerangkan frasa itu, anda telah mencipta masalah lain.

Satu kemungkinan ialah bertanya, "Bahagian bil manakah yang akan berubah jika anda menyimpan basikal itu selama sejam tambahan? Bahagian manakah yang akan kekal sama?" Jika itu tidak membantu, bandingkan caj sewa untuk satu jam dan dua jam. Minta pelajar menggunakan apa sahaja yang telah mereka fahami untuk menyediakan persamaan asal.

Dalam pelajaran tentang pemodelan, contoh kerja yang diikuti latihan boleh menjadi idea yang amat baik. Dalam pentaksiran bebas, contoh yang sama itu mungkin membatalkan keputusan. Tetapkan bantuan yang tersedia untuk setiap aktiviti dengan sewajarnya. Jangan cuba menyelesaikan masalah ini dengan menyimpan rekod kekal tentang semua yang ditanya oleh pelajar.

## Apa yang perlu dibina ke dalam perisian

**Pastikan maklumat kursus terkini.** Beri tutor akses kepada tugasan, bahan kursus yang berkaitan, kaedah yang diluluskan, contoh, tatatanda, [[rubrics|rubrik]] dan dasar penggunaan AI pensyarah. Dengan [[rag|penjanaan diperkukuh capaian]], semak apa yang benar-benar dicapai oleh sistem. Lembaran latihan dari semester lepas mungkin mempunyai tajuk yang sama tetapi arahan yang berbeza.

**Asingkan kerja pelajar daripada kunci jawapan.** Simpan langkah asal pelajar, termasuk kesilapan. Gunakan kalkulator, perisian matematik simbolik atau satu set ujian program untuk menyemak apa yang boleh disemak. Pastikan jawapan betul daripada salah satu alat itu tidak disalah anggap sebagai jawapan pelajar. Apabila sistem tidak dapat membaca kerja itu, minta penjelasan.

**Jejaki siapa yang melakukan apa.** Untuk masalah basikal, anda mungkin hanya perlu tahu sama ada pelajar mengenal pasti pemboleh ubah, membezakan caj tetap dan caj setiap jam serta menyediakan persamaan. Untuk setiap langkah, bezakan apa yang pelajar lakukan secara sendiri, lakukan dengan bantuan atau lihat didemonstrasikan. Gunakan maklumat itu untuk memilih aktiviti seterusnya. Lihat [[ai-tutor-memory|apa yang perlu diingati dan bila hendak melupakannya]].

**Asingkan penyemakan kerja daripada memutuskan cara membantu.** Tanda ralat boleh mencetuskan semakan kaedah pelajar. Ia tidak perlu mencetuskan penerangan penuh. Keputusan berasingan tentang langkah mana yang hendak diserahkan kepada pelajar memudahkan untuk mengetahui mengapa tutor membantu terlalu banyak atau terlalu sedikit. Lihat [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|penyelidikan tentang melatih tutor untuk bertindak balas terhadap kesilapan matematik]] dan [[training-ai-tutors-to-guide-rather-than-answer|melatih tutor AI untuk membimbing pelajar]].

**Jadikan perselisihan mungkin.** Beri pelajar cara untuk berkata "Itu bukan apa yang saya tulis," "Kami belum lagi mempelajari itu," "Saya mencuba kaedah lain" dan "Saya mahu pensyarah saya melihat ini." Biarkan mereka memilih apa yang hendak dihantar. Semak akses papan kekunci, output pembaca skrin, susun atur mudah alih dan bagaimana pelajar boleh meneruskan jika perkhidmatan terhenti.

## Dua contoh

### Tutor kalkulus

Seorang pelajar membezakan (x² + 1) sin x dan memasukkan 2x cos x. Kelihatan seolah-olah mereka membezakan setiap faktor dan mendarabkan terbitannya. Tanya bagaimana mereka mendapat jawapan itu sebelum membuat kesimpulan bahawa itulah yang berlaku.

Pelajar itu mungkin mampu menyatakan peraturan hasil darab dengan baik. Minta mereka mengenal pasti dua fungsi itu dan menunjukkan sebutan dalam kerja mereka yang sepadan dengan setiap bahagian peraturan. Jika mereka masih tidak pasti, biarkan mereka mencuba kaedah mereka pada x darab x dan bandingkan dengan apa yang sudah mereka ketahui tentang terbitan x².

Bagi seseorang yang mendapat jawapan betul, cuba tanya apa yang diberitahu oleh terbitan itu tentang graf pada x = 0. Anda juga boleh meminta mereka menerangkan mengapa terbitan hasil darab dua kuantiti yang berubah melibatkan dua sebutan. Gambar rajah yang menunjukkan luas sebuah segi empat tepat dengan kedua-dua sisi berubah boleh membantu.

Penyemak simbolik boleh mengesahkan jawapan setara. Anda masih memerlukan bukti bahawa pelajar tahu *bila* hendak menggunakan peraturan hasil darab dan cara mentafsir hasilnya.

### Jurulatih penulisan

Seorang pelajar berhujah bahawa semua pelajar kolej patut diwajibkan mengambil satu kursus dalam talian. Perenggan sokongan pertama menerangkan betapa mudahnya kursus dalam talian bagi pelajar yang bekerja.

Jurulatih penulisan mungkin bertanya, "Anda telah memberikan sebab yang baik untuk menawarkan seksyen dalam talian. Hujah tambahan apakah yang perlu anda kemukakan untuk *mewajibkannya*?"

Biarkan pelajar memutuskan sama ada hendak mengecilkan dakwaan atau mengemukakan bukti tambahan. Minta mereka menerangkan keputusan itu. Semak tulisan kemudian untuk isu yang sama. Anda juga boleh meminta pelajar mencari jurang dalam hujah orang lain.

Pada peringkat perancangan, jurulatih boleh bertanya tentang khalayak dan kemungkinan bantahan. Semasa menyemak draf, ia boleh menunjukkan di mana draf itu kehilangan hujahnya. Pada peringkat penyuntingan, pelajar mungkin mengalu-alukan bantuan dengan tanda baca. Jangan biarkan ia menyeragamkan suara setiap penulis.

Dalam [[ai-writing-support-stage-ownership-2026|satu kajian esei]], pemilikan yang dirasakan menurun paling banyak apabila AI membantu mendraf teks. Namun, terdapat satu kelayakan yang menarik. Dalam [[coach-not-crutch-ai-writing|eksperimen dengan surat iringan]], melihat contoh yang diperbaiki AI membantu orang menulis surat seterusnya tanpa AI. Menunjukkan contoh yang baik kepada pelajar dan meminta mereka mengetahui cara ia berfungsi ialah strategi pengajaran yang cukup wajar. Putuskan bila contoh itu paling berguna. Lihat [[ai-feedback-at-scale|bagaimana mengetahui apa yang pelajar lakukan dengan maklum balas]].

## Apakah yang pensyarah perlu lihat?

Andaikan separuh kelas menghadapi kesukaran untuk memulakan masalah basikal. Tunjukkan kepada saya langkah manakah yang menyusahkan mereka dan beberapa jawapan ilustratif yang dibenarkan untuk saya lihat. Biarkan saya mengubah petunjuk atau soalan. Saya mungkin mahu mengajar semula bahagian pelajaran itu. Saya mungkin tidak mahu 75 makluman berasingan.

[[teacher-intervention-k12-ai-based-instruction-2026|Semakan Lee terhadap 29 kajian K-12]] menerangkan kerja yang dilakukan guru antara menerima maklumat dan bertindak atasnya. Anda mungkin juga memutuskan bahawa tempat paling berguna untuk meletakkan AI ialah di sebelah meja tutor. Dalam [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|percubaan rawak Tutor CoPilot]], tutor manusia menerima cadangan semasa tutoran. Pelajar yang tutornya mempunyai akses lebih cenderung lulus semakan akhir topik, terutamanya pelajar yang bekerja dengan tutor berpenilaian lebih rendah.

Bagi mana-mana [[learning-analytics|analitik pembelajaran]] yang anda kumpulkan, putuskan apa yang anda perlukan, siapa yang melihatnya dan bila hendak membuangnya. Berikan pelajar tempat untuk berlatih tanpa setiap idea tentatif disampaikan kepada penggred. Lihat [[ai-monitoring-student-data|pemantauan pelajar dan pengumpulan data]].

## Bagaimana anda tahu sama ada ia berkesan?

**Baca keseluruhan perbualan.** Selain kebocoran jawapan, cari persetujuan dengan penerangan yang salah, petunjuk berulang yang tidak membantu, jangkaan yang diturunkan dan titik di mana tutor mula melakukan semua kerja. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] dan [[pedagogical-safety|keselamatan pedagogi]] menawarkan contoh. Cuba aktiviti yang sama dengan latar belakang bahasa yang berbeza, cara memasukkan jawapan dan permintaan format yang boleh diakses.

**Lihat apa yang pelajar lakukan seterusnya.** Dalam [[ai-tutor-behavioral-evaluation|analisis lebih 10,000 penyerahan pengaturcaraan]], penyelidik meneliti sama ada pelajar bertindak atas cadangan dan sama ada mereka melakukannya dengan betul. Dua tutor boleh kelihatan serupa apabila dinilai berdasarkan komen mereka sahaja dan agak berbeza apabila anda melihat kod yang diserahkan pelajar selepas itu.

**Jauhkan tutor.** Minta pelajar menyelesaikan masalah berkaitan secara sendiri. Tanya lagi kemudian, sebaiknya dalam konteks yang berbeza. Bandingkan dengan latihan dan pengajaran yang biasanya mereka terima. [[genai-cognitive-tutor-programming-2026|Tinjauan pelajar pengaturcaraan peringkat awal]] boleh memberitahu anda tentang pembelajaran yang dirasakan. [[cognitive-washout-ai-skill-decay-2026|cadangan untuk mengkaji apa yang berlaku selepas sokongan AI ditarik balik]] mencadangkan cara menyiasat sama ada perubahan itu kekal. Kedua-dua soalan memerlukan bukti yang berbeza.

Untuk masalah basikal, cuba minta pelajar membandingkan dua pelan sewa. Satu mempunyai yuran awal yang lebih rendah dan kadar sejam yang lebih tinggi. Pada titik manakah mereka akan menukar pelan? Biarkan mereka memilih cara untuk mengetahui perkara itu dan menerangkannya kepada rakan sekelas.

Jika pelajar anda boleh melakukan itu, anda mempunyai demonstrasi tutor yang jauh lebih menarik daripada membiarkannya menyelesaikan masalah asal.

Lihat [[designing-educational-ai-software|mereka bentuk perisian AI pendidikan]], [[designing-ai-into-learning|mereka bentuk AI ke dalam kursus]], [[choosing-and-testing-educational-ai-models|menguji versi baharu]], [[checking-whether-educational-ai-works|menyemak sama ada ia berfungsi]] dan [[evaluating-ai-interventions-methods|menilai kesannya terhadap pembelajaran]].
