---
connected_resources: [playlab]
title: "Pembangun Teknologi Pendidikan"
created: "2026-12-14T13:54:02-05:00"
updated: "2026-12-14T13:54:02-05:00"
translation_of: "concepts/educational-technology-developers"
source_updated: "2026-11-30T06:42:37-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [educational-development, learning-design]
technology: [learning-analytics, edtech-platform, open-source]
audience: [instructional designers, software developers, learning analytics designers, institutions, educational technology developers]
page_kind: [evaluation]
confidence: high
methods: [design-based-research]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [edtech-platform, learning-design, curriculum-design, design-based-research, educational-development, open-source, learning-analytics, intelligent-tutoring, human-in-the-loop-ai, human-ai-collaboration, teacher-ai-competency, technology-acceptance-model, universal-design-for-learning, assessment-validity, ai-ed-evaluation, governance, educational-policy-ai, sustainability, privacy]
connected_articles: [oatutor-open-source-adaptive-tutor-2023, moodle-ai-tutoring-deep-learning, learnlm-improving-gemini-learning, savvy-student-attention-video-learning, xai-teachers-trust-edtech-recommendations-2026, oneill-presumed-effective-meta-analysis-2026, a4l-analytics-pipeline, stanbkt-bayesian-knowledge-tracing, instructional-agents-multi-agent-course-gen, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, credential-cognitive-stewardship-ai-assessment, reclaiming-epistemic-agency-co-agency-2026, genai-mindtool-generative-learning, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, vocabulary-difficulty-prediction, shen-sustainable-ai-knowledge-base-cs-education-2026, tuo-armada-multi-agent-debate-overreliance-2026]
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pembangun Teknologi Pendidikan** — orang dan organisasi yang membina teknologi pendidikan: pereka produk, pembangun perisian, jurutera pembelajaran, pereka analitik pembelajaran, serta syarikat edtech, makmal universiti dan projek [[open-source|sumber terbuka]] tempat mereka bekerja. Dalam [[ai-education|AI dalam pendidikan]], inilah peranan yang mengubah keupayaan model menjadi sesuatu yang benar-benar boleh digunakan oleh [[teacher-role|guru]] atau pelajar. Ia membawa keputusan yang tiada peringkat kemudian dapat membatalkannya: bukti apa yang menyandarkan sesuatu dakwaan reka bentuk, sejauh mana saluran paip [[learning-analytics|analitik]] atau sistem [[intelligent-tutoring|tutoran]] berasaskan bahan berlesen institusi itu sendiri, dan sama ada guru serta pelajar disertakan dalam reka bentuk. Ia juga menetapkan andaian [[learning-design|reka bentuk pengajaran]] yang manakah terbenam dalam tetapan lalai, dan apa yang berlaku kepada produk itu selepas pembiayaan berhenti. Merentas laporan sistem dan kajian pelaksanaan, pelajaran yang berulang ialah konteks pelaksanaan, bukan model, biasanya merupakan kekangan pengikat.

## Soalan untuk difikirkan

- Jika meta-analisis yang mendakwa "AI meningkatkan pembelajaran" bersandar pada metodologi tidak sah, seperti yang ditemui oleh audit dalam [[oneill-presumed-effective-meta-analysis-2026]], bukti apakah yang sebenarnya dibenarkan untuk dijadikan asas peta jalan produk?
- Perlukah penjelasan algoritma ditulis dalam bahasa kurikulum guru walaupun itu menelan usaha reka bentuk lebih besar daripada mendedahkan kepentingan ciri — dan siapa yang membayar usaha itu?
- Apabila sesuatu alat direka bentuk bersama pelajar, keputusan siapa yang menentukan: [[learning-gains|keuntungan pembelajaran]] yang diukur, atau 96% yang berkata mereka mahu alat itu dikekalkan?
- Adakah pelaksanaan di premis dengan lesen terbuka satu pilihan teknikal atau pilihan tadbir urus — dan perlukah keperluan ketelusan menjadi syarat pembelian?
- Apakah yang terhutang oleh pembangun kepada institusi apabila geran tamat: produk yang diselenggara, repositori yang boleh difork, atau pernyataan jujur bahawa sistem itu tidak pernah menjadi intervensi yang disahkan?

