---
title: "Apa yang Perlu Diketahui Pendidik tentang Pemantauan AI dan Pengumpulan Data Siswa?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
translation_of: faqs/ai-monitoring-student-data
source_updated: "2026-12-17T09:45:30-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

Misalkan ketua departemen Anda bertanya berapa banyak mahasiswa yang datang menemui Anda selama jam konsultasi Anda semester ini.

Anda mungkin harus menebak-nebak.

Bagaimana jika Anda diminta memberikan daftar mahasiswa itu, beserta pertanyaan yang diajukan masing-masing kepada Anda?

Bagaimana dengan rekaman setiap percakapan? Perkiraan seberapa cemas atau bingung setiap mahasiswa terlihat? Prediksi seberapa besar kemungkinan masing-masing gagal di mata kuliah Anda?

Ngomong-ngomong, jika Anda memberi tahu mahasiswa di awal bahwa Anda akan memberikan semua informasi ini, berapa banyak dari mereka yang akan datang menemui Anda?

Sekarang misalkan Anda menambahkan [[intelligent-tutoring|tutor AI]] ke mata kuliah daring Anda. Mana dari hal-hal di atas yang ingin Anda lihat di dasbor pengajar Anda?

**Hal-hal mana yang akan tetap direkam meskipun Anda tidak pernah membuka dasbornya?**

## Versi singkat

**Putuskan apa yang akan Anda lakukan secara berbeda untuk seorang mahasiswa jika Anda memiliki informasinya. Lalu lihat seberapa sedikit informasi yang Anda perlukan untuk melakukannya.**

Jika 20 mahasiswa bertanya kepada tutor AI Anda apa yang Anda maksud dengan "mengevaluasi secara kritis", Anda mungkin ingin memberikan contoh. Apakah Anda perlu nama mereka? Seluruh percakapan mereka? Ukuran kekecewaan setiap mahasiswa?

Jika seorang mahasiswa ingin Anda melihat percakapan tertentu, beri mereka cara untuk mengirimkannya kepada Anda.

Saya akan membiarkan penskoran perhatian dan emosi otomatis dalam keadaan mati. Jangan gunakan permintaan bantuan mahasiswa sebagai bukti yang memberatkan mereka saat menilai, membimbing, atau mengambil keputusan penerimaan.

**Akankah mahasiswa tetap merasa nyaman meminta bantuan, membuat kesalahan, dan mencoba ide setelah mereka tahu siapa yang mengawasi?** Itu pertanyaan pedagogis sekaligus pertanyaan [[privacy|privasi data]].

## Apa sebenarnya yang kita pantau?

Kita sudah melakukan [[learning-analytics|analitik pembelajaran]] jauh sebelum ChatGPT ada. Anda dapat menggunakan informasi tentang mahasiswa untuk memperbaiki mata kuliah tanpa AI. Dan Anda dapat menggunakan [[ai-education|AI dalam pengajaran Anda]] tanpa memberikan informasi apa pun tentang mahasiswa secara individu.

Sebagai contoh, misalkan [[edtech-platform|sistem manajemen pembelajaran]] Anda melaporkan bahwa seorang mahasiswa belum membuka Bab 4.

- **Apa yang direkam?** Tidak ada catatan bahwa mahasiswa membuka tautan ke Bab 4 di mata kuliah Anda.
- **Apa yang kita simpulkan?** Mahasiswa itu tidak mengerjakan bacaan.
- **Apa yang kita lakukan tentang itu?** Kita mengurangi poin partisipasi.

Bagaimana jika mahasiswa itu mengunduh seluruh buku teks pada pekan pertama kuliah?

Perangkat lunak itu bisa saja mencatat dengan sangat akurat. Kitalah yang memasukkan kesalahannya. AI dapat mengotomatiskan dua langkah terakhir juga.

Dan misalkan mahasiswa itu *memang tidak* mengerjakan bacaan. Akankah Anda menanggapi secara berbeda jika mengetahui bahwa tautan ke Bab 4 rusak bagi semua orang yang memakai ponsel?

