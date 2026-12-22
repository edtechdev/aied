---
title: "Graf Pengetahuan"
created: "2026-12-14T14:18:18-05:00"
updated: "2026-12-14T14:18:18-05:00"
translation_of: "concepts/knowledge-graph"
source_updated: "2026-11-19T13:45:26-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_resources: [context-aideatext]
type: concept
foundations: [ai-education, curriculum-design]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, student-modeling]
confidence: high
connected_concepts: [adaptive-learning, knowledge-tracing, intelligent-tutoring, cognitive-diagnosis, student-modeling, learning-analytics, curriculum-design, learning-design, generative-ai, llm, rag, agentic-ai, ai-technologies, recommender-systems-and-learning-paths]
connected_articles: [incipit-axiom-grounded-scaffolding-literary-creation-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, learnity-graphs-lifelong-learning-framework-2026, veriforge-narrative-drafting-scaffolding-2026, quantum-education-its, multimodal-knowledge-graph-educational-reasoning, coursegraph-cs-course-comparison-2026, proprl-prerequisite-relation-learning, knowledge-gap-detection-ai-tas, visual-query-tracer-declarative-logic-learning, fair-explainable-edu-recommendations, hybrid-cf-kg-recommendation-multimodal-teaching-2026, xie-hillm-cd-2026, graph-its-adaptive-algorithms-2026, cogevol-learning-environment-generation-2026, ai-multifactorial-virology-lab-teaching-2026, segarra-student-misalignment-chatbot-2026, ben-chaabene-neuro-symbolic-synergy-education-survey-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Graf pengetahuan** — perwakilan berstruktur bagi konsep dan hubungannya yang digunakan untuk memodelkan pengetahuan domain, kefahaman pelajar, dan kebergantungan pembelajaran dalam sistem [[ai-education|AI dalam pendidikan]]. Graf pengetahuan membolehkan sistem AI menaakul tentang apa yang pelajar tahu, apa yang mereka perlu pelajari seterusnya, dan bagaimana konsep berkaitan antara satu sama lain.

## Soalan untuk difikirkan

- Graf pengetahuan menangkap bukan sahaja konsep tetapi hubungannya — prasyarat, persamaan, hierarki. Mengapakah mengetahui bagaimana konsep berkaitan mungkin lebih berguna kepada sistem adaptif daripada senarai kemahiran yang rata?
- Bagaimanakah hubungan prasyarat dalam domain anda? Bolehkah anda fikirkan topik di mana pelajar lazimnya bergelut kerana mereka kekurangan konsep asas yang akan didedahkan oleh graf itu?
- Graf pengetahuan digunakan untuk mengesan jurang pengetahuan, di mana pelajar kekurangan konsep asas. Bagaimanakah pendedahan jurang itu boleh mengubah apa yang diputuskan oleh tutor AI untuk diajar seterusnya?
- Graf pengetahuan boleh dibina secara manual atau secara automatik oleh LLM daripada teks pendidikan. Apakah risiko membiarkan AI membina struktur konsep yang kemudiannya tutor gunakan untuk menaakul?
- Jika graf pengetahuan menyediakan struktur domain yang ejen AI gunakan untuk menaakul, apa yang berlaku kepada kepercayaan dan ketepatan apabila graf itu sendiri mengandungi kesilapan atau hubungan yang berat sebelah?
- Graf pengetahuan diperihalkan sebagai tulang belakang struktur yang membolehkan diagnosis halus dan laluan diperibadikan. Dalam [[teacher-role|pengajaran]] atau reka bentuk anda sendiri, apakah yang anda perlukan daripada graf pengetahuan subjek anda untuk ditangkap — dan apakah yang akan ditinggalkannya?

## Pengenalan

Graf pengetahuan menyediakan tulang belakang struktur untuk banyak sistem pendidikan pintar. Berbeza daripada senarai kemahiran atau konsep yang rata, graf pengetahuan menangkap hubungan prasyarat, persamaan, dan organisasi hierarki — penting untuk [[adaptive-learning|pembelajaran adaptif]], [[knowledge-tracing|penjejakan pengetahuan]], dan [[student-modeling|pemodelan pelajar]].

## Bagaimana graf pengetahuan digunakan dalam AIEd

Graf pengetahuan ialah mekanisme struktur yang berulang merentas [[research-methods-aied|penyelidikan]] AIEd, memainkan beberapa peranan yang berbeza:

- **Model [[knowledge-tracing|penjejakan pengetahuan]]** menggunakan graf konsep untuk menyebarkan anggaran kecekapan pelajar merentas kemahiran berkaitan, meningkatkan ketepatan ramalan apabila data jarang.
- **Sistem [[student-modeling|pemodelan pelajar]]** memanfaatkan graf pengetahuan untuk mewakili apa yang pelajar tahu secara bermakna dari segi semantik, membolehkan diagnosis halus.
- **Platform [[adaptive-learning|pembelajaran adaptif]]** menggunakan graf prasyarat untuk menjujukkan kandungan dan menyarankan laluan [[personalized-learning|pembelajaran diperibadikan]].
- **Pilihan algoritma ke atas graf mengubah hasil.** Dalam G4L, penyebaran penguasaan melalui Evolving Knowledge Space Graph dengan penyebaran pengetahuan Bayesian menghasilkan +24% pengetahuan yang diukur (0.717 → 0.887), berbanding +5% untuk Knowledge Space Theory dan +1% untuk Weighted Distance Dependent Induction ([[graph-its-adaptive-algorithms-2026|Csépányi-Fürjes & Kovács, 2026]]).
- **Rangka [[cognitive-diagnosis|diagnosis kognitif]]** seperti [[xie-hillm-cd-2026|HiLLM-CD]] membina pokok konsep daripada teks pendidikan menggunakan LLM, menghapuskan anotasi manual.
- **Tutoran diperkaya graf pengetahuan:** [[quantum-education-its|ITAS]] menggunakan graf pengetahuan konsep kuantum (dengan hubungan prasyarat yang eksplisit) untuk memacu sistem tutoran berbilang ejen, merentasi graf untuk memilih topik seterusnya bagi bahan yang berlawanan dengan intuisi.
- **Pemodelan kurikulum dan kursus:** [[coursegraph-cs-course-comparison-2026|CourseGraph]] membandingkan struktur kursus CS merentas institusi menggunakan perwakilan graf; [[learnity-graphs-lifelong-learning-framework-2026|graf Learnity]] memodelkan laluan [[lifelong-learning|pembelajaran sepanjang hayat]]. Graf kursus juga boleh menjadi asas kepada pengajaran itu sendiri: dalam satu modul makmal virologi, pembantu menjawab hanya daripada graf itu dan mengagihkan pelajar antara tingkat latihan, dan kelas yang direka semula mengatasi kelas yang tidak diubah, walaupun keempat-empat komponen datang bersama ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]).
- **Pembelajaran hubungan prasyarat:** [[proprl-prerequisite-relation-learning|ProPrL]] mempelajari [[recommender-systems-and-learning-paths|hubungan prasyarat]] antara konsep, memformalkan tepi yang dikodkan oleh graf pengetahuan.
- **Penemuan prasyarat yang boleh dipelajari menggantikan andaian awal pakar.** Satu sintesis tinjauan oleh [[xu-graph-knowledge-tracing-survey-2026|Xu et al. (2026)]] mendapati bahawa penjejak berasaskan graf boleh mempelajari struktur prasyarat daripada data respons semasa latihan, menggantikan andaian awal yang dibina pakar. GKT memperparameterkan matriks bersebelahan yang boleh dipelajari secara hujung-ke-hujung, SKT-L mempelajari prasyarat semasa latihan, PKT menggunakan regularisasi L1 untuk memulihkan graf prasyarat jarang yang dinilai terhadap struktur kebenaran asas dengan skor F1, dan rangka Bayesian variasi PSI-KT menyimpulkan graf prasyarat berarah yang sejajar dengan prasyarat beranotasi manusia lebih baik daripada model garis dasar.
- **Pengesanan jurang pengetahuan:** [[knowledge-gap-detection-ai-tas|Pengesanan jurang pengetahuan]] menggunakan penaakulan berasaskan graf dalam pembantu pengajaran AI untuk mengenal pasti di mana pelajar kekurangan konsep asas.
- **Penaakulan [[multimodal|multimodal]] dan boleh dijelaskan:** [[multimodal-knowledge-graph-educational-reasoning|graf pengetahuan multimodal]] melanjutkan struktur graf merentas modaliti kandungan; [[fair-explainable-edu-recommendations|syor yang adil dan boleh dijelaskan]] menggabungkan benaman graf pengetahuan dengan pemodelan jujukan (rangka hibrid HKG-GRU).
- **Graf berstruktur instruksional untuk syor sumber:** [[hybrid-cf-kg-recommendation-multimodal-teaching-2026|Liu, Sun & Song (2026)]] menguraikan setiap entiti sumber pengajaran kepada empat dimensi instruksional (konteks pengajaran, tahap kognitif, ciri teknologi, kebolehsuaian budaya), mengira persamaan semantik bergantung pengguna merentas dimensi tersebut, dan menggabungkannya dengan penapisan kolaboratif melalui pekali sedar keupayaan dan kemajuan — mengkodkan struktur [[pedagogy|pedagogi]] secara langsung ke dalam isyarat syor dan bukannya memperlakukan sumber sebagai item penggunaan.
- **Pangkalan pengetahuan berasaskan ontologi:** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] mencadangkan seni bina pangkalan pengetahuan berlapis dan hibrid yang berasaskan logik deskripsi yang menggantikan model ontologi tunggal ITS klasik dengan **sistem ontologi yang dipetakan** — menambah pengetahuan prosedural (berasaskan peraturan), probabilistik/kabur, dan pengetahuan tersirat yang diekstrak ML — serta rangka metadata untuk memerihalkan, menemui dan menggunakan semula ontologi pendidikan.
- **[[scaffolding|Perancah]] dan penulisan:** [[veriforge-narrative-drafting-scaffolding-2026|Veriforge]] dan [[visual-query-tracer-declarative-logic-learning|penjejakan pertanyaan visual]] mengaplikasikan struktur berasaskan graf pada penggubalan naratif dan pembelajaran logik deklaratif.
- **Graf sastera yang dikurasi manusia, dan apa yang didedahkan oleh audit:** [[incipit-axiom-grounded-scaffolding-literary-creation-2026|Incipit]] memetakan premis kesusasteraan — 1,455 rekod aksiom, 1,464 pemetaan kepada 149 karya, dan 472 hubungan bertip — dengan [[llm|model bahasa]] mencadangkan rumusan calon yang dipilih dan disandarkan oleh kurator manusia. Audit yang dikira semulanya sama memberi pengajaran seperti strukturnya: setiap titik akhir diselesaikan dan tiada pautan pendua atau diri kekal, namun 1,448 daripada 1,455 aksiom memetakan kepada tepat satu karya (jadi penggunaan semula merentas karya jarang), taksonomi konteks tidak dapat memisahkan dua jenis konteksnya, dan tiada rekod asal-usul bertahan, meninggalkan syot kilat itu tidak dapat membina semula saluran paipnya sendiri. Kesahan struktur bukan kualiti tafsiran, dan graf yang dikurasi tanpa asal-usul tidak boleh diaudit atau disegarkan.

