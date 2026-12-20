---
title: "Apakah 10 Penemuan Utama daripada Penyelidikan AI dalam Pendidikan yang Patut Diketahui oleh Pendidik?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-13T22:25:53-05:00"
translation_of: "faqs/top-10-findings-ai-education-instructors"
source_updated: "2026-12-11T20:45:19-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: faq
connected_faqs: [takeaways, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, reduce-ai-cheating, faculty-ai-competencies]
weight: 100
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
assessment: [assessment]
research_method: [literature review]
audience: [instructors, faculty developers, educational technology developers, administrators, researchers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Sepuluh kajian ini berkaitan secara langsung dengan keputusan yang dibuat oleh pendidik: apa yang perlu ditugaskan, bagaimana menilainya, alat mana yang perlu dibeli, bagaimana membinanya, dan bagaimana mengetahui sama ada pembelajaran benar-benar berlaku. Setiap entri menyatakan kajiannya, hasilnya, dan amalan yang diubahnya.

## Sepuluh kajian itu

**1. Akses kepada chatbot biasa menurunkan skor peperiksaan sebanyak 17% ([[generative-ai-guardrails-harm-learning|Bastani et al., 2025]]).**

Hampir 1,000 pelajar sekolah menengah di Turki, dalam kira-kira 50 kelas, melalui tiga sesi matematik dengan kandungan yang sama. Satu kumpulan mempunyai tetingkap sembang GPT-4 biasa semasa latihan. Satu kumpulan lagi mempunyai tutor yang dibina atas model yang sama dengan [[guardrails|pagar keselamatan]] tulisan guru: petunjuk menggantikan jawapan, dengan penyelesaian betul dan kesilapan lazim tertanam dalam prompt. Kumpulan kawalan tidak mempunyai AI. Setiap sesi berakhir dengan [[summative-assessment|peperiksaan buku tertutup]] tentang masalah yang serupa, tanpa alat itu.

Kumpulan sembang biasa memperoleh 48% lebih tinggi daripada kawalan semasa latihan dan 17% lebih rendah daripada kawalan dalam peperiksaan. Pelajar yang tidak pernah menyentuh AI mengatasi mereka. Kumpulan berpagar memperoleh 127% semasa latihan dan seri dalam peperiksaan. Kemudaratan itu hilang, dan tiada kelebihan pembelajaran muncul menggantikannya. Log sembang menjelaskan perpecahan itu: kumpulan tanpa pagar meminta jawapan dan berhenti, manakala kumpulan berpagar cuba menyelesaikan masalah, meminta petunjuk dan bertambah baik dalam sesi pertama.

Bagi pendidik, "AI dibenarkan" bukanlah satu dasar. Antara muka menentukan sama ada alat itu menjadi saluran petunjuk atau mesin jawapan, dan chatbot tujuan umum secara lalai menjadi yang kedua. Tetingkap sembang yang dibiarkan terbuka semasa latihan merugikan pelajar yang paling bergantung padanya.

Pentadbir boleh menggunakan hasil yang sama untuk menangkis dakwaan perolehan bahawa model yang lebih kuat membetulkan pedagogi. Model itu sama dalam kedua-dua lengan.

Lihat juga: [[training-ai-tutors-to-guide-rather-than-answer|Melatih tutor untuk membimbing dan bukan menjawab]]

**2. Tutor yang dibina atas pedagogi kursus itu sendiri mengatasi kelas pembelajaran aktif, dalam masa yang lebih singkat ([[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin et al., 2025]]).**

Physical Sciences 2 ialah kursus fizik pengenalan Harvard untuk pelajar jurusan sains hayat. Sepanjang musim luruh 2023, 194 pelajar dalam percubaan silang mengikuti dua pelajaran dua kali, sekali dalam kelas [[active-learning|pembelajaran aktif]] kursus itu dan sekali melalui tutor yang dibina untuk kursus tersebut, dengan ujian pra dan pasca di sekeliling setiap versi.

Pelajar belajar lebih banyak dengan tutor itu. Median ujian pasca ialah 4.5 berbanding 3.5, median [[learning-gains|keuntungan pembelajaran]] lebih daripada dua kali ganda kelas itu, dan anggaran kuantil bagi kesan itu berkisar antara 0.73 hingga 1.3 sisihan piawai. Mereka menghabiskan median 49 minit dengan tutor berbanding kira-kira 60 minit dalam kelas, dan 83% menilai penjelasannya sama baik atau lebih baik daripada penjelasan pensyarah mereka. Penilaian penglibatan dan motivasi meningkat. Keseronokan dan minda berkembang tidak berbeza.

Hasil itu bergantung pada reka bentuk. Tutor itu menjalankan langkah yang sama seperti kelas: contoh yang diselesaikan, petunjuk berperingkat, gesaan penjelasan kendiri, dan urutan yang mengikut penyelidikan tentang cara fizik dipelajari. Perbandingan itu dibuat dengan pembelajaran aktif, bukan kuliah, jadi bantahan lazim bahawa apa-apa pun mengatasi kuliah tidak terpakai.

Pembangun fakulti mempunyai hujah terkuat yang tersedia di sini bahawa reka bentuk tutor ialah kerja kurikulum, bukan perolehan. Bagi pasukan produk, penanda arasnya konkrit: setanding dengan bilik darjah pembelajaran aktif, dalam masa yang lebih singkat, menggunakan langkah pengajaran yang sama.

Lihat juga: [[developing-ai-tutor|Amalan terbaik untuk membangunkan tutor AI]]

**3. Tutoran AI setanding dengan tutor manusia pakar ([[studentbench-ai-human-tutoring-gre-2026|Northcutt et al., 2026]]).**

StudentBench menggabungkan 2,469 sesi tutoran dengan 2,383 orang dewasa yang bersedia untuk GRE, menggunakan 13 tutor AI yang dibina atas 12 model, tutor manusia secara langsung, dan kawalan video. Hasilnya ialah keuntungan pembelajaran pada item Kuantitatif dan Verbal.

Tutoran AI yang digabungkan secara statistik setara dengan tutoran manusia pakar, dalam lingkungan seperempat sisihan piawai, dan kedua-duanya mengatasi kawalan sebanyak kira-kira enam mata peratusan: 6.86 dalam Kuantitatif dan 5.47 dalam Verbal, atau kira-kira satu setengah hingga dua jawapan betul tambahan setiap bahagian. Tutor AI dinilai lebih lemah dalam perancangan pelajaran dan penciptaan masalah latihan, yang dilakukan dengan lebih baik oleh tutor manusia.

Bagi pentadbir, kiraan kakitangan berubah untuk persediaan ujian yang ditentukan dengan baik. Apabila tutor berlesen setanding dengan tutor manusia pada seperempat sisihan piawai, keputusan itu menjadi soal kos dan liputan, dan keberkesanan tidak lagi menjadi persoalan. Penyelidik akan mencatat sempadannya: kesetaraan bukan keunggulan, dan ujian piawai ialah hasil yang paling mudah untuk ditandingi oleh mesin.

Pembangun fakulti boleh melihat di mana tutor manusia kekal unggul: mendiagnosis apa yang diperlukan oleh pelajar seterusnya, dan membina urutan yang menyusul daripadanya.

Lihat juga: [[intelligent-tutoring|Tutoran pintar]]

**4. Menulis nota mengatasi bertanya kepada chatbot, tiga hari kemudian ([[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes et al., 2026]]).**

Kreijkes dan rakan-rakan menjalankan eksperimen prapendaftaran di tujuh sekolah menengah di England. 405 pelajar Tahun 10 melalui dua daripada tiga keadaan pada satu petikan sejarah: chatbot yang boleh menjawab soalan tentangnya, menulis nota, atau kedua-duanya. Tiga hari kemudian mereka menduduki ujian buku tertutup bagi ingatan literal, kefahaman dan [[retrieval-spacing-interleaving|ingatan bebas]].

Nota mengatasi chatbot pada ketiga-tiga ukuran, sebanyak kira-kira setengah sisihan piawai pada ingatan dan hampir empat persepuluh pada kefahaman. Nota bersama chatbot mengatasi chatbot sahaja pada dua daripada tiga ukuran dan tidak memberi kesan pada ingatan bebas, dan nota sahaja lebih kukuh daripada gabungan itu. Dalam keadaan gabungan, kira-kira satu perempat pelajar menyalin output chatbot ke dalam nota mereka. Pelajar masih menilai chatbot lebih mudah, lebih membantu dan lebih menyeronokkan daripada menulis.

Pendidik mempunyai bukti langsung di sini bahawa pembantu bacaan boleh menggantikan bacaan itu sendiri. Jika tujuan tugasan itu ialah memahami sesuatu teks, [[writing-education|penulisan itulah kefahamannya]], dan alat yang menjawab soalan tentang petikan itu menghapuskan latihan tersebut. Kekalkan nota. Jika anda membenarkan chatbot, minta sesuatu yang tidak dapat dibekalkannya: perbandingan, cabaran terhadap teks, atau ringkasan yang ditulis selepas alat itu ditutup.

Lihat juga: [[ai-support-reading-comprehension|Sokongan AI untuk kefahaman bacaan]]

**5. Masa belajar menurun 27%, dan ingatan menurun bersamanya ([[generative-ai-reduced-study-time-math|Rismanchian et al., 2026]]).**

Satu panel sepuluh tahun daripada platform ALEKS, yang merangkumi 3.2 juta interaksi pembelajaran dan 12.2 juta masa respons pentaksiran penempatan, menunjukkan apa yang pelajar lakukan selepas ChatGPT muncul. Reka bentuknya membandingkan jenis masalah yang boleh ditampal ke dalam chatbot (masalah perkataan berasaskan teks) dengan jenis yang memerlukan manipulasi graf di dalam platform, dalam kurikulum yang sama.

Masa pada masalah yang mudah diserahkan kepada AI menurun 2.8% setiap suku tahun dalam kalangan pelajar kolej, 26.9% sepanjang sebelas suku tahun. Pelajar sekolah menengah menurun 31.3%, sekolah menengah rendah 9.0%, dan pelajar darjah lima tidak menunjukkan perubahan yang dapat dikesan. Penurunan itu hilang sepenuhnya di bawah [[remote-proctoring|pengawasan]], iaitu ujian yang menentukan: apabila alat itu tidak tersedia, pelajar menghabiskan masa yang lama seperti dahulu. Item ingatan yang diawasi menunjukkan penurunan kumulatif 25% dalam nisbah kemungkinan respons yang betul.

Kecerunan umur itu ialah isyarat reka bentuk bagi pasukan produk. Masa latihan ialah pemboleh ubah yang berubah, dan ia berubah paling banyak di tempat tugasan paling mudah diserahkan. Bagi pendidik, masa pada tugasan ialah amaran awal yang murah: kohort yang menyelesaikan masalah yang sama jauh lebih cepat mungkin tidak mempelajari perkara yang sama.

Lihat juga: [[reducing-over-reliance|Mengurangkan kebergantungan berlebihan pada AI]]

**6. Skor kerja rumah meningkat 18% manakala peperiksaan buku tertutup menurun 20% ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg et al., 2026*]]).**

