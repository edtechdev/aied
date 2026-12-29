---
connected_resources: [vibes-diy, vibe-coding-center, agentic-builds, vibe-coded-classroom-examples]
title: Vibe Coding
created: "2026-12-14T13:18:31-05:00"
updated: "2026-12-14T13:18:31-05:00"
translation_of: "concepts/vibe-coding"
source_updated: "2026-12-10T19:20:01-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [agentic-ai, ai-literacy, computational-thinking, human-ai-collaboration, teacher-role]
technology: [generative-ai, llm, prompt-engineering]
audience: [instructors, curriculum designers, researchers, software developers]
level: [higher ed, k 12]
confidence: high
discipline: [cs education, writing education]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [generative-ai, llm, prompt-engineering, cs-education, computational-thinking, writing-education, agentic-ai, human-ai-collaboration, ai-literacy, teacher-role, cognitive-offloading]
connected_articles: [vibe-coding-writing-cs-achievement-2026, gaide-vibe-coding-k12-teachers, vibe-coding-programming-process-visualizer, caee-vibe-coding-simulation-development-engineering-education-2026, prompt-problems-nl-programming-mistakes, reshaping-cs-education-genai, zimmer-ai-intrapreneurship-faculty-innovation-2026, vibe-coding-design-diversity-2026, ho-invariant-core-faculty-development-2027, lin-teacher-vibe-coding-uncertainty-2026, parlant-teachers-as-makers-genai-2026, code-to-learn-genai-artifact-construction-2026, tian-vibe-coding-scoping-review-2026, motin-ai-tools-software-engineering-2026]
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Vibe coding** — membina perisian dengan memberi prompt secara berulang kepada [[llm|model bahasa besar]] dan menilai tingkah laku yang terhasil, tanpa membaca atau menyunting kod sumber di bawahnya secara langsung. Dipopularkan oleh Andrej Karpathy pada 2025 sebagai aliran kerja di mana seseorang "terlupa bahawa kod itu wujud", vibe coding ialah realisasi asli LLM bagi pengaturcaraan bahasa semula jadi dan pembangunan pengguna akhir — rangka yang kini dianggap sinonim — di mana prosa menjadi antara muka pengaturcaraan utama.

## Soalan untuk difikirkan

- Rangka asal Karpathy menyatakan anda sepatutnya "terlupa bahawa kod itu wujud". Sebelum membaca lebih jauh, tanya diri anda: adakah tidak melihat kod itu satu ciri (ia merendahkan halangan) atau satu risiko (anda tidak dapat mengesahkan atau membaiki apa yang tidak dapat anda lihat)? Apakah implikasi jawapan itu terhadap siapa yang patut dibenarkan melakukan vibe coding?
- Penyelidikan tentang siapa yang berjaya dalam vibe coding mendapati bahawa [[cs-education|pencapaian sains komputer]] tradisional masih meramalkan kejayaan walaupun pengguna tidak pernah menyentuh kod. Jika itu mengejutkan anda, kemahiran tersembunyi apakah yang mungkin dibina oleh latihan CS yang tidak dapat ditangkap oleh prosa semata-mata?
- Kajian yang sama mendapati kemahiran menulis meramalkan prestasi vibe coding sebahagian besarnya *kerana* ia menghasilkan prompt yang lebih berkualiti. Jika pemberian prompt benar-benar merupakan kesesakan, adakah pembetulan yang betul ialah [[prompt-engineering|mengajar orang memberi prompt dengan lebih baik]] — atau mereka bentuk semula alat supaya ia menuntut kemahiran prosa yang lebih sedikit?
- Vibe coding sering diraikan sebagai menjadikan "sesiapa sahaja" seorang pembangun. Tetapi jika kemahiran menulis dan pengetahuan CS kedua-duanya membentuk hasil, adakah vibe coding meluaskan akses kepada pembinaan perisian atau hanya memindahkan halangan kemahiran daripada kod kepada prosa?
- Sesetengah pembangun membezakan vibe coding "tulen" (tidak pernah membaca kod) daripada pengaturcaraan berbantukan AI di mana anda menyemak dan menyunting apa yang ditulis oleh model. Di manakah anda fikir pembelajaran sebenar — berbanding [[cognitive-offloading|kebergantungan berlebihan]] — lebih mungkin berlaku, dan mengapa?