## Jenis data mahasiswa apa yang kadang dikumpulkan?

Apa yang **diamati, disimpulkan, disimpan, dan dibagikan** oleh suatu alat bisa jadi empat hal yang berbeda. Contoh-contoh ini berasal dari produk dan proyek riset yang berbeda. Periksa fitur mana yang benar-benar digunakan institusi Anda.

| Data | Apa yang mungkin dikumpulkan atau disimpulkan? | Apa yang bisa salah, dan apa yang mungkin Anda lakukan secara berbeda? |
| --- | --- | --- |
| Aktivitas kursus | Login, klik, waktu di halaman, jeda video, kehadiran, dan post diskusi. | Membiarkan halaman terbuka bisa terlihat seperti berjam-jam belajar. Mintalah mahasiswa menerapkan sebuah ide dari bacaan. |
| Karya dan latihan mahasiswa | Jawaban, percobaan yang salah, permintaan petunjuk, draf, revisi, kode, dan umpan balik. | Menghitung setiap kesalahan sebagai kerugian mahasiswa memberi mereka insentif yang cukup kuat untuk berlatih di tempat lain. Beri tahu mereka percobaan mana yang dihitung dan pisahkan latihan dari penilaian. |
| Percakapan dan berkas | Prompt, respons, judul obrolan, audio, transkrip, makalah yang diunggah, foto, dan dokumen. | Seorang mahasiswa mungkin menyebut disabilitas, masalah keluarga, atau informasi pribadi orang lain. Biarkan mahasiswa membagikan percakapan pilihan mereka sendiri. Periksa siapa yang dapat mengambil sisanya. |
| Aktivitas menulis dan komputer | Irama mengetik, jeda, teks yang ditempel, suntingan, perpindahan jendela, dan tangkapan layar. | Seorang mahasiswa mungkin menulis secara luring, memakai dikte, atau beralih ke referensi yang diizinkan. Tanyakan tentang karyanya sebelum menarik kesimpulan tentang kepenulisan. |
| Informasi akun, perangkat, dan lokasi | Alamat email, alamat IP, pengenal perangkat, cookie, waktu login, dan terkadang data lokasi atau Wi-Fi kampus. | Catatan yang dikumpulkan untuk memecahkan masalah koneksi dapat digabungkan untuk melacak pergerakan seseorang. Batasi akses dan singkirkan penggunaan yang tidak terkait. |
| Lingkungan ujian | Rekaman webcam dan mikrofon, pemindaian ruangan, suara latar, dan orang lain yang kebetulan ada di rumah. | Teman sekamar tidak pernah terdaftar di mata kuliah Anda. Pertimbangkan opsi yang diawasi di kampus atau cara lain untuk menunjukkan keterampilan tersebut. |
| Data identitas dan biometrik | Foto identitas, pencocokan wajah, atau representasi numerik wajah atau suara yang digunakan untuk mengenali seseorang. | Kegagalan pencocokan dapat mengunci mahasiswa dari ujian. Sediakan cara lain untuk memverifikasi identitas dengan cepat. Tanyakan apakah sistem menyimpan rekaman biometrik yang dapat digunakan ulang. |
| Perhatian dan emosi | Tatapan, gerakan kepala, ekspresi wajah, suara, atau pilihan kata yang digunakan untuk memperkirakan kebosanan, kecemasan, perhatian, atau kebingungan. | Melihat ke bawah untuk mengerjakan soal di kertas bisa terlihat seperti kurang perhatian. Mintalah mahasiswa menunjukkan kepada Anda bagaimana mereka mendekati soal itu. |
| Sinyal fisiologis | Detak jantung, konduktansi kulit, atau, dalam beberapa pengaturan riset, aktivitas listrik otak yang direkam menggunakan [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Perubahan gairah memiliki banyak kemungkinan penjelasan. Tanyakan keputusan pendidikan apa yang membenarkan pengumpulan sinyal tubuh sejak awal. |
| Catatan dan prediksi gabungan | Nilai, riwayat pendaftaran, catatan bimbingan, dan catatan bantuan keuangan yang digabungkan dengan data aktivitas untuk memprediksi pengunduran diri atau merekomendasikan mata kuliah. | Sebuah perkiraan dapat mengikuti mahasiswa ke mata kuliah lain atau memengaruhi rekomendasi pembimbing. Tunjukkan buktinya, biarkan mahasiswa mengoreksinya, dan tetapkan kapan prediksi itu kedaluwarsa. |

Bagaimana dengan ras, usia, disabilitas, atau bahasa ibu? Anda mungkin punya alasan kuat untuk memeriksa apakah suatu sistem menandai satu kelompok mahasiswa lebih sering daripada kelompok lain. Berikan kepada orang-orang yang berwenang melakukan analisis itu hanya informasi yang mereka butuhkan. Itu tidak berarti perangkat lunak tutoring perlu mengetahui status disabilitas mahasiswa untuk menawarkan petunjuk.

Salah satu sumber data mahasiswa yang mudah terlewatkan adalah **Anda sendiri**. Pernahkah Anda menempelkan email, post diskusi, atau tugas seorang mahasiswa ke dalam alat AI untuk membantu Anda menanggapi?

Bahkan setelah Anda menghapus namanya, seberapa anonim sebuah email dari satu-satunya mahasiswa di kelompok klinik Selasa malam Anda yang melewatkan rotasi pekan lalu? Anda dapat meminta bantuan menjelaskan kebijakan kuliah pengganti dengan menggunakan contoh fiktif.

## Bagaimana saya bisa menggunakan analitik pembelajaran untuk meningkatkan pengajaran saya?

Misalkan Anda bertanya kepada kelas Anda berapa harga buku teks \$100 jika harganya naik 20% lalu turun 20%.

Cukup banyak yang menjawab \$100.

Saya tertarik mengetahui alasannya. Berikut prompt yang dapat Anda berikan kepada asisten AI tanpa memberikannya buku nilai.

> Mahasiswa saya berpikir bahwa kenaikan 20% yang diikuti penurunan 20% membuat harga tidak berubah. Sarankan dua kemungkinan penjelasan untuk jawaban mereka dan satu pertanyaan yang akan membantu saya membedakannya.

Misalnya, apakah mahasiswa berpikir kedua persentase itu otomatis saling meniadakan, atau apakah mereka kesulitan menghitung persentase kedua?

Coba tanyakan, "Berapa 20% dari \$120?"

Sekarang mintalah mahasiswa menjelaskan mengapa harga naik \$20 dan turun \$24, sehingga Anda menyisakan buku teks \$96. Sepekan kemudian, coba pertanyaan serupa yang melibatkan kenaikan gaji dan pemotongan gaji.

Anda baru saja menggunakan informasi tentang mahasiswa Anda untuk menilai efektivitas *pengajaran Anda*.

Dalam [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|sebuah studi tentang sistem tutoring matematika ASSISTments]], peneliti secara acak mendorong sebagian guru untuk melihat laporan tugas. Mereka menemukan bukti bahwa melihat laporan itu membantu lebih banyak mahasiswa menyelesaikan tugas berikutnya. Mereka tidak menemukan perbaikan yang andal pada ukuran pembelajaran dalam studi tersebut.

