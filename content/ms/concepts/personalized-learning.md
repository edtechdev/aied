---
title: Pembelajaran Diperibadikan
created: "2026-12-14T07:20:51-05:00"
updated: "2026-12-14T07:20:51-05:00"
translation_of: "concepts/personalized-learning"
source_updated: "2026-12-14T05:01:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [adaptive-learning, intelligent-tutoring, student-modeling, knowledge-tracing, cognitive-diagnosis, scaffolding, student-experience, learning-analytics, formative-assessment, summative-assessment, generative-ai, edtech-platform, higher-ed, online-teaching-and-learning, recommender-systems-and-learning-paths]
connected_faqs: [ai-tutor-memory]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_articles: [aybar-bellido-genai-individualization-sustainable-higher-ed-2026, bespoke-industry-personalized-lecture-videos-2026, prompt-engineering-personalization-ai-teaching-assistant-2026, turano-ai-tutoring-not-a-monolith-2026, mishra-control-vs-agency-history-2025, khalifeh-redefining-personalized-learning-ai-2026, zhao-deeptutor-agentic-personalized-tutoring-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, ai-powered-personalized-learning-elementary-fractions-2026, ai-coaching-rl-skill-development, personalized-ai-generated-videos-preference-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, graph-its-adaptive-algorithms-2026, instructor-ai-roles-chatgpt-formative-assessment-2026, marked-pedagogies-linguistic-bias-writing-feedback, alsheikh-mapping-ai-integration-higher-education-2026, riedmann-reinforcement-learning-education-review-2026, student-reception-genai-analogies-computing-2026, personalization-paradox-adaptive-learning-emotions-2026, personapath-personalized-learning-paths-2026, govea-sotomayor-personalized-learning-meta-analysis-2026, nawarathne-genai-learning-styles-2026, beauchamp-teacher-ai-interaction-word-problems-2026, niyazova-gamified-ai-personalized-learning-meta-analysis-2026, mccarthy-blending-role-student-characteristics-blended-2026, qian-empirical-validation-generative-personalized-education-2026, nunez-one-size-not-fit-all-2026]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pembelajaran diperibadikan** — menyesuaikan pengalaman pendidikan kepada [[student-modeling|profil pelajar]] individu, termasuk pengetahuan sedia ada, kadar pembelajaran, keutamaan, dan keadaan [[affective-computing|afektif]]. AI membolehkan pemperibadian pada skala besar, walaupun jurang antara *pemperibadian sistem* dan *pemperibadian yang ditanggapi pelajar* kekal sebagai cabaran pengukuran yang belum selesai. Bersama [[adaptive-learning|pembelajaran adaptif]] dan [[intelligent-tutoring|tutoran pintar]], ia merupakan salah satu anggota sisi aplikasi dalam keluarga [[student-modeling|pemodelan pelajar dan pengajaran adaptif]] — menggunakan model pelajar untuk menyesuaikan pengajaran.

## Soalan untuk difikirkan

- Apabila anda memikirkan 'pembelajaran diperibadikan', adakah anda membayangkan kandungan yang disesuaikan dengan kadar pelajar, atau dengan matlamat pilihan mereka? Kedua-duanya sangat berbeza (hasil seragam melalui laluan yang berbeza-beza vs. hasil yang pelbagai). Yang mana lebih anda hargai, dan mengapa?
- Pembelajaran diperibadikan (matlamat) berbeza daripada pembelajaran adaptif (satu mekanisme). Bolehkah anda memikirkan pemperibadian yang tidak melibatkan penyesuaian masa nyata—dan adakah ia masih dikira?
- Sesuatu sistem boleh menyesuaikan diri tanpa pelajar pernah berasa dikenali. Bilakah anda pernah mengalami 'diperibadikan kepada' tanpa berasa benar-benar difahami? Apakah bezanya?
- Penyesuaian yang keterlaluan boleh memerangkap pelajar dalam jangkaan yang rendah. Bagaimanakah penyesuaian AI yang berniat baik boleh secara tidak sengaja merendahkan siling bagi seseorang pelajar?
- Pemperibadian memerlukan data pelajar yang terperinci; privasi memerlukan pengurangan data. Di manakah anda meletakkan garis antara 'data yang cukup untuk menyesuaikan' dan 'terlalu banyak sehingga pelajar terdedah'?
- Apakah yang perlu diingati oleh AI tentang anda merentas sesi untuk benar-benar memperibadikan pembelajaran anda—dan apakah risiko ia mengingati perkara-perkara itu?

## Pengenalan

