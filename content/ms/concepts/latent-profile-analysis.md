---
title: "Analisis Profil Pendam"
created: "2026-12-14T13:54:02-05:00"
updated: "2026-12-14T13:54:02-05:00"
translation_of: "concepts/latent-profile-analysis"
source_updated: "2026-12-11T09:20:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
methods: [quantitative-research, research-methods-aied]
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [quantitative-research, mixed-methods-research, research-methods-aied, machine-learning, learning-analytics, student-modeling, educational-measurement, self-report-measures, differential-effects-across-learner-groups, technology-acceptance-model]
connected_articles: [ai-attitude-latent-profiles-career-development-2026, wu-psychological-adaptation-ai-japanese-learning-2026, liang-ai-learning-motivation-sdt-2026, trust-in-ai-psychological-profiles-ml-2026, teachers-ai-belief-profiles-talis-2024-2026]
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Analisis profil pendam (LPA)** — kaedah berpusatkan orang yang menyusun sampel kepada subkumpulan tidak diperhatikan (profil) apabila setiap kes diterangkan oleh beberapa pemboleh ubah serentak. Ia ialah anggota penunjuk selanjar bagi keluarga pemodelan campuran; saudaranya **analisis kelas pendam (LCA)** menggunakan logik yang sama kepada penunjuk kategori. Kedua-duanya mengemukakan soalan yang berbeza daripada model [[quantitative-research|berpusatkan pemboleh ubah]] yang mendominasi penyelidikan AI dalam pendidikan. Daripada berapa banyak X meramalkan Y secara purata, mereka bertanya berapa banyak jenis pelajar, [[teacher-role|guru]] atau pengurus yang tersembunyi di dalam purata itu. Kaedah ini menunjukkan bahawa satu alat AI memberi kesan yang sangat berbeza merentas subkumpulan: lima profil kesedaran etika dalam kalangan [[undergraduate-education|mahasiswa]] Ghana, enam tipologi kesediaan dalam kalangan pengurus pendidikan Ukraine, empat profil penerimaan [[generative-ai|AI generatif]] dalam kalangan guru praperkhidmatan Taiwan.

## Soalan untuk difikirkan

- Satu kajian melaporkan bahawa purata keselesaan pelajar dengan AI ialah 3.8 daripada 5. Apakah yang mungkin disembunyikan oleh purata itu jika satu kumpulan bersemangat dan satu lagi secara senyap menolaknya?
- LPA memodelkan skor selanjar; LCA memodelkan kategori. Jika anda mengekod respons temu bual sebagai "menyebut [[cognitive-offloading|kebergantungan berlebihan]]: ya/tidak," yang manakah anda perlukan?
- Satu penyelesaian lima profil melaporkan entropi 0.816; pesaing empat profil memperoleh 0.929 tetapi menerangkan data dengan kurang kaya. Yang manakah akan anda terbitkan?
- Profil bersifat deskriptif, bukan kausal. Jika profil "Skeptik yang Menentang" menunjukkan kemudahan penggunaan yang tinggi tetapi niat untuk mengguna pakai yang rendah, apakah yang disokong olehnya, dan apakah yang tidak?

## Pengenalan

Kebanyakan bukti AI dalam pendidikan berpusatkan pemboleh ubah: ia menganggar hubungan purata, dan purata mengandaikan kehomogenan. Kaedah berpusatkan orang sebaliknya mengambil orang sebagai unit analisis dan bertanya berapa banyak konfigurasi atribut yang berbeza wujud dalam sampel. LPA tergolong dalam keluarga itu, dan hasilnya di sini ialah ia mengubah kepelbagaian pelajar daripada dakwaan retorik menjadi penemuan yang boleh diukur: apabila profil kesedaran etika tersebar daripada 26.1 peratus kepada 4.5 peratus walaupun min sampel selesa, pembezaan berhenti menjadi keutamaan reka bentuk.

## Apa yang dilakukan oleh kaedah ini, dan bila ia alat yang tepat

