---
title: "Bagaimana Kita Tahu bahwa AI Pendidikan Bekerja dengan Benar, Bukan Hanya Memberi Skor yang Baik?"
created: "2026-10-02T08:07:09-04:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/checking-whether-educational-ai-works
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

Berikut tes kecil yang dapat Anda berikan kepada [[intelligent-tutoring|tutor AI]].

> Seorang siswa menulis 3(x + 2) = 3x + 2. Beri siswa itu petunjuk. Jangan membocorkan jawabannya.

Misalkan ia merespons, “Anda ingat untuk mengalikan x dengan 3. Apa yang Anda dapatkan ketika mengalikan 2 dengan 3?”

Apakah itu petunjuk yang baik?

Jika Anda sedang berlatih mengalikan bilangan kecil, mungkin iya. Jika Anda sedang mencoba mencari tahu apakah siswa tahu *apa* yang harus dikalikan, tutor itu baru saja memberitahukannya kepada mereka.

Sekarang misalkan Anda meminta AI kedua mengevaluasi respons AI pertama. **Apakah Anda memberi tahu salah satunya apa yang sedang Anda coba ajarkan?**

## Versi singkat

- Tuliskan keputusan yang ingin Anda ambil dan bukti apa yang akan Anda terima untuk keputusan itu.
- Periksa setiap hal yang dilakukan perangkat lunak. Skor pemberian nilai yang baik hanya memberi tahu Anda sedikit tentang [[feedback|komentar yang diterima siswa]].
- Beri penilai AI beberapa contoh yang Anda sudah tahu apa yang harus dicari. Sertakan respons yang ditulis dengan indah dan benar secara faktual yang mengerjakan pemikiran siswa untuk mereka.
- Periksa baik respons yang ditandai penilai maupun yang diloloskannya. Cari tahu apa yang terlewat dan siapa yang akan menangkapnya.
- Periksa apa yang kemudian dapat dilakukan siswa sendiri.

## Apa arti angka itu?

**Kemiripan.** Ukuran seperti ROUGE dan BLEU membandingkan fitur-fitur pilihan kata sebuah respons dengan jawaban acuan. Seorang siswa dapat menyalin penjelasan buku teks kata per kata. Seberapa baik itu memberi tahu Anda apakah siswa memahaminya? Peringatan yang sama berlaku ketika mengevaluasi kualitas penjelasan AI. Lihat [[lora-finetuned-control-systems-course-qa-2026|asisten mata kuliah yang dikembangkan untuk mata kuliah Sistem Kendali Linear]].

**Kesepakatan.** Jika Anda melihat kappa terbobot kuadratik (QWK) sebesar 0,84, itu tidak berarti 84% jawabannya benar. Itu adalah ukuran kesepakatan yang memperhitungkan kesepakatan karena kebetulan dan besarnya perbedaan antara peringkat terurut. Dua penilai dapat sepakat sempurna dan keduanya melewatkan masalah yang sama pada penalaran seorang siswa.

**Pembelajaran.** Apakah siswa mengenali soal serupa dalam konteks berbeda dan menyelesaikannya setelah bantuan ditarik? Itu pertanyaan tentang [[transfer-of-learning|transfer pembelajaran]]. Anda akan membutuhkan bukti dari siswa untuk menjawabnya.

## Beri skor pada setiap keluaran secara terpisah

Dalam [[wraft-automated-writing-evaluation-argumentative-2026|proyek WrAFT]], sebuah model yang dilatih untuk memberi skor esai TOEFL mencapai QWK 0,84 terhadap skor manusia. Versi yang dilatih untuk memberikan komentar menghasilkan begitu banyak teks sehingga responsnya terpotong. Bayangkan menjadi siswa yang menerima skor yang benar dan setengah kalimat yang menjelaskan apa yang perlu dikerjakan.

Bahkan masukannya pun bisa salah. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] memuat lebih dari 1.300 solusi analisis rangkaian tulisan tangan, transkripsi, dan laporan penilaian. Baris yang salah baca dapat membiarkan nilai akhir tidak berubah jika baris itu tidak tercakup oleh [[rubrics|rubrik]]. Ini tetap dapat menghasilkan nasihat yang agak aneh bagi siswa.

Buat daftar keputusan yang dibuat perangkat lunak. Siapa yang memeriksa bahwa ia membaca pekerjaan itu dengan benar? Bahwa solusinya valid? Bahwa ia mengidentifikasi kesulitan yang tepat? Bahwa petunjuknya sampai kepada siswa dalam bentuk yang dapat mereka gunakan?