Menyesuaikan pengalaman pendidikan kepada profil pelajar individu, termasuk [[prior-knowledge|pengetahuan sedia ada]], kadar pembelajaran, keutamaan, dan keadaan afektif. AI membolehkan pemperibadian pada skala besar, walaupun jurang antara *pemperibadian sistem* dan *pemperibadian yang ditanggapi pelajar* kekal sebagai cabaran pengukuran yang belum selesai.

- **[[mishra-control-vs-agency-history-2025|Mishra et al.]]** membezakan dua bentuk pemperibadian yang berakar sejarah mendalam — hasil seragam yang dicapai melalui laluan yang berbeza-beza (mesin [[teacher-role|pengajaran]] Skinner hingga tutoran penguasaan gaya Khan Academy) vs. hasil yang pelbagai dan dipilih pelajar — memetakan kepada ketegangan kawalan-vs-agensi bidang ini.
- **Pemperibadian boleh dipenuhi dengan menjana bahan dan bukannya mencarinya.** DagFlow-AI menjana set data statistik sintetik yang dipadankan dengan minat yang dinyatakan pelajar, objektif pembelajaran kursus dan tahap kemahiran yang dimaksudkan, iaitu padanan tiga hala yang dihujahkan penulis bahawa set data sebenar jarang memenuhinya ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]). Hadnya terbina dalam: data sintetik tidak dapat mengajar pengumpulan data, pengukuran atau reka bentuk kajian, jadi alat itu melengkapi data sebenar dan bukannya menggantikannya.

## Seni bina untuk pemperibadian dipacu AI

### Memori longitudinal (PersonaVLM → Pendidikan)

Nie et al. (2026) membangunkan seni bina memori jangka panjang [[multimodal|multimodal]] (PersonaVLM) yang mengekalkan konsistensi persona merentas interaksi. Dipetakan kepada pendidikan, ini membolehkan sistem tutoran yang mengingati [[misconceptions|salah faham]] pelajar, penerangan pilihan mereka, dan sejarah kemajuan merentas sesi—menangani kekurangan kritikal dalam tutor [[conversational-ai|chatbot]] yang tidak menyimpan keadaan.

### Substrat pemperibadian asli ejen (DeepTutor)

Zhao et al. (2026) mereka bentuk setiap ciri [[zhao-deeptutor-agentic-personalized-tutoring-2026|DeepTutor]] supaya berkongsi satu substrat pemperibadian yang sama, bukannya menampal pemperibadian pada alat reaktif. Seni bina ini memastikan koheren merentas modaliti: profil pelajar yang sama memacu [[problem-solving|penyelesaian masalah]], [[automated-question-generation|penjanaan soalan]], dan penulisan kolaboratif.

### Pemperibadian sosial berbilang ejen (MAIC)

Yu et al. (2024) memperibadikan bukan sahaja kandungan tetapi *konteks sosial*. Arketaip rakan sekelas (Pelawak Kelas, Pemikir Mendalam, Pencatat Nota, Minda Ingin Tahu) mencipta dinamik pembelajaran rakan sebaya yang pelbagai dan dipadankan dengan keperluan pelajar individu.

### AutoML untuk potret pelajar

Pemperibadian ialah objektif utama untuk meningkatkan kualiti pendidikan, namun pemprosesan data tingkah laku pembelajaran heterogen berbilang sumber kekal sebagai cabaran. Satu rangka kerja carian seni bina kognitif neural yang diperibadikan, dipacu oleh [[machine-learning|pembelajaran mesin]] automatik, membina potret pelajar dan menjana model diagnostik untuk profil pelajar yang heterogen, menyepadukan data berbilang modal untuk melangkaui hasil peperiksaan yang statik.

Pangkalan pengetahuan statik tidak dapat memperibadikan: ontologi berkembang perlahan dan mengendalikan ketidakpastian dengan lemah, jadi seni bina itu memadankan perwakilan dengan jenis pengetahuan — deklaratif kepada ontologi, prosedur kepada peraturan, tidak pasti kepada ontologi kabur atau probabilistik, implisit kepada [[learning-analytics|analitik]] dan pembelajaran mesin — dan lebih suka sistem ontologi kecil yang dipetakan berbanding satu model monolitik ([[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova, 2026]]).

## Hubungan dengan pembelajaran adaptif dan tutoran pintar

