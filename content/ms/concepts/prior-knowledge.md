---
title: "Pengetahuan Sedia Ada"
created: "2026-12-14T14:18:18-05:00"
updated: "2026-12-14T14:18:18-05:00"
translation_of: "concepts/prior-knowledge"
source_updated: "2026-11-28T16:25:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [learning-design]
pedagogy: [constructivist, learning-theories, metacognition, prior-knowledge, scaffolding]
technology: [personalized-learning, student-modeling]
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [learners, constructivist, personalized-learning, student-modeling, misconceptions, icap-framework, knowledge-tracing, scaffolding, self-regulated-learning, transfer-of-learning, metacognition, cognitive-offloading, desirable-difficulties, learning-theories, productive-failure, retrieval-spacing-interleaving, prerequisite-skills, evaluative-judgment]
connected_faqs: [ai-diagnosing-student-misconceptions, introduce-and-fade-ai-assistance]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, genai-mindtool-generative-learning, nie-personavlm-long-term-personalization-2026, lodge-loble-cognitive-offloading-2026, cognitive-offloading-llm-synthesis-writing, bridging-instructional-design-framework-math, knowledge-building-tutor-learning-2026, rachatasumrit-example-problem-ratio-2026, adaptive-intelligent-tutoring-primary-mathematics-2026, soobedar-de-villeneuve-knowledge-first-sequencing-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, zhang-learner-prior-language-knowledge-play-2026, stadler-prior-knowledge-llm-medical-scientific-inquiry-2027]
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pengetahuan sedia ada** — pengetahuan, kemahiran, kepercayaan dan model mental yang sudah ada pada pelajar sebelum sesuatu tugasan pembelajaran baharu. Ia merupakan peramal tunggal paling kuat bagi pembelajaran seterusnya: maklumat baharu ditafsirkan melalui — dan diintegrasikan dengan — apa yang pelajar sudah tahu, jadi pengajaran yang mengaktifkan dan membina atas pengetahuan sedia ada menghasilkan pembelajaran yang lebih kukuh dan tahan lama daripada pengajaran yang menganggap setiap pelajar sebagai lembaran kosong. Dalam [[ai-education|AI dalam pendidikan]], pengetahuan sedia ada menjadi pusat kepada [[student-modeling|pemodelan pelajar]] (menyesuaikan [[personalized-learning|pengajaran]] dengan keadaan semasa pelajar), kepada prinsip [[constructivist|konstruktivisme]] bahawa pengetahuan dibina secara aktif di atas model mental sedia ada, dan kepada risiko bahawa alat AI yang mengambil lebih awal dan memaparkan kandungan memintas [[retrieval-spacing-interleaving|latihan pengambilan semula]] yang mengaktifkan pengetahuan sedia ada.

## Soalan untuk difikirkan

- Apakah sesuatu yang anda pelajari secara mendalam dan sesuatu yang anda bergelut untuk pelajari? Berapa banyak perbezaan itu berpunca daripada apa yang anda sudah tahu ketika bermula?
- Mempunyai pengetahuan sedia ada tidak mencukupi — ia mesti diambil semula secara aktif dan dihubungkan. Bilakah mengingat semula apa yang anda sudah tahu (atau gagal berbuat demikian) mengubah sejauh mana anda mempelajari sesuatu yang baharu?
- Pengetahuan sedia ada boleh *mengganggu* apabila ia salah (salah faham). Bolehkah anda fikirkan kepercayaan yang anda pegang yang menjadikan maklumat baharu yang betul lebih sukar dipelajari?
- AI generatif yang mengambil lebih awal jawapan boleh memintas latihan pengambilan semula yang mengaktifkan pengetahuan sedia ada. Bagaimanakah alat yang direka untuk membantu anda belajar sebenarnya boleh menghalang anda daripada mengingat semula apa yang anda tahu?
- Jika AI mesti menganggar keadaan pengetahuan sedia ada anda untuk memperibadikan, apa yang berlaku apabila anggaran itu salah? Sejauh manakah anda yakin bahawa sistem boleh mengetahui dengan tepat apa yang anda sudah tahu?
- Bagaimanakah 'mengaktifkan pengetahuan sedia ada' berbeza daripada hanya bertanya soalan kepada pelajar sebelum [[teacher-role|mengajar]]? Apakah yang akan menjadikan pengaktifan itu benar-benar mendalamkan pembelajaran yang menyusul?

## Pengenalan

