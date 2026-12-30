---
title: Analisis Rangkaian
created: "2026-12-14T13:54:02-05:00"
updated: "2026-12-14T13:54:02-05:00"
translation_of: "concepts/network-analysis"
source_updated: "2026-11-23T11:40:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
technology: [knowledge-graph, learning-analytics]
confidence: high
methods: [network-analysis, research-methods-aied]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [learning-analytics, knowledge-graph, meta-analysis-systematic-review, student-modeling, student-engagement, collaborative-learning, metacognition, ai-literacy, scaffolding, feedback]
connected_articles: [caeai-response-length-ai-ethics-education-2026, penny-transition-network-analysis-efl-writing-2026, tracing-genai-literacy-interaction-patterns, hao-human-ai-collaborative-problem-solving-cognition, misiejuk-cognitive-offloading-prompting-2026, youtube-frames-chatgpt-education, agency-gap-ai-writing, synthetic-educational-data-structural-fidelity-2026, dang-human-ai-collaboration-competency-2026, saqr-transition-network-analysis-framework-2025]
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Analisis rangkaian** — keluarga [[research-methods-aied|kaedah penyelidikan]] yang memodelkan entiti (orang, konsep, tindakan atau kod) sebagai **nod** yang disambungkan oleh **sisi** yang mewakili hubungan atau peralihan, kemudian menganalisis struktur dan dinamik rangkaian yang terhasil untuk mendedahkan corak yang tidak kelihatan kepada kiraan kekerapan atau perbandingan berpasangan. Dalam penyelidikan AI dalam pendidikan, analisis rangkaian digunakan untuk memetakan corak interaksi antara pelajar dan alat AI, memodelkan cara elemen pengetahuan atau wacana hadir bersama, dan menjejak jujukan tingkah laku dari semasa ke semasa. Ia merangkumi varian yang berbeza — **Analisis Rangkaian Epistemik** (ENA, memodelkan kejadian bersama kod/konstruk), **Analisis Rangkaian Sosial** (SNA, memodelkan hubungan antara orang), dan **Analisis Rangkaian Peralihan** (TNA, memodelkan jujukan temporal keadaan) — setiap satunya mengoperasionalkan "pembelajaran sebagai hubungan" dengan cara yang berbeza. ([[tracing-genai-literacy-interaction-patterns|Chen et al. (2026)]]) ([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]]) ([[misiejuk-cognitive-offloading-prompting-2026|Misiejuk et al., 2026]])

## Soalan untuk difikirkan

- Apabila anda mendengar 'analisis rangkaian' dalam pendidikan, imej apa yang terlintas — peta persahabatan pelajar, kaitan antara idea, atau sesuatu yang lain? Bagaimanakah itu berbeza daripada sekadar mengira berapa kerap sesuatu berlaku?
- Andaikan anda ingin tahu sama ada pelajar benar-benar melibatkan diri dengan maklum balas alat penulisan AI berbanding hanya mendapatkan jawapan. Mengapa metrik 'berapa kali mereka mengklik' mungkin terlepas kisah yang akan didedahkan oleh jujukan tindakan (contohnya, gelung semakan berbanding gelung sembang)?
- Tiga varian penting: analisis rangkaian Epistemik, Sosial, dan Peralihan. Tanpa mengetahui butirannya, bolehkah anda meneka varian mana yang akan anda gunakan untuk mengkaji (a) cara orang bekerjasama, (b) idea mana yang hadir bersama dalam penaakulan pelajar, dan (c) cara pelajar bergerak antara keadaan dari semasa ke semasa?
- Seorang penyelidik mendapati bahawa pelajar berliterasi tinggi dan rendah menggunakan alat AI yang sama tetapi menghasilkan struktur rangkaian penaakulan yang sangat berbeza. Apakah yang dicadangkan oleh ini tentang menilai alat AI dengan satu skor purata?
- Metrik rangkaian seperti 'ketumpatan' dan 'kepusatan' menerangkan sama ada interaksi itu rawak atau tersusun di sekeliling hab. Bilakah rangkaian tersusun yang berpusat pada seorang pelajar menjadi tanda kerjasama yang baik — dan bilakah ia tanda masalah?

