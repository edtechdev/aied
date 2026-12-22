---
title: Analitik Penderia dan Pandangan
created: "2026-12-14T13:07:46-05:00"
updated: "2026-12-14T13:07:46-05:00"
translation_of: "concepts/sensor-and-gaze-analytics"
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Analitik penderia dan pandangan** — penggunaan penjejakan mata, elektroensefalografi, aktiviti elektrodermal, kebolehubahan kadar denyutan jantung, dan postur terbitan kamera untuk menyimpulkan keadaan pelajar seperti perhatian, penglibatan, beban kognitif dan afek. Dalam [[ai-education|AI dalam pendidikan]] isyarat ini menjanjikan pandangan berterusan dan bukan lisan tentang pembelajaran yang tidak dapat dibekalkan oleh kuiz dan laporan kendiri. Ia juga berada di tengah-tengah masalah inferens paling sukar dalam bidang ini: penderia merekodkan tubuh, bukan minda, dan setiap dakwaan tentang apa yang difikirkan atau dirasai oleh pelajar ialah tafsiran yang berlapis di atas rakaman itu ([[kim-ai-embodied-learning-review-2026|Kim dan Han, 2026]]).

## Soalan untuk difikirkan

- Kamera web boleh menunjukkan bahawa mata anda kekal di dalam pemain video sepanjang satu kuliah. Adakah itu bermakna anda memberi perhatian?
- Jika tutor boleh menganggar beban kognitif anda dalam masa nyata, patutkah ia bertindak atas anggaran itu tanpa bertanya kepada anda terlebih dahulu?
- Pandangan pelajar mungkin meninggalkan skrin kerana tik, kecacatan penglihatan, atau norma budaya. Apakah makna bendera "perhatian rendah" bagi pelajar itu?
- Patutkah universiti dibenarkan mengumpul data otak dan jantung untuk penambahbaikan kursus, dan apakah yang akan dituntut oleh persetujuan sebenar?
- Angka "ketepatan penglibatan 75%" kedengaran tepat. Lapisan penglibatan yang manakah sebenarnya dicapai oleh penderia, dan yang mana terlepas?
- Pengawasan kini membaca postur dan pergerakan kepala. Di manakah garis antara mengesan salah laku dan menghakimi tubuh?

## Pengenalan

Analitik penderia dan pandangan memerihalkan keluarga kaedah yang menukar ukuran fizikal pelajar menjadi inferens pendidikan. Ukuran itu termasuk di mana mata berehat dan berapa lama, aktiviti elektrik kulit kepala, respons kelenjar peluh, variasi denyutan ke denyutan dalam kadar denyutan jantung, dan kedudukan serta gerakan kepala dan torso. Inferensnya termasuk perhatian, penglibatan, beban kognitif, kekeliruan, tekanan, dan, dalam tetapan pentaksiran, syak wasangka. Fokusnya ialah lapisan pengukuran itu: bagi program yang lebih luas dan dakwaannya, lihat [[affective-computing|pengkomputeran afektif]]; bagi cara tutor patut bertindak atas sesuatu inferens setelah memperolehnya, lihat [[affective-tutoring|tutoran afektif]].

Daya tariknya mudah. [[self-report-measures|Laporan kendiri]] bersifat retrospektif dan kasar, dan kuiz menyampel pembelajaran pada beberapa saat sahaja. Penderia berjalan secara berterusan dan hanya menuntut sedikit usaha sedar daripada pelajar. Gabungan itu menjadikan penderiaan pusat kepada [[learning-analytics|analitik pembelajaran]] dan [[student-modeling|pemodelan pelajar]], dan ia telah menghasilkan literatur yang luas di mana penderiaannya mengagumkan secara teknikal dan tafsirannya nipis.

Satu [[meta-analysis-systematic-review|tinjauan sistematik]] terhadap 23 kajian yang memasangkan AI dengan [[embodied-learning|pembelajaran terjelma]] menjadikan ketidakseimbangan itu konkrit. Analisis dan penilaian merangkumi 40.0% peranan AI yang dikodkan, dan pengecaman serta pengesanan 22.5%, manakala maklum balas dan pembimbingan mengambil 15.0%. Peranan penderiaan membentuk 62.5% teg peranan berbanding 35.0% bagi peranan penyertaan ([[kim-ai-embodied-learning-review-2026|Kim dan Han, 2026]]). Bidang ini lebih baik memerhati pelajar daripada mengubah apa yang berlaku seterusnya.

## Apa yang sebenarnya diukur oleh setiap isyarat

