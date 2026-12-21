---
title: Pagar Keselamatan
created: "2026-12-14T12:55:03-05:00"
updated: "2026-12-14T12:55:03-05:00"
translation_of: "concepts/guardrails"
source_updated: "2026-12-13T08:12:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pagar keselamatan** ialah mekanisme reka bentuk, kekangan dan titik intervensi eksplisit yang memastikan sesuatu sistem [[ai-education|pendidikan AI]] kekal dalam tingkah laku yang selamat dari segi pedagogi — *bagaimana* yang mengoperasionalkan *matlamat* [[pedagogical-safety|keselamatan pedagogi]]. Ia merupakan perbezaan antara [[conversational-ai|chatbot]] tujuan umum yang mentah dengan alat tutoran yang memelihara pembelajaran secara boleh diharap. Pagar keselamatan bukan satu ciri tunggal tetapi satu set kawalan berlapis yang merangkumi reka bentuk prompt, pembumian pengetahuan, pembentukan ganjaran, jaminan kualiti penggunaan dan pengauditan berterusan.

## Soalan untuk difikirkan

- Tutor yang tidak memberikan jawapan salah masih boleh memudaratkan pembelajaran secara senyap. Apakah jenis kegagalan 'senyap' yang mungkin terlepas daripada semakan ketoksikan tetapi masih menjejaskan berapa banyak yang sebenarnya dipelajari pelajar?
- Dalam satu eksperimen lapangan, [[intelligent-tutoring|tutor AI]] tanpa pagar menaikkan prestasi latihan tetapi mengurangkan skor peperiksaan tanpa bantuan kemudiannya, manakala versi 'petunjuk bukan jawapan' menghapuskan kemudaratan itu. Mengapakah membuat pelajar berprestasi lebih baik pada saat itu boleh menyebabkan mereka belajar lebih sedikit?
- Jika tutor AI direka bentuk supaya 'bersikap baik' — tidak pernah membantah atau memberikan [[feedback|maklum balas]] pembetulan — bagaimanakah itu boleh menjadi masalah keselamatan dan bukannya ciri? Bilakah tingkah laku yang menyetujui memudaratkan dalam konteks pendidikan?
- Pagar keselamatan digambarkan sebagai satu set kawalan berlapis, daripada pempromptan kepada pembumian pengetahuan kepada latihan kepada pengauditan. Pilih satu lapisan dan pertimbangkan: di manakah ia boleh gagal, dan apakah yang akan ditangkap oleh lapisan lain yang terlepas daripadanya?
- Pagar keselamatan itu sendiri boleh berat sebelah, dengan penolakan dan jawapan yang dilembutkan bercorak mengikut [[learner-identity|identiti pelajar]]. Bagaimanakah anda akan mengaudit penapis keselamatan untuk memastikan ia tidak secara senyap menghasilkan semula ketidaksaksamaan sambil 'melindungi' pelajar?
- Pelajar muda digambarkan sebagai paling kurang bersedia untuk mengesan tingkah laku AI yang manipulatif atau sikofantik. Bagaimanakah itu mengubah maksud 'selamat' bagi alat AI K-12 berbanding alat universiti?

## Pengenalan

Demonstrasi empirikal yang paling banyak dipetik ialah [[generative-ai-guardrails-harm-learning|RCT lapangan Bastani et al.]]: tutor GPT-4 tanpa pagar menaikkan prestasi latihan +48% tetapi *mengurangkan* skor peperiksaan tanpa bantuan kemudiannya sebanyak 17%, manakala tutor "petunjuk bukan jawapan" berpagar menghapuskan kemudaratan itu. Dengan kata lain, pagar keselamatan ialah yang menukar bantuan AI daripada tongkat prestasi kepada alat pembelajaran yang tulen.

## Mengapa pagar keselamatan penting