Pembelajaran diperibadikan sering dikelirukan dengan [[adaptive-learning|pembelajaran adaptif]], tetapi kedua-duanya tidak sama. **Pembelajaran adaptif** merujuk kepada *mekanisme* — sistem yang menyesuaikan kandungan, kadar, dan kesukaran dalam masa nyata berdasarkan model pelajar. **Pembelajaran diperibadikan** ialah *matlamat yang lebih luas* — menyesuaikan keseluruhan pengalaman pembelajaran (kandungan, laluan, kadar, keutamaan, matlamat) kepada individu, yang penyesuaian masa nyata hanyalah salah satu pelaksanaannya. Sistem adaptif ialah *cara* menuju pemperibadian, tetapi pemperibadian juga boleh dicapai melalui profil pelajar statik, laluan berasaskan pilihan, atau penyesuaian oleh tutor manusia yang tidak menyesuaikan diri dalam masa nyata.

Satu tinjauan PRISMA 2020 terhadap 22 intervensi pendidikan tinggi meletakkan sokongan pembelajaran diperibadikan dan laluan adaptif antara kes penggunaan AI yang dominan, namun kebanyakan pelaksanaan memperbaiki amalan sedia ada dan bukannya mengubahnya ([[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh et al. (2026)]]).

[[intelligent-tutoring|Tutoran pintar]] terletak di antaranya: ITS ialah platform *adaptif* kanonik yang menyampaikan pengajaran diperibadikan melalui pemodelan pelajar berstruktur, manakala tutor berasaskan [[llm|LLM]] memperibadikan secara perbualan. Ketiga-tiganya ialah anggota sisi aplikasi dalam keluarga [[student-modeling|pemodelan pelajar dan pengajaran adaptif]] — mereka menggunakan perwakilan pelajar yang dihasilkan oleh [[student-modeling|pemodelan pelajar]], [[knowledge-tracing|penjejakan pengetahuan]], dan [[cognitive-diagnosis|diagnosis kognitif]] untuk memutuskan apa yang hendak diajar seterusnya. Perbezaan itu penting untuk penilaian: kajian yang melabelkan sesuatu sistem "adaptif", "diperibadikan", atau "diindividualisasikan" secara bertukar ganti (lihat di bawah) boleh mengaburkan sama ada manfaat yang didakwa datang daripada penyesuaian masa nyata, pilihan pelajar, atau penyesuaian kandungan.

Satu tinjauan sistematik 2026 terhadap 61 kajian pendidikan tinggi memberi kelebihan empirikal kepada perbezaan itu. Kawalan terarah pelajar, iaitu pelajar memutuskan bila, apa dan bagaimana untuk bertanya, dikodkan dalam 46 kajian (75.4%). Sistem yang dibina khas atau disesuaikan kursus muncul dalam 10 (16.4%) dan penyesuaian dipacu sistem yang terdokumen dalam lima (8.2%); analisis sensitiviti tinjauan itu meninggalkan satu ([[aybar-bellido-genai-individualization-sustainable-higher-ed-2026|Aybar-Bellido et al., 2026]]). Sebahagian besar daripada apa yang disebut literatur sebagai pembelajaran diperibadikan ialah akses fleksibel kepada pembantu umum, bukan model pelajar.

## Cabaran pengukuran

- **Pemperibadian sistem vs. yang ditanggapi** — Sesuatu sistem boleh menyesuaikan diri tanpa pelajar berasa dikenali
- **Kesahan longitudinal** — Manfaat pemperibadian boleh merosot jika profil menjadi basi atau terlebih padan
- **Risiko [[equity-in-ai-education|ekuiti]]** — Pemperibadian berlebihan boleh mengekalkan pelajar dalam trek jangkaan rendah

- **Risiko bias** — Mengkondisikan pada atribut pelajar boleh mengekodkan stereotaip: dengan esei dipegang tetap, maklum balas untuk pelajar yang ditandakan mengikut bangsa, bahasa, atau ketidakupayaan menjadi lebih memuji dan kurang kritis ([[marked-pedagogies-linguistic-bias-writing-feedback|Tan, Phalen & Demszky (2026)]]).

## Pemperibadian dan pentaksiran

Pemperibadian dan [[assessment|pentaksiran]] berkait rapat dalam pembelajaran dipacu AI. Pemperibadian adaptif bergantung pada pengukuran [[formative-assessment|formatif]] berterusan tentang apa yang pelajar tahu (melalui [[knowledge-tracing|penjejakan pengetahuan]], [[student-modeling|pemodelan pelajar]], dan [[cognitive-diagnosis|diagnosis kognitif]]) untuk memutuskan apa yang hendak disesuaikan seterusnya — jadi kebolehpercayaan isyarat [[assessment|pentaksiran]] secara langsung mengekang kualiti pemperibadian. Sebaliknya, apabila [[summative-assessment|pentaksiran sumatif]] diperibadikan mengikut pelajar, [[bias-mitigation|keadilan]] dan kebolehbandingan menjadi lebih sukar untuk ditetapkan. [[research-methods-aied|Penyelidikan]] memberi amaran terhadap penyesuaian berlebihan kepada isyarat yang cetek atau bising: sistem [[adaptive-learning|adaptif]] yang salah mengukur pelajar boleh memperibadikan dengan cara yang mengurangkan pembelajaran dan bukannya menyokongnya, dan pelajar asli AI yang [[self-assessment|penilaian kendiri]] mereka tidak boleh dipercayai (satu "asas kognitif yang tidak hadir") lebih sukar dimodelkan dengan tepat.

