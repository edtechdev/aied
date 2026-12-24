---
title: Taksonomi Bloom
created: "2026-12-14T14:30:00-05:00"
updated: "2026-12-14T14:30:00-05:00"
translation_of: "concepts/bloom-taxonomy"
source_updated: "2026-11-26T03:25:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
research_method: [literature review]
confidence: high
foundations: [theories-and-frameworks, learning-design, curriculum-design, critical-thinking]
pedagogy: [learning-theories, metacognition, icap-framework, mastery-learning, scaffolding, inquiry-based-learning]
assessment: [assessment, automated-question-generation, automated-assessment, educational-measurement, formative-assessment, assessment-validity]
technology: [generative-ai, llm, machine-learning, educational-nlp]
methods: [quantitative-research, qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [learning-theories, critical-thinking, metacognition, icap-framework, tpack, mastery-learning, scaffolding, inquiry-based-learning, automated-question-generation, automated-assessment, educational-measurement, assessment-validity, formative-assessment, generative-ai, llm, machine-learning, cognitive-offloading, higher-ed, k-12, curriculum-design]
connected_articles: [austin-bloom-taxonomy-generative-ai-2026, bloom-aligned-educational-control-llms, bloom-classifier-ai-assisted-questions-2026, bloom-taxonomy-llm-item-classification-2026, cross-dataset-bloom-question-classification, hamzah-reusable-skill-files-assessment-generation-2026, llm-educational-question-cognitive-depth, luo-ibl-patterns-llm-bloom-2026, stewart-tag-question-categorization-competency-2026, student-cognitive-offloading-ai-higher-ed-2026, student-llm-use-ai-question-difficulty-data-science-2026]

---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Sintesis:** Taksonomi Bloom menjalankan dua kerja berbeza dalam [[ai-education|AI dalam pendidikan]], dan mencampuradukkannya menyebabkan sebahagian besar pertikaian bidang ini tentangnya. Sebagai **instrumen pengelasan** ia mengekod aras kognitif item dan output mesin, dan semakin banyak karya menunjukkan kod itu rapuh: pengelas yang dilatih pada bank item terkurasi manusia runtuh pada soalan yang dijana AI, aras yang dimaksudkan menjelaskan hampir tiada kesukaran empirikal sesuatu item, dan persetujuan AI berbanding fakulti paling baik sederhana. Sebagai **rangka kerja reka bentuk dan penjujukan** ia menyusun tuntutan kognitif, dan di sini [[generative-ai|AI generatif]] telah mendorong semakan semula dan bukannya persaraan — rekursi artifak-dahulu, urutan terbalik dan rangka kerja yang mengukur sama ada bantuan itu memperancah atau memintas. Taksonomi ini lebih baik diperlakukan sebagai perbendaharaan kata bersama yang labelnya perlu disahkan daripada sebagai tangga yang anak-anak tangganya meramalkan pembelajaran.

## Soalan untuk difikirkan

- Apabila anda melabelkan sesuatu soalan sebagai "analisis" atau "nilai", apakah bukti yang anda ada bahawa pelajar yang menjawabnya benar-benar melakukan kerja kognitif itu?
- Jika pengelas boleh menandakan aras Bloom sesuatu item, adakah itu memberitahu anda apa-apa tentang betapa sukarnya item itu, atau hanya tentang cara ia dirumuskan?
- Seorang pelajar menyerahkan esei lancar yang dihasilkan dengan AI. Aras Bloom manakah yang dibuktikan oleh artifak itu, dan yang mana oleh prosesnya?
- Adakah "pemikiran aras tinggi" sentiasa menjadi sasaran, atau adakah kefasihan asas kadang-kadang memerlukan anak tangga yang lebih rendah dahulu?
- Siapa yang menyemak output AI terhadap aras yang direka bentuk untuk dicetuskan oleh tugasan itu — pelajar, pengajar, atau sistem?

## Pengenalan

Taksonomi Bloom ialah perbendaharaan kata yang paling luas digunakan untuk memperihalkan tuntutan kognitif tugasan pembelajaran, dan dalam AI dalam pendidikan ia jarang neutral. Ia muncul sebagai skema pengekodan bagi sesuatu bank pentaksiran, sebagai sasaran yang hendak dicapai oleh [[scaffolding|perancah]], sebagai metrik bagi apa yang boleh dihasilkan oleh [[llm|model bahasa besar]], dan sebagai struktur warisan yang dikatakan telah dipecahkan oleh [[generative-ai|AI generatif]]. Taksonomi 1956 menyusun objektif pendidikan daripada Mengingat hingga Menilai; semakan Anderson dan Krathwohl 2001 menamakan semula dan menyusun semulanya menjadi enam aras yang lazimnya dimaksudkan sekarang — Mengingat, Memahami, Mengaplikasi, Menganalisis, Menilai, Mencipta. Piramid yang biasa dilihat ialah singkatan visual kemudian, bukan sebahagian daripada kedua-dua versi itu.

Kegunaan konstruk itu dalam bidang ini datang daripada sifatnya sebagai *perbendaharaan kata bersama*. Risikonya datang daripada diperlakukan sebagai *pengukuran*. Label aras memperihalkan operasi kognitif yang bertujuan dicetuskan oleh sesuatu tugasan; ia tidak memperihalkan operasi yang dilakukan oleh pelajar, kesukaran item itu, atau kualiti hasilnya. Sebahagian besar literatur era AI ialah hujah tentang yang mana antara tiga perkara itu boleh dibawa oleh label Bloom.

## Dua kerja: instrumen pengelasan dan rangka kerja reka bentuk

Kerja pertama bersifat instrumental. Penyelidik dan sistem menggunakan taksonomi untuk mengekod item dan output pada skala besar: bank pentaksiran yang ditandakan mengikut aras, soalan model yang disusun mengikut aras yang kelihatan dituntutnya, kerja pelajar yang diwakilkan dikelaskan mengikut operasi kognitif yang diserahkan. Inilah kerja yang paling keras diuji, dan hasilnya menyedarkan.

Kerja kedua bersifat arkitektonik. Taksonomi menyusun apa yang diminta pelajar lakukan, dan oleh itu ia membentuk [[curriculum-design|kurikulum]], jujukan tugasan dan [[rubrics|rubrik]]. Di sini persoalannya bukan sama ada label itu tepat tetapi sama ada susunannya betul — dan sama ada ia masih bertahan apabila mesin boleh menghasilkan artifak di puncak susunan itu. Kedua-dua kerja itu gagal secara berbeza: instrumen pengelasan gagal apabila labelnya tidak bertahan ketika bersentuhan dengan item sebenar; rangka kerja reka bentuk gagal apabila jujukannya tidak lagi memperihalkan bagaimana pembelajaran berlaku.

## Bloom sebagai instrumen pengelasan dalam AIEd

Pengelasan Bloom automatik ialah subbidang yang sudah mantap dengan masalah generalisasi yang masih hidup. Model yang dilatih pada bank item terkurasi yang ditulis manusia berprestasi baik dalam taburan dan lemah di tempat lain. Pengelas yang memperoleh F1 makro 0.88 pada banknya sendiri menjunam kepada 0.48 dan 0.20 pada dua set soalan yang dijana AI. Penulis menjejak kehilangan itu kepada hampir tiadanya kata kerja pencetus Bloom yang eksplisit dalam teks yang dijana dan bukannya kepada saiz model: item yang dijana purata jauh lebih banyak perkataan (18.2 berbanding 9.3) dan hanya berkongsi median 10.5% kata kerja pencetus dengan korpus terkurasi ([[bloom-classifier-ai-assisted-questions-2026|Castanares et al., 2026]]). Kerja rentas set data menceritakan kisah yang sama: model pembelajaran mesin terselia dan pembelajaran mendalam merosot dengan ketara pada set data yang tidak dilihat, manakala [[llm|LLM]] yang diberi contoh dalam konteks dan kata kerja tindakan khusus kursus kekal stabil ([[cross-dataset-bloom-question-classification|Cross-dataset Bloom classification, 2026]]).

Persetujuan dengan manusia juga terhad. Satu alat pemetaan kurikulum yang digunakan pada 62 soalan farmakoterapi mencapai persetujuan 59.7% dengan tanda fakulti pada Taksonomi Bloom (κ Cohen = 0.57) — yang terkuat antara empat rangka kerja kompetensi yang diuji, dan masih hanya sederhana ([[stewart-tag-question-categorization-competency-2026|Stewart et al., 2026]]). Satu LLM yang mengelaskan 265 item matematik bersetuju dengan pengekod pakar hanya secara sederhana (κ = .22) dan menarik item ke arah jalur Mengaplikasi/Menganalisis ([[bloom-taxonomy-llm-item-classification-2026|Altaweel & Moussa, 2026]]).

## Apa yang diramal dan tidak diramal oleh label aras

Penemuan paling tajam ialah aras Bloom yang dimaksudkan memberitahu hampir tiada apa-apa tentang cara sesuatu item berkelakuan. Merentas 265 item matematik empat pilihan daripada peperiksaan berpusat, aras yang dimaksudkan menjelaskan kurang daripada 5% varians dalam kesukaran empirikal (ε² = .043) dan tiada varians dalam diskriminasi, manakala pengelasan LLM bersetuju dengan pakar hanya secara sederhana ([[bloom-taxonomy-llm-item-classification-2026|Altaweel & Moussa, 2026]]). Corak itu berulang di sisi penjanaan: dalam kajian bilik darjah sains data 10 minggu, label kesukaran yang dijana berkorelasi dengan aras Bloom yang dijana bersama hampir sempurna tetapi tidak sama sekali dengan kesukaran empirikal ([[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang, 2026]]). Label menjejaki perumusan yang diminta daripada model, bukan pemikiran yang mesti dilakukan oleh pelajar.

Inilah sebabnya taksonomi ini tergolong di samping [[educational-measurement|pengukuran pendidikan]] dan [[assessment-validity|kesahan]] dan bukannya di dalamnya. Kod Bloom ialah dakwaan tentang tuntutan kognitif yang dimaksudkan; sama ada dakwaan itu bertahan ialah persoalan pengukuran, dan bukti mengatakan ia lazimnya tidak bertahan.

## Bloom sebagai rangka kerja reka bentuk dan penjujukan

Kerja reka bentuk telah menghasilkan hujah era AI yang lebih berakibat. Austin, Gulya dan Kassorla berhujah bahawa [[generative-ai|AI generatif]] memutuskan andaian yang menjadi dasar penggunaan taksonomi dalam [[assessment|pentaksiran]] — iaitu bahawa produk siap membuktikan pemikiran yang menghasilkannya ([[austin-bloom-taxonomy-generative-ai-2026|Austin et al., 2026]]). Bacaan mereka bersifat sejarah sama banyaknya dengan teknikal: piramid itu ialah salah baca terhadap taksonomi yang bersifat hierarki dari segi niat tetapi tidak pernah dilukis begitu, dan imej tangga itulah yang membuatkan produk kelihatan seperti bukti. Respons mereka mengekalkan enam aras dan mengubah susunan atau titik masuknya. Bloom terbalik bermula pada Mencipta dan menurun, jadi kebergantungan pada alat itu paling tinggi di tempat pelajar paling sedikit mempunyai sesuatu untuk menyemaknya; UnBlooms menggeneralisasikan gerakan itu kepada rekursi artifak-dahulu, di mana bukti yang boleh ditaksir ialah persoalan, penyesuaian dan arahan yang dikenakan pelajar pada draf yang dihasilkan mesin.

Satu garis selari mengukur persoalan reka bentuk itu secara langsung. Rangka kerja sejajar Bloom untuk [[llm|LLM]] memperlakukan "kawalan pendidikan" sebagai keupayaan untuk memelihara niat pengajaran sesuatu tugasan sambil mengalihkan tuntutan kognitifnya ke arah aras yang lebih tinggi — metrik untuk sama ada bantuan itu memperancah atau memintas ([[bloom-aligned-educational-control-llms|Bloom-aligned educational control, 2026]]). Yang lain menggunakan aras itu secara analitik: kajian penerokaan terhadap pelajar yang bekerja dengan LLM semasa tugasan penulisan sains data [[inquiry-based-learning|berasaskan inkuiri]] mengenal pasti empat belas corak interaksi yang teragih merentas aras kognitif ([[luo-ibl-patterns-llm-bloom-2026|Luo et al., 2026]]), dan penilaian enam model mendapati bahawa sistem menjana item ingatan fakta dengan baik dan item aras tinggi dengan lemah ([[llm-educational-question-cognitive-depth|Wang et al., 2026]]).

## Implikasi untuk amalan

- **Pengajar.** Labelkan tugasan mengikut apa yang mesti dilakukan pelajar, kemudian semak label itu terhadap cara mereka sebenarnya berprestasi. Kedua-duanya bersetuju lebih jarang daripada yang dicadangkan oleh perbendaharaan kata ini.
- **Pengajar.** Apabila produknya boleh dihasilkan mesin, gredkan soal siasatnya: apa yang pelajar tanyakan, apa yang mereka ubah, apa yang mereka tolak.
- **Pereka bentuk pentaksiran.** Uji beberapa item dengan pelajar sebelum mempercayai aras yang dimaksudkan, dan uji mana-mana pengelas pada item daripada kursus anda sendiri dan bukannya bank yang digunakan untuk memadankannya.
- **Ketua program.** Kekalkan enam aras sebagai perbendaharaan kata untuk penjujukan dan perlakukan susunan itu sebagai pilihan reka bentuk: bermula pada Mencipta boleh dipertahankan apabila alat boleh menghasilkan draf.
- **Penyelidik.** Laporkan prestasi luar taburan bagi mana-mana pengelas yang anda terbitkan, dan kodkan kerja yang diwakilkan mengikut aras sebagai tingkah laku dan bukannya pembelajaran ([[student-cognitive-offloading-ai-higher-ed-2026|Piatnitckaia et al., 2026]]).

## Di mana bukti masih tipis

- **Kajian pengelas menggunakan bank item tunggal.** Penemuan kemerosotan itu kukuh dalam kajian masing-masing dan belum direplikasi merentas banyak domain subjek.
- **Penemuan kesukaran itu datang daripada matematik.** Kurang daripada 5% varians yang dijelaskan merentas 265 item empat pilihan ialah hasil yang tajam daripada satu sistem peperiksaan, bukan hukum umum tentang setiap disiplin.
- **Belum ada percubaan reka bentuk.** Urutan terbalik, rekursi artifak-dahulu dan kawalan sejajar Bloom dihujahkan atau ditunjukkan dalam kes tunggal; tiada yang dibandingkan dengan kursus yang dijujukan secara konvensional.
- **Kajian persetujuan mengukur penilai, bukan pelajar.** Persetujuan antara penilai yang sederhana mengatakan label itu boleh dipertikaikan dalam kalangan pakar; ia tidak mengatakan apa-apa tentang apa yang pelajar lakukan dengan tugasan itu.

## Salah faham lazim

**"Label Bloom memberitahu anda betapa sukarnya sesuatu item."** Merentas 265 item matematik, aras yang dimaksudkan menjelaskan kurang daripada 5% varians dalam kesukaran. Label memperihalkan tuntutan kognitif yang dimaksudkan, bukan tingkah laku empirikal.

**"Taksonomi itu piramid, dan pembelajaran mendakinya."** Piramid itu ialah singkatan visual kemudian; baik versi asal 1956 mahupun semakan 2001 tidak dilukis begitu, dan hujah era AI tepatnya ialah bahawa produk siap di puncak tidak lagi membuktikan pendakian itu.

**"AI kini boleh mengelaskan aras kognitif dengan boleh dipercayai."** Prestasi pengelas dalam taburan tidak bertahan apabila sumber item berubah, dan persetujuan AI–fakulti pada bank soalan sebenar paling baik pun sederhana (κ = 0.57 dalam kes terkuat).

**"AI generatif menjadikan Taksonomi Bloom lapuk."** Ia menjadikan satu *penggunaan* taksonomi itu — membaca produk sebagai bukti proses — tidak dapat dipertahankan. Sebagai perbendaharaan kata bersama untuk tuntutan yang dimaksudkan, dan sebagai objek yang perlu disahkan, ia masih menjadi titik rujukan bersama bidang ini.