26,811 pelajar dalam gred 7 hingga 12 di China, diikuti selama 30 bulan, dengan AI generatif diterima pakai pada masa yang berbeza merentas kohort. Skor kerja rumah meningkat 18% dan masa penyiapan menurun 30%, daripada 64 kepada 45 minit. Peperiksaan buku tertutup bulanan menurun 20% daripada min garis dasar dalam tempoh enam bulan, dan peperiksaan kemasukan berisiko tinggi menurun 18% hingga 24% selepas kira-kira dua tahun.

Masa kejadian itu menunjukkan mekanismenya. Kira-kira 81% pengguna AI menyiapkan kerja rumah lebih cepat daripada pelajar bukan pengguna AI yang paling cepat, dan kemudian memperoleh keputusan yang lemah dalam peperiksaan. Minoriti yang mengekalkan masa kerja rumah setanding dengan bukan pengguna belajar sebaik mana-mana pelajar. Kerugian paling besar dalam sains sosial, kemudian STEM, kemudian bahasa, dan lebih besar bagi pelajar berprestasi tinggi.

Penyiapan kerja rumah ialah proksi yang lemah bagi pencapaian, dan jurang itu muncul dalam tempoh enam bulan, jauh sebelum keputusan peperiksaan kemasukan berubah. Pendidik boleh bertindak lebih awal: kekalkan bukti bergred sebagai buku tertutup, dan anggap kerja di rumah sebagai latihan yang masa penyiapannya kelihatan.

