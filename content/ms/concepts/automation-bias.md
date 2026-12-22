---
title: Bias Automasi
created: "2026-12-14T13:07:46-05:00"
updated: "2026-12-14T13:07:46-05:00"
translation_of: "concepts/automation-bias"
source_updated: "2026-12-11T13:05:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [cognitive-offloading, human-ai-collaboration, ai-literacy]
pedagogy: [metacognition]
ethics: [trust-calibration, automation-bias]
audience: [instructors, learners, administrators, software developers]
confidence: high
connected_faqs: [reducing-over-reliance, verify-ai-output]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [trust-calibration, bias-mitigation, cognitive-offloading, human-in-the-loop-ai, explainable-ai, learning-analytics, recommender-systems-and-learning-paths, automated-assessment, scaffolding, self-efficacy, ai-detection, remote-proctoring, ai-literacy]
connected_articles: [shi-human-ai-complementarity-safety-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, human-in-the-loop-ai-scoring-national-assessment-2026, in-the-loop-educational-ai-learning-sciences-2026, factria-responsible-institutional-analytics-2026, ludia-udl-ai-thought-partner-2026, extended-minds-coupling-flexibility-2026, ground-truth-reliability-aied, polished-artifacts-fragile-engagement-2026, page-cognitive-partnership-cycle-human-ai-2026, eight-mode-ai-engagement-typology-2026, assessing-student-drive-framework-2025, sun-llm-nursing-education-professional-identity-2026, geoscience-field-learning-genai-2026, ahmadfard-interactive-oer-review-2026, alshahrani-health-sciences-ai-use-2026, ai-literacy-legal-translation-2026, morales-cevallos-ai-forensic-science-education-2026, rana-genai-design-thinking-2025, kim-overtrust-ai-literacy-2026, haiml-human-centered-ai-metacognitive-model-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, academic-erasure-complexity-ai-writing-2026, llm-fallacy-misattribution, surdilovic-diagnostic-deference-ai-faculty-2026, liu-teachers-detect-ai-factual-errors-2026, automation-bias-human-ai-review-2025, mason-framing-substitution-proxy-confidence-medical-2026]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Sintesis:** Bias automasi ialah mod kegagalan manusia yang menjadikan keputusan berbantukan AI salah walaupun sistem itu betul. Orang menerima syor automatik yang mereka akan persoalkan jika mereka sendiri mencapai kesimpulan yang sama, dan mereka berhenti mencari bukti yang akan menyangkalnya. Dalam pendidikan, pertimbangan penentu sudah diautomasikan pada beberapa titik — skor, bendera kesediaan, keputusan pemproktoran, label kebenaran asas, petunjuk — jadi bias itu terlekat pada sesiapa yang mengesahkan output. Ia kurang sifat keperibadian dan lebih sifat aliran kerja: ia muncul di tempat pengesahan bersifat pilihan, di tempat outputnya fasih, dan di tempat pemeriksa membayar harga kerana meragui.

## Soalan untuk difikirkan

- Apabila guru mengatasi algoritma, pengatasan itu biasanya merupakan semakan. Apakah yang berlaku kepada semakan itu apabila guru percaya algoritma lebih bermaklumat daripada dirinya?
- Dua kegagalan mungkin berlaku: menerima syor yang salah, dan menolak yang betul. Yang mana satu ditangkap oleh proses institusi anda, dan yang mana satu diberi ganjaran?
- Jika papan pemuka menandakan seorang pelajar sebagai berisiko, apakah yang perlu anda ketahui untuk tidak bersetuju dengannya — dan dari manakah pengetahuan itu datang?
- [[trust-calibration|Penyelidikan kepercayaan]] meramalkan bahawa orang yang meragui diri sendiri paling bergantung pada mesin. Apakah maknanya apabila bukti mendapati sebaliknya dalam kalangan pelajar?
- Pertimbangan siapakah yang disesarkan apabila AI menulis [[feedback|maklum balas]], menetapkan gred, atau menggubal intervensi — dan adakah [[human-in-the-loop-ai|manusia dalam gelung]] mempunyai peluang sebenar untuk campur tangan, atau hanya peluang formal?

## Pengenalan