## Pemperibadian dalam era AI

Bukti terkuat bahawa kebimbangan ini bukan hipotetikal datang daripada [[personalization-paradox-adaptive-learning-emotions-2026|kajian longitudinal tiga gelombang terhadap 486 mahasiswa China (Li, Lin & Qiu, 2026)]]. Kajian itu mendapati bahawa semakin tinggi persepsi pelajar bahawa persekitaran adaptif AI mereka diperibadikan, semakin *rendah* [[self-regulated-learning|pembelajaran kawal selia kendiri]] mereka. Kajian itu menamakan ini "paradoks pemperibadian". Peralihan dalam emosi akademik membawa sebahagian besar kesan itu: menghadapi persekitaran adaptif meramalkan kurang keseronokan dan lebih banyak [[anxiety-and-stress|kebimbangan]] serta kebosanan, dan perubahan emosi itu bersama-sama menyumbang kira-kira separuh daripada perkaitan antara pemperibadian dan pengurangan kawal selia kendiri. [[ai-literacy|Literasi AI]] menampan kerosakan itu, melemahkan perkaitan emosi negatif itu kepada tidak signifikan pada literasi yang tinggi. Oleh itu pemperibadian kelihatan membeli kesesuaian adaptif dengan kos kepada aktiviti [[regulation|kawal selia]] pelajar itu sendiri, dan kajian itu menunjuk kepada pengalaman emosi — bukan hanya beban kognitif — sebagai saluran melalui mana kos itu dibayar.

Di tempat diagnosis di sebalik sesuatu laluan disahkan, pemperibadian berbaloi dengan merendahkan beban dan bukannya dengan meliputi lebih banyak: pemulihan laluan terpendek purata 3.82 langkah dan mengurangkan masa belajar 22.0% (57.6 berbanding 73.8 minit), dengan beban kognitif membawa 53.7% daripada kesan pasca-ujian ([[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng & Huang, 2026]]).

Bukti bagi alat itu sendiri boleh menjadi negatif pada skala kecil: dalam percubaan pecahan sekolah rendah lima hari (n akhir = 22), kumpulan biasa menunjukkan keuntungan pemahaman yang jauh lebih besar daripada kumpulan Mathbot adaptif AI, dan penulis menandakan faktor penganggu tahap gred, meneka dan kos pelesenan sebagai had — label "adaptif" tidak membawa sebarang kesan ([[ai-powered-personalized-learning-elementary-fractions-2026|Holman (2024)]]).

[[reinforcement-learning|Pembelajaran pengukuhan]] ialah mekanisme tersendiri untuk pemperibadian, dan [[riedmann-reinforcement-learning-education-review-2026|Riedmann, Schaper & Lugrin (2025)]] memetakan rekod empirikalnya: tinjauan [[meta-analysis-systematic-review|PRISMA]] mereka terhadap 89 kajian RL dalam pendidikan mendapati pemperibadian RL tertumpu dalam [[higher-ed|pendidikan tinggi]] dan [[math-education|pendidikan matematik]], dengan penyesuaian dilaksanakan terutamanya sebagai penjadualan kandungan (n = 53) atau pemperibadian berkaitan bimbingan seperti petunjuk dan maklum balas (n = 36). Mereka melaporkan bahawa dasar RL mengalahkan garis dasar bukan adaptif paling kerap pada penyesuaian berkaitan bimbingan dan pada pemboleh ubah [[affective-computing|afektif]] (63% kajian yang diuji), dan bahawa keuntungan pembelajaran — terutamanya keuntungan pembelajaran ternormal — ialah sumber ganjaran yang paling berkesan — panduan praktikal untuk mereka bentuk isyarat ganjaran yang memperibadikan ke arah pembelajaran tulen dan bukannya [[student-engagement|penglibatan]].