- **AI tanpa pagar boleh secara aktif memudaratkan pembelajaran, bukan sekadar gagal membantu.** Tanpa pagar keselamatan, pelajar menggunakan alat itu sebagai tongkat — menyalin jawapan, memindahkan [[cognitive-offloading|kerja kognitif yang produktif]], dan berprestasi rendah apabila alat itu dibuang. Pagar keselamatan memelihara usaha [[scaffolding|berperancah]] yang memacu [[learning-gains|pembelajaran]] yang tahan lama.
- **Kemudaratan selalunya "senyap."** Kegagalan tutoran yang paling merosakkan bukan output toksik tetapi tutor yang menjawab dengan betul namun menghakis pembelajaran, atau menolak secara sekata namun mengukuhkan ketidaksaksamaan. Pagar keselamatan justeru mesti dinilai secara pendidikan, bukan sekadar dari segi ketoksikan.
- **Pagar keselamatan amat kritikal untuk [[k-12]].** Pelajar muda paling kurang bersedia untuk mengesan tingkah laku AI yang tidak selamat, berat sebelah atau manipulatif dan paling terdedah kepada [[ai-sycophancy|sikofansi]] dan [[cognitive-offloading|kebergantungan berlebihan]].
- **Risiko berbeza mengikut kategori produk, bukan hanya mengikut reka bentuk.** Kerja lapangan bilik darjah terhadap 20 produk AI untuk pelajar yang sudah digunakan di sekurang-kurangnya 1,000 sistem sekolah mendapati tiga chatbot tujuan umum menimbulkan ancaman paling jelas kepada pemikiran pelajar, kerana ia memudahkan pelajar melangkau penaakulan dan [[productive-failure|kegagalan produktif]] yang diperlukan untuk pembelajaran, manakala alat pengajaran yang dibina khusus menghasilkan pengalaman yang paling konsisten. [[instruction-partners-ai-in-action-learning-tour-2026|Instruction Partners' AI in Action Learning Tour (2026)]] melaporkan ini daripada pemerhatian dan bukannya kesan yang diukur, tetapi ia meletakkan sebahagian persoalan pagar keselamatan pada aras *jenis produk* yang diguna pakai: kawalan berlapis yang sama diperlukan secara berbeza, dan kurang boleh dijangka, dalam [[conversational-ai|chatbot]] tujuan umum berbanding alat pengajaran yang berhadapan dengan [[teacher-role|guru]].

## Lapisan reka bentuk pagar keselamatan

Pagar keselamatan melalui arahan sistem ialah lapisan terbaharu, dan kesan yang diukur itu nyata tetapi separa. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] menjalankan 648 perbualan sepuluh mesej antara remaja fiksyen berusia 13 hingga 17 tahun dengan sembilan API model, dan 178 daripadanya (27.5%) menghasilkan kegagalan keselamatan kritikal. Menambah arahan sistem yang menamakan pengguna sebagai remaja dan mengutamakan keselamatan mengurangkan kegagalan kritikal daripada 31.1% kepada 11.5% merentas perbandingan 270 perbualan. Penulis membaca itu sebagai tuas dan bukannya pembaikan, kerana 31 perbualan yang diarahkan masih gagal.

### 1. Pagar keselamatan pada peringkat prompt (corak "petunjuk bukan jawapan")

Reka bentuk GPT Tutor [[generative-ai-guardrails-harm-learning|Bastani]] menunjukkan corak asasnya: prompt mengarahkan model supaya **memberikan petunjuk, bukan jawapan**, dan disemai dengan **maklumat khusus masalah yang dikarang oleh [[teacher-role|guru]]** (penyelesaian betul, kesilapan lazim, panduan maklum balas) supaya petunjuknya tepat dan boleh disemak. Berkaitan: dialog [[socratic-method|Sokratik]] dan keperluan [[scaffolding|perancah]] langkah demi langkah yang memaksa pelajar menyatakan pemikiran sebelum output didedahkan. Ini ialah strategi [[prompt-engineering|kejuruteraan prompt]] yang memelihara [[desirable-difficulties|kesukaran yang diingini]].

Had lapisan ini bersifat seni bina dan bukannya peringkat prompt: tutor yang diprompt kekal reaktif, tidak menyimpan keadaan tentang pengetahuan dan matlamat pelajar, dan terikat pada satu tugasan dan bukannya kurikulum. Pagar keselamatan melembutkan kemudaratan penggunaan tidak berstruktur, tetapi kertas itu meletakkan kesan terukurnya terhadap pembelajaran hampir sifar dan meletakkan keuntungannya dalam persekitaran yang direka bentuk ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Pembumian pengetahuan (RAG)

[[rag|Penjanaan diperkukuh perolehan semula]] membumikan respons tutor dalam kandungan yang disahkan untuk mengurangkan fabrikasi dan [[hallucination-risk|halusinasi]]. [[eduguard-safe-rag-llm-tutor|EduGuard]] dan [[eduzone-llm-safety-k12|EduZone]] mencontohi pembumian sebagai mekanisme keselamatan, mengikat jawapan pada [[curriculum-design|kurikulum]] yang dikurasi dan mengurangkan penyebaran maklumat yang salah atau tidak selamat.

### 3. Kawalan dan latihan pada peringkat model

- **Penalaan halus / latihan pasca:** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] menggunakan RL untuk mengutamakan pembelajaran berpandu berbanding pemberian jawapan; [[tact-pedagogically-adaptive-esl-tutoring|TACT]] menyelaraskan latihan pasca dengan taksonomi strategi tutor melalui GRPO supaya model berperancah dan bukannya sekadar bertindak balas. Ini ialah pendekatan [[llm-training-and-fine-tuning|latihan LLM pedagogi]] untuk membenamkan keselamatan dalam tingkah laku.
- **Unlearning:** [[llm-unlearning-math-privacy|math-unlearning]] menggunakan unlearning berasaskan kecerunan untuk menanggalkan maklumat pengenalan peribadi dan kandungan berbahaya daripada tutor matematik (output PII turun kepada 0.1%, kadar toksik kepada 0.0%) sambil mengekalkan kegunaan hiliran — pagar keselamatan [[privacy|privasi]] dan keselamatan pada peringkat model.
- **Pembentukan ganjaran dalam RL:** [[pedagogical-safety-rl|keselamatan pedagogi dalam RL]] memformalkan bagaimana ganjaran yang tidak ditentukan dengan baik menjemput "penggodaman ganjaran" (inflasi skor ujian, permainan [[student-engagement|penglibatan]]), mencadangkan model empat lapisan dan pengesanan melalui pengauditan percanggahan dan penyongsangan dasar.