## Pengenalan

Pembangun berada satu peringkat di bawah platform. [[edtech-platform|Platform Edtech]] menerangkan sistem yang dilaksanakan dan pihak berkepentingan yang menjadi dirinya apabila ia berada di sekolah atau universiti; pembangun yang memutuskan apa yang dilakukan oleh sistem itu. Perbezaan ini penting kerana penemuan peringkat platform — pengambilan yang rendah, kecondongan [[equity-in-ai-education|ekuiti]], geseran perolehan — biasanya merupakan akibat keputusan reka bentuk yang dibuat lebih awal, oleh seseorang yang tidak pernah bertemu pelajar berkenaan.

Peranan ini juga berbeza daripada jiran-jirannya. [[learning-design|Reka bentuk pembelajaran]] dan [[curriculum-design|reka bentuk kurikulum]] mereka bentuk kursus untuk kohort yang diketahui; pembangun teknologi mereka bentuk produk yang akan digunakan oleh banyak kursus, yang diajar oleh orang yang tidak pernah mereka temui — itulah sebabnya tetapan lalai, kebolehkonfigurasian dan dokumentasi membawa berat pedagogi. [[educational-development|Pembangunan pendidikan]] menyokong kakitangan pengajaran sesebuah institusi dari dalamnya; pembangun berada di luar atau di sisinya, membekalkan alat yang kemudiannya diminta untuk diguna pakai oleh kakitangan itu. Dan [[design-based-research|penyelidikan berasaskan reka bentuk]] ialah standard bukti yang semakin diminta dipenuhi oleh pembangun sedemikian: berlelaran, berkonteks, dan dilaporkan bersama hadnya sendiri.

## Siapa yang membina AI pendidikan

**Makmal penyelidikan yang membina infrastruktur awam.** [[oatutor-open-source-adaptive-tutor-2023|OATutor]] dibina di UC Berkeley sebagai sistem tutoran adaptif sumber terbuka sepenuhnya yang pertama berdasarkan prinsip [[intelligent-tutoring|ITS]]: pangkalan kod berlesen MIT dengan pustaka algebra Creative Commons, anggaran penguasaan [[knowledge-tracing|Penjejakan Pengetahuan Bayesian]], infrastruktur ujian A/B dan sokongan LTI. Sebab kewujudannya ialah satu keputusan reka bentuk — platform proprietari telah mengurung penyelidikan [[adaptive-learning|pembelajaran adaptif]] dalam sistem tertutup — dan laluan pengarangannya ialah satu lagi: 16 pencipta menghasilkan kursus College Algebra dalam tempoh enam bulan selepas 2.27 jam latihan.

**Pembina model.** [[learnlm-improving-gemini-learning|Pasukan LearnLM (2025)]] merangka semula penambahbaikan model untuk pembelajaran sebagai [[prompt-engineering|pematuhan arahan pedagogi]]: tingkah laku ditetapkan mengikut aplikasi melalui arahan sistem dan bukannya satu takrifan [[pedagogy|pedagogi]] yang tetap, dan penyemak pakar lebih menyukainya sebanyak +31% berbanding GPT-4o dan +13% berbanding Gemini asas. Titik praktikalnya ialah pedagogi terlalu bergantung pada konteks untuk ditakrifkan secara global; keupayaan yang berguna ialah kepatuhan kepada arahan yang ditulis oleh pembangun, diukur melalui senario peringkat perbualan dan bukannya [[benchmark|penanda aras]] satu pusingan.

**Arkitek model pengetahuan.** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] berhujah bahawa [[personalized-learning|pembelajaran peribadi]] memerlukan lebih daripada ontologi statik, mencadangkan sistem ontologi yang dipetakan berserta peraturan dan analitik sebagai ganti seni bina ITS empat model klasik, dan satu rangka kerja penggunaan semula bagi lapan kelas metadata yang bertujuan mengurangkan kos setiap pembinaan baharu.