Jika Anda memang perlu menghubungi mahasiswa secara individu, pesan mana yang lebih ingin Anda terima?

> Sistem peringatan dini kami telah mengidentifikasi Anda sebagai mahasiswa yang tidak terlibat dan berisiko tinggi gagal.

> Saya tidak melihat tugas pertama Anda di buku nilai. Jika Anda sudah mengumpulkannya, mohon beri tahu saya agar saya dapat memeriksa apa yang terjadi. Jika Anda kesulitan memulai, apakah akan membantu jika kita membahas soal pertama bersama-sama?

Ngomong-ngomong, apakah Anda perlu AI untuk mengirim pesan kedua?

## Bagaimana jika sistem peringatan dini akurat 90%?

Misalkan kita mengevaluasi sebuah sistem menggunakan catatan semester lalu. Kita hanya memberikannya informasi yang tersedia sepekan sebelum tenggat tugas. Dari 100 mahasiswa, 10 tidak mengumpulkan tugas.

Sistem ini mengidentifikasi dengan benar 90% mahasiswa yang tidak mengumpulkan dan 90% mereka yang mengumpulkan.

**Dari mahasiswa yang ditandai, berapa banyak yang benar-benar tidak mengumpulkan tugas?**

| Apa yang terjadi | Ditandai | Tidak ditandai |
| --- | ---: | ---: |
| Tidak mengumpulkan tugas | 9 | 1 |
| Mengumpulkan tugas | 9 | 81 |

