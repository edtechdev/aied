---
title: "Bagaimanakah AI Boleh Membantu Saya Memberi Maklum Balas yang Lebih Baik pada Skala Besar?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/ai-feedback-at-scale"
source_updated: "2026-12-02T10:36:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals]
level: [higher ed, secondary]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Ini minggu keenam. Anda ada longgokan draf, [[rubrics|rubrik]] yang anda yakini, dan rasa syak yang semakin menebal bahawa satu pertiga komen anda dibaca sepintas lalu dan kemudian dilupakan. Seorang rakan sekerja menyebut bahawa satu alat kini mengulas setiap draf dalam masa satu jam. Mesyuarat jabatan memerlukan jawapan: adakah ini satu peningkatan, atau cara yang lebih pantas untuk menghasilkan teks yang tiada siapa membacanya?

Inilah jawapan ringkasnya: maklum balas AI mendapat tempatnya dari segi liputan, ketepatan masa dan konsistensi, dalam satu jalur yang sempit. Kerja bahasa pada skala penyuntingan salinan dan komen pusingan pertama yang dipandu rubrik memang berbaloi untuk diautomasikan. Jangkauan ialah bahagian yang murah. Dalam satu eksperimen kelompok rawak dengan 1,176 pelajar sarjana muda tahun pertama, reka bentuk reflektif dan hibrid mengalahkan kritikan AI secara langsung pada [[transfer-of-learning|pemindahan]] tertunda yang bebas AI. Dalam satu eksperimen esei rawak dengan 70 pelajar, maklum balas AI yang dinilai lebih tinggi tidak menghasilkan pindaan yang lebih baik daripada maklum balas seorang [[teacher-role|guru]] berpengalaman. Apa yang dilakukan oleh pelajar dengan sesuatu komen menentukan hasilnya, dan [[feedback-literacy|literasi maklum balas]] membezakan pelajar yang memperoleh manfaat daripada pelajar yang meniru.

## Versi ringkas

**1.** Tentukan apa yang dikira sebagai kejayaan sebelum anda menjalankan sebarang perintis: kualiti pindaan dan prestasi tertunda tanpa bantuan, bukan kefasihan komen.

**2.** Susun komen anda sendiri kepada pembetulan aras bahasa dan keputusan aras pertimbangan. Hanya kategori pertama yang merupakan calon untuk automasi.

**3.** Susun sumber secara berperingkat. Penilaian kendiri dahulu, [[peer-assessment|maklum balas rakan]] kedua, kritikan AI ketiga. Dua sumber yang diletakkan bersebelahan menghasilkan tindak balas pasif.

**4.** Berikan rubrik anda kepada model dan suruh ia menaakul langkah demi langkah. Arahan kosong menghasilkan output generik.

**5.** Kekalkan mesej akhir, nada dan apa-apa yang menjadi rekod dengan manusia.

**6.** Peruntukkan jam yang akan anda habiskan untuk pemadaman dan kalibrasi, dan bandingkan dengan jam yang anda bebaskan.

## Tentukan apa yang dikira sebagai kejayaan sebelum anda menjalankan sebarang perintis

Metrik yang menggoda ialah kualiti apa yang ditulis oleh model. Itu juga metrik yang mengelirukan.

[[farrokhnia-genai-feedback-student-revisions-2026|Farrokhnia et al. (2026)]] mengagihkan secara rawak 70 pelajar yang menulis esei argumentatif dalam bahasa Parsi kepada tiga kumpulan. [[prompt-engineering|Prompt]] rantai pemikiran menghasilkan maklum balas yang dinilai jauh lebih tinggi (M = 12.90) daripada prompt tanpa contoh (M = 11.25, p = .01) dan daripada seorang guru manusia berpengalaman (M = 11.20, p = .008). Kumpulan rantai pemikiran tidak meminda esei mereka dengan ketara berbanding kumpulan maklum balas guru, yang memperoleh keuntungan yang setanding. Komen lebih baik, pindaan yang sama. Jika kriteria kejayaan anda ialah kualiti komen, kajian itu kelihatan seperti kemenangan. Jika kriterianya ialah apa yang berubah dalam esei, ia bukan.

