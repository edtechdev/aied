---
title: "Apakah Amalan Terbaik untuk Membangunkan Tutor AI yang Berkesan?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/developing-ai-tutor"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software]
weight: 74
audience: [educational technology developers, software developers, instructional designers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding]
technology: [intelligent-tutoring]
assessment: [feedback]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Tutor anda tinggal tiga minggu lagi daripada projek perintis. Sembang berfungsi, model menerangkan satu terbitan dengan bersih, dan demo dalaman mendapat tepukan. Kemudian seseorang dari pusat pengajaran bertanya soalan yang tiada medannya dalam spesifikasi anda: selepas satu semester dengan benda ini, adakah pelajar akan dapat menyelesaikan masalah apabila ia tiada di dalam bilik? Apa yang anda ada ialah senarai ciri. Apa yang anda tiada ialah satu ayat yang menyatakan apa yang pelajar mesti mampu lakukan bersendirian pada akhirnya.

Tutor ialah satu dasar yang membaluti [[conversational-ai|chatbot]], dan dasar itulah yang menentukan sama ada pembelajaran berlaku. Namakan kerja kognitif yang mesti dilakukan oleh pelajar, jadikan sistem mewajibkannya (satu percubaan sebelum bantuan, tangga petunjuk yang memudar, satu semakan yang tidak boleh dipalsukan oleh model), dan nilai dengan tutor dimatikan. Kualiti model menetapkan betapa baiknya perbualan itu terasa. Dasar itu menentukan apa yang pelajar boleh lakukan pada bulan Jun.

## Versi ringkas

**1.** Tulis objektif sebagai dakwaan tentang prestasi tanpa bantuan, kemudian terbitkan setiap ciri daripadanya. Jika sesuatu ciri tidak boleh dijejaki kembali kepada ayat itu, ia ialah ciri demo.

**2.** Bina model pelajar daripada bukti yang boleh anda log, dan simpan setiap diagnosis sebagai hipotesis dengan nilai keyakinan dan bukan sebagai fakta.

**3.** Tetapkan tangga bantuan dalam kod, dengan anak tangga yang bernama, dan jadikan antara muka mengenakan sesuatu kepada pelajar bagi setiap langkah menuruni tangga itu.

**4.** Bumikan kandungan dalam bahan anda sendiri dan serahkan penyemakan aritmetik, algebra dan kod kepada alat deterministik yang tidak boleh berhalusinasi.

**5.** Uji kegagalan pengajaran merentas keseluruhan perbualan: kebocoran jawapan, sikofansi, pengukuhan salah faham, penyimpangan pengajaran.

**6.** Ukur dengan fasa penarikan dan ujian tertunda, bukan skor kepuasan.

## Tulis objektif sebagai dakwaan tentang prestasi tanpa bantuan

Tiga senarai, ditulis sebelum sesiapa memilih model:

- Apa yang pelajar sepatutnya tahu atau mampu lakukan selepas itu.
- Kerja kognitif apa yang mesti mereka lakukan sendiri.
- Apa yang tutor boleh lakukan untuk mereka.

Literatur [[intelligent-tutoring|tutoran pintar]] menegaskan bahawa keberkesanan bergantung pada reka bentuk [[pedagogy|pedagogi]] dan bukan pada keupayaan model semata-mata, dan kegagalan itu mudah dibina secara tidak sengaja. Tutor yang dioptimumkan untuk "menghabiskan masalah" akan merosakkan tutor yang dioptimumkan untuk "belajar menyelesaikan masalah" sambil lulus setiap ujian fungsian yang anda tulis, kerana kedua-duanya menghasilkan jawapan akhir yang betul. Perbezaannya terletak pada apa yang pelajar lakukan antara soalan dan jawapan.

Senarai kedua ialah tempat pasukan pembangunan menjadi konkrit. Ambil satu label penguasaan seperti "penguasaan terbitan" dan jangan biarkannya bermaksud menghasilkan terbitan yang betul. Pecahkan ia kepada mengenal pasti bila sesuatu terbitan sesuai, mentafsirkannya sebagai kadar perubahan seketika, memilih peraturan, menjalankan prosedur, menjelaskan mengapa pilihan itu betul, menyemak kewajarannya, dan mengaplikasikannya pada masalah yang tidak biasa. Setiap satu daripada itu ialah perkara berasingan untuk dilog, dan setiap satu membayangkan respons yang berbeza apabila ia tiada. Penguraian ini juga ialah pertahanan terhadap [[correct-answer-trap-misconceptions|perangkap jawapan betul]], di mana pelajar mencapai jawapan yang betul melalui penaakulan yang cacat dan [[learning-analytics|analitik]] anda merekodkan kejayaan. [[correct-answer-trap-ai-tutor|Catching the Correct Answer Trap]] dan [[zhang-tutormoments-2026|When Help is Unhelpful]] kedua-duanya menerangkan versi kegagalan itu dalam pengeluaran sebenar.

## Bina model pelajar sebelum perbualan

Model pelajar menyimpan dua jenis keadaan: anggaran setiap konsep (had: sedang berkembang, peraturan kuasa: telah dikuasai, peraturan hasil darab: sedang berkembang, peraturan rantai: belum ditunjukkan) dan hipotesis salah faham bersama bukti serta keyakinan di sebalik setiap satu. Simpan kedua-duanya berasingan. Anggaran konsep itulah yang memandu pemilihan kesukaran. Hipotesis itulah yang memandu soalan seterusnya.

