---
title: "Bagaimanakah Kita Membuat Pelajar Simulasi Berkelakuan Seperti Pelajar Sebenar?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/making-simulated-students-behave-like-learners"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai]
audience: [educational technology developers, software developers, researchers, instructors]
level: [higher ed, k 12]
confidence: high
methods: [benchmark]
ethics: [pedagogical-safety, trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Anda mempunyai demo pada hari Khamis. Pelajar simulasi di dalamnya tersilap pada satu soalan pecahan, menerima satu petunjuk, dan kemudian menghasilkan jawapan yang betul dengan penjelasan yang betul. Seseorang di dalam bilik itu bertanya mengapa seorang pelajar yang bergelut akan berbuat demikian, dan anda tidak mempunyai jawapan.

Sebelum demo seterusnya, anda perlu perkara ini jelas: memberikan prompt kepada model untuk memainkan watak pelajar menghasilkan bunyi seperti pelajar. Yang menghasilkan tingkah laku ialah kekangan pada apa yang diketahui oleh simulator, struktur dalam giliran perbualan, dan pengesahan terhadap rekod daripada pelajar sebenar. Hanya 3% kajian yang mensimulasikan pelajar mengesahkan simulator mereka selepas digunakan, jadi tiada siapa akan menyemak perkara ini untuk anda.

## Versi ringkas

**1.** Tuliskan pelajar mana yang tidak anda simulasi, dan letakkan ayat itu di tempat pengguna anda akan membacanya.

**2.** Uji keadaan kepercayaan, bukan prosanya. Tanya apa yang dikatakan simulator selepas satu pembetulan.

**3.** Kekang pengetahuan secara sengaja: nyatakan keadaan epistemik, atau buang pengetahuan itu.

**4.** Skripkan interaksi giliran demi giliran. Prompt persona yang lebih baik tidak membaiki hanyutan.

**5.** Skor kesetiaan tingkah laku dan responsif terhadap bimbingan secara berasingan, terhadap rekod pelajar sebenar.

## Tentukan soalan apa yang dijawab oleh simulator

Tiga tugas dicampurkan di bawah "pelajar simulasi," dan ketiga-tiganya memerlukan jentera yang berbeza. Melatih [[teacher-role|guru]] atau tutor memerlukan rakan yang berkelakuan munasabah di bawah tekanan. Mengaudit cara AI melayan profil pelajar yang berbeza memerlukan liputan profil yang anda pedulikan. Meramal hasil untuk sesuatu kursus memerlukan taburan pelajar dan bukannya seorang individu yang meyakinkan. Simulator yang dibina untuk tugas pertama akan mengecewakan anda pada tugas ketiga, dan bukti di bawah terus memisahkan ketiga-tiganya.

## Namakan pelajar yang tidak anda liputi

Penemuan paling berguna bagi sesiapa yang hampir mempercayai simulator ialah tentang liputan. Dua belas guru yang menjadi tutor kepada pelajar [[llm|LLM]] melaporkan bahasa yang terlalu kompleks, emosi yang tidak ada, tumpuan perhatian yang tidak wajar, dan lonjakan pengetahuan yang tidak dijelaskan, dan [[simulation|simulasi]] itu hanya mewakili satu daripada empat kuadran tingkah laku pelajar sebenar ([[llm-student-simulation-teacher-insights|Martynova et al., 2026]]). Kuadran yang diliputi ialah yang paling mudah disimulasikan.

Itu penting kerana hampir tiada siapa yang menyemak. Hanya 3% kajian yang mensimulasikan pelajar mengesahkan simulator mereka selepas digunakan. Jika anda membina satu dan melangkau pengesahan, anda berada dalam majoriti yang besar, dan anda juga sebab statistik itu kekal boleh dipetik.

## Kekang apa yang diketahui oleh simulator

Model yang berkemampuan tidak mudah berpura-pura menjadi orang yang hanya tahu sebahagian. Penyelidikan menamakan ini **paradoks kompetensi**: model yang berkemampuan luas yang diminta meniru pelajar yang hanya tahu sebahagian menghasilkan corak kesilapan dan dinamik pembelajaran yang tidak realistik.

Hanyutan itu mempunyai arah, dan arahnya menuju kepada pelajar yang paling memerlukan simulasi. Berbanding idea pelajar yang diambil daripada 49 pelajaran sains selaras NGSS, enam model mengekalkan kebanyakan idea dalam skop pengetahuan yang dijangka dan kira-kira dua pertiga pada atau di bawah tahap bacaan sasaran, kemudian melampaui batas tepat di tempat pelajar paling muda. Idea sekolah rendah dan menengah lebih kerap melebihi skop pengetahuan dan tahap bacaan gred sasaran, dan idea yang dijana cenderung ke arah penaakulan yang lebih luas, perbendaharaan kata yang lebih teknikal, dan penanda ketidakpastian yang lebih sedikit ("mungkin", "nampaknya") berbanding idea pelajaran sebenar ([[llm-simulating-student-scientific-thinking-2026|Nguyen dan Cao, 2026]]).

Dua catatan daripada kajian itu. Pilihan model bukan satu dimensi, kerana sistem yang sepadan rapat dengan idea pelajaran masih boleh menyampaikannya melebihi aras gred. Dan pembaikannya selalunya bersifat instruksional: prompt semula aras gred yang eksplisit mengangkat kebanyakan model kembali ke dalam julat.

## Nyatakan keadaan, atau ambil pengetahuan itu

Jika model tahu terlalu banyak, anda boleh menamakan keadaan yang sepatutnya dialaminya atau menolak pengetahuan yang tidak sepatutnya ada.

**Syaratkan pada keadaan epistemik.** Rangka kerja tanpa latihan membina prototaip kognitif setiap pelajar daripada [[knowledge-graph|graf pengetahuan]] dan menilai calon carian berkelompok terhadapnya, melaporkan peningkatan 100% dalam ketepatan simulasi ([[simulating-students-diverse-cognitive-levels-2025|Wu et al., 2025]]). Kualitinya meningkat dengan aras kognitif pelajar, jadi pelajar yang lebih lemah kekal sebagai kes yang lebih sukar, yang malang memandangkan merekalah biasanya tujuannya. Memodelkan dinamik kognitif dan bukannya persona statik melangkah lebih jauh: kemas kini keadaan CogEvolution berasaskan [[icap-framework|ICAP]] mencapai R²LC = 0.92 sedangkan agen statik mencapai 0.45, dan merosot kepada 0.58 tanpa modul ICAPnya ([[cogevolution-student-cognitive-evolution-agent-2026|Zhang et al., 2026]]).

**Buang pengetahuan itu.** Menekan 16 komponen pengetahuan yang disasarkan dalam Mistral-7B menurunkan ketepatan daripada kira-kira 0.75 pada nisbah lupa 10% kepada di bawah 0.5 pada 40%, manakala model asas kekal hampir 0.85. Pengetahuan yang ditekan itu terbukti boleh dipulihkan melalui pembelajaran semula secara terselia dan dialog berpandukan jurulatih ([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin, 2026]]). Ini ialah perkara yang paling hampir dengan menghasilkan seorang novis secara langsung, dan kebolehpulihan itu menjadi kelebihan jika anda mahu simulator belajar semasa sesi.