**Setengah.** Sembilan dari 18 peringatan adalah alarm palsu. Sistem juga melewatkan satu mahasiswa yang mungkin memperoleh manfaat dari bantuan.

Berikut cara lain untuk akurat 90%. Prediksikan bahwa *semua orang* akan mengumpulkan tugas.

Ini angka-angka yang dibuat-buat. Mintalah vendor Anda mengisi tabel yang sama menggunakan data dari mata kuliah seperti milik Anda. Tanyakan siapa yang ditandai tanpa perlu dan siapa yang terlewat. Dalam [[fairness-theatre-early-warning-systems-2026|sebuah pracetak yang menggunakan 168.550 catatan dari sebuah perguruan tinggi di Ontario]], peneliti mencoba enam cara untuk membuat sistem peringatan dini yang direkonstruksi menjadi lebih adil. Beberapa perubahan memindahkan kesalahan dari satu kelompok ke kelompok lain. Tidak ada yang secara konsisten menyelesaikan masalah.

Akankah Anda menggunakan 18 peringatan itu untuk mengirim pengingat? Untuk menaruh peringatan di catatan bimbingan setiap mahasiswa? Untuk merekomendasikan perubahan jurusan?

Ngomong-ngomong, berapa biayanya untuk mengingatkan semua 100 mahasiswa bahwa tugas itu sudah dekat tenggatnya?

Begitu Anda mulai menghubungi mahasiswa, ada komplikasi lain. Jika seorang mahasiswa mengumpulkan tugas *karena* Anda menghubunginya, apakah itu alarm palsu? Bandingkan pendekatan baru dengan penjangkauan Anda yang biasa. Cari tahu siapa yang menerima bantuan berguna tepat waktu, siapa yang menyelesaikan pekerjaan, dan apa yang mereka pelajari. Pertahankan cara bagi mahasiswa untuk meminta bantuan apakah mereka ditandai atau tidak.

## Bukankah akan membantu jika mengetahui kapan mahasiswa bingung?

Tentu. Saya juga ingin tahu *tentang apa* mereka bingung.

Misalkan Anda mengamati seorang mahasiswa mengerjakan soal matematika. Mahasiswa itu mengerutkan kening, memalingkan pandangan, dan berhenti mengetik. Haruskah tutor AI menyela? Memberi petunjuk? Membuat soalnya lebih mudah?

Bagaimana jika mahasiswa itu baru saja akan menemukan jawabannya?

Salah satu cara untuk mengetahui adalah memberi mahasiswa pilihan.

> Apakah Anda ingin petunjuk, contoh serupa, atau sedikit waktu lagi?

Anda dapat melakukan itu tanpa menyalakan webcam.

[[affective-computing|Komputasi afektif]] mencakup upaya menyimpulkan perasaan dari ekspresi wajah, suara, dan perilaku. [[sensor-and-gaze-analytics|Pelacakan mata]] dapat memperkirakan ke mana Anda melihat. Apa yang diperlukan untuk memastikan [[student-engagement|apakah Anda terlibat]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] mengangkat pertanyaan yang layak dipertimbangkan. Cara siapa dalam mengekspresikan ketertarikan, ketidaknyamanan, atau rasa hormat yang kita ajarkan kepada sistem untuk dikenali? Seberapa nyaman Anda jika nilai partisipasi Anda bergantung pada membuat kontak mata dalam jumlah yang diharapkan?