Pelajar dan [[teacher-role|guru]] sudah bekerja bersebelahan sistem yang menghasilkan pertimbangan: penskor esei, [[visualization|papan pemuka]] penglibatan, pengesan pemproktoran, model anotasi yang menghasilkan label, petunjuk tutoran. Setiap output itu sampai kepada seseorang yang mesti memutuskan sama ada untuk menerimanya, dan bias automasi menamakan kegagalan yang boleh diramal oleh orang itu untuk menyemak. Bias automasi tergolong dalam sisi manusia masalah ini. Bias di dalam model — data latihan yang condong, kadar ralat tidak sekata merentas kumpulan — didokumenkan pada [[bias-mitigation|mitigasi bias]]. Persoalan di sini ialah apa yang berlaku selepas model itu bersuara.

Konsep ini penting bagi pendidikan kerana manusia dalam gelung jarang merupakan pakar. Guru yang memutuskan sama ada untuk mempercayai syor algoritma tentang seorang pelajar ialah pakar domain dengan tiga puluh pelajar lain di dalam bilik dan tiada jejak audit. Penilai yang ditunjukkan skor mesin sebelum menilai esei diminta untuk tidak bersetuju dengan nombor yang tiada sejarah kelihatan. Bias automasi ialah apa yang menjadikan kedudukan itu sukar, dan ia sebabnya "manusia menyemak output" lebih lemah sebagai perlindungan daripada bunyinya.

## Apakah bias itu, dan apakah ia bukan

Literatur memisahkan dua ralat. **Pengabaian** ialah kegagalan menyedari bahawa sistem automatik tidak berbuat apa-apa sedangkan ia sepatutnya bertindak, atau bahawa ia terlepas satu kes yang sepatutnya ditangkapnya.

**Pelakuan** ialah menerima tindakan atau pertimbangan yang dihasilkan sistem secara salah. Versi pendidikan ialah yang biasa: esei yang diberi skor baik dan tidak dibaca semula, pelajar yang ditandakan dan tidak ditemu bual, petunjuk yang diikuti tanpa semakan.

Tiga konsep berjiran mudah dikelirukan dengannya, dan literatur mengekalkannya berasingan:

- [[trust-calibration|Kalibrasi kepercayaan]] ialah keadaan kebergantungan seseorang berbanding kebolehpercayaan sebenar sistem. Bias automasi ialah ralat khusus yang dibenarkan oleh kalibrasi yang tersalah, dan keduanya diukur secara berbeza.
- [[cognitive-offloading|Pemindahan kognitif]] bermaksud mendelegasikan kerja mental kepada alat. Pemindahan boleh wajar; bias automasi ialah apa yang berlaku apabila pendelegasian itu terlepas daripada semakan.
- Bias pada sisi model ialah sifat sistem. Bias automasi ialah sifat interaksi, dan ia tetap tersedia walaupun model itu tepat sepenuhnya.

Ketidakpadanan yang menjadikan ini jelas ialah bias automasi tidak memerlukan sebarang ralat dalam mesin. [[geoscience-field-learning-genai-2026|Tinjauan geosains tentang AI generatif]] dalam pembelajaran lapangan membina tiga mekanisme atas penambatan, bias pengesahan dan bias automasi — pra-penstrukturan perhatian, penambatan tafsiran, dan pemindahan autoriti — dan menyatakan dengan jelas bahawa tiada satu pun daripadanya memerlukan output itu palsu.

## Mengapa keputusan pendidikan terdedah

Lima tapak membawa sebahagian besar risiko, dan setiap satu mempunyai orang berbeza yang mengesahkannya:

1. **Penskoran dan maklum balas.** [[automated-assessment|Pemberi gred automatik]] dan penganalisis penulisan menghasilkan nombor atau komen yang boleh diterima manusia tanpa membaca semula kerja itu.
2. **Analitik dan amaran awal.** [[learning-analytics|Papan pemuka analitik]] menyimpulkan penyertaan dan risiko daripada data aliran klik dan penyerahan, kemudian mempersembahkan penyimpulan itu sebagai bendera. [[recommender-systems-and-learning-paths|Pengesyor]] melangkah lebih jauh dan menyusun kedudukan apa yang patut dilakukan pelajar seterusnya.
3. **Pemproktoran dan pengesanan salah laku.** [[remote-proctoring|Sistem pemproktoran]] dan [[ai-detection|alat pengesanan]] menimbulkan syak yang diadjudikasi manusia, selalunya di bawah tekanan masa.
4. **Kebenaran asas itu sendiri.** Apabila model menganotasi label yang kemudiannya diperlakukan oleh penyelidikan sebagai kebenaran, bias itu memasuki aparatur [[educational-measurement|pengukuran]].
5. **Bantuan yang menghadap pelajar.** [[intelligent-tutoring|Petunjuk]], penjelasan dan draf menjemput pelajar menerima satu kisah tentang bahan itu dan bukannya membina sendiri.

