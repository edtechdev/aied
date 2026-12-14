---
connected_resources: [lesson-md, liascript, onmicro-ai, teacher-dev]
title: Platform Edtech
created: "2026-12-14T13:18:31-05:00"
updated: "2026-12-14T13:18:31-05:00"
translation_of: "concepts/edtech-platform"
source_updated: "2026-12-04T14:25:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [designing-educational-ai-software]
type: concept
foundations: [ai-education]
pedagogy: [online-teaching-and-learning]
technology: [adaptive-learning, generative-ai, llm, personalized-learning, edtech-platform]
ethics: [equity-in-ai-education]
level: [k 12, higher ed]
confidence: high
connected_concepts: [personalized-learning, adaptive-learning, intelligent-tutoring, learning-analytics, student-modeling, knowledge-tracing, automated-assessment, formative-assessment, generative-ai, llm, open-source, ai-literacy, student-experience, teacher-role, k-12, higher-ed, equity-in-ai-education, privacy, governance, culturally-relevant-pedagogy, stem-education, educational-technology-developers]
connected_articles: [typology-generative-ai-tools-education-2026, making-ai-tutoring-productive-mastery-math-2026, one-click-away-khanmigo-two-year-school-experiment-2026, access-not-enough-ai-tutoring-2026, oatutor-open-source-adaptive-tutor-2023, mooc-to-maic, ai-lms-middle-school-longitudinal, moreno-guaicha-ai-lms-systematic-review-2026, taklif-ai-interest-based-personalized-assignments, edusim-llm-robotic-simulation-education-2026, teachy-mini-generative-social-robot-higher-ed-2026, hypergamification-game-engine-lms, edtech-design-time-generative-ui, lata-ferpa-compliant-local-llm-autograder, vismatic-secure-sandbox-cs-education, learnmate2-llm-adaptive-learning, privacy-aware-classroom-incident-recognition-2026, raza-farooq-aied-review-2020-2025, credentials-carry-evidence-ai-agents-2026, breideband-community-builder-cobi-2026, xai-teachers-trust-edtech-recommendations-2026, edtech-privacy-deferral-2026, synthetic-educational-data-structural-fidelity-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*
> **Platform Edtech** — sistem digital, sistem pengurusan pembelajaran (LMS), sistem tutoran dan persekitaran [[online-teaching-and-learning|pembelajaran dalam talian]] yang melaluinya AI disampaikan kepada pelajar dan pendidik. Dalam [[ai-education|AI dalam pendidikan]], platform ialah *lapisan infrastruktur* yang menentukan sama ada sesuatu keupayaan AI sampai kepada pelajar, bagaimana ia digunakan (terbuka berbanding proprietari, bersepadu berbanding berdiri sendiri), dan siapa yang boleh mengakses, menyesuaikan serta menilainya. Penyelidikan meneliti platform daripada pelbagai sudut: reka bentuknya, kekangan pengambilan dan penglibatannya, tadbir urus institusinya, dan implikasi ekuitinya.([[access-not-enough-ai-tutoring-2026|Robinson et al., 2026]]) ([[oatutor-open-source-adaptive-tutor-2023|Pardos et al., 2023]])

## Soalan untuk difikirkan

- Fikirkan alat tutoran atau maklum balas AI terakhir yang anda temui. Sekarang fikirkan di mana ia sebenarnya 'tinggal' — LMS, platform atau aplikasi yang membungkusnya. Adakah bekas itu terasa seperti wahana penyampaian yang neutral, atau bolehkah pilihan reka bentuknya (terbuka berbanding proprietari, bersepadu berbanding berdiri sendiri, awan berbanding setempat) mengubah apa yang anda boleh lakukan dengannya?
- Satu kajian mendapati hampir separuh pelajar tidak pernah menggunakan platform tutoran AI yang direka dengan baik, dan pengguna tegar condong kepada pelajar berpencapaian lebih tinggi. Jika sesuatu alat berkesan 'pada dasarnya' tetapi pelajar tidak menggunakannya, adakah keupayaan atau platform itu masalah sebenar? Apakah maknanya bagi cara anda menilai edtech?
- Platform AI proprietari boleh menyekat penyelidik kepada segelintir sistem tertutup, manakala platform terbuka seperti OATutor membenarkan sesiapa melakukan 'fork', bereksperimen dan menerbitkan. Apakah yang mungkin hilang — bagi penyelidikan, ekuiti dan autonomi institusi — apabila pendidikan AI disampaikan melalui platform tertutup yang legap?
- Sejauh mana model perniagaan sesuatu platform — siapa membayar, siapa memiliki data, apa yang dioptimumkan — membentuk pembelajaran yang sebenarnya berlaku di atasnya? Di mana anda akan melihat untuk menemui pengaruh itu?
- Sesetengah platform 'AI-native' baharu menggantikan model MOOC satu-video-untuk-ramai-pelajar dengan bilik darjah [[agentic-ai|berbilang ejen]] yang dibina di sekeliling setiap pelajar. Sebelum membaca lebih lanjut, apakah yang anda bimbang hilang apabila pengajaran menjadi satu-ke-satu dengan ejen dan bukan satu-ke-banyak dengan pengajar?

## Pengenalan

Platform terletak antara model atau keupayaan AI dan pelajar. Ia ialah bekas yang membungkus tutoran, pentaksiran, maklum balas dan pentadbiran menjadi sesuatu yang boleh digunakan — dan, yang penting, ia membentuk hasil pembelajaran melalui pilihan reka bentuknya, kebolehcapaiannya dan model perniagaan di bawahnya. Konsep ini merangkumi sistem pengurusan pembelajaran seperti Moodle, platform dalam talian berskala besar seperti MOOC, sistem [[intelligent-tutoring|tutoran pintar]] khusus, dan platform kursus agentik atau AI-native yang muncul. Menamakan bekas itu bukanlah sama dengan menamakan pengarangnya: platform ialah sistem yang digunakan, manakala pihak berkepentingan yang menentukan apa yang dilakukannya ialah [[educational-technology-developers|pembangun teknologi pendidikan]] — yang penting di sini kerana penemuan pengambilan, kecenderungan ekuiti dan perolehan di bawah biasanya merupakan akibat daripada pilihan reka bentuk yang dibuat sebelum sesuatu platform sampai ke bilik darjah.

## Apa yang dilakukan platform dalam AI dalam pendidikan

Platform dalam AI dalam pendidikan menjalankan beberapa fungsi yang berbeza:

- **Menyampaikan pengajaran dan tutoran** — bekas bagi [[intelligent-tutoring|Tutoran AI]] dan sistem [[intelligent-tutoring|tutoran pintar]], daripada tutor terbenam LMS hingga platform tutoran adaptif berdiri sendiri.
- **Mengurus persekitaran pembelajaran** — organisasi kursus, pendaftaran, penjejakan kemajuan dan pentadbiran yang disediakan platform LMS tradisional.
- **Mengehos pentaksiran dan maklum balas** — tempat [[automated-assessment|pentaksiran automatik]], [[formative-assessment|pentaksiran formatif]] dan [[feedback|gelung maklum balas]] berjalan.
- **Mengumpul dan menganalisis data pembelajaran** — substrat bagi [[learning-analytics|analitik pembelajaran]] dan [[student-modeling|pemodelan pelajar]].
- **Mentadbir akses dan penggunaan** — keputusan tentang [[open-source|sumber terbuka]] berbanding proprietari, setempat berbanding awan, dan institusi serta pelajar mana yang boleh menggunakannya.

## Penemuan utama daripada penyelidikan

### Pengambilan, bukan keupayaan, sering menjadi kekangan pengikat

Platform boleh berkesan pada dasarnya tetapi gagal dalam amalan jika pelajar tidak menggunakannya. Dua [[rct|RCT]] bagi platform tutoran [[ai-literacy|literasi AI]] (membaca) mendapati bahawa **hampir separuh pelajar kawalan tidak pernah menggunakan platform itu** dan pengguna purata hanya 2–5 minit seminggu — jauh di bawah dos yang diperlukan untuk keuntungan membaca. Tutor penglibatan secara bersemuka meningkatkan penggunaan dan penglibatan dengan ketara tetapi masih tidak menghasilkan keuntungan pencapaian, dan pengguna platform condong kepada pelajar berpencapaian lebih tinggi, menimbulkan kebimbangan ekuiti.([[access-not-enough-ai-tutoring-2026|Robinson et al., 2026]])

Urutan sama pentingnya dengan keupayaan: tinjauan lebih 100 kajian AI dalam pendidikan (2020–2025) meletakkan platform hujung-ke-hujung di puncak tindanan pengambilan, dan berhujah bahawa institusi patut menyelesaikan pentaksiran formatif, kapasiti kepimpinan dan norma bersama sebelum membeli platform yang menskalakannya ([[raza-farooq-aied-review-2020-2025|Raza & Farooq (2025)]]).

Jurangnya pada aras mesej, bukan log masuk: dalam RCT berkelompok dua tahun, 96% pelajar mencuba Khanmigo tetapi pelajar median menghantar mesej kepadanya dalam hanya 17% sesi di mana mereka membuat kesilapan, dan ~14.5% mesej membawa soalan matematik atau langkah penaakulan yang tulen — pada \$15 setiap pelajar setahun ([[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos dan Low, 2026]]).

Kekangan pengikatnya ialah di mana AI duduk di dalam platform: dalam percubaan sekolah menengah 6,000 pelajar, kesan yang diukur datang daripada titik sentuh berstruktur di dalam persekitaran latihan — 2.0 penggunaan "bantu saya bermula", 2.3 panduan langkah demi langkah selepas kesilapan dan 3.2 penjelasan langkah bagi setiap pelajar penguasaan — manakala akses AI semata-mata menambah sedikit ([[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos et al. (2026)]]).

### Alat yang dilaporkan digunakan pendidik, dan apa yang menghalang akses

Sensus jarang bagi pilihan platform yang dilaporkan pendidik datang daripada tipologi 2026 yang dibina daripada 211 pendidik di sembilan negara. Alat yang sampai ke bilik darjah secara tidak seimbang ialah alat yang mempunyai lapisan percuma, kerana versi percuma yang tersedia secara awam merupakan kriteria kemasukan, dan entri yang paling banyak dicalonkan ialah pembantu serba guna dan penjana media dan bukan platform yang dibina khas. Kira-kira separuh daripada lima puluh alat yang disenaraikan menghasilkan imej, audio, video atau dek slaid, manakala pembantu berasaskan dokumen (NotebookLM, Elicit, SciSpace, Humata, Research Rabbit) membentuk kelompok paling koheren dalam kategori penyelidikan. Sistem [[intelligent-tutoring|tutoran]] khusus muncul sebagai kumpulan kecil yang [[discipline-specific-aied|khusus subjek]] dan bukan pusat penggunaan yang dilaporkan — yang membingkaikan masalah pengambilan di atas dalam tetapan lebih luas, di mana sesuatu platform bersaing untuk perhatian dengan alat serba guna yang sudah dibuka oleh pelajar dan pengajar.([[typology-generative-ai-tools-education-2026|Bower et al., 2026]])

### Model platform penting: terbuka berbanding proprietari

- **Platform proprietari** mencipta halangan kepada penyelidikan: penyelidik yang mahu mereplikasi atau melanjutkan eksperimen [[adaptive-learning|pembelajaran adaptif]] sering terbatas kepada sebilangan kecil platform tertutup.
- **Platform terbuka** merendahkan halangan ini. **OATutor** ialah sistem tutoran adaptif sumber terbuka pertama yang dibina atas prinsip ITS — asas kod berlesen MIT dengan pustaka kandungan algebra Creative Commons, anggaran penguasaan [[knowledge-tracing|penjejakan pengetahuan]], serta ujian A/B terbina dalam — membenarkan penyelidik melakukan 'fork', bereksperimen dan menerbitkan sistem hujung-ke-hujung yang lengkap.([[oatutor-open-source-adaptive-tutor-2023|Pardos et al., 2023]])
- **Ketelusan diletakkan di hadapan.** Dalam audit 48 dasar platform yang sama, pengumpulan data dan perkongsian pihak ketiga didedahkan secara perbandingan baik manakala pendedahan dan kebertanggungjawaban khusus AI ketinggalan, dan 16 daripada 48 platform (33%) tidak membuat pendedahan AI yang bermakna walaupun ciri AI kelihatan ([[edtech-privacy-deferral-2026|Nair & Greenstadt, 2026]]).

- **Keterbukaan muncul sebagai pengambilan, bukan hanya sebagai kemudahan penyelidikan.** Merentas 43 kajian AI di dalam sistem pengurusan pembelajaran, Moodle mengehos 44.4% pelaksanaan, yang dianggap oleh penulis berpunca daripada API REST dan sokongan LTI-nya; Canvas dan Blackboard masuk kebanyakannya melalui API analitik perusahaan ([[moreno-guaicha-ai-lms-systematic-review-2026|Moreno-Guaicha et al., 2026]]).

- **API LMS mengehadkan apa yang boleh ditaksir oleh platform bersepadu permainan.** Perintis hipergamifikasi yang menjana dunia boleh dimainkan daripada kandungan Blackboard tidak dapat memaparkan soalan aneka pilihan atau berakhir terbuka, kerana token berskop pelajar tidak mengembalikan kandungan soalan dan tiada titik hujung wujud untuk menyiarkan jawapan masa jalan ([[hypergamification-game-engine-lms|Yusubov et al., 2026]]).

Platform boleh mentadbir bila dan di mana kerja yang ditaksir berlaku, bukan hanya apa yang ditaksirnya: saval.app adalah khusus bilik darjah secara reka bentuk, dan pengajar melancarkan kod kuiz khusus sesi semasa tutorial yang dijadualkan. Dengan pencegahan salin dan tampal serta jejak audit yang boleh ditanya selepas setiap sesi, persoalan integriti disingkirkan oleh sampul penyampaian dan bukan dijawab oleh pengesan ([[durrani-gamified-pbl-unesco-assessment-2026|Durrani, 2026]]).

- **Pengasingan dan kos ialah pemboleh ubah reka bentuk platform.** VISMATIC menggandingkan kontena tanpa akar — yang, tidak seperti JupyterHub, menghalang pergerakan sisi dan kompromi hos — dengan telemetri proses peringkat API, menjalankan 19 pelajar dan 1,880 peristiwa direkod pada satu nod Raspberry Pi 5 yang dinilai untuk 10 hingga 20 ([[vismatic-secure-sandbox-cs-education|Arroyo et al. (2026)]]).

### Platform AI-native membentuk semula pendidikan dalam talian

Paradigma platform itu sendiri sedang berkembang. **MAIC** (Massive AI-empowered Course) menggantikan model "satu video untuk N pelajar" MOOC dengan bilik darjah berbilang ejen yang dipacu [[llm|LLM]] — "N ejen untuk 1 pelajar" — menggunakan ejen [[teacher-role|Guru]], Pembantu, Rakan Sekelas dan Penganalisis khusus untuk menyampaikan pembelajaran diperibadikan yang adaptif secara berskala. Ia mengurangkan pengeluaran kursus daripada ~\$25K/60 jam kepada bawah \$2/30 minit.([[mooc-to-maic|Yu et al., 2024]]) Begitu juga, reka bentuk LMS bersepadu AI mencadangkan peralihan melampaui platform aliran kerja semata-mata ke arah sokongan pengajaran masa nyata dengan AI berpagar dasar (terbatas), petunjuk formatif, ulang kaji berselang dan [[visualization|papan pemuka]] guru.([[ai-lms-middle-school-longitudinal|Etchie et al., 2026]]) Pada hujung lain spektrum penggunaan, AI terbenam bilik darjah mesti terbukti boleh dilaksanakan dalam persekitaran fizikal sebenar. Community Builder ([[breideband-community-builder-cobi-2026|CoBi]]) — platform seluruh bilik darjah yang menggunakan [[speech-and-voice-technologies|pengecaman pertuturan]] dan pemahaman bahasa untuk memvisualisasikan wacana kolaboratif kumpulan kecil — berjaya digunakan merentas bilik darjah sekolah menengah yang bising menggunakan mikrofon biasa dan saluran paip awan yang boleh diskalakan, menunjukkan bahawa infrastruktur AI pertuturan masa nyata boleh berfungsi dalam tetapan [[k-12]] autentik walaupun ketidakpadanan antara muka (pandangan guru berbanding pelajar tentang sama ada maklum balas itu pada aras kumpulan atau kelas) mencipta geseran penggunaan.

### Ciri platform berasaskan minat dan sedar konteks

Platform boleh memperibadikan melebihi data prestasi. **Taklif.AI** ialah platform dipacu LLM yang menjana tugasan kolej berdasarkan **minat kokurikulum dan konteks budaya** pelajar, selaras dengan [[culturally-relevant-pedagogy|pedagogi relevan budaya]] dan beralih daripada tugasan satu-saiz-sesuai-semua ke arah penglibatan yang dipacu minat.([[taklif-ai-interest-based-personalized-assignments|Kurdya et al., 2026]])

### Lapisan yang dibina khas di atas model umum

Sumbangan platform selalunya ialah struktur yang tiada pada model umum. [[learnmate2-llm-adaptive-learning|LearnMate^2]] membungkus LLM dalam perancangan pembelajaran, bantuan dalam konteks dan aktiviti responsif prestasi, dan dalam perbandingan 16 peserta ia mengatasi Khan Academy yang digandingkan dengan Gemini 2.5 Pro pada kedua-dua kuiz (M = 13.375 berbanding 10.875, p = .0126; 7.875 berbanding 5.875, p = .0012). [[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]] menterjemah arahan bahasa semula jadi kepada tingkah laku robot CoppeliaSim untuk pemula, berjaya pada 100% tugasan mudah tetapi 88.9% tugasan kompleks merentas 108 kes.

## Implikasi untuk reka bentuk dan penyelidikan

1. **Reka bentuk untuk pengambilan, bukan hanya keupayaan.** Keberkesanan platform bergantung pada sama ada pelajar benar-benar melibatkannya; struktur sokongan, orientasi dan penjadualan sama pentingnya dengan AI itu sendiri.([[access-not-enough-ai-tutoring-2026|Robinson et al., 2026]])
2. **Anggap struktur platform sebagai tuas ekuiti.** Siapa yang mendapat manfaat daripada platform bergantung pada akses, infrastruktur dan kekangan penglibatan — reka bentuk platform mesti diperiksa melalui lensa [[equity-in-ai-education|ekuiti]].([[access-not-enough-ai-tutoring-2026|Robinson et al., 2026]])
3. **Utamakan platform terbuka dan boleh diulang untuk penyelidikan.** Platform sumber terbuka seperti OATutor membolehkan penyelidikan pembelajaran adaptif yang boleh diulang dan asas bukti bersama.([[oatutor-open-source-adaptive-tutor-2023|Pardos et al., 2023]])
4. **Reka bentuk platform AI-native dengan tadbir urus dan sempadan.** Seni bina mengutamakan privasi, pengecilan data, log boleh diaudit dan akses berasaskan peranan adalah kritikal apabila platform menjadi bersepadu AI — bersambung dengan kebimbangan [[privacy|privasi]] dan [[governance|tadbir urus]].([[ai-lms-middle-school-longitudinal|Etchie et al., 2026]])
Privasi boleh dibina ke dalam saluran paip dan bukan ke dalam dasar: pengesan insiden bilik darjah yang dilatih pada trajektori pose tanpa nama mengekalkan isyarat wajah dan rupa kanak-kanak di luar sistem, walaupun setiap kaedah kehilangan ketepatan dalam pemindahan sifar-tembakan ke bilik darjah sebenar, di mana ketepatan terbaik model yang dicadangkan ialah 63.41% ([[privacy-aware-classroom-incident-recognition-2026|Parmar et al. (2026)]]).
5. **Jelaskan cadangan dalam bahasa domain guru.** Ciri AI platform memperoleh kepercayaan dan pengambilan apabila penjelasannya boleh difahami dan bermakna dari segi pedagogi: dalam eksperimen dalam subjek dengan alat cadangan pengumpulan AI (GrouPer), [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor et al. (2025)]] mendapati penjelasan dipacu domain yang dirangka dalam bahasa kurikulum meningkatkan kefahaman, kepercayaan dan penerimaan guru dengan ketara lebih daripada penjelasan kepentingan ciri mentah — dan penggunaan bilik darjah sebenar masih penting untuk penerimaan penuh.([[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor et al., 2025]])
6. **Pisahkan sistem yang menghasilkan bukti daripada sistem yang menggrednya.** Apabila ejen boleh menyelesaikan kursus bagi pihak pelajar, [[credentials-carry-evidence-ai-agents-2026|Srivastava (2026)]] berhujah platform mesti mengeluarkan bukti kontemporari yang boleh diperiksa tentang penaakulan pelajar dan tidak boleh menjadi penggred tunggalnya — persekitaran, pengeluar dan pengesah patut bebas.([[credentials-carry-evidence-ai-agents-2026|Srivastava, 2026]])
7. **Jana representasi pada masa reka bentuk, bukan pada masa jalan.** [[edtech-design-time-generative-ui|Neshaei et al. (2026)]] berhujah penyesuaian masa jalan tidak boleh disahkan secara berskala dan mencadangkan pengekodan kandungan sebagai kad semantik bebas-modal, yang daripadanya varian interaktif, audio, teks ringkas dan lebar jalur rendah dijana dan diluluskan pengajar sebelum pelepasan — menghapuskan kos inferens setiap pelajar, walaupun tiada prototaip dilaporkan.

