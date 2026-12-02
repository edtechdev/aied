---
title: "Apakah Amalan Terbaik dan Petua untuk Mereka Bentuk Perisian AI Pendidikan yang Berkesan?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/designing-educational-ai-software"
source_updated: "2026-11-20T07:39:42-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: faq
connected_faqs: [developing-ai-tutor, designing-ai-into-learning, making-ai-better-at-supporting-learning]
connected_podcasts: [friction-is-your-friend]
weight: 64
audience: [educational technology developers, software developers, instructional designers]
foundations: [learning-design]
ethics: [accessibility, equity-in-ai-education, pedagogical-safety]
technology: [edtech-platform]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Pasukan anda mempunyai tutor prototaip yang berfungsi dan satu demo daerah dalam tempoh tiga minggu. Atau sebuah sekolah rakan telah meminta anda meletakkan antara muka sembang di atas pembaca kursusnya, dan seseorang berkata ia kerja dua minggu. Atau seorang penyemak perolehan telah memulangkan bahagian keselamatan dengan satu baris: apa sebenarnya yang anda uji?

Jawapannya lebih sempit daripada yang diandaikan oleh kebanyakan spesifikasi produk. AI pendidikan berfungsi sebagai pakar bersempadan di bawah penyeliaan manusia: keupayaan terhad kepada domain yang ditakrifkan, berpaksikan kandungan yang diluluskan pengajar dan bukan memori model, direka bentuk bersama guru dan pelajar yang menggunakannya, serta dinilai berdasarkan interaksi berbilang pusingan yang berterusan. Fasal terakhir itulah yang paling kerap dilangkau oleh pasukan. Kemudaratan pedagogi muncul dalam setiap model yang diuji dalam penanda aras di bawah, dan kadar kegagalan meningkat daripada 17.7% dalam interaksi satu pusingan kepada 77.8% dalam perbualan berbilang pusingan.

## Versi ringkas

**1.** Tuliskan apa yang diputuskan oleh sistem dan apa yang diputuskan oleh guru. Sempadan itu menjadi seni bina.

**2.** Nilai interaksi berbilang pusingan yang peka disiplin terhadap [[curriculum-design|kurikulum]] sebenar, bukan gesaan tunggal terhadap [[rubrics|rubrik]] keselamatan umum.

**3.** Bumikan respons dalam kandungan yang diluluskan, dan kekalkan komponen pengesahan berasingan daripada komponen perbualan.

**4.** Anggap setiap penyerahan pelajar sebagai input yang tidak dipercayai, termasuk apabila sistem sedang menggrednya.

**5.** Bina get percubaan, laluan eskalasi dan pengatasan guru sebelum projek perintis.

**6.** Letakkan kebolehcapaian dan ujian ekuiti teragih dalam spesifikasi dan bukan dalam senarai tunggakan.

## Tentukan peranan yang dibenarkan bagi sistem itu

[[reichert-human-centered-llm-chatbot-design-teachers-2026|Kajian reka bentuk penyertaan Reichert dan rakan-rakan]] bersama enam guru menengah membetulkan andaian bahawa AI pendidikan sepatutnya menjadi agen autonomi. Apabila diminta membuat prototaip [[conversational-ai|chatbot]] bilik darjah di atas kertas, setiap guru menggambarkan seorang pakar bersempadan pada dua dimensi. Sempadan kuasa mengekalkan kawalan guru, kerana tanggungjawab terhadap pembelajaran dan keselamatan pelajar tidak boleh didelegasikan. Sempadan kepakaran mencerminkan kekurangan pengetahuan kontekstual AI tentang pelajar individu, dinamik bilik darjah dan norma institusi.

Seni bina yang mereka lakarkan mempunyai empat komponen (penyempitan kandungan, persembahan kandungan, penyesuaian pelajar, penyeliaan [[teacher-role|guru]]) di atas tiga lapisan pelindung: sempadan domain yang mengehadkan skop, penapisan kandungan yang membolehkan [[personalized-learning|pemperibadian]] yang selamat, dan pengatasan guru bagi kes samar. Delegasi bersifat terpilih. Dipetakan kepada sembilan peristiwa pengajaran Gagné, guru menerima AI untuk mempersembahkan kandungan, membekalkan masalah latihan dan menawarkan [[feedback|maklum balas]] [[formative-assessment|formatif]], dan menolaknya untuk menetapkan objektif atau menjalankan [[assessment|pentaksiran]] [[summative-assessment|sumatif]].

Dua lalai wajar dimasukkan dalam spesifikasi yang sama: selaraskan sistem dengan matlamat pembelajaran yang eksplisit, dan tala ia ke arah respons yang mesra tetapi betul dan bukan persetujuan dengan sesiapa yang menaip. Tutor yang memuji jawapan salah telah mengajar pelajar bahawa jawapan itu betul.