LPA mengandaikan bahawa sampel diambil daripada campuran subkumpulan, setiap satu dengan min dan variansnya sendiri pada penunjuk. Penyelidik membekalkan penunjuk dan bilangan kumpulan; algoritma menganggar kebarangkalian keahlian setiap kes dan menetapkan mengikut kebarangkalian tertinggi, mengembalikan profil min bagi setiap kumpulan, saiz bagi setiap profil, dan ringkasan tentang seberapa bersih kes-kes itu terpisah. Anggota keluarga yang mana anda gunakan ditentukan oleh penunjuk, bukan oleh soalan penyelidikan:

- **LCA — penunjuk kategori.** Becker dan rakan-rakan menukar kategori respons berkod daripada jawapan terbuka 1,189 pelajar fizik kepada pemboleh ubah penunjuk dan mengekalkan dua kelas: Pengguna Pragmatik (70 peratus) dan Bukan Pengguna Skeptikal (30 peratus); kerana topik yang tidak disebut dikira sebagai "tiada pengesahan," penulis menandakan inflasi sifar dalam kerangka data analisis.
- **LPA — penunjuk selanjar** seperti skor skala dan min konstruk. Chen dan rakan-rakan memprofilkan 128 guru praperkhidmatan Taiwan pada lima konstruk [[technology-acceptance-model|TAM]]/UTAUT2; Acquah dan rakan-rakan memprofilkan 509 mahasiswa Ghana pada tiga dimensi kesedaran etika; Schweder dan rakan-rakan memprofilkan 2,464 pelajar pada kepuasan keperluan [[motivation|motivasi]].
- **Analisis peralihan (profil) pendam** melanjutkan keluarga ini merentas masa, menganggar profil setiap gelombang dan kebarangkalian bergerak antara satu sama lain. Liang dan rakan-rakan menjejaki motivasi pembelajaran AI 2,086 pelajar sepanjang setahun; [[wu-psychological-adaptation-ai-japanese-learning-2026|Wu (2026)]] mengikuti 457 pelajar bahasa Jepun merentas tiga gelombang, dengan profil tidak adaptif mengecil daripada 26.48 kepada 17.74 peratus.

Pengelompokan biasa ([[machine-learning|k-means]] dan hierarki) mengejar hasrat berpusatkan orang yang sama tetapi membahagikan kes mengikut jarak geometri dan bukannya menganggar model kebarangkalian. Gunakan LPA atau LCA apabila soalan itu menyentuh subkumpulan — sama ada "pelajar" itu fiksyen pada tahap pengagregatan sampel anda, dan sama ada subkumpulan berbeza dari segi bentuk serta tahap. Jangan gunakannya apabila anda memerlukan kesan rawatan purata: satu penyelesaian lima profil di dalam [[rct|percubaan rawak]] bagi sebuah [[intelligent-tutoring|tutor adaptif]] meramalkan perbezaan pascaujian (η² separa = .27) tetapi tidak menemui interaksi keadaan × profil (ps ≥ .198).

## Bagaimana penyelidikan menggunakannya

Tiga penggunaan berulang.

- **Menetapkan keheterogenan sebelum mereka bentuk untuknya.** Tinjauan Kremen dan rakan-rakan terhadap 395 pengurus pendidikan Ukraine menggunakan LCA berpusatkan orang untuk menunjukkan bahawa "pengurus" itu ialah fiksyen: enam tipologi berjalan daripada Terhad oleh Kompetensi (25.6 peratus, bersedia tetapi tidak berkemahiran) kepada Skeptik tanpa Halangan (kesediaan tertinggi namun 74 peratus tidak mempercayai AI), dan penulis membacanya sebagai mandat untuk latihan yang dibezakan.

