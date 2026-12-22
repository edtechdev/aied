---
title: "Bias Otomasi"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-12T19:59:16-05:00"
type: concept
foundations: [cognitive-offloading, human-ai-collaboration, ai-literacy]
pedagogy: [metacognition]
ethics: [trust-calibration, automation-bias]
audience: [instructors, learners, administrators, software developers]
confidence: high
connected_faqs: [reducing-over-reliance, verify-ai-output]
translation_of: "concepts/automation-bias"
source_updated: "2026-12-11T13:05:00-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
connected_concepts: [trust-calibration, bias-mitigation, cognitive-offloading, human-in-the-loop-ai, explainable-ai, learning-analytics, recommender-systems-and-learning-paths, automated-assessment, scaffolding, self-efficacy, ai-detection, remote-proctoring, ai-literacy]
connected_articles: [shi-human-ai-complementarity-safety-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, human-in-the-loop-ai-scoring-national-assessment-2026, in-the-loop-educational-ai-learning-sciences-2026, factria-responsible-institutional-analytics-2026, ludia-udl-ai-thought-partner-2026, extended-minds-coupling-flexibility-2026, ground-truth-reliability-aied, polished-artifacts-fragile-engagement-2026, page-cognitive-partnership-cycle-human-ai-2026, eight-mode-ai-engagement-typology-2026, assessing-student-drive-framework-2025, sun-llm-nursing-education-professional-identity-2026, geoscience-field-learning-genai-2026, ahmadfard-interactive-oer-review-2026, alshahrani-health-sciences-ai-use-2026, ai-literacy-legal-translation-2026, morales-cevallos-ai-forensic-science-education-2026, rana-genai-design-thinking-2025, kim-overtrust-ai-literacy-2026, haiml-human-centered-ai-metacognitive-model-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, academic-erasure-complexity-ai-writing-2026, llm-fallacy-misattribution, surdilovic-diagnostic-deference-ai-faculty-2026, liu-teachers-detect-ai-factual-errors-2026, automation-bias-human-ai-review-2025, mason-framing-substitution-proxy-confidence-medical-2026]
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

> **Sintesis:** Bias otomasi adalah mode kegagalan manusia yang membuat keputusan berbantuan AI menjadi salah bahkan ketika sistemnya benar. Orang menerima rekomendasi otomatis yang akan mereka pertanyakan seandainya mereka sendiri mencapai kesimpulan yang sama, lalu berhenti mencari bukti yang seharusnya membantahnya. Dalam pendidikan, penilaian yang menentukan sudah diotomasi di beberapa titik — skor, penanda kesiapan, putusan pengawasan, label data acuan, petunjuk — sehingga bias itu melekat pada siapa pun yang menyetujui keluaran tersebut. Korpus memperlakukannya bukan sebagai sifat kepribadian melainkan sebagai properti sebuah alur kerja: ia muncul ketika verifikasi bersifat opsional, ketika keluarannya lancar, dan ketika pemeriksa menanggung biaya karena meragukan.

## Pertanyaan yang Perlu Dipertimbangkan

- Ketika seorang guru membatalkan keputusan algoritma, pembatalan itu biasanya merupakan pemeriksaannya. Apa yang terjadi pada pemeriksaan tersebut ketika guru percaya bahwa algoritma lebih tahu daripada dirinya?
- Dua kegagalan mungkin terjadi: menerima rekomendasi yang salah, dan menolak rekomendasi yang benar. Yang mana yang ditangkap oleh proses di institusi Anda, dan yang mana yang diberi imbalan?
- Jika sebuah dasbor menandai seorang siswa berisiko, apa yang harus Anda ketahui untuk menyanggahnya — dan dari mana pengetahuan itu datang?
- [[trust-calibration|Penelitian tentang kepercayaan]] memprediksi bahwa orang yang meragukan dirinya sendiri paling bergantung pada mesin. Apa maknanya bahwa korpus menemukan hal sebaliknya di antara para siswa?
- Pertimbangan siapa yang tergeser ketika AI menulis [[feedback|umpan balik]], menetapkan nilai, atau menyusun draf intervensi — dan apakah [[human-in-the-loop-ai|manusia dalam lingkar]] benar-benar memiliki kesempatan untuk campur tangan, atau hanya kesempatan formal?

## Pendahuluan

