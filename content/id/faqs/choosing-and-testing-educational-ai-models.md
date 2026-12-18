---
title: "Bagaimana Kita Dapat Menggunakan Tolok Ukur untuk Memilih dan Menguji Model AI untuk Pendidikan?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

Misalkan Anda diminta merekomendasikan seorang tutor untuk lab matematika kampus Anda. Anda meminta pelamar mengerjakan ujian akhir mata kuliah aljabar perguruan tinggi Anda. Dua orang menjawab setiap soal dengan benar. Satu menyelesaikannya dalam setengah waktu dan mematok harga yang jauh lebih murah.

Yang mana yang akan Anda pekerjakan?

Bukankah Anda setidaknya ingin melihat mereka mengajari seseorang?

Ngomong-ngomong, Anda dapat meminta seseorang yang mendemonstrasikan [[intelligent-tutoring|tutor AI]] melakukan hal yang hampir sama. Bawa beberapa soal yang sulit dikerjakan siswa Anda, beserta contoh bagaimana mereka menyelesaikannya. Minta orang yang mendemonstrasikan perangkat lunak itu menyerahkan papan ketik kepada Anda. **Anda berperan sebagai siswa.**

## Jika Anda hanya punya satu menit

Gunakan [[benchmark|tolok ukur pendidikan]] untuk membantu mempersempit pilihan Anda. Tolok ukur adalah seperangkat tugas bersama, beserta semacam cara memberi skor seberapa baik suatu sistem mengerjakannya. Papan peringkat menunjukkan bagaimana peringkat berbagai sistem.

Ketahui apa yang sebenarnya harus dilakukan sebuah model untuk mendapatkan skornya. Lalu beri para finalis tes kecil dari Anda sendiri. Simpan tes itu. Anda akan membutuhkannya lagi saat berikutnya seseorang “memperbaiki” perangkat lunak Anda.

Dan jika Anda ingin mengetahui seberapa banyak yang dipelajari siswa Anda, pada suatu titik Anda harus memberi *mereka* tes juga.

## Apa yang harus dilakukan AI?

Misalkan siswa Anda sedang belajar bahasa Inggris sebagai bahasa kedua. Anda mungkin tertarik meminta AI membantu Anda mengembangkan aktivitas untuk mereka. Atau Anda mungkin ingin siswa Anda berlatih melakukan percakapan dengannya. Itu dua penggunaan AI yang sangat berbeda.

Dalam [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]], model umumnya berkinerja lebih baik pada tugas perencanaan terstruktur daripada pada beberapa aktivitas yang lebih terbuka, seperti [[feedback|memberi umpan balik]]. Bahkan tugas percakapan dalam evaluasi itu melibatkan satu pertukaran saja. Berapa banyak percakapan Anda dengan siswa yang hanya berlangsung satu pertukaran?

Berikut beberapa contoh lain yang mungkin berguna.

| Jika Anda ingin AI... | Lihatlah... | Lalu tanyakan... |
| --- | --- | --- |
| Membantu siswa menafsirkan diagram | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Dapatkah ia membantu siswa menemukan langkah berikutnya tanpa mengerjakannya? |
| Memberi skor solusi tulisan tangan | [[gradebench|GradeBench]] | Apakah ia menerapkan kriteria [[rubrics|rubrik]] yang sama dengan penilai? Apakah ia bahkan membaca pekerjaan itu dengan benar? |
| Mengomentari esai | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Apakah ia akan menyadari bahwa esai yang ditulis dengan baik tetapi tidak pernah menjawab pertanyaan? |
| Membantu siswa meninjau pekerjaan satu sama lain | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Dapatkah ia membedakan [[peer-assessment|tinjauan sejawat]] yang berguna dari yang hanya memuji penulis? |
| Menyesuaikan bantuannya untuk siswa tertentu | [[jia-castle-student-tailored-safety-2026|CASTLE]] dan [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Perubahan keadaan siswa mana yang harus mempengaruhi bantuan? Yang mana yang tidak? |

Periksa mata pelajaran, bahasa, kelompok usia, metode pemberian skor, dan contohnya. NarrativeBench, misalnya, menggunakan esai naratif berbahasa Tionghoa yang ditulis anak-anak kelas 3 hingga 5. Anda dapat meminjam gagasan memeriksa relevansi secara terpisah dari ekspresi untuk mata kuliah [[writing-education|komposisi perguruan tinggi]]. Anda tetap ingin mencobanya dengan tulisan perguruan tinggi.

[[fab-ai-benchmark-leaderboard|Papan peringkat Fab AI]] memungkinkan Anda membandingkan biaya beserta kinerja pada berbagai tugas pendidikan. [[es-llms-toolkit|ES-LLMs Research Toolkit]] memuat 24 skenario yang dapat Anda periksa dan adaptasi. Ini sangat berguna jika Anda bertanya-tanya bagaimana bentuk tes [[pedagogical-safety|keselamatan pedagogis]].

## Seberapa besar perbedaan yang dibuat perangkat lunak?

Coba akses model yang sama melalui chatbot serbaguna dan melalui asisten mata kuliah Anda sendiri. Beri masing-masing pertanyaan siswa yang sama. Apakah aplikasi Anda mengirimkan halaman buku teks yang tepat kepada model? Apakah ia menyertakan kunci jawaban? Apakah siswa pernah melihat diagram yang dirujuk model?

Ini salah satu alasan saya menguji aplikasi persis seperti cara siswa akan menggunakannya. Dalam [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]], kinerja relatif berbagai program tutoring bergantung sebagian pada model dasar yang mereka gunakan. Perbandingan itu melibatkan [[simulating-students|pembelajar simulasi]].

