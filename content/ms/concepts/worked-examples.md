---
title: Contoh Kerja
created: "2026-12-14T14:39:04-05:00"
updated: "2026-12-14T14:39:04-05:00"
translation_of: "concepts/worked-examples"
source_updated: "2026-11-28T16:10:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026, oatutor-open-source-adaptive-tutor-2023]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Contoh kerja** — masalah yang diselesaikan sepenuhnya atau sebahagiannya yang dikaji oleh pelajar sebelum mencuba masalah yang serupa tanpa bantuan. Dakwaan pengajarannya ialah pelajar baharu menghabiskan memori kerja untuk menterjemah pernyataan masalah menjadi laluan penyelesaian, dan sesuatu contoh menunjukkan laluan itu supaya usaha pergi ke arah memahami dan bukannya mencarinya. Dakwaan itu sebahagian besarnya berlaku bagi pelajar yang tiada [[prior-knowledge|pengetahuan sedia ada]] yang berkaitan dan sebahagian besarnya bagi kemahiran dan bukannya fakta, itulah sebabnya contoh kerja berfungsi lebih baik sebagai perancah yang dijadualkan daripada sebagai perabot lalai pengajaran.

## Soalan untuk difikirkan

- Apabila anda menunjukkan penyelesaian di papan, apakah yang sepatutnya dilakukan oleh pelajar semasa anda menunjukkannya? Jika anda tidak dapat menamakan aktiviti itu, apakah yang mereka pelajari?
- Contoh kerja membantu pelajar baharu dan boleh memudaratkan pelajar yang sudah mempunyai pengetahuan sedia ada. Bagaimana anda akan mengetahui kumpulan mana seseorang pelajar itu sebelum anda memilih?
- Contoh kerja menghapuskan pencarian yang menjadikan [[problem-solving|penyelesaian masalah]] memerlukan usaha. Bilakah penghapusan itu membantu, dan bilakah ia menghilangkan pembelajaran?
- Pelajar sering lebih suka contoh statik berbanding versi interaktif. Apakah yang dikatakan oleh keutamaan itu tentang tujuan mereka menggunakannya?
- Jika [[intelligent-tutoring|tutor AI]] boleh menjana contoh atas permintaan, apakah yang menghalangnya daripada menjadi jawapan lalai kepada setiap kesukaran?

## Pengenalan

Contoh kerja terletak di sempadan antara bantuan dan pengajaran. Dalam akaun klasik, sesuatu penyelesaian dipecahkan kepada langkah-langkah dan pelajar mengkaji langkah-langkah itu, dengan tujuan mengaruh peraturan yang menghubungkannya. Alternatifnya ialah latihan tanpa bimbingan, di mana pelajar mencari kaedahnya — produktif bagi sesetengah tugasan dan mengecewakan bagi yang lain.

Perbezaan itu lebih penting dalam pengajaran yang disokong AI berbanding dalam buku teks, kerana tutor boleh menghasilkan contoh bagi mana-mana masalah pada bila-bila masa. Ketersediaan itu menjadikan perancah yang direka menjadi perancah ambien, dan perbezaan antara keduanya ialah tempat hasil pembelajaran ditentukan.

## Mengapa ia berkesan, dan untuk siapa

Mekanismenya berkaitan perhatian. Apabila pelajar tiada pengetahuan sedia ada yang berkaitan, pernyataan masalah serta halaman kosong menelan perhatian pada pemilihan prosedur, dan sedikit yang tinggal untuk memahami struktur. Sesuatu contoh membekalkan struktur itu, jadi perhatian yang sama boleh pergi ke arah mengapa setiap langkah menyusul.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Eksperimen Yusuf dengan sokongan GenAI]] menunjukkan sempadan itu dengan jelas. Sokongan mengurangkan beban luaran dan meningkatkan prestasi tanpa sokongan paling banyak bagi pelajar berkeahlian rendah, dan bimbingan terperinci membantu mereka. Bagi pelajar berkeahlian lebih tinggi, bimbingan tinggi yang sama meningkatkan beban luaran dan menurunkan skor, kerana bimbingan itu telah menjadi bahan yang perlu diproses dan bukannya struktur yang boleh dipinjam. Itulah kesan pembalikan kepakaran, dan ia ialah kaveat tunggal yang paling penting bagi sesiapa yang tergoda untuk menyeragamkan contoh merentas satu kohort.

