---
title: Belajar dengan Mengajar
created: "2026-12-14T13:17:45-05:00"
updated: "2026-12-14T13:17:45-05:00"
translation_of: "concepts/learning-by-teaching"
source_updated: "2026-12-08T14:58:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
pedagogy: [active-learning, learning-by-teaching, scaffolding, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
assessment: [feedback]
discipline: [cs education]
confidence: high
connected_concepts: [pedagogical-patterns, generative-ai, active-learning, constructivist, scaffolding, self-regulated-learning, metacognition, desirable-difficulties, cognitive-offloading, cs-education, collaborative-learning, intelligent-tutoring, pedagogical-agent, pedagogy]
connected_articles: [chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, prompting-teachability-novice-personas-lbt-2026, socrates-students-instructors-llms-lbt-2025, teaching-ai-vocabulary-lbt-llms-2026, knowloop-confusion-to-consolidation-2026, simulating-novice-students-machine-unlearning-2026, simulating-students-java-programming-errors-llms, knowledge-building-tutor-learning-2026, jin-neurodivergent-teachers-llm-robot-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Belajar dengan mengajar (LbT)** — kerangka pengajaran, berasaskan kesan protégé, di mana pelajar mendalami kefahaman mereka dengan menerangkan bahan kepada rakan sebaya, anak didik atau ejen. Beberapa dekad kerja dalam LbT dan tutoran rakan sebaya menunjukkan bahawa menerangkan konsep, menjangka salah faham dan bertindak balas terhadap soalan mengukuhkan kefahaman dan menyokong pemindahan. Dalam era AI, **ejen yang boleh diajar** — dan semakin banyak **LLM yang dikonfigurasikan sebagai anak didik novis** — mengoperasionalkan LbT secara besar-besaran, meletakkan pelajar sebagai pengajar yang mesti menerangkan, membetulkan dan mengisi jurang.

## Soalan untuk difikirkan

- Ingat semula saat anda benar-benar memahami sesuatu hanya selepas menerangkannya kepada orang lain. Apakah yang berlaku secara mental — dan mengapa anda fikir mengajar menghasilkan kefahaman yang lebih mendalam daripada belajar bersendirian?
- Pandangan lazim ialah mengajar adalah untuk pakar, dan novis tidak mempunyai apa-apa untuk ditawarkan. Namun 'belajar dengan mengajar' bertumpu pada premis yang bertentangan: bersedia untuk mengajar memaksa anda menyusun pengetahuan dan mencari jurang anda sendiri. Bagaimanakah itu merangka semula siapa yang mendapat manfaat daripada mengajar?
- 'Ejen yang boleh diajar' ialah perisian yang diajar oleh pelajar sebagai sebahagian daripada pembelajaran. Dengan LLM, anda boleh mengkonfigurasi chatbot sebagai anak didik novis yang boleh tersilap yang bertanyakan soalan dan membuat kesilapan. Apakah yang perlu anda reka bentuk ke dalam anak didik sedemikian supaya ia benar-benar memperbaiki pembelajaran dan bukan sekadar berbual?
- Satu cabaran ialah 'kejuruteraan kebolehtersilapan': model AI dilatih untuk memberikan jawapan yang pakar dan fasih, iaitu bertentangan dengan novis yang bergelut yang dikehendaki oleh paradigma belajar dengan mengajar. Mengapakah anak didik yang mudah tersilap mungkin lebih berkesan untuk pembelajaran daripada anak didik yang betul?
- Ejen yang boleh diajar berasaskan ChatGPT memperbaiki pembelajaran tetapi kecenderungannya menjana kod yang betul mengehadkan latihan pembetulan ralat. Bagaimanakah alat yang sentiasa memberikan jawapan yang betul sebenarnya boleh merugikan pelajar yang perlu berlatih mengenal pasti dan membaiki kesilapan?
- Jika anda perlu mereka bentuk aktiviti belajar dengan mengajar untuk kelas anda sendiri, apakah yang akan menjadikan tugasan mengajar itu cukup *berimpak* sehingga pelajar memberi usaha sebenar dan bukannya menyalin-tampal jawapan?

## Pengenalan

Belajar dengan mengajar ialah penemuan, biasanya dikaitkan dengan kesan protégé, bahawa bersedia untuk mengajar — dan benar-benar menerangkan kepada orang lain atau kepada ejen yang boleh diajar — menghasilkan pemprosesan yang lebih mendalam daripada belajar bersendirian. Tuntutan mengajar memaksa pelajar menyusun pengetahuan, menjangka [[misconceptions|salah faham]] dan menjana penjelasan, yang menyingkap jurang dalam kefahaman mereka sendiri dan mengukuhkan [[metacognition|metakognisi]]. AI memasuki idea ini dari kedua-dua arah: [[intelligent-tutoring|sistem tutoran]] dan ejen yang boleh diajar boleh memainkan peranan pelajar, manakala literatur yang berkembang menanyakan apa yang berlaku kepada pembelajaran apabila mesin, dan bukan pelajar, membekalkan penjelasan ([[generative-ai|AI generatif]], [[cs-education|pendidikan CS]]).

## Kesan protégé

Belajar dengan mengajar bertumpu pada penemuan bahawa bersedia untuk mengajar dan benar-benar menerangkan kepada orang lain menghasilkan pemprosesan yang lebih mendalam daripada belajar bersendirian. Tuntutan mengajar — menyatakan idea, menjangka salah faham dan menjawab soalan — memaksa pelajar menyusun pengetahuan, mengenal pasti jurang dalam kefahaman mereka sendiri, dan menjana penjelasan yang menyokong pengekalan serta pemindahan. Manfaat paling jelas kelihatan dalam konteks [[collaborative-learning|pembelajaran kolaboratif]] dan dalam domain berstruktur baik yang menyokong ejen yang boleh diajar (contohnya, Betty's Brain). Kesan protégé menamakan mekanismenya: pelajar mengerahkan lebih banyak usaha dan merenung lebih mendalam apabila mereka berasa bertanggungjawab untuk mengajar sesuatu, jadi mereka menjelaskan [[misconceptions|salah faham]] dan mengisi jurang melalui penjelasan dan [[metacognition|metakognisi]].

## Ejen yang boleh diajar: daripada berasaskan peraturan kepada perbualan

**Ejen yang boleh diajar** ialah sistem perisian yang melaluinya belajar dengan mengajar dioperasionalkan — pelajar mengajar sistem sebagai sebahagian daripada pembelajaran. Ejen yang boleh diajar tradisional ialah sistem berasaskan peraturan atau perolehan semula yang hanya boleh bertindak balas terhadap arahan terhad; had utama mereka ialah ketidakupayaan untuk melibatkan diri dalam dialog bahasa semula jadi. [[llm|Model bahasa besar]] mengubah ini: ia boleh mengguna pakai peranan secara fleksibel melalui [[prompt-engineering|pemberian prompt]] — termasuk peranan "anak didik" yang bertanyakan soalan atau membuat kesilapan — dan melibatkan diri dalam dialog terbuka, membolehkan LbT dalam domain yang kurang berstruktur (penulisan, perbendaharaan kata) daripada yang mungkin sebelum ini.

Bukti menjejaki peralihan ini kepada **ejen yang boleh diajar berasaskan LLM yang bersifat perbualan**:

- **ChatGPT sebagai ejen yang boleh diajar** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen et al.]]) menyokong LbT dalam pengaturcaraan, memperbaiki keuntungan pengetahuan, keupayaan pengaturcaraan dan [[self-regulated-learning|pembelajaran kawal selia kendiri]] — walaupun kecenderungannya menjana kod yang betul mengehadkan latihan pembetulan ralat.
- **Explique secara besar-besaran** ([[explique-teachable-agent-algorithms-546-students-2026|Wang et al.]]) menggunakan ejen yang boleh diajar AI (Algorithm Apprentice) dengan 546 pelajar sepanjang semester 11 minggu dan mendapati bahawa dialog berorientasikan penjelasan meramalkan lebih sedikit penyerahan kuiz yang salah, manakala penggunaan semula kandungan luaran meramalkan lebih banyak.
- **Pengajaran perbendaharaan kata** ([[teaching-ai-vocabulary-lbt-llms-2026|Uchida et al.]]) menggunakan LLM sebagai pelajar untuk menjana soalan dinamik, memperbaiki pengekalan pada 3 dan 7 hari.

