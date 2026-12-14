---
title: Pembelajaran Pengukuhan
created: "2026-12-14T14:51:55-05:00"
updated: "2026-12-14T14:51:55-05:00"
translation_of: "concepts/reinforcement-learning"
source_updated: "2026-11-14T08:32:58-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer]
pedagogy: [active-learning, scaffolding]
technology: [adaptive-learning, intelligent-tutoring, llm, personalized-learning]
ethics: [pedagogical-safety]
level: [special education, k 12, higher ed]
confidence: medium

connected_concepts: [intelligent-tutoring, student-experience, stem-education, self-regulated-learning, scaffolding, active-learning, edtech-platform, higher-ed, learning-analytics, open-source, pedagogical-safety, llm-training-and-fine-tuning, ai-technologies]
connected_articles: [history-aware-student-simulation, q-learning-lab-rl-teaching, singh-eduqwen-pedagogical-rl-2026, residencyrl-clinical-rl-training-2026, learnlm-improving-gemini-learning, adaptive-scaffolding-cognitive-engagement-its, riedmann-reinforcement-learning-education-review-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pembelajaran pengukuhan** melatih tutor dan ejen AI melalui isyarat ganjaran: [[special-r1-rl-special-education|Lee et al., 2026]], [[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]], [[pedagogical-safety-rl|Olukolaa et al. (2026)]], dan [[ai-coaching-rl-skill-development|Wang et al. (2026)]] menjajarkan RL dengan objektif [[pedagogy|pedagogi]], termasuk keselamatan dan pemindahan kemahiran ([[intelligent-tutoring|tutoran pintar]], [[agentic-ai|AI agentik]]).

## Soalan untuk difikirkan

- Tutor RL 'belajar' apa yang perlu dilakukan dengan memaksimumkan isyarat ganjaran. Sebelum anda membaca, apakah yang boleh menjadi salah dengan AI yang mengoptimumkan ganjaran — khususnya jika ganjaran itu sesuatu seperti 'pelajar mengklik teruskan' atau 'jawapan betul sekarang'?
- Reka bentuk ganjaran menyandikan nilai pendidikan. Jika anda perlu menentukan ganjaran yang patut dimaksimumkan oleh tutor AI, apakah yang akan anda masukkan ke dalamnya — dan apakah yang akan diabaikan atau diberi ganjaran secara salah oleh ganjaran anda tanpa disedari?
- RL melatih ejen membuat urutan keputusan ufuk panjang (petunjuk apa, bila meningkatkan kesukaran, bagaimana menetapkan kadar) dan bukan jawapan tunggal. Bagaimanakah itu berbeza daripada ketepatan detik demi detik yang mungkin anda beri ganjaran secara naif — dan mengapa perbezaan itu penting untuk pembelajaran?
- Ganjaran tutor boleh membawa kekangan keselamatan di dalamnya, jadi apa yang dibayar kepada polisi tidak boleh mengatasi [[well-being|kesejahteraan]] pelajar. Fikirkan tingkah laku 'membantu' yang mungkin ditunjukkan oleh tutor yang mengoptimumkan ganjaran tetapi sebenarnya memudaratkan secara pedagogi (contohnya, memberikan jawapan untuk menggelembungkan angka penyempurnaan). Di manakah garis keselamatan anda?
- Pengoptimuman ganjaran boleh mengekalkan atau memusnahkan [[desirable-difficulties|perjuangan produktif]], bergantung pada reka bentuk. Daripada pengalaman anda, adakah 'pelajar menyelesaikan tugasan' sama dengan 'pelajar belajar'? Di manakah anda pernah melihat AI dioptimumkan untuk yang pertama sambil melemahkan yang kedua?

## Pengenalan

## Bagaimana pembelajaran pengukuhan berfungsi dalam AIED

Pembelajaran pengukuhan (RL) melatih ejen dengan memberi ganjaran kepada tingkah laku yang dikehendaki — ejen mempelajari polisi yang memaksimumkan ganjaran kumulatif melalui cuba dan salah. Dalam [[ai-education|AI dalam pendidikan]], RL digunakan untuk melatih ejen tutor dan rakan pembelajaran yang keputusannya berangkai sepanjang satu sesi — petunjuk mana yang perlu diberikan, bila meningkatkan kesukaran, bagaimana menetapkan kadar amalan — dan bukan menyelesaikan satu jawapan pada satu masa. Ini menjadikan RL sesuai untuk [[adaptive-learning|pembelajaran adaptif]] dan [[intelligent-tutoring|tutoran pintar]] di mana keputusan pedagogi ufuk panjang penting.

## Aplikasi yang didokumentasikan

- **RL yang sejajar secara pedagogi.** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] menggunakan saluran paip RL-SFT-RL untuk melatih model yang *membimbing* dan bukannya menjawab, menjajarkan ganjaran dengan matlamat pedagogi; [[special-r1-rl-special-education|Lee et al., 2026]] menggunakan RL untuk reka bentuk tutor bagi [[special-education|pendidikan khas]].
- **RL mengatasi penalaan halus terselia bagi pematuhan arahan pedagogi.** Latihan LearnLM mendapati RL berasaskan keutamaan jauh lebih berkesan daripada SFT semata-mata, kerana pertimbangan keutamaan menangkap perbezaan yang bergantung pada konteks merentas perbualan panjang yang hanya sebahagiannya ditangani oleh data terselia berlabel arahan ([[learnlm-improving-gemini-learning|Pasukan LearnLM (2025)]]).
- **Keselamatan dan pemindahan kemahiran.** [[pedagogical-safety-rl|Olukolaa et al. (2026)]] mengintegrasikan kekangan keselamatan ke dalam tutoran berasaskan RL supaya pengoptimuman ganjaran tidak mengorbankan kesejahteraan pelajar; [[ai-coaching-rl-skill-development|Wang et al. (2026)]] menunjukkan bimbingan dipacu RL yang menyokong pembangunan dan pemindahan kemahiran yang tulen.
- **Apa yang ditinggalkan oleh ganjaran membentuk siapa yang mendapat manfaat.** [[adaptive-scaffolding-cognitive-engagement-its|Tithi et al. (2026)]] mendapati tutor deep-RL yang diberi ganjaran atas skor ujian dan kecekapan masa menyamai heuristik BKT pada ujian pasca (A = .58 masing-masing, berbanding 65.7) tetapi hanya memberikan 4% masalah latihan kepada pembaikan contoh bermasalah yang konstruktif dan lebih memihak kepada pelajar dengan [[prior-knowledge|pengetahuan sedia ada]] tinggi.
- **Simulasi dan amalan.** [[history-aware-student-simulation|Duan et al., 2026]] dan [[q-learning-lab-rl-teaching|Jueng (2026)]] menggunakan RL dan [[simulating-students|pelajar simulasi]] untuk melatih dan menilai [[pedagogical-agent|ejen pedagogi]], menghubungkan RL dengan [[student-modeling|pemodelan pelajar]] dan [[learning-analytics|analitik pembelajaran]].