**Pandangan dan fiksasi.** Penjejak mata melaporkan ke mana mata menunjuk, berapa lama ia berhenti, bila ia membuat sakad, dan seberapa luas ia berselerak. Sistem berasaskan skrin seperti WebGazer menganggar pandangan daripada kamera web, manakala cermin mata menjejak mata secara langsung. TutorLoop menukar pandangan kepada dua kuantiti: perhatian sebagai peratusan titik pandangan di dalam kawasan kandungan, dan beban kerja sebagai entropi pandangan, atas alasan bahawa pandangan yang berselerak menjejaki beban kognitif ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ollie, pembantu yang dipandu pandangan untuk kanak-kanak, sebaliknya mentakrifkan kawasan minat dalam sesuatu gambar dan mencetuskan narasi apabila kanak-kanak melihat salah satunya ([[gaze-informed-ai-children|Wu et al., 2026]]).

**Elektroensefalografi.** EEG merekodkan turun naik voltan merentas kulit kepala pada resolusi temporal tinggi. Ia ialah satu-satunya isyarat dalam keluarga ini yang mencapai aktiviti kortikal secara langsung, sebab itulah ia menarik penyelidikan pentaksiran. Sistem pendidikan praktikal menggunakan elektrod kering dan beberapa saluran: E3Sense mengambil empat saluran EEG kering pada 125 Hz dan menganalisis dua saluran frontal ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Rig gred penyelidikan mengambil pendekatan bertentangan: Kosmyna et al. (2025) menggunakan EEG 32 saluran untuk membandingkan pelajar yang menulis dengan [[llm|LLM]], enjin carian, atau tanpa alat, dan mendapati konektiviti neural paling lemah dalam kumpulan LLM ([[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna et al., 2025]]). Kajian itu juga amaran paling jelas tentang bukti saluran tunggal, kerana dakwaan utamanya bersandar pada sesi silang pilihan yang hanya dihadiri 18 daripada 54 peserta.

**Hiperskanan fNIRS.** Merekod dua pelajar serentak mengukur kesegerakan antara otak, bukan satu otak: [[ai-exemplar-attribution-creativity-education-2026|Xiaoyong et al. (2026)]] mendapati [[rubrics|contoh teladan]] yang dikaitkan dengan manusia menaikkan kesegerakan premotor dan keunikan idea, pengatribusian kepada AI menurunkannya, dan tiada keuntungan tingkah laku yang bertahan selepas penarikan.

**Aktiviti elektrodermal.** EDA mengukur konduktans kelenjar peluh, indeks keterangsangan simpatetik. Ia bertindak balas terhadap tekanan, usaha dan keamatan emosi, dan ia tidak dapat membezakan antara ketiga-tiganya. Konstruk yang sama muncul dalam gelang tangan dan dalam elektrod dahi yang dipasang beberapa sentimeter antara satu sama lain oleh rangka penjejak mata ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]).

**Kadar denyutan jantung dan kebolehubahan kadar denyutan jantung.** Kadar denyutan jantung menjejaki keterangsangan, dan kebolehubahan antara denyutan mengindeks pemulihan autonomik. Dalam kajian setahun terhadap 458 pelajar yang memakai cincin Oura, bahasa keletihan emosi menjejaki kecekapan tidur yang lebih rendah dan kebolehubahan kadar denyutan jantung yang lebih rendah ([[affective-text-wearable-student-health|Affective Text and Wearable Sensing, 2026]]). Tiada ukuran mengenal pasti punca.

**Postur dan gerakan berasaskan kamera.** Sistem pengawasan boleh mengekstrak tujuh belas tanda mercu tubuh setiap bingkai dan memperoleh sisihan postur, trend pergerakan kepala, dan gerakan tubuh atas ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Ini mengukur gerakan. Menamakannya tingkah laku mencurigakan ialah langkah berasingan yang tidak disokong.

Isyarat-isyarat ini berbeza dari segi kadar pensampelan, hingar dan beban instrumentasi. E3Sense menjajarkan dua belas tetingkap EEG, enam tetingkap mata dan tiga tetingkap EDA menjadi satu perwakilan kongsi 120 saat dengan 166 dimensi ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). EduGage menjalankan tujuh jenis peranti serentak dan menyimpulkan bahawa gabungan ringan membawa sebahagian besar isyarat yang boleh digunakan ([[engagement-assessment-video|Leng et al., 2026]]).

## Untuk apa isyarat digunakan

