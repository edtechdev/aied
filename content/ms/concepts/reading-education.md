---
title: Pendidikan Membaca
created: "2026-12-14T13:54:02-05:00"
updated: "2026-12-14T13:54:02-05:00"
translation_of: "concepts/reading-education"
source_updated: "2026-12-06T01:53:31-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [ai-education]
pedagogy: [scaffolding, motivation, cognitive-psychology]
technology: [educational-nlp, generative-ai, llm]
assessment: [assessment, assessment-validity]
ethics: [neurodiversity, accessibility]
audience: [instructors, curriculum designers, researchers]
level: [primary education, k 12, higher ed]
connected_faqs: [ai-support-reading-comprehension]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [ai-education, language-learning, writing-education, english-education, educational-nlp, assessment, motivation, scaffolding, neurodiversity, accessibility, generative-ai]
connected_articles: [air-scale-motivations-ai-reading-2026, almirabi-ai-reading-assessment-motivation-2026, genai-differentiated-eap-reading-materials-2026, llm-children-reading-story-generation, text-simplification-its, clara-developmental-appropriateness-children-stories-2026, bird-multimodal-educational-literature-2026, clark-ai-generated-language-readability-2026, sidorkin-ai-generated-course-readings-2026, airri-machine-resistant-reading-interface-2026, chatgpt-feedback-orientation-chinese-reading-2026, dabaghi-ai-dyslexia-education-review-2026, kreijkes-llm-note-taking-reading-comprehension-2026, afonso-reading-with-ai-northern-ireland-2026, robledo-ai-tutoring-foundational-literacy-2026, beerwinkle-prism-tutor-science-reading-2026, aldamen-ai-assisted-reading-strategies-efl-2026, akinwumi-mko-2-adaptive-scaffolding-2026, cubilla-bonnetier-development-validation-sara-assisted-reading-2026, hutchison-taxonomy-literacy-practices-engaging-artificial-2026, kzltas-primary-school-classrooms-chatgpts-text-2026, aldamen-adapt-reading-input-mixed-proficiency-2026, ironsi-enhancing-reading-comprehension-autonomy-foreign-2026, al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026, sanz-tejeda-impact-generative-academic-reading-writing-2026, liu-asr-reading-tool-listening-at-scale-2026]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pendidikan membaca** — pengajaran dan pentaksiran bacaan: kefahaman, kefasihan, perbendaharaan kata dan motivasi untuk membaca, bersama reka bentuk teks pada kesukaran yang sesuai untuk pembaca. Dalam [[ai-education|AI dalam pendidikan]] literaturnya bergerak di sepanjang empat baris: alat yang menyokong pembaca semasa mereka membaca, alat yang menilai bacaan, alat yang menyesuaikan atau menjana teks untuk tahap pembaca, dan soalan pengukuran di bawah ketiga-tiganya — apa yang menjadikan teks sukar, dan sama ada **kebolehbacaan** menangkapnya. Membaca ialah domain tersendiri, berbeza daripada [[language-learning|pembelajaran bahasa]] (memperoleh bahasa lain), [[english-education|pendidikan Inggeris]] (EAP/EFL/ESL, yang membawa jalur bacaan-dan-kebolehbacaan sendiri) dan [[writing-education|pendidikan penulisan]] (mengarang teks): ia tentang pertemuan pembaca dengan teks. Buktinya menjanjikan tetapi tidak sekata — beberapa kajian rintis, segelintir instrumen yang disahkan, dan sedikit perbandingan terkawal. Di mana hanya kajian kecil wujud, bukti dilaporkan sedemikian.

## Soalan untuk difikirkan

- Apabila alat AI membantu pelajar memahami sesuatu petikan, apakah yang telah dipelajari pelajar itu — kandungannya, strategi bacaan, atau cara meminta jawapan daripada alat itu? Yang mana antara itu yang ingin anda nilai?
- Formula kebolehbacaan mengira perkataan dan panjang ayat. Apakah yang terlepas tentang pengalaman pembaca terhadap sesuatu teks, dan apakah yang akan anda ukur sebagai gantinya?
- Jika AI boleh menulis semula mana-mana teks pada tahap bacaan pelajar, adakah tahap itu sendiri berhenti penting — atau pelajar masih perlu menemui teks yang sukar akhirnya?
- Siapa yang mendapat manfaat apabila pentaksiran bacaan dijana secara automatik: beban kerja [[teacher-role|guru]], motivasi pelajar, atau kesahan skor? Bolehkah ketiga-tiganya bertambah baik serentak?
- Kesukaran membaca juga isu kebolehcapaian. Bagaimanakah alat untuk pembaca yang bergelut, [[multilingual-learning|pelajar pelbagai bahasa]] dan pelajar neurodivergen patut berbeza daripada pembantu bacaan tujuan umum?