Dua isyarat lain menyanjung perintis yang berjalan dengan buruk, jadi tetapkan kedua-duanya lebih awal. Kepuasan pelajar ialah salah satunya. Dalam perintis Deakin seluruh universiti yang dilaporkan oleh [[tubino-adachi-ai-automated-feedback-literacy|Tubino dan Adachi (2022)]], penilaian purata yang positif wujud bersama ralat yang ditandakan oleh pelajar, jadi tinjauan senyuman bukan bukti ketepatan. Penggunaan pula ialah isyarat yang kedua. Alat Deakin itu pilihan, dan penggunaannya purata sekitar 13% pelajar sarjana muda dan 12% pelajar pascasiswazah walaupun hampir 4,000 pelajar mempunyai akses. Pelajar yang proaktif dan berprestasi tinggi lebih banyak menggunakannya. Itulah yang anda peroleh apabila sesuatu alat hanya disediakan.

Ukuran hasil yang bertahan ialah kualiti pindaan ditambah prestasi tertunda tanpa AI. Penyerahan semula berganda pada hari yang sama ialah jejak yang boleh digunakan untuk melihat sama ada pelajar terlibat langsung. Ia bukan bukti bahawa apa-apa telah dipelajari.

## Susun komen anda sebelum anda mengautomasikannya

Ambil set komen terakhir anda dan bahagikannya kepada dua: pembetulan ayat, dan keputusan tentang pemikiran. Pembahagian itu memberitahu anda apa yang perlu diautomasikan, dan ia lebih sempit daripada yang dibayangkan oleh vendor.

Perintis Deakin dijalankan pada 2021 menggunakan alat maklum balas automatik AI FeedbackFruits merentas 29 unit dan hampir 4,000 pelajar. Ia berfungsi pada ciri teks aras mikro: panjang ayat, tanda baca, tatabahasa, struktur teks. Itu menyokong peringkat penyuntingan salinan, di mana pensyarah menetapkan parameter, pelajar menggunakan alat itu secara bebas, dan maklum balas tiba tepat pada masanya untuk tindakan susulan. Pembahagian kerja itulah yang berskala, bukan modelnya.

Komen aras pertimbangan ialah tempat mod kegagalan berada. [[learner-centered-feedback-ai|Aldino et al. (2026)]] mengumpul masalah di pihak pensyarah daripada 21 guru pengajian tinggi: nada yang tidak konsisten (n = 7), potensi maklumat salah (n = 5) dan isu kepercayaan (n = 5). Usaha pindaan mereka tertumpu pada memadam pujian yang berlebihan dan cadangan generik dan bukan menambah kandungan. Senarai itu ialah kerja semakan anda, dan di situlah jam anda habis.

## Susun sumber secara berperingkat dan bukan menimbunnya

Bukti reka bentuk yang paling kukuh datang daripada satu eksperimen lapangan multisitus, kelompok rawak dan longitudinal: 1,176 pelajar sarjana muda tahun pertama dalam 48 seksyen merentas 4 universiti dan 3 domain [[stem-education|sains]], dirawakkan pada aras seksyen kepada keadaan rakan sahaja, GenAI langsung, GenAI reflektif dan hibrid ([[genai-feedback-design-multisite-experiment|Ateş, 2026]]).

Keadaan reflektif mewajibkan penilaian kendiri sebelum kritikan AI. Keadaan hibrid menjalankan penilaian kendiri, kemudian maklum balas rakan, kemudian kritikan GenAI. Hibrid menghasilkan keuntungan kualiti hujah yang tertinggi dan kelebihan paling jelas pada pembelajaran konsep. Reflektif dan hibrid kedua-duanya menghasilkan tindak balas yang lebih kukuh terhadap maklum balas dan [[self-regulated-learning|pembelajaran kendiri terkawal]] yang lebih banyak daripada GenAI langsung, dan kedua-duanya mengatasinya pada pemindahan tertunda yang bebas AI. GenAI langsung memang menaikkan kualiti hujah segera melebihi maklum balas rakan, itulah kelebihannya, dan ia berbuat demikian dengan pemindahan yang lebih lemah.