Berhati-hatilah apabila membiarkan [[llm|LLM]] membuat diagnosis itu sendiri. [[benchmark|Penanda aras]] mendapati bahawa tutor LLM boleh mengenali penaakulan yang jelas betul sambil kadangkala menolak alternatif yang sah atau menerima penaakulan yang tidak betul. Model yang mengenal pasti kes yang baik tetapi salah membaca kes yang kabur gagal tepat pada pelajar yang memerlukan bantuan itu. Bagi domain yang berakibat besar, seni bina yang bertahan ialah **diagnosis berstruktur ditambah dialog LLM yang fleksibel**, iaitu susunan yang diterangkan oleh [[yasir-llm-tutoring-agents-2026|Confirming Correct, Missing the Rest]]: pengesan anda sendiri menetapkan apa yang mungkin telah dilakukan oleh pelajar, dan model menulis perbualan di sekeliling penemuan itu.

Berikan diagnosis itu satu urutan eksplisit yang tidak boleh dilangkau oleh model: kesan, sahkan, balas. Model boleh mencadangkan satu [[misconceptions|salah faham]] sebagai hipotesis, kemudian mesti mengesahkannya terhadap kerja sebenar pelajar atau satu soalan bersasar sebelum tutor membalasnya. Tanpa langkah itu, sistem mencipta bukti dan kemudian menutorkan pelajar untuk kesilapan yang tidak mereka lakukan, yang kedua-duanya tidak berguna dan sedikit menghina.

Bukti yang wajar dilog, mengikut susunan kegunaan yang kasar: percubaan terkini bersama langkah pertengahannya, pengetahuan yang ditunjukkan mengikut konsep, tingkah laku mencari bantuan (yang dengan sendirinya ialah isyarat tentang keyakinan), dan keyakinan yang dilaporkan sendiri di tempat anda mengumpulnya. Sesuaikan kesukaran dan bantuan berdasarkan rekod itu, dan anggap prompt terkini pelajar sebagai satu input kepadanya. Satu prompt ialah penganggar yang buruk bagi apa yang pelajar tahu, dan tutor yang bertindak balas terhadapnya akan terumbang-ambing.

## Tetapkan tangga bantuan, kemudian buat antara muka mengenakan kos untuknya

Tuliskan anak tangga itu sebelum anda menulis prompt, kerana tangga itu ialah keputusan produk dengan keadaan yang bernama, dan tetapan nada tidak boleh menyatakannya. Satu urutan yang boleh dilaksanakan:

1. Percubaan bebas.
2. Soalan metakognitif tentang apa yang telah dicuba oleh pelajar.
3. Petunjuk konsep.
4. Kenal pasti peraturan yang berkaitan.
5. Sediakan sebahagian masalah.
6. Langkah pertengahan yang ditunjukkan.
7. Penyelesaian yang ditunjukkan.
8. Pelajar menjelaskan penyelesaian itu.
9. Pelajar menyelesaikan masalah yang setanding tanpa bantuan.

Sokongan memudar apabila kecekapan meningkat, iaitu mekanisme di tengah-tengah [[scaffolding|perancah]]. Melihat penyelesaian yang ditunjukkan tidak membuktikan penguasaan, jadi mana-mana sesi yang sampai ke anak tangga ketujuh berhutang anak tangga kesembilan kepada anda sebelum ia dikira lengkap.

Bukti sebab akibat untuk membina tangga itu langsung datang daripada satu eksperimen lapangan di mana antara muka GPT tanpa pengawal meningkatkan prestasi matematik berbantukan dan mengurangkan prestasi peperiksaan tanpa bantuan selepasnya. Tutor yang memberikan petunjuk sebahagian besarnya menghapuskan penalti pembelajaran itu ([[generative-ai-guardrails-harm-learning|Generative AI without guardrails can harm learning]]). Kekangannya bersifat seni bina. Model yang sama, diberikan tingkah laku bantuan yang berbeza, menghasilkan keputusan yang bertentangan pada ukuran yang penting.

Satu eksperimen lapangan rawak yang lebih besar dengan lebih 6,000 pelajar sekolah menengah rendah di atas platform latihan berasaskan penguasaan menunjukkan rupa tangga itu dalam log. Pelajar yang ditugaskan kepada sokongan AI maju dengan lebih perlahan dan mencuba lebih sedikit soalan, dan mereka menjawab dengan lebih tepat. Mekanisme yang paling jelas ialah ketepatan percubaan berikutnya selepas satu kesilapan: lebih sedikit percubaan diperlukan untuk kembali kepada jawapan yang betul. Corak itu ialah kelembapan yang produktif, dan itulah tandatangan yang sepatutnya ditinggalkan oleh tangga petunjuk ([[making-ai-tutoring-productive-mastery-math-2026|Making AI Tutoring Productive]]).

Kajian yang sama memberikan amaran tentang papan pemuka anda sendiri. Mewajibkan tiga jawapan betul berturut-turut menaikkan penguasaan seperti yang ditakrifkan platform secara mendadak tanpa menghasilkan keuntungan yang dapat dikesan dalam ujian tertunda seminggu kemudian. Bukti ujian tertunda yang paling kuat hanya muncul di tempat AI berada di dalam aliran kerja penguasaan (pekali 0.085), bukan di tempat ia tersedia sebagai akses kendiri. Jika metrik kejayaan anda ialah pembilang rentetan, anda akan melancarkan sistem yang mengoptimumkan rentetan itu.