## Skripkan giliran, bukan persona

Kestabilan persona ternyata merupakan masalah reka bentuk interaksi dan bukannya pilihan model. Dengan menyilangkan lima LLM dengan tiga reka bentuk prompt dan empat persona berintensiti [[neurodiversity|ADHD]], interaksi berskrip yang berlabuh pada tugasan menghapuskan hanyutan tingkah laku yang dinilai pemerhati, sehingga 97% berbanding dialog tanpa skrip. Tanpa arahan persona yang eksplisit, perwakilan pelajar asas condong ke arah simptom ADHD yang tinggi ([[llm-educational-simulation-adhd|Gonnermann-Müller, Haase & Leins, 2026]]).

Jika simulator anda hanyut, lihat apa yang anda minta ia lakukan giliran demi giliran sebelum anda menukar model atau menulis semula huraian tentang pelajar itu.

## Skor dua perkara, bukan satu

StudentSim memerlukan dua sifat bertahan bersama: **kesetiaan tingkah laku**, iaitu sejauh mana simulator sepadan dengan respons pelajar sendiri, dan **responsif terhadap bimbingan**, iaitu seberapa boleh dipercayai ia mengemas kini ke arah yang dituju oleh bimbingan tutor. Penanda arasnya membentuk set data pelajar awam (catur, penulisan bahasa Inggeris sebagai bahasa kedua, matematik) menjadi protokol per pelajar yang mana mana-mana simulator dipadankan dan diskor pada rekod yang disimpan sebagai ujian. Penjejakan keadaan khusus domain ternyata lemah pada responsif, dan lakonan peranan LLM berasaskan prompt sahaja ternyata lemah pada kesetiaan ([[studentsim-llm-student-simulators|Yang et al., 2026]]). Sesuatu simulator boleh lulus satu ujian dan gagal yang satu lagi, jadi laporkan kedua-duanya.