Mekanisme itu menjelaskan mengapa urutan lebih penting daripada alatnya. Kritikan langsung mengundang tindak balas pasif: pelajar membaca sesuatu keputusan dan menggunakannya. Reka bentuk reflektif dan hibrid memaksa pelajar mentafsir komen itu, membandingkannya dengan kriteria, menilai kaitannya dan kemudian meminda. Nilai pendidikan kurang bergantung pada akses AI dan lebih bergantung pada sama ada persekitaran maklum balas mengekalkan [[agency|agensi pelajar]] dan [[evaluative-judgment|pertimbangan evaluatif]] semasa pindaan.

Maklum balas rakan memperoleh tempatnya sendiri dalam urutan itu. [[scaffolding-srl-feedback-genai-human-peers|Gu, Chen dan Yan (2026)]] menjalankan dua kelas bahasa Inggeris selari (N = 118 pelajar sarjana muda tahun pertama di China; GenAI n = 56, rakan n = 62) melalui tiga kitaran [[self-assessment|penilaian kendiri]] sepanjang satu semester. [[scaffolding|Perancah]] GenAI meningkatkan literasi maklum balas sedikit tetapi dengan ketara berbanding semakan rakan manusia (ANCOVA p = 0.049, ηp² = 0.03). Pelajar GenAI memperhalus prompt secara berulang dan mengesahkan atau mencabar output yang tidak tepat. Pelajar kumpulan rakan memilih sumber mengikut kemudahan sosial dan pertimbangan evaluatif mereka dicemari oleh bias persahabatan. Semakan rakan mengekalkan nilai tersendiri untuk kesedaran audiens, dan itulah sebabnya penulis mencadangkan reka bentuk berbilang peringkat dengan maklum balas rakan tanpa nama dan bukan penggantian.

Kelebihan Gu et al. adalah kecil, dan mereka membacanya sebagai nyata tetapi tidak transformatif dengan sendirinya. Perancah guru, garis panduan prompt dan lembaran kerja melakukan kerja sokongan.

Sumbernya mungkin kurang penting daripada jamnya. Dalam 391 pelajar menengah Jerman, maklum balas yang ditulis guru dan maklum balas LLM tidak menghasilkan perbezaan yang signifikan dalam pindaan, penulisan kemudian, masa pada tugasan atau persepsi; posterior Bayes condong ke arah maklum balas guru pada penulisan kemudian tetapi mengekalkan antara satu perempat hingga dua per lima jisim di dalam rantau kesetaraan, dan hanya maklum balas AI segera yang menarik penilaian kegunaan dan motivasi yang lebih baik ([[meyer-teacher-ai-feedback-writing-2026|Meyer et al., 2026]]). Jika komen pusingan pertama boleh tiba semasa pelajar masih meminda, masa itu ialah sebahagian daripada reka bentuk yang melakukan kerja.

## Beri model satu rubrik, kemudian suruh ia menunjukkan langkahnya

Penjanaan yang dirujuk rubrik ialah bahagian yang boleh diautomasikan.

Keuntungan kualiti Farrokhnia et al. datang daripada prompt rantai pemikiran yang membawa model melalui penilaian langkah demi langkah terhadap rubrik argumentasi, bukan daripada arahan kosong untuk memberi maklum balas. Gu et al. memberi kumpulan GenAI mereka [[generative-ai|ChatGPT]]-4o dengan rubrik terlatih dan garis panduan prompt, dan itulah yang menjadikan output boleh disemak terhadap kriteria yang dinyatakan. Dalam kedua-dua kes, prompt ialah tempat kriteria anda masuk ke dalam sistem, dan jejak penaakulan itulah yang membolehkan anda melihat sama ada model menggunakannya.

[[zhan-boud-dawson-genai-feedback-engagement|Zhan, Boud, Dawson dan Yan (2025)]] menjadikan kualiti prompt sebagai engsel seluruh proses. Prompt yang kabur menghasilkan output generik yang tidak berguna, dan komen yang dijana boleh berhalusinasi, berat sebelah atau bertindih, yang mengalihkan semula pertimbangan evaluatif kepada pembaca. Kalibrasi lebih tajam lagi. Dalam Farrokhnia et al., kualiti maklum balas GenAI dikaitkan secara signifikan dengan kekuatan draf awal pelajar, manakala kualiti maklum balas guru tidak. Guru mengkalibrasi dengan lebih konsisten. Isipadu berskala. Kalibrasi tidak.