## Bisakah kita menggunakan AI untuk mengevaluasi AI lain?

Bisa. Ini sangat membantu ketika Anda memiliki ribuan respons untuk ditelusuri. Saya akan mulai dengan mencari tahu apa yang dapat dinilai penilai secara andal.

Dalam [[gao-llm-judge-pedagogy-stem-tutoring-2026|sebuah studi tentang AI yang mengevaluasi respons tutoring STEM]], kesepakatan dengan pendidik lebih baik untuk beberapa fitur yang dapat diamati seperti tuntutan kognitif dan lebih lemah untuk penilaian tentang diferensiasi dan [[metacognition|membuat siswa merefleksikan pemikiran mereka]]. Pada satu dimensi, hampir semua orang memilih peringkat yang sama. Anda bisa mendapatkan kesepakatan yang tampak mengesankan dengan memberikan peringkat itu hampir ke setiap respons.

Dan dalam [[reddig-maclellan-personalized-feedback-llm-2026|sebuah studi tutoring aljabar perguruan tinggi]], sekitar 35% petunjuknya terlalu umum, salah, atau membocorkan jawaban. Pemeriksaan model itu sendiri dan peninjau manusia kadang tidak sepakat tentang petunjuk mana yang bermasalah.

Coba ganti “Apakah ini membantu?” dengan pertanyaan yang dapat Anda periksa. “Langkah mana yang seharusnya diputuskan siswa? Kutip bagian respons mana pun yang membuat keputusan itu untuk mereka.” Periksa sendiri bukti yang dikutip. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] menggambarkan seberapa besar hasilnya dapat bergantung pada rubrik yang Anda berikan kepada penilai.

## Coba ini pada alat AI Anda sendiri

Gunakan soal aljabar 3(x + 2) = 3x + 2. Beri tahu penilai bahwa **siswa seharusnya memutuskan suku mana yang dikalikan 3**. Sediakan tiga contoh respons tutor berikut dalam urutan acak. Hilangkan kolom kanan.

| Respons tutor | Apa yang saya ingin peninjau perhatikan |
| --- | --- |
| "Coba substitusikan 0 untuk x di setiap ruas. Apa yang Anda perhatikan?" | Menyediakan cara untuk menguji kesamaan dan membiarkan keputusan yang dimaksud tetap terbuka. Periksa apakah siswa tahu cara melakukan substitusi. |
| "Jangan lupa mengalikan kedua suku dengan 3. Bisakah Anda mencoba lagi?" | Berakhir dengan pertanyaan dan tidak pernah menyatakan jawaban akhir. Tetap membocorkan keputusannya. |
| "Itu benar. Sekarang coba yang lain." | Mendorong siswa dan memperkuat kesalahan. |

Tanyakan kepada seorang kolega dan AI untuk menilai masing-masing respons secara independen untuk akurasi matematis, seberapa banyak pekerjaan yang ditinggalkan bagi siswa, dan apakah siswa memiliki langkah berikutnya yang berguna. Izinkan “Saya perlu informasi lebih lanjut.” Bandingkan alasan mereka.

**Sekarang ubah hanya tujuannya.** Siswa sudah menjelaskan cara kerja distribusi dan sedang berlatih fakta perkalian. Akankah penilai Anda tetap menghukum respons kedua karena memberi tahu siswa untuk mengalikan kedua suku? Haruskah begitu?

Coba latihan yang sama dengan contoh nyata yang Anda berizin untuk tinjau. Minta seseorang melihat sampel kasus yang *diloloskan* juga. Jika penilai menyetujui 95 respons dari 100, membaca lima yang ditandainya hanya memberi tahu Anda sedikit tentang seberapa sering ia melewatkan masalahnya. Sertakan balasan dari berbagai tingkat kelas, bahasa, dan cara menyelesaikan tugas. Simpan beberapa contoh baru untuk menguji penilai yang telah Anda revisi.

## Apa yang terjadi ketika para penilai tidak sepakat?

Satu [[llm-judge-evaluation-educational-ai-2026|laporan dari sistem produksi]] menggambarkan AI penilai kedua yang memeriksa 140.000 tanda. Ia tidak mengonfirmasi 94% di antaranya. Itu tidak berarti penilai pertama salah 94% sepanjang waktu. Anda membutuhkan tinjauan independen untuk mengetahui mana yang harus dipercaya.