## Pembinaan graf pengetahuan dipacu LLM

Penyelidikan terkini meneroka penggunaan [[llm|LLM]] untuk membina graf pengetahuan secara automatik daripada kandungan pendidikan. Rangka [[xie-hillm-cd-2026|HiLLM-CD]] menggunakan saluran paip LLM berbilang ejen untuk menghasilkan pautan latihan-konsep dan pokok konsep hierarki, mengurangkan kebergantungan pada anotasi pakar. Ini berhubung dengan aplikasi [[generative-ai|AI generatif]] yang lebih luas dalam reka bentuk kurikulum dan organisasi kandungan automatik, dan dengan [[rag|RAG]] (penjanaan diperkaya capaian), di mana pengetahuan berstruktur graf boleh meningkatkan kualiti capaian berbanding carian persamaan rata.

## Kaitan dengan konsep berkaitan

Graf pengetahuan berhubung dengan [[learning-design|reka bentuk pembelajaran]] (menentukan apa yang diajar), [[curriculum-design|reka bentuk kurikulum]] (cara menjujukkannya), dan [[learning-analytics|analitik pembelajaran]] (mengekstrak pandangan daripada data interaksi pelajar). Ia menjadi asas kepada sistem [[intelligent-tutoring|tutoran pintar]] yang memerlukan perwakilan berstruktur domain pendidikan. Apabila ejen AI menjadi lebih biasa dalam pendidikan, graf pengetahuan menyediakan struktur domain yang [[agentic-ai|sistem agentik]] gunakan untuk menaakul — corak yang dilihat dalam [[quantum-education-its|ITAS]] dan pembantu pengajaran pengesanan jurang pengetahuan.

