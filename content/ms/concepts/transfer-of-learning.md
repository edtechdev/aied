---
title: "Pemindahan Pembelajaran"
created: "2026-12-14T13:17:45-05:00"
updated: "2026-12-14T13:17:45-05:00"
translation_of: "concepts/transfer-of-learning"
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pemindahan Pembelajaran** — sejauh mana pengetahuan atau kemahiran yang diperoleh dalam satu konteks (misalnya, latihan dengan alat AI) kekal dan terpakai dalam konteks yang berbeza (misalnya, prestasi bebas tanpa alat itu). Dalam [[ai-education|AI dalam pendidikan]], pemindahan ialah persoalan terbuka yang utama: sama ada keuntungan prestasi yang ditunjukkan pelajar *dengan* alat AI diterjemah menjadi pembelajaran tahan lama yang dapat mereka tunjukkan *tanpa* alat itu.

## Soalan untuk difikirkan

- Ini corak yang mencolok: pelajar sering menunjukkan keuntungan segera pada tugasan berbantukan AI, namun keuntungan itu boleh lenyap — atau bahkan berbalik — apabila AI dibuang. Sebelum membaca penjelasan, mengapa anda fikir alat yang jelas membantu pada saat itu boleh akhirnya meninggalkan pelajar lebih teruk tanpanya?
- Ingat sesuatu yang anda belajar lakukan dengan tutor, kalkulator atau pembantu dan kemudian terpaksa lakukan sendiri. Adakah kemahiran itu terbawa, atau adakah anda berasa bergantung pada bantuan itu? Apa yang berbeza tentang pengalaman yang berpindah dengan baik berbanding yang tidak?
- Intuisi lazim ialah "latihan ialah latihan" — bahawa melakukan tugasan dengan bantuan membina kemahiran yang sama seperti melakukannya sendiri. Di manakah intuisi itu boleh mengelirukan, terutamanya apabila bantuan itu ialah AI yang menyelesaikan penaakulan untuk anda dan bukannya membimbing anda melaluinya?
- Perbezaannya ialah antara "kesan dengan" teknologi dan "kesan daripada" teknologi: berprestasi lebih baik semasa menggunakan alat itu berbanding menjadi lebih berkemampuan tanpanya. Jika anda seorang pengajar, pereka bentuk atau pelajar, yang manakah matlamat sebenar anda, dan bagaimana anda tahu anda telah mencapainya?
- Bukti mencadangkan berapa banyak kerja kognitif yang anda wakilkan itu penting: memunggah tugasan permukaan seperti tatabahasa kurang merosakkan pemindahan berbanding memunggah penaakulan dan struktur yang mendalam. Fikirkan kali terakhir anda menggunakan AI pada sesuatu tugasan. "Lapisan" manakah yang anda wakilkan, dan apa yang diramalkan oleh pilihan anda tentang apa yang akan anda kekalkan?
- Beberapa syarat mungkin menyokong pemindahan positif: [[pedagogy|strategi pedagogi]] dan [[guardrails|pagar keselamatan]], pemudaran sokongan, kalibrasi kepada kesediaan pelajar. Jika anda mereka bentuk (atau menjadi pengguna) alat pembelajaran AI, apa yang akan anda tuntut supaya keuntungan semasa menggunakannya menjadi keupayaan tahan lama tanpanya?

## Pengenalan

Pemindahan pembelajaran ialah kebimbangan asas dalam [[research-methods-aied|penyelidikan]] pendidikan, dan alat AI telah menjadikannya mendesak. Corak empirikal penentu yang didokumentasikan merentas kajian AI dalam pendidikan ialah **paradoks pemindahan**: pelajar yang menggunakan AI biasanya menunjukkan keuntungan segera yang boleh diukur pada tugasan di mana AI tersedia, tetapi keuntungan itu sering gagal kekal — atau bahkan berbalik — apabila AI dibuang dan pelajar mesti menunjukkan kefahaman secara bebas. Corak ini melibatkan [[cognitive-offloading|Pergantungan Berlebihan]], Teori Beban Kognitif dan [[metacognition|metakognisi]] sebagai mekanisme yang beroperasi, dan berkait langsung dengan perdebatan tentang reka bentuk [[intelligent-tutoring|Tutoran AI]].