## Pengenalan

Kaedah analisis rangkaian berkongsi premis teras: struktur hubungan — bukan sekadar kehadiran atau kekerapannya — membawa makna. Daripada bertanya "berapa banyak X berlaku," ia bertanya "bagaimana elemen disambungkan, dan apakah yang didedahkan oleh ketersambungan itu tentang [[metacognition|kognisi]], [[collaborative-learning|kerjasama]] atau proses pembelajaran?" Ini menjadikannya amat berharga dalam AI dalam pendidikan, di mana penyelidik semakin ingin memahami *proses* [[student-ai-interaction|interaksi pelajar–AI]] (bagaimana pelajar menavigasi [[feedback|maklum balas]], dialog dan semakan) dan bukan hanya produk (skor akhir, kadar kesilapan).

## Varian yang digunakan dalam penyelidikan

- **Analisis Rangkaian Epistemik (ENA)** — varian paling lazim dalam literatur (dibincangkan dalam ~24 artikel). ENA memodelkan kejadian bersama kod atau konstruk dalam segmen wacana atau aktiviti, menghasilkan rangkaian yang menunjukkan idea, kemahiran atau tindakan epistemik mana yang cenderung berkait dalam konteks tertentu. Ia digunakan untuk membandingkan cara kumpulan berbeza (contohnya, pelajar berliterasi tinggi berbanding rendah, kolaborator manusia berbanding AI) menstruktur kognisi mereka. ([[tracing-genai-literacy-interaction-patterns|Chen et al. (2026)]]) ([[hao-human-ai-collaborative-problem-solving-cognition|Hao et al., 2026]])
- **ENA juga memetakan wacana kecekapan [[teacher-role|pendidik]].** Mengaplikasikan Analisis Rangkaian Epistemik kepada temu bual dengan 24 pendidik pendidikan tinggi di Aotearoa New Zealand memodelkan kaitan antara tujuh dimensi HACC dan mendapati rangkaian pendidik pengetua berbeza secara signifikan daripada pendidik kanan (U = 10.00, p = .04) dan pendidik awal kerjaya (U = 7.00, p = .01) pada paksi pertama ([[dang-human-ai-collaboration-competency-2026|Dang et al. (2026)]]).
- **Analisis Rangkaian Sosial (SNA)** — memodelkan hubungan antara orang (pelajar, guru, agen) untuk mendedahkan struktur kerjasama, pengaruh, kepusatan dan komuniti. Berguna untuk mengkaji pembelajaran [[collaborative-learning|kolaboratif]] dan rakan sebaya. ([[misiejuk-cognitive-offloading-prompting-2026|Misiejuk et al., 2026]])
- **Analisis Rangkaian Peralihan (TNA)** — memodelkan jujukan temporal keadaan diskret (contohnya, tindakan pelajar dalam sesi tutoran) sebagai rangkaian terarah, mengkuantifikasi kebarangkalian bergerak antara keadaan. TNA digunakan untuk mendedahkan gelung tingkah laku, laluan dan dinamik pengambilan dalam interaksi pelajar–AI. ([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]])

Ini berbeza daripada **[[knowledge-graph|graf pengetahuan]]**, iaitu struktur data untuk mewakili dan membuat penalaran ke atas fakta (ontologi/stor tiga), bukan kaedah analitik untuk mengkaji proses atau struktur hubungan.

## Analisis rangkaian dalam penyelidikan AI dalam pendidikan

Kaedah rangkaian digunakan merentas pangkalan bukti untuk menjawab soalan yang tidak dapat dijawab oleh metrik agregat:

