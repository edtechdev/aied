---
title: Teknologi
created: "2026-12-14T14:18:18-05:00"
updated: "2026-12-14T14:18:18-05:00"
translation_of: "concepts/ai-technologies"
source_updated: "2026-12-11T21:48:23-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Teknologi** — model, seni bina dan kaedah yang menggerakkan sistem pendidikan AI, serta konsep payung bagi lapisan teknikal. Jika [[pedagogy|pedagogi]] dan [[learning-theories|teori pembelajaran]] menyentuh *bagaimana pengajaran dan pembelajaran berlaku*, dan [[ai-ed-evaluation|penilaian AI dalam pendidikan]] menyentuh *sama ada AI berkesan*, cabang *teknikal* merangkumi sistem AI ([[llm|model bahasa besar]], [[generative-ai|AI generatif]], [[multimodal|model multimodal]], [[educational-robotics|robot]]) dan teknik yang digunakan untuk membina, mengawal dan menggunakan sistem itu ([[prompt-engineering|kejuruteraan prompt]], [[rag|penjanaan diperkukuh perolehan semula]], [[reinforcement-learning|pembelajaran pengukuhan]], [[educational-nlp|NLP pendidikan]], [[knowledge-graph|graf pengetahuan]], [[agentic-ai|orkestrasi agentik]]).

## Soalan untuk difikirkan

- Mengajar dengan baik tidak memerlukan anda membina LLM, tetapi pilihan model dan perolehan semula di bawah sesuatu alat AI tetap menentukan apa yang boleh dilakukannya dalam bilik darjah anda. Apakah satu cara teknologi asas sesuatu alat AI mungkin secara diam-diam mengubah cara pelajar anda belajar, walaupun anda tidak pernah melihat kodnya?
- Satu andaian lazim ialah model ialah keseluruhan cerita — tetapi teknik seperti penjanaan diperkukuh perolehan semula (RAG) dan kejuruteraan prompt wujud justru untuk mengawal dan membumikan output LLM. Sebelum membaca lebih lanjut, apabila anda meminta AI 'lebih tepat' atau 'gunakan sumber ini', apakah yang anda fikir sebenarnya berlaku di sebalik tabir?
- RAG digambarkan sebagai teknik teras untuk mengurangkan halusinasi dan meningkatkan keselamatan. Mengapakah anda fikir mengambil pengetahuan relevan untuk 'membumikan' jawapan AI lebih penting bagi pendidikan berbanding, katakanlah, sembang kasual — dan apakah yang boleh berlaku salah jika pembumian itu gagal?
- Pilihan teknikal merangkumi andaian pedagogi: tutor yang dibina atas gesaan Sokratik bernalar bersama pelajar, manakala model penjana jawapan mungkin hanya menyerahkan penyelesaian. Bolehkah anda mengingati alat AI yang pernah anda gunakan yang kelihatan 'mengandaikan' falsafah pengajaran tertentu — dan adakah ia sejajar dengan cara anda sebenarnya mahu mengajar atau belajar?
- Selain ketepatan mentah, sistem AI harus dinilai dari segi kebolehpercayaan, pedagogi dan ekuiti. Apakah metrik utama yang anda syaki kebanyakan orang (termasuk ramai pendidik) gunakan secara lalai apabila menilai sama ada alat AI 'berkesan', dan mengapakah metrik itu mungkin menyembunyikan lebih banyak daripada yang didedahkannya?
- AI agentik digambarkan sebagai mengalihkan AI 'daripada alat yang bertindak balas terhadap prompt kepada rakan kongsi yang proaktif.' Bagaimanakah sistem yang memulakan dan mengorkestrasi aliran kerja berbilang langkah secara sendiri mungkin mengubah apa yang anda, sebagai pengajar atau pelajar, bertanggungjawab — dan siapakah yang memegang akauntabilitinya?

## Pengenalan

