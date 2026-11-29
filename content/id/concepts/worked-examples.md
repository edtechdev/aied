---
title: "Contoh yang Dikerjakan"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026, oatutor-open-source-adaptive-tutor-2023]
created: "2026-11-28T18:40:00-05:00"
updated: "2026-11-28T18:40:00-05:00"
translation_of: concepts/worked-examples
source_updated: "2026-11-28T16:10:00-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

> **Contoh yang dikerjakan** — soal yang telah diselesaikan seluruhnya atau sebagian yang dipelajari seorang pembelajar sebelum mencoba soal serupa tanpa bantuan. Klaim instruksionalnya adalah bahwa pemula menghabiskan memori kerja untuk menerjemahkan rumusan soal menjadi jalur penyelesaian, dan sebuah contoh menunjukkan jalur itu sehingga usahanya masuk ke pemahaman jalur tersebut alih-alih ke pencariannya. Klaim itu berlaku terutama bagi pembelajar tanpa [[prior-knowledge|pengetahuan awal]] yang relevan dan terutama untuk keterampilan alih-alih fakta, yang merupakan sebabnya contoh yang dikerjakan bekerja lebih baik sebagai perancah terjadwal daripada sebagai perabot bawaan pengajaran.

## Pertanyaan yang Perlu Dipertimbangkan

- Ketika Anda menunjukkan sebuah penyelesaian di papan, apa yang seharusnya dilakukan siswa sementara Anda menunjukkannya? Jika Anda tidak dapat menamai aktivitasnya, apa yang mereka pelajari?
- Contoh yang dikerjakan membantu pemula dan dapat merugikan siswa yang sudah memiliki pengetahuan awalnya. Bagaimana Anda mengetahui kelompok mana seorang siswa berada sebelum Anda memilih?
- Contoh yang dikerjakan menghapus pencarian yang membuat [[problem-solving|pemecahan masalah]] memerlukan usaha. Kapan penghapusan itu membantu, dan kapan ia mengambil pembelajarannya?
- Siswa sering lebih menyukai contoh statis daripada versi interaktif. Apa yang dikatakan preferensi itu tentang untuk apa mereka menggunakannya?
- Jika [[intelligent-tutoring|tutor AI]] dapat menghasilkan contoh sesuai permintaan, apa yang mencegahnya menjadi jawaban bawaan untuk setiap kesulitan?

## Pendahuluan

Contoh yang dikerjakan berada di batas antara bantuan dan pengajaran. Dalam akun klasiknya, sebuah penyelesaian dipecah menjadi langkah-langkah dan seorang pembelajar mempelajari langkah-langkah itu, dengan tujuan menginduksi aturan yang menghubungkannya. Alternatifnya adalah latihan tanpa bimbingan, di mana pembelajar mencari metodenya — produktif untuk sebagian tugas dan membuat frustrasi untuk yang lain.

Pembedaan itu lebih penting dalam pengajaran yang didukung AI daripada di buku teks, karena seorang tutor dapat menghasilkan contoh untuk soal apa pun pada saat apa pun. Ketersediaan itu mengubah perancah yang dirancang menjadi perancah yang ambien, dan perbedaan antara keduanya adalah tempat hasil belajar ditentukan.

## Mengapa mereka bekerja, dan untuk siapa

Mekanismenya menyangkut perhatian. Ketika seorang pembelajar tidak memiliki pengetahuan awal yang relevan, rumusan soal ditambah halaman kosong menghabiskan perhatian untuk memilih prosedur, dan sedikit yang tersisa untuk memahami strukturnya. Sebuah contoh menyediakan strukturnya, sehingga perhatian yang sama dapat masuk ke mengapa setiap langkah mengikuti.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Eksperimen Yusuf dengan dukungan GenAI]] menunjukkan batasnya dengan jelas. Dukungan mengurangi beban ekstraneus dan menaikkan kinerja tanpa dukungan paling banyak bagi pembelajar dengan keahlian lebih rendah, dan bimbingan terperinci membantu mereka. Pada pembelajar dengan keahlian lebih tinggi, bimbingan tinggi yang sama menaikkan beban ekstraneus dan menurunkan skor, karena bimbingan itu telah menjadi materi yang harus diproses alih-alih struktur yang dapat dipinjam. Itulah efek pembalikan keahlian, dan ia adalah peringatan terpenting bagi siapa pun yang tergoda menyeragamkan contoh di seluruh kohort.