Dan kameranya sendiri dapat mengubah apa yang ingin Anda amati. Dalam [[fernando-multi-agent-scaffolding-articulation-gap-2026|sebuah studi terhadap 31 mahasiswa yang berlatih wawancara teknis]], sekitar sepertiga melaporkan merasa malu karena webcam memantau reaksi mereka.

Ada dua pertanyaan lain yang menurut saya sering kita campur adukkan.

- Apakah Anda memercayai tutor AI untuk membantu Anda dengan bahasa Inggris?
- Apakah Anda memercayainya untuk mengetahui bagaimana perasaan Anda dan melaporkan informasi itu kepada pengajar Anda?

Dalam [[ironsi-emotional-data-privacy-ai-elt-2026|survei Ironsi terhadap 112 mahasiswa tahun pertama]] setelah demonstrasi 15 menit, mahasiswa melihat potensi manfaat dan menyatakan kekhawatiran tentang privasi emosional. Kekhawatiran privasi yang lebih besar berjalan seiring dengan kepercayaan yang lebih rendah pada interpretasi perangkat lunak. Ini adalah studi tentang persepsi mahasiswa. Studi itu tidak menguji apakah perangkat lunak dapat mengetahui bagaimana perasaan seseorang.

Dalam [[huang-trust-emotions-agency-ai-language-2026|survei lain terhadap 732 pembelajar bahasa]], kepercayaan yang lebih besar pada umpan balik AI berjalan seiring dengan perasaan lebih memegang kendali atas pembelajaran seseorang. Apa yang akan terjadi pada kepercayaan itu jika Anda menambahkan pemantauan emosional pada alat yang sudah dianggap membantu oleh mahasiswa?

## Bagaimana jika saya khawatir tentang kecurangan?

Misalkan layanan [[remote-proctoring|proctoring daring]] Anda melaporkan bahwa seorang mahasiswa melihat ke luar layar 14 kali selama ujian.

**Berapa kali mahasiswa yang jujur akan melihat ke luar layar?**

Apakah Anda mengizinkan kertas coretan? Di mana kalkulator mahasiswa itu? Apakah mereka dapat membaca seluruh soal tanpa menggulir? Apakah Anda mencoba mengerjakan ujian itu sendiri dalam kondisi yang sama?

Sebuah [[harerimana-remote-proctoring-nursing-scoping-2026|tinjauan tentang proctoring jarak jauh dalam pendidikan keperawatan]] menjelaskan rentang data yang dikumpulkan sistem ini. Memverifikasi siapa yang mengikuti ujian dan merekam segala sesuatu yang terjadi di kamar tidur mereka selama dua jam adalah dua keputusan yang terpisah.

Saya akan menangani peringatan proctoring kurang lebih seperti saya menangani skor [[ai-detection|detektor tulisan AI]]. Saya tidak akan menggunakan keduanya sebagai bukti pelanggaran. Periksa bukti yang relevan, jelaskan kekhawatiran secara pribadi, dan beri mahasiswa kesempatan untuk menanggapi sebelum mengambil keputusan. Sediakan banding yang tepat waktu kepada seseorang yang dapat mengubah hasilnya dan mengoreksi catatan.

Jika Anda perlu mengetahui apakah mahasiswa dapat menafsirkan hasil laboratorium, coba beri mereka hasil yang sedikit berbeda dan tanyakan apa, jika ada, yang akan mereka ubah dalam penafsirannya. Itu adalah pertanyaan tentang [[assessment-validity|apa yang sebenarnya diukur oleh asesmen]].

## Kami tidak menyimpan obrolannya. Apa lagi yang bisa diketahui orang lain?

Misalkan judul percakapan seorang mahasiswa adalah "Bagaimana cara memberi tahu pengajar saya bahwa saya tinggal di mobil?"

Seberapa banyak percakapan itu yang perlu Anda baca?

