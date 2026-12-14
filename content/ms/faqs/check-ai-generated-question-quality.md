---
title: "Bagaimanakah Saya Menyemak Sama Ada Soalan Kuiz dan Peperiksaan yang Dijana AI Benar-benar Baik?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-13T22:25:53-05:00"
translation_of: "faqs/check-ai-generated-question-quality"
source_updated: "2026-12-13T21:05:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: faq
connected_faqs: [ai-grading-fairness-reliability, redesign-assessment-ai-era, checking-whether-educational-ai-works, does-ai-help-students-learn]
weight: 78
technology: [generative-ai, llm]
assessment: [automated-question-generation, assessment-validity, educational-measurement, formative-assessment, summative-assessment]
methods: [quantitative-research, research-methods-aied]
research_method: [experiment, case study]
audience: [instructors, assessment designers, instructional designers]
level: [higher ed, secondary]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Anda meminta dua puluh soalan daripada nota kuliah anda. Soalan itu kembali bersama skema jawapan, penjelasan, label kesukaran dan kategori [[bloom-taxonomy|taksonomi Bloom]], dalam dokumen berformat yang kelihatan siap. Nama anda akan tercatat di atasnya.

Inilah jawapan ringkasnya: soalan yang dijana ialah calon, bukan pentaksiran. Selesaikan setiap satu sendiri, semak apa yang sebenarnya dituntut daripada pelajar oleh item itu, dan ketahui bagaimana pelajar bertindak balas terhadapnya sebelum ia dikira. Dalam dua kajian terbesar, isyarat yang menarik bukanlah bahawa penjanaan berkesan tetapi di mana ia gagal. Penjanaan berulang dalam aliran kerja khusus kursus menghasilkan peperiksaan aneka pilihan yang boleh digunakan merentas 71 kelas kolej ([[assessing-quality-ai-generated-exams-field-2025|Isley et al., 2025]]). Dalam audit sains data terhadap 311 soalan yang digunakan, label kesukaran model itu menjejaki tahap Bloom yang dijananya bersama-sama hampir sempurna (Spearman ρ = 0.90) sambil menjejaki skor sebenar pelajar pada ρ = 0.06 ([[student-llm-use-ai-question-difficulty-data-science-2026|An dan Wang, 2026]]). Label itu ialah penerangan tentang prompt, bukan ukuran item itu.

## Versi ringkas

**1.** Tuliskan hasil pembelajaran dan bukti yang akan diberikan oleh respons yang memuaskan sebelum anda menjana apa-apa.

**2.** Bina pelan induk supaya anda dapat melihat hasil pembelajaran mana yang disampel oleh set itu dan berapa kerap.

**3.** Selesaikan setiap item sendiri sebelum mempercayai skema jawapan, dan baca penjelasan itu sebagai dakwaan yang perlu disemak.

**4.** Tanyakan apa yang perlu dilakukan oleh pelajar untuk menjawabnya. Soalan yang menyebut "analisis" tetapi hanya memerlukan ingatan ialah soalan ingatan.

**5.** Anggap label kesukaran sebagai metadata prompt, bukan sebagai psikometrik.

**6.** Uji rintis item itu dan periksa cara ia berfungsi, kemudian semak semula yang lemah.

## Mulakan dengan pembelajaran yang anda mahukan buktinya

Penjanaan cukup murah sehingga format output secara senyap menjadi spesifikasi. Jika nota anda menghasilkan item aneka pilihan yang kemas, anda akhirnya akan mengukur sama ada pelajar boleh memilih antara pernyataan yang munasabah, apa pun hasil pembelajaran yang didakwa oleh sukatan pelajaran.

Nyatakan hasil pembelajaran dahulu, kemudian bukti yang akan dibekalkan oleh respons yang memuaskan, kemudian pengetahuan yang dijangka dibawa oleh pelajar. Sertakan bahan kursus, [[misconceptions|salah tanggapan]] yang anda jangkakan, sebarang alat yang dibenarkan dan format respons. Jika anda mahu pelajar mentafsir bukti, item itu mesti memerlukan tafsiran, dan menambah perkataan itu pada soalan definisi tidak melakukannya. Senario yang panjang masih boleh dijawab melalui satu frasa biasa yang mendedahkan jawapannya.

Pelan induk pentaksiran ialah jadual hasil pembelajaran berbanding item, dan nilainya terletak pada pendedahan jurang sebelum pelajar menemukannya. Ia juga menjadikan pertukaran itu kelihatan: setiap item yang anda jana daripada bahan paling mudah ialah item yang tidak anda belanjakan untuk hasil pembelajaran yang paling anda utamakan.

## Semak setiap item pada enam dimensi