## Pengenalan

Vibe coding menerangkan gaya interaksi yang dimungkinkan oleh platform pembangunan bersepadu LLM (Replit, Lovable, Cursor dan lain-lain): pengguna menyatakan program dalam bahasa semula jadi, model menjana sistem yang berfungsi, dan pengguna membuat lelaran berdasarkan tingkah laku yang diperhatikan dan bukannya dengan menyunting sumber. Istilah ini dicipta oleh pengasas bersama OpenAI, Andrej Karpathy, pada Februari 2025 untuk merakam pengalaman bergantung pada model sehingga "kod itu" pudar daripada kesedaran. Vibe coding terletak pada pertemuan beberapa untaian: ia ialah [[generative-ai|AI generatif]] yang digunakan pada [[cs-education|pengaturcaraan]], satu bentuk ekstrem kerja [[prompt-engineering|yang dipacu prompt]], satu contoh konkrit [[human-ai-collaboration|kerjasama manusia–AI]], dan laluan paling jelas setakat ini kepada [[teacher-role|bukan pengaturcara]] dan pengguna akhir yang membina perisian mereka sendiri (pembangunan pengguna akhir).

Ia juga mempunyai akar yang dalam. Idea pengaturcaraan dalam bahasa biasa jauh mendahului LLM — daripada aspirasi COBOL untuk menjadi "sistem pengaturcaraan bahasa Inggeris untuk pengaturcara bukan profesional", melalui pengaturcaraan literat Donald Knuth, kepada penyelidikan tentang pengaturcaraan bahasa semula jadi dengan subset bahasa Inggeris yang terhad. Hanya dengan LLM ia menjadi wajar untuk memetakan arahan yang benar-benar perbualan dan kurang ditentukan kepada kod yang boleh dijalankan. Vibe coding ialah varian khusus di mana pengguna sengaja tidak memeriksa atau menyunting sumber yang dijana, bergantung sepenuhnya pada pemberian prompt berulang dan penilaian tingkah laku.

## Mentakrifkan konstruk: vibe coding "tulen" berbanding "kod kelihatan"

Takrifan vibe coding masih berubah-ubah. Sesetengah pihak menggunakan istilah itu secara meluas untuk bermaksud sebarang pengaturcaraan berpandukan AI; yang lain menegaskan ia merujuk secara ketat kepada "membina perisian dengan LLM tanpa menyemak kod yang ditulisnya". Google Cloud membezakan versi tanpa kod "tulen" (selaras dengan takrifan Karpathy) daripada versi "kod kelihatan" di mana pengguna memahami dan memperhalus kod yang dijana. Perbezaan ini penting untuk [[research-methods-aied|penyelidikan]]: kajian terkawal tentang kecekapan vibe coding memerlukan konstruk yang ditakrifkan dengan baik. Kajian CHI 2026 tentang peramal kecekapan vibe coding sengaja menyasarkan varian "tulen" tanpa kod — peserta tidak dapat melihat atau menyunting sumber yang dijana, jadi prestasi yang diukur mencerminkan keupayaan untuk menyatakan, memperhalus dan menyahpepijat tingkah laku melalui prosa dan output yang diperhatikan sahaja (lihat [[vibe-coding-writing-cs-achievement-2026|Thorgeirsson et al.]]).

## Siapa yang berjaya dalam vibe coding: bukti