[[ai-coaching-rl-skill-development|Wang et al. (2026)]] menunjukkan objektif ganjaran itu sendiri ialah pilihan pemperibadian: jurulatih RL yang dilatih pada kompetensi bebas pelajar memotong masa pusingan 27.9% (p = 0.005) sedangkan pemudaran berasaskan peraturan tidak menghasilkan perubahan yang boleh dipercayai, dan penulis berhujah bahawa ejen pengekodan yang dioptimumkan untuk prestasi tugasan tidak mempunyai insentif bagi apa yang kekal dalam diri manusia.

Bernstein dan Sibia (2026) mempertajam perbezaan antara pemperibadian minat dan pemperibadian kepakaran: analogi [[generative-ai|GenAI]] yang dipadankan dengan minat dilaporkan lebih menggalakkan penglibatan dan lebih mudah diingati tetapi tidak lebih dipercayai secara seragam, dan sesetengah pelajar lebih menyukai penerangan teknikal generik walaupun analogi itu sepadan dengan minat yang dinyatakan mereka, demi kebolehan berdikari dan kesempurnaan ([[student-reception-genai-analogies-computing-2026|Bernstein et al., 2026]]). Saranan reka bentuk mereka ialah memperibadikan melalui struktur domain sumber dan bertanya kepada pelajar apa yang mereka sudah tahu, bukan hanya apa yang menarik minat mereka, kerana kebiasaan dengan domain sumber itulah yang membolehkan pelajar memeriksa analogi itu. Mereka juga menyarankan memberi pelajar kawalan ke atas pemperibadian melalui menu analogi, pilihan masuk, atau menawarkan versi generik dan diperibadikan bersama-sama. Sidorkin (2026) mendokumenkan satu lagi pasangan pada peringkat bahan kursus dan bukannya penerangan individu: bacaan mingguan yang dijana atas permintaan untuk kursus kepimpinan pendidikan siswazah disesuaikan serentak mengikut minat (sektor, peranan profesional, contoh tempatan) dan tahap pemahaman (kadar, definisi, kedalaman). Log yang terhasil berkongsi satu tulang belakang yang sama (persamaan kosinus TF-IDF 0.50 hingga 0.61), yang dibacanya sebagai templat dengan dail boleh laras dan bukannya penulisan semula menyeluruh bagi setiap pelajar. Bacaan yang dijana itu menunjukkan bahawa penyesuaian bersifat struktur tetapi tidak sekata dari segi keamatan: penanda penyesuaian pada peringkat artifak purata 52.24 bagi setiap 10,000 perkataan dan berkisar antara 38.74 hingga 74.29 merentas log, manakala prompt berorientasikan pemahaman menghasilkan 3.4x hingga 8.7x lebih banyak [[scaffolding|perancah]] definisi berbanding teks penerangan garis dasar.

Paksi ketiga pemperibadian ialah *matlamat*, dan ia merupakan input yang paling teruk dikendalikan oleh perancang AI. [[personapath-personalized-learning-paths-2026|Liu et al. (2026)]] memasangkan 2,000 persona pelajar sintetik dengan graf prasyarat 347 buku teks dan 4,092 konsep dan meminta sepuluh LLM merancang, langkah demi langkah, pengetahuan yang patut dipelajari pelajar untuk mencapai unit sasaran yang dinyatakan. Model-model itu menghasilkan kurikulum yang kukuh dari segi struktur — DeepSeek-V3.1 mencapai 90.9% pada kesahan prasyarat-dan-[[hallucination-risk|halusinasi]] — namun gagal menyesuaikannya kepada pelajar. Adaptiviti memuncak pada 44.7%, kadar lulus akhir DeepSeek-V3.1 ialah 29.5% dalam Pendidikan Asas dan 14.6% dalam Pendidikan Tinggi, dan pembuangan medan penguasaan daripada persona merugikan sehingga 26.1 mata peratusan adaptiviti sambil membiarkan kesahan hampir tidak berubah. Menjana keseluruhan laluan dalam satu hantaran dan bukannya secara interaktif meningkatkan kesahan sebanyak sehingga 30.8 mata sambil memotong adaptiviti sebanyak 28.8. Dakwaan "diperibadikan" ialah dakwaan tentang bertindak balas kepada keadaan pelajar, dan pemboleh ubah keadaan itulah bahagian yang paling mudah ditinggalkan oleh perancang ini — pasangan pengiraan kepada kebimbangan pengukuran di atas.

Paksi keempat ialah *audiens* dan bukannya pelajar individu: [[bespoke-industry-personalized-lecture-videos-2026|Bespoke]] menjana semula syarahan sedia ada untuk kumpulan profesional yang dinamakan (penjagaan kesihatan, kewangan, atau tenaga), dan penilai pakar mereka memberi versi berbingkai industri 0.32 mata lebih tinggi pada kedalaman pemperibadian (3.97 vs. 3.65) manakala kalibrasi audiens ketinggalan (3.52). Menyesuaikan kepada kohort dan bukannya kepada pelajar ialah bentuk pemperibadian yang lebih murah dan lebih terurus, tetapi [[rubrics|rubrik]] yang mengukurnya menilai kesesuaian yang dinilai, bukan hasil pelajar.