## Implikasi untuk amalan

**Untuk pengajar**

- Tanya untuk *apa* graf itu digunakan sebelum bertanya sama ada ia tepat: syor, jujukan prasyarat, atau diagnosis. Bukti berbeza secara tajam mengikut penggunaan, dan jujukan prasyarat membawa hasil paling kukuh.
- Apabila alat mendakwa jujukan adaptif, minta perbandingan yang diukur terhadap garis dasar bukan adaptif dan bukannya penerangan struktur pengetahuan.
- Jangkakan penggunaan semula yang jarang merentas karya, dan anggap graf yang entitinya memetakan satu-ke-satu kepada sumber tunggal sebagai katalog dengan tepi dan bukannya peta bersepadu.

**Untuk pembangun**

- Anggap algoritma penyebaran sebagai keputusan reka bentuk kelas pertama dan laporkan algoritma itu sebagai sebahagian daripada intervensi; jurang +24% berbanding +5% boleh diatribusikan kepadanya.
- Audit lebih daripada sekadar sama ada pautan boleh diselesaikan. Uji sama ada kategori boleh dipisahkan dan sama ada entiti digunakan semula merentas karya, kerana kebersihan struktur secara konsisten wujud bersama ketipisan instruksional.
- Sahkan graf terhadap hasil pembelajaran, bukan terhadap statistik graf.