Dalam [[bekos-contextual-leakage-ai-chat-platforms-2026|sebuah pracetak 2026 yang melaporkan audit atas 42 situs obrolan AI]], peneliti menemukan bahwa 21 mengirim judul percakapan ke pelacak pihak ketiga. Sembilan mengirim teks prompt yang sebenarnya. Mereka menguji campuran situs serbaguna dan khusus, termasuk alat pendidikan, dengan persetujuan pelacakan diterima. Versi institusi Anda mungkin dikonfigurasi secara berbeda. Mintalah staf TI Anda memeriksanya dengan akun uji.

Dan bagaimana jika perusahaan menghapus obrolannya tetapi menyimpan ringkasan, perkiraan situasi keuangan mahasiswa, atau skor risiko yang sebagian didasarkan pada percakapan itu?

**Sebuah inferensi tentang mahasiswa juga merupakan informasi tentang mahasiswa.** Sertakan itu ketika Anda menanyakan siapa yang memiliki akses, apa yang dikoreksi, dan apa yang dihapus.

Ada persoalan etis di sini bahkan jika setiap kata akurat dan informasinya disimpan dengan aman. Seorang mahasiswa mungkin cukup bersedia membagikan percakapan itu kepada seseorang yang dapat membantu mereka mencari tempat tinggal. Apakah mereka ingin percakapan itu dibagikan kepada anggota fakultas yang memutuskan siapa yang mendapat magang kompetitif?

## Bukankah mahasiswa sudah menyetujui ini?

Apa yang terjadi jika mereka mengeklik "Saya tidak setuju"?

Jika jawabannya adalah mereka tidak dapat menyelesaikan tugas, apa yang telah Anda ketahui tentang kesediaan mereka untuk dipantau?

Dalam [[karran-multi-stakeholder-responsible-ai-2025|sebuah studi yang melibatkan 1.198 mahasiswa, guru, dan orang tua]], partisipan mempertimbangkan empat penggunaan AI, termasuk menjawab pertanyaan, tutoring, menilai, dan memberikan dukungan emosional. Apa yang dianggap dapat diterima orang bervariasi menurut penerapannya dan siapa yang ditanya. Saya akan waspada terhadap survei kampus yang hanya menanyakan apakah orang mendukung "penggunaan AI dalam pendidikan".

Beri mahasiswa suara dalam apa yang dibagikan. Dalam [[ko-hughes-vsd-student-centered-its-2026|sebuah proyek tutoring perguruan tinggi komunitas]], mahasiswa ingin mengendalikan apa yang dapat dilihat pengajar mereka. Pengajar menginginkan cukup informasi untuk membantu. Salah satu desain yang ingin saya coba adalah tombol **"Bagikan pertanyaan ini kepada pengajar saya"**. Tunjukkan kepada mahasiswa persis apa yang akan dikirim, biarkan mereka menyuntingnya, dan beri tahu kapan mereka dapat mengharapkan balasan.

Itu juga cara untuk mendorong [[help-seeking|perilaku mencari bantuan]] dan memberi mahasiswa sebagian [[agency|kendali atas pembelajaran mereka]]. Jika saya harus bertanya-tanya apakah mengajukan pertanyaan akan menurunkan nilai saya, saya mungkin memutuskan untuk menyimpannya sendiri.

### Apa yang bisa saya katakan kepada mahasiswa saya?

Berikut contoh hipotetis untuk alat latihan opsional. Periksa setiap janji, termasuk 30 hari, sebelum menyesuaikannya untuk kelas Anda.

> Anda dapat berlatih sesering yang Anda suka. Saya dapat melihat pertanyaan mana yang paling menyulitkan kelas. Saya tidak dapat melihat percakapan individual Anda kecuali Anda memilih untuk mengirimi saya sebagian darinya. Percobaan latihan dan permintaan petunjuk Anda tidak dihitung untuk nilai Anda.
>
> Perusahaan yang menjalankan tutor ini menyimpan obrolan selama 30 hari untuk memecahkan masalah. Staf dukungannya dapat melihatnya. Mohon jangan mencantumkan nama dan detail pribadi. Anda dapat menggunakan soal latihan dan penjelasan jawaban di mata kuliah sebagai gantinya, tanpa memengaruhi nilai Anda.
>
> Jika Anda memerlukan bantuan, merasa ada catatan yang salah, atau ingin mengetahui lebih banyak tentang apa yang disimpan, kirimkan pesan pribadi melalui mata kuliah kepada saya.

