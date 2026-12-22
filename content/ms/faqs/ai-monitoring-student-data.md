---
title: "Apakah yang Perlu Diketahui Pendidik tentang Pemantauan AI dan Pengumpulan Data Pelajar?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/ai-monitoring-student-data"
source_updated: "2026-12-17T09:45:30-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Katakan ketua jabatan anda bertanya berapa orang pelajar yang datang berjumpa anda semasa waktu pejabat anda pada semester ini.

Anda mungkin terpaksa menganggarkannya.

Bagaimana pula jika anda diminta menyediakan senarai pelajar, berserta soalan yang diajukan oleh setiap seorang?

Bagaimana dengan rakaman setiap perbualan? Anggaran tentang betapa cemas atau keliru setiap pelajar kelihatan? Ramalan tentang betapa mungkin setiap seorang akan gagal dalam kursus anda?

Secara kebetulan, jika anda telah memberitahu pelajar anda lebih awal bahawa anda akan memberikan semua maklumat ini, berapa ramai antara mereka yang akan datang berjumpa anda?

Sekarang andaikan anda menambahkan [[intelligent-tutoring|tutor AI]] pada kursus dalam talian anda. Antara perkara di atas, yang manakah anda mahu lihat pada papan pemuka pengajar anda?

**Antara perkara itu, yang manakah akan direkodkan walaupun anda tidak pernah melihat papan pemuka itu?**

## Jika anda hanya mempunyai seminit

**Putuskan apa yang akan anda lakukan secara berbeza untuk seorang pelajar jika anda mempunyai maklumat itu. Kemudian lihat betapa sedikitnya maklumat yang anda perlukan untuk melakukannya.**

Jika 20 pelajar bertanya kepada tutor AI anda apa yang anda maksudkan dengan "menilai secara kritis", anda mungkin mahu memberikan satu contoh. Perlukah anda nama mereka? Keseluruhan perbualan mereka? Ukuran kekecewaan setiap pelajar?

Jika seorang pelajar mahu anda melihat pertukaran tertentu, beri mereka cara untuk menghantarnya kepada anda.

Saya akan membiarkan pemarkahan perhatian dan emosi automatik dimatikan. Jangan gunakan permintaan bantuan pelajar sebagai bukti terhadap mereka semasa menilai, memberi nasihat, atau membuat keputusan kemasukan.

**Adakah pelajar masih berasa selesa untuk meminta bantuan, melakukan kesilapan dan mencuba idea setelah mereka tahu siapa yang sedang memerhati?** Itu adalah persoalan pendidikan serta persoalan [[privacy|privasi data]].

## Apakah sebenarnya yang kita pantau?

Kita telah menjalankan [[learning-analytics|analitik pembelajaran]] sejak jauh sebelum ChatGPT. Anda boleh menggunakan maklumat tentang pelajar untuk menambah baik kursus tanpa AI. Dan anda boleh menggunakan [[ai-education|AI dalam pengajaran anda]] tanpa memberikannya sebarang maklumat tentang pelajar individu.

Sebagai contoh, andaikan [[edtech-platform|sistem pengurusan pembelajaran]] anda melaporkan bahawa seorang pelajar tidak membuka Bab 4.

- **Apa yang direkodkan?** Tiada rekod pelajar membuka pautan ke Bab 4 dalam kursus anda.
- **Apa yang kita simpulkan?** Pelajar itu tidak membaca bahan bacaan.
- **Apa yang kita lakukan mengenainya?** Kita menolak mata penyertaan.

Bagaimana jika pelajar itu telah memuat turun keseluruhan buku teks pada minggu pertama kelas?

Perisian itu mungkin menyimpan rekod yang tepat sepenuhnya. Kita yang memberikan kesilapannya. AI boleh mengautomasikan dua langkah terakhir juga.

Dan andaikan pelajar itu *tidak* membaca bahan bacaan. Adakah anda akan bertindak balas secara berbeza jika anda mendapati pautan ke Bab 4 rosak bagi semua orang yang menggunakan telefon?