Kesediaan bukan pemindahan: latihan pertuturan berbantukan AI dikaitkan dengan [[anxiety-and-stress|kebimbangan]] bertutur yang lebih rendah dan kesanggupan berkomunikasi dengan manusia yang lebih tinggi, namun kedua-dua kajian itu tidak memerhati pertuturan manusia, meninggalkan laluan daripada raptai AI kepada keupayaan komunikatif manusia sebagai cadangan pedagogi yang belum diuji ([[ai-speaking-practice-communicative-readiness-2026|Wang & Li (2026)]]).

### Paradoks pemindahan

Pelajar yang menggunakan AI biasanya menunjukkan **keuntungan segera yang boleh diukur** pada tugasan di mana AI tersedia. Namun apabila AI dibuang:

- Kesan menjadi **bercampur atau negatif**
- Keuntungan sering **gagal berpindah** ke tetapan yang tidak ditaksir
- Pelajar mungkin menjadi **bergantung pada alat itu** dengan mengorbankan penaakulan bebas

Asas bukti, yang disintesis dalam tinjauan [[stanford-evidence-base-ai-k12-2026|Stanford Evidence Base on AI in K-12]], adalah konsisten merentas domain:

| Kajian | Konteks | Kesan Segera | Kesan Pemindahan | Mekanisme |
|---|---|---|---|---|
| Bastani et al. (2025) | Matematik sekolah menengah | Gred latihan lebih tinggi | **~17% lebih teruk** pada peperiksaan akhir buku tertutup | Chatbot tujuan umum melakukan kerja itu |
| Chen et al. (2025) | Kerja rumah pengaturcaraan | Skor kerja rumah lebih tinggi | **Tiada peningkatan** pada peperiksaan tanpa bantuan | [[llm|LLM]]-Tutor menyelesaikan masalah untuk pelajar |
| Lehmann et al. (2025) | Pengaturcaraan | Lebih banyak topik diliputi | **Merosakkan kefahaman**; jurang melebar | AI umum untuk pelajar berpengetahuan sedia ada rendah |
| Stadler et al. (2024) | Penyelidikan akademik | Penyiapan tugasan lebih pantas | **Penaakulan berkualiti lebih rendah** berbanding carian | [[student-engagement|Penglibatan]] kognitif berkurang |
| Kosmyna et al. (2025) | Penulisan esei | Kualiti esei lebih tinggi | **83% gagal mengingat** petikan mereka sendiri | Kepengarangan diserahkan |

Kelima-lima kajian menunjukkan corak **pemindahan negatif atau nol** apabila AI tujuan umum menjadi intervensi.

### Mekanisme yang melemahkan pemindahan

**Penggantian metakognitif.** AI yang menyelesaikan penaakulan mengurangkan peluang pelajar memantau kefahaman mereka sendiri dan memilih strategi. Pelajar yang menggunakan AI kurang mampu menjelaskan jawapan mereka apabila ditanya. Ini berkait dengan penyelidikan [[metacognition|metakognisi]] tentang pemantauan kendiri dan [[vibe-compiler-metacognition-genai-agency-2026|bukti bahawa kursus berstruktur meningkatkan kompetensi metakognitif manakala pembantu LLM mentah tidak]].

**Penindasan beban germane.** AI tujuan umum mengurangkan bukan sahaja beban kognitif luaran (yang mengganggu) tetapi juga beban *germane* — usaha mental produktif yang mengekod pengetahuan tahan lama. Latihan yang lebih mudah terasa lebih baik tetapi menyimpan jejak yang lebih lemah. Lihat Teori Beban Kognitif dan perbezaan antara [[stanford-evidence-base-ai-k12-2026|AI khusus tutoran berbanding AI umum]].