## Salah faham lazim

**"Jika sesuatu platform berkesan pada dasarnya, pelajar akan menggunakannya."** Keupayaan dan pengambilan ialah masalah yang berasingan, dan pengambilan sering menjadi yang mengikat. Dalam RCT berkelompok dua tahun, **96% pelajar mencuba Khanmigo** — pengambilan hampir sejagat — namun pelajar median menghantar mesej kepadanya dalam hanya **17% sesi di mana mereka membuat kesilapan**, iaitu detik tepat alat itu dibina untuknya. Platform yang mencatat kelas belum mengubahnya.

**"Penggunaan diukur dengan log masuk."** Jurang yang bermaklumat berada pada aras mesej, bukan aras akaun. Dalam percubaan yang sama hanya **~14.5% mesej membawa soalan matematik yang tulen**. Sembilan puluh enam peratus pelajar mencipta peristiwa akses itu; kira-kira satu daripada tujuh interaksi mereka melakukan kerja intelektual. Melaporkan angka log masuk di sini akan menggambarkan kejayaan yang tidak wujud.

**"Terbuka berbanding proprietari ialah butiran pelesenan yang tidak mempengaruhi hasil."** Model platform membentuk apa yang boleh dilakukan institusi dengan sistem itu: platform [[open-source|terbuka]] seperti OATutor — tutor adaptif berlesen MIT dengan pustaka kandungan algebra Creative Commons, anggaran penguasaan [[knowledge-tracing|penjejakan pengetahuan]] dan ujian A/B terbina dalam — membenarkan jabatan memperlengkapi dan mengubah [[pedagogy|pedagogi]] sendiri, yang tidak dapat dilakukan platform tertutup. Lesen menentukan siapa yang boleh menjalankan eksperimen itu.

**"Platform yang berfungsi di satu institusi akan berfungsi sebagaimana ia digunakan."** Kesan platform berjalan melalui tadbir urus setempat: seni bina mengutamakan privasi, pengecilan data, log boleh diaudit dan akses berasaskan peranan yang menjadikan platform bersepadu AI boleh digunakan sama sekali, dan ia ialah keputusan institusi dan bukan ciri yang boleh disimpulkan daripada demonstrasi vendor.