Sebagai bukti konsep, StudentSim yang dibekukan dan digunakan sebagai ganjaran dalam gelung [[reinforcement-learning|pembelajaran pengukuhan]] tutor catur menghasilkan tutor yang dinilai pakar sebagai lebih tepat, lebih baik dibimbing, dan lebih diperibadikan berbanding tutor yang dilatih terhadap ganjaran simulator LLM termaju atau tanpa RL langsung. Simulator yang baik boleh menjadi isyarat latihan dan juga ukuran.

Kesetiaan pada aras tindakan mempunyai hadnya sendiri. Simulator pelajar menghasilkan semula tindakan yang boleh diperhatikan tanpa penaakulan terpendam di belakangnya, dan [[inside-llm-student-simulator-reasoning-2026|INSIDE]] menyelaraskan model untuk menjana dialog dalaman sebelum setiap tindakan, mencapai penjajaran tertinggi antara penaakulan yang dijana dan suntingan kod sebenar pada 51.8% untuk masalah biasa dan 57.9% untuk masalah yang tidak pernah dilihat, tanpa kehilangan kesetiaan tindakan (Niousha et al., 2026). Jika anda peduli mengapa pelajar simulasi anda melakukan sesuatu, memadankan tindakan tidak mencukupi.

## Sahkan terhadap pelajar sebenar dan laporkan garis dasar

Dua perbandingan menunjukkan apakah kos pengesahan.

Menanda aras sembilan kaedah simulasi terhadap tujuh metrik berasaskan rujukan pada 382 dialog ujian yang disimpan daripada koleksi awam terbesar dialog matematik pelajar-tutor sebenar, pemberian prompt ketinggalan di belakang [[llm-training-and-fine-tuning|penyelarasan halus]] pada lakuan dialog (0.4998 berbanding 0.6840), ROUGE-L (0.1648 berbanding 0.3212), dan kesamaan kosinus (0.5460 berbanding 0.7390). Kaedah terbaik yang diuji, pengoptimuman keutamaan pada model 8B, hanya mengalahkan penyelarasan halus secara marginal dan lebih teruk pada kesilapan, dan penilaian manusia oleh tiga tutor menghasilkan semula susunan itu ([[simulated-students-tutoring-dialogues-2026|Scarlatos et al., 2026]]). Puncak tangga ini terletak hampir di tengah, jadi garis dasar yang anda laporkan menentukan betapa mengagumkan nombor anda sendiri kelihatan.

SWIM ialah perbandingan paling jelas antara pemberian prompt, penyelarasan halus, dan pembelajaran pengukuhan, kerana ia menilai setiap esei yang dijana terhadap profil sifat sasaran dan bukannya menilainya secara tanggapan. Prompt berasaskan [[rubrics|rubrik]] memberikan kawalan terhad walaupun untuk model proprietari yang kuat, dengan QWK sifat purata terbaik 0.577 (Claude Sonnet) dan 0.422 (GPT-5.4), dan hampir sifar untuk model 7B terbuka. Penyelarasan halus secara terselia pada pasangan skor-esei sebenar mencapai 0.474 ± 0.023 untuk model 7B itu. GRPO dengan ganjaran terbitan [[automated-essay-scoring|pemarkahan esei automatik]] mencapai 0.618 ± 0.005, dengan keuntungan kekal pada dua penilai bebas yang tidak pernah dilatih oleh polisi itu ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Pemberian prompt juga menghasilkan populasi yang ideal dan bukannya populasi realistik: skor keseluruhan ternormal min 0.74 berbanding 0.58 untuk pelajar sebenar, dan panjang median 304 patah perkataan berbanding 167. Model yang dilatih memulihkan taburan skor dan panjang manusia tanpa sebarang penyeliaan panjang. Satu perkara kekal sukar: bentuk kecekapan rendah yang autentik. Model yang dilatih memulihkan sintaks tetapi menulis terlalu sedikit kesilapan ejaan dan tatabahasa, manakala pemberian prompt mensimulasikan kelemahan melalui kerosakan cetek, salah ejaan disemburkan ke atas prosa yang sebenarnya cekap.

