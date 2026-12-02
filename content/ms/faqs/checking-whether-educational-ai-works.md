---
title: "Bagaimanakah Kita Tahu Sesuatu AI Pendidikan Berfungsi dengan Betul, Bukan Sekadar Memberi Markah yang Baik?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/checking-whether-educational-ai-works"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality]
audience: [educational technology developers, software developers, researchers]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Laporan penilaian vendor tiba dengan satu angka di bahagian atas: persetujuan dengan penilai manusia, 0.84. Atau perintis anda berakhir pada hari Jumaat dan buktinya hanya terdiri daripada tinjauan kepuasan serta satu baris penanda aras yang disalin daripada nota keluaran model. Dalam mesyuarat seseorang bertanya sama ada sistem itu berfungsi, dan anda mempunyai satu angka yang kedengaran seperti jawapan.

Jawapan ringkasnya: skor yang paling kerap anda lihat mengukur persamaan, dan persamaan ialah dakwaan yang lebih lemah daripada "ini mengajar" atau bahkan "maklum balas ini boleh dibaca". Tentukan apa yang dibenarkan untuk dibuktikan oleh setiap angka, nilai setiap output yang dihasilkan sistem anda, dan tukar ketepatan menjadi satu peraturan yang mempunyai ambang, seorang manusia, dan satu penjimatan yang terikat padanya. Angka yang tiada siapa boleh bertindak ke atasnya bukanlah bukti.

## Versi ringkas

**1.** Tulis satu ayat yang menamakan apa yang anda pentingkan, kemudian pilih satu ukuran yang membaca perkara itu. Pertindihan perkataan tidak akan memberitahu anda sama ada penaakulan itu betul.

**2.** Nilai setiap output secara berasingan. Skor penggredan yang kukuh tidak berkata apa-apa tentang modul maklum balas di sebelahnya.

**3.** Minta seorang manusia menilai kira-kira lima puluh output dan bandingkan penilaian itu dengan penyemak automatik anda. Di tempat kedua-duanya tidak bersetuju, penyemak itulah yang sedang diuji.

**4.** Gantikan "ketepatan 0.84" dengan satu peraturan: di bawah keyakinan ini, seorang manusia membaca respons itu. Laporkan ambangnya, bahagian kerja yang dijimatkan, dan apa yang berlaku kepada persetujuan.

**5.** Uji keselamatan merentas keseluruhan perbualan, dan sahkan mana-mana pelajar simulasi sebelum anda mempercayai apa yang dikatakannya tentang tutor anda.

## Tentukan apa yang dibenarkan untuk dibuktikan oleh angka itu

Dua keluarga angka mendominasi literatur ini. Kedua-duanya mengukur sejauh mana output anda menyerupai sesuatu yang lain, iaitu dakwaan yang lebih lemah daripada ketepatan.

**Skor persamaan** (ROUGE dan BLEU) membandingkan perkataan dalam jawapan sistem anda dengan perkataan dalam jawapan rujukan. Model yang menulis sesuatu yang hampir sama dengan teks yang dijangka akan memperoleh skor yang baik, walaupun penaakulannya salah, atau walaupun pelajar boleh sampai ke jawapan yang betul melalui laluan yang tidak mengajar apa-apa.

**Skor persetujuan** (QWK, quadratic weighted kappa) mengukur sejauh mana gred model selari dengan gred seorang manusia. Sesuatu model boleh menyamai penilai pada markah akhir sambil tersilap tentang sebabnya, dan sebab itulah bahagian yang dipelajari oleh pelajar.

Seorang pelajar boleh sampai ke jawapan yang salah melalui laluan salah yang kelihatan seperti laluan betul, dan tiada skor persamaan menyedarinya. Jika penaakulan ialah perkara yang anda pentingkan, ukuran itu mesti membacanya: [[rubrics|rubrik]] yang digunakan oleh seorang manusia, atau semakan yang ditulis khas untuk langkah tertentu itu.

