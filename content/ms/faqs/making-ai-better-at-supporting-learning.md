---
title: "Bagaimana Kita Boleh Menjadikan AI Lebih Baik dalam Menyokong Pembelajaran dalam Subjek Kita Sendiri?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/making-ai-better-at-supporting-learning"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works, developing-ai-tutor, designing-educational-ai-software]
weight: 74
type: faq
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [llm-training-and-fine-tuning, llm, rag, prompt-engineering, open-source, machine-learning]
assessment: [automated-assessment]
audience: [educational technology developers, software developers, instructional designers]
level: [higher ed, k 12]
discipline: [writing education]
confidence: high
methods: [benchmark]
ethics: [pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Tiket itu menyebut "tala halus model pada bahan kursus kami." Belanjawan telah diluluskan, GPU telah ditempah untuk bulan depan, dan seorang pelajar siswazah telah diminta menyusun set data. Tiada siapa dalam panggilan itu bertanya apa skor yang diperoleh oleh prompt biasa, atau apa skor yang diperoleh carian kata kunci, pada soalan yang sama.

Tanyakan dua soalan itu dahulu. Jurang antara model umum dan model yang cekap kursus kebanyakannya masalah pembumian dan penulisan prompt, dan bukti untuk susunan itu luar biasa langsung: satu kajian pembantu kursus mendapati pengambilan semula, bukan model, ialah keputusan peringkat pertama, dan model umum tanpa pembumian memperoleh skor *di bawah* garis dasar TF-IDF biasa.

Latihan itu nyata dan kadangkala perlu. Ia ialah perkara ketiga atau keempat untuk dicuba, dan kerja di bawah disusun supaya anda mengetahui tangga mana yang sebenarnya anda perlukan sebelum anda membelanjakan pengiraan suku tahun itu.

## Versi ringkas

**1.** Catat apa skor yang diperoleh prompt biasa, dan apa skor yang diperoleh kaedah leksikal remeh, sebelum anda mengubah apa-apa. Angka kedua itulah yang mengekalkan kejujuran anda.

**2.** Letakkan pengambilan semula atas bahan anda sendiri di hadapan model. Ia ialah keuntungan tunggal terbesar yang dilaporkan di sini untuk kosnya, dan ia boleh diterbalikkan.

**3.** Reka prompt terhadap [[rubrics|rubrik]] anda dan buat iterasi sehingga penambahbaikan berhenti. Dataran tinggi itu ialah isyarat bahawa latihan mungkin menambah sesuatu.

**4.** Sesuaikan pemberat dengan [[llm-training-and-fine-tuning|LoRA]] apabila sasaran itu stabil dan sempit: satu format, satu rubrik, satu tahap bacaan, satu perbendaharaan kata domain.

**5.** Jalankan latihan pasca apabila masalahnya tingkah laku dan bukannya kandungan, dan tulis ganjaran terhadap penanda aras yang anda jangkakan akan dipermainkan.

**6.** Bina set latihan pada peringkat langkah. Data jawapan-sahaja tidak mengajar salah tanggapan.

## Dapatkan garis dasar yang benar-benar boleh anda kalahkan

Sebelum mengubah apa-apa, catat apa yang dikembalikan oleh prompt biasa. Kemudian catat apa yang dikembalikan oleh kaedah remeh.

Kajian [[shen-sustainable-ai-knowledge-base-cs-education-2026|pembantu pangkalan pengetahuan kursus]] wajar dibaca semata-mata kerana perkara ini. [[llm|LLM]] tempatan tanpa pengambilan semula mencapai ketepatan **52.3%**. Garis dasar TF-IDF, kaedah leksikal yang berusia beberapa dekad, mencapai **55.4%**. Model itu lebih teruk daripada kaedah klasik.

Langkau langkah ini dan anda tidak dapat mengetahui sama ada penalaan halus anda membantu. Lebih teruk, anda boleh menghantar sistem yang dikalahkan oleh carian kata kunci dan hanya mengetahuinya apabila pembantu pengajar menyebutnya. Dua angka pada hamparan, diambil dalam satu petang, melindungi seluruh belanjawan.

## Bumikan model dalam bahan anda sendiri

Menambahkan [[rag|penjanaan yang diperkukuh dengan pengambilan semula]] atas bahan kursus, tanpa sebarang penalaan halus, meningkatkan sistem yang sama daripada 52.3% kepada **66.6%**. Keuntungan itu datang daripada satu indeks, dan ia membawa sifat yang tidak dimiliki oleh proses latihan: apabila dokumen anda berubah, anda mengindeks semula.

Dua hasil lain menunjuk ke arah yang sama. Semakan [[meta-analysis-systematic-review|PRISMA]] terhadap 23 kajian empirikal tentang penyesuaian AI untuk [[writing-education|pengajaran penulisan]] mendapati **[[prompt-engineering|kejuruteraan prompt]] mendominasi (N = 13), mendahului penalaan halus (N = 7)** ([[customizing-ai-writing-pedagogy-systematic-review-2026|Luo, 2026]]). Di tempat bahan sumber perlu kekal terkini, pengambilan semula ialah satu-satunya tuas yang kekal terkini tanpa menjalankan semula tugas latihan.

Pengambilan semula juga mempunyai bentuk [[pedagogy|pedagogi]]. Membumikan model dalam contoh kerja dan rubrik anda sendiri ialah cara ia kekal dalam [[scaffolding|perancah]] yang anda reka, menjawab pada tahap yang anda tetapkan dan bukannya hanyut ke nasihat generik. Hanyutan itu ialah aduan paling biasa tentang tutor sedia rak, dan ia masalah pengambilan semula lebih kerap daripada masalah pemberat.

## Tulis prompt terhadap rubrik anda, dan perhatikan dataran tinggi

Kerja prompt bukan pendahuluan yang anda lakukan sambil menunggu GPU. Dua hasil menunjukkan apa yang dicapainya sendiri:

- **Prompt berpandukan rubrik, yang diperhalus bersama secara berulang, meningkatkan persetujuan LLM-manusia pada kerja reka bentuk pelajar daripada 54.75% kepada 81.25%** (Cronbach's Alpha 0.393 kepada 0.798), tanpa sebarang penalaan halus ([[yasar-llms-iterative-pedagogical-design-2026|Yaşar et al., 2026]]).
- Prompt tersuai berasaskan literatur mencetuskan [[misconceptions|salah tanggapan]] matematik sasaran pada kehadiran **0.98**, berbanding **0.40** bagi prompt yang luas ([[zhuang-zhang-chatgpt-math-teacher-education-2026|Zhuang et al., 2025]]).

Isyarat praktikalnya ialah **dataran tinggi**. Dalam kajian penjanaan item, penghalusan prompt berulang berhenti bertambah baik, dan penalaan halus GPT-4.1 *pada prompt yang dioptimumkan* kemudian menambah keuntungan yang tinggal ([[gpt-item-generation-l2-listening-2026|Aryadoust et al., 2026]]). Dataran tinggi selepas kerja prompt yang sebenar ialah bukti bahawa latihan mempunyai ruang untuk menambah sesuatu. Mencapai latihan sebelum anda sampai ke dataran tinggi ialah meneka, dan meneka menelan kos sebulan.

Perhatikan apa yang disiratkan oleh hasil penjanaan item tentang urutan. Penyamaan halus itu dibina atas prompt yang dioptimumkan, jadi kerja prompt tidak terbuang apabila pasukan itu akhirnya berlatih. Tangga yang murah juga merupakan spesifikasi bagi tangga yang mahal.

## Sesuaikan pemberat apabila sasaran itu stabil dan sempit

Penyesuaian berbaloi apabila anda memerlukan model memegang sesuatu sifat secara boleh dipercayai: satu tahap bacaan, satu format output, satu domain yang tidak dikuasainya. Hasil yang berulang ialah **penyasaran mengalahkan saiz**.

- Tiga model **8B** yang ditala halus pada [[curriculum-design|kurikulum]] bacaan kanak-kanak yang direka pakar mengatasi GPT-4o sifar-tembakan dan Llama 3.3 70B pada metrik berkaitan kesukaran, dengan isu keselamatan yang boleh diabaikan. Penulis membingkaikan ini sebagai **kebolehkawalan mengatasi skala** ([[llm-children-reading-story-generation|Shen et al. (2026)]]).
- Satu set data arahan **24,795 contoh** yang dibumikan pada Sistem Pengetahuan India menghasilkan penalaan halus **7B** yang memperoleh skor **6.39** pada panel luaran lima hakim, dalam jarak **0.15** daripada model rujukan umum yang kukuh pada sebahagian kecil kos penggunaan. Model asas yang sama memperoleh skor **hampir sifar pada dimensi khusus domain** tanpa penalaan halus ([[iks-instruct-dataset-indian-knowledge|Singaravelu et al., 2026]]). Jurang antara cekap secara umum dan cekap di sini itulah keseluruhan hujah untuk penyesuaian domain.
- Satu penyesuai [[llm-training-and-fine-tuning|LoRA]] yang dilatih pada kira-kira **3,900** contoh bergred terkumpul membawa lima [[open-source|model terbuka]] kecil (4B hingga 30B) kepada pariti atau lebih baik dengan penggred manusia merentas dua peperiksaan sains komputer ([[llm-graders-computer-science-exams-2026|Habibullah et al., 2026]]). Satu penyesuai, satu set data, beberapa model asas: itulah bentuk penggunaan yang boleh dijalankan oleh pasukan kecil.

Perkataan *stabil* dalam tajuk membawa beban itu. Format, rubrik, tahap bacaan dan perbendaharaan kata domain ialah sasaran yang stabil. Prosa yang sarat pertimbangan tiada sasaran sedemikian, dan di situlah penyesuaian gagal, seperti yang ditunjukkan oleh dua bahagian seterusnya.

## Ubah tingkah laku apabila jawapannya yang menjadi masalah

Penyesuaian mengajar model *apa yang perlu dihasilkan*. Latihan pasca mengajarnya *bagaimana untuk berkelakuan*. Bagi tutor, perbezaan itu ialah keseluruhan masalah: model umum dilatih pasca atas keutamaan manusia untuk sifat membantu, yang bermaksud menjawab dengan segera, dan pengajaran memerlukan penahanan jawapan.

Hasil pendidikan terkuat datang daripada tangga ini. Model ganjaran EduQwen secara eksplisit mengutamakan **respons yang membimbing berbanding jawapan langsung**, dan saluran paip tiga peringkatnya mencapai **96.52%** pada penanda aras CDPK berbanding **90.55%** Gemini-3 Pro ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]). [[simulation|Simulator]] penulisan SWIM bergerak daripada prompt berasaskan rubrik (QWK terbaik **0.577**) kepada penalaan halus terselia (**0.474 ± 0.023**) kepada [[reinforcement-learning|pembelajaran pengukuhan]] (**0.618 ± 0.005**) merentas setiap sifat dan prompt ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Baca angka SWIM dengan teliti, kerana langkah tengahnya bergerak ke belakang. Penyamaan halus terselia pada demonstrasi menjadikan simulator lebih teruk daripada prompt yang menjadi asalnya, dan hanya isyarat ganjaran memulihkan kerugian itu dan kemudian mengatasi garis dasar. Jika rancangan anda berhenti pada penalaan halus terselia, rancangan itu mungkin satu lencongan.