## Pengenalan

Pendidikan membaca ialah jalur muda dalam penyelidikan AI dalam pendidikan. Kebanyakan kajian kecil dan baharu, dan ia berkelompok di sekitar teks dan bukan di sekitar pembaca: menjana petikan, memudahkannya, menilainya, atau menilai kesukarannya. Soalan yang mengikatnya bersama ialah sama ada mesin dapat menentukan betapa sukarnya sesuatu teks bagi pembaca tertentu, dan sama ada ia boleh bertindak atas penilaian itu tanpa menghapuskan kerja yang sepatutnya dilakukan oleh bacaan.

Empat baris kerja muncul:

- **Menyokong pembaca** semasa membaca, termasuk alat motivasi dan rakan.
- **Menilai bacaan**, melalui petikan yang dijana, kuiz dan [[ai-feedback-quality|maklum balas AI]] terhadap kerja bacaan.
- **Menyesuaikan dan menjana teks** pada tahap sasaran, daripada pemudahan kepada bahan terbeza.
- **Mengukur kebolehbacaan dan kesukaran teks**, lapisan yang menjadi sandaran tiga yang lain.

## Menyokong pembaca semasa mereka membaca

Membaca dengan [[generative-ai|AI generatif]] menghasilkan keputusan kefahaman yang tidak konsisten — keuntungan dalam satu kajian, tiada [[transfer-of-learning|pemindahan pengetahuan]] dalam kajian lain — dan instrumen AIR dibina atas hipotesis bahawa varians itu terletak pada sebab pembaca meraih alat tersebut. Brann, Etgar dan Sidi membangunkan dan mengesahkan skala 21 item dengan empat motif: Berorientasikan Tugasan, Rasa Baik, Terjemahan, dan Usaha Rendah ([[air-scale-motivations-ai-reading-2026|Brann et al., 2026]]). Bukti mereka datang daripada 425 pelajar pendidikan tinggi Britain dalam sampel penerokaan dan 414 dalam sampel pengesahan, dengan indeks kesesuaian pada CFI .95 dan RMSEA .056. Perbezaan itu penting untuk amalan: pembaca yang menggunakan alat itu untuk menyiapkan tugasan berada dalam pendirian yang berbeza daripada pembaca yang menggunakannya untuk mengelak usaha, dan Usaha Rendah ialah motif yang ditandakan penulis sebagai yang perlu diperhatikan bagi pemprosesan cetek.

Itu hasil pengukuran, bukan kajian hasil, dan perbezaan itu penting. Tiada [[rct|percubaan terkawal]] bagi rakan bacaan yang setakat ini menunjukkan keuntungan kefahaman yang berkekalan.

## Menilai bacaan

Pentaksiran bacaan ialah tempat AI paling kerap muncul sebagai peranti penjimat tenaga kerja. Kajian kes pengamal Almirabi membina Pentaksiran Bacaan Motivasi Berpengantara AI di sekitar enam kuiz aneka pilihan dengan 53 [[undergraduate-education|mahasiswa]] EFL Arab-L1, bergerak daripada petikan buku teks kepada petikan yang dijana AI, daripada penyampaian dalam talian tanpa pengawasan kepada kertas yang diawasi ([[almirabi-ai-reading-assessment-motivation-2026|Almirabi, 2026]]). Skor meningkat daripada 69.4% pada kuiz buku teks kepada purata kitaran 76.5%, dengan agregat AI 4.2 mata di atas kuiz buku teks setelah kuiz tanpa pengawasan dikecualikan. Penulisnya jelas menyatakan bahawa sumber petikan, penyampaian, pengawasan dan urutan tidak diasingkan dan bahawa [[motivation|motivasi]] tidak pernah diukur, jadi data itu konsisten dengan manfaat motivasi dan bukan bukti mengenainya.

