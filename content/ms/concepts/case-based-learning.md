---
title: Pembelajaran Berasaskan Kes
created: "2026-12-14T13:54:02-05:00"
updated: "2026-12-14T13:54:02-05:00"
translation_of: "concepts/case-based-learning"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [problem-based-learning, productive-failure]
technology: [generative-ai, simulation, intelligent-tutoring]
audience: [instructors, learners, researchers]
level: [higher ed]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [problem-based-learning, productive-failure, inquiry-based-learning, pedagogical-patterns, simulation, professional-training, legal-education, business-education, medical-education, nursing-education, critical-thinking, ai-literacy, hallucination-risk, human-in-the-loop-ai, assessment, higher-ed]
connected_articles: [trewren-ai-perioperative-case-based-learning-2026, higashitsuji-chatgpt-case-creation-nursing-2025, wei-ai-pbl-cbl-medical-dental-meta-analysis-2025, scaffolding-critical-engagement-genai-minority-students, ai-standardized-patient-scaffolding-medical-2026, genai-medical-education-transformation-review-2026, hardie-genai-nursing-scoping-review-2026, lorteau-sarro-ai-legal-education-2025, csaszar-ai-management-education-2026, ethics-education-meta-analysis-moral-outcomes-2026]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Sintesis**: Pembelajaran berasaskan kes mengajar melalui kes tertentu: pembentangan pesakit, pertikaian undang-undang, keputusan perniagaan, episod bilik darjah, atau sepasang contoh kontras. Kes itu membekalkan konteks, fakta dan kekaburan; pengajar merancang soalan dan perbincangan yang mengubahnya menjadi pembelajaran. Pendekatan ini ialah [[pedagogy|pedagogi]] tanda tangan dalam pendidikan undang-undang dan [[business-education|pendidikan perniagaan]], di mana kaedah kes dan [[socratic-method|penyoalan Sokratik]] telah lama menyusun bilik darjah, dan dalam [[medical-education|pendidikan profesion kesihatan]], di mana kes klinikal dan pesakit simulasi menyediakan latihan terkawal. Mekanisme pembelajarannya bertindih dengan [[problem-based-learning|pembelajaran berasaskan masalah]] dan [[productive-failure|kegagalan produktif]], tetapi ia bukan perkara yang sama: kes biasanya naratif terbatas dengan ruang masalah yang direka, manakala pembelajaran berasaskan masalah bermula daripada masalah tidak berstruktur yang disiasat pelajar. Bukti AI baharu menjanjikan tetapi sempit. Satu kajian kebolehlaksanaan perioperatif lima kes mendapati [[llm|LLM]] yang dibumikan menjawab 99.3% (543/547) soalan pelatih dengan wajar dan tidak menghasilkan kandungan rekaan. Satu kajian kebolehlaksanaan kejururawatan mendapati [[generative-ai|ChatGPT]] memendekkan masa penciptaan kes daripada 106 kepada 71 minit tanpa perubahan yang boleh diukur dalam kualiti perbincangan. Satu [[meta-analysis-systematic-review|meta-analisis]] enam percubaan rawak mendapati pembelajaran berasaskan masalah dan berasaskan kes yang dikuasakan AI meningkatkan pengetahuan dan kepuasan, tetapi hanya dua percubaan menguji pembelajaran berasaskan kes dan tinjauan itu tidak pernah menganalisis format itu secara berasingan. Literatur masih kekurangan kajian yang mengasingkan kualiti kes, pemudahcaraan perbincangan dan hasil pembelajaran dalam reka bentuk yang sama.

## Soalan untuk difikirkan

- Apakah yang menjadikan sesuatu kes itu kes, dan bukannya masalah perkataan yang panjang atau cerita yang dilampirkan kuiz?
- Bagaimanakah pembelajaran berasaskan kes berbeza daripada pembelajaran berasaskan masalah, dan mengapakah perbezaan itu penting bagi cara AI harus digunakan?
- Bahagian manakah dalam perbincangan kes yang harus dirancang lebih awal, dan yang manakah harus diserahkan kepada pertimbangan langsung pengajar?
- Apabila AI menjana sesuatu kes, apakah yang perlu disemak sebelum pelajar melihatnya? Apabila pelajar membincangkan sesuatu kes dengan [[intelligent-tutoring|tutor AI]], apakah yang perlu dilindungi?
- Mengapakah kes begitu lazim dalam pendidikan undang-undang dan perniagaan, dan apakah yang akan hilang daripada disiplin itu jika kes digantikan dengan ringkasan atau simulasi?
- Bukti apakah yang akan menunjukkan bahawa pengajaran berasaskan kes berkesan, dan bukannya bahawa pelajar menyukai kes itu atau menilai perbincangan itu tinggi?

