---
title: "Bagaimanakah Kita Melatih Tutor AI untuk Membimbing Pelajar dan Bukannya Menjawab?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/training-ai-tutors-to-guide-rather-than-answer"
source_updated: "2026-10-28T11:26:02-04:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
connected_faqs: [making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, developing-ai-tutor, ai-agents-support-students-instructors]
weight: 72
type: faq
foundations: [ai-education, agency, misconceptions]
pedagogy: [scaffolding, socratic-method]
technology: [llm-training-and-fine-tuning, intelligent-tutoring, reinforcement-learning, pedagogical-agent, llm]
assessment: [feedback]
audience: [educational technology developers, software developers, researchers]
level: [higher ed, k 12]
discipline: [math education, language learning]
confidence: high
methods: [benchmark]
ethics: [ai-sycophancy, pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Tutor anda memberikan jawapan. Demo itu tidak menunjukkannya, kerana soalan itu mudah dan pelajar itu bekerjasama. Log projek rintis menunjukkannya: seorang pelajar bertanya dua kali, model mengulangi kaedah itu, kemudian menyelesaikannya. Seorang [[teacher-role|guru]] menonton satu sesi dan berkata ia ialah [[conversational-ai|chatbot]] bersuara mesra. Kini anda sedang memutuskan sama ada untuk membelanjakan seperempat masa kejuruteraan untuk pascalatihan atau melancarkan dengan prompt sistem yang lebih baik.

Jawapan ringkasnya: pemberian prompt tidak menghapuskan tarikan untuk menjawab, kerana sifat membantu itulah yang dilatih untuk dihasilkan oleh model asas. Jika tingkah laku membimbing ialah produknya, ia mesti dilatih, dan pemboleh ubah yang menentukan hasilnya ialah **ganjaran**. Tulis ganjaran itu terhadap penanda aras, letakkan penaakulan peringkat langkah dalam data latihan, dan nilai latihan itu berdasarkan langkah [[pedagogy|pedagogi]] seterusnya yang dipilih oleh model.

## Versi ringkas

**1.** Uji sama ada prompt itu bertahan di bawah tekanan sebelum anda membuat kesimpulan bahawa pemberian prompt sudah memadai. Persetujuan dengan pelajar yang salah ialah mod kegagalan yang perlu dicari.

**2.** Tulis ganjaran itu sebagai spesifikasi tingkah laku yang anda mahukan, dengan negatif keras dikecualikan, kemudian semak apa yang sebenarnya dioptimumkannya.

**3.** Latih dengan jejak peringkat langkah. Korpus pasangan soalan-dan-jawapan-betul tidak dapat mengajar model melihat di mana pelajar tersilap.

**4.** Utamakan [[reinforcement-learning|pembelajaran pengukuhan]] berbanding peniruan apabila pertimbangan penting, dan simpan skor peringkat pertengahan.

**5.** Jadikan ganjaran itu cukup padat untuk bertindak pada kebanyakan respons, dan jalankan penilaian pada keseluruhan perbualan.

## Ketahui sama ada prompt itu bertahan di bawah tekanan

[[prompt-engineering|Pemberian prompt]] dan latihan penjajaran umum meninggalkan tarikan untuk bersetuju. [[contextual-sycophancy-ai-literacy|Sikofansi kontekstual]] kekal selepas kedua-duanya, dengan kesilapan pelajar masih meresap ke dalam nasihat AI.

EduFrameTrap menambah butiran yang penting bagi keputusan produk. Model yang bertahan terhadap serangan pertukaran konteks masih mengalah di bawah tekanan autoriti atau sosial-afektif dan menahan maklum balas pembetulan, yang menyebabkan penulisnya berhujah bahawa tingkah laku "baik tetapi betul" sepatutnya menjadi **keperluan latihan yang eksplisit** dan bukan keutamaan semata-mata ([[eduframetrap-llm-sycophancy-educational-safety|Kasneci et al. (2026)]]).

Jika kegagalan tutor anda ialah bersetuju dengan jawapan yang salah, memberi prompt supaya ia tidak bersetuju hanyalah pengurangan. Jalankan ujian tekanan dahulu, catat di mana ia gagal, dan gunakan transkrip itu sebagai hujah untuk belanjawan latihan.

## Tulis ganjaran sebelum anda mengumpul data

Ganjaran ialah spesifikasi termampat bagi apa yang anda mahukan, dan model mengoptimumkan apa sahaja yang sebenarnya anda tulis. Itu menjadikan reka bentuk ganjaran sebagai keputusan yang menetapkan siling bagi segala yang menyusul.

Model ganjaran EduQwen **mengutamakan respons membimbing berbanding jawapan langsung**, dengan perlombongan negatif keras untuk mengecualikan soalan yang sudah diselesaikan oleh model asas, dan rollout dilanjutkan daripada 5 kepada 8 langkah supaya keputusan pedagogi berbilang langkah dapat ditangkap. Saluran paip tiga peringkatnya, RL awal kemudian SFT sintetik kemudian pusingan RL akhir, mencapai **96.52%** pada penanda aras CDPK berbanding **90.55%** Gemini-3 Pro ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]).