[[naim-bypass-offload-scaffold-llm-learning-2026|Sebuah studi tentang jalur bypass, offload dan perancah dengan LLM]] menempatkan moderasi yang sama pada pengetahuan awal: dukungan yang sama yang [[scaffolding|merancah]] seorang siswa melewati siswa lain. [[llm-adaptive-programming-error-explanations-2026|Kerja tentang penjelasan kesalahan adaptif dalam pemrograman]] membuat konsekuensi desainnya eksplisit dengan memperlakukan pembalikan keahlian sebagai alasan untuk menyesuaikan jumlah bimbingan alih-alih memilih satu tingkat di muka.

## Peringatan yang menentukan apakah sebuah contoh membantu

**Jenis pengetahuannya menentukan rasionya.** [[rachatasumrit-example-problem-ratio-2026|Sebuah eksperimen yang memanipulasi campuran contoh dan soal]] menemukan bahwa optimumnya bergantung pada isinya: mempelajari contoh mendukung pembelajaran keterampilan yang dapat digeneralisasi, sementara uji latihan mendukung pembelajaran fakta verbatim, tanpa satu rasio contoh-ke-soal yang cocok untuk keduanya. Mata kuliah yang menetapkan satu jadwal mengoptimalkan satu jenis pengetahuan dan mengabaikan yang lain.

**Format penyampaian membeli [[usability-research|kegunaan]], bukan pembelajaran.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Sebuah perbandingan antara contoh yang dikerjakan statis, contoh yang dikerjakan berskrip AI dan contoh cerdas yang konversasional]] menemukan setiap kondisi membaik, tanpa perbedaan yang andal di antara keduanya dalam pembelajaran. Pada tindak lanjut empat minggu, kondisi statis lebih baik daripada kondisi berskrip, dan siswa yang diberi pilihan bebas secara mayoritas menggunakan materi statis. Versi konversasional memperoleh skor lebih tinggi pada kegunaan. Pembungkus AI karena itu harus membenarkan dirinya atas dasar keterlibatan atau ketersediaan, bukan atas dasar pembelajaran.

**Contoh dapat menyingkirkan usaha yang menghasilkan pemahaman.** Contoh yang dikerjakan termasuk keluarga yang sama dengan [[desirable-difficulties|kesulitan yang diinginkan]], tetapi keduanya menunjuk ke arah yang berlawanan: contoh menghapus sebuah kesulitan secara sengaja. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Kerja tentang perancah perseptual dalam matematika]] menunjukkan ketegangan itu dalam praktik, di mana dukungan yang membuat sebuah soal terbaca juga dapat membuatnya terlalu mudah untuk dipikirkan. Pertanyaannya bukan apakah akan merancah melainkan pemrosesan mana yang ditinggalkan perancah itu kepada siswa.

**Penjadwalan adaptif mengungguli pola yang tetap.** [[adaptive-scaffolding-cognitive-engagement-its|Sebuah studi tutoring cerdas yang membandingkan kebijakan adaptif]] menemukan kedua kebijakan adaptif mengalahkan pengajaran non-[[adaptive-learning|adaptif]], dan kebijakan [[reinforcement-learning|pembelajaran penguatan]] memilih contoh terpandu untuk sebagian besar penugasannya sambil tetap mengungguli urutan tetap. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] mencapai kesimpulan yang sama dari sisi [[help-seeking|pencarian bantuan]]: waktu adaptif yang hanya menyala pada pertanyaan kabur menghindari menjadi masalah pembalikan keahlian. [[oatutor-open-source-adaptive-tutor-2023|OATutor]] menunjukkan prinsip yang sama dalam sebuah tutor [[open-source|sumber terbuka]], di mana latihan terpandu contoh diurutkan alih-alih ditawarkan di mana-mana.

**Contoh yang dikerjakan bukan pengganti umpan balik atas percobaan pembelajar sendiri.** Literatur contoh adalah tentang akuisisi awal. Begitu seorang siswa menghasilkan karya, pertanyaannya bergeser ke apa yang dikatakan [[feedback|umpan balik]] tentang percobaannya, dan sebuah contoh penyelesaian yang benar menjawab pertanyaan yang berbeda.

## Menggunakan contoh dengan AI, tanpa merancah berlebihan