## Pengenalan

Kes ialah hal tertentu yang terbatas. Ia memberikan pelajar satu situasi dengan pelaku, fakta, kekangan, dan biasanya keputusan atau diagnosis yang perlu dicapai. Kes itu tidak membawa pelajarannya sendiri. Pelajaran itu datang daripada soalan yang diajukan pengajar, perbandingan yang dibuat pelajar, dan penaakulan yang dizahirkan mereka dalam perbincangan. Sebab itulah pengajaran berasaskan kes ialah amalan reka bentuk, bukan sekadar genre bahan bacaan.

Istilah ini merangkumi sekeluarga teknik. **Pembelajaran berasaskan kes** biasanya merujuk kes berstruktur yang digunakan untuk mengaplikasikan pengetahuan dan membangunkan penaakulan klinikal atau profesional. **Kaedah kes** ialah tradisi undang-undang dan perniagaan mengajar melalui pendapat mahkamah rayuan atau situasi pengurusan, selalunya dengan penyoalan Sokratik. **Kajian kes** boleh bermaksud kes pengajaran, tetapi frasa yang sama juga menamakan [[research-methods-aied|reka bentuk penyelidikan]]; kajian kes tentang sesuatu sekolah bukanlah pelajaran berasaskan kes. **Kes kontras** mempertajam persepsi dengan meminta pelajar membandingkan dua atau lebih contoh yang berbeza pada ciri yang ingin pengajar mereka sedari. **Perbincangan kes** ialah lapisan pemudahcaraan yang mengubah kes bertulis menjadi penaakulan kolektif.

Teknik-teknik ini bertindih dengan [[problem-based-learning|pembelajaran berasaskan masalah]], [[inquiry-based-learning|pembelajaran berasaskan inkuiri]], [[simulation|simulasi]] dan [[productive-failure|kegagalan produktif]], dan sempadannya tidak selalu jelas dalam amalan. Perbezaan yang penting bersifat fungsian: reka bentuk berasaskan kes bermula dengan kes yang telah dipilih atau ditulis untuk tujuan pengajaran, dan pengajar menggunakannya untuk menjadikan cara penaakulan tertentu kelihatan.

## Apakah yang dikira sebagai pembelajaran berasaskan kes

Perbezaan pertama memisahkan CBL daripada pembelajaran berasaskan masalah. PBL bermula dengan masalah tidak berstruktur dan meminta pelajar mengenal pasti apa yang perlu mereka pelajari, menyelidiknya, dan kembali dengan penyelesaian. Masalah itu mungkin berupa kes, tetapi ciri penentunya ialah inkuiri berpandukan pelajar. Pembelajaran berasaskan kes lebih kerap bermula dengan kes yang disediakan dan set objektif pembelajaran yang ditetapkan; pengajar mungkin mengetuai analisis, menetapkan peranan, atau menggunakan kes itu untuk menggambarkan sesuatu keputusan. PBL dan CBL berkongsi pemudahcaraan dan konteks, tetapi mereka mengagihkan kawalan secara berbeza. Itu penting bagi AI: AI yang menjana kes menyokong reka bentuk CBL, manakala AI yang membimbing pelajar melalui masalah terbuka lebih dekat dengan PBL.

Perbezaan kedua memisahkan CBL daripada kajian kes penyelidikan. Kajian kes [[qualitative-research|kualitatif]] ialah kaedah untuk mengkaji sistem yang terbatas. Kes pengajaran ialah artifak yang direka. Perkataan yang sama muncul dalam kedua-duanya, dan banyak kajian menggunakan kajian kes sebagai kaedah penyelidikan tanpa mengajar melalui kes. Sesuatu halaman konsep perlu memisahkan erti pengajaran itu, jika tidak kiraan bukti akan menggelembung.

