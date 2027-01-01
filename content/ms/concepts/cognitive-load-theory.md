---
title: Teori Beban Kognitif
created: "2026-12-14T13:40:31-05:00"
updated: "2026-12-14T13:40:31-05:00"
translation_of: "concepts/cognitive-load-theory"
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Teori beban kognitif** — satu huraian pengajaran yang dibina atas satu kekangan: memori kerja hanya memegang beberapa elemen baharu pada satu masa, manakala memori jangka panjang memegang skema yang membolehkan pakar memperlakukan banyak elemen sebagai satu. Pengajaran yang membebankan memori kerja menghalang pembinaan skema yang cuba dihasilkannya. Teori ini penting dalam pendidikan AI kerana ia memisahkan dua perkara yang boleh dilakukan oleh sesuatu alat serentak: menghapuskan kerja yang menghalang, dan menghapuskan kerja yang menjadi tujuan.

> **Amaran tentang asas bukti.** Teori beban kognitif telah dikritik atas alasan konseptual dan metodologi. Tiga jenis bebannya tidak dapat dibezakan sebelum pengajaran, yang membolehkan mana-mana keputusan dijelaskan selepas fakta, dan andaian penambahan serta pengukurannya tidak disokong. Kebanyakan kajian mengukur beban dengan satu penilaian kendiri. Tugas makmal di sebalik teori itu adalah singkat, dan beberapa dapatan mereka mengecil atau berbalik di dalam bilik darjah ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Soalan untuk difikirkan

- Apabila sesuatu alat menurunkan kesukaran sesuatu tugasan, bahagian kesukaran yang mana telah dihapuskannya — bahagian yang menghalang, atau bahagian yang menjadi pembelajaran itu?
- Contoh kerja membantu orang baharu dan boleh memudaratkan pakar. Apakah dalam kursus anda yang memberitahu anda yang mana satu pelajar itu, pada saat itu, untuk tugasan itu?
- Maklum balas AI boleh meningkatkan usaha pada bahan dan bukannya menurunkannya. Adakah penilaian anda akan menyedari perbezaannya, atau hanya penarafan kepuasan?
- Jika beban dipegang bersama oleh seseorang dan alat, apakah maksud skor memori kerja individu?
- Penarafan beban yang mana dalam tinjauan institusi anda akan bertahan apabila ditanya "beban apa, untuk siapa"?

## Pengenalan

Huraian Sweller, yang dibangunkan sejak 1980-an, memperlakukan pembelajaran sebagai pembinaan skema dalam [[cognitive-psychology|memori jangka panjang]] di bawah satu leher botol yang sempit. Memori kerja boleh memproses segelintir elemen yang berinteraksi, dan tidak lebih, tetapi sesuatu skema dikira sebagai satu elemen setelah ia wujud. Segala yang diramalkan teori tentang pengajaran berpunca daripada asimetri itu: apa yang membebankan orang baharu ialah satu langkah tunggal bagi pakar, dan reka bentuk yang mengabaikan perbezaan itu boleh menjadi terlalu sukar dan terlalu mudah dalam bilik yang sama.

Dalam pendidikan AI, teori ini menjalankan dua tugas. Ia menjelaskan mengapa bantuan boleh benar-benar berguna — alat boleh memegang bahagian masalah yang belum dapat dipegang oleh pelajar, meninggalkan perhatian untuk hubungan yang diajar. Ia juga menjelaskan mengapa bantuan boleh menjadi lengai atau memudaratkan: jika alat melakukan pemprosesan yang sepatutnya membina skema, pelajar tamat dengan produk tetapi tanpa struktur. Perbezaan itu bukan retorik. Dua kajian baru-baru ini mengukur kedua-dua beban secara berasingan dalam reka bentuk yang sama dan mendapati alat itu melegakan satu sambil mengubah yang lain ke arah bertentangan. Ia juga bukan dakwaan yang sama dengan [[cognitive-offloading|pemindahan]], yang memperihalkan apa yang diserahkan pelajar kepada alat, atau dengan [[cognitive-surrender|penyerahan]], yang bertanya sama ada pelajar mengekalkan pertimbangan.