Para siswa dan [[teacher-role|guru]] sudah bekerja di samping sistem yang menghasilkan pertimbangan: penilai esai, [[visualization|dasbor]] keterlibatan, detektor pengawasan, model anotasi yang memproduksi label, petunjuk tutor. Setiap keluaran itu sampai kepada seseorang yang harus memutuskan apakah akan menerimanya, dan bias otomasi menamai kegagalan yang dapat diprediksi dari orang tersebut untuk memeriksa. Halaman ini membahas sisi manusia dari masalah itu. Bias di dalam model — data pelatihan yang miring, laju kesalahan yang tidak merata antar kelompok — didokumentasikan di [[bias-mitigation|mitigasi bias]]. Pertanyaannya di sini adalah apa yang terjadi setelah model berbicara.

Konsep ini penting bagi pendidikan karena manusia dalam lingkar jarang merupakan spesialis. Seorang guru yang memutuskan apakah akan mempercayai rekomendasi algoritmik tentang seorang siswa adalah pakar domain dengan tiga puluh siswa lain di ruangan dan tanpa jejak audit. Seorang penilai yang diperlihatkan skor mesin sebelum menilai esai diminta menyanggah sebuah angka yang tidak memiliki riwayat yang terlihat. Bias otomasi adalah yang membuat posisi-posisi itu sulit, dan itulah sebabnya "manusia meninjau keluarannya" lebih lemah sebagai pengaman daripada kedengarannya.

## Apa bias ini, dan apa yang bukan

Literatur memisahkan dua kesalahan. **Omisi** adalah kegagalan menyadari bahwa sistem otomatis tidak melakukan apa pun padahal seharusnya bertindak, atau bahwa sistem itu melewatkan kasus yang seharusnya ditangkapnya.

**Komisi** adalah menerima tindakan atau pertimbangan yang dihasilkan sistem secara keliru. Versi pendidikan adalah yang akrab: esai yang dinilai baik dan tidak dibaca ulang, siswa yang ditandai dan tidak diwawancarai, petunjuk yang diikuti tanpa pemeriksaan.

Tiga konsep tetangga mudah dikacaukan dengannya, dan korpus memisahkannya:

- [[trust-calibration|Kalibrasi kepercayaan]] adalah keadaan ketergantungan seseorang relatif terhadap keandalan sistem yang sebenarnya. Bias otomasi adalah kesalahan spesifik yang diizinkan oleh kalibrasi yang keliru, dan keduanya diukur dengan cara berbeda.
- [[cognitive-offloading|Pengalihan kognitif]] adalah mendelegasikan kerja mental kepada sebuah alat. Pengalihan bisa sehat; bias otomasi adalah apa yang terjadi ketika delegasi itu luput dari tinjauan.
- Bias di sisi model adalah properti sistem. Bias otomasi adalah properti interaksi, dan ia tetap tersedia bahkan ketika modelnya sepenuhnya akurat.

Ketidaksesuaian yang membuat hal ini jelas adalah bahwa bias otomasi tidak memerlukan kesalahan pada mesin. [[geoscience-field-learning-genai-2026|Tinjauan AI generatif dalam pembelajaran lapangan geosains]] membangun tiga mekanisme pada anchoring, bias konfirmasi, dan bias otomasi — penstrukturan perhatian, penjangkaran interpretatif, dan pemindahan otoritas — dan menyatakan terang-terangan bahwa tidak satu pun dari ketiganya memerlukan keluarannya salah.

## Mengapa keputusan pendidikan rentan

Lima titik menanggung sebagian besar risiko, dan masing-masing memiliki orang yang berbeda yang menyetujuinya:

1. **Penilaian dan umpan balik.** [[automated-assessment|Penilai otomatis]] dan penganalisis tulisan menghasilkan angka atau komentar yang dapat diterima manusia tanpa membaca ulang karyanya.
2. **Analitik dan peringatan dini.** [[learning-analytics|Dasbor analitik]] menyimpulkan partisipasi dan risiko dari data klik dan pengumpulan tugas, lalu menyajikan simpulan itu sebagai tanda. [[recommender-systems-and-learning-paths|Pemberi rekomendasi]] melangkah lebih jauh dan memberi peringkat apa yang harus dilakukan siswa berikutnya.
3. **Pengawasan dan deteksi kecurangan.** [[remote-proctoring|Sistem pengawasan]] dan [[ai-detection|alat deteksi]] memunculkan kecurigaan yang diputuskan manusia, sering kali di bawah tekanan waktu.
4. **Data acuan itu sendiri.** Ketika model menganotasi label yang kemudian diperlakukan penelitian sebagai kebenaran, biasnya masuk ke aparatus [[educational-measurement|pengukuran]].
5. **Bantuan yang menghadap pembelajar.** [[intelligent-tutoring|Petunjuk]], penjelasan, dan draf mengundang siswa menerima uraian tentang materi alih-alih membangunnya sendiri.