## Selia pada peringkat langkah

Satu dapatan di sini mudah terlepas dan mahal untuk diabaikan: **kualiti penyeliaan mengalahkan kuantiti penyeliaan**. Model yang diselaraskan arahan hanya mempelajari salah tanggapan algebra apabila dilatih pada **jejak penyelesaian peringkat langkah**. Apabila dilatih pada jawapan akhir sahaja, ketepatan kekal **di bawah 30% pada setiap saiz data** ([[misconception-acquisition-dynamics-llms-2026|Liu et al., 2026]]).

Jika contoh latihan anda ialah pasangan soalan-dan-jawapan-betul, anda melatih perkara yang salah, dan menambah contoh tidak akan membaikinya. Apa yang anda perlukan ialah kerja perantaraan: pusingan yang salah, langkah di mana pelajar tersasar, pembetulan itu. Mengumpulnya ialah masalah kejuruteraan data dengan kekangan pedagogi, dan ia biasanya bermaksud mencatat sesi dan bukannya mengikis kunci jawapan.

## Di mana penyesuaian gagal secara senyap

Ini bahagian yang dilangkau oleh semangat.

**Teks yang sarat pertimbangan.** Dalam WrAFT, projek yang sama yang berjaya ditala halus untuk *pemarkahan* esei (QWK 0.84) menghasilkan output terpotong dan tidak boleh dihuraikan apabila ia ditala halus untuk *maklum balas*, manakala prompt langsung kepada Claude 3.7 menghasilkan maklum balas yang paling digemari guru ([[wraft-automated-writing-evaluation-argumentative-2026|Labib et al., 2026]]). Penyamaan halus mengajar model mencapai skor, dan pemarkahan ialah satu-satunya perkara yang dipelajarinya.