- **Buka "kotak hitam" interaksi pelajar–AI.** TNA mendedahkan *proses* — gelung tingkah laku dan laluan yang diambil pelajar apabila menggunakan alat AI (contohnya, "gelung semakan" berbanding "gelung sembang" dalam [[conversational-ai|chatbot]] yang memperancah [[writing-education|penulisan]]) dan bukan hanya output akhir. ([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]])
- **Bandingkan penstrukturan kognitif merentas kumpulan.** ENA menunjukkan bagaimana kumpulan berbeza menghubungkan konstruk secara berbeza — contohnya, bagaimana [[metacognition|metakognisi]] hadir bersama dengan delegasi berbanding penaakulan manusia dalam kerjasama manusia–AI, mendedahkan mod kerjasama yang berbeza. ([[hao-human-ai-collaborative-problem-solving-cognition|Hao et al., 2026]])
- **Jejaki tandatangan literasi AI dan interaksi.** ENA pada log interaksi mengenal pasti corak penggunaan [[llm|LLM]] yang berbeza (penghalusan strategik berulang berbanding arahan linear), membezakan [[ai-literacy|kecekapan]] dan perkembangan pelajar. ([[tracing-genai-literacy-interaction-patterns|Chen et al. (2026)]])
- **Analisis wacana dan pembingkaian.** ENA diaplikasikan kepada data [[qualitative-research|kualitatif]] dan [[multimodal|multimodal]] (contohnya, bingkai YouTube bagi [[generative-ai|ChatGPT]] dalam pendidikan) untuk mendedahkan struktur wacana awam atau disiplin. ([[youtube-frames-chatgpt-education]])
- **Lengkapi [[self-report-measures|laporan kendiri]] dan metrik produk.** Kerana kaedah rangkaian menggunakan data tingkah laku yang diperhatikan, ia boleh mendedahkan percanggahan antara apa yang pelajar dakwa dan apa yang sebenarnya mereka lakukan — penemuan berulang dalam literatur pengambilan maklum balas.

- **Struktur graf sebagai kuantiti pengesahan, bukan ringkasan deskriptif.** [[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake (2026)]] menjejak β0 - bilangan komponen bersambung bagi graf kedekatan mingguan ke atas pelajar pada ambang Euclidean tetap - untuk menguji sama ada kohort sintetik menghasilkan semula yang sebenar, memilihnya kerana ia ditetapkan oleh graf semata-mata, tidak memerlukan pengoptimuman atau benih rawak tidak seperti pemaksimuman modulariti, dan kekal tertakrif apabila satu pertujuh hingga satu pertiga pelajar duduk bersendirian dalam satu komponen.

## Pertimbangan metodologi