Mulakan dengan skema jawapan. Adakah ia boleh dipertahankan terhadap kandungan kursus yang berautoriti, dan adakah penjelasannya bertahan apabila anda menyemaknya secara bebas? Skema jawapan dan penjelasan sering datang daripada langkah cacat yang sama, jadi menyemak satu tidak menyemak yang lain.

Kemudian tanyakan apa yang sebenarnya diperlukan daripada pelajar antara membaca dan memilih untuk menjawab item itu. Di sinilah item yang dijana paling kerap gagal, dan di sinilah label paling tidak boleh dipercayai.

Seterusnya semak penjajaran: adakah menjawabnya membekalkan bukti bagi hasil pembelajaran yang dimaksudkan, atau bagi sesuatu yang berhampiran dan lebih mudah ditaksir?

Baca perkataannya seperti seorang pelajar. Adakah maklumat yang diperlukan hadir, dan adakah kekaburan yang tidak berkaitan dengan konstruk anda telah dibuang?

Lihat pilihan jawapan dan peraturan pemarkahan bersama-sama. Adakah pengganggu itu munasabah dan berbeza antara satu sama lain serta daripada skema jawapan, dan adakah skema jawapan mengiktiraf jawapan alternatif yang sah yang akan diberikan kredit oleh [[rubrics|rubrik]] anda?

Akhir sekali, tanyakan siapa yang dikecualikan oleh item itu. Beban bacaan, konteks budaya, visual dan pemformatan boleh mengenakan tuntutan yang tidak berkaitan dengan hasil pembelajaran. Bagi pelajar berbilang bahasa atau pelajar kurang upaya, item yang memberi ganjaran kepada bacaan pantas sedang mengukur sesuatu yang tidak anda niatkan, dan [[differential-effects-across-learner-groups|prestasi subkumpulan]] ialah tempat perkara itu muncul.

Model kedua boleh membantu anda mengesan masalah, dan persetujuan antara dua model bukan pengesahan kebenaran yang bebas. Kedua-duanya berkongsi data latihan dan mod kegagalan. Selesaikan item itu, kemudian minta orang yang berkelayakan melihat item yang akan dikira.

Enam dimensi yang dinilai item demi item masih terlepas apa yang dilakukan oleh set itu secara keseluruhan. Kira jenis tugasan merentas kelompok itu — apa yang dituntut daripada pelajar untuk menjawab setiap item — dan bandingkan campuran itu dengan unit yang dikarang manusia bagi objektif yang sama. Berbanding 1,477 masalah kurikulum, enam model menghasilkan set yang mana item pengiraan merupakan kira-kira 81% daripada jumlah sedangkan set manusia mempunyai 49%, pengiraan dan pembinaan bersama-sama membentuk kira-kira 96%, dan analisis serta perkaitan masing-masing jatuh di bawah 1% ([[tan-llm-homogenization-teaching-2026|Tan et al., 2026]]). Meminta kepelbagaian daripada model tidak membaiki campuran itu: dua kaedah pemberian prompt kepelbagaian menurunkan pengiraan kepada 64%, masih jauh lebih tinggi daripada kadar manusia, dan membiarkan jenis jarang di tempatnya. Bank soalan yang dijana boleh tepat, berkunci dengan baik dan sejajar dengan baik, dan masih diam-diam telah memadamkan sebahagian besar kerja tafsiran daripada sesuatu unit.

## Jangan biarkan label kesukaran membuat keputusan

Literatur [[automated-question-generation|penjanaan soalan]] lebih berguna tentang kegagalan label daripada tentang kejayaan penjanaan. [[student-llm-use-ai-question-difficulty-data-science-2026|An dan Wang (2026)]] meneliti 378 soalan yang dikarang dalam kursus sains data, di mana 311 daripadanya digunakan kepada 54 pelajar merentas 7,888 respons. Label mudah, sederhana dan sukar model itu berkorelasi dengan tahap Bloom yang dijananya sendiri pada ρ = 0.90 dan dengan [[item-response-theory|kesukaran item]] empirikal pada ρ = 0.06. Kira-kira 70% daripada item yang digunakan dijawab dengan betul oleh setiap pelajar, yang meninggalkan hampir tiada variasi untuk dijejaki oleh label kesukaran, bahkan secara prinsipnya.

Dua pengajaran menyusul. Pertama, kesukaran ialah sifat interaksi antara sesuatu item dan sesuatu populasi, jadi tiada label yang dihasilkan sebelum item itu ditadbirkan boleh dipercayai sebagai nilai yang diukur. Kedua, bank item yang semua orang jawab dengan betul bukanlah pentaksiran yang mudah, ia pentaksiran yang tidak berguna: ia hampir tidak membawa maklumat tentang siapa tahu apa.