[[ai-education|AI dalam pendidikan]] berjalan di atas tindanan teknikal yang khusus, dan memahaminya penting bagi [[teacher-role|pendidik]] dan penyelidik walaupun mereka tidak membina sistem sendiri — kerana pilihan teknikal membentuk apa yang AI boleh dan tidak boleh lakukan dalam bilik darjah, risiko yang dibawanya, dan cara menilainya. Lapisan teknikal merangkumi sistem AI, teknik yang menyesuaikan dan mengawalnya, serta cara ia berhubung dengan pedagogi, pentaksiran dan penilaian.

**Apa yang dirangkumi oleh istilah ini.** Kecerdasan buatan menamakan kedua-dua satu bidang dan satu kelas sistem: perisian yang melaksanakan tugasan yang dikaitkan dengan kognisi manusia — mengelaskan, meramal, menjana, membuat keputusan — dengan mempelajari corak statistik daripada data dan bukannya mengikut peraturan yang ditulis untuk setiap kes. Perkataan-perkataan itu bersarang, dan persarangan itulah yang diperlukan seorang pengamal. Kecerdasan buatan ialah payung; [[machine-learning|pembelajaran mesin]] ialah subset yang bertambah baik daripada data; pembelajaran mendalam ialah pembelajaran mesin yang dibina atas rangkaian neural berlapis banyak; [[generative-ai|AI generatif]] ialah subset yang menghasilkan teks, imej, audio atau kod; dan [[llm|model bahasa besar]] ialah anggota penghasil teks bagi subset itu. Dakwaan tentang "AI" dalam bilik darjah hampir selalu bermaksud alat berbantukan LLM, manakala kecerdasan buatan am — sistem yang akan menyamai atau melebihi prestasi manusia merentas domain — menggambarkan satu hipotetikal yang tidak diuji oleh penyelidikan pendidikan semasa.

## Sistem AI dalam pendidikan

- **Model bahasa besar (LLM).** Tulang belakang pengiraan bagi kebanyakan [[ai-education|AIED]] moden — [[llm|LLM]] menjana teks seperti manusia untuk tutoran, pentaksiran dan penjanaan kandungan, dan merupakan teknologi yang paling banyak dirujuk dalam bidang ini. [[llm-training-and-fine-tuning|Latihan dan penalaan halus]] menyesuaikan LLM umum untuk kegunaan pendidikan.
- **AI generatif.** Kategori sistem yang lebih luas yang menghasilkan teks, kod, imej dan kandungan lain — [[generative-ai|AI generatif]] (digerakkan terutamanya oleh LLM) ialah teknologi di sebalik gelombang semasa penyelidikan [[ai-education|AIED]]. Lihat juga [[multimodal|model multimodal]] (teks, imej, audio) dan [[simulation|simulasi]].
- **Robot dan sistem [[embodied-learning|terjelma]].** [[educational-robotics|Robot dalam pendidikan]] menambah kehadiran terjelma dan selalunya [[community-of-inquiry|kehadiran sosial]] — kit boleh atur cara untuk [[computational-thinking|pemikiran komputasional]] dan robot humanoid/sosial untuk tutoran, [[storytelling-in-education|penceritaan]] dan main peranan. Robotik ialah cabang teknikal yang berbeza yang bertindih dengan [[agentic-ai|AI agentik]] dan reka bentuk [[human-in-the-loop-ai|manusia dalam gelung]].
- **Persekitaran simulasi dan makmal jauh.** [[simulation|Simulasi]] dan [[virtual-and-augmented-reality|persekitaran immersif]] membekalkan latihan yang sebaliknya mahal, tidak selamat atau tidak tersedia; [[virtual-labs|makmal maya dan jauh]] ialah kes makmal, di mana perisian perlu menghasilkan semula kedua-dua radas dan penaakulan yang sepatutnya diajar oleh radas itu.
- **Sistem berasaskan pengetahuan.** [[knowledge-graph|Graf pengetahuan]] dan [[educational-nlp|NLP pendidikan]] mewakili dan memproses pengetahuan domain, semakin digabungkan dengan LLM untuk tutoran yang terbumikan dan boleh dijelaskan.