## Apakah jenis data pelajar yang kadang-kadang dikumpulkan?

Apa yang **diperhati, disimpulkan, disimpan dan dikongsi** oleh sesuatu alat boleh menjadi empat perkara yang berbeza. Contoh-contoh ini datang daripada produk dan projek penyelidikan yang berbeza. Semak ciri mana yang benar-benar digunakan oleh institusi anda.

| Data | Apa yang mungkin dikumpulkan atau disimpulkan? | Apa yang boleh berlaku salah, dan apa yang mungkin anda lakukan secara berbeza? |
| --- | --- | --- |
| Aktiviti kursus | Log masuk, klik, masa pada halaman, jeda video, kehadiran dan hantaran perbincangan. | Membiarkan halaman terbuka boleh kelihatan seperti berjam-jam belajar. Minta pelajar mengaplikasikan satu idea daripada bahan bacaan. |
| Kerja dan latihan pelajar | Jawapan, cubaan yang salah, permintaan petunjuk, draf, semakan, kod dan maklum balas. | Mengira setiap kesilapan sebagai kesalahan pelajar memberi mereka insentif yang cukup kuat untuk berlatih di tempat lain. Beritahu mereka cubaan mana yang dikira dan asingkan latihan daripada pemarkahan. |
| Perbualan dan fail | Prompt, respons, tajuk perbualan, audio, transkrip, kertas yang dimuat naik, foto dan dokumen. | Pelajar mungkin menyebut tentang ketidakupayaan, masalah keluarga, atau maklumat peribadi orang lain. Benarkan pelajar berkongsi pertukaran terpilih. Semak siapa yang boleh mendapatkan semula selebihnya. |
| Aktiviti menulis dan komputer | Irama menaip, jeda, teks yang ditampal, suntingan, pertukaran tetingkap dan tangkapan skrin. | Pelajar mungkin mengarang secara luar talian, menggunakan imlak, atau beralih kepada rujukan yang diluluskan. Tanyakan tentang kerja itu sebelum membuat kesimpulan tentang penulisannya. |
| Maklumat akaun, peranti dan lokasi | Alamat e-mel, alamat IP, pengecam peranti, kuki, masa log masuk, dan kadang-kadang rekod lokasi atau Wi-Fi kampus. | Rekod yang dikumpul untuk menyelesaikan masalah sambungan boleh digabungkan untuk menjejak pergerakan seseorang. Hadkan akses dan hapuskan penggunaan yang tidak berkaitan. |
| Persekitaran peperiksaan | Rakaman kamera web dan mikrofon, imbasan bilik, suara latar dan orang lain yang kebetulan berada di rumah. | Rakan sebilik tidak pernah mendaftar dalam kursus anda. Pertimbangkan pilihan di kampus yang diawasi atau cara lain untuk menunjukkan kemahiran itu. |
| Data identiti dan biometrik | Foto ID, padanan wajah, atau perwakilan berangka bagi wajah atau suara yang digunakan untuk mengenali seseorang. | Padanan yang gagal boleh mengunci pelajar daripada peperiksaan. Sediakan cara lain untuk mengesahkan identiti dengan segera. Tanyakan sama ada sistem itu menyimpan rekod biometrik yang boleh diguna semula. |
| Perhatian dan emosi | Pandangan, pergerakan kepala, ekspresi wajah, suara atau pilihan perkataan yang digunakan untuk menganggar kebosanan, kebimbangan, perhatian atau kekeliruan. | Menunduk untuk mengerjakan masalah di atas kertas boleh kelihatan seperti kurang perhatian. Minta pelajar menunjukkan kepada anda bagaimana mereka mendekati masalah itu. |
| Isyarat fisiologi | Kadar jantung, konduktans kulit, atau, dalam sesetengah tetapan penyelidikan, aktiviti elektrik dalam otak yang direkodkan menggunakan [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Perubahan dalam kejagaan mempunyai banyak penjelasan yang mungkin. Tanyakan keputusan pendidikan apa yang membenarkan pengumpulan isyarat badan pada mulanya. |
| Rekod dan ramalan gabungan | Gred, sejarah pendaftaran, nota nasihat dan rekod bantuan kewangan yang digabungkan dengan data aktiviti untuk meramal penarikan diri atau mengesyorkan kursus. | Anggaran boleh mengikuti pelajar ke kursus lain atau mempengaruhi syor penasihat. Tunjukkan buktinya, benarkan pelajar membetulkannya, dan nyatakan bila ramalan itu tamat tempoh. |

Bagaimana dengan kaum, umur, ketidakupayaan atau bahasa pertama? Anda mungkin mempunyai sebab yang kukuh untuk menyemak sama ada sesuatu sistem menandakan satu kumpulan pelajar lebih kerap daripada yang lain. Berikan kepada orang yang diberi kuasa untuk melakukan analisis itu hanya maklumat yang mereka perlukan. Itu tidak bermakna perisian tutor perlu mengetahui status ketidakupayaan pelajar untuk menawarkan petunjuk.

Satu sumber data pelajar yang mudah terlepas pandang ialah **anda**. Pernahkah anda menampal e-mel pelajar, hantaran perbincangan atau tugasan ke dalam alat AI untuk membantu anda membalas?

Walaupun selepas anda membuang nama, betapa anonimnya e-mel daripada satu-satunya pelajar dalam kumpulan klinikal malam Selasa anda yang terlepas giliran minggu lepas? Anda boleh meminta bantuan menjelaskan dasar ganti menggunakan contoh rekaan.

## Bagaimana saya boleh menggunakan analitik pembelajaran untuk menambah baik pengajaran saya?

Andaikan anda bertanya kepada kelas anda berapa harga sebuah buku teks \$100 jika harganya naik 20% dan kemudian turun 20%.

Beberapa orang menjawab \$100.

Saya berminat untuk mengetahui sebabnya. Ini prompt yang boleh anda berikan kepada pembantu AI tanpa memberikan buku gred.

> Pelajar saya berpendapat bahawa kenaikan 20% diikuti penurunan 20% membiarkan harga tidak berubah. Cadangkan dua penjelasan yang mungkin untuk jawapan mereka dan satu soalan yang akan membantu saya membezakan kedua-duanya.

Sebagai contoh, adakah pelajar berpendapat kedua-dua peratusan itu membatalkan secara automatik, atau adakah mereka menghadapi kesukaran mengira peratusan kedua?

Cuba tanya, "Apakah 20% daripada \$120?"

Sekarang minta pelajar menjelaskan mengapa harga naik \$20 dan turun \$24, meninggalkan anda dengan buku teks \$96. Seminggu kemudian, cuba soalan serupa yang melibatkan kenaikan gaji dan pemotongan gaji.

Anda baru sahaja menggunakan maklumat tentang pelajar anda untuk menilai keberkesanan *pengajaran anda*.

Dalam [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|kajian tentang sistem tutor matematik ASSISTments]], penyelidik secara rawak menggalakkan sesetengah guru melihat laporan tugasan. Mereka mendapati bukti bahawa melihat laporan itu membantu lebih ramai pelajar menyiapkan tugasan seterusnya. Mereka tidak mendapati penambahbaikan yang boleh dipercayai pada ukuran pembelajaran kajian itu.

