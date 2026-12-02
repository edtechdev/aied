---
title: "Apakah Pilihan dan Isu yang Perlu Dipertimbangkan Apabila Mengguna Pakai Alat AI?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/adopting-ai-options-and-issues"
source_updated: "2026-11-14T04:15:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: faq
connected_faqs: [institutional-ai-policy, course-ai-policy, checking-whether-educational-ai-works, what-not-to-do-ai-education]
weight: 88
foundations: [ai-literacy, human-ai-collaboration]
technology: [generative-ai, llm, open-source]
ethics: [privacy, equity-in-ai-education, ai-use-disclosure]
methods: [ai-ed-evaluation]
audience: [instructors, administrators, educational technology developers, policymakers, learners]
level: [higher ed, k 12]
institutions: [governance, institutional-ai-infrastructure, shadow-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Seorang ketua jabatan mempunyai tiga sebut harga untuk platform [[intelligent-tutoring|tuisyen AI]] dan tarikh akhir pada hari Jumaat. Seorang [[teacher-role|guru]] mahu menggunakan alat percuma yang sudah digunakan oleh separuh kakitangan. Seorang ketua pegawai maklumat ditanya sama ada institusi itu patut menjalankan modelnya sendiri dan tidak dapat menyatakan berapa kosnya.

Ini adalah soalan yang sama pada tiga aras. Pilihannya lebih sedikit daripada yang dicadangkan oleh senarai vendor, dan isunya bertahan lebih lama daripada mana-mana produk.

Pilihan itu harus sepadan dengan keputusan yang ada di hadapan anda. Individu memutuskan apa yang hendak dimasukkan ke dalam sesuatu alat. Institusi memutuskan siapa yang boleh menggunakan model yang mana, atas data apa, pada kos berapa, dan siapa yang menjawab apabila sesuatu tidak kena. Kebanyakan keputusan penggunaan yang buruk datang daripada menjawab soalan institusi dengan alat individu.

## Versi ringkas

Lima peraturan merangkumi sebahagian besarnya.

1. Selesaikan sempadan data dahulu, kerana segala-galanya boleh dirunding semula kecuali itu.
2. Pilih bentuk terkecil yang sesuai: alat percuma atau penyumberan luar untuk perintis, platform yang dihoskan apabila anda memerlukan kawalan data tanpa GPU, gerbang apabila anda memerlukan kuota dan penghalaan, dan inferens milik sendiri hanya apabila tiga yang lain gagal.
3. Bandingkan harga setiap pengguna dan harga bermeter dengan angka anda sendiri, kerana kebanyakan penggunaan biasanya datang daripada beberapa pengguna berat.
4. Jadikan laluan yang dibenarkan lebih pantas daripada laluan yang tidak diluluskan. EDUCAUSE mendapati 94% kakitangan dan fakulti menggunakan AI untuk kerja, 54% mengetahui tentang dasar itu dan 56% menggunakan alat yang tidak disediakan oleh institusi.
5. Tentukan lebih awal bukti apa yang akan membuatkan anda berhenti, kerana penggunaan tanpa ujian keluar menjadi kekal secara lalai.

## Pada peringkat individu

Seorang pensyarah atau pelajar membuat keputusan data sebelum keputusan pengajaran. Nama pelajar, butiran IEP, nota disiplin dan penyelidikan yang belum diterbitkan mewujudkan liabiliti, jadi buang butiran pengenalinya dahulu dan semak sama ada alat itu masih menjalankan tugasnya. Kemudian baca termanya: penyimpanan, latihan atas input anda dan subprosesor biasanya terletak dalam dokumen yang tidak dibuka oleh sesiapa, dan jika jawapannya tidak dapat ditemui dalam lima minit, anggap ia tidak diketahui.

Ketahui apa yang alat itu lakukan dengan baik. Teks yang dijana paling kuat dalam merangka, menyusun semula dan meringkaskan, dan paling lemah dalam aritmetik, sitasi dan apa-apa yang memerlukan fakta semasa. Ketahui juga kosnya kepada anda. Peringkat percuma adalah percuma kerana penggunaannya ialah produk itu atau kerana peringkat itu akan berubah, dan kedua-duanya ialah sebab untuk sentiasa memikirkan jalan keluar.

Dua soalan kekal. Siapa lagi yang terjejas, kerana alat yang membentuk semula sesuatu kursus ialah keputusan untuk pelajar di dalamnya. Dan sama ada ia dibenarkan: baca dasar itu sekali jika ada, dan jika tiada, bukti [[shadow-ai|AI bayangan]] mencadangkan anda sudah pun membuat dasar secara lalai.

Heuristik yang terus terang: gunakan alat yang dibenarkan apabila ia mudah dicapai, dan apabila tidak, catat apa yang anda lakukan dan mengapa. Rekod itulah yang melindungi anda jika pertimbangan itu dipersoalkan kemudian.

## Pada peringkat institusi

Sesebuah institusi membeli perkhidmatan, aliran data, kewajipan sokongan dan komitmen politik dalam satu pembelian. Enam bentuk membentuk menu sebenar, dan kebanyakan institusi berada dalam dua atau tiga daripadanya tanpa menyedarinya.

Permulaan yang paling mudah ialah alat penyumberan luar percuma. AI Tutor Pro daripada Contact North tidak memerlukan akaun, dan Playlab membolehkan pendidik membina aplikasi yang berasaskan [[curriculum-design|kurikulum]] mereka sendiri sementara vendor menghoskan model. Kedua-duanya baik untuk perintis dan lemah sebagai penyelesaian muktamad: tiada jejak audit, tiada kawalan kuota, dan terma yang boleh berubah.

Membeli tempat duduk pada penyewa komersial, sama ada [[generative-ai|ChatGPT]] Edu, Microsoft 365 Copilot atau Google Gemini for Education, membawa perolehan pantas, SSO dan konsol pentadbir, tetapi meninggalkan pilihan model dan penyimpanan kepada vendor.

Platform yang anda hoskan menyimpan data lebih dekat. [Amplify GenAI](/aied/resources/amplify-genai/) digunakan ke dalam akaun AWS anda sendiri, dan perintis Vanderbilt melaporkan kira-kira \$3 setiap pengguna sebulan pada 1,300 pengguna, separuh daripadanya di bawah \$1 dalam bentuk token. Itu membeli kawalan data tanpa GPU.

Gerbang yang menaungi beberapa penyedia meletakkan satu pintu masuk di hadapan mereka semua. Ia membawa kuota, SSO, pengelogan dan penghalaan serantau; Fontys menjalankan satu gerbang untuk 300 pengguna di bawah had bulanan \$500 yang tidak pernah dilepasi, dan [MindRouter](/aied/resources/mindrouter/) menambah penjadualan berwajaran peranan dan pemeteran tenaga.

Inferens anda sendiri ialah bentuk paling mahal dan paling bebas. Dua perkhidmatan Purdue mencapai lebih 1000 pengguna pada 10+ model [[open-source|sumber terbuka]] dengan kos perkakasan kira-kira \$100,000, sebelum perbelanjaan kakitangan. Ia menjawab kepada pengawal selia tanpa meminta kebenaran vendor.

Bentuk terakhir ialah AI di dalam alat yang sudah anda jalankan: jenis soalan Moodle, rakan AI platform perbincangan, alat maklum balas esei. Usaha yang rendah dan perubahan kursus demi kursus, dengan sedikit sahaja yang dipelajari di peringkat pusat.

## Isu yang tidak hilang

[[privacy|Perlindungan data]] datang dahulu. Yang penting ialah rekod mana yang kini wujud sedangkan sebelumnya tidak, di mana ia disimpan dan siapa yang boleh mengambilnya. Alat yang menerima senarai kelas telah mencipta rekod institusi walau apa pun yang dikatakan kontrak.

Identiti dan akses menyusul. Apa-apa yang digunakan pada skala besar memerlukan SSO, akses berasaskan peranan dan proses keluar, dan alat yang tidak dapat menyahaktifkan akaun pekerja yang akan keluar meninggalkan akaun yang masih aktif dengan data anda di dalamnya.

Kos bergantung pada cara harga dikira. Harga setiap pengguna memberi ganjaran kepada bilangan orang, manakala harga bermeter memberi ganjaran kepada penggunaan. Kerana sebahagian kecil pengguna biasanya menjana kebanyakan token, harga setiap pengguna kelihatan murah sehingga pengguna berat berpindah ke tempat lain.

Pengukuran biasanya bahagian yang tiada. EDUCAUSE mendapati 92% mempunyai strategi AI berkaitan kerja dan 13% mengukur pulangan pelaburan. Jika anda tidak dapat menyatakan apa yang digantikan oleh alat itu, anda tidak dapat mempertahankan pembaharuannya.

[[equity-in-ai-education|Ekuiti]] dan kebolehcapaian tergolong dalam perolehan dan bukan dalam pembaikan kemudian. Alat yang memerlukan sambungan pantas, peringkat berbayar atau kefasihan bahasa Inggeris menyebarkan manfaatnya secara tidak sekata.

[[academic-integrity|Integriti akademik]] mengubah apa yang ditaksir oleh pentaksiran. Apabila sesuatu alat dapat menyiapkan tugasan itu, tugasan itulah yang perlu disemak semula.

Kakitangan dan kebergantungan pada vendor sama pentingnya dengan harga. Setiap bentuk di atas kecuali yang percuma memerlukan seorang pemilik, dan kegagalan biasa ialah membeli bentuk keempat atau kelima dan mengendalikannya dengan sesiapa sahaja yang sudah sibuk. Tanyakan apa yang berlaku pada pembaharuan, pada perubahan harga dan pada penghentian model; bentuk gerbang wujud supaya jawapannya ialah perubahan penghalaan dan bukan migrasi.

## Rupa tahun pertama yang baik

Pilih dua atau tiga ukuran sebelum apa-apa dilancarkan: siapa yang menggunakannya, untuk apa, berapa kosnya bagi setiap pengguna aktif, dan apa yang berubah dalam kerja itu. Perintis yang tidak dapat menghasilkan angka tersebut hanyalah demonstrasi dengan bajet.

Semak syarat sempadan pada masa yang sama. Jika alat itu menyentuh rekod pelajar, adakah aliran data sepadan dengan apa yang anda beritahu kepada pejabat privasi? Jika penggunaan tidak diukur, adakah itu kerana alat itu tidak dapat melaporkan atau kerana tiada siapa yang bertanya?

Pastikan laluan yang dibenarkan kekal pendek. Angka EDUCAUSE mencadangkan orang memintas tadbir urus kerana laluan yang diluluskan mengambil masa lebih lama daripada tugasan itu sendiri. Gerbang dengan kad model dan akses pada hari yang sama ialah instrumen tadbir urus sama seperti ia kemudahan IT.

## Kesilapan biasa

Membeli platform sebelum menamakan masalah menghasilkan statistik penggunaan dan sedikit sahaja selainnya. Menganggap percuma sebagai strategi berkesan untuk perintis tetapi gagal sebagai infrastruktur. Model tempatan mengubah siapa yang boleh dikenakan sepina; ia tidak menentukan sama ada prompt disimpan. Mengukur kepuasan dan bukan kesan menukar "guru menyukainya" menjadi penemuan yang sebenarnya bukan penemuan. Dan dasar yang diterbitkan tanpa laluan yang boleh dilaksanakan menggambarkan keutamaan dan bukan peraturan.