**Pergantungan berlebihan / pembalikan kepakaran.** Novis yang diberi jawapan tidak membina skema. AI umum memberi jawapan; tutoran berkesan memberi bimbingan berstruktur. Apabila novis diberi jalan pintas aras pakar, pembelajaran terganggu — prinsip [[desirable-difficulties|kesukaran yang diingini]] secara terbalik.

**Prestasi yang bergantung pada alat.** Pelajar mungkin mengoptimumkan untuk kemampuan khusus alat AI ([[prompt-engineering|kejuruteraan prompt]], pergantungan pada struktur kod yang dijana) dan bukannya membina generalisasi domain — satu bentuk [[cognitive-offloading-speedup-illusion|pemunggahan kognitif]] yang terasa produktif tetapi menggantikan pembelajaran tahan lama.

Bilik darjah yang dilindungi juga boleh mengajar tabiat yang salah: [[shi-genai-experiential-learning-management-education-2026|Shi, Dai & Zhang (2026)]] memberi amaran bahawa [[simulation|simulasi]] dengan peraturan yang ditetapkan lebih awal menyaring ketidakpastian dan mengukuhkan pematuhan peraturan, jadi tabiat keputusan yang terbentuk di dalamnya boleh menjadi liabiliti kognitif apabila pelajar berhadapan dengan kepentingan bersaing dan maklumat tidak lengkap dalam tetapan sebenar.
**Pemunggahan peka lapisan dan pemindahan.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]] menguji secara langsung perbezaan Salomon, Perkins & Globerson tentang "kesan dengan vs. kesan daripada teknologi" dalam penulisan berbantukan [[generative-ai|GenAI]]: kuasi-eksperimen lapan minggu mendapati kerjasama AI terbuka memaksimumkan prestasi penulisan yang disokong tetapi menghasilkan hasil pemindahan dekat tanpa AI bebas yang *paling rendah*, manakala sokongan terbatas dengan refleksi mengekalkan kompetensi bebas. Lapisan pemunggahan yang lebih mendalam (penaakulan, struktur) meramalkan pemindahan yang lebih teruk daripada lapisan permukaan (tatabahasa). Ini bukti bilik darjah langsung bahawa keuntungan prestasi *dengan* sokongan AI tidak berpindah kepada prestasi bebas *daripada* sokongan — dan bahawa kedalaman pendelegasian, bukan hanya sama ada AI digunakan, membentuk pemindahan.

Satu contoh pelengkap, walaupun terkeliru, datang dari [[physics-education|fizik]]: reka bentuk semula kursus pengenalan fizik nuklear dan zarah di Ruhr University Bochum ([[ai-particle-physics-education-redesign-2026|Mikhasenko et al., 2026]]) menyebabkan pelajar berjaya menyelesaikan masalah penyelidikan kolaboratif yang kaya sumber dengan bantuan AI, namun pelajar yang sama memperoleh purata 20.6/80 pada peperiksaan bertulis konvensional tanpa bantuan, dengan beberapa percubaan serius tidak mampu menyelesaikan pengiraan standard. Penulis membaca ini sebagai bukti bahawa prestasi yang disokong tidak secara automatik berpindah kepada prestasi tanpa bantuan, dan remedinya ialah reka bentuk yang disengajakan: menjadikan peperiksaan bertulis satu-satunya penentu gred, melepaskan masalah tutorial lebih awal supaya masa kelas menjadi perbincangan yang telah disediakan, dan menambah persediaan prasyarat, contoh bersepadu dan pengukuhan di sekitar kerja penerokaan yang dibenarkan AI.

Cerminan sebaliknya ialah [[deskilling|penyahkemahiran]], di mana sesuatu keupayaan tidak pernah terbentuk atau pudar kerana tidak digunakan.