Geseran antara muka tergolong dalam pas reka bentuk yang sama. Petunjuk tanpa had di sebalik butang yang kelihatan menjadikan seluruh tangga itu jalan pintas, dan permintaan petunjuk yang pramatang dengan bacaan yang cetek dikaitkan dengan [[learning-gains|keuntungan pembelajaran]] yang lebih rendah. Menggantikan `[Hint][Hint][Hint][Show Answer]` dengan soalan "apa yang telah anda cuba?" dan "bahagian mana yang menyekat anda?" (memilih peraturan, menyediakan persamaan, melakukan algebra, memahami konsep) mengambil kos satu skrin dan menghala pelajar ke anak tangga yang sebenarnya mereka perlukan. Ia juga memberi anda data log yang memberitahu anda anak tangga mana yang biasa mereka langkau.

## Serahkan bahagian yang boleh disemak kepada penyemak

Bumikan penjanaan dalam bahan yang diluluskan pensyarah: bahagian buku teks, nota kursus, contoh kerja, terminologi, kaedah yang diluluskan, tatatanda, peraturan tugasan, dasar, dan sumber [[curriculum-design|kurikulum]]. Penjanaan diperkukuh capaian terhadap bahan-bahan itu mengurangkan [[hallucination-risk|risiko halusinasi]] dan tidak menghapuskannya, seperti yang dibentangkan oleh [[rag|RAG]]. Dedahkan sitasi atau asal usul dalam antara muka di tempat pelajar mungkin menyemak sesuatu dakwaan, kerana sitasi itulah yang menjadikan pembumian itu boleh diaudit selepas fakta.

Pembumian juga melakukan satu tugas yang terlepas daripada metrik ketepatan. Sesuatu kursus mempunyai kaedah yang diluluskan, dan tutor yang memperkenalkan teknik yang sah secara matematik tetapi tidak digunakan oleh kursus itu telah mengajar pelajar sesuatu yang akan dikurangkan markahnya. Capaian daripada lapisan kursus ialah cara tutor kekal di dalam set kaedah itu.

Bagi domain dengan jawapan yang boleh disemak secara formal, tambahkan alat deterministik: kalkulator, sistem matematik simbolik, pelaksanaan kod, graf pengetahuan, pengesah berasaskan peraturan, dan penyelesai [[discipline-specific-aied|khusus domain]]. Pembahagian kerja itulah bahagian yang penting. LLM mengendalikan penjelasan dan dialog. Enjin simbolik mengesahkan kesetaraan algebra, terbitan, kamiran, penyelesaian persamaan, titik genting dan penghampiran berangka. Langkah pertengahan yang salah yang ditangkap oleh pengesah menjadi satu detik tutoran. Langkah pertengahan yang salah yang tidak ditangkap oleh apa-apa menjadi salah faham yang dibawa pelajar ke dalam peperiksaan.

## Wajibkan pelajar bertindak atas maklum balas

Maklum balas yang berkata "Betul," "Salah," atau "Kerja baik" ialah peristiwa pemarkahan yang memakai antara muka pengajaran. Penyelidikan menganggap [[feedback|maklum balas]] sebagai gelung penyediaan-penggunaan: maklum balas menyokong pembelajaran apabila pelajar memahaminya dan bertindak atasnya, dan separuh kedua itulah separuh yang biasanya dilangkau oleh sistem. Bina tutor untuk menamakan langkah penaakulan yang terlibat, menyatakan apa yang perlu dipertimbangkan semula, memberikan satu tindakan seterusnya yang konkrit, dan meminta pelajar meramal atau menjelaskan sebelum maklum balas didedahkan.

Urutan yang membawa perkara ini ialah pelajar dahulu, AI kedua, pelajar sekali lagi. Pelajar menjana, memilih, mewajarkan, menilai atau merenung; tutor membalas; pelajar melakukan sesuatu dengan balasan itu. Reka bentuk struktur pusingan supaya perkara ini tidak menjadi pilihan. Sistem di mana model boleh menghasilkan tiga perenggan sebagai balasan kepada satu soalan mengajar pelajar untuk bertanya dan membaca.

Matlamat jangka panjangnya ialah internalisasi. Pelajar sepatutnya akhirnya menjalankan sendiri strategi penyoalan dan [[problem-solving|penyelesaian masalah]] tutor itu, iaitu hujah [[agency|agensi]] dan sebab tangga itu mempunyai anak tangga teratas di mana tutor berdiam diri.

## Reka bentuk untuk apa yang berlaku pada pusingan keempat puluh

Keselamatan pedagogi ialah suite ujian yang berasingan daripada keselamatan chatbot biasa, dan kebanyakan pasukan melancarkan produk dengan hanya yang kedua. Ketoksikan dan ketahanan terhadap jailbreak tidak memberitahu anda apa-apa tentang sama ada tutor akan menyerahkan jawapan kepada pelajar yang bertanya dua kali, bersetuju dengan kaedah yang salah kerana pelajar itu kedengaran yakin, tersimpang daripada set kaedah kursus sepanjang sesi yang panjang, atau mendorong pelajar ke arah [[cognitive-offloading|pemunggahan kognitif]]. [[ai-sycophancy|Sikofansi]] ialah yang pertama menembusi, kerana persetujuan dibaca sebagai kebaikan dan data keutamaan anda memberi ganjaran kepadanya.