Taksonomi berasaskan fungsi bergerak lebih jauh ke dalam [[educational-development|pembangunan profesional]] guru berbanding senarai seni bina model. [[jaksic-engaging-high-school-teachers-ai-2025|Jaksic, Ansaf dan Massey (2025)]] mengorganisasi bengkel sehari untuk sembilan guru sekolah menengah sekitar enam keluarga aplikasi AI — pengelasan, pengecaman, memori, pembuatan keputusan, pengoptimuman dan ramalan — setiap satu dipasangkan dengan aplikasi yang sudah digunakan oleh guru, daripada penapisan spam hingga pemarkahan kredit. Guru-guru datang berbelah bahagi sama ada AI ialah ancaman, dengan 40% menyatakan demikian dan 40% tidak pasti, dan setiap peserta melaporkan mempelajari sesuatu yang baharu. Unit organisasinya ialah apa yang sistem lakukan, yang boleh dikenali guru dalam alat bilik darjah tanpa mengetahui cara ia dilatih.

## Teknik dan kaedah

- **Kejuruteraan prompt.** [[prompt-engineering|Kejuruteraan prompt]] ialah cara pendidik dan pembangun membentuk output LLM — mekanisme utama yang melaluinya pemindahan dan kawalan dilaksanakan dalam interaksi LLM.
- **Penjanaan diperkukuh perolehan semula (RAG).** [[rag|RAG]] membumikan output LLM dalam pengetahuan yang diperoleh semula, mengurangkan halusinasi dan meningkatkan ketepatan — teknik teras untuk penggunaan pendidikan yang [[pedagogical-safety|selamat]].
- **Pembelajaran pengukuhan.** [[reinforcement-learning|Pembelajaran pengukuhan]] melatih ejen untuk mengoptimumkan tingkah laku dari semasa ke semasa, digunakan dalam [[adaptive-learning|sistem adaptif]] dan [[game-based-learning|pembelajaran berasaskan permainan]].
- **Orkestrasi agentik.** Sistem [[agentic-ai|AI agentik]] merancang dan melaksanakan aliran kerja berbilang langkah — selalunya mengorkestrasi berbilang ejen khusus (lihat [[agentic-ai|sistem berbilang ejen]]) — dan sedang membentuk semula AI daripada alat yang bertindak balas terhadap prompt kepada rakan kongsi yang proaktif.
- **Tindanan ejen pendidikan tertinggal di belakang barisan hadapan.** [[agentic-ai-education-scoping-review|Wang et al. (2026)]] memetakan 474 kajian dan mendapati model siri GPT dan LangChain mendominasi manakala orkestrasi alat yang ditadbir urus, memori berterusan dan perancangan horizon panjang sebahagian besarnya tidak wujud — dan hanya 138 daripada 474 (29%) bersandarkan teori pendidikan.
- **Latihan dan penyesuaian model.** [[llm-training-and-fine-tuning|Latihan dan penalaan halus LLM]], [[educational-llm-alignment|penjajaran pendidikan]] dan [[cstutorbench-slm-tutors|penyesuaian model bahasa kecil]] menjadikan model umum khusus untuk pendidikan — walaupun bukti meletakkan [[rag|perolehan semula]] dan [[prompt-engineering|pemberian prompt]] di hadapan latihan dalam susunan keputusan, kerana prompt yang terbumikan dengan baik lebih murah daripada model yang disesuaikan.

## Bagaimana lapisan teknikal berhubung dengan bidang ini

Cabang teknikal tidak dapat dipisahkan daripada tema-tema lain dalam bidang ini:

- **Pedagogi:** pilihan teknikal merangkumi andaian pedagogi — [[intelligent-tutoring|tutor]] yang dibina atas [[socratic-method|gesaan Sokratik]] bernalar bersama pelajar, manakala model penjana jawapan mungkin lalai kepada penyediaan langsung (lihat [[pedagogy|pedagogi dan strategi pengajaran]]).
- **Pentaksiran dan penilaian:** [[ai-ed-evaluation|Penilaian AI dalam pendidikan]] dan [[benchmark|penanda aras]] menentukan sama ada sistem AI benar-benar berkesan; [[assessment|pentaksiran]] dan [[automated-assessment|pentaksiran automatik]] menggunakan tindanan teknikal untuk menggred dan menjana.
- **Penggunaan bertanggungjawab:** teknik teknikal adalah teras kepada [[reducing-ai-misuse|mengurangkan penyalahgunaan AI]] — pembumian [[rag|RAG]], [[guardrails|pagar keselamatan]], [[scaffolding|perancah]] [[prompt-engineering|kejuruteraan prompt]] dan [[human-in-the-loop-ai|pengawasan manusia]] membentuk sama ada AI menyokong atau melemahkan pembelajaran ([[cognitive-offloading|pemindahan kognitif]], [[hallucination-risk|risiko halusinasi]]).

**Perhatian penyelidikan tertumpu pada sebahagian kecil ekosistem alat.** Memetakan 85 alat AI terhadap literatur STEM dan kejuruteraan, [[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky et al. (2026)]] mendapati hanya 36 kelihatan dalam penyelidikan sama sekali dan [[conversational-ai|AI perbualan]]/LLM merangkumi 73.7% daripada 927 sambungan kertas-alat, dengan 23 penerbitan dalam konteks makmal yang mantap.

## Implikasi untuk AI dalam pendidikan

- **Literasi teknikal menyokong penggunaan kritis:** memahami model dan teknik asas membantu pendidik dan pelajar menggunakan AI dengan baik dan menilainya secara kritis (lihat [[ai-literacy|literasi AI]]).
- **Pilih teknologi mengikut niat pedagogi:** sistem AI dan teknik harus mengikut [[pedagogy|strategi pengajaran]], bukan sebaliknya.
- **Nilailah lapisan teknikal:** penyelidikan [[ai-ed-evaluation|penilaian AI dalam pendidikan]] dan [[benchmark|penanda aras]] menilai sistem AI dari segi kebolehpercayaan, pedagogi dan [[equity-in-ai-education|ekuiti]], bukan sekadar ketepatan utama.
- **Robot dan ejen ialah sebahagian daripada tindanan:** sistem [[educational-robotics|terjelma]] dan [[agentic-ai|agentik]] melanjutkan repertoir teknikal melebihi teks — dan membawa pertimbangan reka bentuk serta keselamatan mereka sendiri.

## Salah faham lazim

**"Model ialah keseluruhan cerita."** Teknik seperti penjanaan diperkukuh perolehan semula dan kejuruteraan prompt wujud justru untuk mengawal dan membumikan output LLM, dan seni bina di sekeliling model selalunya menentukan sama ada ia boleh digunakan dalam bilik darjah. Dua sistem atas model yang sama boleh berbeza sepenuhnya dari segi kebolehpercayaan kerana apa yang mengelilinginya.

**"Kematangan teknikal bidang ini sudah mantap."** Pemetaannya nipis di tempat yang penting: merentas **474 kajian**, model siri GPT dan LangChain mendominasi manakala **orkestrasi alat yang ditadbir urus, memori berterusan dan perancangan horizon panjang sebahagian besarnya tidak wujud**, dan hanya **138 daripada 474 (29%)** bersandarkan teori pendidikan. Tindanan yang digunakan jauh lebih sempit daripada tindanan yang diperlukan bidang ini.

**"Pilihan teknikal ialah urusan ahli teknologi, bukan pendidik."** Anda boleh menjadi pendidik cemerlang tanpa mampu membina LLM dan pilihan teknikal anda tetap membentuk apa yang AI boleh dan tidak boleh lakukan dalam bilik darjah anda. Sama ada sistem membumikan jawapannya dalam bahan kursus ialah keputusan dengan akibat pedagogi yang perlu dibuat oleh seseorang.

**"Model yang lebih berkemampuan akan menyelesaikan jurang bidang ini."** Orkestrasi, memori dan perancangan horizon panjang ialah masalah seni bina dan bukannya keupayaan — ketiadaan yang terdokumentasi ialah sistem yang mentadbir urus penggunaan alat mereka sendiri dari semasa ke semasa, yang tidak dibekalkan oleh model yang lebih baik dengan sendirinya.