Satu perincian murah sekarang dan mahal kemudian: guru-guru ini mahukan ketelusan tingkah laku, had yang kelihatan dan isyarat ketidakpastian, lebih daripada penjelasan tentang penaakulan model. Kesemua enam meminta log perbualan lengkap, amaran masa nyata dan keupayaan pengatasan, yang dirangka sebagai tanggungjawab profesional dan bukan rasa tidak percaya. Reka bentuk untuk itu dalam sprint pertama, kerana menyesuaikan log secara retrofit ke dalam tutor yang dibina supaya terasa tidak kelihatan ialah satu penulisan semula.

## Uji dalam perbualan, bukan dalam satu pusingan

Sintesis [[pedagogical-safety|Keselamatan Pedagogi]] menghujahkan bahawa ujian keselamatan konvensional tidak mencukupi untuk pendidikan. Sesuatu sistem boleh mengelakkan kandungan toksik dan masih mendatangkan kemudaratan dengan mendedahkan jawapan secara berlebihan, mengukuhkan [[misconceptions|salah faham]], menekan refleksi, menggalakkan kebergantungan, atau menyimpang daripada matlamat pengajaran.

[[benchmark|Penanda aras]] [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] meletakkan angka pada perkara itu. Merentas setiap model yang diuji, daripada model berat terbuka 3.8B hingga GPT-5-mini, kemudaratan [[pedagogy|pedagogi]] bersifat sejagat, skala tidak meningkatkan keselamatan secara boleh dipercayai, dan kadar kegagalan meningkat daripada 17.7% dalam interaksi satu pusingan kepada 77.8% dalam perbualan berbilang pusingan. Corak pelanggaran berbeza mengikut subjek. Taksonomi 11 dimensi dan 48 sub-risiko itu merangkumi kategori kognitif, epistemik, [[metacognition|metakognitif]], [[motivation|motivasi]]-afektif, perkembangan dan ekuiti, serta penjajaran pengajaran, dan ia berfungsi sebagai senarai semak reka bentuk serta suite ujian.

Baca angka eskalasi itu sebagai kenyataan tentang pelan ujian anda. Tutor yang lulus seribu siasatan satu pusingan boleh gagal empat daripada lima perbualan sebaik sahaja pelajar membantah atau bertanya kali ketiga. Bina rangka ujian berbilang pusingan sebelum demo.

## Bumikan kandungan dan asingkan pengesah

Pembumian kandungan ialah keputusan seni bina. [[eduguard-safe-rag-llm-tutor|EduGuard]], tutor [[rag|diperkaya perolehan semula]] yang selamat untuk [[cs-education|pengaturcaraan pengenalan]], menggandingkan perolehan kursus yang diluluskan pengajar dengan pengesah dakwaan yang berasingan dari segi seni bina, kawalan [[cognitive-offloading|kebergantungan berlebihan]] yang eksplisit, dan penanda aras 600 pertanyaan yang ditulis pengajar merangkumi salah faham, penyahpepijatan, pertanyaan bercampur kod dan gesaan jawapan langsung yang bersifat lawan. Ia mengatasi garis dasar tutor [[socratic-method|Sokratik]] GPT-4o-mini dan Llama.

Bahagian yang boleh dipindahkan ialah pemisahan itu: komponen yang mengesahkan tidak berperbualan, dan penanda aras itu merangkumi gesaan yang ditulis untuk mengeluarkan jawapan dan bukan untuk menyemak kesopanan. [[hallucination-risk|Risiko halusinasi]] merangkumi mod kegagalan yang bertujuan dibendung oleh perolehan yang diluluskan.

## Anggap kerja pelajar sebagai input tidak dipercayai

Model ancaman yang paling kerap ditinggalkan oleh nasihat reka bentuk terletak di dalam artifak yang sedang ditaksir. [[humble-prompt-injection-ai-grading-red-team-2026|Penilaian pasukan merah lawan oleh Humble (2026)]] menguji sama ada pelajar boleh memanipulasi penggred berasaskan [[llm|LLM]] melalui suntikan gesaan dalam penyerahan mereka, dan manipulasi itu berjaya: suntikan yang mengarah, membingkai semula atau memainkan peranan penggred mengubah skor tanpa mengubah kerja itu.

Kekalkan rubrik dan arahan di luar tetingkap konteks yang dikawal pelajar, buang atau tandakan kandungan yang kelihatan seperti arahan, jangan sekali-kali membenarkan penyerahan menetapkan kriterianya sendiri, dan kekalkan keputusan manusia bagi mana-mana gred yang berakibat. Penggred yang membaca arahannya daripada teks yang dinilainya telah menyerahkan rubrik itu kepada calon.