Satu kajian keratan lintang prapendaftaran (N = 100 pelajar universiti) menyediakan bukti terkawal pertama pada aras peserta tentang kemahiran yang meramalkan kejayaan vibe coding. Kedua-dua [[writing-education|kecekapan komunikasi bertulis]] (r = .29) dan pencapaian sains komputer (r = .39) meramalkan prestasi secara signifikan pada tugasan vibe coding berorientasikan GUI yang disemak pakar, dengan pencapaian CS kekal signifikan selepas mengawal kemahiran kognitif umum domain (r separa = .281). Dalam model bersama, pencapaian CS menyumbang kira-kira dua kali varians unik kemahiran menulis, tetapi kedua-duanya menambah nilai ramalan bebas. Yang lebih penting, kualiti prompt yang digred manusia menjadi pengantara pautan menulis→prestasi, memberikan bukti proses respons bahawa prosa yang jelas beroperasi dengan menghasilkan prompt yang lebih baik. Kerana persekitaran itu menyembunyikan kod sumber, pengetahuan CS hanya boleh membantu secara tidak langsung (melalui penguraian masalah, pemikiran algoritma dan model mental aliran kawalan) — maka penulis berhujah anggaran CS mereka ialah *batas bawah* bagi pengaturcaraan berbantukan AI di mana pengguna juga boleh menyunting kod secara langsung ([[vibe-coding-writing-cs-achievement-2026|Thorgeirsson et al., 2026]]).

## Vibe coding sebagai pembangunan pengguna akhir dan alat bantu guru

Janji utama vibe coding ialah ia membolehkan bukan pengaturcara — termasuk [[teacher-role|guru]] dan pakar domain — membina perisian mereka sendiri, satu bentuk pembangunan pengguna akhir era LLM. [[gaide-vibe-coding-k12-teachers|Kajian kerangka GAIDE]] menunjukkan guru [[k-12]] (bukan pengaturcara) menggunakan vibe coding dalam bengkel lapan minggu untuk mencipta alat pembelajaran dipacu AI, meningkatkan [[ai-literacy|literasi AI]] mereka dan menunjukkan "belajar dengan mencipta" sebagai model pembangunan profesional. Dalam [[higher-ed|pendidikan tinggi]], seorang pengajar membina [[vibe-coding-programming-process-visualizer|pemvisual proses pengaturcaraan daripada log aktiviti IDE]] dengan pantas melalui vibe coding dalam beberapa hari, menjadikan proses pengaturcaraan pelajar kelihatan untuk pengajaran dan semakan [[academic-integrity|integriti akademik]]. Kes-kes ini meletakkan vibe coding bukan sekadar sebagai kemahiran pelajar tetapi sebagai keupayaan pengarangan yang [[educational-development|membentuk semula siapa yang boleh mencipta teknologi pendidikan]].

Satu kajian perbandingan berfikir secara lantang meminta 15 guru praperkhidmatan, 13 guru dalam perkhidmatan dan 10 pakar pengekodan membina aplikasi web pendidikan dalam 30 minit, kemudian menjejaki bagaimana setiap kumpulan menguruskan ketidakpastian ([[lin-teacher-vibe-coding-uncertainty-2026|Lin dan Zou, 2026]]). Ketiga-tiga kumpulan membuat gelung melalui pembingkaian masalah, pembangunan dan pengesahan, tetapi mereka mengurangkan ketidakpastian secara berbeza, dan artifak mereka menyimpang sewajarnya.

- **Guru dalam perkhidmatan mengautomasikan rutin yang mereka sudah tahu.** Semakan bacaan mingguan dan lembaran kerja tablet ialah masalah yang biasa, jadi artifak mereka kebanyakannya menggantikan amalan sedia ada: 8 daripada 13 tergolong dalam penggantian.
- **Guru praperkhidmatan membingkaikan melalui prinsip pedagogi.** Projek mereka lebih kerap membina sesuatu yang baharu, dengan amplifikasi dalam 9 daripada 15 kes dan transformasi dalam 1.
- **Pakar bekerja secara struktur dan bukannya dengan memberi prompt lebih kuat.** Mereka menjalankan ujian keupayaan yang sempit, bertanyakan soalan penjelasan kepada model, menguraikan artifak kepada modul yang boleh diuji, dan mengautomasikan semakan.

- **Artifak buatan guru boleh menjadi kurikulum, bukan sekadar alat untuknya.** Satu kertas pendirian mendokumentasikan lima artifak pelayar [[open-source|sumber terbuka]] yang dibina dengan AI untuk falsafah, undang-undang, fizik dan matematik, dan berhujah bahawa ramalan serta penjelasan — bukan manipulasi semata-mata — ialah apa yang membuktikan kefahaman ([[parlant-teachers-as-makers-genai-2026|Parlant, 2026]]).