Realisme permukaan ialah ujian yang lemah dalam kedua-dua arah. Dalam kajian buta, penganotasi pakar salah mengelaskan 164 daripada 196 (83.7%) penyerahan Java yang dijana LLM sebagai tulisan manusia, kerana kesilapannya tidak dapat dibezakan secara fungsi daripada yang autentik, dan penjajaran dengan kesilapan sebenar kemudian menurun apabila kesukaran masalah meningkat ([[simulating-students-java-programming-errors-llms|Keramati et al., 2026]]). Merentas tujuh model daripada 4B hingga 120B parameter, simulator bertukar kepada jawapan betul pada kadar yang hampir seragam walau apa pun maklum balas yang diterima, jadi kesamaan output tidak mengatakan apa-apa tentang keadaan kepercayaan di belakangnya. Latihan terhadap **Skor Tukar Terpilih** meningkatkan kesetiaan sehingga +0.56 ([[llm-student-simulation-misconception-faithfulness|Do, Sonkar & Sachan, 2026]]).

## Semak sama ada huraian sudah memadai

Sebelum anda membina sesuatu kohor, semak pilihan yang lebih murah. Untuk menilai pengalaman [[online-teaching-and-learning|pembelajaran dalam talian]] sebelum pelajar terlibat, meramal keciciran dan penyempurnaan serta memberikan maklum balas reka bentuk, satu ejen web "penerang" yang menelusuri pelajaran dan menghasilkan huraian pengalaman yang kaya mengatasi simulasi populasi pelajar secara langsung.

Pelajar simulasi dalam perbandingan itu menunjukkan julat tingkah laku yang jauh lebih kecil daripada pelajar sebenar: merentas 100 agen pada lima pelajaran ujian, mereka hanya menghasilkan semula kira-kira 4% daripada laluan yang diambil oleh pelajar sebenar, sambil menelan kos pengiraan yang jauh lebih tinggi. Saluran terang-kemudian-ramal mencapai ramalan taburan keciciran terbaik pada kursus CS1 global yang besar, dengan JSD min 0.060 ([[ai-web-agents-lesson-design-2025|Wang, Mitchell & Piech, 2025]]).

Sempadan yang digariskan itu praktikal. Mensimulasikan taburan pelajar mungkin tidak perlu, atau mungkin berlawanan dengan tujuan, apabila matlamatnya ialah ramalan hasil atau kritikan reka bentuk. Simulasi berbaloi dengan kosnya apabila meliputi variasi pelajar yang tulen itu penting, seperti mengaudit layanan AI terhadap profil yang berbeza atau memberikan guru sesuatu untuk dilatih.

## Apa yang pembina silap tentang perkara ini

Realisme permukaan ialah sasaran. Kadar salah kelaskan 83.7% untuk kod tulisan mesin dan pertukaran jawapan yang hampir seragam merentas tujuh model kedua-duanya mengatakan bahawa hakim manusia yang membaca output tidak dapat melihat sifat yang anda dakwa. Uji respons terhadap pembetulan sebaliknya.

Prompt persona yang lebih baik membaiki hanyutan. Giliran berskrip yang berlabuh pada tugasan mengurangkan hanyutan yang dinilai pemerhati sehingga 97% merentas lima model dan tiga reka bentuk prompt. Reka bentuk giliran itulah yang melakukan kerja.