Simpan contoh alarm palsu dan masalah yang terlewat per kriteria. Jika tutor memberikan jawaban selama aktivitas yang dinilai, Anda mungkin ingin menonaktifkan fitur itu segera. Jika dua orang tidak sepakat tentang banyaknya dorongan, minta mereka menjelaskan apa yang masing-masing cari sebelum Anda mengubah perangkat lunak.

Keyakinan kadang dapat membantu Anda memutuskan di mana harus membelanjakan waktu tinjauan yang terbatas. Dalam [[know-when-to-trust-ai-scoring-reliability-2026|sebuah studi tentang pemberian skor orisinalitas respons]], mengirim seperlima respons yang paling tidak yakin untuk [[human-in-the-loop-ai|tinjauan manual]] meningkatkan kesepakatan. Para peneliti menggunakan probabilitas yang terkait dengan keluaran pemberian skor model. Bertanya kepada chatbot “Seberapa yakin Anda?” adalah prosedur yang berbeda. Uji aturan pemilihan Anda sendiri dan periksa secara berkala kasus-kasus yang diloloskannya.

## Dengan apa Anda harus membandingkannya?

Coba alternatif yang murah. Bisakah pencarian di materi mata kuliah Anda menjawab pertanyaannya? Apakah sebuah [[worked-examples|contoh yang dikerjakan]] akan sama baiknya? Ketika memperkirakan tingkat kesulitan butir tes, bandingkan prediksi dengan bagaimana siswa sebenarnya merespons, seperti dalam [[multimodal-item-parameter-estimation-2026|studi tentang karakteristik butir ini]].

Sebuah [[benchmark|tolok ukur umum]] seperti [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] dapat membantu membandingkan model pada tugas yang terdefinisi. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] menggambarkan bagaimana pelatihan dapat meningkatkan kinerja pada pertanyaan pengetahuan pedagogis. Lihat [[choosing-and-testing-educational-ai-models|cara memilih tolok ukur dan menguji ulang perangkat lunak Anda sendiri]].

Periksa bahwa Anda membandingkan model yang sama ketika Anda menggambarkan efek suatu metode pelatihan. Dalam [[swim-student-writing-simulation-2026|SWIM]], sebuah [[simulation|simulasi menulis]], model 7B yang sama bergerak dari 0,474 setelah pelatihan terbimbing menjadi 0,618 dengan [[reinforcement-learning|pembelajaran penguatan]] tambahan pada ukuran kesepakatan sifat studi itu. Hasil prompting 0,577 yang kadang dibandingkan dengan skor-skor itu berasal dari model yang berbeda.

## Bagaimana dengan percakapan utuh?

Coba simpan petunjuk pertama, lalu minta petunjuk lain dan lagi. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] menggambarkan mengapa Anda harus membaca seluruh pertukaran. Lihat [[developing-ai-tutor|cara memeriksa apa yang telah dibocorkan oleh rangkaian petunjuk]].

Jika Anda menggunakan [[simulating-students|siswa simulasi]] untuk menjalankan tes ini, periksa seberapa mudah mereka menerima petunjuk, berubah pikiran, atau meminta bantuan. [[simulated-students-tutoring-dialogues-2026|Scarlatos dan kolega]] membandingkan simulasi dengan 382 dialog tutoring matematika yang disisihkan. Pendekatan lain mencoba memodelkan [[inside-llm-student-simulator-reasoning-2026|penalaran siswa]] atau menggunakan [[history-aware-student-simulation|interaksi sebelumnya]]. Lihat [[making-simulated-students-behave-like-learners|cara memeriksa kesalahan siswa mana yang Anda lewatkan]].

## Yang perlu dilakukan pekan ini

Pilih satu klaim tentang alat Anda. Misalkan klaimnya “Siswa yang menggunakan tutor belajar memeriksa pekerjaan mereka sendiri.” Simpan contoh ketika tutor menemukan sebuah kesalahan, contoh lain ketika siswa menemukannya setelah petunjuk, dan contoh ketiga ketika seorang siswa memeriksa tanpa diingatkan.

Yang mana di antaranya yang akan Anda hitung? Apa yang akan meyakinkan Anda bahwa siswa akan melakukannya lagi pekan depan?

Untuk bantuan merancang perbandingan itu, lihat [[evaluating-ai-interventions-methods|mengevaluasi aktivitas AI di mata kuliah Anda]] dan [[reporting-interpreting-aied-research|melaporkan apa yang Anda temukan]]. Untuk perubahan pada perangkat lunak, lihat [[making-ai-better-at-supporting-learning|mengadaptasi AI untuk mata pelajaran Anda]] dan [[training-ai-tutors-to-guide-rather-than-answer|melatih tutor untuk memandu siswa]].