Aliran kerja itu menyimpang kerana setiap kumpulan membawa asas pengetahuan yang berbeza, bukan kerana satu kumpulan kekurangan kemahiran. Penyediaan guru oleh itu patut menyepadukan kepakaran pedagogi, kontekstual dan teknikal dan bukannya melatih kemahiran prompt semata-mata.

**Pengarangan ialah langkah pentaksiran, bukan sekadar kisah akses.** [[ho-invariant-core-faculty-development-2027|Ho (2026)]] menarik akibatnya: jika artifak tidak lagi membuktikan pemikiran yang sepatutnya ditimbulkannya, pentaksiran mesti merakam proses, dan bukti proses memerlukan pemerhatian berpanjangan yang tidak dapat disediakan oleh kakitangan terhad. Alat buatan guru boleh membawa keputusan pedagogi, perancah dan galakan yang tidak akan dibawa oleh produk yang dibeli, yang mengembalikan pertimbangan reka bentuk kepada pengajar yang menilai pembelajaran itu.

Satu komuniti amalan enam bulan, bukan alat itu, merupakan intervensi bagi lapan guru sekolah rendah, lima ahli pengasas yang menyertai dahulu dan tiga ahli tambahan yang menyertai melalui jemputan rakan sebaya. Perubahan yang digambarkan penulis ialah identiti dan bukan teknik, daripada kurator kepada pencipta, dan kemajuan yang kelihatan menyembunyikan kerja semula yang berat, dengan seorang guru membaiki aplikasinya lebih daripada 100 kali sedangkan ia kelihatan tidak berubah ([[noh-curators-creators-vibe-coding-cop-2026|Noh, 2026]]).

## Penghomogenan reka bentuk: akses tanpa kepelbagaian

Janji pembangunan pengguna akhir vibe coding adalah tentang siapa yang boleh membina, bukan apa yang dibina. Dalam satu penggunaan kursus, 73 pelajar yang membina laman untuk perniagaan berbeza pada satu platform vibe coding menghasilkan kira-kira selusin reka bentuk yang berbeza, dan kepengarangan yang dirasakan tidak sejajar dengan keaslian yang diukur ([[vibe-coding-design-diversity-2026|Boussioux et al. (2026)]]). Merendahkan halangan untuk membina mungkin menyeragamkan output — satu kos yang tidak diiklankan oleh janji akses itu.

## Pembelajaran, agensi dan risiko kebergantungan berlebihan

Vibe coding membuka semula persoalan teras tentang apa yang dipelajari apabila AI mengautomasikan pelaksanaan. Kerana pengguna tidak membaca kod, mereka mesti mempercayai tingkah laku model — yang menjadikan vibe coding satu kes berisiko tinggi bagi ketegangan antara [[agency|agensi]] dan [[cognitive-offloading|kebergantungan berlebihan]] yang merentasi pengaturcaraan berbantukan AI. Kurikulum sedang bertindak balas dengan beralih daripada mengajar pelaksanaan kepada mengajar cara mengarah, mengesahkan dan mengaudit artifak yang dijana AI (lihat [[reshaping-cs-education-genai|membentuk semula CS sarjana muda]] dan [[agentic-ai|kejuruteraan perisian agentik]]). Vibe coding juga mengubah kedudukan epistemik pelajar: kejayaan bergantung kurang pada menulis kod berbanding menyatakan niat dengan tepat dan menilai tingkah laku terhadap matlamat, iaitu kompetensi yang lebih dekat kepada [[computational-thinking|pemikiran komputasional]] dan penulisan berstruktur daripada penguasaan sintaks tradisional.