## Kekalkan kata akhir dan rekod dengan manusia

[[becerra-aicofe-feedback-2026|Becerra, Palma dan Cobos (2026)]] menerangkan AICoFE, yang menjalankan tiga model yang ditala secara bebas (GPT-4.1-mini, Gemini 2.5 Flash, Llama 3.1) pada skor rubrik dan pemerhatian [[qualitative-research|kualitatif]] untuk menghasilkan komen draf yang berasingan. Pensyarah kemudian menyusun mesej akhir dengan memilih ayat atau perenggan, dengan legenda yang menunjukkan model mana menyumbang apa. Model merangka. Pensyarah menyampaikan, dan hasil serahan itu ditandatangani oleh seorang yang telah membaca draf itu.

Aldino et al. menemui corak bantu-kemudian-sahkan yang sama dalam amalan biasa. Komponen [[machine-learning|pembelajaran mesin]] paling kerap menandakan "Memenuhi Objektif Pembelajaran" sebagai tercicir (20 daripada 21 guru telah meninggalkannya; 16 menerima tanda itu) dan "Hubungan Pelajar-Guru" (14 meninggalkan; 12 menerima). Guru memutuskan setiap cadangan berdasarkan pertimbangan profesional, dan itulah tujuan meletakkan mereka dalam gelung.

Dua belas daripada 21 guru Aldino et al. membuat pindaan aras ayat selanjutnya, dan corak dominannya ialah mengkalibrasi nada: memangkas pujian (f = 11), membuang cadangan (f = 9), membuang galakan (f = 8). Pindaan berkumpul dalam dimensi perhubungan, terutamanya Hubungan Pelajar-Guru (f = 24). Mereka melindungi keaslian dan suara profesional, dan kerja itu tidak boleh diautomasikan.

Pelajar ialah sisi lain pengesahan itu, dan akaun mereka tentang pembahagian kerja hampir sama dengan yang disyorkan. Dalam kumpulan fokus 20 pelajar sarjana muda, maklum balas pensyarah dihargai kerana bersifat perhubungan, peribadi dan dipacu pakar, manakala maklum balas yang dijana AI dibaca sebagai tidak peribadi dan berpotensi tidak adil; pelajar yang sama terbuka kepada model hibrid di mana pensyarah membaca kerja mereka dan menambah komen model ([[fong-chatgpt-feedback-evaluations-2026|Fong et al. (2026)]]). Kajian yang sama mendapati pertimbangan mereka selari dengan ChatGPT pada kekhususan dan kebolehtindakan tetapi menyimpang pada ketepatan masa dan kepositifan, jadi dimensi di mana keputusan model itu sendiri boleh dipercayai lebih sempit daripada rubrik penuh.

## Ajar pelajar membaca komen itu

Literasi maklum balas ialah prasyarat, dan ia tidak diagihkan secara sekata.

[[hawkins-feedback-literacy-ai-essay-writing|Hawkins, Taylor-Griffiths dan Lodge (2026)]] meminta 32 pelajar psikologi melakukan tugasan esei 25 minit yang dirakam skrin dengan akses tanpa had kepada ChatGPT, kemudian menonton rakaman itu semula dalam temu bual yang dirangsang video. Literasi maklum balas ialah satu-satunya peramal positif yang signifikan bagi gred esei (β = 0.46, p = .017). Kekerapan penggunaan GenAI, [[trust|kebolehpercayaan sumber]] dan [[prior-knowledge|pengetahuan sedia ada]] tidak meramal prestasi, satu perkara yang juga dinyatakan oleh [[feedback-futures-genai|Zhan, Wood, Carless dan Yan (2026)]] dalam editorial isu khas mereka. Kurang daripada satu pertiga pelajar membandingkan output AI dengan sumber internet lain. Separuh menyatakan pengelakan AI secara sengaja untuk [[academic-integrity|integriti akademik]] atau kerana mereka mahu esei itu dalam kata-kata mereka sendiri. Kebanyakan meminta maklum balas aras tugasan, yang kurang dipindahkan kepada tugasan lain.