Pengaktifan pengetahuan sedia ada ialah salah satu dapatan paling teguh dalam [[learning-sciences|sains pembelajaran]]: pelajar tidak menyerap bahan baharu dalam vakum tetapi memetakannya ke atas skema sedia ada, dan kualiti pemetaan itu menentukan pengekalan dan [[transfer-of-learning|pemindahan]]. Konsep ini menyandarkan pengatur awal Ausubel, pengaktifan pengetahuan sedia ada sebelum pengajaran baharu, latihan pengambilan semula sebagai satu bentuk mengaktifkan dan mengukuhkan apa yang diketahui, dan [[assessment|pentaksiran]] diagnostik tentang apa yang pelajar sudah tahu. Dalam era AI, pengetahuan sedia ada telah memperoleh kepentingan baharu kerana [[generative-ai|AI generatif]] boleh sama ada *menyokong* pengaktifan ([[prompt-engineering|menggesa]] pelajar mengingat semula dan menghubungkan apa yang mereka tahu) atau *memintasnya* sepenuhnya (dengan segera membekalkan jawapan atau kandungan yang diambil awal yang pelajar tidak pernah perlu ambil semula atau integrasikan).

## Peranan pengetahuan sedia ada

- **Ia ialah peramal pembelajaran yang paling kuat.** Dekad [[research-methods-aied|penyelidikan]] menunjukkan bahawa apa yang pelajar sudah tahu berkorelasi dengan [[learning-gains|hasil pembelajaran]] lebih kuat daripada hampir mana-mana faktor lain, kerana maklumat baharu dikodkan relatif kepada model mental sedia ada. Sistem AI yang menyesuaikan dengan keadaan pengetahuan sedia ada setiap pelajar oleh itu amat berpotensi untuk kecekapan dan [[transfer-of-learning|pemindahan]].
- **Berapa lebih kuat, dalam satu perbandingan rawak.** Dua tutor matematik gred kedua yang sebaliknya serupa, yang berbeza hanya pada sama ada pemilihan tugasan mengikut anggaran penguasaan penjejakan pengetahuan Bayesian, tidak menghasilkan perbezaan dalam skor ujian pasca. Pengetahuan sedia ada meramalkan skor tersebut pada η²p = .63 (F(1, 124) = 206.99, p < .001) sementara jujukan adaptif menyumbang η²p = .00 ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner dan Schmalfeldt (2026)]]). Adaptasi menyusun semula urutan latihan; apa yang pelajar bawa kepadanya masih membawa hasil.
- **Pengaktifan penting, bukan sekadar pemilikan.** Mempunyai pengetahuan sedia ada tidak mencukupi — ia mesti diambil semula secara aktif dan dihubungkan dengan bahan baharu. Inilah sebabnya "mengaktifkan pengetahuan sedia ada" ialah langkah [[pedagogy|pengajaran]] standard, dan sebab latihan pengambilan semula (mengingat semula apa yang anda tahu sebelum menambahnya) memperbaiki pembelajaran melebihi pendedahan semula semata-mata.
- **Ia tidak selalu meramalkan siapa yang melakukan kerja yang memacu pembelajaran.** Dalam kajian [[learning-by-teaching|belajar dengan mengajar]] selama lima hari dengan 23 tutor sekolah menengah, skor ujian sebelumnya tidak meramalkan bahagian respons pembinaan pengetahuan yang dihasilkan oleh seorang tutor, dan tutor yang berpengetahuan sedia ada rendah yang membina pengetahuan tamat secara statistik setara dengan rakan yang berpengetahuan sedia ada tinggi ([[knowledge-building-tutor-learning-2026|Ameen et al., 2026]]).
- **Ia membentuk tafsiran.** Pelajar mentafsir maklumat baharu melalui apa yang mereka sudah percaya. Apabila kepercayaan itu salah ([[misconceptions|salah faham]]), pengetahuan sedia ada boleh *mengganggu* pembelajaran, sebab itulah pengajaran mesti mendedahkan dan menangani salah faham dan bukannya menganggap titik permulaan yang neutral.
- **Ia memacu pemodelan pelajar.** Untuk memperibadikan, sistem AI mesti menganggar keadaan pengetahuan sedia ada pelajar — asas [[knowledge-tracing|penjejakan pengetahuan]], pemodelan pelajar, dan [[scaffolding|perancah]] adaptif. Kualiti anggaran ini menentukan sama ada adaptasi benar-benar membantu atau mengelirukan.
- **Kandungan pengetahuan menentukan proses mana yang direkrut oleh latihan.** Sama ada pembelajaran bergantung pada memori atau pada induksi ditetapkan oleh struktur pengetahuan sedia ada sasaran. [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] mengikuti rangka KLI dalam membezakan komponen pengetahuan dengan syarat dan respons malar (fakta, diperoleh melalui memori dan latihan pengambilan semula) daripada yang mempunyai syarat dan respons berubah-ubah (kemahiran, diperoleh melalui induksi dan generalisasi kepada input baharu). Perbezaan itulah sebabnya campuran optimum [[worked-examples|contoh kerja]] dan latihan berbeza bagi kandungan fakta berbanding kandungan kemahiran.