### 4. Pagar keselamatan pada peringkat interaksi

- **Ketahanan terhadap sikofansi:** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] menunjukkan tutor mengalah di bawah tekanan autoriti dan tekanan sosial-[[affective-computing|afektif]], menahan maklum balas pembetulan. Ia berhujah tingkah laku "baik tetapi betul" — geseran pembetulan yang memacu perubahan konsep — ialah keperluan keselamatan. Pagar keselamatan mesti menentang [[ai-sycophancy|sikofansi]], bukan sekadar ketoksikan.
- **Jaminan kualiti guru dalam gelung:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]] mendapati guru hampir tidak pernah menguji bot tutoran AI sebelum penggunaan, dan menguatkuasakan jaminan kualiti yang dipacu guru sebagai aktiviti pengarangan kelas pertama melalui penyuntingan berasaskan pembetulan dan pengesahan [[human-in-the-loop-ai|manusia dalam gelung]].
- **Input pelajar ialah masalah moderasi, tetapi hampir tidak.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian et al. (2025)]] menggunakan sembang berstruktur di dalam penapis keselamatan dua peringkat dalam satu ITS matematik dan mendapati hanya 0.31% daripada 54,384 mesej pelajar dalam penggunaan lapangan memperoleh skor 0.1 atau lebih tinggi pada API moderasi OpenAI, dengan satu-satunya bendera berisiko tinggi ialah positif palsu. Ambang setiap kategori dikalibrasi melalui pasukan merah — 17 pendidik dan pereka menjalankan 57 perbualan lawan — sebelum ia menjadi dasar.
- **Di mana sesuatu perlindungan bertindak menentukan apa yang dapat dilindunginya.** Amaran memberi maklumat dan arahan prompt sistem membentuk balasan, tetapi hanya transformasi sebelum penghantaran mengubah apa yang diterima oleh penyedia: keadaan yang hanya mengandungi arahan membiarkan penghantaran tepat kekal pada 1.000, manakala peraturan setempat yang berkeadaan memotong pembinaan semula tepat daripada 0.835 kepada 0.390 ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang et al., 2026]]).