Apakah yang patut dikira sebagai kerja pelajar apabila matlamat pembelajaran ialah [[physics-education|fizik]]? Dalam pracetak konseptual, [[code-to-learn-genai-artifact-construction-2026|Gousopoulos]] mencadangkan pelajar menengah atas menyatakan hubungan dalam sesuatu model, mewakilkan penjanaan kod, dan menguji hasilnya terhadap pengetahuan domain. Seorang pengajar boleh mentaksir satu ramalan, ujian yang dipilih pelajar, dan penjelasan mereka tentang percanggahan. Sama ada ini membangunkan kefahaman yang boleh dipindahkan masih belum diuji.

Had kedua muncul dalam pembinaan itu sendiri: menghapuskan halangan pengekodan boleh membiarkan beban diagnosis tidak disentuh. Dua kajian kes kejuruteraan meminta seorang pengajar membina [[simulation|simulasi]] web yang berfungsi bagi sistem pengurusan haba bateri dan tiga protokol ARQ dengan memberi prompt kepada Gemini dalam bahasa biasa dalam beberapa jam ([[caee-vibe-coding-simulation-development-engineering-education-2026|Tarasak et al. (2026)]]). Ralat paket pendua kemudian bertahan melalui prompt berulang, termasuk satu yang menyatakan tingkah laku yang diperlukan. Ia hanya diperbaiki apabila pengajar itu menaakul daripada tingkah laku protokol kepada selang tamat masa yang tidak mencukupi, satu parameter yang tidak pernah didedahkan oleh antara muka itu. Kesan kedua-dua simulasi terhadap pembelajaran tidak diukur, jadi kisah itu menetapkan kebolehlaksanaan dan bukan keberkesanan.

## Kaitan dengan konsep berkaitan

Vibe coding berkait secara semula jadi dengan [[prompt-engineering|kejuruteraan prompt]] (kualiti prompt ialah mekanisme pembangunan yang dipacu prosa), [[cs-education|pendidikan CS]] (sebagai domain di mana teknik itu paling banyak digunakan dan paling dipertikaikan), [[computational-thinking|pemikiran komputasional]] (pemodelan mental yang meramalkan kejayaan walaupun tanpa akses kod), [[writing-education|pendidikan penulisan]] (penulisan menjadi kemahiran pengaturcaraan), dan [[agentic-ai|AI agentik]] (mengarahkan model ke arah artifak dan bukannya membinanya secara manual). Ia juga bersilang dengan [[ai-literacy|literasi AI]] dan [[teacher-role|peranan guru]], kerana keupayaan membina alat sendiri mengubah apa yang boleh dilakukan oleh guru dan pelajar. Akhir sekali, ia membangkitkan persoalan [[academic-integrity|integriti akademik]] dan pentaksiran yang sama seperti yang dibangkitkan oleh penjanaan kod AI merentas pendidikan pengkomputeran.

Satu kajian kes aras fakulti membekalkan lapisan organisasi. [[zimmer-ai-intrapreneurship-faculty-innovation-2026|Zimmer (2026)]] menerangkan *intrapreneurship AI* — pendidik membina alat mereka sendiri dan bukannya menunggu perolehan institusi — termasuk seorang penulis yang tidak mengekod menggunakan Claude Code untuk membina penyemak bagi 321 pautan kursus. Pemungkin yang menentukan bersifat organisasi dan bukan teknikal: budi bicara kerja, ganjaran dan ketersediaan masa, yang terakhir digambarkan sebagai paling jelas kekurangan dalam tetapan akademik dan dilemahkan oleh kenaikan pangkat serta tempoh jawatan. Keselamatan kekal sebagai kaveat yang serius: prototaip yang berfungsi bukan prototaip yang disemak, dan penggunaan bilik darjah menambah data pelajar serta sambungan LMS.

## Implikasi untuk amalan
**Untuk pengajar dan pendidik guru**

- Ajarkan perbezaan antara vibe coding tulen dan kod kelihatan secara eksplisit, dan wajibkan yang kedua untuk apa-apa yang akan mengendalikan data pelajar. Perbezaan itu ialah tabiat yang boleh diajar, bukan kehalusan [[philosophy-of-ai-in-education|falsafah]].
- Kekalkan satu untaian pengaturcaraan sebenar di samping kerja vibe coding, kerana pencapaian CS membawa kira-kira dua kali varians ramalan unik. Menganggap spesifikasi bahasa semula jadi sebagai pengganti penuh akan membuang peramal yang lebih kuat.
- Minta pelajar menilai artifak secara tingkah laku *dan* memeriksa sumber bagi apa-apa yang mereka gunakan. Membaca kod yang dijana ialah kemahiran semakan, dan ia tidak automatik bagi pelajar yang boleh memberi prompt.