## Apakah yang ditunjukkan oleh bukti

### Guru yang tunduk kepada skor dan syor

Pernyataan paling jelas tentang mekanisme ini terdapat dalam kerja yang menghadap guru. [[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe et al. (2026)]] memerihalkan sistem diagnostik yang melihat prestasi dan masa penyiapan sementara [[motivation|motivasi]], sejarah pembelajaran dan dinamik bilik darjah kekal tidak kelihatan kepada mereka, dan memberi amaran bahawa bias automasi boleh mendorong guru tunduk kepada syor yang dibina atas kepingan tipis itu. Penawarnya bukan skor yang lebih baik tetapi pendirian yang berbeza: di tempat penjelasan lemah, guru mesti lebih bersandar pada pemerhatian sendiri tentang cara pelajar berkelakuan semasa menggunakan AI.

Jurang paling tajam ialah pada titik pertimbangan. [[human-in-the-loop-ai-scoring-national-assessment-2026|Kajian pemarkahan pentaksiran nasional (2026)]] meminta penilai menyemak skor mesin, dan penulisnya menamakan mekanisme yang belum diuji itu secara langsung: sama ada penilai yang ditunjukkan skor AI sebelum menilai terpaut kepadanya atau tunduk kepadanya tidak diukur, dan mereka mencadangkan eksperimen penilai terbuta berbanding tidak terbuta sebagai langkah seterusnya. Dakwaan manusia dalam gelung pada reka bentuk itu justeru ialah andaian, bukan penemuan — dan ia versi yang baik bagi reka bentuk itu.

Satu eksperimen penyeliaan keselamatan kini membekalkan pengukuran dalam tetapan bersebelahan. Merentas 416 penilai dan 3,957 item, mempersembahkan calon model sebelum jawapan manusia memotong ketepatan penilai pada item yang model jawab salah daripada 36.7% kepada 20.6%, manakala ketepatan meningkat sebanyak 7.3 mata pada item yang model jawab betul ([[shi-human-ai-complementarity-safety-2026|Shi et al., 2026]]). Penilai menjadi lebih tepat secara keseluruhan dan kurang mampu menangkap ralat yang sepatutnya mereka tangkap, iaitu bias yang beroperasi seperti yang disyaki penulis pentaksiran nasional: jawapan mesin menetapkan rangka, dan manusia menyesuaikan diri di dalamnya.

Versi yang menghadap guru kini telah dijalankan pada kandungan dan bukannya skor. [[liu-teachers-detect-ai-factual-errors-2026|Liu et al. (2026)]] meminta 303 guru sekolah rendah menyemak dua belas jawapan AI yang mengandungi ralat yang ditanam; 49.2% tidak menandakan apa-apa langsung, dan d′ = 0.287 berbanding c = 1.105 memerihalkan pengabaian lebih daripada kebutaan.


### Papan pemuka analitik dan dakwaan manusia dalam gelung

[[in-the-loop-educational-ai-learning-sciences-2026|Tinjauan sains pembelajaran tentang AI pendidikan dalam gelung (2026)]] memberikan corak itu bentuk umumnya: papan pemuka menyimpulkan penyertaan daripada klik, [[writing-education|maklum balas penulisan]] automatik mengutamakan ciri permukaan berbanding hujah, dan lampu trafik amaran awal mentafsirkan trajektori lebih awal. Bias automasi menambah kesan setiap satunya, dan tinjauan itu memperlakukan [[trust|kepercayaan]] sebagai hasil sosioteknikal yang dibentuk oleh ketelusan, kompetensi yang dirasakan dan hak yang bermakna untuk mengatasi dan bukannya sebagai sikap yang stabil.