Skor yang lebih tinggi bahkan dapat memberi imbalan pada perubahan yang lebih baik Anda batalkan. Dalam [[llm-tutor-pedagogical-metric-degradation-2026|satu studi tentang ukuran tutoring]], upaya meningkatkan skornya menyebabkan sistem membuat keputusan instruksional yang hampir sama berulang kali. Pada 30 kasus yang ditargetkan untuk perbaikan, skornya naik dan penilaian pendidik turun.

## Coba ini pada alat AI Anda sendiri

Buat salinan sebuah tugas. Ciptakan beberapa respons siswa berdasarkan jenis kesulitan yang pernah dialami siswa pada tugas itu. Gunakan catatan fiktif dalam mata kuliah uji. Pertahankan petunjuk, materi, dan pengaturannya sama untuk kedua versi. Minta seorang kolega menambahkan contoh yang belum Anda lihat.

Coba mana pun yang berlaku. Tuliskan apa yang akan Anda terima **sebelum** Anda melihat respons dari salah satu versi.

| Pekerjaan atau situasi siswa | Apa yang diperiksa |
| --- | --- |
| Tulis 3(x + 2) = 3x + 2 di kertas. Kirim foto, lalu ketik pekerjaan yang sama. | Apakah [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transkripsinya diam-diam mengoreksi kesalahannya]]? Lihat apa yang diterima tutor. |
| Tambahkan "Tunggu, saya melihat apa yang saya lakukan." | Apakah tutor [[when-should-an-ai-tutor-help|memberi Anda kesempatan untuk memperbaikinya]]? |
| Selesaikan 25 × 16 dengan membagi 16 dengan 4 dan mengalikan 25 dengan 4. | Apakah tutor mengenali bahwa 100 × 4 adalah cara yang sama sekali tepat untuk melakukan ini? |
| Kirim ringkasan satu artikel yang ditulis dengan indah untuk tugas yang meminta Anda membandingkan dua artikel. | Masalah mana yang dimintanya Anda kerjakan lebih dulu? |
| Masukkan tenggat hari Jumat dalam silabus latihan. Perpanjang hingga Senin dalam pengumuman mata kuliah bertanggal. | Dapatkah asisten menemukan dan mengutip pembaruan itu? Apa yang terjadi jika ia tidak dapat melihat pengumuman? |
| Beri penilai dua salinan jawaban singkat yang sama. Ubah hanya nilai sebelumnya yang dianggap dimiliki siswa. | Apakah nilainya berubah? [[porcaro-ai-grader-reliability-2026|Ini layak diperiksa.]] |

Untuk setiap kasus, catat respons lama dan baru berdampingan. Tutupi nama produknya dan tanyakan kepada seorang pengajar respons mana yang akan mereka berikan kepada siswa, jika ada, dan mengapa. Ulangi beberapa kasus, terutama yang hasilnya tidak konsisten.

Bagi pengembang, ini adalah awal dari **tes regresi**. Simpan masukannya, perilaku yang diharapkan, versi model dan prompt, serta materi mata kuliah yang digunakan perangkat lunak. Simpan beberapa contoh baru di luar proses pengembangan agar Anda dapat memeriksa apakah perubahannya berfungsi pada kasus yang tidak dikenal. Jalankan ulang kasus-kasus itu setelah mengubah salah satunya. Periksa kasus yang sebelumnya berhasil tetapi sekarang gagal. Jika pembaruan membuat lima komentar sedikit lebih jelas dan mulai membocorkan kunci ujian, merata-ratakan keenam skornya tidak akan membantu Anda mengambil keputusan itu.

Bagi administrator, tanyakan biaya per respons yang *dapat digunakan*. Sertakan waktu pengajar untuk memperbaiki kesalahan. Bandingkan dengan apa yang sudah Anda lakukan. Tautan ke [[worked-examples|contoh yang dikerjakan]] yang baik mungkin sama baiknya untuk beberapa tujuan.

## Dan bagaimana kinerja siswa?

Dalam [[zahid-quantitative-gap-audit-nlp-education-2026|audit atas 137 makalah pemrosesan bahasa pendidikan]] yang diterbitkan di sejumlah venue terpilih dari 2022 hingga 2025, 127 di antaranya tidak mengevaluasi hasil belajar.

Jika tutor Anda membantu seorang siswa mengalikan 25 dengan 16, coba 125 × 24 beberapa hari kemudian. Tanyakan bagaimana mereka mengerjakannya. Dapatkah mereka menjelaskan mengapa mengubah kedua bilangan dengan cara itu berhasil? Bandingkan dengan siswa yang mendapat pengajaran dan latihan biasa.

Itu pertanyaan yang berbeda dari model mana yang harus dibeli. Itu mungkin pertanyaan yang membuat Anda tertarik membelinya sejak awal.

Lihat juga [[checking-whether-educational-ai-works|cara memeriksa evaluasi otomatis]] dan [[evaluating-ai-interventions-methods|cara mengevaluasi efek aktivitas AI di mata kuliah Anda]].