Model asas yang lebih kuat menutup jurang kompetensi. Model proprietari yang kuat mendapat 0.422 pada QWK sifat di bawah pemberian prompt manakala 7B yang diselaraskan halus mencapai 0.474, dan perbandingan enam model yang sama melampaui batas paling teruk pada aras gred termuda. Pilihan model menukar satu paksi kesetiaan dengan paksi yang lain.

Pengesahan bermaksud seorang rakan sekerja membaca transkrip dan merasakan bunyinya betul. Keputusan Java menunjukkan sejauh mana pertimbangan itu bertahan. Pengesahan bermaksud rekod ujian yang disimpan daripada pelajar sebenar dan garis dasar yang boleh anda namakan.

Mensimulasikan populasi ialah pilihan yang menyeluruh. Merentas 100 agen, simulasi itu meliputi kira-kira 4% daripada laluan yang diambil pelajar sebenar, pada kos pengiraan yang jauh lebih tinggi daripada ejen penerang.

## Apa yang akan dibalas kepada anda

**"Guru tidak dapat membezakan simulator kami daripada seorang pelajar."** Dalam kajian Java buta, penganotasi pakar salah mengelaskan 83.7% penyerahan mesin sebagai tulisan manusia. Itu mengukur penganotasi, dan ia membiarkan keadaan kepercayaan tidak diperiksa.

**"Penyelarasan halus di luar skop pasukan kami."** Maka hadkan dakwaan kepada apa yang disokong oleh pemberian prompt, dan katakan demikian. Pemberian prompt menetapkan had 0.577 untuk model terkuat yang diuji dan hampir sifar untuk 7B terbuka, dan ia menghasilkan taburan skor yang ideal.

**"Kami tiada akses kepada data pelajar sebenar."** Protokol StudentSim dibina daripada set data pelajar awam dalam catur, penulisan bahasa kedua, dan matematik. Data awam mengehadkan apa yang boleh anda dakwa tentang populasi anda sendiri, dan ia memberikan anda garis dasar, iaitu perkara yang paling kerap terlepas daripada laporan.

**"GRPO mengalahkan penyelarasan halus terselia, jadi kami patut melatih dengan RL."** Ia memang mengalahkan, pada 0.618 berbanding 0.474. Bentuk kecekapan rendah kekal sukar dalam kedua-dua kes, dengan terlalu sedikit kesilapan ejaan dan tatabahasa, dan dalam penanda aras berasingan pengoptimuman keutamaan hanya mengalahkan penyelarasan halus secara marginal dan kalah pada kesilapan. Semak sifat mana yang bergantung pada kes penggunaan anda.

**"Pelajar paling lemah ialah sebahagian kecil pengguna kami."** Mereka ialah kes paling sukar bagi setiap kaedah yang diuji, dan penemuan liputan mengatakan simulasi berkelompok di kuadran paling mudah. Jika simulator anda akan digunakan untuk membuat kesimpulan tentang pelajar yang bergelut, jurang itu wajar ada dalam laporan.

## Apa yang perlu dilakukan minggu ini

**1.** Tulis ayat liputan: pelajar mana yang tidak diwakili oleh simulator ini. Letakkan dalam README dan nota demo.

**2.** Tambah satu kuar pada set ujian anda yang membetulkan simulator dan menyemak sama ada ia kekal salah.

**3.** Gantikan perbualan persona bebas dalam satu aliran dengan giliran yang berlabuh pada tugasan, dan bandingkan hanyutan.

**4.** Skor satu simulator sedia ada terhadap rekod sebenar yang disimpan pada kedua-dua kesetiaan dan responsif, dan laporkan kedua-dua nombor secara berasingan.

**5.** Jalankan semakan ejen penerang pada soalan yang benar-benar anda perlu jawab sebelum anda membiayai sesuatu kohor.

## Ke mana seterusnya

[[simulating-students|Mensimulasikan pelajar]] ialah halaman konsep penuh. [[checking-whether-educational-ai-works]] merangkumi penilaian sistem yang anda uji terhadap simulator, dan [[making-ai-better-at-supporting-learning]] merangkumi kaedah latihan di sebalik keputusan penyelarasan halus di sini. [[addressing-common-misconceptions-ai-education]] membincangkan sama ada pelajar simulasi boleh menggantikan pelajar sebenar dalam penyelidikan.