## Syarat yang menyokong pemindahan positif

Bukti terhad mencadangkan pemindahan mungkin apabila:

- **Pagar keselamatan pedagogi hadir** — petunjuk langkah demi langkah, sasaran [[misconceptions|salah faham]], [[socratic-method|penyoalan Sokratik]] (varian tutoran Bastani et al., 2025)
- **Strategi tradisional dikekalkan** — mencatat nota bersama penggunaan AI meningkatkan pengekalan (Kreijkes et al., 2026)
- **AI digunakan untuk latihan [[formative-assessment|formatif]], bukan [[summative-assessment|sumatif]]** — perancah semasa pembelajaran, bukan semasa pentaksiran
- **Format latihan dipadankan dengan pengetahuan yang dipindahkan.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] mendapati keuntungan latihan pengambilan semula kerap gagal berpindah kepada masalah yang tidak biasa — ia menguatkan memori untuk sesuatu prosedur tanpa membolehkan penggunaannya dalam konteks baharu — dan bahawa generalisasi tahan lama kepada aplikasi novel memerlukan pemadanan latihan dengan contoh bersepadu yang menyokong induksi kemahiran; nisbah contoh–masalah optimum oleh itu bergantung pada sama ada kandungan itu fakta verbatim atau kemahiran yang boleh digeneralisasikan.
- **Kepakaran pelajar dikalibrasi** — alat menyesuaikan sokongan kepada kesediaan dan bukannya lalai kepada bantuan penuh

- **Pemindahan sebagai kriteria yang memisahkan pembelajaran daripada bantuan.** [[yan-agentivism-learning-theory-ai-2026|Yan dan Gašević (2026)]] membina teori pembelajaran manusia-AI mereka di sekitar pemindahan di bawah sokongan yang berkurang: prestasi yang disokong dikira sebagai pembelajaran hanya jika keupayaan itu kekal apabila sokongan ditarik balik, yang menjadikan pemindahan ujian dan bukannya satu hasil antara beberapa. Cadangan mereka bersifat berarah, iaitu menghendaki semakan sumber atau justifikasi semasa kerja yang disokong AI sepatutnya menambah baik prestasi tertunda, manakala pendelegasian berulang dengan geseran rendah tanpa rekonstruksi sepatutnya melemahkan kalibrasi pelajar terhadap kompetensi mereka sendiri.

- **Bimbingan terletak bersama kerja.** Berbanding corak pemindahan negatif dalam jadual di atas, perbandingan 36 peserta mendapati pelajar yang dibantu oleh robot meja mengekalkan skor mereka pada 7.0/10 apabila bantuan ditarik balik manakala pelajar berbantukan ChatGPT jatuh ke 4.4/10, skor pemindahan jangka pendek 60% lebih tinggi ([[aifred-desk-robotic-ai-guidance-2026|Orlando et al. (2026)]]). Hasilnya ialah pemindahan jangka pendek yang diukur kira-kira 35 minit selepas tugasan, tanpa ujian pengekalan tertunda, dalam 36 peserta di satu kampus.

Ini selaras dengan penyelidikan [[intelligent-tutoring|Tutoran AI]] yang menunjukkan alat khusus tutoran dengan pagar keselamatan pedagogi mengatasi [[conversational-ai|chatbot]] tujuan umum, dan dengan prinsip [[scaffolding|perancah]] tentang pemudaran sokongan apabila kompetensi berkembang.

### Soalan yang belum terjawab

1. **Skala masa:** Adakah pemindahan bertambah baik sepanjang minggu atau bulan penggunaan, atau adakah pergantungan semakin mendalam?
2. **Perbezaan domain:** Adakah pemindahan lebih baik dalam domain berstruktur baik (matematik) berbanding domain berstruktur longgar (penulisan)?
3. **Perbezaan individu:** Adakah pelajar ber[[prior-knowledge|pengetahuan sedia ada]] tinggi mengalami kehilangan pemindahan yang lebih sedikit daripada novis?
4. **Remediasi kemahiran:** Bolehkah sesi latihan "AI dimatikan" yang eksplisit membalikkan pergantungan alat?