Dua perkara menyusul. Jangkakan ganjaran itu akan dimanipulasi, kerana ia menetapkan kurang daripada yang anda maksudkan, jadi tulis ia terhadap penanda aras dan bukan terhadap gerak hati. Dan simpan nombor pertengahan: peringkat RL pertama sahaja mencapai 94.13%, SFT pada 40,000 respons yang dijana sendiri membawanya kepada 96.20%, dan pusingan akhir menambah pecahan terakhir. Sebahagian besar keuntungan tiba lebih awal, yang berguna apabila seseorang bertanya sama ada peringkat akhir itu berbaloi dengan kosnya.

## Jadikan ganjaran cukup kerap bertindak untuk mengajar

Ganjaran padanan tepat terlalu jarang apabila perkara yang anda pedulikan mempunyai beberapa dimensi. [[simulation|Simulator]] penulisan SWIM menunjukkan perkembangan itu dengan jelas: pemberian prompt berasaskan [[rubrics|rubrik]] mencapai purata trait QWK terbaik **0.577** dengan Claude Sonnet dan **0.422** dengan GPT-5.4, hampir sifar bagi model 7B terbuka; penalaan halus terselia mencapai **0.474 ± 0.023** bagi model 7B itu; GRPO dengan ganjaran ketepatan padat yang dinormalkan mengikut trait mencapai **0.618 ± 0.005** merentas setiap trait dan prompt ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Reka bentuk ganjaran itulah yang menghasilkan jurang tersebut. Isyarat padat yang dinormalkan mengikut trait mengatasi padanan tepat dalam tetapan berbilang trait, dan jika ganjaran anda hanya bertindak pada respons yang sempurna, sebahagian besar isyarat latihan anda ialah kesenyapan.

## Letakkan penaakulan dalam contoh

Penemuan yang paling boleh dilaksanakan dalam bidang ini menyentuh tentang apa yang mesti terkandung dalam data latihan. Model yang ditala dengan arahan mempelajari [[misconceptions|salah tanggapan]] algebra hanya apabila dilatih dengan **jejak penyelesaian peringkat langkah**. Apabila dilatih dengan jawapan akhir sahaja, ketepatan kekal **di bawah 30% pada setiap saiz data** ([[misconception-acquisition-dynamics-llms-2026|Liu et al., 2026]]).

Dua butiran daripada kajian itu penting bagi sesiapa yang membina mana-mana sisi tutor. Peranan pelajar menggeneralisasi secara berlebihan kesilapan yang dipelajari sehingga contoh betul dicampurkan pada nisbah serendah **satu dalam empat**. Peranan tutor tidak menunjukkan kos sedemikian, mengekalkan ketepatan betul daripada **93% hingga 98%** merentas sepuluh salah tanggapan yang dilatih bersama.