Kajian kedua bergerak ke arah bertentangan, memperlakukan maklum balas AI sebagai proses berpusatkan pelajar dan bukan kemudahan pemarkahan. Dalam kuasi-eksperimen dua bulan dengan 200 pelajar gred tujuh di Shenzhen, [[feedback|maklum balas]] berbantukan ChatGPT terhadap bacaan bahasa Cina menghasilkan keuntungan 30.40 mata pada ukuran maklum balas dan 17.95 pada orientasi maklum balas, berbanding penurunan dalam kelas maklum balas konvensional ([[chatgpt-feedback-orientation-chinese-reading-2026|Chen et al., 2026]]). Mekanisme yang didakwa ialah [[feedback-literacy|literasi maklum balas]], bukan kefahaman, dan soalan [[assessment|pentaksiran]] — sama ada skor membawa maksud yang sama merentas keadaan — dibiarkan terbuka.

## Kebolehbacaan: apa yang menjadikan teks sukar

Kebolehbacaan ialah ukuran tertua dalam bidang ini dan yang paling diganggu oleh AI. Skor Flesch–Kincaid atau Lexile menganggar kesukaran daripada ciri permukaan, terutamanya panjang perkataan dan ayat. CLARA dibina atas bantahan bahawa dua cerita dengan skor yang sama boleh menuntut kerja kognitif, linguistik dan sosio-emosi yang berbeza: taksonomi perkembangan 122 labelnya mencapai ketepatan pertindihan 0.904 berbanding rujukan umur penerbit dan persetujuan 0.81 dengan kedudukan pendidik yang tidak mengetahui, berbanding 0.603 bagi formula FKGL ([[clara-developmental-appropriateness-children-stories-2026|Yin et al., 2026]]). Masalah [[assessment-validity|kesahan]] itulah intinya — formula boleh dipercayai dan masih mengukur perkara yang salah.

Dua kajian lanjut melebarkan jurang itu. Bird menggabungkan pengelasan transformer dengan ciri linguistik pengiraan untuk meletakkan sastera Inggeris pada Key Stage UK, mencapai F1 0.996 dan membungkus hasilnya sebagai alat untuk guru ([[bird-multimodal-educational-literature-2026|Bird, 2026]]). Clark et al. turun sepenuhnya di bawah permukaan, mengukur binaan dengan kos pemprosesan yang diketahui — n-gram kekerapan rendah, kebergantungan panjang, kata nama bertindan, kata kerja denominal, subjek tak bernyawa, klausa relatif objek yang diringkaskan — dan mendapati model terkini menggunakan secara berlebihan berbanding parafrasa pengekal makna mereka sendiri dan berbanding garis dasar manusia ([[clark-ai-generated-language-readability-2026|Clark et al., 2026]]). Kebolehbacaan, menurut bukti ini, ialah sifat tuntutan pemprosesan teks dan siapa yang menghasilkannya, bukan hanya statistik panjangnya.

Akibat praktikalnya ialah skor tahap gred merupakan jaminan lemah tentang mana-mana teks, dan jaminan yang amat lemah tentang teks yang ditulis AI.

Persepsi khalayak sasaran kini boleh diukur secara langsung. [[thome-perceived-text-complexity-student-profiles-2025|Thome et al., 2025]] mengumpul set data 3,954 anotasi daripada 193 pelajar sekolah menengah Jerman yang menilai ayat daripada panduan belajar bimbingan kerjaya dan Wikipedia, dan mendapati pembaca tidak bersetuju dengan formula itu: 72.8% anotasi adalah sangat mudah atau mudah walaupun skor Flesch-Reading-Ease sampel itu rendah. Analisis SHAP bagi model berasaskan profil menunjukkan ciri pembaca yang memacu persepsi itu — bahasa yang dituturkan di rumah sebagai ciri peribadi paling berpengaruh (0.09), mendahului jantina (0.08) dan kemahiran bahasa Jerman yang dianggarkan sendiri (0.07) — jadi skor tahap gred terlepas bukan sahaja tuntutan pemprosesan teks tetapi juga pengalaman bacaan siapa yang diukurnya.