## Apa yang ditunjukkan korpus

### Guru yang tunduk pada skor dan rekomendasi

Pernyataan mekanisme yang paling jelas ada dalam karya yang menghadap guru. [[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe dkk. (2026)]] mendeskripsikan sistem diagnostik yang melihat kinerja dan waktu penyelesaian sementara [[motivation|motivasi]], riwayat belajar, dan dinamika kelas tetap tak terlihat bagi sistem itu, dan memperingatkan bahwa bias otomasi dapat mendorong guru tunduk pada rekomendasi yang dibangun di atas irisan tipis tersebut. Obat mereka bukan skor yang lebih baik melainkan sikap yang berbeda: ketika penjelasan lemah, guru harus lebih bersandar pada pengamatan mereka sendiri tentang bagaimana siswa berperilaku saat menggunakan AI.

Celah paling tajam ada pada titik pertimbangan. [[human-in-the-loop-ai-scoring-national-assessment-2026|Studi penilaian asesmen nasional (2026)]] meminta penilai meninjau skor mesin, dan penulisnya menamai mekanisme yang belum diuji itu secara langsung: apakah penilai yang diperlihatkan skor AI sebelum menilai akan terjangkar olehnya atau tunduk padanya belum diukur, dan mereka mengusulkan eksperimen penilai tersamar versus tak tersamar sebagai langkah berikutnya. Klaim manusia-dalam-lingkar dalam rancangan itu karenanya merupakan asumsi, bukan temuan — dan itu adalah versi rancangan yang baik.

Sebuah eksperimen pengawasan keselamatan kini memasok pengukuran pada latar yang berdekatan. Di seluruh 416 penilai dan 3,957 item, menyajikan kandidat model sebelum jawaban manusia memangkas akurasi penilai pada item yang dikerjakan model secara salah dari 36.7% menjadi 20.6%, sementara akurasi naik sebesar 7.3 poin pada item yang dikerjakan model secara benar ([[shi-human-ai-complementarity-safety-2026|Shi et al., 2026]]). Para penilai menjadi lebih akurat secara keseluruhan sekaligus lebih kurang mampu menangkap kesalahan yang justru mereka ada di sana untuk menangkapnya, dan itulah bias yang beroperasi sebagaimana dicurigai para penulis asesmen nasional: jawaban mesin menetapkan bingkai, dan manusia menyesuaikan diri di dalamnya.

Versi yang menghadap guru kini telah dijalankan pada konten alih-alih skor. [[liu-teachers-detect-ai-factual-errors-2026|Liu dkk. (2026)]] meminta 303 guru sekolah dasar meninjau dua belas jawaban AI yang mengandung kesalahan yang ditanam; 49,2% sama sekali tidak memberi tanda, dan d′ = 0,287 terhadap c = 1,105 menggambarkan kelalaian alih-alih kebutaan.

### Dasbor analitik dan klaim manusia-dalam-lingkar

[[in-the-loop-educational-ai-learning-sciences-2026|Tinjauan ilmu pembelajaran tentang AI pendidikan dalam lingkar (2026)]] memberi pola itu bentuk umumnya: dasbor menyimpulkan partisipasi dari klik, [[writing-education|umpan balik menulis]] otomatis mengutamakan ciri permukaan alih-alih argumen, dan lampu lalu lintas peringatan dini menafsirkan lintasan lebih dahulu. Bias otomasi memperkuat masing-masingnya, dan tinjauan itu memperlakukan [[trust|kepercayaan]] sebagai hasil sosioteksnis yang dibentuk oleh transparansi, kompetensi yang dipersepsikan, dan hak yang bermakna untuk membatalkan, bukan sebagai sikap yang stabil.