Perbezaan ketiga ialah antara format kes. Kes naratif penuh boleh menjangkau beberapa halaman dan memerlukan persediaan yang besar. Vignet pendek boleh dimuatkan dalam satu kelas atau pentaksiran. Set kes kontras sengaja memasangkan contoh yang berbeza pada ciri sasaran. Kes simulasi boleh interaktif, dengan pesakit piawai, [[conversational-ai|chatbot]], atau [[virtual-and-augmented-reality|persekitaran maya]] yang bertindak balas kepada pelajar. Format itu mengubah kerja kognitif: kes panjang menuntut sintesis dan pengutamaan, vignet menguji pengecaman, kes kontras menyokong diskriminasi, dan simulasi menambah pembuatan keputusan masa nyata.

## Mengapa kes berkesan

Kes ialah jambatan daripada pengetahuan abstrak kepada pertimbangan bersituasi. Ia memberikan pelajar konteks di mana konsep mempunyai akibat, dan menjadikan [[prior-knowledge|pengetahuan sedia ada]] kelihatan: pelajar perlu menyedari apa yang ditawarkan oleh kes itu, apa yang dibiarkannya kabur, dan prinsip manakah yang terpakai. Dalam pendidikan profesional, itulah tujuannya. [[legal-education|Pendidikan undang-undang]] menggunakan kes dan dialog Sokratik untuk mengajar pelajar membaca autoriti, membezakan prinsip yang diputuskan, dan menaakul daripada preseden. Pendidikan perniagaan menggunakan kes untuk berlatih analisis dalam ketidakpastian, selalunya dengan keputusan yang tiada satu jawapan betul. [[professions-education|Pendidikan profesion]] kesihatan menggunakan kes klinikal untuk melatih diagnosis, pengurusan dan komunikasi sebelum pesakit sebenar berisiko.

Mekanismenya bukan sekadar "contoh dunia sebenar". Sesuatu kes boleh realistik tetapi masih mengajar sangat sedikit jika perbincangan tidak pernah meminta pelajar mendiskriminasi, mewajarkan atau membandingkan. Reka bentuk yang lebih kukuh menggunakan kes untuk mencipta ruang masalah sebelum penjelasan, iaitu kaitan dengan [[productive-failure|kegagalan produktif]]: pelajar mencuba sesuatu kes, menemui had model semasa mereka, dan kemudian menerima pengajaran yang menangani jurang itu. Kes kontras mempertajamkan lagi perkara ini. Apabila dua kes berbeza pada ciri yang penting, pelajar dapat melihat ciri itu dan bukannya cerita permukaan. Kajian sedia ada tentang kursus GenAI tiga minggu untuk 78 pelajar persediaan etnik minoriti menggunakan pemodelan [[teacher-role|guru]] dengan kes kontras untuk menggerakkan pelajar daripada penyalinan cekap ke arah penciptaan bersama yang kritis ([[scaffolding-critical-engagement-genai-minority-students|Wang et al., 2026]]). Itu ialah reka bentuk perbandingan kes, bukan ujian pembelajaran berasaskan kes dalam undang-undang atau perniagaan, tetapi ia menunjukkan mekanisme itu dalam bilik darjah sebenar.

Kes juga membawa dimensi sosial. Perbincangan kes menjadikan penaakulan terbuka: pelajar mencadangkan tafsiran, mendengar alternatif dan menyemak semula. Soalan pengajar melakukan kerja yang tidak dapat dilakukan oleh buku teks. Sebab itulah menggantikan kes dengan ringkasan atau kuliah boleh mengekalkan kandungan sambil menghilangkan pembelajaran. Ia juga sebabnya AI yang menjawab soalan kes bagi pihak pelajar boleh memintas perbincangan walaupun jawapannya tepat. Kontras format itu mempunyai sokongan di luar kes: satu meta-analisis pengajaran etika mendapati hasil moral bertambah baik apabila penyampaian berasaskan perbincangan dan tidak berubah apabila kuliah semata-mata ([[ethics-education-meta-analysis-moral-outcomes-2026|Basarkod et al., 2026]]).

## Apa yang diubah oleh AI

Bukti baharu berkelompok di sekitar tiga penggunaan: menjana kes, menyampaikan kes, dan mensintesis bukti.