Kes positifnya lebih sempit daripada dakwaan vendor dan wajar diketahui dengan tepat. [[assessing-quality-ai-generated-exams-field-2025|Isley et al. (2025)]] menjana peperiksaan aneka pilihan sepuluh soalan untuk 71 kelas kolej, kira-kira 1,200 pelajar, menggunakan gelung yang menjana, menilai dan menyemak semula setiap item berdasarkan bahan yang dibekalkan oleh pensyarah setiap kursus, kemudian menanda aras item itu terhadap peperiksaan yang dikarang manusia. Itu ialah aliran kerja dengan penyemak di dalamnya, dijalankan bagi setiap kursus, bukan satu prompt ke atas kandungan generik. Sokongannya ialah bagi aliran kerja di bawah syarat tersebut, dan ia tidak meluas kepada apa sahaja yang dihasilkan oleh model yang sama daripada tampalan nota yang tidak disunting.

## Jalankan kitaran jana, semak, uji rintis, semak semula

Jana berdasarkan pelan induk, dan minta hasil pembelajaran yang dimaksudkan, skema jawapan, penyelesaian yang ringkas dan salah tanggapan yang ingin ditangkap oleh setiap pengganggu. Anotasi itu menjadikan reka bentuk boleh diperiksa. Ia bukan bukti bahawa reka bentuk itu kukuh.

Baiki sebelum anda mengumpul. Padamkan dakwaan yang tidak disokong, item berulang, petunjuk tidak sengaja dalam pernyataan soalan, berbilang skema jawapan yang boleh dipertahankan dan kerumitan yang tidak berkaitan dengan konstruk, dan catat apa yang anda ubah, kerana corak pembaikan memberitahu anda bahagian mana prompt yang perlu diperbaiki.

Uji rintis di tempat ujian rintis itu berpatutan. Latihan berisiko rendah, atau ujian rintis terurus di dalam pentaksiran, memberikan anda data respons. Beritahu pelajar cara melaporkan soalan yang kabur atau salah dan bacalah laporan itu, kerana ia ialah isyarat ralat anda yang paling bermaklumat.

Kemudian periksa cara item itu berfungsi: perkadaran yang menjawab dengan betul, pengganggu mana yang menarik respons, dan sama ada kejayaan pada item itu bergerak seiring dengan prestasi pada bahagian lain pentaksiran. Item yang pelajar kuat gagal dan pelajar lemah berjaya ialah kecacatan, bukan soalan yang sukar. Dalam kelas kecil statistik ini tidak stabil, jadi gabungkannya dengan semakan kandungan dan penjelasan pelajar dan bukannya menganggap sesuatu peratusan sebagai keputusan muktamad.

Semak semula, dan simpan rekod: versi yang diluluskan, hasil pembelajaran yang dilayaninya, skema jawapan, rasional, nota semakan dan sejarah pentadbiran. Bagi bank yang besar atau berisiko tinggi, di sinilah pakar pentaksiran dan kaedah psikometrik yang wajar diletakkan, dan kepakaran [[educational-measurement|pengukuran]] bukanlah sesuatu yang boleh digantikan oleh bacaan yang teliti.

## Bagaimana rupanya dalam sesuatu kursus

Dalam kursus pengenalan sosiologi, hasil pembelajarannya mungkin keupayaan membezakan penjelasan struktur daripada penjelasan individu. Item yang lemah meminta pelajar mentakrifkan "struktural", yang mengukur pengenalan kosa kata. Calon yang lebih kukuh memberikan senario pendek tentang sebuah keluarga dan keputusan pekerjaan, kemudian bertanya penjelasan mana yang paling baik mengenal pasti kekangan struktur, dengan pengganggu yang mewakili tafsiran munasabah tetapi berbeza.

Pensyarah menyemak bahawa senario itu benar-benar menyokong skema jawapan, bahawa tiada dua pilihan menyatakan idea yang sama, dan bahawa menjawabnya tidak bergantung pada istilah yang tidak pernah diperkenalkan oleh kursus. Soalan susulan satu baris, "butiran mana yang menyokong pilihan anda?", menyingkap penaakulan yang disembunyikan oleh pilihan terpilih itu. Penyesuaian ini belum diuji sebagai format item, dan nilainya lebih sempit: soalan semakan di atas boleh dijawab sebelum sesuatu item ditadbirkan, dan skema jawapan yang buruk boleh dibaiki sebelum pelajar melihatnya.

