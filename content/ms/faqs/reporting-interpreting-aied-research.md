---
title: "Apakah Amalan Terbaik untuk Melaporkan dan Mentafsir AI dalam Penyelidikan Pendidikan?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-16T21:11:41-05:00"
translation_of: "faqs/reporting-interpreting-aied-research"
source_updated: "2026-12-15T08:12:36-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [checking-whether-educational-ai-works, research-gaps-aied, evaluating-ai-interventions-methods, classroom-research-ai-sotl]
weight: 65
type: faq
foundations: [limitations-in-aied-research, interpreting-and-applying-aied-research]
assessment: [assessment-validity]
ethics: [ai-use-disclosure]
research_method: [literature review]
audience: [researchers]
page_kind: [evaluation]
methods: [ai-ed-evaluation, benchmark, meta-analysis-systematic-review, research-methods-aied]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Draf anda mempunyai nombor utama dalam abstrak, dan seorang penyemak baru sahaja bertanya apa yang sebenarnya dilakukan oleh kumpulan kawalan. Atau anda ialah penyemak itu, memegang meta-analisis yang kesan terkumpulnya 0.67 dan bahagian kaedahnya menjangkau satu halaman setengah. Atau jabatan anda sedang menulis panduan tentang cara kakitangan harus melaporkan kajian AI dan mahukan sesuatu yang lebih khusus daripada "ikut piawaian."

Enam peninggalan menentukan kebanyakan kes ini: sistem AI mana yang digunakan, apa yang dikonfigurasikan untuk dilakukannya, peranan pedagogi apa yang dimainkannya, sama ada manusia merekabentuk atau menyemak outputnya, apa yang sebenarnya ditangkap oleh ukuran hasil, dan apa yang penulis lakukan tentang bias, kos dan batasan. "Tidak boleh ditaksir" ialah keputusan yang jujur apabila semuanya tiada, dan ia keputusan yang berbeza daripada "disangkal."

## Versi ringkas

**1.** Huraikan AI sebagai rawatan, bukan vendor. Model, versi, konfigurasi, prompt, peranan, dan siapa yang merekabentuk atau menyemak output.

**2.** Namakan rasional pedagogi dan perbandingan aktif. Nama produk bukan kaedah, dan urusan biasa bukan kawalan yang adil.

**3.** Jadikan ukuran sepadan dengan dakwaan, termasuk sama ada hasil itu tertunda dan tanpa bantuan.

**4.** Laporkan ketidakpastian yang sebenarnya ada pada analisis anda: kesan bersandar, varians antara kajian, selang ramalan, saiz subkumpulan, bias penerbitan.

**5.** Sahkan setiap pertimbangan automatik, dengan piawaian emas yang dinamakan dan pengadil yang dinamakan.

**6.** Laporkan penimbangnya: tadbir urus, kos pengiraan, penggunaan AI anda sendiri, keputusan nol, dan hanya sitasi yang telah anda semak.

## Huraikan AI sebagai rawatan yang boleh dibina semula oleh seseorang

Ini ialah semakan yang paling banyak gagal dalam penyerahan. Kerangka RAISE (*Reporting AI Studies in Education*, Allison 2026) ialah senarai semak 30 item merentas sepuluh domain tematik, dan dakwaan diagnostiknya khusus: penyerahan biasanya meninggalkan model mana yang digunakan, bagaimana ia dikonfigurasikan, peranan apa yang dimainkannya, dan sama ada pelaku manusia merekabentuk atau menyemak outputnya. Penyemak kemudiannya ditinggalkan dengan empat soalan yang tidak dapat dijawab. Apa sebenarnya yang AI lakukan? Adakah ia perlu? Adakah ini boleh direplikasi? Adakah dakwaan pembelajaran itu boleh dipercayai?

RAISE berjalan daripada justifikasi pendidikan melalui spesifikasi peringkat API, [[student-ai-interaction|interaksi pelajar-AI]], kebolehcapaian dan kesesuaian budaya, peserta dan tetapan, penglibatan manusia, reka bentuk, etika, ketelusan dan kebolehulangan, hingga batasan. Matriks Etika dan Risiko pendampingnya merangkumi risiko terhadap [[agency|agensi]] pelajar, [[equity-in-ai-education|ekuiti]], [[governance|tadbir urus]] data dan ketelusan algoritma. [[tep-aied-model-reporting-2026|Hwang, Xie, Wah dan Gašević (2026)]] menawarkan alternatif yang lebih ringkas. TEP-AIED melipat Ketelusan, Etika dan Pedagogi ke dalam satu struktur yang saling bergantung, menyediakan jadual panduan yang dipetakan kepada tujuh bahagian kertas, dan meminta penulis menambah subseksyen Kaedah bertajuk "Transparency, Ethics, and Pedagogy Considerations." Sebab mereka praktikal: RAISE komprehensif dan terlalu terperinci untuk penggunaan empirikal rutin. Pendedahan itu terletak di bawah [[ai-use-disclosure|pendedahan penggunaan AI]] dan itulah yang menjadikan dakwaan [[privacy|privasi]] dan [[ethics|etika]] boleh disemak.