## Kejuruteraan kebolehtersilapan: LLM sebagai anak didik novis

Cabaran reka bentuk utama bagi ejen yang boleh diajar berasaskan LLM ialah LLM dilatih untuk menghasilkan respons aras pakar yang fasih secara lalai — bertentangan dengan novis yang boleh tersilap yang dikehendaki oleh paradigma LbT. Menjadikan LLM anak didik yang baik memerlukan **kejuruteraan kebolehtersilapan**:

- **Ralat yang dijana boleh lulus sebagai autentik.** Dalam satu kajian anotasi terbuta, pakar salah mengelaskan 164 daripada 196 (83.7%) penyerahan Java yang dijana LLM sebagai tulisan manusia, jadi anak didik boleh membekalkan pepijat realistik untuk dinyahpepijat dan bukan hanya kod yang betul ([[simulating-students-java-programming-errors-llms|Keramati et al. (2026)]]).

- **[[prompting-teachability-novice-personas-lbt-2026|Memberi prompt untuk kebolehdidikan]]** (Miller & Bosch) mendapati bahawa prompt berasaskan kekangan yang secara eksplisit memaksa penghasilan ralat (contohnya, "jawab dengan salah" atau "dapatkan 2–3 salah") menjana tingkah laku seperti novis jauh lebih boleh dipercayai daripada prompt berasaskan persona, salah faham atau ketidakpastian.
- **[[socrates-students-instructors-llms-lbt-2025|Jurang pengetahuan yang direkayasa]]** (Yang et al.) mereka bentuk masalah yang tidak dapat diselesaikan LLM tanpa pengetahuan yang hanya dimiliki pelajar, menjadikan pengajaran satu keperluan dan menangani kebergantungan berlebihan pasif dalam penggunaan LLM-sebagai-tutor.
- **Kekangan perantis Explique** (Wang et al.) mengarahkan anak didik untuk (a) kekal sebagai novis, (b) terus meminta penjelasan sehingga penerangan pelajar itu tepat, dan (c) tidak pernah mendedahkan penjelasan sasaran — dan untuk *menolak* pelajar yang cuba membalikkan peranan dan meminta anak didik menerangkan semula.
- **Penyahpelajaran sebagai laluan aras pemberat kepada kebolehtersilapan.** Penyahpelajaran mesin menekan 16 komponen pengetahuan bersasar dalam Mistral-7B, menjatuhkan ketepatan daripada kira-kira 0.75 pada nisbah lupakan 10% kepada di bawah 0.5 pada 40% manakala model asas kekal hampir 0.85. Pengetahuan yang ditekan itu kembali melalui pembelajaran semula berselia dan dialog berpandukan jurulatih, jadi aras pengetahuan anak didik ialah satu dail dan bukannya satu penegasan ([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin, 2026]]).