[[naim-bypass-offload-scaffold-llm-learning-2026|Kajian tentang laluan pintas, pindah beban dan perancah dengan LLM]] meletakkan moderasi yang sama pada pengetahuan sedia ada: sokongan yang sama yang [[scaffolding|merancah]] seorang pelajar memintas pelajar yang lain. [[llm-adaptive-programming-error-explanations-2026|Kerja tentang penjelasan ralat adaptif dalam pengaturcaraan]] menjadikan akibat reka bentuk itu eksplisit dengan memperlakukan pembalikan kepakaran sebagai sebab untuk menyesuaikan jumlah bimbingan dan bukannya memilih satu tahap terlebih dahulu.

## Kaveat yang menentukan sama ada contoh membantu

**Apakah pengetahuan itu menentukan nisbahnya.** [[rachatasumrit-example-problem-ratio-2026|Satu eksperimen yang memanipulasi campuran contoh dan masalah]] mendapati optimumnya bergantung pada kandungan: mengkaji contoh menyokong pembelajaran kemahiran yang boleh digeneralisasikan, manakala ujian latihan menyokong pembelajaran fakta verbatim, tanpa nisbah contoh-kepada-masalah tunggal yang sesuai untuk kedua-duanya. Kursus yang menetapkan satu jadual sedang mengoptimumkan untuk satu jenis pengetahuan dan mengabaikan yang lain.

**Format penyampaian membeli [[usability-research|kebolehgunaan]], bukan pembelajaran.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Perbandingan antara contoh kerja statik, contoh kerja berskrip AI dan contoh intelek perbualan]] mendapati setiap keadaan bertambah baik, tanpa perbezaan yang boleh dipercayai antara mereka dalam pembelajaran. Pada susulan empat minggu, keadaan statik lebih baik daripada keadaan berskrip, dan pelajar yang diberi pilihan bebas secara majoriti menggunakan bahan statik. Versi perbualan mendapat skor lebih tinggi dalam kebolehgunaan. Lapisan pembalut AI dengan itu perlu membenarkan dirinya dari segi penglibatan atau ketersediaan, bukan dari segi pembelajaran.

**Contoh boleh menghimpit keluar usaha yang menghasilkan kefahaman.** Contoh kerja tergolong dalam keluarga yang sama dengan [[desirable-difficulties|kesukaran yang diingini]], tetapi ia menunjuk ke arah yang bertentangan: ia menghapuskan sesuatu kesukaran dengan sengaja. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Kerja tentang perancah persepsi dalam matematik]] menunjukkan ketegangan itu dalam amalan, di mana sokongan yang menjadikan sesuatu masalah boleh dibaca juga boleh menjadikannya terlalu mudah untuk difikirkan. Persoalannya bukan sama ada hendak merancah tetapi pemprosesan mana yang ditinggalkan oleh perancah itu kepada pelajar.

**Penjadualan adaptif mengatasi diet tetap.** [[adaptive-scaffolding-cognitive-engagement-its|Satu kajian tutoran pintar yang membandingkan dasar adaptif]] mendapati kedua-dua dasar adaptif mengatasi pengajaran bukan [[adaptive-learning|adaptif]], dan dasar [[reinforcement-learning]] memilih contoh berpandu untuk kebanyakan penugasannya sambil masih mengatasi urutan tetap. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] mencapai kesimpulan yang sama dari sisi [[help-seeking|mencari bantuan]]: pemasaan adaptif yang hanya tercetus pada soalan kabur mengelakkan masalah pembalikan kepakaran. [[oatutor-open-source-adaptive-tutor-2023|OATutor]] menunjukkan prinsip yang sama dalam tutor [[open-source]], di mana latihan berpandukan contoh diurutkan dan bukannya ditawarkan di mana-mana.

**Contoh kerja bukan pengganti maklum balas tentang percubaan pelajar sendiri.** Literatur contoh adalah tentang pemerolehan awal. Setelah pelajar menghasilkan kerja, persoalannya beralih kepada apa yang dikatakan oleh [[feedback|maklum balas]] tentang percubaan mereka, dan contoh penyelesaian yang betul menjawab persoalan yang berbeza.

## Menggunakan contoh dengan AI, tanpa perancah berlebihan