Kedua-dua keterlaluan itu kelihatan dalam pasangan penulis IELTS yang diterangkan oleh Zhan et al. Seorang pelajar berliterasi rendah menulis prompt kabur, mendapat maklum balas generik, mempercayainya atau menyalinnya secara berlebihan, dan terlibat secara dangkal. Seorang pelajar berliterasi tinggi menulis prompt yang dirujuk kriteria, membuat susulan, menyemak silang sumber dan memantau pindaan. Perbezaannya ialah arahan dan tabiat, bukan akses alat.

Beritahu pelajar secara langsung bahawa komen model boleh berhalusinasi, berat sebelah atau bertindih, dan pelajar itu memiliki pindaan tersebut. Bingkaikan output sebagai pendapat draf yang perlu dinilai dan bukan jawapan untuk disalin. Kemudian minta perbandingan itu, kerana kurang daripada satu pertiga pelajar melakukannya tanpa disuruh.

## Apa yang pensyarah silap tentang perkara ini

Lebih banyak komen bermakna lebih banyak maklum balas. Komen murah untuk dihasilkan dan mahal untuk dihadam, dan kekangan itu terletak di sisi pelajar dalam gelung. Komen AI yang dinilai lebih tinggi oleh Farrokhnia et al. tidak menghasilkan lebih banyak pindaan daripada komen guru.

Model yang lebih baik akan membaiki output generik itu. Kegagalan alat Deakin ialah kegagalan skop: ciri aras ayat, satu jalur penyuntingan salinan yang sempit. Zhan et al. meletakkan pembaikan itu pada prompt, rubrik atau manusia, bukan pada model yang lebih besar. Pasangan penulis IELTS itu ialah demonstrasinya; alat yang sama, tabiat berbeza, hasil berbeza.

Menyediakan alat itu ialah intervensinya. Penggunaan berjalan pada sekitar 13% pelajar sarjana muda dan 12% pelajar pascasiswazah apabila alat itu pilihan. Selebihnya soalan reka bentuk ialah apa yang berlaku kepada 87% yang lain.

Penjimatan masa itu automatik. Ditanya apa yang diberikan oleh alat maklum balas AI kepada mereka, 21 guru menyebut penjimatan masa hanya jarang (n = 2). Mereka menyebut refleksi (n = 14), bahasa dan struktur yang lebih baik (n = 11) dan pengenalpastian komponen yang tercicir (n = 10) jauh lebih kerap. Penyuntingan (f = 32) dan pembuangan (f = 27) mendominasi kerja pindaan mereka, dengan penambahan jarang (f = 8). Apa yang muncul ialah satu draf dan satu prompt diagnostik. Apa yang juga muncul ialah kerja semakan, kalibrasi dan pengesahan. [[ai-save-instructor-time|Soalan beban kerja]] ialah yang paling kerap dijanjikan akan hilang, dan GenAI mengagihkan semula kerja guru dan bukan menghapuskannya.

Penilaian kepuasan memberitahu anda bahawa komen itu tepat. Dalam perintis Deakin, penilaian purata yang positif wujud bersama ralat yang ditandakan oleh pelajar. Ambil sampel output itu terhadap bacaan anda sendiri bagi draf yang sama dan catat di mana model itu generik, salah atau menyanjung.

## Apa yang akan datang kembali kepada anda

**"Maklum balas AI tidak peribadi."** Selalunya benar, dan itulah sebabnya kata akhir dikekalkan dengan manusia. AICoFE wujud kerana prosa model yang generik bukan apa yang patut diterima oleh pelajar: pensyarah memilih, menyunting dan menandatangani mesej akhir. Kedua puluh satu guru dalam Aldino et al. menulis semula nada atas sebab yang sama. [[personalized-learning|Pemperibadian]] ialah tugas anda dalam reka bentuk ini, dan model itu melakukan kerja persediaan.