Jika Anda tidak dapat mengisi sebagian penjelasan itu, Anda baru saja mengidentifikasi pertanyaan yang perlu ditanyakan sebelum menugaskan alat tersebut.

## Apa yang akan saya tanyakan kepada orang-orang yang mengembangkan atau membeli perangkat lunak?

Saya akan meminta mereka **melacak satu pertanyaan mahasiswa fiktif sejak diketik hingga dihapus**. Gunakan akun uji. Buka tampilan mahasiswa, tampilan pengajar, dan tampilan administrator. Lalu cari tahu apa yang dapat dilihat oleh perusahaan dan perusahaan lain yang digunakannya.

[[tettegah-beets-responsible-ai-2026|Kerangka BEETS yang diusulkan Tettegah]] menghubungkan [[bias-mitigation|bias]], [[equity-in-ai-education|keadilan]], [[ethics|akuntabilitas etis]], [[trust|kepercayaan mahasiswa]], dan keamanan. Berikut cara saya menerapkannya pada tutor AI yang menandai mahasiswa yang berulang kali meminta bantuan.

| Isu | Apa yang akan saya tanyakan |
| --- | --- |
| Bias | Apakah menanyakan pertanyaan yang sama dalam bahasa kedua, memakai dikte, atau mengetik lebih lama mengubah peringatannya? Uji itu. |
| Keadilan | Siapa yang mendapat tutor sebagai hasilnya? Siapa yang dipindahkan ke pekerjaan yang lebih mudah? Apa yang terjadi pada mahasiswa yang kesulitan dan tidak pernah login? |
| Etika | Kita mendorong mahasiswa untuk meminta bantuan. Apakah kita juga memutuskan untuk membiarkan komite penerimaan melihat seberapa sering mereka bertanya? Siapa yang dapat mengesahkan perubahan itu? |
| Kepercayaan | Dapatkah mahasiswa mengetahui mengapa mereka ditandai, tidak setuju, dan melihat apa yang dilakukan tentang itu? Akankah mereka mengajukan pertanyaan berikutnya? |
| Keamanan | Dapatkah pengajar di kelas lain, mantan karyawan, atau seseorang yang menerima tautan yang diteruskan melihat catatannya? Apa yang terjadi pada salinan yang diunduh? |

**Jika Anda mengajar atau merancang mata kuliah**, cobalah aktivitas itu sebagai mahasiswa. Matikan pemantauan yang tidak perlu. Pastikan menolak fitur opsional tetap memberi mahasiswa cara yang setara untuk berpartisipasi, dengan kredit, tenggat, dan akses bantuan yang sama. Pertahankan akomodasi individual.

**Jika Anda mengembangkan perangkat lunak pendidikan**, pisahkan informasi yang diperlukan untuk memberi petunjuk saat ini dari apa yang disimpan tentang seseorang. Jika memungkinkan, proses informasi di perangkat mahasiswa dan buang setelah digunakan. Periksa log, pelacak pihak ketiga, dan ekspor untuk mencari salinan. Biarkan pemantauan opsional mati secara default. Biarkan pengguna meninjau apa yang disimpulkan sistem dan meminta koreksi. Uji apa yang terjadi setelah koreksi. Apakah pembaruan otomatis besok akan memasukkan kembali label yang keliru itu?

**Jika Anda mengelola program atau membeli perangkat lunak**, tetapkan dalam kontrak siapa yang dapat menggunakan setiap jenis data, untuk tujuan apa, dan untuk berapa lama. Singkirkan periklanan dan penggunaan ulang yang tidak sah untuk pelatihan model atau riset. Sertakan subkontraktor, pemberitahuan insiden, cadangan, ekspor, dan penghapusan saat kontrak berakhir. Mintalah seseorang mendemonstrasikan penghapusan. Anggarkan waktu bagi staf untuk meninjau peringatan dan menanggapi mahasiswa.