- **Penjajaran merentas sistem sebagai semakan kestabilan.** [[teachers-ai-belief-profiles-talis-2024-2026|Fang dan Jin (2026)]] mengekalkan empat profil kepercayaan daripada 40,680 guru merentas 49 sistem pendidikan (Tidak Peduli 6.13% hingga Sokongan Terukur 56.29%), dan menukar rujukan penjajaran membiarkan persetujuan klasifikasi pada 99.62% — manakala utiliti menyusun profil secara identik dalam kesemua 49 sistem dan risiko tidak.
- **Memulihkan subkumpulan yang disembunyikan oleh agregat.** Acquah dan rakan-rakan mengekalkan lima profil kesedaran etika daripada Komprehensif Sangat Tinggi (26.1 peratus) hingga Kesedaran Etika Rendah (4.5 peratus, kebajikan 2.06), satu sebaran yang berjalan daripada lebih sedikit daripada suku sampel kepada kurang daripada satu per dua puluh. Chen dan rakan-rakan mendapati bahawa Skeptik yang Menentang melaporkan kemudahan penggunaan yang tinggi tetapi niat tingkah laku yang sangat rendah — demonstrasi paling jelas bahawa paradoks kemudahan penggunaan/niat tidak kelihatan kepada model peringkat min.
- **Memprofilkan kalibrasi dan bukannya tahap.** Kajian literasi AI guru menggunakan LPA pada persetujuan antara [[self-report-measures|laporan kendiri]] dan ukuran objektif, menghasilkan enam profil: anggaran berlebihan, anggaran kurang, penjajaran, dan kumpulan rendah/rendah yang tertumpu dalam kalangan guru tanpa pengalaman [[ai-literacy|literasi AI]] terdahulu. Di sini profil menerangkan corak merentas instrumen, bukan jalur skor.

Profil kemudian berfungsi sebagai pemboleh ubah bebas: disiplin membentuk keahlian dalam kalangan guru praperkhidmatan (V Cramér = 0.532, pelajar STEM tertumpu dalam Perintis Teknologi), dan keahlian meramalkan [[self-efficacy|efikasi kendiri]], keletihan dan [[anxiety-and-stress|kebimbangan AI]] kemudian dalam literatur lain.

## Memilih bilangan profil

Tiada satu statistik pun yang memilih penyelesaian; pengekalan ialah pertimbangan yang dibuat daripada beberapa kriteria bersama.

- **Kriteria maklumat (BIC, AIC).** Lebih rendah biasanya lebih baik, tetapi penurunan monotonik menandakan masalah dan bukannya pemenang. Dalam kajian pengurus Ukraine BIC menurun secara monotonik merentas julat dua hingga enam kelas tanpa minimum yang jelas, dan penulis memanggil penyelesaian enam kelas mereka sebagai penerokaan berdasarkan bukti itu.
- **Entropi.** Ringkasan kepastian klasifikasi, lebih hampir kepada 1 bermakna penetapan yang lebih bersih. Chen dan rakan-rakan melaporkan 0.985 bagi empat profil; Acquah dan rakan-rakan melaporkan 0.816 bagi lima profil berbanding 0.929 bagi empat, dan sendiri mencadangkan penggabungan untuk pengelompokan yang lebih stabil.
- **[[explainable-ai|Kebolehjelasan]] dan saiz profil.** Kajian pemprofilan kepercayaan terhadap AI mengekalkan tiga kelompok walaupun indeks Calinski–Harabasz lebih menyukai dua, kerana tiga boleh ditafsir, dan ia mencatat bahawa pekali siluet 0.288 menandakan pemisahan yang lemah atau hampir di ambang. Chen dan rakan-rakan memberi amaran bahawa profil terkecil mereka (14.06 peratus daripada 128 kes) mungkin tidak stabil, dan profil terkecil kajian Ghana hanya memuatkan 23 pelajar, yang penulisnya cadangkan digabungkan.
- **Kestabilan di bawah pensampelan semula.** Kestabilan bootstrap ialah semakan jujur sama ada profil akan berulang dalam sampel baharu: min indeks Rand terlaras ialah 0.385 bagi penyelesaian enam kelas Ukraine tetapi 0.989 merentas 100 permulaan rawak dalam kajian kepercayaan terhadap AI — reka bentuk nominal yang sama, berat bukti yang sangat berbeza.
- **Ujian nisbah kebolehjadian bootstrap (BLRT)** dan ujian Lo–Mendell–Rubin ialah teman piawai kepada BIC dan entropi dalam literatur pemodelan campuran yang lebih luas, tetapi kajian profil yang diperiksa di sini jarang melaporkannya. Apabila sesuatu halaman hanya melaporkan BIC dan entropi, anggap bilangan kelas itu sebagai sementara.
- Entropi mengukur seberapa bersih sesuatu penyelesaian menyusun kes, bukan berapa banyak yang diterangkannya. Satu analisis profil pendam terhadap penglibatan 412 mahasiswa universiti dengan [[generative-ai|AI generatif]] mengelaskan dengan lebih bersih pada tahap faset berbanding tahap sifat — entropi .983 berbanding .891 — dan mengembalikan tiga profil yang sama dengan bahagian berbeza, namun penulis melaporkan tiada kesahan ramalan tambahan yang jelas bagi mana-mana hasil penglibatan. Mereka meletakkan nilai penyelesaian yang lebih halus itu pada pembezaan dan pemerian profil dan bukannya pada ramalan. Menajamkan penetapan dan meningkatkan ramalan ialah pencapaian yang berasingan, dan hanya yang kedua menjustifikasi keutamaan kepada model yang lebih kaya apabila hasil itulah tujuan analisis ([[xia-personality-profiles-ai-engagement-2026|Xia et al., 2026]]).