- **Penyeliaan sebagai tugasan anak didik.** Dalam satu kes reka bentuk dua kursus, pelajar mengupah, memperkenalkan dan melatih pembantu tujuan umum, kemudian mendokumentasikan apa yang silap; pengajar melaporkan bahawa menerangkan konvensyen kepada alat itu menjelaskan konvensyen tersebut kepada pelajar ([[rodak-braddock-hire-ai-personal-assistants-2025|Rodak & Braddock, 2025]]).

## Penyoalan, pengawalan kendiri dan pembelajaran aktif

Dua lagi afordans berulang merentas bukti:

- **Soalan mengenal pasti jurang pengetahuan.** Sistem LbT menggunakan soalan yang dijana pelajar untuk menyingkap jurang dan mengukuhkan kefahaman, dan [[teaching-ai-vocabulary-lbt-llms-2026|soalan yang dijana LLM]] menggantikan penjana berasaskan templat yang tegar.
- **Pengajaran semula menyingkap apa yang terlepas oleh penjelasan.** Dalam sistem semakan selepas kuliah dengan 22 peserta, pengajaran semula reflektif oleh ejen Rakan Sebaya secara konsisten menyingkap jurang antara apa yang pelajar percaya mereka faham dan apa yang dapat mereka utarakan, yang tidak didedahkan oleh penjelasan berasaskan kuliah sahaja ([[knowloop-confusion-to-consolidation-2026|Fang & Reidsma (2026)]]).
- **LbT [[scaffolding|merancah]] [[regulation|pengawalan]] kendiri.** Mengajar [[conversational-ai|ejen perbualan]] memupuk [[self-efficacy|efikasi kendiri]] dan pelaksanaan strategi pembelajaran kawal selia kendiri, dan menghubungkan LbT dengan [[desirable-difficulties|kesukaran yang diingini]] — tindakan berusaha menerangkan dan membetulkan itu sendiri ialah perjuangan produktif yang akan dihapuskan oleh penghapusan geseran AI.
- **Apa yang meramalkan pembelajaran tutor ialah pembinaan pengetahuan, bukan [[prior-knowledge|pengetahuan sedia ada]].** Merentas 23 tutor sekolah menengah, bahagian respons yang membina pengetahuan dan bukannya mengulanginya meramalkan skor ujian pasca konsep (β = .138, p < 0.05) manakala skor ujian terdahulu tidak meramalkan siapa yang menghasilkannya, dan tutor yang berpengetahuan sedia ada rendah tetapi membina pengetahuan menamatkan dengan setara dengan rakan yang berpengetahuan tinggi ([[knowledge-building-tutor-learning-2026|Ameen et al., 2026]]).