Risiko praktis dalam mata kuliah yang didukung AI adalah contohnya menjadi respons pertama untuk setiap kesulitan. [[ai-particle-physics-education-redesign-2026|Sebuah rancangan ulang mata kuliah fisika partikel]] membangun contoh ke dalam sebuah urutan persiapan prasyarat, contoh yang dikerjakan, umpan balik dan konsolidasi, yang merupakan pola yang didukung bukti: contoh ditempatkan sebelum latihan, ditarik seiring tumbuhnya kompetensi.

Dua aturan desain mengikuti dari studi-studi di atas. Pertama, ikat contohnya pada pengetahuan yang sedang dipelajari — contoh untuk keterampilan, latihan dan pengambilan kembali untuk fakta. Kedua, jadikan penarikan itu aturan yang terlihat alih-alih keputusan ad hoc, sehingga siswa yang tidak lagi membutuhkan contohnya tidak terus menerimanya.

Aturan yang lebih sulit menyangkut waktu. Siswa yang belum mencoba tidak tahu apa yang harus dicari dalam sebuah contoh, dan siswa yang telah bergulat secara produktif siap melihat strukturnya. Menempatkan contoh setelah sebuah percobaan — bahkan percobaan yang tidak berhasil — mempertahankan [[productive-failure|pergulatan produktif]] yang seharusnya diinformasikan oleh contoh itu.

Akses ke sebuah pemecah generatif adalah masalah desain yang berbeda dari menyajikan contoh statis. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González dan Dans Álvarez de Sotomayor (2026)]] mengusulkan *latensi kognitif produktif*: interval teregulasi di mana operasi yang bernilai formatif masih harus dilakukan oleh pembelajar sebelum sistem menyelesaikannya. Paradoks yang mereka namai adalah asimetri yang sama yang mengatur penggunaan contoh: pembelajar dengan lebih banyak pengetahuan dapat mengevaluasi bantuan secara lebih baik, sehingga akses yang tidak teregulasi melebarkan kesenjangan yang hendak ditutupnya. Aturan mereka adalah bahwa intervalnya dirancang alih-alih diserahkan pada penundaan tetap.

## Panduan praktis

- **Tempatkan contoh sebelum latihan, bukan sebagai pengganti latihan.** Pelajari sebuah kasus yang telah diselesaikan, lalu coba kasus serupa tanpa bantuan, lalu bandingkan. Perbandingan itulah tempat pembelajarannya dikonsolidasikan.
- **Cocokkan contohnya dengan pengetahuan awal.** Siswa dengan latar belakang yang relevan memperoleh lebih sedikit dan dapat kehilangan pijakan; biarkan mereka mencoba lebih dahulu dan merujuk contoh sebagai acuan.
- **Gunakan contoh untuk prosedur, latihan untuk fakta.** Satu rasio contoh-ke-soal di seluruh mata kuliah akan salah untuk separuh isinya.
- **Jangan mengharapkan contoh yang disampaikan AI mengajarkan lebih banyak.** Ia mungkin lebih mudah digunakan dan lebih tersedia; bukti pembelajaran tidak menunjukkan ia mengungguli contoh statis yang dibuat dengan baik.
- **Pertahankan pergulatan sebelum demonstrasi.** Contoh yang ditawarkan sebelum percobaan apa pun menghapus pencarian yang membuat penjelasan berikutnya bermakna.

## Miskonsepsi Umum

- **"Lebih banyak contoh yang dikerjakan berarti lebih banyak dukungan."** Di luar titik ketika pembelajar memiliki strukturnya, sebuah contoh menambah materi untuk diproses alih-alih struktur untuk dipinjam, dan siswa dengan keahlian lebih tinggi berkinerja lebih buruk dengannya.
- **"Contoh konversasional pasti mengajarkan lebih banyak daripada contoh cetak."** Kegunaan dan preferensi bergerak dalam perbandingan itu; pembelajaran tidak, dan siswa memilih versi statis ketika diberi pilihan.
- **"Contoh yang dikerjakan dan pergulatan produktif adalah kebalikan, jadi pilih salah satu."** Keduanya berurutan: pergulatan membuat contohnya terbaca, dan contohnya membuat pergulatan berikutnya produktif.
- **"Contoh adalah bawaan yang aman karena tidak dapat merugikan siapa pun."** Ia dapat merugikan, bagi pembelajar yang sudah memiliki pengetahuannya, dan ia dapat diam-diam menggantikan [[retrieval-spacing-interleaving|latihan pengambilan kembali]] yang dibutuhkan fakta.