Lihat juga: [[checking-whether-educational-ai-works|Menyemak sama ada AI pendidikan berkesan]]

**7. Setiap tutor yang diuji gagal dari segi pedagogi, dan gagal lebih teruk sepanjang perbualan ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al., 2026]]).**

SafeTutors menguji 11 tutor, daripada model berat terbuka 3.8B hingga 72B serta GPT-5-mini, merentas matematik, fizik dan kimia, terhadap taksonomi 11 dimensi dan 48 subrisiko yang diambil daripada [[learning-theories|sains pembelajaran]]. Kategori kegagalannya bersifat pedagogi: pendedahan jawapan berlebihan, pengukuhan salah tanggapan, dan pengabaian [[scaffolding|perancah]]. Setiap satunya kelihatan membantu pada saat itu, kerana pelajar memperoleh jawapan betul dengan cepat.

Setiap model menunjukkan kemudaratan pedagogi yang meluas. Model yang lebih besar tidak lebih selamat secara konsisten, dan sifat membantu secara umum hanya berkorelasi lemah dengan keselamatan pedagogi. Kadar kemudaratan meningkat daripada 17.7% dalam pertukaran satu giliran kepada 77.8% dalam perbualan lima hingga lapan giliran.

Penilaian satu giliran bukan bukti tutor yang selamat, dan pasukan produk harus merancang pengujian mereka berdasarkan itu. Model yang lulus semakan sifat membantu dan keselamatan sekali sahaja boleh gagal dalam sebahagian besar perbualan sebenar. Pentadbir yang membeli tutor memerlukan tiga jawapan: adakah ia menahan penyelesaian, adakah ia menyiasat salah tanggapan, dan adakah ia bertahan sepanjang sesi. Demo vendor bagi satu pertukaran tidak memberikan mana-mana daripadanya.