Pemperibadian boleh mengatasi penyampai manusia: dalam kursus dalam talian yang besar (493 responden), pelajar meletakkan video diperibadikan yang dijana AI di atas video rakaman manusia yang tidak diperibadikan (kedudukan min 2.26 berbanding 2.69) dan 88.4% meletakkan beberapa video diperibadikan di tempat pertama, berbanding 73.8% bagi rakaman manusia ([[personalized-ai-generated-videos-preference-2026|Tomlinson et al. (2026)]]).

Pemperibadian juga boleh menghimpunkan ketiga-tiga pemboleh ubah pelajar ke dalam satu saluran paip pada platform bahasa kedua yang sebenar: [[gharahighehi-personalized-second-language-learner-preferences-2026|Gharahighehi et al. (2026)]] menggabungkan model keutamaan, kecekapan, dan penglibatan atas log NedBox daripada 7,346 pelajar.
Mereka meletakkan kedudukan bahan dengan pengesyor EASE yang ringan (AUROC 0.955), menyusun semula kedudukan 10 teratas mengikut anggaran kecekapan DeepIRT (MCC terbaik 0.34), dan menapis item yang ditandakan oleh hutan kemandirian sebagai berisiko tinggi tercicir (C-index 0.662).
Kesukaran kemasukan setiap pelajar ditetapkan kepada tahap yang kebarangkalian jangkaan jawapan betulnya paling hampir dengan 0.75.

Keutamaan yang dibaca oleh sistem pemperibadian mungkin merupakan keutamaan yang dihasilkannya sendiri. Merentas dua eksperimen makmal dengan 61 pelajar kejuruteraan, keutamaan bagi pengesyoran yang serupa menjejaki apa yang telah disampaikan kepada peserta: median 4.5 dalam kohort tanpa ketepatan berbanding 6.0 dalam kedua-dua kohort yang diletakkan berkedudukan secara tepat. Menanyakan soalan keutamaan sebelum dan bukannya selepas tugasan juga menggerakkannya, 3.0 berbanding 6.0 dalam kohort seramai 15 dan 16. Sesuatu [[recommender-systems-and-learning-paths|pengesyor]] yang menyesuaikan diri kepada keutamaan yang dinyatakan sebahagiannya menyesuaikan kepada pendedahan yang diciptakannya sendiri ([[songer-choice-diversity-educational-recommender-systems-2024|Songer dan Yamamoto, 2024]]).

**AI generatif membuka semula persoalan gaya pembelajaran tanpa menyelesaikannya.** [[nawarathne-genai-learning-styles-2026|Nawarathne, Haddela dan Kodagoda (2026)]] menyemak 41 kajian yang memetakan AI Generatif kepada VARK, Kolb, Felder-Silverman dan Honey & Mumford, dan mendapati nilainya terletak pada fleksibiliti multimodal — kandungan yang sama dalam beberapa format sekali gus — dan bukannya pada memadankan keutamaan gaya yang tetap. Tinjauan itu juga merekodkan kritikan yang lama bahawa teori gaya pembelajaran kurang bukti empirikal yang kukuh.
## Seberapa kukuh buktinya

Satu-satunya anggaran terkumpul yang tersedia di sini datang daripada satu [[meta-analysis-systematic-review|meta-analisis]] empat kajian terkawal yang meliputi 420 pelajar, semuanya dalam pendidikan tinggi pengkomputeran dan kejuruteraan ([[govea-sotomayor-personalized-learning-meta-analysis-2026|Govea Sotomayor & García Ortiz, 2026]]). Kesan terkumpul model kesan rawak adalah besar, *g* = 1.01 (95% CI 0.33–1.68), dan angka itu harus dibaca sebagai amaran dan bukannya tajuk utama. Dengan empat kajian, pelarasan Hartung-Knapp melebarkan selang itu kepada −0.10 hingga 2.11 (*p* = .063), yang merangkumi tiada kesan.

Heterogeniti teruk: *Q*(3) = 25.20, I² = 88.8%, τ² = 0.41. Selang ramalan 95%, −0.42 hingga 2.43, bermakna sesuatu pelaksanaan baharu boleh secara munasabah menghasilkan keputusan nol atau negatif. Dua daripada empat kajian berada pada risiko bias yang serius dan membawa 53% daripada pemberat. Bias penerbitan tidak dapat dinilai, kerana ujian biasa memerlukan sekurang-kurangnya sepuluh kajian.