**Pemindahan antara model.** Skala bukan peramal yang boleh dipercayai bagi prestasi hiliran di bawah penyesuaian LoRA, dan **hiperparameter yang sama menghasilkan tingkah laku yang berbeza secara kualitatif merentas seni bina** ([[aiawe-automated-writing-evaluation|Gayed, 2026]]). Resipi yang berkesan pada satu model bukan resipi.

**Seni bina mengatasi bilangan parameter.** Penyamaan halus tiga model teks-ke-imej terbuka pada 1,000 imej kejuruteraan nuklear berkapsyen meningkatkan Stable Diffusion XL dengan ketara, memberikan keuntungan terhad bagi SD-v3.5-Medium, dan menghasilkan **tiada penambahbaikan yang boleh diukur bagi Flux.1 sama sekali** ([[nuclear-diffusion-text-to-image-learning-2026|Radaideh et al., 2026]]).

**Masalahnya ialah pengesahan.** GPT-4 sempadan yang tidak dilatih menghasilkan kira-kira **35%** petunjuk yang terlalu umum, tidak betul atau mendedahkan jawapan apabila mengarang maklum balas tutorial, dan pemeriksaan kualiti automatiknya sendiri tidak bersetuju dengan pertimbangan manusia ([[reddig-maclellan-personalized-feedback-llm-2026|Reddig et al., 2025]]). Itu masalah penapisan, dan LoRA tidak akan menyelesaikannya.