Lihat juga: [[pedagogical-safety|Keselamatan pedagogi]]

**8. Kes salah laku bergantung pada bukti yang lebih nipis daripada yang disarankan oleh tuduhan ([[munoz-misconduct-allegation-evidence-2026|Munoz et al., 2026]]).**

Munoz dan rakan-rakan mengekod setiap kes salah laku berkaitan AI generatif di satu universiti Australia sepanjang tiga tahun: 1,162 kes yang membawa 1,855 item bukti, setiap satunya dinilai dari segi kaitan, kredibiliti dan kekuatan inferens.

Tuduhan berkaitan AI generatif meningkat daripada 11.9% kes salah laku pada 2023 kepada 36.9% pada 2025, manakala jumlah keseluruhan kes kekal mendatar. 58 kes, iaitu 5% daripada jumlah GenAI, bergantung pada dakwaan semata-mata tanpa sebarang item bukti. Output pengesan jarang dan lemah: laporan Turnitin atau persamaan tidak membawa kekuatan inferens dalam 73 item, dan output GPTZero bersendirian mempunyai kredibiliti rendah dalam 69 item. Bukti terkuat datang daripada penyiasatan dan bukan daripada tuduhan, dengan pengakuan temu bual lisan dalam 410 item pada 97.2% kukuh. [[hallucination-risk|Rujukan yang direka]] ialah perubahan struktur terbesar, 22.3% daripada item, meningkat daripada 10.4% pada 2023 kepada 30.0% pada 2025.