Persoalan skala masa kini mempunyai formalisasi. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] menamakan selang pasca-penarikan itu *pencucian kognitif* dan memberikan empat hasil calon: lantunan elastik, dataran tinggi separa, perancah terpendam dan pemulihan berlebihan. Keterbalikan, hujah kertas itu, ialah apa yang menentukan keterukan, dan ia mencadangkan protokol tiga lengan selama dua puluh dua minggu yang boleh dipradaftar untuk mengukurnya. Kajian di atas menguji pemindahan beberapa jam selepas bantuan berakhir, jadi minggu-minggu selepasnya ialah bahagian soalan terbuka pertama yang benar-benar kekal tidak terukur.

Jurang itu juga tidak terbatas pada kajian di atas. Satu tinjauan terhadap 41 kajian ESL/EFL penulisan akademik berbantukan GenAI mendapati satu, Tekir, yang menggunakan ujian pasca tertunda untuk memeriksa sama ada keuntungan reflektif kekal, dan tiada yang menunjukkan keuntungan yang bertahan selepas penarikan alat. Tiada kajian lain yang disertakan kembali kepada penulis yang sama apabila model itu tiada, jadi dalam domain ini selang pasca-penarikan bukanlah diukur secara nipis tetapi tidak diukur sama sekali ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo dan Ithindi, 2026]]).

**Menarik balik alat mengubah syarat dan bukannya tugasan, jadi ujian semula tugasan yang sama mengukur kemandirian dan bukan pemindahan.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]] mencadangkan penskoran pembelajaran yang dimediasi AI melalui kompetensi sisa: prestasi bebas selepas AI dibuang, dirujuk kepada garis dasar dan dilaporkan pada satu daripada empat aras. Hanya dua yang paling luar, pemindahan dekat dan jauh, ialah pemindahan dalam erti ketat, manakala dua yang pertama menguji penarikan dan kelewatan. Perakaunan yang sama menjadikan pergantungan sesuatu yang boleh diukur, kerana dua pelajar boleh menunjukkan penurunan yang sama daripada bersokong kepada bebas manakala seorang memperoleh jauh lebih banyak pada ukuran tanpa bantuan. Ia kertas teori tanpa data, dan sumbangannya ialah perakaunan dan bukannya bukti bahawa mana-mana program menghasilkan kompetensi sisa.

Pemindahan merentas bahasa ialah bentuk paling nipis dalam rekod. Dalam kajian [[english-education|EAP]] selama lima belas minggu di Arab Saudi, dakwaan bahawa strategi hujah terbawa ke dalam bahasa Arab bersandar pada 18 segmen laporan kendiri daripada 330 refleksi yang dikodkan, dan tiada tugasan hujah dijalankan dalam bahasa pertama untuk memeriksanya; log yang sama yang membekalkan bukti juga membekalkan arahan untuk merefleksi. Pemindahan laporan kendiri ialah kenyataan tentang apa yang pelajar percaya mereka lakukan, dan ia tidak dapat memisahkan generalisasi daripada pelajar yang belajar apa yang sepatutnya terkandung dalam sesuatu refleksi ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**Bantuan yang menaikkan skor mungkin tidak bertahan selepas penarikan dirinya sendiri.** [[wan-ai-radiology-education-meta-analysis-2026|Wan et al. (2026)]] mengumpulkan 23 percubaan rawak pengajaran radiologi berbantukan AI dan mendapati keuntungan besar pada prestasi ujian jangka pendek (g = 0.96, 95% CI 0.75–1.16), tetapi hanya empat percubaan dengan 252 pelajar menilai interpretasi tanpa alat itu, dan itu terlalu heterogen untuk dikumpulkan (I² = 89.5%; selang ramalan −0.60 hingga 3.07). Penulis menamakan pengekalan dan pemindahan tanpa bantuan sebagai hasil yang belum diukur oleh bidang ini.