Justifikasi pendidikan datang dahulu dalam RAISE kerana AI bukan alat neutral. Nilai bergantung pada penjajaran antara masalah pembelajaran, rasional teori, dan pemetaan daripada objektif kepada ukuran hasil. [[oneill-presumed-effective-meta-analysis-2026|O'Neill (2026)]] mendapati bahawa semua kecuali dua daripada 14 meta-analisis yang diaudit mentakrifkan rawatan sebagai alat, [[generative-ai|ChatGPT]] atau GenAI atau "AI" secara umum. Nama produk bukan [[pedagogy|pedagogi]]. Menganggap pendedahan kepada ChatGPT sebagai satu intervensi yang sama adalah setanding dengan meta-analisis kesan "kertas."

[[weidlich-chatgpt-effect-search-cause-2025|Weidlich et al. (2025)]] membuat hujah yang sama untuk kajian primer. Mengaudit subset perbandingan di sebalik satu meta-analisis terkemuka, mereka mendapati hanya 21% mempunyai rawatan yang ditakrifkan dengan baik, kumpulan kawalan dan ukuran pembelajaran yang sah. Saiz kesan yang dilaporkan (g = 0.7) juga melebihi saiz kesan [[intelligent-tutoring|sistem tutor pintar]] yang dibina khusus (0.66), dan jurang itu ialah tanda amaran: rawatan yang mengalahkan tutor yang dibina khusus mungkin merupakan himpunan perkara yang berbeza yang memakai satu label.

Ujiannya ialah satu soalan: bolehkah pembaca yang cekap membina semula intervensi anda daripada bahagian kaedah sahaja dan mendapatkan perkara yang sama?

## Tentukan apa yang dibenarkan oleh ukuran anda untuk anda dakwakan

Dalam audit bukti O'Neill terhadap 46 kajian primer yang dipilih secara rawak, 28 (61%) menunjukkan kebimbangan kesahan. Ketidakpadanan pemboleh ubah bersandar paling biasa (n = 15), diikuti oleh ketidakpadanan pemboleh ubah bebas (n = 11), masalah reka bentuk eksperimen (n = 7), masalah pengekstrakan data (n = 6), ketiadaan kumpulan kawalan (n = 6) dan penugasan kumpulan bukan rawak (n = 6). Hasil multidimensi secara rutin dikumpulkan seolah-olah boleh ditukar ganti, dengan skor ujian, kualiti kerja rumah, [[motivation|motivasi]], [[self-efficacy|efikasi kendiri]], sikap dan [[student-engagement|penglibatan]] disatukan menjadi satu nombor "pencapaian akademik."

Dua tabiat pelaporan menghalangnya. Nyatakan konstruk apa yang diukur oleh instrumen itu dan bahawa ia disahkan untuk populasi tersebut; [[self-report-measures|ukuran lapor diri]] menunjukkan di mana ukuran berasaskan persepsi menyimpang daripada tingkah laku, dan [[assessment-validity|kesahan pentaksiran]] merangkumi kesahan konstruk. Kemudian laporkan hasil yang tidak bergantung pada kepercayaan pelajar tentang bantuan itu. Prestasi tugasan segera dengan bantuan bukan [[learning-gains|keuntungan pembelajaran]], dan [[cognitive-offloading|pemindahan kognitif]] ialah mekanisme yang paling munasabah memisahkan kedua-duanya. [[verification-quality-reliance-calibration-genai-2026|Semakan mini 2026 terhadap 493 rekod dan 14 kajian keutamaan]] mendapati tiada satu pun mengukur kejayaan pengesahan dan keputusan pergantungan berikutnya bersama-sama terhadap piawaian kualiti output yang diadili secara bebas, dan sedikit yang melihat melepasi prestasi segera kepada pengekalan tertunda atau [[transfer-of-learning|pemindahan]].

Nyatakan siling secara eksplisit dalam perbincangan. Kajian yang mengukur kuiz yang diambil dengan alat terbuka boleh menyokong dakwaan tentang prestasi berbantukan. Ia tidak boleh menyokong dakwaan tentang apa yang pelajar pelajari, dan ayat itu hanya memerlukan satu baris.

## Laporkan ketidakpastian yang sebenarnya ada pada analisis anda

Untuk sintesis, laporkan pengendalian kesan bersandar, varians antara kajian, selang ramalan dan penilaian bias penerbitan. I² sahaja tidak akan melakukan kerja itu. O'Neill mendapati keheterogenan yang dilaporkan teruk di mana-mana ia diberikan, dari 77.2% hingga 94.4% merentas 13 meta-analisis dengan 12 melebihi 80%, dan tidak pernah diselesaikan: tiada analisis moderator mencapai saiz subkumpulan minimum sepuluh kajian. Dua belas meta-analisis menganggap saiz kesan bersandar daripada kajian yang sama sebagai bebas, yang mengembang bukti yang jelas. Hanya empat melaporkan varians antara kajian (τ²) dan hanya dua selang ramalan, dan kedua-dua selang itu termasuk sifar. Bias penerbitan tidak dinilai secara sah di mana-mana dalam set itu.

Angka keheterogenan memerlukan modelnya dilampirkan, kerana I² bergantung pada ketepatan. [[limitations-in-aied-research|Batasan dalam Penyelidikan AIEd]] mendokumentasikan satu sintesis pada I² = 82.98% di bawah model kesan tetap dan 15.75% di bawah kesan rawak. Pembaca yang hanya diberi nombor pertama tidak dapat menentukan betapa tidak konsistennya kajian terkumpul itu. Laporkan τ² dan selang ramalan di sampingnya, yang juga merupakan konvensyen yang diminta oleh [[meta-analysis-systematic-review|literatur semakan]].

Kemudian diskaun tajuk utama anda sendiri. [[bartos-ai-learning-meta-meta-analysis-2026|Bartoš et al. (2026)]] mengumpulkan 1,840 saiz kesan daripada 67 meta-analisis dan mendapati bahawa setelah bias penerbitan dimodelkan, kesan purata menurun kepada kira-kira satu pertiga daripada median yang diterbitkan (SMD = 0.196 berbanding 0.67), dengan selang ramalan dari -1.521 hingga +1.908. Selang itu merangkumi kemudaratan besar hingga manfaat besar bagi kajian baharu hipotetikal. Ia ialah nombor paling berguna dalam kertas itu dan yang paling mungkin digugurkan daripada abstrak.

## Nyatakan sejauh mana dakwaan itu bergerak

Keadilan dan skop gagal dengan cara yang sama: kesan besar yang bermakna kurang daripada yang kelihatan. Sebelas daripada 14 meta-analisis yang diaudit tidak menetapkan sempadan populasi, jadi "pelajar" merangkumi kanak-kanak hingga pelatih perubatan. Satu kursus, institusi, disiplin atau negara tidak membenarkan dakwaan umum, dan hasil untuk satu alat jarang berpindah kepada yang lain.

Skop juga mempunyai kecondongan umur. Peta [Explore the Evidence](https://compass.gse.harvard.edu/explore-the-evidence/) Compass Collaborative bagi 1,965 kertas akses terbuka (2022 hingga Disember 2026) mendapati 80% menyertakan mereka yang berumur 18 hingga 25 tahun dan hanya 8.5% menyertakan kanak-kanak di bawah 12 tahun. Maka dakwaan tentang "pelajar" biasanya bergantung pada sampel umur universiti.

Tiga penjelasan merangkumi kebanyakan kesan besar, dan setiap satunya boleh dilaporkan. Kebaharuan ialah satu. Masa tambahan pada tugas ialah satu lagi. Yang ketiga ialah keadaan perbandingan yang menerima arahan lazim dan bukannya kawalan aktif. Laporkan apa yang sebenarnya dilakukan oleh kawalan itu, berapa banyak masa yang dihabiskan setiap cabang, dan betapa baharunya alat itu. Nyatakan juga sempadan populasi, kerana kesan berbeza merentas kumpulan pelajar dan sempadan yang tidak dinyatakan itulah yang membolehkan satu nombor terkumpul mewakili kesemuanya; [[differential-effects-across-learner-groups|Kesan Berbeza Merentas Kumpulan Pelajar]] menyatakan variasi itu.

Anggap alat itu sebagai sasaran bergerak. Sistem proprietari berubah tanpa notis, jadi penemuan terikat kepada versi model, dan [[benchmark|penanda aras]] yang menarik dalam satu keluaran mungkin tidak kekal dalam keluaran seterusnya. Versi dan tarikh akses tergolong dalam bahagian kaedah atas sebab itu, bukan hanya untuk kebolehulangan.

## Sahkan pertimbangan automatik

[[ai-ed-evaluation|Penilaian AIED]] semakin menyerahkan penilaian kepada model, yang menjadikan prosedur pengesahan sebahagian daripada hasil dan bukannya lampiran. Akaun Khan Academy tentang metrik [[intelligent-tutoring|tutor AI]] mereka melaporkan bahawa penglibatan kognitif dinilai oleh hakim [[llm|LLM]] yang dikalibrasi terhadap pakar pedagogi manusia pada F1 0.83, dan pergerakan metrik itu datang daripada lebih daripada 40 eksperimen langsung dalam lima bulan dan bukannya penilaian luar talian ([[ai-tutoring-quality-k12-methodologies-2026|Udeshi et al. 2026]]). [[machines-misread-pedagogical-quality|Tseng et al. (2026)]] menunjukkan bahawa ketidaksetujuan manusia-mesin tentang kualiti [[formative-assessment|soalan praujian]] adalah sistematik dan bukannya rawak, dan bahawa pengoperasian [[rubrics|rubrik]] lebih penting daripada [[prompt-engineering|prompt]] yang mengutamakan rasional.

Persetujuan dengan pengekod manusia ialah perkara yang berbeza daripada kualiti, dan melaporkannya seolah-olah ia kualiti ialah sasaran penyemak. [[agreement-not-quality-llm-coding-verification|Liu et al. (2026)]] meminta seorang pakar bebas menilai 855 set kod berpasangan secara buta terhadap sumber. Persetujuan manusia-LLM mencapai purata Jaccard 0.30 berbanding 0.52 untuk persetujuan manusia-manusia, manakala pengesah buta lebih suka pengekodan manusia dan mesin pada kadar yang tidak dapat dibezakan (51.5% berbanding 48.5%, p = 0.537). Laporkan sasaran kalibrasi, piawaian emas, dan siapa yang mengadili ketidaksetujuan itu. Ketiga-tiga item itu ialah apa yang membolehkan pembaca memutuskan berapa banyak berat yang boleh dibawa oleh skor automatik.

## Dedahkan kos dan penggunaan anda sendiri

Semakan semua kertas persidangan AIED 2025 mendapati corak penggunaan LLM tanpa pendedahan: kebanyakan projek menggunakan LLM, dan kurang daripada segelintir melaporkan penggunaan sumber atau jejak karbon. Kertas itu menyediakan kaedah [[open-source|sumber terbuka]] dengan alat pengukur untuk perkakasan tempatan dan awan, serta formula untuk menganggar perbelanjaan pengiraan model terdepan yang bilangan parameternya tidak didedahkan. Hujahnya ialah tidak melaporkan kos ini sendiri merupakan kebimbangan etika. Tadbir urus data, persetujuan, kebolehcapaian dan kesesuaian budaya tergolong dalam perenggan yang sama (item RAISE; [[universal-design-for-learning|reka bentuk universal untuk pembelajaran]], [[accessibility|kebolehcapaian]]). [[equity-ethics-pedagogical-safety-research]] membawa rawatan yang lebih lengkap.

Penggunaan AI anda sendiri dalam proses penyelidikan memerlukan pendedahan yang sama. [[prisma-llm-ai-assisted-systematic-reviews-2026|Analisis PRISMA-LLM Zabaleta dan Lin]] terhadap 888 kertas automasi semakan menunjukkan betapa tidak sekata pelaporan ini. Sejak 2023, 38.0% kertas perisian dan produk tidak melaporkan penilaian sama sekali, berbanding 9.3% kertas LLM. Purata kekayaan pelaporan ialah 6.3 untuk kertas LLM dan 3.3 untuk kertas perisian dan produk. 84.1% penggunaan LLM bergantung pada sistem proprietari atau dihoskan, dengan hanya 4.9% berat terbuka. Kerangka mereka memisahkan pendedahan pelaksanaan daripada penilaian sensitif akibat merentas lima tahap pendedahan, yang merupakan templat yang boleh digunakan untuk menerangkan apa yang dilakukan oleh alat di dalam sesuatu semakan.

[[dai-chan-responsible-genai-research-ai-literacy-2026|Dai dan Chan (2026)]] menambah gambaran dari sisi penulis. Daripada 28 penyelidik pascasiswazah, 27 menggunakan GenAI merentas idea, semakan literatur, penjelasan, pemprosesan data, pengaturcaraan, [[writing-education|penulisan akademik]], penyuntingan dan terjemahan. Mereka menyesuaikan penggunaan dengan taruhan dan norma disiplin. Dasar institusi mereka menangani pengajaran dan pentaksiran dan bukannya amalan penyelidikan, yang meninggalkan keputusan pelaporan kepada penulis.

## Terbitkan hasil nol, dan semak setiap sitasi

[[citation-errors-hallucinations-computing-education-2026|Denny et al. (2026)]] mengesahkan 30 rujukan yang direka merentas 14 kertas, dengan kiraan di satu simposium teknikal meningkat daripada 3 pada 2025 kepada 17 pada 2026, atau 2.3% daripada kertas prosiding tahun itu. Pendrafan berbantukan LLM menjadikan sitasi rekaan yang munasabah murah untuk dihasilkan, itulah sebabnya penyemakan mesti berlaku sebelum penyerahan dan bukannya selepas penerimaan.

Penimbang dalam audit itu penting apabila anda memetiknya. Kebanyakan rujukan yang ditandakan adalah benign: 229 ialah ketidakpadanan metadata ACM di mana PDF itu betul, dan 188 ialah varian bibliografi yang sah. Kiraan rekaan itu ialah batas bawah yang disengajakan, dan majoriti benign bukan ralat pembundaran. Sahkan setiap entri yang anda tidak dapat semak sendiri.

Melaporkan penemuan nol dan negatif ialah separuh lagi asas bukti yang jujur. Bartoš et al. mendapati bukti kukuh hasil nol yang ditindas (setiap ujian Egger p < .0001) dan keheterogenan melampau (τ = 0.869), tanpa hasil, bidang, tahap atau subkumpulan peranan AI yang menunjukkan keuntungan yang konsisten. Mereka juga mendapati tiada perbezaan antara kajian yang diterbitkan sebelum dan selepas Januari 2023, yang melemahkan dakwaan bahawa alat generatif moden secara khusus menghasilkan keuntungan.

## Apa yang penyelidik salah faham tentang hal ini

**"Saiz kesan ialah sifat modaliti."** Tiada kesan [[ai-education|AI dalam pendidikan]] untuk dilaporkan. Semua kecuali dua daripada meta-analisis yang diaudit mentakrifkan rawatan sebagai nama alat, hanya 21% perbandingan yang diaudit mempunyai rawatan yang ditakrifkan, kawalan dan ukuran yang sah, dan g = 0.7 terkumpul itu berada di atas tutor pintar yang dibina khusus pada 0.66. Saiz kesan tergolong dalam reka bentuk, populasi dan kesempatan pengukuran.

**"Purata terkumpul ialah apa yang akan berlaku kepada pelajar saya."** Purata itu menggambarkan set kajian, dan tiada apa-apa di dalamnya menetapkan mana-mana bilik darjah tunggal. Purata terlaras bias ialah SMD = 0.196 dan selang ramalannya berjalan dari -1.521 hingga +1.908. Keheterogenan yang dilaporkan berada di atas 80% dalam 12 daripada 13 meta-analisis, dan tiada subkumpulan dalam kolam yang lebih besar menunjukkan keuntungan yang konsisten. Perubahan pada peringkat pelajar tidak dapat dikenal pasti daripada mana-mana nombor itu.

**"Keputusan nol bermaksud alat itu tidak berfungsi."** Nol ialah pernyataan tentang reka bentuk pada ketepatan tertentu, dan ketiadaan kesan yang boleh dikesan dalam satu kajian ialah fakta tentang kajian itu. SMD = 0.196 terlaras bias datang daripada literatur yang setiap ujian Egger-nya signifikan, jadi bacaan yang boleh dipertahankan ialah purata yang kecil dan tidak pasti. Tiada hasil, bidang, tahap atau subkumpulan peranan AI dalam kolam yang lebih besar menunjukkan keuntungan yang konsisten juga. Masalah yang didokumentasikan dalam literatur ini ialah penindasan.

**"Satu kajian menyelesaikannya."** Kadar asas berhujah sebaliknya. 61% kajian primer yang disemak mempunyai kebimbangan kesahan, satu kursus atau institusi tidak membenarkan dakwaan umum, dan sistem proprietari ialah sasaran bergerak yang terikat kepada versi model. Satu kajian ialah titik data dengan reka bentuk yang dilampirkan.

**"Persetujuan tinggi dengan pengekod manusia bermaksud model itu menilai perkara yang betul."** Persetujuan manusia-LLM ialah 0.30 berbanding 0.52 untuk manusia-manusia, dan pengesah buta tidak dapat membezakan kedua-dua set pengekodan itu pada 51.5% berbanding 48.5%. Persetujuan mengukur konsistensi dengan pengekod, dan kualiti ialah soalan berasingan yang memerlukan piawaian emas dan pengadil.

## Bantahan yang akan anda dengar

**"Penyemak mahukan kebaharuan, bukan perincian kaedah."** Jurnal bergerak ke arah sebaliknya. RAISE dan TEP-AIED memberikan editor konstruk untuk diperlukan, dan subseksyen Kaedah TEP-AIED ialah titik masuk dengan geseran rendah. Perincian kaedah ialah apa yang menukar kertas yang tidak boleh ditaksir menjadi kertas yang boleh dipetik.

**"Kami tidak mempunyai ruang."** Lima tahap pendedahan ialah tahap pelaporan dan bukannya tahap risiko, jadi kedalaman penilaian boleh menjadi satu atau dua ayat. Versi, prompt dan peranan muat dalam perenggan pendek. Kos dan tadbir urus muat dalam ayat batasan.

**"Semua orang melaporkannya dengan cara ini."** Angka menunjukkan norma itulah masalahnya: 61% kajian primer yang disemak dengan kebimbangan kesahan, 12 daripada 13 meta-analisis di atas 80% keheterogenan, 38.0% kertas perisian dan produk tanpa penilaian.

**"Alat kami proprietari, jadi kami tidak boleh melaporkan modelnya."** Laporkan versi, tarikh akses, konfigurasi, prompt yang anda bekalkan, peranan dan [[guardrails|landasan pengawal]]. Jika vendor tidak mahu menyatakan, kekangan itu tergolong dalam batasan sebagai had kepada dakwaan.

**"Melaporkan nol akan merugikan kami."** Nol yang ditindas ialah mekanisme yang didokumentasikan di sebalik purata terlaras bias SMD = 0.196. Menerbitkannya ialah apa yang memastikan keputusan positif anda boleh dibaca.

## Apa yang perlu dilakukan minggu ini

**1.** Baca abstrak anda terhadap bahagian kaedah anda dan padam setiap dakwaan yang tidak dapat disokong oleh kaedah itu. Satu ayat tentang siling ukuran biasanya cukup.

**2.** Tambah perenggan spesifikasi: model, versi, tarikh akses, konfigurasi, prompt, peranan, dan siapa yang merekabentuk atau menyemak output.

**3.** Tarik τ², selang ramalan dan penilaian bias penerbitan keluar daripada lampiran dan ke dalam keputusan, atau nyatakan dengan jelas bahawa anda tidak mengiranya.

**4.** Tulis sempadan populasi dan keadaan kawalan ke dalam pernyataan reka bentuk, termasuk berapa banyak masa yang dihabiskan setiap cabang.

**5.** Sahkan setiap rujukan yang tidak anda baca sendiri, dan semak medan penulis dahulu.

## Ke mana seterusnya

[[research-methods-aied|Kaedah Penyelidikan dalam AI dalam Pendidikan]] merangkumi pilihan reka bentuk di sebalik keputusan pelaporan ini, dan [[limitations-in-aied-research|Batasan dalam Penyelidikan AIEd]] ialah katalog mod kegagalan dengan angka yang dilampirkan. [[interpreting-and-applying-aied-research|Mentafsir dan Mengaplikasi Penyelidikan AIEd]] ialah sisi pembaca bagi masalah yang sama, [[does-ai-help-students-learn|bukti tentang pembelajaran yang tahan lama]] ialah apa yang cuba dicapai oleh kebanyakan ukuran ini, [[evaluating-ai-interventions-methods]] merangkumi ukuran dan reka bentuk perbandingan, dan [[checking-whether-educational-ai-works]] ialah versi lebih pendek bagi soalan itu. Untuk jurang yang belum diisi oleh literatur ini, lihat [[research-gaps-aied]].