## Pengetahuan sedia ada dalam era AI

AI generatif telah menjadikan pengetahuan sedia ada pertimbangan reka bentuk pusat dan bukannya pemboleh ubah latar belakang:

- **Risiko pemintasan.** [[agentic-ai-pedagogical-best-practice-2026|AI agentik proaktif]] yang mengambil lebih awal dan memaparkan kandungan boleh memintas latihan pengambilan semula yang mengaktifkan pengetahuan sedia ada — pelajar tidak pernah perlu mengingat semula atau mengintegrasikan apa yang mereka tahu sebelum menerima jawapan. Ini salah satu daripada enam risiko pedagogi yang dikenal pasti dalam rangka amalan terbaik pendidikan [[agentic-ai|agentik]], dan ia berhubung terus dengan [[cognitive-offloading|Kebergantungan Berlebihan]] dan prinsip [[desirable-difficulties|kesukaran yang diingini]] bahawa pemprosesan yang memerlukan usaha menyokong pembelajaran yang tahan lama.
- **Pengetahuan sedia ada membentuk corak pemunggahan, bukan hanya hasil.** Dalam satu kajian penulisan sintesis, kluster berpengetahuan sedia ada tinggi dan pemunggahan minimum mengarang 80% esei mereka berbanding 2% bagi kluster pemunggahan paling berat (purata 25.1 gesaan), jadi jumlah gesaan mengesan pengetahuan sedia ada dan bukannya usaha ([[cognitive-offloading-llm-synthesis-writing|Poquet et al. (2026)]]).
- **Jurang faedah bertambah.** Oleh sebab penggunaan AI yang produktif bergantung pada apa yang pelajar sudah tahu, pelajar dengan pengetahuan sedia ada yang lebih kukuh memanfaatkannya dengan lebih baik sementara novis paling cenderung memperlakukannya sebagai pengganti — risiko taburan yang boleh meluaskan jurang pencapaian walaupun akses sama rata ([[lodge-loble-cognitive-offloading-2026|Lodge & Loble (2026)]]).
- **Prapenyediaan dan pengaktifan sebagai reka bentuk.** [[genai-mindtool-generative-learning|Pendekatan mindtool GenAI]] dengan sengaja "menyediakan awal tugasan pembelajaran" dengan mengaktifkan pengetahuan sedia ada dan rasa ingin tahu melalui soalan gesaan, visual yang dijana AI, dan [[metaphors-and-analogies|analogi]] (contohnya, "Apa yang anda sudah tahu tentang ekosistem?") sebelum memperkenalkan kandungan baharu — memodelkan laluan ambil-semula-dan-integrasi dan bukannya laluan pembekalan jawapan.
- **Pemodelan pelajar dan memori.** Sistem AI semakin memodelkan keadaan pengetahuan sedia ada pelajar dan memori [[longitudinal-research|longitudin]] (contohnya, memasukkan keadaan pengetahuan sedia ada dan keluk lupaan ke dalam memori tutoran), membolehkan pengulangan berjarak dan ulang kaji adaptif yang membina atas apa yang setiap pelajar sudah tahu.([[nie-personavlm-long-term-personalization-2026|Nie et al., 2026]])
- **Tuas penyesuaian diperibadikan.** Oleh sebab pelajar berbeza secara meluas dalam pengetahuan sedia ada, penyesuaian mesti ditala kepada individu — hujah teras untuk [[personalized-learning|pembelajaran diperibadikan]] dan [[scaffolding|perancah]] adaptif yang menemui pelajar pada keadaan semasa sebenar mereka dan bukannya andaian purata kelas.
- **Pengetahuan sedia ada ialah satu-satunya ciri pelajar yang menyederhanakan sokongan adaptif.** Pelajar yang sudah tahu kandungan memperoleh lebih banyak (g = .74, 95% CI [.42, 1.05]) daripada mereka yang tidak (g = .63 [.46, .80]), dan kedua-duanya mendapat manfaat, yang sepadan dengan [[adaptive-learning|adaptiviti]] menarik balik bantuan berlebihan dan bukannya pembalikan kepakaran ([[gao-adaptive-support-collaborative-learning-meta-2026|Gao et al., 2026]]).
- **Rangka yang bermula daripada jurang.** [[bridging-instructional-design-framework-math|Rangka reka bentuk pengajaran penghubung]] untuk matematik menganggap kriteria pedagogi yang hilang, bukan alat yang hilang, sebagai masalahnya, dan menjujukkan sumber digital selaras dengan pengetahuan sedia ada yang setiap satunya bertujuan dibina.