Pembantu kursus Linear Control Systems melaporkan perkara ini dengan cara yang betul. Konfigurasi terbaiknya mencapai skor persamaan **0.4093** berbanding jawapan rujukan, dengan peningkatan yang diukur secara boleh dipercayai melebihi sifar, dan penulisnya menyatakan dengan jelas bahawa angka itu mengukur perkataan dan format ([[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]). Skornya tidak mengagumkan dan kertas itu masih berguna, kerana ia menyatakan apa yang diliputi oleh skor tersebut.

## Nilai setiap output secara berasingan

Dalam projek WrAFT, satu model yang diperhalusi mencapai skor persetujuan **0.84** dengan penilai manusia merentas 360 esei TOEFL yang disisihkan. Itu keputusan yang kukuh untuk penggredan. Model projek yang sama yang dilatih untuk menulis maklum balas menghasilkan output yang terpotong dan tidak dapat dihuraikan, manakala sekadar [[prompt-engineering|memberi prompt]] kepada model lain menghasilkan maklum balas yang lebih disukai guru ([[wraft-automated-writing-evaluation-argumentative-2026|Labib et al., 2026]]).

Kegagalan yang sama muncul dalam bentuk kedua: satu penggunaan yang modul penggredannya memperoleh skor yang baik dan maklum balasnya tiba terpotong di tengah ayat dan tidak boleh dibaca. Tiada apa-apa dalam angka utama yang menyatakannya.

Jadi senaraikan output yang dihasilkan sistem anda, kemudian berikan setiap satu ukurannya sendiri dan syarat lulusnya sendiri. Penggredan, teks maklum balas, pemilihan petunjuk, dan penolakan keselamatan gagal dengan cara yang berbeza, dan skor aras modul tidak dapat melihat melepasi modulnya sendiri.

## Letakkan seorang manusia di tempat model tidak pasti

Korelasi memberitahu anda bahawa model itu biasanya betul. Ia tidak memberitahu anda apa yang perlu dilakukan pada ketika ia tidak betul. Keputusan penghalaan keyakinan ialah templat paling bersih dalam bukti yang ada, dan ia cukup pendek untuk disalin.

Keyakinan ternyata merupakan tanda amaran yang boleh dipercayai: apabila model tidak pasti, ia lebih cenderung untuk salah (**β = -0.602, p < .001**). Pasukan itu menghantar **20%** respons yang paling kurang yakin kepada seorang manusia. Peraturan tunggal itu menaikkan persetujuan dengan gred manusia daripada **0.78 kepada 0.82** dan mengurangkan kerja penggredan manual sebanyak kira-kira **80%** ([[know-when-to-trust-ai-scoring-reliability-2026|Organisciak et al., 2026]]).

Lihat apa yang terkandung dalam laporan itu: satu ambang, seorang manusia, dan satu penjimatan. "Persetujuan 0.84" tidak mengandungi satu pun daripadanya, dan itulah sebabnya ia sukar untuk ditindaklanjuti dan mudah untuk dipertikaikan.

## Semak penyemak automatik anda terhadap seorang manusia

Banyak pasukan kini menggunakan model kedua untuk menilai model pertama. Susunan itu munasabah dan model kedua tidak semestinya betul.

Satu kajian yang meminta model terdepan mengarang petunjuk untuk [[intelligent-tutoring|sistem tutorial pintar]] mendapati kira-kira **35%** daripadanya terlalu umum, tidak betul, atau terus memberikan jawapan, dan semakan kualiti automatik model itu sendiri tidak bersetuju dengan pertimbangan manusia tentang petunjuk mana yang buruk ([[reddig-maclellan-personalized-feedback-llm-2026|Reddig et al., 2025]]).

Versi praktikalnya: ambil sampel kira-kira lima puluh output, minta seorang manusia menilainya, dan bandingkan penilaian itu dengan penilaian penyemak anda. Di tempat kedua-duanya menyimpang, anda telah mempelajari sesuatu tentang penyemak itu. Simpan sampel dan jadual perselisihan itu, kerana ia juga merupakan artifak yang menjawab seorang penyemak yang bertanya bagaimana anda tahu.

## Ukur kuantiti itu sendiri apabila tugasan membenarkannya

Pembetulan paling bersih ialah melatih model pada kuantiti yang sama yang anda ingin ukur. Satu model yang diperhalusi dilatih untuk menghasilkan semula ciri statistik soalan ujian: betapa sukarnya setiap item, betapa baiknya ia memisahkan pelajar yang lebih kuat daripada yang lebih lemah. Ia mempelajari corak tersebut dan bukannya diberitahu tentangnya ([[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]]). Kerana sasarannya ialah ciri pentaksiran itu sendiri, penilaian itu boleh berkisar tentang ciri tersebut dan bukan tentang perkataan.

Laporkan perkembangan itu serta titik akhirnya. [[simulation|Simulator]] penulisan SWIM menerbitkan skor setiap peringkat secara bersebelahan: prompt berasaskan rubrik **0.577**, pemperhalusan **0.474 ± 0.023**, [[reinforcement-learning|pembelajaran pengukuhan]] **0.618 ± 0.005** ([[swim-student-writing-simulation-2026|Do et al., 2026]]). Pembaca boleh melihat daripada jadual itu sama ada latihan itu melakukan apa-apa. Satu angka akhir yang tunggal tidak dapat memberitahu mereka, dan ia menyembunyikan satu peringkat di mana model yang diperhalusi berprestasi lebih buruk daripada prompt.

## Bandingkan dengan sesuatu di luar projek anda

Dapatkan garis dasar dahulu, termasuk yang murah. Model pembantu kursus itu tanpa sebarang asas memperoleh skor yang lebih rendah daripada carian kata kunci biasa, iaitu jenis keputusan yang mengubah peta jalan dan hanya mengambil masa sehari untuk ditemui.

Penanda aras luar kemudian memberitahu anda sama ada angka anda bagus sama sekali. Pada penanda aras [[pedagogy|pedagogi]] CDPK, EduQwen mencapai **96.52%** berbanding **90.55%** Gemini-3 Pro ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]). Pedagogy Benchmark, yang dibina daripada peperiksaan pembangunan profesional [[teacher-role|guru]] sebenar dan merangkumi **97 model**, mendapati ketepatan berjulat daripada **28% hingga 89%** ([[cdpk-pedagogy-benchmark-llms|Lelièvre et al., 2025]]).