## Seni bina yang diandaikan oleh teori

Tiga komitmen melakukan sebahagian besar kerja itu. Memori kerja terhad dari segi bilangan elemen baharu yang berinteraksi yang boleh dipegangnya, bukan dari segi jumlah masa yang dihabiskan. Memori jangka panjang secara efektifnya tidak terhad dan menyimpan skema yang mengelompokkan elemen tersebut. Kepakaran oleh itu ialah perubahan dalam apa yang dikira sebagai elemen, yang menjadikan preskripsi pengajaran bersyarat kepada [[prior-knowledge|pengetahuan sedia ada]] dan bukannya mutlak.

Kuantiti pusat teori ialah *interaktiviti elemen*: berapa banyak bahagian sesuatu tugasan mesti dipegang bersama untuk memahaminya. Senarai perbendaharaan kata mempunyai interaktiviti rendah kerana item boleh dipelajari satu demi satu. Persamaan mempunyai interaktiviti tinggi kerana sebutannya hanya bermakna bersama. Kesukaran yang datang daripada interaktiviti tidak boleh dihapuskan tanpa menghapuskan kandungan, sebab itulah teori membezakannya daripada kesukaran yang datang daripada persembahan.

Perbezaan itulah tempat [[worked-examples|contoh kerja]], [[scaffolding|perancah]], [[desirable-difficulties|kesukaran yang diingini]] dan [[retrieval-spacing-interleaving|latihan pengambilan semula]] bertemu. Setiap satu ialah jawapan berbeza kepada soalan yang sama: pemprosesan mana yang patut dilakukan oleh [[learning-design|reka bentuk]], dan mana yang patut dilakukan oleh pelajar?

## Tiga beban, dan satu semakan

Taksonomi lazim memisahkan beban intrinsik, yang ditetapkan oleh interaktiviti elemen berbanding pelajar; beban luaran, yang dikenakan oleh cara bahan dipersembahkan dan dikendalikan; dan beban germane, usaha membina serta mengautomasikan skema. Peraturan reka bentuk menyusul: kurangkan yang luaran, uruskan yang intrinsik, lindungi yang germane.

Taksonomi itu telah disemak. Satu penyataan semula pada 2019 oleh Sweller dan rakan-rakan menggugurkan beban germane sebagai sumber bebas dan memperlakukannya sebagai sumber memori kerja yang diperuntukkan oleh pelajar kepada pemprosesan intrinsik. Banyak kertas empirikal, termasuk dua di bawah, masih melaporkan tiga ukuran berasingan, dan perbezaan itu penting semasa membacanya: kenaikan "beban germane" boleh bermakna pelajar bekerja lebih keras pada bahan, bukan bahawa jenis beban ketiga muncul.

Ramalan paling tajam teori ialah kesan pembalikan kepakaran: panduan yang membantu orang baharu boleh menghalang seseorang yang sudah mempunyai skema, kerana panduan itu kini berlebihan dan tetap mesti diproses. Ia ialah ramalan tentang pengajaran, bukan tentang pelajar, dan ia boleh diuji dengan alat dalam gelung.

## Apa yang dilakukan AI generatif terhadap setiap beban

[[wu-genai-use-patterns-knowledge-organization-2026|Wu dan rakan-rakan (2026)]] bertanya kepada 1,157 mahasiswa universiti China tentang satu tugasan kursus baru-baru ini dan memisahkan pembahagian kerja itu kepada dua cara. Penggunaan substitutif menyerahkan analisis teras, penaakulan atau penjanaan kandungan kepada alat; penggunaan augmentatif menggunakan penjelasan, petunjuk dan maklum balas sementara pelajar meneruskan tugasan. Kedua-duanya menurunkan beban berlebihan yang dirasakan (β = −0.159 dan −0.252) serta beban luaran (β = −0.223 dan −0.227). Selepas titik itu, keduanya menyimpang dengan tajam.