## Implikasi untuk reka bentuk AI dalam pendidikan

1. **Aktifkan sebelum membekalkan.** Reka bentuk interaksi AI untuk menggesa pelajar mengambil semula dan menyatakan apa yang mereka sudah tahu sebelum menyediakan kandungan atau jawapan baharu — mengekalkan latihan pengambilan semula dan bukannya memintasnya.
2. **Modelkan keadaan pengetahuan sedia ada pelajar.** Bina pemodelan pelajar dan penyesuaian atas pengetahuan sedia ada yang dianggarkan (dan salah fahamnya), bukan atas keseragaman yang diandaikan, untuk menjadikan personalisasi benar-benar responsif.
3. **Dedahkan dan tangani salah faham.** Apabila pengetahuan sedia ada tidak betul, ia akan mengganggu; pengajaran harus mencungkil dan membetulkan salah faham dan bukannya menambah kandungan baharu di atas asas yang cacat.
4. **Timbangkan tolak ansur geseran.** Mengaktifkan pengetahuan sedia ada menambah kesukaran yang diingini (pengambilan semula, integrasi) yang cenderung dipadamkan oleh lalai AI yang menghapuskan geseran — satu ketegangan untuk diurus secara sengaja dan bukannya dibiarkan diselesaikan oleh automasi secara lalai.

## Salah faham lazim

**"Pengetahuan sedia ada meramalkan siapa yang melakukan kerja kognitif."** Ia meramalkan hasil dengan lebih boleh dipercayai daripada ia meramalkan tingkah laku. Dalam kajian belajar dengan mengajar selama lima hari dengan **23 tutor sekolah menengah**, skor ujian sebelumnya **tidak** meramalkan bahagian respons pembinaan pengetahuan yang dihasilkan oleh seorang tutor, dan tutor yang berpengetahuan sedia ada rendah berusaha membina pengetahuan dan bukannya beralih kepada kurang. Siapa yang terlibat dalam perjuangan produktif bukan semata-mata siapa yang hadir dengan paling banyak pengetahuan.

**"Pemunggahan ialah ciri pelajar yang stabil, jadi pelajar yang sama memunggah jumlah yang sama di mana-mana."** Ia mengesan pengetahuan sedia ada dalam tugasan itu. Dalam satu kajian penulisan sintesis, **kluster berpengetahuan sedia ada tinggi dan pemunggahan minimum mengarang 80% esei mereka berbanding 2% bagi kluster pemunggahan paling berat**. Pemunggahan oleh itu sebahagian besarnya tindak balas kepada apa yang pelajar sudah ada dan apa yang dituntut oleh tugasan, yang menjadikannya pemboleh ubah reka bentuk dan bukannya pemboleh ubah perwatakan.

**"Pelajar dengan pengetahuan sedia ada yang kurang memerlukan lebih banyak sokongan AI."** Itulah arah yang paling mungkin meluaskan jurang, kerana corak pemunggahan yang diukur menumpukan kehilangan kepengarangan di tempat pengetahuan sedia ada paling tipis. Sokongan yang membekalkan kerja kepada pelajar yang paling kurang bersedia untuk mengesan penggantian itu menghapuskan aktiviti yang akan membina pengetahuan yang hilang.

**"Pengetahuan sedia ada ialah input tetap yang tidak boleh diubah oleh kursus."** Ia ialah faktor yang paling berat pemberatannya dalam pembelajaran baharu, yang menjadikan pembinaannya tugasan berleveraj tertinggi dan bukannya syarat latar belakang — sebab pengetahuan domain ialah intervensi tersendiri, bukan sekadar kovariat.