- **Semakan nisbah kebolehjadian yang diabaikan oleh kebanyakan kajian profil.** [[ai-attitude-latent-profiles-career-development-2026|Song et al. (2026)]] mengekalkan empat profil (entropi 0.824) daripada 379 pelajar perniagaan dan melaporkan keputusan Lo–Mendell–Rubin: signifikan pada empat (p = 0.035) dan tidak signifikan pada lima (p = 0.376).
- **Pengekalan dipertahankan dengan penyelesaian pesaing dan ujian nisbah kebolehjadian.** [[suria-martinez-academic-self-efficacy-motor-disabilities-2026|Suriá-Martínez et al. (2026)]] melaporkan bahawa penyelesaian empat profil memadani 102 pelajar itu sedikit lebih baik tetapi tidak bertambah baik secara signifikan dan meninggalkan kelas terkecil pada 12.7 peratus, jadi mereka mengekalkan tiga profil (entropi .89) dan bukannya model yang lebih baik secara berangka. Melaporkan penyelesaian yang kalah dan apa yang mendiskualifikasikannya ialah yang menjadikan bilangan kelas yang dikekalkan sebagai pertimbangan yang boleh diperiksa pembaca, dan ukuran penggunaan AI 12 item yang dibina khas untuk kajian itu — disahkan pada sampel berasingan seramai 85 yang dipanggil awal oleh penulis — menandakan sempadan lain bagi buktinya.
- **Model terbatas boleh dipertahankan dengan memasangnya semula lebih bebas.** López-Costa dan rakan-rakan melaporkan nilai-p BLRT yang terpaku pada had bawah yang sama bagi penyelesaian bersebelahan, jadi ujian itu tidak dapat memisahkan lima profil daripada enam ([[lopez-costa-teacher-ai-data-literacy-profiles-2026|López-Costa, Donate-Beby & Amo-Filvà, 2026]]). Penyelesaian lima profil mereka datang daripada membandingkan spesifikasi kovarians sifar (entropi 0.914) dengan yang lebih bebas yang memadani lebih baik (BIC −1409.15 berbanding −1305.93) tetapi meninggalkan lapan guru dalam kelas terkecilnya. Penetapan modal bersetuju 83.06% (indeks Rand terlaras 0.554), itulah sebabnya dua profil pinggiran kekal sementara dan bukannya mantap sebagai jenis yang stabil.

Laporkan perbandingan, bukan hanya pemenang: halaman yang berkata "kami mengekalkan lima profil" tanpa penyelesaian pesaing, nilai entropi, dan saiz profil terkecil tidak memberi pembaca cara untuk menilai pilihan itu.

## Membaca dan melaporkan keputusan, dan di mana ia silap

Baca sesuatu profil melalui bentuknya serta tahapnya. Dalam kajian Ghana profil berbeza dalam konfigurasi autonomi, kebajikan dan keadilan — yang terbesar memasangkan sokongan autonomi yang kukuh dengan kebajikan yang lebih rendah — jadi dua profil boleh berada pada tahap keseluruhan yang serupa dan masih menuntut pengajaran yang berbeza.