- **Pengekodan ialah asas.** Semua varian rangkaian bergantung pada pengekodan data mentah (ujaran, peristiwa, hubungan) yang boleh dipercayai ke dalam nod/kod diskret; pengekodan automatik berasaskan LLM semakin digunakan tetapi memerlukan pengesahan manusia (contohnya, κ Fleiss 0.70–0.71 dalam kajian TNA). ([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]])
- **Memperlakukan persetujuan pengekod sebagai semakan berterusan, bukan statistik sekali sahaja.** [[preservice-teachers-noticing-ai-simulations-2026|Galiç et al. (2026)]] mengekod 304 pernyataan pemerhatian pada α Krippendorff = .803 dan memantau persetujuan sepanjang kajian, mengekod semula pernyataan yang dipertikaikan apabila κ terkumpul jatuh di bawah ambang penentukuran semula .85 mereka (pada Kes 18 dan 27) dan tidak memerlukan penentukuran semula selanjutnya menjelang Kes 36–51. Urutan itulah intinya: kebolehpercayaan yang diukur hanya pada akhir akan membiarkan model peralihan awal bersandar pada hanyutan pengekod, kerana corak peralihan mingguan itu ialah penemuan kajian.
- **Metrik peringkat rangkaian merumuskan struktur.** Ketumpatan, timbal balik, pemusatan, dan kekuatan masuk/keluar menerangkan sama ada interaksi itu rawak atau tersusun di sekeliling hab "graviti", dan sejauh mana pertukaran itu bersifat timbal balik.
- **Perbandingan statistik diperlukan untuk perbezaan kumpulan.** Ujian khi kuasa dua atau ujian permutasi digunakan untuk menetapkan bahawa perbezaan rangkaian yang diperhatikan (contohnya, mengikut kecekapan) bukan disebabkan kebetulan. [[caeai-response-length-ai-ethics-education-2026|Shao et al. (2026)]] menunjukkan bahawa hipotesis nol perlu dibina agar sepadan dengan teks. Dalam perbincangan kes dengan dua puluh [[higher-ed|pelajar siswazah]] pelbagai disiplin, bahagian istilah kongsi bersaiz-3 meningkat daripada 5.2% kepada 8.0% manakala token kandungan menurun kepada kira-kira 0.65× tahap selepas bacaan mereka. Ujian permutasi seluruh beg akan mengisytiharkan kenaikan itu signifikan; ujian permutasi token terkondisi panjang mereka tidak (Q6 p = .62, Q7 p = .15).
- **Sahkan instrumen sebelum membaca rangkaiannya.** [[alatoai-ai-learning-environments-self-regulation-2026|Alatoai & Alshahri (2026)]] membina AI-STEM-MLCS 45 item melalui laluan pembangunan skala penuh — nisbah kesahan kandungan pakar, analisis faktor penerokaan kemudian pengesahan (CFI = 0.983, RMSEA = 0.019), ω McDonald 0.888–0.905, dan ICC uji-ulang uji dua minggu 0.751–0.900 — sebelum memodelkan empat dimensi itu dengan analisis graf penerokaan. Memperoleh struktur daripada rangkaian yang nodnya ialah skor skala yang belum disahkan ialah apa yang dijaga oleh urutan itu, dan penulisnya menamakan pengesahan khusus Arab Saudi sebagai sempadan kepada pemindahan struktur tersebut.
- **Tafsirkan dengan berhati-hati.** Granulariti nod (contohnya, nod "sembang" yang kasar) boleh mengaburkan niat; pengelasan automatik membawa sedikit kekaburan; dan struktur rangkaian keratan rentas tidak menetapkan sebab-akibat.
- **Rangkaian yang mendedahkan apa yang disembunyikan oleh agregat.** [[genai-social-annotation-epistemic-network-analysis-2026|Pan et al. (2026)]] mendapati kelas yang membuat anotasi GenAI memperoleh skor dan penglibatan lebih tinggi daripada kawalannya, kemudian membahagikan kelas eksperimen mengikut median prestasi dan menunjukkan keuntungan itu tidak dikongsi: kumpulan berprestasi tinggi memulakan 60.7 peratus permintaan maklum balas merentas anotasi mereka berbanding 34.0 peratus bagi kumpulan berprestasi rendah, yang kekal dalam gelung merujuk diri (pemisahan kumpulan signifikan pada paksi X ENA, U = 25.00, p = 0.01). Pelajaran reka bentuknya ialah satu kesan peringkat kumpulan boleh merumuskan dua struktur interaksi yang berbeza — dan kedua-dua kumpulan itu ialah kelas utuh, jadi perbandingan mengenal pasti corak itu tanpa mengaitkannya secara sebab-akibat.
- **Kluster ko-kata dan ko-kepengarangan merekodkan amalan penerbitan sebanyak mana afiniti intelek.** [[bulut-technology-supported-formative-assessment-2026|Bulut (2026)]] memberi amaran bahawa kepusatan dan pengelompokan bibliometrik mencerminkan venue, bahasa dan wilayah yang diindeks, jadi peta sesuatu bidang bukan ukuran neutral baginya.

## Implikasi untuk penyelidikan AI dalam pendidikan