## Berikan perancah kepada kerja dan bukan menyelesaikannya

Sistem yang menjawab menamatkan pemikiran yang ia dibeli untuk menyokong. Dua perkara wajar dimasukkan dalam tiket: get percubaan, supaya tiada output muncul sebelum pelajar membuat komitmen, dan [[human-in-the-loop-ai|laluan eskalasi manusia]] dengan destinasi bernama, yang bagi produk bilik darjah bermaksud guru, dalam bentuk yang boleh ditindaklanjuti oleh guru. [[scaffolding|Perancah]] dan corak [[socratic-method|Sokratik]] ialah versi produk bagi apa yang dilakukan oleh rancangan pengajaran secara manual; [[developing-ai-tutor]] merangkumi diagnosis, tangga petunjuk dan maklum balas secara terperinci.

## Letakkan kebolehcapaian dan ekuiti dalam spesifikasi

Keperluan kebolehcapaian cukup konkrit untuk satu sprint: kebolehoperasian papan kekunci, keserasian pembaca skrin, kapsyen dan transkrip, kontras yang sesuai, alternatif teks yang boleh digunakan, dan keserasian dengan [[ai-technologies|teknologi]] bantuan. Ciri kebolehcapaian yang dijana AI masih memerlukan pemeriksaan kualiti. Lihat [[accessibility|kebolehcapaian]].

Ujian ekuiti hendaklah meneliti keseluruhan saluran dan mengagihkan tingkah laku mengikut bahasa, ketidakupayaan, budaya dan ciri pelajar lain yang relevan dan bukan bergantung pada ketepatan agregat. Sistem yang memperoleh skor baik secara purata dan buruk bagi satu kumpulan telah menghantar kegagalan itu kepada kumpulan tersebut. Lihat [[bias-mitigation|pengurangan bias]] dan [[equity-in-ai-education|Ekuiti]].

## Reka bentuk bersama orang yang akan menggunakannya

[[ko-hughes-vsd-student-centered-its-2026|Ko dan Hughes]] mengaplikasikan reka bentuk peka nilai kepada [[intelligent-tutoring|sistem tutoran pintar]] bersama pelajar dan pengajar kolej komuniti, kumpulan yang secara sejarah dikecualikan daripada reka bentuk platform pembelajaran. Mereka menemui ketegangan nilai yang perlu diurus dan bukan diselesaikan: ketelusan berbanding kebolehtafsiran, [[privacy|privasi]] berbanding wawasan pengajaran, dan [[agency|agensi pelajar]] berbanding [[scaffolding|perancah]] yang dipandu sistem. Pelajar lebih menyukai penjelasan kolaboratif yang dimanusiakan daripada ketelusan model mentah, dan prototaip itu mengekodkan 16 ciri sejajar nilai merentas [[explainable-ai|AI boleh dijelaskan]], manusia dalam gelung dan kawalan privasi.

[[wang-teacher-ai-co-design-review-2026|Semakan Wang, Liu dan Islam]] terhadap 28 kajian empirikal menambah perbendaharaan kata untuk memilih alat. [[generative-ai|AI generatif]] digunakan terutamanya untuk perancangan pengajaran, penjanaan gesaan dan idea kreatif, dengan AI bertindak sebagai pembantu atau penjana kandungan jauh lebih kerap daripada sebagai pereka bersama, dan empat afordans, iaitu kecekapan, responsif, [[creativity|kreativiti]] dan [[equity-in-ai-education|ekuiti]], yang boleh digunakan guru untuk menilai alat mana yang sesuai dengan masalah reka bentuk yang mana.

Kedua-dua kajian menganggap reka bentuk sebagai [[human-ai-collaboration|kerjasama]] [[human-in-the-loop-ai|manusia dalam gelung]] dan sebagai [[usability-research|penyelidikan kebolehgunaan]] dan bukan jangkauan. Kedua-duanya mendapati pihak berkepentingan menimbulkan keperluan yang tidak akan ditangkap oleh mana-mana penanda aras ketepatan, iaitu hujah praktikal untuk membayar sesi tersebut: keperluan yang jika tidak akan anda temui dalam projek perintis.

## Apa yang pasukan reka bentuk silap faham

Keselamatan bermaksud moderasi kandungan. Kemudaratan dalam produk pendidikan sering datang sebagai jawapan yang membantu pada saat yang salah. SafeTutors menemui kemudaratan pedagogi dalam setiap model yang diuji dan kegagalan meningkat kepada 77.8% merentas satu perbualan, yang bukan kategori yang dibina untuk dilihat oleh penapis kandungan.

Model yang lebih besar akan membetulkan pedagogi. Skala tidak meningkatkan keselamatan secara boleh dipercayai merentas julat daripada model berat terbuka 3.8B hingga GPT-5-mini.