## Menyesuaikan dan menjana teks

Kluster kajian terbesar menjana atau menulis semula teks untuk pembaca. Tiga pendekatan berbeza dalam apa yang dikawalnya:

- **Penjanaan terkawal tahap.** [[llm-training-and-fine-tuning|Penyelarasan halus]] tiga model 8B pada [[curriculum-design|kurikulum]] bacaan kanak-kanak yang direka pakar dan cerita daripada GPT-4o dan Llama 3.3 70B mengatasi kedua-dua model zero-shot yang lebih besar pada metrik berkaitan kesukaran, dengan isu keselamatan yang boleh diabaikan ([[llm-children-reading-story-generation|Li et al., 2026]]).
- **Bahan terbeza.** Aliran kerja GenAI dengan prompt peranan untuk bahan bacaan [[english-education|EAP]] menambah baik hasil terutamanya dengan menambahkan lapisan sokongan khusus kecekapan — glos, penguraian ayat, isyarat retorik, prompt kritis — dan bukan dengan mengubah kerumitan peringkat petikan, dengan kesan terbesar dalam kalangan pelajar kecekapan tinggi (d = 1.40) ([[genai-differentiated-eap-reading-materials-2026|Gao, 2026]]).
- **Bacaan kursus yang disesuaikan.** Satu kursus siswazah menggantikan buku teksnya dengan bacaan atas permintaan yang disesuaikan dengan minat dan tahap kefahaman; 24 pelajar menilainya berguna dan 75% bersetuju mereka belajar lebih banyak, manakala analisis artifak mendapati kebolehjejakan yang hilang dan sitasi yang tidak konsisten ([[sidorkin-ai-generated-course-readings-2026|Sidorkin, 2026]]).

Pemudahan ialah varian keempat, dan kesesakanannya ialah penilaian dan bukan penjanaan. MuTSE memasangkan saluran paip penjanaan prompt-demi-model dengan enjin penjajaran semantik berlapis supaya pemudahan boleh dibandingkan dan diskor pada kriteria bermakna dari segi pedagogi dan bukan pada satu nombor kebolehbacaan ([[text-simplification-its|Roscan et al., 2026]]).

## Pembaca, antara muka dan akses

Membaca juga merupakan persoalan akses. AIRRI memaparkan bahan tugasan sebagai imej terganggu untuk menewaskan saluran paip tangkapan skrin-ke-[[llm|LLM]], dan penulisnya melaporkan kos kebolehbacaan itu dengan jujur: tindanan jalur dinilai boleh dibaca oleh keempat-empat pakar reka bentuk dan tipografi yang ditemu bual, manakala ralat pengekstrakan mencapai 100% ([[airri-machine-resistant-reading-interface-2026|Airri et al., 2026]]). Tolak ansur antara kebolehbacaan mesin dan kebolehbacaan manusia ialah keputusan reka bentuk dengan harga kebolehcapaian.

Bagi pelajar dengan disleksia, tinjauan 72 kajian dari 2018 hingga 2024 yang dipandu [[meta-analysis-systematic-review|PRISMA]] mendapati AI digunakan untuk pengesanan, [[assistive-technology|sokongan bantuan]] dan [[personalized-learning|pembelajaran diperibadikan]], tetapi dengan pangkalan bukti yang terpecah-pecah dan sedikit pengesahan eksperimen; AI generatif diwakili secara minimum ([[dabaghi-ai-dyslexia-education-review-2026|Dabaghi et al., 2026]]). Kesukaran membaca ialah tempat [[neurodiversity|kepelbagaian neuro]] dan [[accessibility|kebolehcapaian]] bertemu agenda bacaan umum, bukan topik berasingan.

## Apa yang ditunjukkan dan tidak ditunjukkan oleh bukti

Jalur ini kaya dengan pengukuran tetapi miskin hasil. Terdapat instrumen yang disahkan (AIR), model kesukaran yang disahkan (CLARA, Bird), dan set alat penjanaan serta pemudahan yang berkembang. Terdapat sangat sedikit kajian terkawal yang menghubungkan intervensi bacaan dengan keuntungan kefahaman, dan beberapa kajian pentaksiran mengelirukan sumber petikan dengan penyampaian atau pengawasan. Saiz sampel kecil: 53 pelajar dalam kes pentaksiran bacaan, 24 dalam kajian bacaan tersesuai, 200 pelajar gred tujuh dalam kuasi-eksperimen terbesar di luar penilaian Ireland Utara 2026. Bukti mendokumentasikan ruang reka bentuk, bukan kesan yang sudah mantap.