**Jurutera infrastruktur dan pengukuran.** [[a4l-analytics-pipeline|Bai et al. (2026)]] menerangkan saluran paip modular yang agnostik domain untuk data interaksi pelajar yang disahkan merentas tiga pembantu AI pendidikan, di mana kaedah yang dibina untuk satu domain dilanjutkan ke domain lain — infrastruktur [[learning-analytics|analitik pembelajaran]] yang boleh diguna semula dan bukannya papan pemuka satu kursus. [[stanbkt-bayesian-knowledge-tracing|Pradhan et al. (2026)]] menunjukkan kes pelengkap: pelaksanaan semula Bayesian menghasilkan ramalan yang *identik* dengan alat anggaran titik yang mantap (AUC 0.711), berbeza hanya dari segi kos dan selang kredibel yang menjadikan perbandingan keadaan boleh ditafsir.

**Pembina di dalam institusi.** [[moodle-ai-tutoring-deep-learning|Ostrowska et al. (2026)]] membenamkan tutoran [[llm|LLM]] dalam LMS sedia ada dan bukannya menghantar alat berdiri sendiri, merendahkan ambang penggunaan yang dinamakan oleh literatur ITS sebagai sebab sistem gagal dalam amalan. [[savvy-student-attention-video-learning|Zhou et al. (2026)]] mengubah isyarat perhatian [[multimodal|multimodal]] menjadi antara muka yang boleh dibaca oleh guru sebelum video dilepaskan. [[instructional-agents-multi-agent-course-gen|Instructional Agents]] mengautomasikan tiga fasa pertama ADDIE dengan agen khusus peranan, dan ablasinya ialah pelajaran reka bentuk. Garis dasar satu agen memperoleh skor paling teruk, konfigurasi [[human-ai-collaboration|Co-Pilot]] Penuh mengalahkan konfigurasi Autonomi sebanyak 0.5–0.9 mata, dan tiada perbezaan kualiti antara backend menjadikan yang paling murah sebagai tetapan lalai.

## Apakah asas sesuatu dakwaan reka bentuk

**Asas bukti lebih lemah daripada yang kelihatan.** [[oneill-presumed-effective-meta-analysis-2026]] mengaudit 14 meta-analisis yang mendakwa AI meningkatkan pendidikan dan mendapati tiada satu pun yang menjustifikasi dakwaannya: semua kecuali dua mentakrifkan rawatan sebagai alat dan bukannya intervensi pedagogi, 61% daripada 59 kajian primer yang disemak mempunyai masalah kesahan, keheterogenan tinggi di mana-mana ia dilaporkan, analisis penyederhana kurang berkuasa, dan kecondongan penerbitan tidak pernah dinilai secara sah. Satu [[meta-analysis-systematic-review|meta-analisis]] yang telah ditarik balik masih membawa autoriti bagi 60% kertas kemudian yang disampel. Bagi seorang pembangun, "AI meningkatkan pembelajaran" ialah dakwaan kategori produk, bukan input reka bentuk.

**Laporkan ketidakpastian dan kos penuh, bukan hanya ketepatan.** Bagi [[stanbkt-bayesian-knowledge-tracing|StanBKT]], inferens Bayesian tidak membeli apa-apa dalam ramalan dan membeli segala-galanya dalam keupayaan menyatakan kesan mana yang kredibel. [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]] melaporkan ablasi perolehan semula, [[llm-training-and-fine-tuning|penalaan halus]] sedar kuantisasi, VRAM, tenaga setiap pertanyaan dan [[hallucination-risk|halusinasi]] yang diukur terhadap sumber terbuka yang diperoleh semula — dengan kaveat penulis sendiri bahawa sistem itu bukan tutor yang disahkan. Itulah disiplin [[ai-ed-evaluation|penilaian]] yang menjadikan dakwaan pelaksanaan boleh diperiksa.

**Purata utama boleh menyembunyikan peringkat di mana model menjadi lebih teruk.** GRACE membalut tulang belakang [[cognitive-diagnosis|diagnosis kognitif]] graf sedia ada dalam kemas kini berterusan: setiap pembenaman nod 128 dimensi berpecah kepada separuh unik peringkat dan separuh generik peringkat, jadi bilangan parameter dan storan [[learning-analytics|analitik pembelajaran]] setiap entiti kekal tetap apabila pelajar dan latihan baharu tiba. Ia mengalahkan penalaan halus naif pada kebanyakan pasangan set data–tulang belakang (AUC 0.7108 berbanding 0.7046 pada ASSIST-17), namun latihan semula penuh masih menang dari segi kualiti kedudukan dalam kebanyakan tetapan, dan purata lupaan bertanda adalah negatif di mana-mana — GRACE kehilangan lebih banyak ketepatan peringkat awal berbanding penalaan halus pada ASSIST-17 (AF-ACC −0.2093 berbanding −0.1654). Hantarkan metrik setiap peringkat ([[liu-graph-continual-learning-cognitive-diagnosis-2026|Liu et al., 2026]]).