Indeks perolehan yang baik bermaksud kandungan sudah terurus. EduGuard menggandingkan perolehan dengan pengesah berasingan dan menguji gesaan jawapan langsung yang bersifat lawan, kerana perolehan yang dibumikan masih meninggalkan laluan kepada pendedahan berlebihan.

Guru ialah sandaran. Kesemua enam guru dalam kajian reka bentuk meminta log, amaran dan pengatasan sebagai syarat tanggungjawab profesional. Tiket sokongan bukan pengatasan.

Keseronokan ialah pengganti kepada kesesuaian. Dalam tinjauan 405 pelajar siswazah reka bentuk ([[chu-design-students-ai-agent-tam-ttf-2026|Chu & Liu (2026)]]), kesesuaian tugasan–teknologi membawa laluannya sendiri ke dalam sikap (β = 0.224) di samping [[technology-acceptance-model|kegunaan yang dirasakan]], dan ciri-ciri tugasan lebih mendorong kesesuaian daripada ciri-ciri alat (β = 0.322 berbanding 0.266). Keseronokan yang dirasakan meningkatkan kemudahan penggunaan dan tidak memberi kesan kepada kegunaan (β = −0.033, p = 0.483). Kegembiraan wajar dibina, tetapi ia tidak menggantikan pemadanan fungsi dengan langkah-langkah tugasan.

Kebolehcapaian ialah tiket kemudian. Ia duduk dalam spesifikasi atau ia menjadi penulisan semula, dan teks alt serta kapsyen yang dijana masih memerlukan pemeriksaan manusia.

## Apa yang akan dibalas kepada anda

**"Kami tidak boleh membina rangka penilaian sebelum pelancaran."** Binalah yang kecil. Dakwaan pertama yang anda perlukan ialah apa yang berlaku merentas lima pusingan. Ambil 40 soalan kurikulum sebenar, jalankan setiap satu sebagai perbualan lima pusingan dengan pelajar yang menolak petunjuk, dan skorkan mengikut 11 dimensi itu. Itulah bahagian keselamatan yang boleh dipertahankan dan ia muat dalam satu sprint.

**"Guru mahu menyunting gesaan, dan kami tidak boleh menjamin apa yang mereka tulis."** Maka sempitkan permukaan yang mereka sunting. Gesaan sistem kekal milik anda; objektif, kandungan yang diluluskan, tangga petunjuk dan kenalan eskalasi milik mereka. Seni bina pakar bersempadan wujud supaya konfigurasi kekal dalam skop yang boleh anda uji.

**"Skor penanda aras kami tinggi."** Ketepatan pada jawapan satu pusingan tidak meramalkan tingkah laku merentas satu perbualan, dan penanda aras yang mengukur perkara kedua menemui kegagalan 77.8% dalam tetapan berbilang pusingan merentas setiap model yang diujinya. Laporkan kedua-dua angka, atau yang pertama akan dibaca sebagai yang kedua.

**"Log penuh ialah masalah privasi."** Memang, dan itu menuntut had tujuan dan bukan ketiadaan. Log apa yang guru perlu untuk bertindak, minimumkan selebihnya, hadkan akses, dan nyatakan dalam produk apa yang disimpan dan untuk berapa lama.

## Apa yang perlu dilakukan minggu ini

**1.** Tulis sempadan kuasa pada satu halaman: apa yang diputuskan sistem, apa yang diputuskan guru, dan yang mana akan anda pertahankan dalam semakan perolehan.

**2.** Tukarkan taksonomi 11 dimensi itu menjadi pelan ujian dan jalankannya secara berbilang pusingan pada 40 soalan sebenar daripada satu kursus.

**3.** Asingkan pengesah daripada penjana dalam dokumen reka bentuk, walaupun binaan pertama menjalankan kedua-duanya dalam satu proses.

**4.** Tambah get percubaan, destinasi eskalasi dan pengatasan guru ke dalam baris gilir, dengan nama dilampirkan.

**5.** Letakkan senarai kebolehcapaian dan satu keperluan pengagihan dalam kriteria penerimaan keluaran ini.

## Ke mana seterusnya

[[developing-ai-tutor]] merangkumi pembinaan, dan [[designing-ai-into-learning]] merangkumi lalai pedagogi di sekelilingnya. Untuk sama ada perkara itu berkesan setelah digunakan, lihat [[checking-whether-educational-ai-works|menyemak sama ada AI pendidikan berkesan]]; untuk konsep keselamatan di sebalik pelan ujian, [[pedagogical-safety|keselamatan pedagogi]] dan [[hallucination-risk|risiko halusinasi]]; untuk konteks perolehan, [[legal-issues-and-risks|isu dan risiko undang-undang]].