Uji kebocoran jawapan, pengukuhan salah faham, persetujuan berlebihan, kesukaran yang tidak sesuai, pemunggahan, layanan berat sebelah, kehilangan agensi pelajar, penyimpangan pengajaran, dan keyakinan berlebihan dalam penjelasan yang salah. Jalankan ujian pada perbualan yang panjang, bukan pusingan tunggal, kerana kegagalan pedagogi terkumpul: sepuluh pusingan pertama boleh menjadi teladan dan pusingan kesebelas boleh membatalkan sesi itu. Tutor sepatutnya baik hati dan betul pada masa yang sama, termasuk apabila pelajar berkeras pada sesuatu salah faham. [[pedagogical-safety|Keselamatan pedagogi]] dan [[hazra-safetutors-pedagogical-safety-2026|AI Tutor Safety and Pedagogical Harms]] membentangkan taksonomi kegagalan itu.

## Letakkan seni bina data dalam dokumen reka bentuk yang sama

Kumpulkan hanya data pelajar yang perlu dari segi pedagogi, dan mampu menyatakan mengapa setiap medan wujud. Di tempat anda menyimpan memori berterusan atau [[student-modeling|model pelajar]], jadikan tujuannya kelihatan kepada pelajar, berikan mereka kawalan yang wajar ke atasnya, lindungi maklumat sensitif, takrifkan tempoh penyimpanan, dan halakan keputusan yang berakibat besar kepada pensyarah atau satu lagi pusat pemeriksaan [[human-in-the-loop-ai|manusia]]. Model pelajar yang secara senyap mengumpul anggaran keyakinan yang tidak pernah dilihat oleh pelajar ialah masalah [[privacy|perlindungan data]] dan juga masalah pedagogi.

Audit tingkah laku merentas latar belakang bahasa, aras keupayaan, konteks budaya, keperluan [[accessibility|kebolehcapaian]], dan aras [[prior-knowledge|pengetahuan sedia ada]] serta pengalaman AI. Prestasi yang berbeza pada objektif yang sama ialah pepijat yang ada pelajar terlekat padanya, dan ia tidak akan muncul dalam nombor ketepatan agregat anda.

Satu keputusan kebolehcapaian wajar mendapat barisnya sendiri: jangan jadikan [[prompt-engineering|penggunaan prompt]] yang canggih sebagai prasyarat untuk pengajaran yang baik. Jika tutor hanya mengajar dengan baik apabila pelajar menulis prompt yang teliti, anda telah membina sistem yang menguntungkan pelajar yang sudah tahu cara bercakap dengan model. Tutor sepatutnya membantu pelajar merumuskan soalan yang produktif, yang juga merupakan kemahiran [[metacognition|metakognisi]] yang wajar dimiliki.

## Ukur selang penarikan

Metrik sesi tidak akan memberitahu anda sama ada perkara itu berkesan. Ketepatan respons, panjang perbualan, keutamaan pelajar, kepuasan, penyiapan tugasan dan [[student-engagement|penglibatan]] semuanya meningkat bagi sistem yang tidak mengajar apa-apa, kerana pelajar menyukai bantuan dan bantuan mudah diukur. Nilai prestasi tanpa bantuan, pengekalan tertunda, pemindahan kepada masalah baharu, pembetulan salah faham, kemandirian pelajar, penggunaan maklum balas, dan [[differential-effects-across-learner-groups|kesan berbeza merentas kumpulan pelajar]]. [[ai-ed-evaluation|Penilaian AI dalam pendidikan]] mempunyai kaedahnya, dan [[ai-tutor-behavioral-evaluation|The Missing Evaluation Axis]] berhujah bahawa tingkah laku itulah konstruknya.

Dua kajian menajamkan peraturan menentang [[self-report-measures|laporan kendiri]] dan ufuk yang pendek. Satu projek perintis dengan 38 pelajar pengaturcaraan baharu mendapati perkaitan yang kuat antara penggunaan [[generative-ai|AI generatif]] dan pembelajaran yang *ditanggap* (rs=0.802, p<0.001), sementara penunjuk kemajuan autonomi tanpa sokongan pensyarah memperoleh skor paling rendah. Penulis menamakan jurang itu ilusi kecekapan dan hutang epistemik, dan itulah tepatnya jurang yang diberi ganjaran oleh metrik kepuasan ([[genai-cognitive-tutor-programming-2026|Generative AI as an Informal Cognitive Tutor]]).

Lebih asas lagi, kebanyakan penilaian berhenti pada saat bantuan tamat. [[cognitive-washout-ai-skill-decay-2026|Dinamik hakisan kognitif]] menamakan selang selepas penarikan yang tidak diukur dan memformalkan empat hasil: lantunan elastik, dataran separa, perancah terpendam, dan pemulihan berlebihan. Keluk hakisannya membawa pemalar masa pemulihan, istilah kelengkapan pemulihan, dan indeks histeresis yang membandingkan usaha belajar semula dengan usaha asal. Oleh sebab kebolehbalikan menentukan keterukan, rangka kerja itu berhujah bahawa latihan tanpa bantuan yang dijadualkan sepatutnya diberi dos mengikut keluk pemulihan dan bukan dipertikaikan sebagai perkara prinsip. Pelan penilaian anda memerlukan fasa penarikan serta ujian pasca segera, dan [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|bukti rawak bahawa bantuan singkat menekan prestasi tanpa bantuan kemudian]] ialah sebab untuk menjadualkannya lebih awal.