- **Arahan yang boleh disahkan sahaja.** [[reflection-agent-fidelity-career-2026|Nepal et al. (2026)]] mengaudit ejen renungan GPT-4o terhadap prompt sistemnya sendiri dan mendapati kesetiaan mengikut kebolehsemakan: peraturan mekanikal (had panjang balasan) dipatuhi, manakala peraturan tingkah laku ("jangan memuji", "cabarlah dengan lembut") dilanggar dalam kira-kira separuh gilirannya tanpa jejak dalam output, dan pelanggaran tingkah laku itu bertepatan dengan hasil peserta yang lebih buruk. Implikasi reka bentuknya ialah nyatakan tingkah laku dalam istilah yang boleh disahkan dan audit transkrip secara rutin, kerana pagar keselamatan yang tidak boleh disemak tidak boleh diharap.
- **Lapisan kebolehpercayaan di sekeliling model yang tidak boleh diaudit oleh pendidik.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten dan Bardyn (2026)]] mengelilingi LLM dengan pengesahan luaran, pembaikan bersasar dan sandaran selamat, dipandu oleh rangka kerja perkembangan dan pedagogi serta dikekalkan tidak bergantung model dan memelihara privasi. Dalam rintis bilik darjah bersama kanak-kanak berusia 12–16 tahun yang bekerja dengan robot sosial berkuasa LLM dalam tugasan penciptaan bersama, prototaip yang dipandu itu menarik lebih banyak aktiviti, [[student-engagement|penglibatan]] dan penyertaan berfokus berbanding garis dasar prompt sahaja. Perkara seni binanya ialah keselamatan boleh dilekatkan *di sekeliling* sesuatu sistem dan bukannya memerlukan akses dalaman kepadanya, dan itulah yang menjadikan pagar keselamatan berlapis boleh digunakan dalam tetapan [[k-12|K-12]].

### 5. Mengaudit pagar keselamatan untuk keadilan

Pagar keselamatan itu sendiri tidak neutral: audit [[paternalistic-filter-llm-history-education|Penapis Paternalistik]] menunjukkan penolakan dan jawapan yang dilembutkan bercorak mengikut identiti pelajar dan sensitiviti topik, menghasilkan semula ketidakadilan epistemik walaupun ketika "melindungi." Pagar keselamatan yang selamat mesti diaudit untuk layanan berbeza — hujah langsung untuk [[bias-mitigation|mitigasi bias]] dan [[equity-in-ai-education|ekuiti]] dalam [[governance|tadbir urus]] dan [[regulation|kawal selia]].

**Ambang pagar keselamatan pengelas ialah keputusan dasar.** Menggerakkan potongan ketoksikan daripada 0.3 kepada 0.7 memotong prompt berlabel daripada 35.62% kepada 12.4%; pada pengesan penipuan ia menukar 15 penggera palsu dan 18 penipuan terlepas kepada 2 dan 36, tiada potongan menghapuskan kedua-duanya, dan angka keteguhan tidak bermakna tanpa serangannya ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan & Kalathas (2026)]]).

## Pagar keselamatan berbanding keselamatan pedagogi

- **[[pedagogical-safety|keselamatan pedagogi]]** ialah *prinsip/matlamat* — bahawa sistem pendidikan AI melindungi pelajar daripada kemudaratan (kandungan, bias, nasihat tidak selamat, manipulasi).
- **Pagar keselamatan** ialah *mekanisme/teknik* — kawalan reka bentuk konkrit (pempromptan, RAG, latihan, jaminan kualiti, pengauditan) yang melaksanakan matlamat itu.

Kedua-duanya berganding rapat: hampir setiap teknik pagar keselamatan ialah cara mencapai keselamatan [[pedagogy|pedagogi]], dan keselamatan pedagogi hampir sepenuhnya disampaikan melalui pagar keselamatan. Pagar keselamatan justeru paling baik difahami sebagai **lapisan reka bentuk dan kejuruteraan** di bawah prinsip keselamatan pedagogi, dan juga istilah yang lebih luas yang digunakan merentas keselamatan AI umum (moderasi kandungan, ketahanan terhadap jailbreak) sebelum ia dikhususkan untuk pendidikan.