Dua reka bentuk mengambil serius perkara ini. [[factria-responsible-institutional-analytics-2026|FACTRIA (2026)]] mengekalkan manusia dalam gelung dengan menolak untuk mensyorkan: dalam kajian fikir-lantang sebelas [[stakeholders|pemegang taruh]] yang membaca empat kes analitik sebenar, dikodkan dengan k Cohen 0.76, [[conversational-ai|chatbot]] itu menyokong tafsiran dan secara eksplisit enggan membuat keputusan, dan penulisnya menandakan bias automasi serta penerimaan tidak kritis sebagai risiko sisa. [[ludia-udl-ai-thought-partner-2026|LUDIA (2026)]] menyalurkan setiap output melalui seorang pendidik, kemudian mengakui perlindungan itu lebih lemah daripada kelihatan, kerana pendidik yang paling mungkin menerima cadangan lemah ialah yang percaya LUDIA memahami [[universal-design-for-learning|reka bentuk universal untuk pembelajaran]].

Titik konseptual yang mengikat semua ini datang daripada [[extended-minds-coupling-flexibility-2026|akaun gandingan-kelenturan minda lanjutan (2026)]]: peluang formal semata-mata untuk menerima atau menolak tidak meletakkan manusia di dalam penghasilan pertimbangan itu jika bias automasi mengalahkannya. Penyeliaan memerlukan peluang substantif untuk campur tangan, dan butang tolak yang tiada siapa menekan bukan penyeliaan.

### Kebenaran asas dan anotasi LLM

Konsep ini mencapai saluran paip penyelidikan melalui anotasi. [[ground-truth-reliability-aied|Analisis kebolehpercayaan kebenaran asas (2026)]] menyenaraikan risiko menggunakan LLM sebagai penganotasi: terlebih mempercayai output tanpa pengesahan, pengesahan sirkular di mana model menilai outputnya sendiri, dan degradasi senyap di mana label kekal konsisten secara menipu sambil hanyut ke arah salah. Bias automasi di sini mencemarkan piawaian rujukan yang menjadi ukuran setiap pengukuran kemudian.

### Pelajar dan autoriti epistemik

Bagi pelajar, mekanismenya ialah tentang siapa yang diberi kredit atas pemikiran itu. [[polished-artifacts-fragile-engagement-2026|Analisis CSCL tentang artifak digilap (2026)]] mendasarkan untaian sosio-kognitifnya pada bias automasi — mengaitkan kompetensi epistemik yang lebih besar kepada AI daripada yang wajar oleh situasi — dan memasangkannya dengan untaian kedua di mana produk luaran yang digilap mencetuskan penutupan. [[page-cognitive-partnership-cycle-human-ai-2026|Kitaran perkongsian kognitif (2026)]] menyenaraikan bias automasi antara empat mod kegagalan yang membenarkan lelaran menggantikan pemikiran, bersama [[cognitive-offloading|pemindahan kognitif]], ilusi kefahaman dan penguatan ralat rekursif. [[eight-mode-ai-engagement-typology-2026|Tipologi penglibatan (2026)]] memperlakukannya sebagai satu mod daripada lapan: bertanya kepada model apa yang dikatakan literatur ialah langkah Oracle yang risiko cirinya ialah menerima jawapannya.

Dua kertas berhujah bahawa pengimbangnya ialah disposisi dan bukannya peraturan. [[assessing-student-drive-framework-2025|Rangka kerja Drive (2025)]] mencadangkan [[agency|agensi manusia]] aktif sebagai perlindungan kognitif terhadap bias automasi dan [[deskilling|penyahkemahiran]] yang menyusul selepas pemindahan. [[sun-llm-nursing-education-professional-identity-2026|Tinjauan kejururawatan (2026)]], yang membaca 489 kajian di 47 negara melalui pemerolehan kemahiran Benner, teori beban kognitif, bias automasi dan pembentukan identiti Wenger, menyimpulkan bahawa alat yang sama membantu atau memudaratkan bergantung pada sama ada ia menggantikan kerja yang asing kepada kompetensi atau yang merupakan penyusunnya.

### Apabila bias dinamakan sebagai risiko dan bukannya diukur