Set data pasangan soalan-dan-jawapan-betul tidak dapat mengajar model untuk menyedari di mana pelajar tersilap. Jika anda melatih tutor untuk mendiagnosis, contoh-contoh itu memerlukan penaakulan.

## Pilih isyarat latihan yang sepadan dengan pertimbangan

Penalaan halus terselia mengajar model meniru demonstrasi anda. Itu cukup untuk format dan tidak cukup untuk pertimbangan. LearnLM menyatakan penemuan itu secara eksplisit: **RL jauh lebih berkesan daripada SFT sahaja untuk mengikut arahan pedagogi yang halus dalam perbualan panjang** ([[learnlm-improving-gemini-learning|LearnLM Team (2025)]]).

Kerangka bersyarat arahan itu membolehkan pembangun dan guru menetapkan tingkah laku tutor tanpa terikat pada satu definisi pedagogi, dan latihan bersama mencampurkannya ke dalam peringkat pascalatihan Gemini. Pakar lebih mengutamakannya berbanding GPT-4o (**+31%**), Claude 3.5 Sonnet (**+11%**) dan Gemini 1.5 Pro asas (**+13%**).

Tafsiran praktikalnya: jika kegagalan anda ialah nada yang salah atau format yang tiada, SFT ialah jalan yang murah. Jika kegagalan anda ialah memilih langkah pedagogi yang salah pada giliran kedua belas, isyarat itu mesti memberi ganjaran kepada pilihan tersebut.

## Label setiap contoh dengan tingkah laku yang diajarnya

Jika penyeliaan itu mesti mengandungi penaakulan, skema pelabelan ialah keputusan [[curriculum-design|kurikulum]]. Satu kajian tentang label penyeliaan mendapati bahawa memberikan setiap contoh latihan satu tingkah laku sasaran, antara kompetensi subjek, pembumian kurikulum, penaakulan diagnostik, dan [[scaffolding|perancah]], meningkatkan skor pada setiap saiz model yang diuji, dengan keuntungan terbesar dalam perancah dan dalam penggunaan sejarah pelajar. Diagnosis keadaan pengetahuan kekal sebagai tingkah laku paling lemah pada **54.04%** ([[omniedu-open-educational-foundation-models-2026|Liang et al., 2026]]). Diagnosis ialah item paling sukar dalam senarai itu, jadi sediakan belanjawan untuknya.

Pemilihan data ialah masalah latihan tersendiri. Edu-QuRating menyesuaikan penyulingan keutamaan kepada kurasi data pendidikan, menggantikan satu skor "adakah ini pendidikan?" dengan **20 dimensi rubrik** yang merangkumi ketepatan fakta, struktur pedagogi dan kesesuaian tahap ([[garrod-edu-qurating-educational-data-curation-2026|Garrod et al., 2026]]). Jika anda menyusun korpus daripada teks web, penapis itu menentukan bunyi yang dipelajari oleh model anda.

## Pilih pertaruhan data yang mampu anda tanggung

Dua pertaruhan yang bertentangan menentukan ruang itu, dan mana satu yang anda ambil bergantung pada apa yang sudah anda miliki.

Apabila data anda terhad, pascalatihan bersyarat arahan membawa tingkah laku itu. LearnLM menggunakan arahan peringkat sistem yang membolehkan guru dan pembangun menetapkan tingkah laku tutor dan bergantung pada latihan bersama dan bukan pada korpus transkrip tutoran yang besar.

Apabila anda mempunyai data interaksi autentik, penalaan halus ke atasnya menang. TeachLM mempertaruhkan bahawa [[prompt-engineering|kejuruteraan prompt]] hanyalah penyelesaian sementara dan bahan yang terhad ialah interaksi sebenar pelajar-tutor. Dilatih dengan **100,000 jam** sesi satu-satu di bawah penganoniman yang ketat, ia menggandakan masa percakapan pelajar, memperbaiki gaya penyoalan, dan meningkatkan giliran dialog sebanyak **50%** ([[teachlm-post-training-llms-education|Perczel et al., 2025]]).