Kefasihan awal rendah ialah pengecualian setakat ini: di satu sekolah, pelajar darjah satu dan dua yang merekod sekurang-kurangnya 10 minit seminggu selama 6 minggu memperoleh lebih banyak daripada rakan sebaya dos rendah (g = 0.56), satu kontras dos dan bukan percubaan ([[burns-ai-tutor-reading-growth-2026|Burns and Morton (2026)]]).

Ujian terbesar bagi tutor bacaan AI setakat ini ialah dos-respons, bukan percubaan. Di Ireland Utara, 5,004 murid dalam P3, P5, P7 dan Tahun 8 menggunakan Amira Learning merentas 114 sekolah. Peningkatan pada ukuran bacaan platform itu sendiri meningkat daripada saiz kesan 0.06 di bawah 10 minit seminggu kepada 0.45 pada 30 minit atau lebih. Perbandingan berpasangan 778 pasangan meletakkan perbezaan peringkat teratas pada 0.25. Hanya 7.03% murid mencapai dos yang dimaksudkan, dan setiap ukuran datang dari dalam platform, jadi lengkung itu memerihalkan amalan pada tugasan Amira sebanyak mana pertumbuhan bacaan ([[afonso-reading-with-ai-northern-ireland-2026|Afonso and Alexander, 2026]]).

[[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes dan rakan-rakan (2026)]] menguji sama ada chatbot membantu pembaca dalam eksperimen pra-daftar dengan 344 pelajar Tahun 10 merentas tujuh sekolah menengah Inggeris. Setiap pelajar membaca dua petikan sejarah dengan LLM, dengan pengambilan nota, atau dengan kedua-duanya; tiga hari kemudian, pengambilan nota semata-mata mengatasi LLM pada pengekalan literal (d = 0.44), kefahaman (d = 0.38) dan ingatan bebas (d = 0.21). LLM + Nota memulihkan sedikit ruang pada dua yang pertama tetapi tidak pada ingatan bebas (beta = -0.08, p = .854). Pelajar menilai LLM lebih mudah, lebih membantu dan lebih menyeronokkan sambil memperoleh skor lebih rendah, dan 25.63% daripada mereka dalam keadaan gabungan menyalin lebih daripada 70% perkataan daripadanya ke dalam nota mereka.

**Literasi asas awal ialah masalah reka bentuk yang berbeza.** Panduan Fab AI 2026 berhujah bahawa tutor bacaan AI mesti mengetahui pemetaan bunyi–simbol bahasa sasaran, memperkenalkan bunyi dalam urutan yang disahkan dan membekalkan teks yang boleh dinyahkod — keupayaan yang sebahagian besarnya tidak diuji oleh alat bacaan umum dan penanda aras tutoran AI sedia ada ([[robledo-ai-tutoring-foundational-literacy-2026|Robledo and Davidson, 2026]]).

## Salah faham lazim

- **"Skor kebolehbacaan memberitahu anda sama ada sesuatu teks sesuai."** Skor mengukur ciri permukaan; perbandingan CLARA dengan FKGL dan ciri pemprosesan Clark et al. kedua-duanya menunjukkan berapa banyak kesukaran yang ditinggalkannya.
- **"Teks yang dijana AI lebih mudah kerana ia dijana untuk sesuatu tahap."** Bukti menunjukkan sebaliknya bagi output model: model terdepan menggunakan secara berlebihan binaan yang dikaitkan dengan kos kefahaman.
- **"Membaca dengan AI ialah satu tingkah laku."** Skala AIR menemui empat motif berbeza, dan ia meramalkan jenis penggunaan yang berbeza.
- **"Jika AI boleh menulis semula teks, tahap bacaan tidak lagi penting."** Pembezaan mengubah sokongan di sekeliling petikan lebih daripada kerumitan struktur petikan, iaitu intervensi yang berbeza daripada menurunkan tahapnya.