Substitusi meramalkan usaha yang *lebih sedikit* untuk memahami dan mengintegrasikan bahan (β = −0.228); augmentasi meramalkan lebih banyak (β = 0.303). Usaha itu ialah peramal terkuat bagi sejauh mana teraturnya pengetahuan pelajar selepas itu (β = 0.533, dengan 38.9% varians dijelaskan), dan laluan pengantaraan mengikuti pemisahan yang sama: −0.121 melalui pelaburan bagi substitusi berbanding 0.162 bagi augmentasi. Melegakan beban dan melakukan kerja kognitif ialah dua hasil, dan alat boleh menyampaikan yang pertama sambil menghapuskan yang kedua.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger dan Liening (2026)]] memisahkan akses daripada penggunaan dalam simulasi perniagaan lima minggu dengan 234 pelajar dan 1,147 pemerhatian mingguan. Sekadar menyediakan maklum balas AI perbualan tidak menggerakkan beban luaran (β = .071, p = .481) mahupun beban germane (β = .019, p = .807). Pelajar yang menggunakannya secara tetap melaporkan beban germane yang lebih tinggi daripada bukan pengguna (β = −.468, p < .001) dan kawalan (β = −.253, p = .028), manakala beban luaran tidak pernah dikurangkan oleh akses atau penggunaan.

Corak di dalam kajian itu ialah yang menarik secara teori. Beban intrinsik memacu beban luaran (β = .647), [[metacognition|kawal selia kendiri metakognitif]] memacu beban germane (β = .363), dan beban luaran berkait negatif dengan beban germane (β = −.178), iaitu seperti yang ditentukan teori. Kedua-dua beban juga menurun sepanjang lima minggu (luaran β = −.388), satu kesan kebaharuan yang kelihatan pada ukuran kognitif dan bukannya ukuran penglibatan.

## Apabila bantuan menjadi beban

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf dan rakan-rakan (2026)]] menjalankan empat eksperimen lapan minggu dengan pelajar [[cs-education|sains komputer]] Tahun 3 di Arab Saudi (88, 158, 172 dan 165 pelajar), mengukur beban setiap minggu dan menguji prestasi selepas sokongan ditarik balik. Eksperimen kedua menghasilkan persilangan yang diramalkan teori: panduan terperinci memotong beban luaran dan menaikkan skor tanpa sokongan bagi pelajar berkepakaran rendah, tetapi menaikkan beban luaran dan menurunkan skor bagi pelajar berkepakaran lebih tinggi.

Eksperimen lain membataskan kesan itu. Tugasan yang lebih sukar menaikkan beban intrinsik dan memudaratkan orang baharu kira-kira dua kali ganda, tanpa dengan sendirinya membalikkan nilai sokongan. Akses akaun diperibadikan membantu pelajar yang lebih lemah dan tidak memudaratkan yang lebih kuat. Manfaat yang berkurang apabila kepakaran bertambah bukanlah sama dengan pembalikan, dan hanya keadaan panduan mencapai kes kedua.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn dan rakan-rakan (2026)]] menguji persoalan penyampaian itu secara langsung. Lapan puluh enam mahasiswa dalam sembilan kumpulan tutorial mengerjakan masalah hukum Gauss dengan contoh kerja pintar yang disampaikan chatbot, contoh kerja statik yang dipadankan, atau skrip kuliah. Ketiga-tiganya bertambah baik dan keadaan tidak berpisah. Empat minggu kemudian, dalam sampel yang berkurangan dan dipilih sendiri secara selektif, contoh statik mengatasi skrip dan kedua-dua keadaan contoh kerja masih tidak berbeza. Dalam kerja rumah pilihan bebas, 62–71% pelajar hanya menggunakan contoh statik dan paling banyak 8% hanya menggunakan chatbot.

Satu kuasi-eksperimen dengan 86 pelajar [[secondary-education|sekolah menengah]] atas di Ghana sepadan dengan corak yang sama: perancah generatif yang dibina untuk memberi petunjuk dan soalan dan bukannya menyelesaikan menaikkan skor bukti geometri berbanding kawalan, dan keuntungan itu kekal selepas diselaraskan untuk garis dasar ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et al., 2026]]). [[visualization|Visualisasi]] semata-mata tidak membina kemahiran bukti, jadi perancah itu membekalkan panduan dan bukannya paparan.