**Pengesanan penglibatan dalam [[video-education|pembelajaran video]].** E3Sense meminta 30 pelajar universiti menilai lima segmen setiap video, menghasilkan 450 penilaian. Model gabungan mencapai 75.0% ketepatan seimbang dalam satu aras berbanding garis dasar mod 63.0% pada peserta yang tidak dilihat ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). EduGage melaporkan MAE 0.81 dan 83.75% ketepatan dalam satu aras merentas 16 peserta dan 715 tetingkap prob ([[engagement-assessment-video|Leng et al., 2026]]). Kedua-duanya memperlakukan anggaran itu sebagai hampir.

**Anggaran perhatian di dalam bilik darjah.** Satu [[multimodal|transformer multimodal]] menggabungkan imej wajah dengan isyarat boleh pakai pada DIPSER, set data naturalistik 57 subjek, dan mencapai MAE 0.283. Kelebihannya berbanding garis dasar visual semata-mata adalah sederhana, dan penulis menyimpulkan bahawa ciri wajah ialah sumber maklumat utama ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]).

**Beban kognitif dan pemasaan maklum balas.** TutorLoop menggunakan perhatian dan beban kerja terbitan pandangan untuk memilih antara empat [[feedback|jenis maklum balas]] dengan ejen [[reinforcement-learning|pembelajaran pengukuhan]]. Merentas 187 peserta, sistem penuh campur tangan lebih jarang daripada garis dasar namun meningkatkan perhatian dan menurunkan beban kerja ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**Pengawasan dan integriti.** Pengawasan berasaskan postur melaporkan prestasi hampir siling pada set senario berlabelnya sendiri: 99.56% ketepatan dan AUC 0.9957 ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). AI boleh pakai mengubah masalah yang sama dari sisi lain. Cermin mata pintar menghapuskan penurunan pandangan dan peralihan postur yang menjadi sandaran pengawasan, satu keadaan yang dinamakan Corbin dan rakan-rakan sebagai ketelusan dwi ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al., 2026]]).

**Afek dan [[well-being|kesejahteraan]].** Isyarat fisiologi yang dikumpul semasa peperiksaan meramalkan kategori gred, dengan hutan rawak mencapai min 0.96 merentas 30 replikasi ([[physiological-signals-exam-outcomes-ml|Yamazaki dan Rimal, 2026]]). Peramal teratas ialah aktiviti elektrodermal, gerakan akselerometer dan suhu kulit. Itu keterangsangan dan gerakan, bukan kefahaman.

**Penyelidikan pentaksiran.** EEG telah diuji sebagai ukuran langsung kebiasaan dan perwakilan mental. Kedua-dua barisan menjanjikan dan kedua-duanya masih bersifat penerokaan, yang akan dibincangkan di bahagian seterusnya.

## Jurang inferens

Setiap penggunaan di atas bergantung pada rantaian: peristiwa fisiologi atau tingkah laku, ciri yang dikira daripadanya, model yang dilatih pada label, dan dakwaan tentang keadaan mental. Setiap pautan bocor.

Label selalunya pautan paling lemah. E3Sense meramalkan penilaian segmen pelajar sendiri, dan 63% daripada penilaian itu berada pada dua aras yang terlibat. Model boleh mendapat skor baik dengan mempelajari taburan dan bukannya keadaan. Apabila penyelidik menambah takrifan penglibatan oleh pelajar sendiri, ketepatan naik daripada 64.6% kepada 71.5%, yang menunjukkan label dan isyarat mengukur sebahagiannya perkara yang berbeza ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]).

[[assessment-validity|Pengesahan]] boleh menggelembungkan model. Satu penanda aras lima belas model bagi ramalan kebiasaan berasaskan EEG mencapai 0.9853 F1 di bawah pengesahan silang berstrata. Group K-Fold bebas percubaan, yang menghormati struktur temporal, menjatuhkan puncak itu kepada 0.6038 F1 berbanding aras kebetulan 25% ([[eeg-familiarity-automated-assessment-2026|Nanayakkara dan Halloluwa, 2026]]). Nombor pertama memerihalkan kebocoran; yang kedua memerihalkan pembelajaran.

**Penggelembungan itu bersifat sistematik, bukan kesilapan satu makmal.** Menjalankan semula 14 set data di bawah satu protokol bebas individu memotong ketepatan yang dilaporkan bidang ini menghampiri kebetulan. Pada set data EEG China, AUC 87.6% daripada penilaian asal yang bergantung pada pengguna menjadi 59.1% sebaik sahaja pelajar ujian tidak dilihat, dan tiada modaliti — EEG, video wajah, penjejakan mata atau isyarat fisiologi — melepasi kebetulan dengan jauh ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi et al., 2027]]). Pengelas yang lebih ringkas menyamai atau mengatasi model pembelajaran mendalam dan model persekutuan, itulah rupa isyarat yang nipis. Fikiran melayang ialah kes ujian; protokolnya ialah hujahnya, kerana setiap dakwaan bahawa penderia membaca keadaan mental ialah dakwaan tentang generalisasi kepada pelajar yang tidak pernah dilihat oleh model.