## Reka bentuk bersama dengan guru dan pelajar

**Penjelasan mesti bertutur dalam bahasa guru.** [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor et al., 2025]] menjalankan eksperimen dalam subjek dengan 41 guru [[chemistry-education|kimia]] terhadap alat cadangan ML: kebolehfahaman, [[trust|kepercayaan]] dan penerimaan berkorelasi secara positif, dan penjelasan berpacuan domain dalam bahasa kurikulum menghasilkan kebolehfahaman, [[trust-calibration|kepercayaan]] yang dipelajari dan penerimaan yang jauh lebih tinggi berbanding penjelasan kepentingan ciri. Kepercayaan juga dinamik — beberapa guru berkata hanya pengalaman bilik darjah yang dapat menyelesaikannya — dan penerimaan bergantung pada penjajaran pedagogi dan pengurangan beban kerja.

**Isyarat kredibiliti bukan bukti ketepatan.** Menambah petikan dan isyarat autoriti kepada perdebatan [[agentic-ai|berbilang agen]] meningkatkan pengabaian pertimbangan yang betul demi kedudukan AI daripada 15.0% kepada 31.8%, jadi asal usul mesti boleh diperiksa pada titik penggunaan ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]).

**Reka bentuk bersama pada skala institusi.** [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|AIDA]] di Open University dibina melalui enam kajian berasaskan reka bentuk sepanjang 18 bulan bersama 498 pelajar dan 20 kakitangan. Kira-kira 20% pada mulanya skeptikal; selepas penggunaan secara langsung, 96% mahu ia dikekalkan, dan satu [[rct]] penerokaan mendapati masa penggunaan dua kali ganda tetapi tiada perbezaan signifikan pada data proses pembelajaran. Faktor pembolehnya bersifat organisasi — penajaan kanan, kerjasama merentas unit, lelaran bermaklumat data — dengan jurang dalam kapasiti pemikiran sistem.

## Perolehan, keterbukaan dan selepas pembiayaan berhenti

[[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]] membekalkan input yang diperlukan oleh keputusan perolehan: lantai perkakasan VRAM 12 GB, siling ketepatan bagi model kelas 7B, tenaga setiap pertanyaan, dan susunan pilihan — perolehan semula dahulu (tanpanya model memperoleh 52.3%, di bawah garis dasar TF-IDF), kemudian penalaan halus, kemudian pemampatan sedar kuantisasi. Pelesenan terbuka ialah prasyarat untuk menyajikan korpus secara tempatan. [[reclaiming-epistemic-agency-co-agency-2026|Poudyal (2026)]] membingkaikan keputusan yang sama sebagai tadbir urus: keperluan ketelusan menjadikan pembelian sebagai tadbir urus epistemologi, kebolehpertikaian dan asal usul menjadi syarat, dan daerah dengan kapasiti paling sedikit menghadapi palang paling tinggi. [[credential-cognitive-stewardship-ai-assessment|Yao (2026)]] menambah bahawa tadbir urus vendor muncul dalam hanya 29% daripada 30 pakej dasar yang diaudit, yang menyatakan apa yang AI boleh lakukan jauh lebih mudah daripada bukti pembelajaran yang kekal. [[genai-mindtool-generative-learning|Dabbagh et al. (2026)]] mengemukakan persoalan reka bentuk — adakah produk itu menggalakkan pembelajaran *dengan* alat atau memindahkan kerja kognitif — dan [[vocabulary-difficulty-prediction|Nohejl et al. (2026)]] menunjukkan pertukaran itu dalam bentuk mini: [[explainable-ai|model kotak hitam]] yang memperoleh skor tertinggi (r > 0.91) kurang boleh dijelaskan berbanding model yang boleh ditafsir (r > 0.77).

## Implikasi untuk amalan