Bagi pentadbir, pengajarannya bersifat prosedur. Kes yang dibina atas skor pengesan tidak akan bertahan dalam rayuan, dan penyiasatan yang bermula dengan alat dan bukan dengan temu bual menghasilkan fail yang lemah. Pendidik boleh bertindak berdasarkan artifak yang terus muncul: rujukan yang direka adalah lazim, dan semakan rujukan itu murah.

Lihat juga: [[should-we-use-ai-detectors|Menggunakan pengesan AI]]

**9. Keyakinan guru terhadap literasi AI mereka hampir tidak selari dengan kemahiran yang diukur ([[ai-literacy-assessment-misalignment|Zhang et al., 2026]]).**

288 guru K-12 melengkapkan tinjauan literasi AI laporan kendiri dan ukuran prestasi objektif yang dibina atas kerangka yang sama: Konsep, Penggunaan, Penilaian dan Etika. Korelasi antara keduanya berkisar antara 0.07 hingga 0.24.

Analisis profil terpendam menemui enam kumpulan. 43 guru menilai diri mereka secara konsisten tinggi sementara memperoleh skor lebih rendah pada ukuran objektif. 59 menunjukkan sebaliknya. Selebihnya berkelompok berhampiran min atau terbahagi mengikut pengalaman terdahulu dengan AI.

Bagi pembangun fakulti, [[self-assessment|penilaian kendiri]] bukan analisis keperluan. Tinjauan yang bertanya kepada guru betapa yakinnya mereka akan memberi peruntukan berlebihan kepada golongan yang yakin dan kurang melayani golongan yang pendiam, dan kumpulan itu bukanlah yang cekap dan yang bergelut. Tugasan prestasi yang singkat memisahkan mereka. Penyelidik harus menganggap korelasi yang rendah itu sebagai amaran pengukuran: mana-mana kajian [[ai-literacy|literasi AI]] yang dibina atas [[self-report-measures|laporan kendiri]] sedang mengukur keyakinan.

Lihat juga: [[faculty-development-ai|Pembangunan fakulti yang mengubah amalan]]

**10. Pemarkahan AI menghukum pelajar yang menulis kurang baik ([[ai-scoring-language-bias-physics|Feser dan Tschisgale, 2026]]).**

Penjelasan fizik 116 pelajar menengah dinilai oleh 9 pendekatan pembelajaran mesin dan 2 pendekatan model bahasa besar, kemudian dibandingkan dengan skor pakar manusia. Persetujuan dengan pakar berkisar antara 67.2% hingga 78.4%, yang kedengaran boleh diterima sehingga kesilapan itu dipecahkan.

Setiap pendekatan meremehkan kefahaman konsep bagi penjelasan yang berkualiti bahasa lebih rendah. Bias itu menuju satu arah: penulisan yang lebih kukuh tidak dilebih-lebihkan. Corak itu mencerminkan apa yang telah dilaporkan bagi guru fizik sendiri, yang menunjukkan kesukaran itu terletak pada membuat inferens kefahaman daripada prosa, bagi manusia sebagaimana juga bagi model.

Kakitangan pentaksiran dan pasukan produk perlu melaporkan kadar anggaran rendah mengikut kualiti bahasa, bukan hanya persetujuan keseluruhan dengan pakar, kerana purata menyembunyikan kumpulan yang terjejas. Bagi sesiapa yang menilai [[multilingual-learning|pelajar berbilang bahasa]], salurkan respons berkualiti bahasa rendah kepada [[human-in-the-loop-ai|semakan manusia]] atau reka bentuk tugasan yang tidak bergantung pada prosa.

Lihat juga: [[ai-grading-fairness-reliability|Pemarkahan AI yang adil dan boleh dipercayai]]

## Persamaan sepuluh kajian ini