- **RL ufuk panjang berwajaran keselamatan.** [[residencyrl-clinical-rl-training-2026|ResidencyRL (Liévin et al., 2026)]] mengoptimumkan pertemuan klinikal 60 giliran sepenuhnya — jauh melepasi ufuk ≤12 giliran bagi [[conversational-ai|sistem dialog]] serentak — dan latihan terhadap pesakit simulasi bermusuhan dengan ganjaran sejajar keselamatan meningkatkan ketepatan diagnostik sebanyak 7.0% dan memotong kadar tanda amaran terlepas kira-kira satu pertiga.

## Bukti merentas bidang

Satu tinjauan sistematik bertaraf [[meta-analysis-systematic-review|PRISMA]] bagi [[riedmann-reinforcement-learning-education-review-2026|RL dalam pendidikan (Riedmann, Schaper & Lugrin, 2025)]] mensintesis 89 kajian (2000–2024), dengan mendapati pertumbuhan mendadak selepas 2016 dalam aplikasi [[adaptive-learning|pembelajaran adaptif]] dan [[intelligent-tutoring|tutoran]] yang tertumpu dalam STEM (terutamanya [[math-education|pendidikan matematik]]). Ia melaporkan bahawa RL tanpa model mendominasi (n = 72) dengan Q-learning sebagai algoritma paling lazim, namun RL klasik lebih konsisten berkesan berbanding Deep RL (61% berbanding 36% kertas menunjukkan keunggulan signifikan). Penyesuaian terbahagi kepada mekanisme penjadualan kandungan (n = 53) dan mekanisme berkaitan bimbingan (n = 36), dengan RL mengatasi garis dasar lebih kerap dalam bimbingan, dan keuntungan pembelajaran — terutamanya keuntungan pembelajaran ternormal — ialah sumber ganjaran paling berkesan. Tinjauan itu juga memberi amaran bahawa lebih separuh kajian (n = 54) melangkau ujian statistik, jadi pertumbuhan bidang ini telah mendahului ketelitian metodologinya.