Jika anda benar-benar perlu menghubungi seorang pelajar secara individu, mesej yang manakah anda lebih suka terima?

> Sistem amaran awal kami telah mengenal pasti anda sebagai pelajar yang tidak aktif dan berisiko tinggi untuk gagal.

> Saya tidak nampak tugasan pertama anda dalam buku gred. Jika anda telah menghantarnya, sila maklumkan kepada saya supaya saya boleh menyemak apa yang berlaku. Jika anda menghadapi masalah untuk bermula, adakah ia membantu jika kita membincangkan soalan pertama bersama-sama?

Secara kebetulan, perlukah anda AI untuk menghantar mesej kedua?

## Bagaimana jika sistem amaran awal itu 90% tepat?

Andaikan kita menilai sesuatu sistem menggunakan rekod semester lepas. Kita hanya memberikannya maklumat yang tersedia seminggu sebelum tugasan perlu dihantar. Daripada 100 pelajar, 10 terlepas tugasan.

Sistem itu dengan tepat mengenal pasti 90% pelajar yang terlepas tugasan dan 90% pelajar yang menyerahkannya.

**Daripada pelajar yang ditandakan, berapa ramai yang sebenarnya terlepas tugasan?**

| Apa yang berlaku | Ditandakan | Tidak ditandakan |
| --- | ---: | ---: |
| Terlepas tugasan | 9 | 1 |
| Menyerahkannya | 9 | 81 |