Kepastian GRADE dinilai sangat rendah. Bacaan yang jujur ialah anggaran titik itu besar dan selangnya terlalu tidak pasti untuk ditindaklanjuti. Hasil terkumpul itu ialah prestasi akademik dalam kursus pengkomputeran dan kejuruteraan, bukan pembelajaran secara luas. Dakwaan bahawa pemperibadian AI berkesan harus membawa kelayakan itu, kerana ini ialah asas paling nipis tempat bukti itu bersandar.

## Pemperibadian mikro berkondisi prompt

[[prompt-engineering-personalization-ai-teaching-assistant-2026|Basu, Kakar & Goel (2026)]] menunjukkan bahawa jurang antara pemperibadian sistem dan pemperibadian yang ditanggapi boleh ditangani pada peringkat respons. Rangka kerja mereka bagi tutor [[llm|LLM]]/[[rag|RAG]] Jill Watson menggabungkan keutamaan pilihan pelajar (abstraksi, keteperincian, persepsi, pemprosesan, pemahaman) dengan tuntutan kognitif yang disimpulkan sistem ([[cognitive-diagnosis|Taksonomi Bloom]]) untuk menghasilkan 96 mikro-profil yang disesuaikan pada setiap interaksi melalui [[prompt-engineering|pengkondisian prompt berstruktur]] — tanpa latihan semula, tanpa penulisan [[discipline-specific-aied|khusus domain]]. Ini ialah hibrid [[adaptive-learning|kebolehsuaian]] (pemilihan keutamaan dipacu pelajar) dan adaptiviti (penilaian kognitif dipacu sistem), menunjukkan bahawa pemperibadian *bagaimana* kandungan dipersembahkan boleh berskala dan boleh ditanggapi oleh pelajar.

**Apa yang dinilai pelajar ialah rujukan, bukan topik.** Tujuh guru menulis semula 144 masalah Illustrative Mathematics dengan ChatGPT-4.0, dan 534 pelajar menilai 53 daripadanya untuk minat dan kedekatan pada skala 1–5 dengan purata 2.51 (SD = 1.26) ([[beauchamp-teacher-ai-interaction-word-problems-2026|Beauchamp et al., 2026]]). Perbezaan pada peringkat guru meliputi kira-kira ±0.2, iaitu kira-kira satu per enam sisihan piawai. Oleh sebab pelajar memilih satu daripada tiga topik pilihan guru bagi setiap tugasan, menu topik mengehadkan betapa peribadi sesuatu masalah tunggal boleh terasa.

## Kekaburan istilah

Masalah yang berulang ialah "pembelajaran diperibadikan" merupakan istilah payung yang luas dan ditakrifkan secara longgar. Tinjauan sistematik ([[khalifeh-redefining-personalized-learning-ai-2026|Khalifeh et al., 2026]]) mendapati bahawa [[adaptive-learning|pembelajaran adaptif]], pengajaran diindividualisasikan, pembelajaran tersuai, dan pembelajaran diperibadikan digunakan secara bertukar ganti, tanpa takrif yang diterima secara universal — satu punca kekaburan konsep yang merumitkan sintesis penyelidikan dan amalan berasaskan bukti. Bidang ini semakin menyeru satu rangka kerja dan takrif yang bersatu supaya "diperibadikan" menandakan dakwaan yang tepat dan disokong bukti dan bukannya label yang kabur (satu perkara yang diperkukuh oleh [[limitations-in-aied-research|kritikan terhadap penggunaan konstruk yang lemah]]).

## Implikasi untuk amalan

**Untuk pengajar**

- Tanya apa yang disesuaikan sebelum mempercayai perkataan "diperibadikan": kandungan, jujukan, kadar, afek, atau penyampaian. Penyesuaian yang berbeza membawa bukti yang berbeza, dan hanya sebahagiannya mempunyai hasil pembelajaran yang terikat.
- Utamakan sistem yang memendekkan laluan berbanding sistem yang menambah kandungan. Manfaat yang diukur dalam kajian pemulihan itu ialah 22% kurang masa belajar, bukan lebih banyak liputan.
- Kekalkan bahagian disiplin yang tidak dapat dibekalkan oleh set data yang dijana — pengumpulan data, pengukuran, reka bentuk kajian — sebagai kerja sebenar, dan biarkan pemperibadian beroperasi pada amalan di sekelilingnya.

**Untuk pembangun**