Apabila pelajar menyatakan ketidaksukaan secara besar-besaran, isyarat itu mempunyai struktur. Dalam analisis 5,214,211 sesi bagi soalan latihan yang dipaparkan di dalam platform buku teks, ibu jari ke bawah diterima pada kadar 2.00 bagi setiap 1,000 sesi berbanding 3.31 ibu jari ke atas, dan hanya 22,844 daripada 809,848 soalan pernah menerima penilaian ([[johnson-student-ratings-automatically-generated-questions-2025|Johnson et al., 2025]]). Corak dalam undian itu bukan rawak: soalan yang meminta jawapan adverba menarik 5.23 ibu jari ke bawah bagi setiap 1,000 berbanding 1.76 bagi jawapan adjektif, dan kepentingan ayat (nisbah odds 2.38) serta persamaan teks jawapan (1.64) juga menggerakkan penilaian itu. Petua praktikal yang ditala oleh penulis ialah kira-kira 1.62 tidak suka bagi setiap 1,000 apabila kedua-dua isyarat kepentingan hadir. Maksud praktikalnya ialah penilaian pelajar merupakan saluran pengukuran yang lambat tetapi nyata: platform yang membuang soalan yang berulang kali tidak disukai menutup gelung itu, dan pensyarah yang menguji rintis beberapa item memperoleh isyarat yang sama lebih pantas dengan bertanya butiran mana yang diragui oleh pelajar.

Bagi pelajar yang menjana soalan latihan mereka sendiri, peraturan yang sama terpakai pada tahap mereka: cuba item itu, semak penjelasan terhadap sumber kursus, dan bawa kes yang tidak dapat diselesaikan kepada seseorang yang mengetahui subjek itu. [[study-with-ai|Latihan belajar]] yang melatih pelajar menerima skema jawapan yang dijana secara tidak kritis mengajar tabiat yang salah.

## Apa yang akan kembali kepada anda

**"Ia memberikan jawapan dan penjelasan."** Kedua-duanya boleh mengulangi satu kesilapan yang sama, dan penjelasan itu menjana keyakinan justeru kerana ia fasih. Sahkan penaakulan itu terhadap bahan anda, bukan terhadap penyataan semulanya sendiri.

**"Ini hanya soalan latihan."** Latihan mengajar salah tanggapan apabila skema jawapan yang salah tidak dibetulkan, dan pelajar melatih kesilapan itu sama mudahnya seperti jawapan yang betul. Risiko yang lebih rendah mengubah berapa banyak semakan yang berpatutan. Ia tidak mengubah sama ada ketepatan itu penting.

**"Pelajar menyukai kuiz itu."** Keseronokan ialah bukti tentang pengalaman. Kuiz mudah yang semua orang habiskan dengan selesa terasa baik dan mengukur sedikit sahaja, dan audit sains data mendapati populariti item itu tidak disertai sebarang isyarat kesukaran yang boleh digunakan.

**"Rubrik atau tag Bloom menunjukkan ia mencapai hasil pembelajaran."** Label Bloom yang dibekalkan oleh langkah penjanaan yang sama ialah bukti paling tidak bebas yang tersedia. ρ = 0.90 terhadap label dan ρ = 0.06 terhadap prestasi pelajar ialah tepat seperti rupanya apabila diukur.

## Apa yang perlu dilakukan minggu ini

**1.** Pilih satu hasil pembelajaran dan tuliskan bukti yang akan diberikan oleh respons yang memuaskan. Kemudian jana lima item terhadapnya, dengan meminta skema jawapan, penyelesaian dan salah tanggapan yang dimaksudkan di sebalik setiap pengganggu.

**2.** Selesaikan kelima-limanya tanpa melihat skema jawapan, dan catat item yang anda tidak bersetuju dengan model.

**3.** Minta rakan sekerja memeriksa dua calon terkuat dari segi penjajaran dan kekaburan, dan padamkan apa sahaja yang tidak dapat dipertahankan oleh kedua-dua anda.

**4.** Uji rintis item yang terselamat dengan soalan susulan pendek yang menanyakan butiran mana yang menyokong pilihan pelajar.

**5.** Rekod apa yang anda ubah dan mengapa, supaya kumpulan seterusnya bermula daripada prompt yang lebih baik dan bukan yang sama.

## Ke mana untuk pergi seterusnya

[[automated-question-generation|Penjanaan soalan automatik]] ialah halaman konsep bagi kaedah penjanaan dan kualiti terukurnya, dan [[educational-measurement|pengukuran pendidikan]] merangkumi analisis item, kebolehpercayaan dan psikometrik yang hanya diisyaratkan oleh ujian rintis. Kedua-duanya berada di bawah [[assessment-validity|kesahan pentaksiran]], iaitu standard yang dilayani oleh seluruh kitaran itu.

Sisi penghakiman bagi masalah yang sama tergolong dalam [[ai-grading-fairness-reliability|pemarkahan AI]], kerana item yang baik yang dinilai dengan buruk tidak lebih baik daripada item yang buruk yang dinilai dengan baik. Bagi persoalan yang lebih luas tentang apa yang patut diwakili oleh sesuatu gred apabila pelajar boleh menggunakan AI, lihat [[redesign-assessment-ai-era|merangka semula pentaksiran dalam era AI]].