**"Pelajar saya tidak akan membaca maklum balas juga."** Mereka membaca kurang daripada yang kita harapkan, dan bukti menunjukkan pembaikannya ialah reka bentuk dan bukan isipadu. Tindak balas dalam perintis Deakin berjalan pada sekitar 13% dan 12%. Komen Farrokhnia et al. yang dinilai lebih tinggi tidak menghasilkan pindaan tambahan. Apa yang membuat perbezaan ialah urutan yang memaksa penglibatan, penilaian kendiri kemudian maklum balas rakan kemudian kritikan AI, serta tiga kitaran pindaan sepanjang semester yang menghasilkan perbezaan literasi maklum balas yang boleh diukur.

**"Ini bukan apa yang pelajar bayar."** Maka jangan biarkan AI menjadi satu-satunya suara yang mereka dengar daripada anda. Versi yang boleh dipertahankan memberi pelajar lebih banyak detik maklum balas sementara anda menghabiskan jam anda pada bahagian yang padat dengan pertimbangan: kata akhir, kalibrasi, komen yang membawa autoriti anda. Apa yang pelajar hilang di bawah penggunaan yang cuai ialah koheren antara kriteria, komen dan hasil. Nyatakan pelengkap itu melalui urutan, perbandingan, penyuntingan dan tadbir urus, dan bantahan itu hilang kekuatannya. Biarkan dua sumber bersebelahan dan ia tidak hilang kekuatannya.

**"Saya tidak ada masa untuk menyemak semua yang ditulis model."** Maka jangan semak semuanya. Automasikan jalur di mana ralat murah untuk ditangkap, kerja bahasa aras ayat, dan ambil sampel output aras pertimbangan terhadap draf yang sudah anda gred. Angka Aldino memberitahu anda apa yang perlu dicari: nada, maklumat salah, pujian berlebihan, pertindihan.

## Apa yang perlu dilakukan minggu ini

**1.** Susun set komen terakhir anda sendiri kepada pembetulan aras bahasa dan keputusan aras pertimbangan, dan kira setiap longgokan.

**2.** Tulis prompt langkah demi langkah yang dirujuk rubrik yang akan anda berikan kepada model, dan ujinya terhadap tiga draf yang sudah anda gred.

**3.** Ambil sampel output terhadap komen anda sendiri dan catat di mana model itu generik, salah atau menyanjung.

**4.** Susun satu tugasan sebagai penilaian kendiri, kemudian maklum balas rakan, kemudian kritikan AI, dan beritahu pelajar bahawa AI itu ialah pendapat draf yang mereka dijangka cabar.

**5.** Minta satu perbandingan terhadap sumber kedua atau terhadap kriteria, kerana kurang daripada satu pertiga pelajar melakukannya tanpa disuruh.

**6.** Catat berapa banyak maklum balas akhir datang daripada model dan berapa banyak yang anda ubah. Penjejakan kurasi AICoFE ialah model bagi rekod itu.

**7.** Perhatikan jurang pakar-novais. Pensyarah dengan lebih daripada lima tahun pengalaman melaporkan lebih banyak masalah dengan output alat itu berbanding rakan sekerja yang kurang berpengalaman, yang menghargai perancah itu. Jika rakan sekerja berpengalaman anda melihat lebih banyak kegagalan daripada anda, itu maklumat tentang kalibrasi anda sendiri.

## Ke mana untuk pergi seterusnya

[[feedback]] ialah konsep payung bagi keseluruhan sistem: penyediaan, gelung, tindak balas dan konteks pentaksiran. [[ai-feedback-quality|Kualiti maklum balas AI]] merangkumi apa yang menjadikan komen yang dijana tepat, berguna, tepat pada masanya dan kukuh dari segi pedagogi, dan soalan praktikalnya ialah gabungan bahagian mana yang menghasilkan maklum balas yang lebih baik pada skala besar.

Soalan tentang apa yang sepatutnya dimaksudkan oleh gred apabila AI terlibat, termasuk penggantian konstruk, bukti proses yang disahkan dan peraturan integriti, tergolong dalam [[redesign-assessment-ai-era|mereka bentuk semula pentaksiran dalam era AI]] dan [[assessment-validity|kesahan pentaksiran]] dan bukan di sini. Untuk kes khas pengajaran penulisan, lihat [[writing-instruction-ai-best-practices|amalan terbaik untuk pengajaran penulisan dalam konteks AI]].