**Separuh.** Sembilan daripada 18 amaran adalah amaran palsu. Sistem itu juga terlepas seorang pelajar yang mungkin telah mendapat manfaat daripada sedikit bantuan.

Ini cara lain untuk 90% tepat. Ramalkan bahawa *semua orang* akan menyerahkan tugasan.

Ini nombor rekaan. Minta vendor anda mengisi jadual yang sama menggunakan data daripada kursus seperti anda. Tanyakan siapa yang ditandakan tanpa perlu dan siapa yang terlepas pandang. Dalam [[fairness-theatre-early-warning-systems-2026|sebuah pracetak yang menggunakan 168,550 rekod daripada sebuah kolej di Ontario]], penyelidik mencuba enam cara untuk menjadikan sistem amaran awal yang dibina semula lebih adil. Sesetengah perubahan mengalihkan ralat daripada satu kumpulan kepada kumpulan lain. Tiada satu pun menyelesaikan masalah itu secara konsisten.

Adakah anda akan menggunakan 18 amaran itu untuk menghantar peringatan? Untuk meletakkan amaran dalam rekod nasihat setiap pelajar? Untuk mengesyorkan pertukaran jurusan?

Secara kebetulan, berapakah kosnya untuk mengingatkan kesemua 100 pelajar bahawa tugasan itu perlu diserahkan?

Sebaik sahaja anda mula menghubungi pelajar, ada komplikasi lain. Jika seorang pelajar menyerahkan tugasan itu *kerana* anda menghubunginya, adakah itu amaran palsu? Bandingkan pendekatan baharu dengan jangkauan biasa anda. Ketahui siapa yang menerima bantuan berguna tepat pada masanya, siapa yang menyiapkan kerja itu, dan apa yang mereka pelajari. Kekalkan cara untuk pelajar meminta bantuan sama ada mereka ditandakan atau tidak.

## Bukankah ia membantu untuk mengetahui bila pelajar keliru?

Tentu. Saya juga ingin tahu *tentang apa* mereka keliru.

Andaikan anda memerhatikan seorang pelajar mengerjakan masalah matematik. Pelajar itu mengerutkan dahi, memandang ke tempat lain, dan berhenti menaip. Perlukah tutor AI menyampuk? Memberi petunjuk? Menjadikan masalah itu lebih mudah?

Bagaimana jika pelajar itu hampir-hampir dapat mengetahuinya?

Salah satu cara untuk mengetahuinya ialah memberikan pelajar pilihan.

> Adakah anda mahukan petunjuk, contoh serupa, atau sedikit masa lagi?

Anda boleh melakukan itu tanpa menghidupkan kamera web.

[[affective-computing|Pengkomputeran afektif]] merangkumi usaha untuk menyimpulkan perasaan daripada ekspresi wajah, suara dan tingkah laku. [[sensor-and-gaze-analytics|Penjejakan mata]] boleh menganggarkan ke mana anda memandang. Apakah yang diperlukan untuk membuktikan [[student-engagement|sama ada anda terlibat]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] membangkitkan soalan yang patut dipertimbangkan. Cara siapa untuk menyatakan minat, ketidakselesaan atau rasa hormat yang kita ajar kepada sistem itu untuk dikenali? Sejauh mana anda berasa selesa jika gred penyertaan anda bergantung kepada membuat jumlah hubungan mata yang dijangka?