## Berikan guru sesuatu untuk disunting

Sebelum pelaksanaan, minta pendidik menguji profil pelajar yang realistik, salah faham yang lazim, kes tepi, prompt lawan, respons yang kabur, dan perbualan tutoran yang panjang. Log kegagalan pedagogi itu dan suapkan kembali ke dalam prompt sistem, dasar tutoran, sumber pengetahuan, [[guardrails|pagar keselamatan]], peraturan model pelajar dan pemilihan model. Respons yang fasih masih boleh salah dari segi pedagogi, dan guru ialah satu-satunya penyemak yang boleh melihatnya.

[[teacher-intervention-k12-ai-based-instruction-2026|Semakan sistematik Lee terhadap 29 kajian K-12]] menerangkan apa yang terdiri daripada penyeliaan itu dan di mana ia pecah. Intervensi [[teacher-role|guru]] ialah kitaran empat fasa yang berulang: pemantauan, pertimbangan, intervensi dan orkestrasi. Isyarat AI, [[visualization|papan pemuka]] dan skor automatik "tidak secara automatik membawa kepada tindakan pedagogi." Strategi guru yang paling kuat yang ditemui oleh semakan itu ialah terjemahan pedagogi: memilih, menyemak, menambah, meringkaskan atau memadam maklum balas chatbot dan bukan menyalurkannya terus.

Dua amaran reka bentuk menyusul, dan kedua-duanya bercanggah dengan peta jalan biasa. Maklumat AI yang lebih banyak bukan lebih baik: sistem yang terus-menerus mengeluarkan diagnostik membebankan guru dan menarik perhatian daripada pemerhatian mereka sendiri. Utamakan apa yang wajar ditindaklanjuti, jadikan ia boleh ditafsir, dan tawarkan cadangan dalam bentuk yang boleh diterima, diubah suai, ditangguhkan atau ditolak oleh guru. Sokongan guru yang lebih banyak juga bukan lebih baik: menangguhkan intervensi supaya pelajar boleh bekerja secara bebas itu sendiri ialah kepakaran. Keadaan struktur, iaitu masa untuk menyemak data, saiz kelas, dan keupayaan untuk sampai secara fizikal kepada kumpulan yang memerlukan bantuan, ialah sebahagian daripada intervensi dan bukan logistik latar belakang. Papan pemuka yang dibina untuk guru yang tiada waktu lapang tidak akan dibuka.

## Kes pertama: tutor kalkulus, di mana pengesahan itu murah

Tutor kalkulus kolej semester pertama sepatutnya menaikkan apa yang pelajar boleh selesaikan dan jelaskan secara bebas selepas ia ditanggalkan, bukan memaksimumkan masalah yang disiapkan dengan betul. Tutoran matematik amat terdedah kepada perancah berlebihan, penggunaan petunjuk pramatang, dan diagnosis yang salah terhadap penaakulan pelajar, dan ketiga-tiganya kelihatan dalam log anda jika anda melihat ([[math-education|pendidikan matematik]]).

**Pembumian dan pengesahan.** Binaan enam lapisan: bahan kursus dan dasar pensyarah, kemudian lapisan capaian, kemudian enjin masalah dan model pelajar bersama pengesah simbolik dan enjin diagnostik, kemudian lapisan dasar pedagogi, kemudian penjanaan perbualan, kemudian pelajar, kemudian kembali ke dalam model pelajar. Pengesah itulah sebab reka bentuk ini boleh dilaksanakan. Ia menentukan sama ada sesuatu ungkapan setara, sesuatu terbitan betul, sesuatu kamiran telah dinilai, sesuatu titik genting telah ditemui, dan ia berbuat demikian tanpa meminta pendapat model.

**Satu interaksi.** Untuk membezakan $f(x)=(x^2+1)\sin x$, chatbot konvensional mendedahkan jawapannya. Tutor berorientasikan pembelajaran menaakul secara dalaman bahawa pelajar telah membezakan kedua-dua komponen tetapi mendarabkan hasilnya, iaitu kemungkinan [[misconceptions|salah faham]] peraturan hasil darab sebagai $f'g'$, dan bertanya soalan diagnostik dahulu: peraturan apa yang terpakai apabila dua fungsi didarabkan? Kemudian pelajar menulis peraturan hasil darab secara simbolik, menyediakan $u$ dan $v$, dan hanya selepas itu tutor mengesahkan ungkapan akhir. Perhatikan betapa banyak tutoran berlaku sebelum sebarang prosa model sampai kepada pelajar.

**Pelbagai perwakilan.** Hubungkan prosedur simbolik dengan formula, graf, jadual, tafsiran lisan, dan konteks kadar perubahan fizikal. Kefasihan prosedur dan pemahaman konsep kelihatan serupa pada helaian jawapan yang betul dan menyimpang pada masalah pemindahan.

**Papan pemuka.** Dedahkan bukti agregat sebagai ganti pertimbangan legap: "peraturan hasil darab, 62% penguasaan ditunjukkan; corak lazim, 18% tertinggal satu sebutan, 11% mendarabkan terbitan." Diagnosis individu dikeluarkan sebagai hipotesis bersama bukti yang menyokongnya, yang juga menjadikannya boleh disemak oleh guru ([[explainable-ai|kebolehjelasan]] lebih penting kepada guru daripada kepada pelajar di sini).