Risiko praktikal dalam kursus yang disokong AI ialah contoh itu menjadi respons pertama kepada sebarang kesukaran. [[ai-particle-physics-education-redesign-2026|Satu reka bentuk semula kursus fizik zarah]] membina contoh ke dalam urutan penyediaan prasyarat, contoh kerja, maklum balas dan pengukuhan, iaitu pola yang disokong bukti: contoh diletakkan sebelum latihan, ditarik balik apabila kecekapan bertambah.

Dua peraturan reka bentuk menyusul daripada kajian di atas. Pertama, ikat contoh itu kepada pengetahuan yang sedang dipelajari — contoh untuk kemahiran, latihan dan capaian semula untuk fakta. Kedua, jadikan penarikan balik itu peraturan yang kelihatan dan bukannya keputusan budi bicara, supaya pelajar yang tidak lagi memerlukan contoh itu tidak terus menerimanya.

Peraturan yang lebih sukar ialah tentang pemasaan. Pelajar yang belum mencuba tidak tahu apa yang perlu dicari dalam sesuatu contoh, dan pelajar yang telah bergelut secara produktif sudah bersedia untuk melihat strukturnya. Meletakkan contoh selepas percubaan — walaupun percubaan yang tidak berjaya — mengekalkan [[productive-failure|perjuangan produktif]] yang sepatutnya dimaklumkan oleh contoh itu.

Akses kepada penyelesai generatif ialah masalah reka bentuk yang berbeza daripada membentangkan contoh statik. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González dan Dans Álvarez de Sotomayor (2026)]] mencadangkan *latensi kognitif produktif*: selang terkawal di mana operasi yang bernilai secara formatif masih mesti dilakukan oleh pelajar sebelum sistem menyelesaikannya. Paradoks yang mereka namakan ialah asimetri yang sama yang mengawal penggunaan contoh: pelajar yang mempunyai lebih banyak pengetahuan boleh menilai bantuan dengan lebih baik, jadi akses yang tidak terkawal melebarkan jurang yang sepatutnya ditutupnya. Peraturan mereka ialah selang itu direka bentuk dan bukannya dibiarkan kepada kelewatan tetap.

## Panduan praktikal

- **Letakkan contoh sebelum latihan, bukan sebagai ganti latihan.** Kaji satu kes yang telah diselesaikan, kemudian cuba kes serupa tanpa bantuan, kemudian bandingkan. Perbandingan itulah tempat pembelajaran dikukuhkan.
- **Padankan contoh dengan pengetahuan sedia ada.** Pelajar yang mempunyai latar belakang berkaitan mendapat kurang dan boleh merosot; biarkan mereka mencuba dahulu dan merujuk contoh sebagai rujukan.
- **Gunakan contoh untuk prosedur, latihan untuk fakta.** Satu nisbah contoh-kepada-masalah merentas kursus akan salah bagi separuh kandungannya.
- **Jangan jangkakan contoh yang disampaikan AI mengajar lebih.** Ia mungkin lebih boleh digunakan dan lebih tersedia; bukti pembelajaran tidak menunjukkan ia mengatasi contoh statik yang dibuat dengan baik.
- **Kekalkan perjuangan sebelum demonstrasi.** Contoh yang ditawarkan sebelum sebarang percubaan menghapuskan pencarian yang menjadikan penjelasan berikutnya bermakna.

## Salah faham lazim

- **"Lebih banyak contoh kerja bermaksud lebih banyak sokongan."** Melebihi titik di mana pelajar sudah mempunyai struktur, sesuatu contoh menambah bahan untuk diproses dan bukannya struktur untuk dipinjam, dan pelajar berkeahlian lebih tinggi berprestasi lebih teruk dengannya.
- **"Contoh perbualan mesti mengajar lebih daripada contoh bercetak."** Kebolehgunaan dan keutamaan berubah dalam perbandingan itu; pembelajaran tidak berubah, dan pelajar memilih versi statik apabila diberi pilihan.
- **"Contoh kerja dan perjuangan produktif bertentangan, jadi pilih satu."** Kedua-duanya diurutkan: perjuangan menjadikan contoh itu boleh dibaca, dan contoh itu menjadikan perjuangan seterusnya produktif.
- **"Contoh ialah lalai yang selamat kerana ia tidak boleh memudaratkan sesiapa."** Ia boleh, bagi pelajar yang sudah mempunyai pengetahuan itu, dan ia boleh menggantikan secara senyap [[retrieval-spacing-interleaving|latihan capaian semula]] yang diperlukan oleh fakta.