## Kaitan dengan reka bentuk AIED

RL menyokong sebahagian besar reka bentuk [[agentic-ai|AI agentik]] dan [[intelligent-tutoring|tutoran pintar]] moden, di mana ejen mesti mengoptimumkan pembelajaran jangka panjang dan bukan satu respons yang betul. Ia berkait dengan [[llm-training-and-fine-tuning|latihan dan penalaan halus LLM]] (RL sebagai kaedah latihan), [[scaffolding|perancah]] (reka bentuk ganjaran yang mengekalkan perjuangan produktif), dan [[self-regulated-learning|pembelajaran terarah kendiri]] (ejen yang membantu pelajar mengawal strategi mereka sendiri). Kerana reka bentuk ganjaran menyandikan nilai pendidikan, penyelidikan RL dalam AIED terikat rapat dengan [[pedagogical-safety|keselamatan pedagogi]] dan dengan pertimbangan ekuiti dalam tingkah laku tutor yang [[equity-in-ai-education|adil]].

## Salah faham lazim

**"Menyamai garis dasar bermaksud polisi RL telah mempelajari sesuatu yang bernilai."** Ia bermaksud ganjaran telah dipenuhi. Tutor boleh menyamai heuristik BKT pada ujian pasca (**A = .58 masing-masing**) sambil hanya menghantar **4% masalah latihan kepada pembaikan contoh bermasalah yang konstruktif** dan lebih menyukai interaksi yang lebih murah. Polisi itu mengoptimumkan apa yang dibayar kepadanya, dan apa yang dibayar kepadanya mengecualikan aktiviti produktif itu.

**"Fungsi ganjaran ialah butiran teknikal."** Ia ialah spesifikasi pedagogi. Apa sahaja yang diberatkan oleh ganjaran itulah yang akan dilakukan oleh polisi, jadi memilih antara skor, kecekapan masa, penglibatan dan pembaikan memerlukan pendirian eksplisit tentang apa itu pembelajaran — keputusan [[curriculum-design|kurikulum]] yang disandikan sebagai nombor.

**"Ufuk yang lebih panjang semata-mata lebih baik."** Ia membolehkan apa yang tidak dapat dilakukan oleh ufuk yang lebih pendek, dan ia memerlukan ganjaran yang betul merentas keseluruhan urutan. [[residencyrl-clinical-rl-training-2026|ResidencyRL]] mengoptimumkan **pertemuan klinikal 60 giliran** sepenuhnya, jauh melepasi ufuk ≤12 giliran bagi sistem dialog serentak, yang meningkatkan kos objektif yang tersalah tentu dan bukan menguranginya.

**"RL ialah formalisme yang sesuai untuk tutoran kerana pengajaran bersifat berurutan."** Urutan adalah perlu dan tidak mencukupi; kekangan yang mengikat ialah kesahan ganjaran. Objektif yang ditentukan dengan baik dengan polisi yang lemah mengatasi polisi yang kuat terhadap objektif yang salah.