Mereka bentuk untuk beban, dengan kata lain, tidak memerlukan mekanisme penyampaian terbaharu. Contoh kerja statik sudah melaksanakan preskripsi teori itu, dan versi perbualan tidak menambah pembelajaran yang boleh diukur.

## Mereka bentuk untuk beban dengan AI

Kes positif paling jelas ialah alat yang dibina untuk memberi petunjuk dan bukannya menyelesaikan. Dalam satu kajian kuasi-eksperimen terhadap 86 pelajar sekolah menengah atas Ghana, perancah AI generatif yang menjana perwakilan dan mengemukakan soalan justifikasi menaikkan skor penaakulan dan bukti geometri daripada 12.37 kepada 21.74, berbanding keuntungan kawalan yang jauh lebih kecil, dan kelebihan itu kekal di bawah ANCOVA. Alat itu memikul beban perwakilan sambil meninggalkan hujah kepada pelajar.

Peraturan reka bentuk yang menyusul adalah sempit dan boleh diuji. Hapuskan beban luaran — arahan yang tidak jelas, perhatian terbelah, penjelasan berlebihan, pencarian fail yang hilang. Lindungi pemprosesan yang membina skema, walaupun alat boleh melakukannya lebih cepat. Kalibrasi kepada kepakaran, kerana panduan yang sama ialah perancah bagi seorang pelajar dan cukai bagi yang lain.

Huraian [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] tentang persekitaran AI kadar kendiri menambah versi kawal selia bagi perkara yang sama: pelajar yang bergelut dalam format kadar kendiri berbeza dari segi [[self-regulated-learning|perancangan dan pemantauan]], bukan hanya motivasi, jadi perancah mesti menyasarkan kawal selia dan bukannya penyampaian kandungan.

## Di mana teori itu dipertikaikan

**Pengukuran.** Beban biasanya dilaporkan sendiri, dan tiga kategori itu sukar dipisahkan dalam amalan. Penulis Yusuf berhujah untuk mengukurnya secara berasingan kerana ia berkelakuan berbeza: beban luaran menjejaki sama ada sokongan telah menjadi berlebihan, manakala beban intrinsik menjejaki tuntutan tugasan. Satu penarafan "kesukaran" tunggal akan mengaburkan kedua-duanya.

**Status konstruk.** Penurunan taraf beban germane pada 2019 mengeluarkan salah satu daripada tiga kategori utama teori itu daripada seni bina. Kajian yang masih melaporkannya tidak semestinya salah, tetapi pembaca patut menyemak versi teori mana yang digunakan sesuatu kertas sebelum membandingkan pekali.

**Kebolehpalsuan.** Penjelasan beban sering diberikan selepas keputusan: tugasan yang berjaya dikatakan telah mengurus beban, dan yang gagal dikatakan telah membebankannya. Teori itu boleh diuji apabila ia membuat ramalan berarah terlebih dahulu, seperti yang dilakukan pembalikan kepakaran, dan lebih lemah apabila ia digunakan untuk memerihalkan semula sesuatu hasil.

**Unit analisis.** [[distributed-cognition|Kognisi teragih]] dan [[sidorkin-extended-executive-cognition-2025|kognisi eksekutif lanjutan Sidorkin (2025)]] berhujah bahawa dalam kerja kaya alat, beban dipegang bersama oleh orang dan sistem. Teori beban kognitif memodelkan satu memori kerja; seorang pelajar ditambah agen bukan satu memori kerja, dan teori itu tiada huraian yang mantap tentang pasangan tersebut.

**Masa.** [[critical-thinking-paradox-genai-learning-2026|Lin dan Al-Hada (2026)]] menamakan *hutang kognitif*: kemungkinan pengurangan terkumpul dalam prestasi tanpa bantuan yang kekal lebih lama daripada episod berbantukan. Ukuran beban satu sesi tidak dapat melihatnya, dan konstruk itu ialah sebab utama untuk memperlakukan sesi yang selesa sebagai bukti pembelajaran yang lemah.