Dan kamera itu sendiri boleh mengubah apa yang anda cuba perhatikan. Dalam [[fernando-multi-agent-scaffolding-articulation-gap-2026|kajian terhadap 31 pelajar yang berlatih temu duga teknikal]], kira-kira satu pertiga melaporkan berasa malu dengan kamera web yang memantau reaksi mereka.

Ada dua soalan lain yang saya fikir sering kita kelirukan.

- Adakah anda mempercayai tutor AI untuk membantu anda dengan bahasa Inggeris?
- Adakah anda mempercayainya untuk mengetahui bagaimana perasaan anda dan melaporkan maklumat itu kepada pengajar anda?

Dalam [[ironsi-emotional-data-privacy-ai-elt-2026|tinjauan Ironsi terhadap 112 pelajar tahun pertama]] selepas demonstrasi 15 minit, pelajar melihat potensi manfaat dan menyatakan kebimbangan tentang privasi emosi. Kebimbangan privasi yang lebih tinggi berkait dengan kurang kepercayaan terhadap tafsiran perisian itu. Ini adalah kajian tentang persepsi pelajar. Ia tidak menguji sama ada perisian itu boleh mengetahui bagaimana perasaan sesiapa.

Dalam [[huang-trust-emotions-agency-ai-language-2026|satu lagi tinjauan terhadap 732 pelajar bahasa]], kepercayaan yang lebih tinggi terhadap maklum balas AI berkait dengan rasa lebih terkawal terhadap pembelajaran sendiri. Apa yang akan berlaku kepada kepercayaan itu jika anda menambahkan pemantauan emosi pada alat yang pelajar sudah anggap membantu?

## Bagaimana jika saya khuatir tentang penipuan?

Andaikan perkhidmatan [[remote-proctoring|pengawasan dalam talian]] anda melaporkan bahawa seorang pelajar memandang ke luar skrin 14 kali semasa peperiksaan.

**Berapa kali pelajar yang jujur akan memandang ke luar skrin?**

Adakah anda membenarkan kertas coretan? Di manakah kalkulator pelajar itu? Bolehkah mereka membaca keseluruhan soalan tanpa menatal? Adakah anda cuba mengambil peperiksaan itu sendiri dalam keadaan yang sama?

Satu [[harerimana-remote-proctoring-nursing-scoping-2026|tinjauan tentang pengawasan jarak jauh dalam pendidikan kejururawatan]] menerangkan julat data yang dikumpulkan oleh sistem ini. Mengesahkan siapa yang mengambil peperiksaan dan merekodkan segala yang berlaku di bilik tidur mereka selama dua jam adalah dua keputusan yang berasingan.

Saya akan mengendalikan tanda pengawasan hampir sama seperti saya mengendalikan skor [[ai-detection|pengesan penulisan AI]]. Saya tidak akan menggunakan mana-mana satu sebagai bukti salah laku. Semak bukti yang berkaitan, jelaskan kebimbangan itu secara peribadi, dan berikan pelajar peluang untuk membalas sebelum membuat keputusan. Sediakan rayuan yang tepat pada masanya kepada seseorang yang boleh mengubah keputusan dan membetulkan rekod.

Jika anda perlu mengetahui sama ada pelajar boleh mentafsir keputusan makmal, cuba berikan mereka keputusan yang sedikit berbeza dan tanyakan apa, jika ada, yang akan mereka ubah dalam tafsiran mereka. Itu adalah soalan tentang [[assessment-validity|apa yang sebenarnya diukur oleh pentaksiran]].

## Kita tidak menyimpan perbualan itu. Apa lagi yang boleh diketahui oleh sesiapa?

Andaikan tajuk perbualan seorang pelajar ialah "Bagaimana saya memberitahu pengajar saya bahawa saya tinggal di dalam kereta?"

Berapa banyak daripada perbualan itu yang anda perlu baca?