Dua rancangan dalam korpus menanggapi hal itu dengan serius. [[factria-responsible-institutional-analytics-2026|FACTRIA (2026)]] menjaga manusia dalam lingkar dengan menolak memberi rekomendasi: dalam studi think-aloud terhadap sebelas [[stakeholders|pemangku kepentingan]] yang membaca empat kasus analitik nyata, dikodekan dengan k Cohen 0.76, [[conversational-ai|chatbot]] itu mendukung interpretasi dan secara eksplisit menolak mengambil keputusan, dan penulisnya menandai bias otomasi serta penerimaan tanpa kritik sebagai risiko yang tersisa. [[ludia-udl-ai-thought-partner-2026|LUDIA (2026)]] mengarahkan setiap keluaran melalui seorang pendidik, lalu mengakui bahwa pengaman itu lebih lemah daripada penampakannya, karena pendidik yang paling mungkin menerima saran buruk adalah pendidik yang percaya bahwa LUDIA memahami [[universal-design-for-learning|desain universal untuk pembelajaran]].

Poin konseptual yang mengikat semuanya berasal dari [[extended-minds-coupling-flexibility-2026|uraian kopling-keluvesan tentang pikiran yang diperluas (2026)]]: kesempatan yang semata-mata formal untuk menerima atau menolak tidak menempatkan manusia di dalam produksi pertimbangan jika bias otomasi mengalahkannya. Pengawasan menuntut kesempatan substantif untuk campur tangan, dan tombol tolak yang tidak pernah ditekan bukanlah pengawasan.

### Data acuan dan anotasi LLM

Konsep itu mencapai pipeline penelitian melalui anotasi. [[ground-truth-reliability-aied|Analisis keandalan data acuan (2026)]] mendaftar risiko penggunaan LLM sebagai anotator: terlalu mempercayai keluaran tanpa verifikasi, validasi sirkular ketika model mengevaluasi keluarannya sendiri, dan degradasi diam-diam yang membuat label tetap tampak konsisten sementara melenceng menjadi salah. Bias otomasi di sini mencemari standar rujukan yang menjadi dasar penilaian setiap pengukuran berikutnya.

### Pembelajar dan otoritas epistemik

Bagi siswa, mekanismenya berkaitan dengan siapa yang dikreditkan atas pemikirannya. [[polished-artifacts-fragile-engagement-2026|Analisis CSCL atas artefak yang mengilap (2026)]] mendasarkan untaian sosio-kognitifnya pada bias otomasi — mengatribusikan kompetensi epistemik yang lebih besar kepada AI daripada yang wajar bagi situasinya — dan memasangkannya dengan untaian kedua di mana produk eksternal yang mengilap memicu penutupan. [[page-cognitive-partnership-cycle-human-ai-2026|Siklus kemitraan kognitif (2026)]] mendaftar bias otomasi di antara empat mode kegagalan yang membuat iterasi menggantikan pemikiran, bersama [[cognitive-offloading|pengalihan]], ilusi pemahaman, dan amplifikasi kesalahan rekursif. [[eight-mode-ai-engagement-typology-2026|Tipologi keterlibatan (2026)]] memperlakukannya sebagai satu mode dari delapan: menanyakan kepada model apa kata literatur adalah gerakan Oracle yang risiko khasnya adalah menerima jawabannya.

Dua makalah berargumen bahwa penyeimbangnya adalah disposisi, bukan aturan. [[assessing-student-drive-framework-2025|Kerangka Drive (2025)]] mengusulkan [[agency|agensi manusia]] yang aktif sebagai pengaman kognitif terhadap bias otomasi dan [[deskilling|atrofi keterampilan]] yang menyusul pengalihan. [[sun-llm-nursing-education-professional-identity-2026|Tinjauan keperawatan (2026)]], yang membaca 489 studi di 47 negara melalui akuisisi keterampilan Benner, teori beban kognitif, bias otomasi, dan pembentukan identitas Wenger, menyimpulkan bahwa alat yang sama membantu atau merugikan tergantung pada apakah ia menggantikan kerja yang asing bagi kompetensi atau kerja yang konstitutif bagi kompetensi itu.

### Ketika bias disebut sebagai risiko alih-alih diukur