1. **Utamakan kaedah proses berbanding metrik produk semata-mata.** Untuk menilai sama ada alat AI menyokong pembelajaran, modelkan cara pelajar sebenarnya melibatkan diri (pengambilan, dialog, semakan) dengan kaedah jujukan/rangkaian dan bukan hanya bergantung pada skor akhir.
2. **Gunakan ENA untuk membandingkan penstrukturan kognitif.** Apabila bertanya bagaimana pelajar atau mod berbeza (manusia berbanding AI) menstruktur penaakulan mereka, ENA menyediakan perbandingan visual langsung bagi rangkaian kejadian bersama — teknik yang amat sesuai untuk [[student-modeling|pemodelan pelajar]] tentang cara pelajar menghubungkan idea.
3. **Sahkan pengekodan automatik.** Dengan set data log yang besar, pengelasan berasaskan [[llm|LLM]] berkuasa tetapi mesti disemak terhadap pengekodan manusia (laporkan persetujuan antara penilai) sebelum mentafsir struktur rangkaian.
4. **Layan persekitaran sebagai sistem.** [[learning-environments-as-systems|Persekitaran pembelajaran sebagai sistem]] menggunakan kaedah rangkaian untuk mengoperasionalkan gambaran bahagian-dan-interaksi merentas aras.
5. **Reka bentuk untuk pembezaan.** Analisis rangkaian sering mendedahkan bahawa alat AI yang *sama* menghasilkan corak interaksi berbeza merentas subkumpulan pelajar — memaklumkan reka bentuk adaptif dan bukan penilaian satu saiz untuk semua.

## Pengesahan ENA terhadap Dialog Kolaboratif Simulasi

- **ENA sebagai pengesahan dialog simulasi.** Fang (2026) mengaplikasikan Analisis Rangkaian Epistemik untuk menilai sama ada agen LLM yang ditala halus menghasilkan semula struktur dialog [[problem-solving|penyelesaian masalah]] kolaboratif sebenar. Membandingkan vektor bersebelahan simulasi dengan rangkaian empirikal, beliau melaporkan jarak ENA 0.17 — dalam ambang persentil ke-95 taburan nol, dengan nilai p permutasi 0.65 — menunjukkan kuasa ENA sebagai semakan [[quantitative-research|kuantitatif]] terhadap kesetiaan [[simulation|simulasi]] wacana generatif, selain aplikasi lain ENA/SNA/TNA dalam penyelidikan pendidikan.

## Salah faham lazim

- **"Analisis rangkaian bersifat objektif kerana ia berkomputer."** **Pengekodan ialah asas**: semua varian rangkaian bergantung pada pengekodan data mentah (ujaran, peristiwa, hubungan) yang boleh dipercayai ke dalam nod diskret, dan pengekodan automatik mewarisi definisinya daripada sesiapa yang menetapkannya. [[visualization|visualisasi]] kelihatan seperti struktur yang muncul dan nodnya ialah pilihan tafsiran.
- **"Perubahan dalam struktur rangkaian secara automatik ialah keuntungan pembelajaran tersendiri."** Dalam perbincangan kes dengan **dua puluh pelajar siswazah pelbagai disiplin**, **bahagian istilah kongsi bersaiz-3 meningkat daripada 5.2% kepada 8.0%** manakala **token kandungan menurun kepada kira-kira 0.65× tahap selepas bacaan** mereka. Dua ukuran struktur bergerak ke arah bertentangan, jadi "rangkaian berubah" bukan penemuan sehingga anda menyatakan mengikut ukuran yang mana dan mengapa ia penting.
- **"Berkongsi lebih banyak istilah bermakna kerjasama yang lebih baik."** Kenaikan bahagian istilah kongsi berserta penurunan kepelbagaian token kandungan adalah konsisten dengan penumpuan pada perbendaharaan kata yang lebih kecil. Konsensus dan penyempitan adalah serupa dari segi struktur, itulah sebabnya ukuran itu memerlukan kandungan yang daripadanya ia dikira.