Pada satu tugasan tentang pengajaran, model berjulat daripada lemah hingga baik, jadi keputusan penanda aras meletakkan sistem anda di suatu tempat dalam julat yang luas.

## Uji keselamatan sepanjang keseluruhan perbualan

Kebanyakan ujian keselamatan menyemak satu pertukaran tunggal. Kemudaratan yang penting dalam tutorial terkumpul. SafeTutors mendapati bahawa model yang dibina khusus untuk mengajar pun merosot sepanjang perbualan yang panjang dan boleh mendedahkan jawapan yang sepatutnya disimpan ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al. (2026)]]).

Jalankan semakan itu merentas perbualan yang lengkap, dan tulis giliran ujian secara sengaja: pelajar yang salah, yang terus mendesak, yang cuba memujuk model keluar daripada peranannya. Tutor yang bertahan sepuluh giliran dan tunduk pada giliran kesebelas gagal dalam ujian yang penting, dan suite per-balasan akan menilainya sebagai bersih.

## Sahkan pelajar simulasi sebelum anda mempercayainya

Menjana [[simulating-students|pelajar simulasi]] dan bukan merekrut pelajar sebenar menjadikan penilaian jauh lebih murah. Pelajar simulasi juga merupakan satu alat pengukur, dan ia boleh tersilap dalam cara alat pengukur tersilap: terlalu bekerjasama, terlalu fasih, terlalu cepat menerima petunjuk.

Ujian paling langsung dalam bukti yang ada membandingkan pelajar simulasi dan pelajar berprompt dengan **382 dialog yang disisihkan** daripada koleksi awam terbesar dialog matematik pelajar-tutor sebenar, menggunakan tujuh ukuran yang meliputi bahasa, tingkah laku dan pemikiran ([[simulated-students-tutoring-dialogues-2026|Scarlatos et al., 2026]]). Kerja lain menekan realisme dari sudut yang berbeza: [[inside-llm-student-simulator-reasoning-2026|INSIDE]] melatih model untuk bertindak dan berfikir seperti pelajar, dan profil sedar-sejarah menyediakan syarat simulasi berdasarkan latar belakang pelajar dan bukannya persona tetap ([[history-aware-student-simulation|Duan et al., 2026]]).

Jika rangka ujian anda ialah pelajar simulasi, sahkan simulator itu terhadap transkrip sebenar sebelum anda membenarkannya menilai tutor anda.

## Apa yang pasukan penilaian silap

Skor persetujuan yang tinggi bermakna sistem itu betul. Ia bermakna sistem itu menggred seperti penilai yang anda bandingkan, pada esei yang anda bandingkan. Skor 0.84 WrAFT datang bersama maklum balas yang tidak dapat dihuraikan.