Sebahagian besar literatur menyenaraikan bias automasi dalam model ancaman tanpa mengujinya, dan perbezaannya penting bagi berapa banyak pemberat yang boleh dibawa oleh konsep ini. [[ahmadfard-interactive-oer-review-2026|Tinjauan OER interaktif (2026)]] memasukkannya antara risiko berulang yang menghakis agensi pelajar dan guru, disenaraikan dan bukannya diukur. [[alshahrani-health-sciences-ai-use-2026|Tinjauan sains kesihatan (2026)]] membaca kebimbangan [[ethics|etika]] 310 pelajar sebagai hujah untuk [[professional-training|latihan profesional]] yang merangkumi bias automasi secara eksplisit. [[ai-literacy-legal-translation-2026|Kajian terjemahan undang-undang (2026)]] meminta penyuntingan pasca dan pengesahan diajar sebagai kemahiran bergred, sambil menamakan tekanan bias automasi dan ilusi kualiti yang menjadikan kesilapan terjemahan mudah terlepas. [[morales-cevallos-ai-forensic-science-education-2026|Tinjauan sains forensik (2026)]] mendapati bias automasi didokumenkan dalam kajian yang disertakannya dan mencadangkan latihan berasaskan kes yang dibina daripada kegagalan yang dilaporkan. [[rana-genai-design-thinking-2025|Kajian pemikiran reka bentuk (2025)]] mengubahnya menjadi keperluan reka bentuk: [[scaffolding|perancah]] yang mengekalkan pertimbangan manusia di tengah, menentang kedua-dua pemindahan dan bias automasi.

Bias yang berbeza terletak pada output dan bukannya pengguna. Di Esmeraldas, Ecuador, 90 aktor pendidikan dan komuniti memerihalkan alat imej yang mengubah nada kulit, tekstur rambut dan ciri wajah peserta Afro-Ecuador, seorang menyebutnya "satu bentuk perkauman, walaupun ia digital" — kemudaratan representasi yang tiada metrik ketepatan merekodkannya ([[medranda-morales-ethnoeducation-ai-literacy-ecuador-2026|Medranda Morales & García Iturralde, 2026]]).

Satu eksperimen pendidikan pergigian memanipulasi hanya label sumber pada syor yang sama dan mendapati kadar tunduk dan pembetulan yang hampir sama di bawah atribusi AI dan fakulti, dengan anggaran terlalu tidak tepat untuk menetapkan kesetaraan [[surdilovic-diagnostic-deference-ai-faculty-2026|Surdilovic et al. (2026)]].

[[automation-bias-human-ai-review-2025|Romeo dan Conti (2025)]] berhujah bahawa konstruk ini telah diperlakukan sebagai satu ralat sedangkan ia dua. Ralat pelakuan menerima nasihat yang salah; ralat pengabaian gagal bertindak apabila sistem kekal senyap. Merentas 35 kajian, kepakaran memotong ralat pelakuan sambil membiarkan ralat pengabaian rata — dalam satu kajian 27 ahli radiologi, penerimaan penggera palsu menurun daripada 79.7% kepada 19.8% — dan pengguna kurang mudah mengesan terlepas pandang AI berbanding penggera palsu, iaitu sebab penjelasan boleh membaiki yang pertama dan tidak dapat menjangkau yang kedua.

## Di mana buktinya tipis, bercampur atau terbalik

**Satu ramalan yang gagal.** Literatur bias automasi meramalkan bahawa orang yang meragui pertimbangan sendiri paling bergantung pada mesin, jadi [[self-efficacy|efikasi kendiri]] rendah sepatutnya menghasilkan kepercayaan berlebihan yang tinggi. [[kim-overtrust-ai-literacy-2026|Kajian kepercayaan berlebihan (2026)]] mendapati tanda yang bertentangan: pelajar yang yakin menerima [[generative-ai|AI generatif]] lebih awal, mengumpul pengalaman positif, dan lebih mempercayai alat itu. Reka bentuknya keratan lintang dan tidak dapat menetapkan sebarang jujukan, yang penulis sebut lebih daripada sekali, jadi penemuan itu tidak menterbalikkan mekanisme — tetapi ia menunjukkan bahawa versi bilik darjah mungkin tidak berjalan ke arah yang diramalkan versi makmal.