**Untuk penyelidik**

- Laporkan kontras graf-garis dasar pada tahap algoritma. "Berasaskan graf pengetahuan" bukan rawatan; strategi rentasan itulah rawatannya.
- Laporkan pemetaan aksiom-ke-sumber dan kebolehpisahan taksonomi bersama ketepatan dan dapatan semula, kerana kegagalan audit di sini tidak kelihatan kepada metrik graf konvensional.

## Salah faham lazim

**"Graf pengetahuan ialah peta konsep dengan alat yang lebih baik."** Dakwaan pembezanya bersifat relasional dan komputasional: graf berguna kerana prasyarat, persamaan dan hierarki cukup eksplisit untuk algoritma merentasinya, bukan kerana ia melukis nod yang bersambung. Persoalan operasional yang paling penting ialah algoritma rentasan atau penyebaran mana yang berjalan di atas graf, kerana pilihan itulah tempat kesan instruksional sebenarnya berada.

**"Mempunyai graf itulah yang memperbaiki hasil."** Algoritma di atas graf mengubah hasil. Dalam G4L, penyebaran penguasaan melalui Evolving Knowledge Space Graph dengan penyebaran pengetahuan Bayesian menghasilkan **+24% pengetahuan yang diukur** (0.717 → 0.887), berbanding **+5%** untuk perbandingan berasaskan Knowledge Space. Idea umum yang sama tentang ruang pengetahuan berstruktur, hasil yang berbeza secara material bergantung pada kaedah penyebaran. Membeli atau membina graf ialah permulaan masalah reka bentuk, bukan penyelesaiannya.

**"Graf yang dibina LLM yang lulus audit struktur ialah graf yang disahkan."** Kesahan struktur dan kesahan instruksional terpisah tepat dengan cara ini. Audit yang dikira semula bagi satu graf sedemikian mendapati bahawa setiap titik akhir diselesaikan dan tiada pautan pendua atau diri kekal — struktur yang bersih — namun 1,448 daripada 1,455 aksiomnya memetakan kepada tepat satu karya, jadi penggunaan semula merentas karya jarang, taksonomi konteksnya tidak dapat memisahkan dua jenis konteksnya, dan dakwaan pusatnya kekal tidak terbukti. Pautan mati dan pendua ialah kegagalan yang ditangkap oleh audit automatik; penggunaan semula yang tipis dan kategori yang tidak terbeza ialah yang dilepasnya.