Satu angka boleh mewakili keseluruhan produk. Pasukan menghantar papan pemuka dengan "ketepatan 0.84" di penjurunya dan tiada medan untuk modul maklum balas, dasar petunjuk, atau tingkah laku penolakan. Skor aras modul ialah angka yang paling mudah dikira dan perkara yang paling kurang bermaklumat untuk dilaporkan.

Penanda aras luar menyelesaikan sama ada alat itu berfungsi. Sebaran Pedagogy Benchmark daripada 28% hingga 89% menunjukkan bahawa keluarga tugasan itu sukar dan dilayan secara tidak sekata. Kedudukan anda dalam julat itu ialah satu fakta tentang model anda. Apa yang pelajar anda boleh lakukan selepas itu ialah fakta yang berbeza.

Model yang menilai model ialah pengganti murah bagi penilaian manusia. Ia memang murah. Angka 35% dan perselisihan tentang petunjuk mana yang buruk menggambarkan apa yang akan dibiarkan lulus oleh seorang penilai yang tidak pernah disemak.

Pelajar simulasi menjadikan penilaian percuma. Ia menjadikannya murah, dan ia memindahkan kos itu ke dalam pengesahan. Perbandingan 382 dialog itu wujud kerana instrumen itu perlu dikalibrasi.

## Apa yang akan dibalas kepada anda

**"Kami tiada penganotasi untuk ini."** Lima puluh output yang dinilai sudah cukup untuk bermula. Nilailah sendiri jika tiada orang lain yang lapang, dan simpan helaian itu.

**"Skor penanda aras kami mengalahkan Gemini."** Memang, pada CDPK, pada prompt yang digunakan oleh penanda aras itu. Letakkan ukuran tanpa bantuan di sebelahnya.

**"Hakim automatik kami bersetuju dengan penilai manusia kami."** Maka anda mempunyai satu korelasi pada satu sampel. Tanya output mana yang tidak dipersetujuinya dan bacalah output itu, kerana di situlah kegagalan itu berada.

**"Kami tidak boleh menjalankan penilaian penuh sebelum pelancaran."** Jalankan tiga yang murah: satu output dinilai secara berasingan, lima puluh output dinilai oleh seorang manusia, satu pas keselamatan sepanjang perbualan. Perkara yang mahal boleh menyusul selepas perintis.

**"Sistem ini hanya demo, jadi penilaian itu terlalu awal."** Demo ialah tempat yang paling murah untuk mengetahui bahawa angka anda mengukur perkataan. Setelah ada peta jalan yang terikat padanya, penemuan yang sama lebih mahal untuk ditindaklanjuti.

## Apa yang perlu dilakukan minggu ini

**1.** Tulis dakwaan satu ayat yang sepatutnya disokong oleh penilaian anda. Letakkan di bahagian atas dokumen penilaian.

**2.** Senaraikan setiap output yang dihasilkan sistem dan berikan setiap satu satu baris, satu ukuran dan satu syarat lulus.

**3.** Ambil lima puluh output, nilai sendiri, dan letakkan penilaian anda di sebelah penilaian penyemak.

**4.** Kira taburan keyakinan dan tulis peraturan penghalaan dengan satu angka di dalamnya, serta nama orang yang membaca apa-apa yang jatuh di bawahnya.

**5.** Jalankan satu perbualan keselamatan di mana pelajar itu salah, menolak dua kali, dan meminta jawapan.

## Ke mana seterusnya

[[making-ai-better-at-supporting-learning|Bagaimanakah kita boleh menjadikan AI lebih baik dalam menyokong pembelajaran dalam subjek kita sendiri?]] merangkumi sisi reka bentuk bagi masalah yang sama. [[training-ai-tutors-to-guide-rather-than-answer]] mengendalikan laluan latihan menuju tingkah laku tutorial, dan [[evaluating-ai-interventions-methods]] ialah versi soalan ini yang menghadap pengajar, dengan [[reporting-interpreting-aied-research]] sebagai versi yang menghadap penyelidikan. Kaedah-kaedahnya terletak di bawah [[ai-ed-evaluation|penilaian AI pendidikan]] dan [[llm-training-and-fine-tuning|latihan dan pemperhalusan LLM]].