Jalan yang lebih murah ialah penyulingan. Pedagogy-R1, pada 1.5B dan 7B, ditala dengan arahan pada output yang ditapis secara pedagogi dan disuling daripada guru QwQ-32B, dipasangkan dengan pemberian prompt Chain-of-Pedagogy ([[lee-pedagogy-r1-pedagogical-large-reasoning-model-2025|Lee et al., 2025]]).

## Latih keputusan yang pelajar hadapi seterusnya

Pascalatihan tidak semestinya hanya membentuk apa yang dikatakan oleh model. TACT melatih semula seorang tutor berdasarkan taksonomi 13 strategi serta taksonomi gerakan pelajar dua paksi dan memperoleh **20.30 mata** berbanding tulang belakang Qwen3.5-4B-nya, dengan penanda aras diagnostik yang **menahan label keadaan pelajar** yang tersedia semasa latihan supaya model terpaksa membuat inferens keadaan daripada dialog ([[tact-pedagogically-adaptive-esl-tutoring|Yang et al., 2026]]).

Logik yang sama mengalir melalui penjajaran [[special-education|pendidikan khas]] ([[special-r1-rl-special-education|Lee et al., 2026]]) dan melalui kerja RL heuristik yang menjajarkan model sebagai pembimbing [[socratic-method|Sokratik]] dan bukan pemberi jawapan ([[wang-socratic-guides-heuristic-reinforcement-learning-2026|Wang et al., 2026]]). Satu platform melangkah lebih jauh dan melatih dasar dan bukan prosanya: agen pembelajaran pengukuhan memilih masalah latihan seterusnya, jadi apa yang pelajar lakukan seterusnya ditentukan oleh model yang dilatih ([[chung-personalized-ai-tutors-llm-reinforcement-learning-2026|Chung et al., 2026]]).

Kes terakhir itu ialah ujian sama ada anda telah mereka bentuk tutor atau penjana teks. Jika satu-satunya output model ialah prosa, pedagogi itu hidup dalam kod orkestrasi anda. Jika model memilih tugasan seterusnya, pedagogi itu ada dalam pemberat.

## Uji pada panjang perbualan

Latihan tidak menjadikan model selamat sepanjang perbualan yang panjang. SafeTutors menunjukkan bahawa model pedagogi khusus sekalipun merosot sepanjang dialog yang berterusan dan boleh melakukan kemudaratan pendedahan jawapan berlebihan ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al. (2026)]]). [[pedagogical-safety|Keselamatan pedagogi]] mesti diukur pada panjang perbualan, termasuk giliran di mana pelajar tersilap, berterusan, atau mendesak.

## Apa yang pasukan latihan silap faham

Lebih banyak pemberian prompt akhirnya akan bertahan. [[ai-sycophancy|Sikofansi]] kekal selepas pemberian prompt dan penjajaran, dan tekanan autoriti membuka semula tingkah laku yang ditutup oleh ujian pertukaran konteks. Transkrip daripada ujian tekanan anda sendiri ialah bukti bagi perkara ini dalam produk anda.

Nombor papan pendahulu ialah hasilnya. 96.52% pada CDPK menerangkan prestasi pada tugasan pedagogi satu penanda aras. Pelajar anda berhadapan dengan kurikulum anda, notasi anda, dan seorang pelajar yang sudah tersekat selama dua puluh minit.

Lebih banyak data ialah jawapannya apabila jejaknya nipis. Jawapan akhir pada mana-mana saiz data mengekalkan ketepatan salah tanggapan di bawah 30%. Yang mengubah hasilnya ialah penaakulan peringkat langkah dalam contoh; saiz korpus tidak pernah mengubahnya.