Korelat neural bukan skor. Imej yang direkonstruksi daripada EEG berkorelasi dengan prestasi ujian pada R² = 0.79 merentas 55 pemerhatian peserta-video. Item yang dijawab dengan betul juga menunjukkan persamaan semantik yang lebih tinggi daripada yang salah. Namun seorang peserta menghasilkan rekonstruksi berkualiti tinggi dan menjawab dengan salah, jadi kualiti rekonstruksi tidak boleh dibaca sebagai ketepatan ([[seeing-cognitive-representations-eeg-reconstruction|Su et al., 2026]]).

Perhatian bukan pembelajaran. Dalam TutorLoop, perhatian berkorelasi dengan pembelajaran pada r = 0.017, manakala beban kerja berkorelasi negatif pada r = -0.168 ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Sistem yang memaksimumkan isyarat perhatian akan mengoptimumkan sesuatu yang hampir dengan hingar.

Isyarat juga boleh menyongsangkan konstruk. Dalam 37 [[simulation|simulasi]] kejururawatan yang dirakam, pengesan senyuman berkorelasi negatif dengan [[empathy|empati]] yang dinilai pemerhati (r = −0.322) manakala pengesanan hubungan fizikal bersetuju dengan empat ukuran pemerhati pada 0.46 hingga 0.54; pemerhati membaca senyuman pada pesakit yang kesakitan sebagai ketidakserasian, dan model itu membaca tindakan wajah ([[nissan-nursing-empathy-computer-vision-2026|Nissan et al., 2026]]).

Penderia boleh merekod kehadiran bersama sedangkan kajian mendakwa interaksi: [[hur-computational-analysis-teacher-group-interactions-2026|Hur et al. (2026)]] mendapati pengesan berasaskan postur hanya mencapai 55% dapatan semula, menangkap 11 daripada 20 peristiwa yang dikenal pasti oleh pengekod manusia dalam interaksi kumpulan [[teacher-role|guru]]–pelajar. Guru hadir di dalam sempadan kumpulan dalam 49.2% segmen yang dikodkan manakala pelajar memandang guru hanya dalam 25.4%, dan tiada ciri audio berubah dalam mana-mana perbandingan, jadi saluran paip itu mendaftar kehadiran bersama spatial dan bukannya interaksi berterusan.

Profil fisiologi bukan diagnosis. Model tekanan peperiksaan meramalkan kategori gred daripada keterangsangan dan gerakan, dan penulis menegaskan bahawa output itu patut diletakkan bersebelahan dengan keadaan peribadi dan konteks kesihatan mental dan bukannya dalam keputusan berisiko tinggi ([[physiological-signals-exam-outcomes-ml|Yamazaki dan Rimal, 2026]]).

Akhirnya, pengumpulan bukan penyepaduan. Kim dan Han mendapati bahawa kebanyakan kajian multimodal mengumpul aliran secara selari, satu menjajarkan afek wajah, pandangan dan pengesanan wajah secara pasca-hoc, dan tiada satu pun menggabungkan inputnya secara langsung semasa pelajar menggunakan sistem ([[kim-ai-embodied-learning-review-2026|Kim dan Han, 2026]]). Satu halaman saluran yang disegerakkan boleh kelihatan seperti model pelajar sedangkan ia hanyalah rakaman.

## Etika penderiaan pelajar

**Persetujuan dilemahkan oleh kuasa institusi.** Pelajar yang mesti menghadiri kelas atau menduduki peperiksaan tidak boleh menolak kamera atau peranti boleh pakai dengan bebas. Atribut demografi mungkin tidak diberikan secara sukarela: label jantina, umur dan etnik DIPSER disimpulkan daripada imejan oleh model penglihatan komputer dan bukannya dibekalkan oleh peserta ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Menyimpulkan siapa seseorang, untuk menguji sama ada model memperlakukannya secara adil, itu sendiri satu tindakan pemprofilan.

**Data biometrik bukan data analitik biasa.** EEG, EDA dan kebolehubahan kadar denyutan jantung berkaitan kesihatan dan, dalam banyak bidang kuasa, data kategori khas. Ia boleh mendedahkan tidur, tekanan dan keadaan perubatan melebihi apa yang diperlukan oleh sesuatu kursus. Sistem yang dipandu pandangan untuk kanak-kanak menarik bantahan [[privacy|privasi]] daripada seorang ibu bapa walaupun dalam perintis kecil ([[gaze-informed-ai-children|Wu et al., 2026]]).