Sebagian besar korpus mendaftar bias otomasi dalam model ancaman tanpa mengujinya, dan perbedaan itu penting bagi seberapa besar bobot yang dapat ditanggung konsep ini. [[ahmadfard-interactive-oer-review-2026|Tinjauan OER interaktif (2026)]] memasukkannya di antara risiko berulang yang menggerus agensi pembelajar dan guru, didaftar alih-alih diukur. [[alshahrani-health-sciences-ai-use-2026|Survei ilmu kesehatan (2026)]] membaca kekhawatiran [[ethics|etis]] 310 mahasiswa sebagai alasan untuk [[professional-training|pelatihan profesional]] yang mencakup bias otomasi secara eksplisit. [[ai-literacy-legal-translation-2026|Studi penerjemahan hukum (2026)]] menuntut pasca-sunting dan verifikasi diajarkan sebagai keterampilan yang dinilai, sambil menamai tekanan bias otomasi dan ilusi kualitas yang membuat kesalahan terjemahan mudah terlewat. [[morales-cevallos-ai-forensic-science-education-2026|Tinjauan ilmu forensik (2026)]] menemukan bias otomasi terdokumentasi dalam studi-studi yang disertakannya dan mengusulkan latihan berbasis kasus yang dibangun dari kegagalan yang dilaporkan. [[rana-genai-design-thinking-2025|Studi design thinking (2025)]] mengubahnya menjadi persyaratan desain: [[scaffolding|perancah]] yang menjaga pertimbangan manusia di pusat, menangkal pengalihan sekaligus bias otomasi.

Bias yang berbeda berada pada keluaran, bukan pada pengguna. Di Esmeraldas, Ekuador, 90 pelaku pendidikan dan komunitas menggambarkan alat citra mengubah warna kulit, tekstur rambut, dan ciri wajah peserta Afro-Ekuador, seorang di antaranya menyebutnya "suatu bentuk rasisme, meskipun itu digital" — kerugian representasional yang tidak dicatat metrik akurasi mana pun ([[medranda-morales-ethnoeducation-ai-literacy-ecuador-2026|Medranda Morales & García Iturralde, 2026]]).

Sebuah eksperimen pendidikan kedokteran gigi hanya memanipulasi label sumber pada rekomendasi yang identik dan menemukan tingkat kepatuhan serta koreksi yang berdekatan pada atribusi AI dan fakultas, dengan estimasi yang terlalu tidak presisi untuk menetapkan kesetaraan ([[surdilovic-diagnostic-deference-ai-faculty-2026|Surdilovic dkk. (2026)]]).

[[automation-bias-human-ai-review-2025|Romeo dan Conti (2025)]] berargumen bahwa konstruk ini diperlakukan sebagai satu galat padahal ia dua. Galat komisi menerima saran yang salah; galat omisi gagal bertindak ketika sistem tetap diam. Di seluruh 35 studi, keahlian memangkas galat komisi sementara membiarkan galat omisi tetap datar — dalam satu studi atas 27 radiolog, penerimaan alarm palsu turun dari 79,7% menjadi 19,8% — dan pengguna lebih sulit mendeteksi kelalaian AI daripada alarm palsu, itulah sebabnya sebuah penjelasan dapat memperbaiki yang pertama dan tidak dapat menjangkau yang kedua.

## Ketika buktinya tipis, campur aduk, atau terbalik

**Prediksi yang gagal.** Literatur bias otomasi memprediksi bahwa orang yang meragukan pertimbangan mereka sendiri paling bergantung pada mesin, sehingga [[self-efficacy|efikasi diri]] yang rendah seharusnya menghasilkan kepercayaan berlebih yang tinggi. [[kim-overtrust-ai-literacy-2026|Studi kepercayaan berlebih (2026)]] menemukan tanda sebaliknya: siswa yang percaya diri mengadopsi [[generative-ai|AI generatif]] lebih awal, mengumpulkan pengalaman positif, dan lebih mempercayai alat itu. Rancangannya lintas-seksi dan tidak dapat menetapkan urutan apa pun, yang penulisnya katakan lebih dari sekali, sehingga temuan itu tidak membalik mekanismenya — tetapi ia menunjukkan bahwa versi ruang kelas mungkin tidak berjalan ke arah yang diprediksi versi laboratorium.