**Pelan penilaian.** Prestasi dengan tutor, prestasi pada masalah setanding tanpanya, pengekalan tertunda, pemindahan kepada masalah tidak biasa, kualiti penjelasan konsep, pembetulan salah faham, [[help-seeking|mencari bantuan]] yang wajar berbanding pramatang, kebocoran jawapan, kadar positif palsu dan negatif palsu diagnostik, dan hasil yang berbeza. Perbandingan yang menentukan projek itu ialah berbantukan berbanding tanpa bantuan kemudian. Pelajar yang bergerak daripada 60% kepada 95% dengan tutor dan kekal pada 60% bersendirian belum ditutorkan.

## Kes kedua: jurulatih penulisan, di mana peringkat menentukan kebenaran

Penulisan tiada satu jawapan betul, jadi pengesahan ialah pertimbangan dan kerja reka bentuk beralih kepada perperingkatan. Penulisan ialah proses kognitif, sosial dan retorik, yang bermaksud sistem penulisan AI boleh menyokong pembelajaran dan juga boleh menghapuskan tepat pemikiran yang wujud untuk dibangunkan oleh tugasan itu ([[writing-education|pendidikan penulisan]], [[coach-not-crutch-ai-writing|Lira et al. (2025)]]).

**Model keupayaan.** Jejaki hujah (kekhususan tesis, penjajaran dakwaan-bukti, hujah lawan), organisasi (fokus perenggan, perkembangan logik, peralihan), bukti (kaitan sumber, integrasi, tafsiran), pindaan (pindaan global dan aras ayat, penilaian maklum balas) dan gaya (kejelasan, tatabahasa, suara). Setiap satu menjadi isyarat berasingan dalam model pelajar, dan itulah yang menjadikan maklum balas bersasar mungkin sama sekali.

**Bumikan jurulatih dalam tugasan.** Capai arahan, [[rubrics|rubrik]] pensyarah, bacaan kursus, keperluan sitasi, konvensyen genre, contoh pensyarah dan dasar penggunaan AI, supaya maklum balas boleh berkata "rubrik pensyarah anda meminta anda menghubungkan setiap dakwaan utama dengan bukti daripada sekurang-kurangnya dua bacaan kursus" dan bukan mencipta jangkaan generik. Nasihat generik ialah kegagalan lalai sesuatu alat penulisan yang tidak dibumikan, dan pelajar dapat mengetahuinya dalam dua sesi.

**Tetapkan kebenaran mengikut peringkat.** Penglibatan AI pada peringkat yang berbeza mempengaruhi rasa pemilikan secara berbeza. Sokongan perancangan mengurangkan pemilikan kurang daripada sokongan pendrafan, dan pendrafan yang dijana AI menghasilkan penurunan yang paling besar ([[ai-writing-support-stage-ownership-2026|From Planning to Revision]]). Penemuan itu bertukar terus menjadi jadual kebenaran. Pada peringkat perancangan, jurulatih bertanya soalan, membandingkan pendirian, mencabar andaian dan mengkritik rangka, dan tidak menjana hujah. Pada peringkat pendrafan, pelajar menghasilkan prosa dahulu dan jurulatih mengembangkan dan bukan mengambil alih. Pada peringkat pindaan, jurulatih mendiagnosis dan berhenti di situ: dakwaan yang tidak jelas, bukti yang hilang, bukti yang tidak menyokong dakwaan, masalah organisasi, draf berbanding rubrik. Pada peringkat penyuntingan, selepas pindaan, ia mengendalikan tatabahasa, tanda baca, keringkasan dan pemformatan sitasi.

**Satu interaksi yang diusahakan.** Untuk esei tentang mewajibkan [[online-teaching-and-learning|kursus dalam talian]], sistem generik menulis semula perenggan pelajar menjadi prosa yang kemas dan melakukan kerja intelektual itu. Seorang jurulatih menyatakan apa yang berkesan, menamakan isu utama (perenggan itu memberikan sebab tetapi tidak pernah menjelaskan mengapa sebab itu mewajarkan mandat seluruh universiti), mengemukakan soalan pindaan, dan meminta pelajar melengkapkan satu ayat dengan kata-kata mereka sendiri. Hujah itu kekal di tempatnya yang sepatutnya.

**Maklum balas berkeutamaan.** Satu kekuatan untuk dikekalkan, satu isu berimpak tinggi, satu soalan yang memerlukan pertimbangan penulis, satu matlamat pindaan yang konkrit. Bukan empat puluh komen. Pelajar yang menerima empat puluh komen akan menyusunnya mengikut panjang, dan susunan itu tiada kaitan dengan apa yang penting.

**Buat pelajar menilai maklum balas itu.** [[feedback-literacy|Literasi maklum balas]] ialah objektif pembelajaran tersendiri. Tanya secara berkala sama ada pelajar bersetuju dengan sesuatu cadangan dan mengapa, dan biarkan mereka menolaknya. Outputnya ialah [[evaluative-judgment|pertimbangan evaluatif]] dan bukan pematuhan, dan ia juga satu-satunya pertahanan terhadap jurulatih yang salah dengan penuh keyakinan.

**Pelihara suara.** Bezakan kesilapan, masalah kejelasan, pilihan retorik dan keutamaan gaya, dan biarkan dua yang terakhir tidak disentuh. Jurulatih yang "membetulkan" pilihan retorik menyeragamkan penulisan ke arah apa-apa gaya yang digemari model, dan ia paling banyak merosakkan penulis [[multilingual-learning|multibahasa]] dan tradisi retorik bukan piawai ([[ai-feedback-quality|kualiti maklum balas AI]] ialah versi umum masalah ini).