Dalam [[bekos-contextual-leakage-ai-chat-platforms-2026|sebuah pracetak 2026 yang melaporkan audit terhadap 42 laman web perbualan AI]], penyelidik mendapati 21 menghantar tajuk perbualan kepada penjejak pihak ketiga. Sembilan menghantar teks sebenar prompt. Mereka menguji campuran laman serba guna dan khusus, termasuk alat pendidikan, dengan persetujuan penjejakan diterima. Versi institusi anda mungkin dikonfigurasikan secara berbeza. Minta kakitangan IT anda menyemaknya dengan akaun ujian.

Dan bagaimana jika syarikat itu memadam perbualan tetapi menyimpan ringkasan, anggaran keadaan kewangan pelajar, atau skor risiko yang sebahagiannya berdasarkan perbualan itu?

**Sesuatu inferens tentang pelajar juga adalah maklumat tentang pelajar.** Sertakannya apabila anda bertanya siapa yang mempunyai akses, apa yang dibetulkan, dan apa yang dipadam.

Ada isu etika di sini walaupun setiap perkataan tepat dan maklumat itu disimpan dengan selamat. Pelajar mungkin cukup bersedia berkongsi perbualan itu dengan seseorang yang boleh membantunya mencari rumah. Adakah mereka mahu ia dikongsi dengan ahli fakulti yang memutuskan siapa mendapat latihan praktikal yang kompetitif?

## Bukankah pelajar sudah bersetuju dengan ini?

Apa yang berlaku jika mereka mengklik "Saya tidak bersetuju"?

Jika jawapannya ialah mereka tidak boleh menyiapkan tugasan, apa yang telah anda ketahui tentang kesediaan mereka untuk dipantau?

Dalam [[karran-multi-stakeholder-responsible-ai-2025|kajian yang melibatkan 1,198 pelajar, guru dan ibu bapa]], peserta mempertimbangkan empat kegunaan AI, termasuk menjawab soalan, tuisyen, pemarkahan dan memberikan sokongan emosi. Apa yang diterima oleh orang ramai berbeza mengikut aplikasi dan siapa yang ditanya. Saya akan berhati-hati dengan tinjauan kampus yang hanya bertanya sama ada orang menyokong "menggunakan AI dalam pendidikan".

Berikan pelajar hak bersuara tentang apa yang dikongsi. Dalam [[ko-hughes-vsd-student-centered-its-2026|projek tuisyen di sebuah kolej komuniti]], pelajar mahukan kawalan atas apa yang boleh dilihat oleh pengajar mereka. Pengajar mahukan maklumat yang cukup untuk membantu. Satu reka bentuk yang saya akan cuba ialah butang **"Kongsi soalan ini dengan pengajar saya"**. Tunjukkan kepada pelajar dengan tepat apa yang akan dihantar, benarkan mereka menyuntingnya, dan beritahu mereka bila untuk menjangka balasan.

Itu juga satu cara untuk menggalakkan [[help-seeking|tingkah laku mencari bantuan]] dan memberikan pelajar sedikit [[agency|kawalan atas pembelajaran mereka]]. Jika saya terpaksa tertanya-tanya sama ada bertanya soalan akan menurunkan gred saya, saya mungkin memutuskan untuk menyimpannya sendiri.

### Apakah yang boleh saya beritahu pelajar saya?

Ini contoh hipotetikal untuk alat latihan pilihan. Semak setiap janji, termasuk 30 hari itu, sebelum menyesuaikannya untuk kelas anda.

> Anda boleh berlatih sekerap yang anda suka. Saya boleh melihat soalan yang manakah paling menyukarkan kelas. Saya tidak boleh melihat perbualan individu anda melainkan anda memilih untuk menghantar sebahagian daripadanya kepada saya. Cubaan latihan dan permintaan petunjuk anda tidak dikira dalam gred anda.
>
> Syarikat yang mengendalikan tutor itu menyimpan perbualan selama 30 hari untuk menyelesaikan masalah. Kakitangan sokongannya boleh melihatnya. Sila tinggalkan nama dan butiran peribadi. Anda boleh menggunakan masalah latihan dan penerangan jawapan dalam kursus itu sebagai gantinya, tanpa kesan pada gred anda.
>
> Jika anda mahukan bantuan, rasa sesuatu rekod itu salah, atau ingin mengetahui lebih lanjut tentang apa yang disimpan, hantar mesej kursus secara peribadi kepada saya.