**Eksperimen yang menentukan tidak ada.** Tidak ada seorang pun dalam korpus yang menjalankan perbandingan penilaian tersamar versus tak tersamar yang akan mengisolasi penjangkaran oleh skor mesin, sehingga pengaman manusia-dalam-lingkar dalam penilaian bersandar pada kelayakan. Hal yang sama berlaku bagi dasbor: studi-studi itu mendeskripsikan apa yang diperlihatkan kepada guru, jarang apa yang mereka lakukan secara berbeda karenanya.

**Klaim konseptual melebihi pengukuran.** [[haiml-human-centered-ai-metacognitive-model-2026|Model HAIML (2026)]] membangun kerangkanya di atas penelitian bias otomasi dan menawarkan kerangka pengajaran alih-alih ujian atasnya. Siklus kemitraan kognitif menawarkan enam proposisi dan agenda penelitian. Keduanya berguna untuk desain dan keduanya bukan bukti tentang besarnya fenomena ini dalam pendidikan.

**Argumen taruhannya adalah bagian terkuat.** Esai-esai itu mengaitkan mekanisme ini dengan konsekuensi institusional: [[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz dan Castro Samayoa (2026)]] menamai bias otomasi sebagai salah satu dari tiga mekanisme yang menggerus praktik kewargaan kritis, dan [[academic-erasure-complexity-ai-writing-2026|analisis atas pengawasan institusional penggunaan AI (2026)]] menghubungkannya dengan kerja afektif dalam menegakkan [[educational-policy-ai|kebijakan AI]]. [[llm-fallacy-misattribution|Analisis atas kekeliruan LLM]] menyediakan pembedaan terdekat yang paling bersih: bias otomasi adalah tentang ketergantungan berlebih pada sebuah sistem selama pengambilan keputusan, sedangkan pokok bahasannya adalah persepsi pengguna bahwa sebuah keluaran merupakan kompetensi mereka sendiri.

## Implikasi bagi Praktik

- **Buat pemeriksaan menjadi murah dan tersamar.** Catat pertimbangan manusia sebelum memperlihatkan milik mesin, atau tahan skornya sampai penilaian masuk. Penyamaran adalah intervensi yang terus diusulkan korpus dan belum diuji.
- **Umumkan apa yang dapat dilihat sistem.** Rekomendasi yang dibangun hanya dari waktu penyelesaian harus menyatakan demikian; guru dapat mendiskon masukan yang tipis jika mereka tahu bahwa itu tipis.
- **Jangan menghitung tombol tolak sebagai pengawasan.** Tanyakan apa yang harus benar agar seseorang menekannya, dan apa yang diberi imbalan oleh prosesnya.
- **Ajarkan verifikasi sebagai keterampilan yang dinilai.** Pasca-sunting, penghitungan ulang, dan pemeriksaan sumber termasuk dalam [[curriculum-design|kurikulum]], bukan dalam satu paragraf kebijakan.
- **Lindungi kerja yang konstitutif.** Bukti keperawatan menyarankan bahwa batas yang layak dipertahankan bukanlah "tugas bebas AI" melainkan tugas-tugas yang melaluinya keahlian terbentuk.

## Miskonsepsi Umum

- **"Ini hanya penting ketika AI salah."** Bias ini bekerja paling bersih ketika AI benar dan manusia berhenti memeriksa; mekanisme dalam kerja lapangan tidak memerlukan keluaran yang salah.
- **"Ini sama dengan kepercayaan rendah atau kepercayaan tinggi."** Kalibrasi adalah keadaan; bias otomasi adalah kesalahan yang diizinkan oleh alur kerja yang salah kalibrasi. Kepercayaan yang kurang menghasilkan kegagalannya sendiri — menolak rekomendasi yang baik.
- **"Manusia dalam lingkar memperbaikinya."** Lingkar itu hanya sebaik kesempatan untuk campur tangan, dan studi-studi penilaian belum mengukur penjangkaran.
- **"Ini masalah siswa."** Guru, penilai, anotator, dan administrator adalah pihak yang menyetujui dalam setiap rancangan yang dideskripsikan korpus.
- **"Ini cacat karakter yang hilang dengan pelatihan yang lebih baik."** Pelatihan membantu, tetapi orang yang sama berperilaku berbeda tergantung pada apakah verifikasi murah, apakah keluarannya lancar, dan apakah ketidaksetujuan menanggung biaya.