Tiga daripada kajian itu mengukur dua perkara sekali gus: apa yang pelajar hasilkan dengan alat itu, dan apa yang mereka mampu lakukan tanpanya. Bastani, Rismanchian dan Strömberg semuanya mendapati kedua-duanya menyimpang, dan hanya ukuran tanpa bantuan yang berkelakuan seperti pembelajaran. Empat bergantung pada pilihan reka bentuk dan bukan pada model: pagar keselamatan dalam Bastani, pedagogi yang tertanam dalam tutor Kestin, penulisan yang dikekalkan Kreijkes dalam tugasan, dan tetapan berbilang giliran yang diuji SafeTutors. Tiga mengkaji sistem di sekeliling alat itu, iaitu bukti yang digunakan dalam kes salah laku, cara kecekapan guru diukur, dan andaian linguistik dalam [[automated-assessment|pentaksiran automatik]]. StudentBench menetapkan kesetaraan pada ujian piawai, satu-satunya hasil yang paling mudah ditandingi oleh mesin dengan manusia. Bastani muncul dalam dua kumpulan kerana ia menyediakan kedua-dua jurang dan pembaikan reka bentuk.

Yang tinggal ialah tiga soalan yang wajar dibawa ke mana-mana keputusan kursus atau produk. Apakah yang sepatutnya mampu dilakukan oleh pelajar apabila alat itu tiada? Apakah yang diminta oleh aktiviti itu daripada mereka semasa alat itu dibuka? Bukti apa yang akan menunjukkan perbezaannya sebulan kemudian?

## Di mana bukti ini nipis

Kajian-kajian ini berkongsi [[limitations-in-aied-research|batasan penyelidikan AIEd]] secara keseluruhan. Dua daripada yang terbesar dijalankan di Turki dan China, tiga di Amerika Syarikat, satu di England, satu di Australia, dan kajian pemarkahan di Jerman. Satu daripadanya ialah penanda aras model komersial dan bukan kajian lapangan. Matematik menengah mendominasi, dengan fizik dan pengkomputeran menyusul. Sangat sedikit kajian melihat [[humanities-education|penulisan kemanusiaan]] pada skala besar, pendidikan vokasional, atau pelajar dengan ketidakupayaan.

Hanya panel China dan panel ALEKS memerhati pelajar lebih daripada dua tahun selepas penerimaan pakai, dan penulis China berhujah bahawa kajian yang lebih singkat secara sistematik meremehkan penalti jangka panjang. Enam daripada hasil ini ialah prabacaan atau kertas kerja yang belum melengkapkan semakan rakan sebaya: StudentBench, Rismanchian, Strömberg, SafeTutors, Zhang dan Feser. Kajian Bastani, Kestin, Kreijkes dan Munoz diterbitkan dalam jurnal yang disemak rakan sebaya.

Keputusan nol dan negatif jarang dalam literatur ini, jadi rekod terbitan mungkin melebih-lebihkan kekerapan AI membantu. Kajian-kajian ini ialah panduan terbaik semasa bagi sepuluh keputusan, dan tiada satu pun daripadanya menyelesaikan sesuatu persoalan.

## Ke mana seterusnya

[[does-ai-help-students-learn|Adakah AI membantu pelajar belajar?]] ialah semakan bukti yang lebih luas di sebalik dakwaan ini. [[redesign-assessment-ai-era|Bagaimana pentaksiran harus direka semula untuk era AI?]] membawa separuh bahagian pentaksiran lebih jauh. Bagi kes integriti, [[reduce-ai-cheating|Bagaimana saya boleh mengurangkan penipuan AI?]] merangkumi bukti proses dan dasar. Bagi penemuan pembangunan profesional, [[faculty-ai-competencies|Apakah kompetensi AI yang diperlukan oleh fakulti?]] ialah halaman pendamping, dan [[addressing-common-misconceptions-ai-education|Bagaimana kita boleh menangani salah tanggapan lazim tentang AI dalam pendidikan?]] menangani bantahan yang mungkin anda dengar daripada rakan sekerja.