**Menjana kes.** [[higashitsuji-chatgpt-case-creation-nursing-2025|Higashitsuji, Otsuka dan Watanabe (2025)]] membandingkan penciptaan kes manual dan berbantukan ChatGPT oleh lapan fakulti kejururawatan. Masa penciptaan median menurun daripada 106.0 kepada 71.0 minit, perbezaan yang signifikan secara statistik, manakala beban yang dirasakan dan kualiti perbincangan tidak menunjukkan perubahan signifikan. Kajian itu ialah percubaan kebolehlaksanaan dengan sembilan pelajar dan silang tidak rawak terbuta, jadi ia menyokong penjimatan masa yang munasabah dan bukannya kesetaraan. Persoalan reka bentuk yang penting bukanlah sama ada model boleh menghasilkan kes. Ia ialah sama ada kes yang dijana mengekalkan penaakulan klinikal yang dimaksudkan oleh pengajar, dan sama ada sesiapa menyemaknya sebelum pelajar menggunakannya.

**Menyampaikan kes.** [[trewren-ai-perioperative-case-based-learning-2026|Trewren dan rakan sekerja (2026)]] membina lima kes perioperatif, memuatkannya ke dalam platform LLM tersuai, dan meminta empat pelatih anestesia menyoal siasat kes itu sebagai penilaian pesakit. Merentas 547 pasangan soalan-jawapan, 99.3% (543/547) dinilai wajar dan tiada yang direka; empat kegagalan itu ialah keengganan melaporkan maklumat yang terkandung dalam kes. Ini ialah bukti bahawa model yang dibumikan boleh mengekalkan kes itu secara konsisten di bawah penyoalan. Ia bukan bukti bahawa pelatih belajar lebih banyak daripada yang mereka akan pelajari daripada perbincangan kes konvensional, dan kajian itu tidak membandingkan kedua-duanya.

**Mensintesis bukti.** [[wei-ai-pbl-cbl-medical-dental-meta-analysis-2025|Wei dan rakan sekerja (2025)]] menyemak enam percubaan terkawal rawak pembelajaran PBL dan CBL yang dikuasakan AI dalam pendidikan perubatan dan pergigian. Empat percubaan memasuki meta-analisis pengetahuan, yang melaporkan peningkatan 46% dengan heterogeniti rendah; tiga menghasilkan skor kepuasan terkumpul 0.7. Penaakulan klinikal tidak dapat dikumpulkan kerana percubaan menggunakan instrumen yang berbeza. Hanya dua daripada enam percubaan menguji CBL, dan tinjauan itu tidak menganalisis PBL dan CBL secara berasingan. Hasilnya menggalakkan bagi reka bentuk kes dan masalah yang disokong AI, tetapi ia tidak memberitahu kita ciri kes manakah yang menghasilkan keuntungan itu.

Tinjauan di sekelilingnya menambah konteks tanpa menambah anggaran CBL yang bersih. [[hardie-genai-nursing-scoping-review-2026|Hardie dan rakan sekerja (2026)]] menemui pembelajaran berasaskan kes dalam tema simulasi tinjauan kejururawatan 103 kajian, bukan sebagai salah satu daripada empat kategori yang dinamakan. [[lorteau-sarro-ai-legal-education-2025|Lorteau dan Sarro (2025)]] menggambarkan AI sebagai pelengkap kepada pengajaran Sokratik dan simulasi undang-undang interaktif, tetapi tinjauan 82 karya mereka tidak menganalisis kaedah kes sebagai intervensi. [[csaszar-ai-management-education-2026|Csaszar dan rakan sekerja (2026)]] secara eksplisit tidak membincangkan pengajaran berasaskan kes; satu-satunya rujukan kes mereka ialah sampingan, dan mereka menyatakan bahawa sesetengah kajian kes telah digantikan dengan simulasi perniagaan. Pendidikan perniagaan dan undang-undang justeru membekalkan rasional institusi untuk kes, bukan bukti hasil. Reka bentuk seakan kes yang berdekatan termasuk [[ai-standardized-patient-scaffolding-medical-2026|pesakit piawai berperancah LLM]] dan [[genai-medical-education-transformation-review-2026|tinjauan pendidikan perubatan]] yang mengira pembelajaran berasaskan kes antara kategori aplikasinya.

## Mereka bentuk dan memudahcara kes dengan AI