**Untuk pembangun dan pereka bentuk**

- Sandarkan dakwaan reka bentuk pada kajian yang telah anda baca, bukan saiz kesan yang anda petik. Dengan 14 meta-analisis yang diaudit gagal dari segi kaedah dan satu yang ditarik balik masih tersebar, bilangan petikan bukan isyarat kesahan.
- Uji autonomi sebagai pemboleh ubah dan bukannya menghantarnya sebagai peningkatan. Jalankan ablasi: satu agen, co-pilot, autonomi. Keputusan Instructional Agents menunjukkan konfigurasi co-pilot menang, jadi tetapan lalai sepatutnya yang diukur paling baik, bukan yang kedengaran paling berkemampuan.
- Pisahkan kebolehterimaan daripada efikasi dalam pelan penilaian anda sendiri. Angka kesediaan untuk mengekalkan yang tinggi ialah penemuan sebenar dan ia bukan bukti pembelajaran, dan mencampur-adukkan keduanya dalam laporan ialah cara produk lemah kelihatan kukuh.
- Layan isyarat kredibiliti sebagai manipulasi dengan kesan yang diukur. Menambah petikan menggerakkan pengabaian jawapan yang betul daripada 15.0% kepada 31.8%, jadi mendedahkan asal usul mengubah pertimbangan pengguna — reka bentuklah untuk itu dan bukannya mengandaikan ia memberi maklumat.

**Untuk pengajar yang menilai sesuatu alat**

- Tanya bagaimana alat itu dinilai pada tugasan yang anda ingin gunakannya, dan sama ada penilaian itu co-pilot atau autonomi. Kedua-duanya tidak boleh ditukar ganti.
- Tanya bila penilaian itu berlaku. Dakwaan keupayaan yang terikat pada versi model yang tidak dinyatakan cepat basi dan menerangkan sistem yang tidak akan anda jalankan.

## Salah faham lazim

- **"Meta-analisis menyokong dakwaan produk itu."** Ia tidak, dan sebabnya khusus dan bukan soal darjah. Audit terhadap **14 meta-analisis** yang mendakwa AI meningkatkan pendidikan mendapati **tiada satu pun yang menjustifikasi dakwaannya** — semua kecuali dua gagal dari segi metodologi — dan **meta-analisis yang ditarik balik masih dipetik sebagai berautoriti oleh 60% kertas kemudian yang disampel**. Penarikan balik itu tersebar lebih pantas daripada pembetulannya, yang bermakna literatur yang mungkin dipetik oleh peta jalan mengandungi dakwaan yang telah ditarik balik oleh bidang ini.
- **"Menambah petikan dan asal usul menjadikan sistem lebih boleh dipercayai."** Dalam tetapan perdebatan [[agentic-ai|berbilang agen]], menambah petikan dan isyarat autoriti kepada kedudukan AI **meningkatkan pengabaian pertimbangan yang betul daripada 15.0% kepada 31.8%**. Asal usul bukan maklumat neutral: ia menjadikan jawapan yang salah lebih meyakinkan. Isyarat kredibiliti perlu menjadi bukti ketepatan, bukan hiasan di sekeliling dakwaan.
- **"Reka bentuk bersama pengguna mengesahkan reka bentuk itu."** Reka bentuk bersama menjawab soalan yang berbeza daripada efikasi. Apabila sesuatu alat direka bentuk bersama pelajar dan **96% berkata mereka mahu ia dikekalkan**, itu ialah penemuan tentang kebolehterimaan. Sama ada pembelajaran bertambah baik ialah pengukuran berasingan, dan kedua-duanya boleh menunjuk ke arah bertentangan tanpa mana-mana satu pun salah.
- **"Ejen ialah tahap keupayaan seterusnya."** Ablasi [[instructional-agents-multi-agent-course-gen|Instructional Agents]] ialah contoh balas yang berguna: garis dasar satu agen memperoleh skor **paling teruk** dan konfigurasi Co-Pilot Penuh **mengalahkan** konfigurasi Autonomi. Lebih banyak autonomi bukan reka bentuk yang lebih baik; susunan co-pilot yang lebih baik. Pilihan seni bina perlu dinilai dan bukannya diandaikan bertambah baik dengan keupayaan.