Jika anda tidak boleh mengisi sebahagian daripada penjelasan itu, anda baru sahaja mengenal pasti satu soalan untuk ditanya sebelum menetapkan alat itu.

## Apakah yang akan saya tanyakan kepada orang yang membangunkan atau membeli perisian itu?

Saya akan meminta mereka **mengikuti satu soalan pelajar rekaan dari saat ia ditaip sehingga ia dipadam**. Gunakan akaun ujian. Buka paparan pelajar, paparan pengajar dan paparan pentadbir. Kemudian ketahui apa yang boleh dilihat oleh syarikat itu dan mana-mana syarikat lain yang digunakannya.

[[tettegah-beets-responsible-ai-2026|Kerangka BEETS yang dicadangkan oleh Tettegah]] menghubungkan [[bias-mitigation|bias]], [[equity-in-ai-education|ekuiti]], [[ethics|akauntabiliti etika]], [[trust|kepercayaan pelajar]] dan keselamatan. Begini cara saya akan mengaplikasikannya kepada tutor AI yang menandakan pelajar yang berulang kali meminta bantuan.

| Isu | Apa yang saya akan tanya |
| --- | --- |
| Bias | Adakah bertanya soalan yang sama dalam bahasa kedua, menggunakan imlak, atau mengambil masa lebih lama untuk menaip mengubah tanda itu? Ujilah. |
| Ekuiti | Siapa yang mendapat tutor akibatnya? Siapa yang dialihkan ke kerja yang lebih mudah? Apa yang berlaku kepada pelajar yang bergelut tetapi tidak pernah log masuk? |
| Etika | Kita menggalakkan pelajar meminta bantuan. Adakah kita juga memutuskan untuk membenarkan jawatankuasa kemasukan melihat berapa kerap mereka bertanya? Siapa yang boleh membenarkan perubahan itu? |
| Kepercayaan | Bolehkah pelajar mengetahui mengapa mereka ditandakan, menyatakan tidak bersetuju, dan melihat apa yang telah dilakukan mengenainya? Adakah mereka akan bertanya soalan seterusnya? |
| Keselamatan | Bolehkah seorang pengajar dalam bahagian lain, bekas pekerja, atau seseorang yang mempunyai pautan yang dimajukan melihat rekod itu? Apa yang berlaku kepada salinan yang dimuat turun? |

**Jika anda mengajar atau mereka bentuk kursus**, cuba aktiviti itu sebagai pelajar. Matikan pemantauan yang tidak perlu. Pastikan bahawa menolak ciri pilihan masih meninggalkan pelajar cara yang setara untuk menyertai, dengan kredit, tarikh akhir dan akses kepada bantuan yang sama. Kekalkan akomodasi individu.

**Jika anda membangunkan perisian pendidikan**, asingkan maklumat yang diperlukan untuk memberikan petunjuk sekarang daripada apa yang disimpan tentang seseorang. Apabila mungkin, proses maklumat itu pada peranti pelajar dan buangkannya selepas digunakan. Semak log, penjejak pihak ketiga dan eksport untuk salinan. Biarkan pemantauan pilihan dimatikan secara lalai. Benarkan pengguna menyemak apa yang disimpulkan oleh sistem dan meminta pembetulan. Uji apa yang berlaku selepas pembetulan. Adakah kemas kini automatik esok meletakkan semula label yang salah itu?

**Jika anda mentadbir sesuatu program atau membeli perisian**, nyatakan dalam kontrak siapa yang boleh menggunakan setiap jenis data, untuk tujuan apa, dan untuk berapa lama. Hapuskan pengiklanan dan penggunaan semula tanpa kebenaran untuk latihan model atau penyelidikan. Sertakan subkontraktor, pemberitahuan insiden, sandaran, eksport dan pemadaman apabila kontrak tamat. Minta seseorang menunjukkan pemadaman. Peruntukkan masa untuk kakitangan menyemak amaran dan membalas pelajar.