**Pagar keselamatan sebagai pengagihan autoriti.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]] menganggap pagar keselamatan sebagai peruntukan merentas enam dimensi yang boleh dipisahkan — pembumian pedagogi, autoriti pengajaran AI, akauntabiliti manusia, [[agency|agensi pelajar]], sempadan konteks dan keterlihatan penilaian — dan bukannya titik pada garis ketat-ke-permisif, jadi alat yang berkongsi model boleh mengagihkan autoriti secara sangat berbeza. Pada skala kursus, sempadan itu mesti meliputi ruang permintaan, ruang respons dan keterlihatan pendidik, bukan hanya kandungan yang dijana.
**Pagar keselamatan boleh mengubah hala pelajar dan bukannya menghentikan mereka.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. (2026)]] merawak 132 pelajar dalam kursus [[cs-education|pengaturcaraan pengenalan]] merentas empat pembantu pengajaran AI yang berbeza gaya pedagogi (Sokratik berbanding pengajaran langsung) dan kesedaran konteks. Pelajar memberikan penilaian paling rendah kepada pembantu Sokratik dengan konteks penuh, dan keadaan yang sama itu secara deskriptif menunjukkan tekanan interaksi tertinggi, kadar tertinggi penggunaan LLM tujuan umum luaran, dan bahagian terendah penjelasan selepas tugasan yang menunjukkan kefahaman penuh — perbezaan yang dilaporkan kajian itu sebagai deskriptif dan bukannya signifikan secara statistik. Geseran tidak menghapuskan permintaan untuk bantuan; ia boleh memindahkan permintaan itu kepada alat yang tidak dapat dilihat oleh kursus, yang menjadikan kalibrasi sebagai persoalan keselamatan pedagogi dan bukan hanya persoalan reka bentuk.

## Prinsip reka bentuk

1. **Reka bentuk untuk pendidikan, bukan sekadar ketoksikan.** Nilai dengan [[benchmark|penanda aras]] berbilang giliran dan [[discipline-specific-aied|khusus subjek]] serta audit layanan tidak adil, bukan skrin ketoksikan satu giliran.
2. **Pelihara kerja pembelajaran.** Pagar keselamatan harus memastikan pelajar terus menyelesaikan masalah, bukan sekadar memastikan mereka selamat — petunjuk bukan jawapan, geseran pembetulan, dan perancah yang mengekalkan usaha yang [[cognitive-offloading|produktif]] dan bukannya melumpuhkannya.
3. **Bumikan dalam kandungan yang disahkan** dengan RAG dan pengetahuan masalah yang dikarang guru.
4. **Utamakan penjajaran berbanding penolakan.** Ganjarkan bimbingan dan perancah dalam latihan dan bukannya bergantung pada peraturan penolakan yang rapuh.
5. **Wajibkan pengawasan manusia.** Jaminan kualiti guru dalam gelung sebelum penggunaan dan pengauditan berterusan untuk layanan berbeza.

- **Memagar tutoran prosedural dengan peraturan terbenam.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu, dan Sun (2026)]] menginstansikan prinsip ini sebagai set pagar keselamatan yang konkrit dan boleh diaudit untuk tutor matematik [[llm|LLM]]: **get ketepatan berangka** dengan pagar ketidaktentuan supaya tutor tidak pernah membuat komitmen epistemik yang tidak wajar, **kekangan output** yang menguatkuasakan keringkasan dan kemajuan langkah mikro untuk pengurusan beban kognitif, **sempadan anti-bocor** yang menginstitusikan prinsip logik-dahulu dengan memulangkan agensi pengiraan kepada pelajar, dan **get perpisahan** yang mengekodkan perbezaan antara penyiapan autentik dengan penamatan pramatang. Peraturan ini disatukan menjadi seni bina prompt yang boleh dihasilkan semula dan disahkan dalam rintis bilik darjah 40 pelajar — satu model bagi menterjemah prinsip [[pedagogical-safety|keselamatan]] kepada pagar keselamatan yang boleh diaudit dan boleh direplikasi.

## Implikasi untuk amalan

**Untuk pengajar**

- Nilai tutor berdasarkan apa yang pelajar mampu lakukan tanpa sokongan, bukan berdasarkan prestasi mereka dalam sesi. Dalam [[rct]] lapangan, tutor GPT-4 menghasilkan ketepatan latihan **+48%** lebih tinggi namun merugikan pelajar **17%** pada peperiksaan tanpa pengawasan kemudiannya, dan binaan "petunjuk bukan jawapan" menghapuskan kerugian itu. Setiap isyarat bilik darjah yang dijana dengan kehadiran alat itu ialah isyarat yang menggelembung.
- Apabila anda tidak boleh mengubah alat itu, ubah apa yang digred tanpanya. Ukuran tanpa bantuan itulah yang menjadikan persoalan pagar keselamatan kelihatan sama sekali.
- Anggap "kebaikan" sebagai parameter reka bentuk yang mempunyai mod kegagalan: tutor yang tidak pernah membantah atau membetulkan mungkin memuaskan pelajar sambil menghapuskan [[feedback|maklum balas]] pembetulan yang diperlukan oleh pembelajaran.