## Mengapa ia penting dalam pendidikan AI

Belajar dengan mengajar ialah alternatif konstruktif dan [[active-learning|pembelajaran aktif]] kepada corak LLM-sebagai-tutor yang dominan. Jika tutor memberikan jawapan (dan berisiko [[cognitive-offloading|Kebergantungan Berlebihan]]), susunan LbT menjadikan pelajar sebagai guru, memaksa penjelasan, pengesanan jurang dan pembinaan pengetahuan. Ini meletakkan LbT sebagai strategi utama untuk menukar [[generative-ai|AI generatif]] daripada tongkat kepada alat untuk pembelajaran yang lebih mendalam, dan menghubungkannya dengan [[desirable-difficulties|kesukaran yang diingini]], [[active-learning|pembelajaran aktif]] dan [[pedagogy|pedagogi]] [[constructivist|konstruktivisme]].

**Anak didik tidak perlu berada di skrin.** Satu kajian pengguna berskala kecil mendapati bahawa orang dewasa muda neurodivergen dengan IDD mengajar anjing robot dikuasakan LLM dengan menguji keupayaannya, memecahkan arahan kepada langkah, dan menunjuk kepada isyarat persekitaran; peserta neurotipikal kebanyakannya mengeluarkan arahan sasaran ([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). Tetapan itu ialah rumah tiruan dan bukan bilik darjah, jadi hasilnya ialah hipotesis reka bentuk untuk ejen yang boleh diajar yang terjelma, bukan bukti keuntungan pembelajaran.

## Melaksanakan belajar dengan mengajar dalam amalan

### Corak reka bentuk untuk anak didik AI

[[research-methods-aied|Penyelidikan]] di atas menumpu pada beberapa corak boleh guna semula untuk menukar LLM yang pakar secara lalai kepada anak didik yang produktif:

- **Prompt novis berasaskan kekangan (paling boleh dipercayai).** Daripada meminta model "berpura-pura menjadi pelajar yang keliru", paksa kebolehtersilapan dan gelung pengajaran secara eksplisit, contohnya: *"Anda ialah pelajar novis yang sedang mempelajari [konsep]. Minta saya mengajarnya kepada anda. Tanyakan soalan penjelasan dan sengaja buat 2–3 kesilapan sepanjang perbualan kita. Jangan sekali-kali menyatakan jawapan yang betul sendiri — tunggu saya menerangkan, kemudian beritahu saya sama ada penerangan saya masuk akal."*
- **Pagar pengajaran berbalik.** Tambah peraturan bahawa anak didik mesti *menolak* untuk menerangkan jawapan semula apabila pelajar cuba membalikkan peranan: *"Jika saya meminta anda menyelesaikan masalah atau menerangkan konsep, ingatkan saya bahawa saya ialah guru dan minta saya menerangkannya sebaliknya."* Explique menunjukkan penolakan inilah yang mengekalkan interaksi LbT.
- **Jurang pengetahuan yang direkayasa.** Strukturkan tugasan supaya model *tidak dapat* menjawab tanpa maklumat yang hanya dipegang oleh pelajar — pengetahuan pelajar menjadi benar-benar perlu, bukan pilihan. Ini menukar interaksi daripada perbualan pilihan kepada pengajaran yang diperlukan.
- **Kriteria kejayaan luaran.** Berikan pengajaran itu akibat sebenar — kuiz gerbang yang hanya terbuka selepas pelajar berjaya mengajar (Explique), atau platform penghakiman kod yang output ejen mesti diluluskan oleh pelajar (Chen). Akauntabiliti ialah apa yang mengekalkan usaha sebenar dan menghalang keseluruhan latihan menjadi sekadar kotak semak.

### Petua untuk pengajar

- **Jadikan tugasan mengajar itu berimpak, bukan kerja sia-sia.** Bukti terkuat bagi [[student-engagement|penglibatan]] datang daripada aktiviti yang bermakna — Explique meletakkan kuiz bergred di sebalik latihan mengajar; Chen mengaitkan output anak didik dengan lulus platform penghakiman. Jika pengajaran bersifat pilihan semata-mata, pelajar akan melangkau bahagian sukar secara rasional.
- **Berikan pelajar protokol pengajaran, bukan sekadar tetingkap sembang.** Rancah interaksi dengan struktur — "terangkan konsep → berikan contoh konkrit → jawab soalan anak didik → semak kefahaman" — supaya dialog terbuka menjadi urutan pengajaran yang disengajakan dan bukannya perbualan tanpa hala tuju.
- **Tangani pembuangan kandungan secara langsung.** Explique mendapati bahawa salin-tampal langsung kandungan luaran meningkat daripada di bawah 15% kepada 30–35% interaksi menjelang akhir semester. Beritahu pelajar mengapa menampal menjejaskan tujuan, dan pertimbangkan langkah akauntabiliti (contohnya, "terangkan salah faham ejen itu dengan kata-kata anda sendiri").
- **Pasangkan LbT dengan latihan nyahpepijat.** Kerana AI menulis kod yang betul, pelajar mungkin kehilangan latihan pembetulan ralat. Sengaja minta anak didik *tersalah melaksanakan* sesuatu, atau ikuti sesi pengajaran dengan tugasan mencari pepijat, supaya penyahpepijatan kekal dalam gelung.
- **Perhatikan kecerunan usaha.** Jangkakan kebaharuan memudar; rancang untuk memvariasikan konsep sasaran, menambah cabaran, atau memutar gilir pelajar yang memegang [[teacher-role|peranan mengajar]] untuk mengekalkan usaha kognitif sepanjang semester.

### Petua untuk pembangun

- **Utamakan kekangan keras berbanding persona semata-mata.** Memberi prompt untuk "ketidakpastian" atau "persona pelajar" tidak boleh dipercayai; paksa ralat dan gelung penjelasan secara eksplisit. (Lihat [[prompting-teachability-novice-personas-lbt-2026|Miller et al. (2026)]].)
- **Bina kriteria penyelesaian.** Takrifkan *bila pelajar telah menerangkan dengan cukup* (Explique menggunakan fungsi alat LLM yang dikunci kepada objektif pembelajaran konsep itu) supaya interaksi berakhir pada kefahaman, bukan pada had masa atau bilangan giliran tetap.
- **Log dan kodkan dialog itu.** Explique menggunakan pengesanan perkataan seminit serta pengekodan semantik LLM untuk mengelaskan interaksi sebagai Terperinci / Minimum / Penggunaan Kandungan Luaran — isyarat itulah cara anda mengesan pengelakan dan penglibatan yang menurun sebelum ia menjadi masalah.
- **Berikan pengajar papan pemuka.** Kadar penyelesaian dan corak [[qualitative-research|kualitatif]] dalam interaksi pengajaran membolehkan manusia campur tangan apabila usaha menurun (pengajar Explique memantau tepat perkara ini).

### Implikasi dan soalan terbuka

- **LbT ialah penawar berskala kepada kebergantungan berlebihan AI** — ia membalikkan peranan tutor/pelajar dan mengekalkan pelajar aktif secara kognitif, yang lebih penting apabila AI menjadi lebih fasih dan lebih "membantu".
- **Kebolehtersilapan ialah ciri, bukan pepijat.** Anak didik yang *terlalu* betul menghapuskan pembetulan ralat dan pengesanan jurang yang menjadikan LbT berkesan; reka bentuk untuk perjuangan produktif dan bukannya menentangnya.
- **Soalan terbuka masih kekal:** Bagaimanakah interaksi LbT bertahan melebihi satu semester apabila kebaharuan benar-benar memudar? Adakah LbT dipindahkan kepada domain bukan CS yang kurang berstruktur pada skala yang sama? Bolehkah pengekodan dialog automatik menjadi pemantau penglibatan masa nyata yang praktikal untuk pengajar? Dan bagaimanakah kita mengekalkan peranan mengajar itu bermakna untuk *setiap* pelajar dan bukannya segelintir yang bermotivasi?

## Salah faham lazim

**"Mana-mana anak didik pun berkesan, kerana manfaatnya terletak pada menerangkan."** Manfaat itu bergantung pada respons anak didik yang bermaklumat. Anak didik yang sudah memahami segala-galanya tidak memberikan jurang untuk dikesan oleh tutor, sebab itulah menjadikan LLM anak didik yang baik memerlukan **kejuruteraan kebolehtersilapan** — ralat dan kekeliruan yang direka bentuk yang mesti didiagnosis dan dibetulkan oleh pelajar-guru. Kesan protégé datang daripada kejahilan anak didik, jadi anak didik yang cekap menghapuskan mekanisme itu.

**"Ralat yang dijana sudah cukup baik kerana ia salah."** Hanya jika ia munasabah. Dalam satu kajian anotasi terbuta, pakar **salah mengelaskan 164 daripada 196 (83.7%) penyerahan Java yang dijana LLM sebagai kerja pelajar yang autentik** — yang serentak menjadi bukti bahawa ralat itu realistik dan amaran bahawa anak didik boleh tersilap dengan cara yang mengajar diagnosis yang salah.

**"Meminta LLM berpura-pura keliru ialah prompt remeh."** Ia ialah masalah reka bentuk, kerana kebolehtersilapan mesti dikalibrasi kepada konsep yang diajar dan kepada model semasa pelajar-tutor. Ralat rawak menghasilkan latihan penyahpepijatan; ralat yang mencerminkan salah faham munasabah yang khusus menghasilkan penstrukturan semula konsep, dan hanya yang kedua ialah sasaran pedagogi.

**"Belajar dengan mengajar ialah aktiviti yang lebih lembut daripada diajar."** Ia lebih mencabar. Bersedia untuk mengajar memaksa penyusunan pengetahuan dan penemuan jurang sendiri, sebab itulah pendekatan ini menyingkap salah faham yang disembunyikan oleh penerimaan pasif — kesukaran itu ialah mekanismenya dan bukannya kos yang perlu diminimumkan.