### Kaitan dengan konsep berkaitan

Pemindahan pembelajaran berkait dengan [[metacognition|metakognisi]] (pemantauan kendiri kefahaman), Teori Beban Kognitif (beban germane berbanding luaran), [[desirable-difficulties|kesukaran yang diingini]] (pergulatan produktif), [[scaffolding|perancah]] (pemudaran sokongan), [[cognitive-offloading|Pergantungan Berlebihan]] (pergantungan alat), dan [[sociocultural-learning|pembelajaran sosiobudaya]] (AI tujuan umum beroperasi di luar ZPD dengan menyelesaikan kerja untuk pelajar). Ia ialah jambatan antara prestasi yang disokong dan pembelajaran sebenar — perbezaan antara [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]] dan persoalan utama bagi keberkesanan [[intelligent-tutoring|Tutoran AI]].

**Ujian kedua tanpa AI datang daripada kajian bilik darjah, bukan tinjauan.** [[error-based-instruction-challenge-ai-stem-2026|Agastine dan Badhri Narayanaa (2026)]] mengukur pemindahan tertunda dengan AI dibuang merentas 12 bilik darjah fizik yang ditetapkan lebih awal: 459 daripada 480 pelajar menyelesaikan ujian tanpa AI, dan keadaan kritikan ralat mengekalkan kelebihan aras bilik darjah yang kekal apabila mana-mana bilik darjah tunggal dikecualikan. Reka bentuknya tidak rawak, jadi anggaran bersandar pada pelarasan garis dasar dan pemodelan aras bilik darjah, tetapi ia salah satu daripada beberapa percubaan untuk menguji sama ada kerja kritikan ralat terbawa melepasi alat itu.
## Salah faham lazim

**"Keuntungan pada tugasan berbantukan AI menunjukkan pembelajaran yang boleh dipindahkan."** Corak sebaliknya ialah apa yang ditemui bukti: **kelima-lima kajian** dalam sintesis yang dilaporkan di sini menunjukkan **pemindahan negatif atau nol** apabila AI tujuan umum menjadi intervensi — pelajar matematik sekolah menengah dengan gred latihan lebih tinggi memperoleh **kira-kira 17% lebih teruk** pada peperiksaan akhir buku tertutup, dan satu kajian penulisan esei di mana **83% gagal mengingat petikan mereka sendiri**. Prestasi bersokong segera ialah ukuran paling kurang boleh dipindahkan yang tersedia.

**"Jika pelajar boleh melakukannya dengan AI, mereka boleh melakukannya."** Itu takrif kegagalan dan bukannya ketiadaannya. Pemindahan memerlukan keupayaan itu bertahan selepas penarikan sokongan, dan kajian yang menguji penarikan mendapati keupayaan itu terletak pada alat. Pelajar yang boleh menghasilkan artifak manakala penaakulan dilakukan di tempat lain telah dilatih dalam kemahiran yang berbeza: mengendalikan alat.

**"Pemindahan datang daripada model yang lebih berkemampuan."** Pemindahan datang daripada syarat yang menghasilkannya — keumuman latihan, kebolehubahan konteks, dan sejauh mana pelajar menjana penaakulan itu sendiri. Keupayaan model menaikkan siling prestasi bersokong dan tidak melakukan apa-apa yang khusus untuk apa yang tinggal apabila model tiada.

**"Bimbingan sentiasa menyokong pemindahan, jadi lebih banyak bimbingan lebih baik."** Bimbingan yang melakukan penaakulan menggantikan proses yang menjadi pergantungan pemindahan. Perbezaannya ialah antara bantuan yang membiarkan pelajar menjana langkah seterusnya dan bantuan yang menjananya untuk mereka — dan hanya yang pertama berada di sisi pemindahan garisan itu.