**Pelebaran fungsi ialah laluan biasa.** Pemantauan kesejahteraan menjadi penandaan risiko, dan penandaan risiko menjadi bukti penggredan. Corbin dan rakan-rakan menunjukkan versi pentaksiran bagi hanyutan ini: sebaik sahaja pengecualian fizikal gagal, pemeriksaan beralih daripada artifak kepada tubuh, dan pelajar mesti membuktikan bahawa cermin mata mereka pembetulan dan peranti mereka terapeutik ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al., 2026]]).

**Kegagalan keadilan berkelompok pada tubuh yang berbeza.** Anggaran perhatian berasaskan wajah bergantung pada warna kulit, cermin mata dan pencahayaan. Perhatian berasaskan pandangan menghukum pelajar yang mengelak hubungan mata, termasuk sesetengah pelajar autistik dan [[neurodiversity|neurodivergen]]. Pengawasan berasaskan postur menandakan tik, stimming dan norma gerakan budaya. Kajian pengawasan itu tidak menguji sama ada postur yang ditandakan sepadan dengan salah laku, atau sama ada pengesan memperlakukan [[inclusive-learning|pelajar kurang upaya]] atau perbezaan budaya dalam pandangan secara adil ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Peraturan bukan pembetulan di sini; ia cara mencuci ralat itu menjadi peraturan.

**Dakwaan keadilan memerlukan bukti aras subjek.** Regularisasi bersasaran jantina memotong jurang MAE pengesahan daripada 0.02 kepada 0.005, kemudian meningkatkan kedua-dua jurang itu dan ralat kumpulan terburuk pada subjek yang tidak dilihat ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Melaporkan satu pecahan sebagai bukti keadilan ialah kegagalan reka bentuk dengan kos [[equity-in-ai-education|ekuiti]].

**Privasi boleh direka masuk.** TutorLoop menjalankan WebGazer di sisi klien supaya pandangan mentah tidak pernah meninggalkan pelayar ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Pilihan itu menunjukkan bahawa sebahagian kos bersifat arkitektonik dan bukannya intrinsik. Soalan yang lebih sukar ialah sama ada inferens itu patut wujud sama sekali.

## Salah faham lazim

**"Penjejakan mata memberitahu anda di mana perhatian berada."** Ia memberitahu anda ke mana mata menunjuk. Pandangan boleh berehat pada slaid sementara pelajar memikirkan perkara lain, dan ia boleh meninggalkan skrin atas sebab yang tidak berkaitan dengan perhatian. Ukuran perhatian TutorLoop berkorelasi dengan pembelajaran pada r = 0.017, yang hampir tiada hubungan sama sekali ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**"Isyarat fisiologi ialah bacaan langsung keadaan mental."** EDA mengindeks keterangsangan simpatetik, dan kebolehubahan kadar denyutan jantung mengindeks pemulihan autonomik. Kedua-duanya tidak membezakan tekanan daripada usaha daripada keterujaan. Model yang meramalkan gred peperiksaan daripada EDA, gerakan dan suhu kulit telah mempelajari tanda keterangsangan tubuh, bukan kefahaman pelajar ([[physiological-signals-exam-outcomes-ml|Yamazaki dan Rimal, 2026]]).

**"Ketepatan pengelasan yang tinggi bermakna sistem mengesan keadaan itu."** Ketepatan bergantung pada label, pecahan dan kadar asas. Ramalan kebiasaan EEG jatuh daripada 0.9853 kepada 0.6038 F1 apabila pengesahan menghormati sempadan percubaan ([[eeg-familiarity-automated-assessment-2026|Nanayakkara dan Halloluwa, 2026]]). 99.56% pengawasan memerihalkan set senario berlabel tersuai, bukan peperiksaan langsung ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]).

**"Penglibatan ialah satu perkara, jadi satu skor boleh mewakilinya."** Konstruk itu mempunyai tiga untaian, dan penderia kebanyakannya mencapai yang pertama. E3Sense mendapati pelajar mentakrifkannya melalui penunjuk kognitif, tingkah laku dan emosi dalam perkadaran berbeza, dan takrifan itu mengubah ramalan ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Satu nombor menyembunyikan lapisan mana yang diukur.

**"Jika model adil pada pecahan pengesahan, ia adil di dalam bilik darjah."** Regularisasi yang menyamakan ralat pengesahan merentas kumpulan jantina menjadikan jurang pada data yang tidak dilihat lebih teruk ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Keadilan ialah sifat sesuatu penggunaan, bukan sifat sesuatu titik semak.
