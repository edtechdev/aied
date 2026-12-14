---
title: Tutoran Afektif
created: "2026-12-14T14:30:00-05:00"
updated: "2026-12-14T14:30:00-05:00"
translation_of: "concepts/affective-tutoring"
source_updated: "2026-11-17T11:05:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [ai-literacy]
pedagogy: [scaffolding]
technology: [adaptive-learning, affective-computing, generative-ai, intelligent-tutoring, llm]
audience: [learners]
level: [k 12, higher ed]
confidence: medium
connected_concepts: [llm-training-and-fine-tuning, intelligent-tutoring, personalized-learning, adaptive-learning, student-modeling, metacognition, self-regulated-learning, collaborative-learning, human-in-the-loop-ai, knowledge-tracing, socratic-method]
connected_articles: [ecnuclaw-k12-personalized-companion, epistemic-emotions-collaborative-problem-solving, kar-mathbuddy-affective-math-tutoring-2025, shastry-gray-empathy-offloading-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> Mengintegrasikan kesedaran emosi ke dalam sistem [[intelligent-tutoring|tutoran AI]] boleh menghasilkan keuntungan [[pedagogy|pedagogi]] yang boleh diukur, tetapi kecanggihan [[affective-computing|afektif]] yang sama berisiko memperbesarkan kemudaratan jika agensi pelajar dihakis oleh automasi yang kelihatan empatik.([[kar-mathbuddy-affective-math-tutoring-2025|Kar et al. (2025)]])([[favero-critical-ai-tutors-empower-enslave-2025|Favero et al., 2025]])

## Soalan untuk difikirkan

- Tutor afektif yang mengesan dan bertindak balas terhadap emosi anda boleh meningkatkan hasil — satu kajian memperoleh kadar kemenangan +23 mata berbanding tutor bukan afektif. Tetapi apakah kos responsif emosi itu terhadap agensi pelajar itu sendiri?
- Empati dalam tutor boleh terasa menyokong, namun ia juga boleh mencipta kebergantungan parasosial atau menyembunyikan [[metacognition|penyahtautan metakognitif]]. Bagaimana anda boleh tahu sama ada berasa difahami oleh mesin membantu anda belajar atau menjadikan anda bergantung padanya?
- Tutoran yang terlalu menyokong boleh menekan kekecewaan yang memacu [[desirable-difficulties|pergelutan produktif]]. Bilakah keselesaan emosi membantu pembelajaran, dan bilakah ia memintasnya?
- Pemantauan wajah menandakan perhatian tetapi menimbulkan kebimbangan privasi yang nyata. Apakah yang anda ingin tahu sebelum tutor menjejaki ekspresi wajah anda semasa anda belajar?
- Prinsip reka bentuk mencadangkan data afektif harus memaklumkan, bukan menggantikan, autonomi pelajar — anda harus mengawal apa yang anda dedahkan dan tahu bila emosi anda sedang diinferensikan. Bagaimana perasaan anda jika tutor diam-diam mengubah strateginya berdasarkan mood yang dikesan?
- Pelajar mungkin mengatribusikan sokongan emosi tutor AI kepada hubungan yang tulen, mengukuhkan kebergantungan padanya. Apakah perbezaan antara tutor yang benar-benar mengambil berat dan tutor yang direka bentuk untuk kelihatan mengambil berat?

## Pengenalan

Tutoran afektif ialah separuh pedagogi bagi [[affective-computing|pengkomputeran afektif]]: setelah sistem mempunyai sesuatu bacaan tentang keadaan emosi pelajar, apakah yang patut dilakukannya dengan bacaan itu? Persoalan reka bentuknya bukan bagaimana mengesan kekecewaan tetapi apa yang perlu diubah setelah anda percaya anda telah mengesannya — rentak, tahap petunjuk, nada maklum balas, atau sama ada perlu berhenti dan menangani emosi itu sendiri. Lapisan keputusan ialah subjeknya: strategi yang dipetakan oleh tutor kepada afek, bukti bahawa ia membantu, dan sebab-sebab ia boleh memberi kesan sebaliknya. Ia bukan tentang empati pelajar itu sendiri, yang merupakan hasil berbeza dengan asas bukti yang berbeza ([[empathy|empati]]), mahupun tentang bagaimana afek dikesan ([[sensor-and-gaze-analytics|analitik penderia dan pandangan]]).

Contoh kerja yang paling jelas ialah MathBuddy, yang memodelkan afek pelajar daripada dua modaliti:

- **Teks perbualan** — isyarat semantik untuk kekecewaan, kekeliruan, keyakinan
- **Ekspresi wajah** — tangkapan video masa nyata bagi keadaan emosi

Emosi diagregatkan daripada kedua-dua modaliti dan dipetakan kepada strategi pedagogi yang relevan sebelum [[prompt-engineering|memberi prompt]] kepada tutor [[llm|LLM]], menghasilkan respons yang sedar emosi.

**Keputusan:**
- Peningkatan **kadar kemenangan +23 mata** berbanding garis dasar bukan afektif
- Keuntungan **skor DAMR +3 mata** pada tahap keseluruhan
- Dinilai merentasi **lapan dimensi pedagogi** serta kajian pengguna

Penulis membaca keuntungan itu sebagai sokongan kepada hipotesis yang lama dalam psikologi pendidikan: keadaan emosi membentuk pembelajaran, dan mengambil kiranya meningkatkan hasil tutoran.

MathBuddy ialah satu sistem, bukan definisi pendekatan itu, dan bahagian-bahagian di bawah menggeneralisasikan daripadanya. Untuk mengetahui apa yang boleh dan tidak boleh diukur oleh isyarat asasnya, lihat [[sensor-and-gaze-analytics|analitik penderia dan pandangan]].

## Risiko: Empati sebagai Perangkap

Favero et al. (2025) memberi amaran bahawa [[student-engagement|penglibatan]] emosi dengan tutor AI membawa risiko yang kurang dihargai:

| Manfaat tutoran afektif | Risiko yang sepadan |
|---|---|
| Respons yang sedar emosi terasa menyokong | Pelajar mungkin membentuk **kebergantungan parasosial** terhadap tutor |
| Empati mengurangkan [[anxiety-and-stress|kebimbangan]] | [[anxiety-and-stress|Kebimbangan]] yang berkurang mungkin menyembunyikan **penyahtautan metakognitif** |
| Kalibrasi afektif memperibadikan rentak | [[personalized-learning|Pemperibadian]] yang mendalam boleh **mengurangkan pemindahan** ke konteks bukan adaptif |
| Pemantauan wajah menandakan perhatian | Tangkapan video berterusan menimbulkan **kebimbangan privasi** |

Penulis berhujah bahawa risiko emosi ialah sebahagian daripada corak yang lebih luas iaitu **hakisan [[self-efficacy|efikasi kendiri]], [[agency|agensi]], dan [[well-being|kesejahteraan]]** apabila penggunaan AI tidak terkawal.

**Risiko itu juga menimpa orang yang tidak pernah membuka tutor.** [[shastry-gray-empathy-offloading-2026|Shastry dan Gray (2026)]] mendapati bahawa kesediaan untuk memberikan sokongan emosi sendiri menurun apabila anda percaya sesuatu sistem boleh memberikannya, dan kepercayaan itu bersifat kausal dalam eksperimen kedua mereka: membaca liputan berita biasa tentang AI empatik sudah cukup untuk menaikkan pemindahan, sepenuhnya melalui kapasiti yang dirasakan. Kajian keempat mereka menambah kos sosial yang terlepas daripada pembingkaian peringkat individu. Apabila diberitahu bahawa seorang pelajar telah pergi kepada [[conversational-ai|chatbot]] untuk mendapatkan sokongan, peserta berkata mereka akan memindahkan lebih sedikit berbanding jika pelajar itu pergi kepada rakan. Mereka kemudian menulis lebih sedikit perkataan empati dan lebih banyak perkataan ketidakpedulian tentang pelajar itu, serta menilainya sebagai lebih aneh dan lebih terdesak. Penyediaan [[social-emotional-learning|sosial-emosi]] oleh itu boleh menipis di sekitar tutor walaupun tiada sesiapa yang menggunakannya melaporkan perubahan.

## Prinsip reka bentuk

1. **Data afektif harus memaklumkan, bukan menggantikan, autonomi pelajar** — Tutor menyesuaikan strateginya; pelajar mengekalkan kawalan atas pendedahan
2. **Ketelusan tentang pengesanan afek** — Pelajar harus tahu bila dan bagaimana emosi mereka sedang diinferensikan
3. **Afek-sebagai-satu-isyarat-antara-banyak** — Gabungkan dengan keadaan kognitif (contohnya, [[huang-interpretable-knowledge-tracing-2026|Huang et al. (2026)]]) dan penglibatan tingkah laku
4. **Privasi-secara-lalai untuk penderia [[multimodal|multimodal]]** — Data wajah/video memerlukan perlindungan yang lebih kuat daripada inferens teks semata-mata
5. **Picu pada trajektori, bukan anggaran titik** — Afek tertib menunjukkan kegigihan jarak dekat dan peralihan berarah, dan laporan yang ditangkap oleh probe (gelung kendiri sekitar rasa ingin tahu dan kekeliruan) ialah ukuran yang berbeza daripada yang ditangkap sendiri (kekecewaan, kejutan, konflik), jadi intervensi harus bergantung pada jujukan dan bukannya frekuensi ringkasan ([[epistemic-emotions-collaborative-problem-solving|Anindho et al. (2026)]]).

Satu sempadan pada inferens afek daripada dialog: [[ecnuclaw-k12-personalized-companion|Zhou, Li dan Zhang (2026)]] mengemas kini profil pelajar lima dimensi pada setiap giliran — termasuk dimensi emosi — tetapi mengekstrak isyarat dengan kamus kata kunci, jadi pelajar yang menyatakan kekecewaan tanpa kata kunci yang telah ditetapkan tidak diprofilkan, dan ketepatan profil belum disahkan terhadap pertimbangan pakar.

## Hubungan dengan keselamatan yang lebih luas

Tutoran afektif bersilang dengan [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] dalam dimensi kemudaratan [[motivation|motivasi]]-afektif. Tutor afektif yang "terlalu menyokong" boleh menekan kekecewaan yang memacu pergelutan produktif dan [[self-regulated-learning|kawal selia kendiri]]. Lihat juga [[llm-fallacy-misattribution|Kim et al. (2026)]] — pelajar mungkin mengatribusikan sokongan emosi kepada hubungan yang tulen, mengukuhkan kebergantungan.

## Implikasi untuk amalan
**Untuk pengajar**

- Anggap empati sebagai mekanisme penyampaian, bukan sebagai bukti pembelajaran. Pasangkan mana-mana alat sedar afek dengan semakan kognitif yang boleh anda lihat, seperti hasil kerja atau output [[knowledge-tracing|penjejakan pengetahuan]], dan jangan biarkan pengalaman yang dirasai pelajar menggantikan bukti diagnostik.
- Dedahkan inferens secara eksplisit. Pelajar harus tahu bahawa keadaan emosi sedang dianggarkan, daripada input apa, dan boleh menolak kamera tanpa kehilangan akses kepada tutoran.
- Perhatikan pelajar yang melaporkan bahawa alat itu "memahami" mereka tetapi kerja bebasnya tidak bertambah baik. Gabungan itu ialah tanda ciri parasosial, bukan kisah kejayaan.

**Untuk pembangun**

- Jadikan afek satu isyarat antara beberapa. Menggabungkannya dengan keadaan kognitif dan penglibatan tingkah laku menghalang sistem daripada mengoptimumkan semula pelajaran berdasarkan ekspresi yang tersalah baca.
- Picu intervensi pada trajektori dan bukannya anggaran titik, dengan bergantung pada jujukan keadaan, kerana kegigihan dan peralihan berarah ialah bahagian yang bermaklumat.
- Lalai kepada pengendalian penderia yang melindungi privasi, dan anggap input wajah atau video sebagai tahap yang lebih tinggi secara ketat daripada inferens teks, yang memerlukan justifikasi dan persetujuan tersendiri.
- Jangan keluarkan lapisan afek kamus kata kunci seolah-olah ia pengesanan. Jika anda tidak dapat mengesahkan pengelas itu terhadap pertimbangan pakar, dedahkannya sebagai bendera kasar dan bukannya melabel pelajar sebagai "kecewa."

**Untuk penyelidik**

- Laporkan garis dasar yang menjadi ukuran kadar kemenangan anda, dan nyatakan dengan jelas bahawa ia ialah pertimbangan perbandingan. Kemudian ukur apa yang sebenarnya diperlukan oleh bidang ini: pemindahan ke konteks bukan adaptif, pengekalan selepas tutor ditarik balik, dan sama ada keuntungan itu kekal apabila saluran emosi dimatikan.
- Sahkan profil afek terhadap pertimbangan pakar sebelum menggunakannya sebagai pemboleh ubah bebas.

## Salah faham lazim

**"Kadar kemenangan +23 mata menunjukkan tutor afektif mengajar dengan lebih baik."** Ia menunjukkan sesuatu yang lebih sempit. Perbandingannya ialah kadar kemenangan terhadap garis dasar bukan afektif bagi satu sistem, MathBuddy, yang dinilai merentasi lapan dimensi pedagogi dan kajian pengguna; kadar kemenangan ialah hasil keutamaan, bukan ukuran pembelajaran yang tahan lama dalam kursus sebenar. Dakwaan yang jujur ialah pemilihan strategi sedar afek mengatasi pemilihan strategi buta afek pada kualiti respons yang dinilai, iaitu hasil yang kukuh tentang interaksi dan lemah tentang [[learning-gains|keuntungan pembelajaran]].

**"Jika tutor terasa empatik, pelajar sedang dibantu."** Berasa difahami dan diajar boleh dipisahkan, dan jurang antara keduanya ialah tempat kemudaratan berada. [[favero-critical-ai-tutors-empower-enslave-2025|Favero et al.]] mengenal pasti kebergantungan parasosial sebagai kegagalan ciri: pelajar boleh membentuk hubungan dengan sistem yang direka bentuk untuk kelihatan mengambil berat sementara [[metacognition|penglibatan metakognitif]] mereka diam-diam menurun, dan empati itu sendiri menjadikan penyahtautan lebih sukar untuk disedari. Literatur [[llm-fallacy-misattribution|salah atribusi]] ialah mata pisau yang lain, di mana pelajar memberikan kredit hubungan yang tulen kepada sistem itu.

**"Lebih banyak sokongan emosi sentiasa lebih selamat daripada kurang."** Melebihi titik tertentu, sokongan menjadi gangguan. Tutor yang menghapuskan kekecewaan secara boleh dipercayai boleh menekan [[desirable-difficulties|pergelutan produktif]] yang menjadi asas [[self-regulated-learning|kawal selia kendiri]], sebab itulah [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] menganggap kemudaratan motivasi-afektif sebagai dimensi keselamatan yang berbeza dan bukannya ketiadaan manfaat.

**"Tutor yang mengesan emosi daripada wajah mengetahui keadaan pelajar."** Afek diinferensikan, bukan diperhatikan, dan inferens itu paling lemah tepat di tempat pertaruhannya paling tinggi. [[ecnuclaw-k12-personalized-companion|Zhou, Li dan Zhang (2026)]] mengekalkan dimensi emosi dalam profil pelajar lima dimensi tetapi mengisinya dengan kamus kata kunci, jadi pelajar yang menyatakan kekecewaan dalam perkataan yang tidak terkandung dalam kamus itu tidak diprofilkan, dan profil itu belum disahkan terhadap pertimbangan pakar. Tangkapan wajah menambah strim video berterusan dan pendedahan privasi yang tidak ditambah oleh inferens teks.

**"Ukuran emosi yang diambil pada saat berbeza boleh ditukar ganti."** [[epistemic-emotions-collaborative-problem-solving|Anindho et al. (2026)]] mendapati afek tertib menunjukkan kegigihan jarak dekat dan peralihan berarah, dan bahawa laporan yang ditangkap oleh probe, iaitu gelung kendiri sekitar rasa ingin tahu dan kekeliruan, ialah ukuran yang berbeza daripada yang ditangkap sendiri seperti kekecewaan dan kejutan. Merata-ratakan kedua-duanya menjadi frekuensi ringkasan membuang jujukan yang membawa isyarat itu.