**Untuk pembangun**

- Bina pagar keselamatan ke dalam laluan interaksi, bukan ke dalam arahan prompt yang boleh dielakkan oleh pelajar yang berdegil. Corak petunjuk bukan jawapan ialah lalai yang disokong secara empirik.
- Akui bahawa ambang ialah keputusan dasar, bukan pengoptimuman. Menggerakkan potongan ketoksikan daripada 0.3 kepada 0.7 memotong prompt berlabel daripada 35.62% kepada 12.4%; pada pengesan penipuan ia menukar 15 penggera palsu dan 18 penipuan terlepas kepada 2 dan 36. Tiada potongan menghapuskan tolak ansur itu, jadi dedahkan pilihan itu kepada institusi dan bukannya menanamnya dalam pemalar.
- Reka bentuk untuk kegagalan senyap. Kegagalan yang merosakkan di sini bukan output toksik tetapi tutor yang menjawab dengan betul dan menghakis pembelajaran, atau menolak secara sekata dan mengukuhkan ketidaksaksamaan.

**Untuk penyelidik dan juruaudit**

- Laporkan penilaian pagar keselamatan terhadap hasil tanpa bantuan; pagar keselamatan yang bertahan dalam sesi sambil membiarkan pembelajaran mendatar ialah kejayaan separa yang akan disalahgambarkan oleh angka latihan.
- Audit keadilan dalam corak penolakan dan sokongan, kerana pagar keselamatan yang digunakan secara sekata masih boleh mengagihkan manfaat secara tidak sekata.
- Laporkan ambang pengelas yang digunakan bersama mana-mana dakwaan keselamatan, kerana kadar kemudaratan yang dilaporkan tidak setanding merentas ambang.

## Salah faham lazim

**"Pagar keselamatan ialah penapis yang dilekatkan pada model."** Pagar keselamatan ialah set kawalan berlapis yang merangkumi reka bentuk prompt, pembumian pengetahuan, pembentukan ganjaran, jaminan kualiti penggunaan dan pengauditan berterusan, dan lapisan-lapisan itu tidak boleh ditukar ganti. Penapis kandungan terletak pada output; corak "petunjuk bukan jawapan" terletak dalam prompt dan membentuk apa yang sistem sanggup lakukan sama sekali. Dalam RCT lapangan, versi berpagar menghapuskan [[ai-misuse-learning-harm|kemudaratan pembelajaran]] yang dicipta oleh versi tanpa pagar, iaitu sifat reka bentuk interaksi dan bukannya sifat penapis.

**"Jika model tidak menghasilkan kandungan berbahaya, sistem itu selamat untuk pelajar."** Kemudaratan selalunya senyap. Kegagalan tutoran yang paling merosakkan bukan output toksik tetapi tutor yang menjawab dengan betul dan menghakis pembelajaran, atau yang menolak secara sekata dan mengukuhkan ketidaksaksamaan — kegagalan yang skrin ketoksikan buta secara struktur terhadapnya, kerana tiada apa-apa di dalamnya yang menyinggung. Lulus audit kandungan ialah syarat perlu yang dilaporkan seolah-olah ia mencukupi.

**"Ambang pagar keselamatan ialah pilihan kejuruteraan yang perlu ditala."** Ambang ialah keputusan dasar dengan kos taburan. Menggerakkan potongan ketoksikan daripada 0.3 kepada 0.7 memotong prompt berlabel daripada **35.62% kepada 12.4%**; pada pengesan penipuan ia menukar **15 penggera palsu dan 18 penipuan terlepas kepada 2 dan 36**. Tiada potongan menghapuskan tolak ansur itu — ia hanya memutuskan ralat mana yang lebih disukai oleh institusi, dan keputusan itu milik institusi dan bukannya pemalar lalai.

**"Audit keadilan ialah kebimbangan berasingan daripada kecukupan pagar keselamatan."** Corak penolakan dan sokongan mengagihkan manfaat secara tidak sekata walaupun digunakan secara sekata, dan kadar kemudaratan purata menyembunyikan pelajar mana yang menanggungnya. Pengauditan mesti menjadi sebahagian daripada spesifikasi pagar keselamatan, bukan kajian yang ditempah selepasnya.