- Laporkan hasil pembelajaran, bukan hanya penglibatan dan afek. Penemuan tinjauan bahawa keuntungan pembelajaran ialah ukuran yang paling kurang dilaporkan ialah pemerihalan apa yang bidang ini sedang hantar, bukan templat untuk disalin.
- Bezakan kualiti penjanaan daripada kualiti penyesuaian dalam penilaian anda sendiri, sebaik-baiknya melaporkan kedua-duanya secara berasingan, kerana kesahan prasyarat yang kukuh boleh wujud bersama adaptiviti di bawah 50%.
- Perlakukan objektif ganjaran sebagai pilihan pemperibadian tersendiri: jurulatih RL yang dilatih pada kompetensi bebas pelajar memotong masa pusingan 27.9% (p = 0.005) sedangkan pemudaran berasaskan peraturan tidak menghasilkan perubahan yang boleh dipercayai.

**Untuk penyelidik**

- Berhenti mengelirukan pemperibadian dengan penyesuaian dalam konstruk yang anda ukur, dan nyatakan secara eksplisit mekanisme mana yang menghasilkan kesan itu.
- Laporkan keuntungan pembelajaran ternormal sebagai hasil utama; kelangkaannya dalam literatur ialah jurang untuk ditutup dan bukannya konvensyen untuk diwarisi.

## Salah faham lazim

**"Pembelajaran diperibadikan dan pembelajaran adaptif ialah perkara yang sama."** Sistem adaptif ialah satu *cara* menuju pemperibadian, bukan takrifnya. Pemperibadian juga boleh dicapai melalui profil pelajar statik, laluan berasaskan pilihan, atau penyesuaian oleh tutor manusia yang tidak pernah menyesuaikan diri dalam masa nyata. Memperlakukan kedua-duanya sebagai sinonim membuat sekolah yang menawarkan pilihan pelajar yang kaya tetapi tiada enjin adaptif kelihatan tidak diperibadikan, dan membuat latihan adaptif yang ketat kelihatan lebih berpusatkan pelajar daripada sebenarnya.

**"Pemperibadian berbaloi dengan meliputi lebih banyak bidang."** Di tempat diagnosis di sebalik sesuatu laluan benar-benar disahkan, ia berbaloi dengan *merendahkan beban dan bukannya liputan*: pemulihan laluan terpendek purata 3.82 langkah dan mengurangkan masa belajar 22.0% (57.6 berbanding 73.8 minit), dengan beban kognitif membawa kesan itu. Manfaatnya ialah lebih sedikit langkah yang tidak perlu, bukan lebih banyak kandungan setiap jam.

**"Model yang boleh menjana [[curriculum-design|kurikulum]] yang koheren boleh memperibadikannya."** Penjanaan dan penyesuaian ialah keupayaan yang berbeza, dan jurang antara keduanya besar. Penjana kurikulum kukuh pada kesahan prasyarat-dan-halusinasi — DeepSeek-V3.1 memperoleh 90.9% — tetapi lemah pada penyesuaian kepada pelajar: adaptiviti memuncak pada 44.7%, dan kadar lulus akhir DeepSeek-V3.1 jatuh kepada 29.5% dalam keadaan Asas. Kesahan prasyarat bukanlah pemperibadian.

**"Menjana bahan menghapuskan kekangan yang dikenakan oleh kandungan sebenar."** Penjanaan melegakan satu kekangan dan tidak dapat melegakan yang lain. [[arthur-dagflow-agentic-synthetic-data-statistics-2026|DagFlow-AI]] menjana set data statistik sintetik yang dipadankan dengan minat yang dinyatakan pelajar, objektif kursus dan tahap kemahiran yang dimaksudkan — satu padanan tiga hala yang jarang dipenuhi oleh set data sebenar — tetapi penulisnya menyatakan hadnya dengan jelas: data sintetik tidak dapat mengajar pengumpulan data, pengukuran atau reka bentuk kajian, jadi alat itu melengkapi data sebenar dan bukannya menggantikannya.

**"[[learning-gains|Keuntungan pembelajaran]] yang dilaporkan itulah yang mengesahkan sistem ini."** Dalam kajian RL dan pemperibadian yang ditinjau di sini, dasar mengalahkan garis dasar bukan adaptif paling kerap pada penyesuaian berkaitan bimbingan dan pada pemboleh ubah afektif (63% kajian yang diuji), manakala keuntungan pembelajaran — terutamanya keuntungan pembelajaran ternormal — ialah hasil yang *paling kurang* lazim dilaporkan. Literatur yang melaporkan penglibatan dan afek jauh lebih banyak daripada pembelajaran bukanlah bukti bahawa pembelajaran mendominasi.