Corak merentas keempat-empatnya: penyesuaian memindahkan model secara boleh dipercayai ke arah sasaran yang boleh anda tentukan dan nilai. Ia tidak menambah pertimbangan, dan saluran paip yang tiada pemeriksaan tetap akan menghantar output yang buruk.

## Belanjawankan penyesuaian secara jujur

Bagi tangga penyesuaian, bar itu lebih rendah daripada anggapan kebanyakan pasukan: **beberapa ratus hingga beberapa ribu contoh dan satu GPU**. LoRA melatih sebilangan kecil parameter tambahan dan membiarkan pemberat asas beku, jadi beberapa model boleh dilayan daripada satu penyesuai.

Pangkat ialah pertukaran dan bukannya dail untuk dimaksimumkan. Keuntungan setiap juta parameter penyesuai menurun secara monoton apabila pangkat meningkat, dan penjajaran peringkat kursus ialah keputusan skala-dan-pangkat dan bukannya peningkatan percuma ([[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]).

Lapisan mana yang anda sesuaikan juga pilihan sebenar. Mengemas kini **hanya empat lapisan Transformer terakhir** bagi penganalisis wacana berasaskan BERT mengatasi kedua-dua penyesuaian lapisan teratas sahaja dan penalaan halus kedalaman penuh ([[bert-discourse-english-teaching-2026|Wang et al., 2026]]). Tiga konfigurasi, tiga hasil berbeza, dan yang paling murah menang.

Kos yang mudah dipandang rendah ialah penilaian, yang lebih besar daripada bil pengiraan. Lihat [[checking-whether-educational-ai-works|Bagaimana kita tahu bahawa AI pendidikan berfungsi dengan betul, bukan sekadar memperoleh skor yang baik?]]

## Kalibrasi apa yang anda jangkakan

Pilihan model dan prompt bersama-sama hanya menyumbang kira-kira **15%** daripada ketidaksejajaran antara LLM dan [[learning-gains|keuntungan pembelajaran]] pelajar, dan dalam kajian itu pemberat penanda aras dan himpunan undian sebulat suara menjadikan penjajaran *lebih teruk* ([[educational-llm-alignment|Hardy et al. (2026)]]). Data pra-latihan ialah tuas dominan ke atas cara model berkelakuan, dan ia satu-satunya tuas yang tidak boleh anda tarik.

Tiada satu pun daripada itu berhujah menentang kerja di atas. Ia berhujah menentang mengharapkan penalaan halus membaiki masalah reka bentuk. Jika isunya ialah tutor anda menjawab terlalu mudah, latihan mungkin menanganinya. Jika isunya ialah pelajar anda tidak melibatkan diri dengannya, latihan tidak akan, dan angka 15% menyatakan wang itu lebih baik dibelanjakan di tempat lain.

## Apa yang pasukan salah faham

Penyamaan halus ialah cara anda mengajar model kursus anda. Pengambilan semula atas bahan anda sendiri membawa sistem yang sama daripada 52.3% kepada 66.6% tanpa sebarang latihan, dan prompt yang dihaluskan terhadap rubrik menggerakkan persetujuan daripada 54.75% kepada 81.25%. Latihan mengajar tingkah laku dan format jauh lebih boleh dipercayai daripada mengajar kandungan.

Model asas yang lebih besar menghapuskan keperluan untuk semua ini. Model 8B yang ditala halus pada kurikulum bacaan kanak-kanak mengatasi GPT-4o sifar-tembakan dan Llama 3.3 70B pada metrik kesukaran, dan penalaan halus 7B mendarat dalam jarak 0.15 daripada rujukan umum yang kukuh pada sebahagian kecil kos penggunaan. Saiz dan kesesuaian ialah paksi yang berbeza, dan hanya satu daripadanya boleh dibeli mengikut token.

Lebih banyak data akan membaiki set latihan yang dibina secara salah. Penyeliaan jawapan-sahaja meninggalkan ketepatan di bawah 30% pada setiap saiz data dalam kajian salah tanggapan. Skala tidak membaiki sasaran yang kekurangan maklumat yang diperlukan oleh model.

Resipi yang berkesan pada satu model akan berkesan pada model seterusnya. Hiperparameter yang sama menghasilkan tingkah laku yang berbeza secara kualitatif merentas seni bina, dan kaedah penalaan halus yang sama menambah baik satu model imej dengan ketara dan tidak melakukan apa-apa yang boleh diukur bagi model lain. Jalankan semula resipi itu pada model asas anda atau anda meneka.

Penyamaan halus terselia ialah langkah tengah yang selamat sebelum pembelajaran pengukuhan. Dalam SWIM, peringkat terselia memperoleh skor 0.474 berbanding 0.577 daripada prompt yang digantikannya, dan hanya isyarat ganjaran memulihkannya. Langkah tengah itu boleh menelan kos sebulan dan satu kemunduran.

## Apa yang akan dibalas kepada anda

**"Belanjawan telah diluluskan untuk penalaan halus, jadi mari kita tala halus."** Luangkan seminggu pada garis dasar dan indeks dahulu. Jika pengambilan semula menggerakkan angka itu, penalaan halus ialah keputusan kemudian yang dibuat dengan maklumat yang lebih baik, dan anda akan mempunyai kes yang lebih kukuh untuknya atau alasan yang baik untuk memulangkan GPU.

**"Masalah kami ialah pelajar tidak menggunakannya."** Latihan mengubah apa yang dihasilkan oleh model. Angka 15% menggambarkan berapa banyak pilihan model dan prompt menyumbang dalam ketidaksejajaran dengan keuntungan pembelajaran, dan penglibatan terletak di luarnya. Kenal pasti di mana pelajar tercicir sebelum anda membeli pengiraan.

**"Kami tidak boleh menghantar kerja pelajar kepada API vendor."** Hasil LoRA terkuat di sini datang daripada model terbuka dalam julat 4B hingga 30B, dan satu penyesuai melayani beberapa daripadanya. Bentuk penggunaan itu tersedia kepada pasukan dengan satu GPU dan tiada perjanjian pemprosesan data.

**"Penulisan prompt ialah helah; kerja sebenar bermaksud latihan."** Semakan 23 kajian pengajaran penulisan mendapati penulisan prompt sebagai pendekatan dominan dan penalaan halus di belakangnya, dan keuntungan terbesar yang dilaporkan datang daripada satu indeks. Kedua-dua semakan itu dan kajian pembantu kursus menyusun tangga tersebut mengikut keuntungan yang diukur.

**"Kami mencuba penulisan prompt dan ia mendatar, jadi kami perlukan latihan."** Itu bacaan yang betul, dan ia satu-satunya kes di mana pendakian itu wajar. Bawa prompt yang dioptimumkan ke dalam penalaan halus seperti yang dilakukan pasukan penjanaan item, dan jangkakan keuntungan itu lebih kecil daripada kerja prompt itu.

**"Bahan kursus kami tidak konsisten, jadi pengambilan semula akan mengembalikan sampah."** Ia akan, dan pengambilan semula mewarisi kualiti bahan sumber. Membersihkannya lebih murah daripada melatih model untuk mengatasinya, dan keuntungan daripada 52.3% kepada 66.6% diukur atas bahan kursus biasa dan bukannya set yang dikurasi.

## Apa yang perlu dilakukan minggu ini

**1.** Jalankan garis dasar prompt-sahaja dan garis dasar kata kunci pada 50 soalan sebenar daripada kursus anda, dan tuliskan kedua-dua angka itu.

**2.** Halakan pengambilan semula pada bahan yang sudah anda ada dan jalankan semula 50 yang sama, supaya keuntungan itu diukur terhadap garis dasar anda sendiri.

**3.** Masukkan rubrik ke dalam prompt sistem dan buat iterasi selama seminggu. Berhenti apabila dua pusingan tidak menambah apa-apa.

**4.** Audit set latihan anda untuk jejak peringkat langkah. Jika ia pasangan soalan dan jawapan, set data itu belum bersedia.

**5.** Tuliskan satu sifat yang anda perlukan dipegang secara boleh dipercayai, dan tentukan sama ada ia tingkah laku atau kandungan. Keputusan itu memilih tangga.

## Ke mana seterusnya

[[training-ai-tutors-to-guide-rather-than-answer|Bagaimana kita melatih tutor AI untuk membimbing pelajar dan bukannya menjawab mereka?]] merangkumi separuh pasca latihan secara terperinci. [[checking-whether-educational-ai-works|Bagaimana kita tahu bahawa AI pendidikan berfungsi dengan betul?]] merangkumi cara mengetahui sama ada mana-mana daripadanya berkesan. [[developing-ai-tutor|Apakah amalan terbaik untuk membangunkan tutor AI yang berkesan?]] ialah sisi reka bentuk interaksi bagi matlamat yang sama, dan [[designing-educational-ai-software|Apakah amalan terbaik untuk mereka bentuk perisian AI pendidikan?]] merangkumi sistem di sekelilingnya. Halaman konsep penuh ialah [[llm-training-and-fine-tuning|Latihan dan penalaan halus LLM]].