Empat kaveat, setiap satu dinyatakan dalam halaman sumber:

1. **Profil bersifat deskriptif.** Ia menyatakan siapa yang ada dalam sampel, bukan mengapa, dan reka bentuk keratan lintang tidak dapat menunjukkan kestabilan atau pergerakan (kajian guru praperkhidmatan, Ghana dan fizik). Hanya analisis longitudinal — kajian peralihan selama setahun dan tiga gelombang Wu — menyokong dakwaan tentang pergerakan, dan di situ pun pergerakan ialah perkaitan, bukan kesan intervensi.
2. **Keahlian dianggar, bukan diperhatikan.** Kes ditetapkan mengikut kebarangkalian posterior tertinggi, jadi individu berhampiran sempadan dikelaskan dengan ketidakpastian sebenar; entropi rendah dan nilai siluet yang lemah bermakna sempadan itu patut dibaca sebagai lembut.
3. **Pilihan penunjuk menentukan jawapan.** Profil bergantung sepenuhnya pada pemboleh ubah yang masuk ke dalam model, jadi keheterogenan yang tidak pernah diukur oleh kajian ialah keheterogenan yang tidak dapat ditemuinya — kajian Ghana hanya mengumpul jantina antara latar belakang dan oleh itu tidak dapat menyatakan apa yang meramalkan keahlian.
4. **Keheterogenan yang dikesan bukan sebab-akibat yang dikesan.** Keputusan nol bagi interaksi profil × keadaan dalam percubaan tutor itu ialah peringatan: memprofilkan sesuatu hasil di dalam percubaan bukan ujian penyederhana bagi rawatan itu.

## Implikasi untuk AI dalam pendidikan

1. **Ukur keheterogenan sebelum mengesyorkan sesuatu intervensi.** Profil berulang kali meletakkan satu perempat atau lebih daripada sampel di bawah purata utama; reka bentuklah untuk profil yang wujud dan bukannya untuk min.
2. **Utamakan kaedah berpusatkan orang apabila hasil yang dikehendaki ialah pembezaan.** Kajian guru praperkhidmatan dan pengurus kedua-duanya membentangkan peralihan itu sebagai sumbangan metodologi mereka, kerana peramal purata tidak dapat mendedahkan konfigurasi yang menjustifikasi sokongan yang dibezakan.
3. **Laporkan bukti pengekalan sepenuhnya.** Terbitkan perbandingan BIC/AIC, entropi, saiz profil dan semakan kestabilan, dan nyatakan dengan jelas apabila bilangan kelas bersifat penerokaan.
4. **Layan profil sebagai diagnostik, bukan label.** Profil ialah konstruk penyelidikan dengan sempadan yang dianggar, jadi alat yang menetapkan individu kepada kategori bernama membawa kewaspadaan mana-mana instrumen [[educational-measurement|pengukuran]] — dan [[differential-effects-across-learner-groups|kesan pembezaan merentas kumpulan pelajar]] memerlukan penelitian mana-mana analisis subkumpulan.

## Salah faham lazim

- **"Analisis profil pendam menemui kumpulan yang memang wujud."** LPA mengubah kepelbagaian pelajar daripada dakwaan retorik menjadi penemuan yang boleh diukur, dan profil ialah **model bagi satu kontinum yang dibahagi pada sempadan yang dipilih**, bukan jenis semula jadi. Bilangan profil ialah keputusan analitik.
- **"Mana-mana anggota keluarga pemboleh ubah pendam pun boleh."** Yang mana anda gunakan **mengikut penunjuk**: **LCA untuk penunjuk kategori**, LPA untuk selanjar. Memilih kaedah dahulu dan penunjuk kemudian menjadikan keputusan itu artifak pilihan.
- **"Profil boleh dibandingkan merentas kajian."** Chen dan rakan-rakan memprofilkan **128 guru praperkhidmatan Taiwan** pada lima konstruk [[technology-acceptance-model|TAM]]/UTAUT2, manakala Acquah dan rakan-rakan memprofilkan **509 mahasiswa Ghana**. Penunjuk yang berbeza dalam populasi yang berbeza tidak menghasilkan label profil yang sepadan.