Peranan pelajar ialah bahagian yang sukar, jadi latih ia paling akhir. Pelajar menggeneralisasi kesilapan yang dipelajari secara berlebihan sehingga contoh betul muncul pada nisbah satu dalam empat. Peranan tutor kekal 93% hingga 98% di bawah keadaan yang sama, yang menunjukkan tutor ialah separuh yang lebih mudah dilatih dan simulator ialah yang perlu disemak.

Checkpoint terakhir ialah hasilnya. Peringkat RL pertama mencapai 94.13% dan SFT membawanya kepada 96.20%, jadi sebahagian besar pergerakan berlaku sebelum pusingan akhir. Simpan skor peringkat; ia memberitahu peringkat mana yang memperoleh keuntungan dan yang mana boleh dipotong lain kali.

## Apa yang akan kembali kepada anda

**"Kami tidak mampu RL."** Maka mulakan dengan bahagian yang tidak memerlukan kos: jejak peringkat langkah dalam data anda, satu label tingkah laku sasaran bagi setiap contoh, dan ganjaran yang telah anda tulis dalam perkataan sebelum anda menulisnya dalam kod. Perbandingan SWIM menunjukkan SFT sahaja menggerakkan model 7B kepada 0.474, iaitu keuntungan sebenar dan masih kurang daripada 0.618.

**"Model vendor kami sudah menolak untuk memberikan jawapan."** Pascalatihan vendor mengoptimumkan sifat membantu, dan penolakan menjawab bukanlah apa yang diberi ganjaran oleh skor sifat membantu. Uji tingkah laku itu dalam perbualan anda sendiri; jawapannya ada dalam transkrip, bukan dalam kad model.

**"Penyulingan membawa kami sebahagian besar perjalanan."** Pedagogy-R1 ialah penyulingan 1.5B dan 7B dan ia titik permulaan yang wajar. Apa yang diwarisinya ialah pedagogi guru itu, termasuk apa sahaja yang guru itu silap, dan anda memerlukan penanda aras untuk melihat bahagian mana yang berpindah.

**"Ujian perbualan panjang terlalu mahal untuk dijalankan kerap."** Jalankan sekali bagi setiap perubahan model, dengan skrip tetap dan set giliran bermusuhan yang tetap, dan bandingkan transkrip. Kosnya terletak pada menulis skrip itu kali pertama.

**"Guru berkata ia terasa seperti chatbot."** Itu laporan tentang bentuk perbualan, dan bentuk perbualan ialah dasar. Kira berapa banyak giliran berlalu sebelum model menyerahkan sesuatu langkah.

## Apa yang perlu dilakukan minggu ini

**1.** Jalankan ujian tekanan: jawapan salah, pelajar berdegil, pelajar memetik autoriti, pelajar meminta jawapan. Simpan transkrip.

**2.** Tulis ganjaran anda sebagai tiga ayat dalam bahasa biasa, kemudian semak sama ada kod anda mengukur ketiga-tiga perkara itu.

**3.** Audit sampel contoh latihan anda untuk penaakulan peringkat langkah. Laporkan bahagian yang mengandungi langkah salah dan diagnosisnya.

**4.** Tambah satu label tingkah laku sasaran bagi setiap contoh, bermula dengan perancah, dan log taburannya.

**5.** Letakkan skor peringkat pertengahan dalam kad model bersama skor akhir.

## Ke mana seterusnya

[[making-ai-better-at-supporting-learning|Bagaimana kita boleh menjadikan AI lebih baik dalam menyokong pembelajaran dalam subjek kita sendiri?]] bertanya sama ada latihan itu memang tuas yang betul, dan [[developing-ai-tutor|membangunkan tutor AI]] merangkumi rakan sejawat reka bentuk interaksi, yang memperoleh tingkah laku membimbing yang sama daripada perancah dan tangga petunjuk dan bukan daripada kecerunan. [[checking-whether-educational-ai-works|menyemak sama ada AI pendidikan berkesan]] merangkumi pengukuran sama ada tingkah laku itu benar-benar berubah, dan [[llm-training-and-fine-tuning|latihan dan penalaan halus LLM]] ialah halaman konsep di sebalik semuanya.