**Untuk pembangun dan pentadbir**

- Jalankan satu pusingan semakan keselamatan pada mana-mana alat vibe coding sebelum ia menyentuh rekod pelajar, selaras dengan penemuan 55% kod selamat.
- Peruntukkan belanjawan untuk penghomogenan: jika beberapa kakitangan melakukan vibe coding bagi jenis alat yang sama daripada lalai yang sama, jangkakan output yang serupa dan rancang bagaimana pembezaan akan dicapai secara sengaja.
- Utamakan aliran kerja kod kelihatan untuk alat yang diselenggara dan simpan vibe coding tulen untuk prototaip sekali guna.

**Untuk penyelidik**

- Laporkan keadaan vibe coding (tulen berbanding kod kelihatan) berserta hasil, dan gunakan tugasan berorientasikan GUI yang disemak pakar dan bukannya kejayaan [[self-report-measures|lapor diri]], supaya hasil boleh dibandingkan merentas kajian.
- Ukur kepelbagaian artifak, bukan hanya bilangan artifak atau bilangan pembina, jika hujah akses sedang diuji.

## Salah faham lazim

**"Vibe coding merendahkan halangan kemahiran, jadi ia terutamanya soal menulis dengan baik."** Kecekapan komunikasi bertulis membantu dan tidak membawa hasil itu sendirian. Dalam satu kajian keratan lintang prapendaftaran (N = 100 pelajar universiti), kedua-dua [[writing-education|kecekapan komunikasi bertulis]] (r = .29) dan pencapaian sains komputer (r = .39) meramalkan prestasi secara signifikan pada tugasan vibe coding berorientasikan GUI yang disemak pakar, dan dalam model bersama pencapaian CS menyumbang kira-kira **dua kali varians unik** kemahiran menulis sementara kedua-duanya mengekalkan nilai ramalan bebas. Halangan itu telah berpindah, bukan hilang, dan sebahagian daripadanya kekal teknikal.

**"Kerana sesiapa sahaja kini boleh membina perisian, apa yang dibina akan menjadi lebih pelbagai."** Akses dan kepelbagaian ialah hasil yang berasingan, dan akses bahkan boleh memampatkan yang kedua. Bukti penghomogenan reka bentuk menerangkan corak ini dengan tepat: populasi pembina yang lebih luas yang bekerja daripada model yang sama, konvensyen komponen yang sama dan lalai pemberian prompt yang sama cenderung ke arah reka bentuk yang menumpu. Mendemokrasikan kepengarangan tidak secara automatik mempelbagaikan artifak.

**"'Vibe coding tulen' ialah maksud istilah itu, jadi perbezaan itu tidak penting."** Ia penting untuk penilaian dan untuk keselamatan. Dalam vibe coding tulen, sumber tidak pernah dibaca atau disunting; hanya tingkah laku dinilai. Kerja kod kelihatan mempunyai pengguna yang membaca apa yang dihasilkan. Ini ialah aktiviti berbeza dengan profil ralat yang berbeza, dan kajian tentang satu tidak membenarkan dakwaan tentang yang lain.

**"Jika aplikasi berjalan, kod yang dijana itu baik."** Berjalan ialah ujian yang lemah. Analisis Veracode 2025 mendapati hanya 55% kod yang dijana AI adalah selamat, jadi alat bilik darjah vibe coding masih memerlukan pusingan semakan sebelum mengendalikan data pelajar atau menyambung kepada mana-mana sistem yang patut dilindungi. Penilaian tingkah laku mengesahkan laluan yang kebetulan dilalui oleh pengguna dan tidak mengatakan apa-apa tentang laluan yang tidak dilalui.