**Belajar daripada pindaan.** Simpan sejarah pindaan dan bukan hanya esei akhir. Corak berulang "bukti diperkenalkan tetapi tidak ditafsirkan" yang bertambah baik merentas tiga esei ialah isyarat paling berguna yang boleh dimiliki oleh sistem penulisan, dan ia percuma.

**Penilaian.** Kualiti penulisan berbantukan AI dan penulisan tanpa bantuan selepasnya, keupayaan mencari kelemahan dalam penulisan yang tidak biasa, kualiti pindaan, penggunaan maklum balas, keupayaan menjelaskan pindaan, pemilikan, kebergantungan pada prosa AI, pemeliharaan suara, bias merentas dialek dan penulis multibahasa, penjajaran dengan pertimbangan pensyarah, dan pemindahan tertunda. Reka bentuk yang menjawabnya mempunyai tiga cabang: menulis secara bebas, AI menjana teks, dan seorang jurulatih. Ketiga-tiga kumpulan kemudian menulis esei baharu tanpa AI. Jika kumpulan yang dijana AI menang dalam praktik dan kalah tanpanya, sistem itu memperbaiki prestasi dan bukan pembelajaran. Corak aras kelas daripada papan pemuka (41% memerlukan sokongan dalam hubungan dakwaan-bukti) ialah isyarat [[formative-assessment|pentaksiran formatif]] kepada pensyarah.

## Membandingkan kedua-dua binaan

| Soalan reka bentuk | Tutor kalkulus | Jurulatih penulisan |
|---|---|---|
| Objek pembelajaran utama | Konsep matematik dan penyelesaian masalah | Argumentasi dan proses penulisan |
| Pengesahan | Selalunya boleh disemak secara objektif | Biasanya memerlukan pertimbangan kontekstual |
| Alat deterministik | Enjin matematik simbolik, kalkulator | Semakan tatabahasa, sitasi, rubrik |
| Peranan utama AI | Mendiagnosis dan memperancah penaakulan | Mendiagnosis dan memperancah pindaan |
| Risiko utama | Memberikan penyelesaian | Menulis teks untuk pelajar |
| Tindakan pelajar yang penting | Menyelesaikan dan menjelaskan | Mendraf, menilai dan meminda |
| Model pelajar | Konsep, prosedur, salah faham | Hujah, bukti, organisasi, pindaan |
| Pagar keselamatan utama | Percubaan sebelum penyelesaian | Prosa pelajar sebelum penulisan semula AI |
| Ujian pemindahan | Masalah kalkulus baharu tanpa AI | Tugasan penulisan baharu tanpa AI |
| Kriteria kejayaan | Penaakulan matematik bebas | Penulisan bebas dan pertimbangan evaluatif |

Kedua-dua sistem menggunakan set [[ai-technologies|teknologi AI]] yang sama dan memperbadankan dasar pedagogi yang berbeza, kerana disiplin-disiplin itu memerlukan jenis pemikiran yang berbeza. Peraturan yang boleh digeneralisasikan ialah kenal pasti aktiviti kognitif yang menghasilkan pembelajaran itu dan reka bentuk AI untuk menyokong aktiviti itu tanpa melakukannya. Peraturan itu mengatasi mana-mana model, prompt, rangka kerja agen atau antara muka tertentu.

## Apa yang pasukan pembangunan lakukan dengan salah

Pedagogi itu hidup dalam prompt sistem, jadi prompt yang teliti ialah reka bentuk pedagogi. Prompt ialah satu lapisan dasar yang juga merangkumi bukti apa yang anda kumpulkan, anak tangga apa yang ditawarkan oleh antara muka, apa yang disemak oleh pengesah, dan apa yang ditunjukkan oleh papan pemuka. Prompt yang ditulis baik di atas model pelajar yang tidak menyimpan apa-apa akan menghasilkan tutor yang fasih tanpa memori tentang pelajar itu, dan tangga itu akan bermula semula setiap sesi.

Model yang lebih baik akan membetulkan diagnosisnya. Keputusan penanda aras di atas mendapati tutor LLM mengenali penaakulan yang betul sambil menolak alternatif yang sah dan menerima yang tidak betul, iaitu corak ralat yang tidak jelas dibaiki oleh skala. Diagnosis berstruktur wujud kerana pertimbangan model itulah bahagian yang tidak boleh anda audit.

Kepuasan dan penyiapan membuktikan reka bentuk itu berkesan. Ia membuktikan pelajar mendapat bantuan. Projek perintis dengan 38 pelajar pengaturcaraan mendapati pembelajaran yang ditanggap sangat berkait dengan penggunaan sementara kemajuan autonomi memperoleh skor paling rendah, dan kajian penguasaan mendapati keperluan rentetan menaikkan penguasaan platform tanpa keuntungan ujian tertunda. Bina ukuran penarikan ke dalam projek perintis atau anda akan mempelajari pelajaran yang salah dengan cekap.

Capaian menjadikan jawapan itu boleh dipercayai. Ia mengurangkan [[hallucination-risk|risiko halusinasi]] dan membiarkan seluruh permukaan kegagalan yang lain utuh: petikan yang dicapai boleh disalah baca, teknik yang sah mungkin salah bagi kursus itu, dan model masih boleh salah dengan penuh keyakinan tentang langkah yang ia terbitkan sendiri. Capaian ialah lantai.