**Eksperimen penentu itu tiada.** Tiada siapa menjalankan perbandingan penilaian terbuta berbanding tidak terbuta yang akan mengasingkan penambatan oleh skor mesin, jadi perlindungan manusia dalam gelung pada pemarkahan bersandar pada kemunasabahan. Hal yang sama terpakai kepada papan pemuka: kajian memerihalkan apa yang ditunjukkan kepada guru, jarang apa yang mereka lakukan secara berbeza kerananya.

**Dakwaan konseptual melebihi pengukuran.** [[haiml-human-centered-ai-metacognitive-model-2026|Model HAIML (2026)]] membina rangkanya atas penyelidikan bias automasi dan menawarkan kerangka pengajaran dan bukannya ujian terhadapnya. Kitaran perkongsian kognitif menawarkan enam proposisi dan agenda penyelidikan. Keduanya berguna untuk reka bentuk dan tiada satu pun bukti tentang saiz fenomena ini dalam pendidikan.

**Hujah taruhan ialah bahagian terkuat.** Esei-esei itu mengikat mekanisme kepada akibat institusi: [[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz dan Castro Samayoa (2026)]] menamakan bias automasi sebagai salah satu daripada tiga mekanisme yang menghakis amalan kewarganegaraan kritis, dan [[academic-erasure-complexity-ai-writing-2026|analisis pengawalan institusi terhadap penggunaan AI (2026)]] mengaitkannya dengan kerja afektif menguatkuasakan [[educational-policy-ai|dasar AI]]. [[llm-fallacy-misattribution|Analisis falasi LLM]] membekalkan perbezaan berdekatan yang paling bersih: bias automasi ialah tentang kebergantungan berlebihan pada sistem semasa keputusan, manakala subjeknya ialah persepsi pengguna bahawa sesuatu output ialah kompetensinya sendiri.

## Implikasi untuk Amalan

- **Jadikan semakan itu murah dan buta.** Rekod pertimbangan manusia sebelum menunjukkan milik mesin, atau tahan skor sehingga penilaian diperoleh. Pebutaan ialah intervensi yang terus dicadangkan oleh bidang ini dan belum diuji.
- **Terbitkan apa yang dapat dilihat oleh sistem.** Syor yang dibina atas masa penyiapan semata-mata wajar menyatakannya; guru boleh mendiskaun input tipis jika mereka tahu ia tipis.
- **Jangan kira butang tolak sebagai penyeliaan.** Tanya apakah yang perlu benar bagi seseorang untuk menekannya, dan apakah yang diberi ganjaran oleh proses itu.
- **Ajar pengesahan sebagai kemahiran bergred.** Penyuntingan pasca, pengiraan semula dan semakan sumber tergolong dalam [[curriculum-design|kurikulum]], bukan dalam perenggan dasar.
- **Lindungi kerja yang membentuk.** Bukti kejururawatan mencadangkan bahawa sempadan yang wajar dipertahankan bukanlah "tugasan tanpa AI" tetapi tugasan yang melaluinya kepakaran terbentuk.

## Salah faham lazim

- **"Ia hanya penting apabila AI salah."** Ia beroperasi paling bersih apabila AI betul dan manusia berhenti menyemak; mekanisme kerja lapangan tidak memerlukan output palsu.
- **"Ia sama dengan kepercayaan rendah atau kepercayaan tinggi."** Kalibrasi ialah keadaan; bias automasi ialah ralat yang dibenarkan oleh aliran kerja tersalah kalibrasi. Kekurangan kepercayaan menghasilkan kegagalannya sendiri — menolak syor yang baik.
- **"Manusia dalam gelung membetulkannya."** Gelung itu hanya sebaik peluang untuk campur tangan, dan kajian pemarkahan belum mengukur penambatan.
- **"Ia masalah pelajar."** Guru, penilai, penganotasi dan pentadbir ialah pengesah dalam setiap reka bentuk yang diperihalkan literatur.
- **"Ia kecacatan watak yang dihapuskan oleh latihan yang lebih baik."** Latihan membantu, tetapi orang yang sama berkelakuan berbeza bergantung pada sama ada pengesahan murah, sama ada outputnya fasih, dan sama ada perselisihan membawa kos.