**Jika anda menyemak sesuatu amaran**, lihat kerja yang mendasarinya sebelum anda membaca syor AI, apabila mungkin. [[human-in-the-loop-ai|Semakan manusia]] tidak mencapai banyak perkara jika penyemak mempunyai lima saat, satu ikon merah, dan tiada kuasa untuk tidak bersetuju.

### Bagaimana dengan undang-undang dan dasar institusi?

Semak [[regulation|peraturan yang terpakai di tempat anda mengajar]] dengan kakitangan privasi, [[accessibility|kebolehcapaian digital]] dan undang-undang institusi anda. Tanyakan rekod mana yang mesti disimpan, penggunaan mana yang dibenarkan, dan bila pelajar atau [[parents-and-families|keluarga]] mesti dimaklumkan atau diminta kebenaran. Asingkan rekod yang diwajibkan daripada pemantauan pilihan. Jika anda bekerja dengan kanak-kanak, jelaskan amalan itu kepada mereka dalam istilah yang mereka fahami walaupun seorang dewasa membuat keputusan.

Di AS, mulakan dengan sumber [privasi pelajar dan teknologi pendidikan](https://studentprivacy.ed.gov/privacy-and-education-technology) Jabatan Pendidikan tentang FERPA dan [panduan Suruhanjaya Perdagangan Persekutuan tentang privasi dalam talian kanak-kanak dan sekolah di bawah COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). Di Kesatuan Eropah, [Perkara 5(1)(f) Akta AI](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) melarang penggunaan AI untuk menyimpulkan emosi daripada data biometrik di institusi pendidikan, dengan pengecualian terhad atas sebab perubatan atau keselamatan.

Institusi anda juga boleh memutuskan untuk menghapuskan sesuatu amalan dalam [[educational-policy-ai|dasar AI]]nya walaupun ia dibenarkan dari segi undang-undang.

## Satu soalan terakhir

Andaikan bilangan pelajar yang meminta bantuan daripada tutor AI anda menurun separuh pada minggu selepas anda memberitahu mereka bahawa anda boleh membaca perbualan mereka.

Adakah pelajar anda tiba-tiba menjadi lebih baik dalam mata pelajaran itu?

Jika anda menilai sistem baharu, tanyakan secara peribadi kepada pelajar apa yang mereka *berhenti* lakukan juga. Sertakan pelajar yang berhenti menggunakannya. Bersetuju lebih awal tentang siapa yang boleh bertindak atas jawapan itu. Jika pemantauan menghalang pelajar daripada berlatih, bertanya soalan, atau mengakui mereka keliru, matikannya sementara anda menyiasat.

Sertakan pelajar dalam memutuskan [[governance|apa yang berlaku kepada data mereka]]. Seperti waktu pejabat anda, tempat yang baik untuk bermula ialah [[pedagogical-safety|menjadikan bertanya soalan itu selamat]].

## Ke mana seterusnya

- [[ai-bias-fairness-education|Bagaimana kita boleh mengenali dan menangani bias dalam AI pendidikan?]]
- [[ai-anxiety-wellbeing|Bagaimana AI mempengaruhi kebimbangan dan kesejahteraan pelajar?]]
- [[should-we-use-ai-detectors|Patutkah kita menggunakan pengesan AI?]]
- [[adopting-ai-options-and-issues|Apakah yang perlu kita pertimbangkan apabila menggunakan alat AI?]]
- [[institutional-ai-policy|Bagaimana kita menulis dan melaksanakan dasar AI institusi?]]
- [[checking-whether-educational-ai-works|Bagaimana kita tahu sama ada AI pendidikan berfungsi?]]
- [[equity-ethics-pedagogical-safety-research|Bagaimana penyelidik patut menangani ekuiti, kebolehcapaian, privasi, etika dan keselamatan pedagogi?]]