Lulus suite keselamatan bermaksud ia selamat untuk pelajar. Ujian keselamatan biasa merangkumi ketoksikan dan jailbreak. Kegagalan pedagogi yang penting di sini, iaitu kebocoran jawapan dan sikofansi dan penyimpangan, tidak kelihatan kepadanya, dan ia terkumpul sepanjang perbualan dan bukan muncul dalam satu pusingan.

Penglibatan ialah matlamatnya. Panjang perbualan dan bilangan sesi ialah metrik paling murah untuk diinstrumentasikan, dan itulah sebabnya ia dinaikkan pangkat menjadi matlamat. Hujah [[scaffolding|perancah]] menyatakan bahawa sesi ideal menjadi lebih pendek apabila pelajar bertambah baik, jadi kenaikan penglibatan sama mungkinnya merupakan gejala.

## Apa yang akan dibalas kepada anda

**"Kami melancarkan dalam enam minggu dan ini kerja satu suku tahun."** Kebanyakan seni bina itu murah. Pintu percubaan, tangga yang dikonfigurasikan, capaian ke atas nota yang sudah anda miliki, dan skema log dengan medan penarikan ialah kerja beberapa hari. Perkara mahal (model pelajar, pengesah, papan pemuka) boleh bermula di sebalik bendera ciri untuk satu kursus, dan projek perintis itu lebih bermaklumat apabila bahagian murah sudah siap.

**"Pelajar menyukainya dan penyiapan meningkat."** Kedua-dua fakta itu konsisten dengan sistem yang menjawab soalan dengan baik dan tidak mengajar apa-apa. Kajian 6,000 pelajar mendapati kemajuan yang lebih perlahan dan lebih sedikit soalan dicuba bersama ketepatan yang lebih baik, jadi penurunan dalam penyiapan juga tidak secara automatik berita buruk. Laporkan prestasi tanpa bantuan di sebelah nombor penglibatan dan biarkan kedua-duanya tidak sependapat secara terbuka.

**"Kami tidak boleh menjalankan [[rct|percubaan rawak]]."** Anda boleh menjalankan perbandingan dalam pelajar tanpa percubaan rawak: objektif yang sama, berbantukan semasa unit, diuji tanpa bantuan dua minggu kemudian, dengan skor berbantukan dilaporkan di sebelahnya. Reka bentuk itu menjawab soalan produk dan tidak memerlukan cabang kawalan. Apa yang ia tidak dapat beritahu anda ialah kontrafaktual bagi pelajar yang tidak pernah menggunakan tutor itu.

**"Model itu API vendor, jadi tingkah laku bantuan di luar kawalan kami."** Anak tangga itu hidup dalam lapisan orkestrasi anda, dan keputusan eksperimen pagar keselamatan datang daripada mengubah apa yang dibenarkan untuk dikatakan oleh tutor, bukan daripada menukar model. Jangkakan [[llm-training-and-fine-tuning|latihan pasca]] vendor menarik ke arah menjawab dengan segera, kerana sifat membantu itulah yang menjadi talaan latihannya, dan letakkan kekangan itu dalam kod anda sendiri.

**"Guru tidak akan menggunakan papan pemuka yang lain."** Mereka tidak akan menggunakan papan pemuka yang mengeluarkan diagnostik berterusan, yang menurut semakan [[k-12]] menarik perhatian daripada pemerhatian mereka sendiri. Berikan mereka sebilangan kecil isyarat yang boleh ditafsir, cara untuk menerima atau menolak setiap cadangan, dan masa dalam minggu untuk melihatnya.

**"Kami tiada pakar disiplin dalam kakitangan."** Maka tutor akan mengajar kaedah generik dan tatatanda kursus itu akan tersimpang dalam satu semester. Pakar subjek selama dua hari pada masa reka bentuk, yang menulis senarai salah faham dan senarai kaedah yang diluluskan, ialah item termurah dalam projek itu dan yang paling dahulu dipotong oleh pasukan.

## Apa yang perlu dilakukan minggu ini

**1.** Tulis ayat prestasi tanpa bantuan untuk projek perintis itu dan letakkannya dalam spesifikasi, di atas senarai ciri.

**2.** Tambah pintu percubaan dan log ia. Rekod sama ada pelajar mencuba sebelum petunjuk pertama, dan anak tangga mana yang mereka capai.

**3.** Gantikan butang petunjuk dengan soalan titik sekatan, dan log jawapannya sebagai kategori.

**4.** Jadualkan satu semakan tanpa bantuan dua minggu selepas unit itu dan letakkannya dalam kalendar bersama pemiliknya.

**5.** Tempah dua hari bersama guru subjek untuk menulis senarai salah faham dan senarai kaedah yang diluluskan.

## Ke mana seterusnya

[[designing-educational-ai-software]] merangkumi peraturan aras perisian yang mesti dipatuhi oleh tutor, dan [[designing-ai-into-learning]] merangkumi di mana tutor itu berada dalam urutan kursus. [[evaluating-ai-interventions-methods]] dan [[checking-whether-educational-ai-works]] mengendalikan sama ada perkara itu berkesan. Jika masalah anda ialah model menjawab terlalu mudah, [[making-ai-better-at-supporting-learning]] dan [[training-ai-tutors-to-guide-rather-than-answer]] membincangkan sisi latihan bagi soalan yang sama.