**Satu percubaan rawak mendapati pengurangan beban apabila bantuan bersifat pilihan dan berpaut pada teks yang ditetapkan.** [[cognitive-load-genai-reading-rct-2027|Veng dan Rutherford (2026)]] memberikan 92 pelajar bahasa Inggeris akses pilihan kepada chatbot semasa membaca teks statistik, berbanding kawalan aktif yang menjawab tinjauan beban timbul yang sama dan kumpulan biasa. Pemahaman meningkat melebihi kedua-duanya, dan hanya laluan beban luaran membawa kesan tidak langsung yang signifikan: beban luaran menurun, beban germane meningkat, dan beban intrinsik tidak bergerak. Reka bentuk itulah perbezaannya: akses bersifat pilihan dan berpaut pada teks yang ditetapkan, jadi bantuan tiba di tempat bacaan tersekat dan bukannya menggantikan bacaan itu sendiri.
## Implikasi untuk Amalan

- **Tulis bajet beban sebelum memilih alat.** Namakan pemprosesan mana yang hendak dibina oleh tugasan, kemudian tentukan apa yang boleh dilakukan alat. Jika tugasan itu untuk membina hujah, alat yang menghasilkan hujah telah menghapuskan tugasan itu.
- **Kurangkan beban luaran dahulu, dan semak sama ada ia menurun.** Kedua-dua kajian yang mengukurnya mendapati alat itu tidak menurunkan beban luaran dengan sendirinya. Akses bukan rawatan: kesan itu hanya muncul bagi pelajar yang menggunakan maklum balas secara tetap.
- **Kalibrasi panduan kepada kepakaran, dan jangkakan persilangan.** Panduan tinggi membantu orang baharu dan menaikkan beban luaran bagi pelajar yang lebih berpengetahuan dalam eksperimen yang sama. Satu tetapan lalai tunggal akan salah bagi salah satu kumpulan itu.
- **Utamakan penyampaian yang lebih mudah yang melaksanakan reka bentuk itu.** Contoh kerja statik menyamai contoh yang disampaikan chatbot, dan pelajar memilihnya apabila diberi pilihan.
- **Ukur prestasi tanpa bantuan, bukan keselesaan sesi.** Beban yang penting ialah yang kekal apabila sokongan ditarik balik.
- **Jangan perlakukan kesukaran yang lebih rendah sebagai kejayaan.** Penggunaan substitutif menurunkan kedua-dua ukuran beban dan meramalkan pelaburan yang lebih sedikit; penggunaan augmentatif menurunkannya dan meramalkan lebih banyak.

## Salah faham lazim

- **"Teori beban kognitif menyatakan jadikan pembelajaran mudah."** Ia menyatakan hapuskan beban yang tiada tujuan pembelajaran dan lindungi beban yang ada. [[desirable-difficulties|Kesukaran yang diingini]] ialah pelanggaran sengaja terhadap versi mudah itu, dan teori menyokongnya.
- **"Jika AI mengurangkan beban, ia memperbaiki pembelajaran."** Penggunaan substitutif mengurangkan beban berlebihan dan beban luaran serta meramalkan usaha yang lebih sedikit pada bahan, yang seterusnya meramalkan pengetahuan yang kurang teratur.
- **"Lebih banyak panduan sentiasa lebih selamat."** Panduan yang berlebihan bagi pakar menjadi beban baharu, iaitu persilangan yang diperhatikan Yusuf dan rakan-rakan dengan tutor GenAI.
- **"Beban boleh dibaca daripada tinjauan kepuasan."** Kedua-duanya boleh dipisahkan: dalam kajian simulasi, beban menurun sepanjang lima minggu manakala kisah penglibatan intervensi tidak berubah, dan akses semata-mata tidak menggerakkan sebarang ukuran beban.
- **"Teori beban kognitif adalah tentang memori kerja individu, jadi ia tidak boleh memperihalkan penggunaan AI."** Ia memperihalkan separuh individu itu dengan baik; pasangan tersebut ialah masalah teori terbuka, iaitu perkara yang dipertikaikan oleh huraian kognisi teragih dan kognisi lanjutan.