- **Tulis kes di sekitar keputusan atau diskriminasi.** Kes tanpa pilihan yang berakibat menjadi bacaan. Nyatakan apa yang pelajar harus sedari, putuskan atau wajarkan, kemudian bina fakta dan kekaburan di sekitar sasaran itu.
- **Semak kes yang dijana terhadap penaakulan yang dimaksudkan.** AI boleh menghasilkan perincian klinikal atau undang-undang yang fasih tetapi salah dari segi struktur. Minta pakar subjek menyemak fakta, peninggalan dan laluan penaakulan sebelum kes itu sampai kepada pelajar.
- **Kekalkan kekaburan kes.** Kes yang dijana yang menyelesaikan setiap ketegangan mengajar pengecaman, bukan pertimbangan. Kekalkan maklumat tidak lengkap dan tafsiran bersaing yang menjadikan perbincangan perlu.
- **Gunakan kes kontras apabila sasarannya ialah diskriminasi.** Pasangkan kes yang berbeza pada ciri yang perlu disedari pelajar, dan minta mereka menjelaskan perbezaan itu dan bukannya sekadar mengelaskan setiap satu.
- **Lindungi perbincangan daripada penyampaian jawapan.** Jika tutor AI tersedia semasa kerja kes, hadkannya kepada soalan, petunjuk atau main peranan. AI yang membekalkan diagnosis atau kesimpulan undang-undang menghilangkan kerja kognitif yang sepatutnya dihasilkan oleh kes itu.
- **Taksir penaakulan, bukan ingatan tentang kes.** Minta pewajaran, diagnosis pembezaan, perbandingan atau memo keputusan. Kuiz tentang fakta kes boleh lulus manakala penaakulan yang mendasarinya tetap tiada.
- **Anggap pemudahcaraan pengajar sebagai sebahagian daripada reka bentuk.** Urutan soalan, saat penjelasan dan pengendalian salah langkah bukan hiasan. Ia menentukan sama ada kes itu menjadi kegagalan produktif atau kekeliruan.

## Had dan jurang bukti

Bukti itu tipis dalam cara yang khusus. Kajian perioperatif menguji sama ada model yang dibumikan boleh menjawab soalan tentang lima kes, bukan sama ada pengajaran berasaskan kes meningkatkan pembelajaran. Kajian kejururawatan menguji masa penciptaan kes dan kualiti perbincangan dengan sembilan pelajar. Meta-analisis mengumpulkan enam percubaan, hanya dua daripadanya menguji CBL, dan hasil pengetahuannya mencampurkan PBL dan CBL. Tinjauan undang-undang dan perniagaan menghuraikan penggunaan dan konteks institusi; ia tidak mengasingkan kesan kaedah kes. Kajian kes kontras ialah penilaian kursus, bukan perbandingan terkawal format kes.

Terdapat juga risiko konseptual. Sesuatu kes boleh diingati kerana ia hidup, bukan kerana ia menghasilkan kefahaman. Perbincangan boleh terasa produktif kerana pelajar bercakap, bukan kerana mereka menaakul. Bidang ini memerlukan reka bentuk yang memisahkan kes daripada pemudahcaraan, format daripada kandungan subjek, dan penglibatan segera daripada pemindahan tertunda. Sehingga itu, dakwaan yang jujur ialah kes ialah pedagogi profesional yang mantap dengan sokongan AI yang munasabah, bukan bahawa kes yang dikuasakan AI mempunyai kelebihan pembelajaran yang terbukti.

## Salah faham lazim

- **"Pembelajaran berasaskan kes hanyalah pembelajaran berasaskan masalah dengan cerita."** PBL ialah inkuiri berpandukan pelajar daripada masalah tidak berstruktur. CBL biasanya bermula dengan kes yang disediakan dan sasaran pengajaran yang lebih jelas.
- **"Kes yang realistik mengajar dengan sendirinya."** Realisme membekalkan konteks. Soalan, perbandingan dan tugasan pewajaran membekalkan pembelajaran.
- **"Kes yang dijana AI sedia untuk digunakan."** Kes yang dijana boleh fasih, munasabah dan salah. Ia memerlukan semakan pakar dan pemeriksaan terhadap penaakulan yang diundangnya.
- **"Jika pelajar menikmati perbincangan, kes itu berjaya."** Penglibatan bukan pemindahan. Hasilnya mesti diukur pada tugasan yang tidak dapat diselesaikan pelajar sebelum ini.