**Jika Anda meninjau sebuah peringatan**, lihat pekerjaan yang mendasarinya sebelum Anda membaca rekomendasi AI, jika memungkinkan. [[human-in-the-loop-ai|Tinjauan manusia]] tidak banyak berguna jika peninjau hanya punya lima detik, ikon merah, dan tidak berwenang untuk tidak setuju.

### Bagaimana dengan hukum dan kebijakan institusi?

Periksa [[regulation|aturan yang berlaku di tempat Anda mengajar]] bersama staf privasi, [[accessibility|aksesibilitas digital]], dan hukum institusi Anda. Tanyakan catatan mana yang harus disimpan, penggunaan mana yang diizinkan, dan kapan mahasiswa atau [[parents-and-families|keluarga]] harus diberi tahu atau diminta izinnya. Pisahkan catatan yang diwajibkan dari pemantauan opsional. Jika Anda bekerja dengan anak-anak, jelaskan praktik ini kepada mereka dengan istilah yang mereka pahami bahkan ketika orang dewasa yang mengambil keputusan.

Di Amerika Serikat, mulailah dengan sumber daya Departemen Pendidikan tentang [privasi mahasiswa dan teknologi pendidikan](https://studentprivacy.ed.gov/privacy-and-education-technology) mengenai FERPA dan [panduan Federal Trade Commission tentang privasi daring anak dan sekolah berdasarkan COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). Di Uni Eropa, [Pasal 5(1)(f) Undang-Undang AI](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) melarang penggunaan AI untuk menyimpulkan emosi dari data biometrik di lembaga pendidikan, dengan pengecualian terbatas untuk alasan medis atau keselamatan.

Institusi Anda juga dapat memutuskan untuk menyingkirkan suatu praktik dalam [[educational-policy-ai|kebijakan AI]]-nya bahkan ketika praktik itu diizinkan secara hukum.

## Satu pertanyaan terakhir

Misalkan jumlah mahasiswa yang meminta bantuan kepada tutor AI Anda turun setengah pada pekan setelah Anda memberi tahu mereka bahwa Anda dapat membaca percakapan mereka.

Apakah mahasiswa Anda tiba-tiba menjadi lebih mahir dalam mata pelajaran itu?

Jika Anda mengevaluasi sistem baru, tanyakan secara pribadi kepada mahasiswa apa yang *berhenti* mereka lakukan juga. Sertakan mahasiswa yang berhenti menggunakannya. Sepakati di awal siapa yang dapat menindaklanjuti jawabannya. Jika pemantauan membuat mahasiswa enggan berlatih, bertanya, atau mengakui mereka bingung, matikan sementara Anda menyelidiki.

Sertakan mahasiswa dalam memutuskan [[governance|apa yang terjadi pada data mereka]]. Seperti halnya jam konsultasi Anda, tempat yang baik untuk memulai adalah [[pedagogical-safety|membuat orang merasa aman untuk bertanya]].

## Ke mana selanjutnya

- [[ai-bias-fairness-education|Bagaimana kita dapat mengenali dan mengatasi bias dalam AI pendidikan?]]
- [[ai-anxiety-wellbeing|Bagaimana AI memengaruhi kecemasan dan kesejahteraan mahasiswa?]]
- [[should-we-use-ai-detectors|Apakah kita perlu memakai detektor AI?]]
- [[adopting-ai-options-and-issues|Apa yang perlu kita pertimbangkan saat mengadopsi alat AI?]]
- [[institutional-ai-policy|Bagaimana kita menulis dan menerapkan kebijakan AI institusional?]]
- [[checking-whether-educational-ai-works|Bagaimana kita mengetahui apakah AI pendidikan berfungsi?]]
- [[equity-ethics-pedagogical-safety-research|Bagaimana peneliti harus menangani keadilan, aksesibilitas, privasi, etika, dan keselamatan pedagogis?]]
