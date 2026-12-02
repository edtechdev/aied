---
title: "Code Viva"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/code-viva"
source_updated: "2026-11-04T17:55:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Alat pelayar percuma yang menjalankan versi bertulis dan bermasa bagi pertahanan kod secara lisan untuk setiap pelajar dalam kursus pengaturcaraan, mencadangkan skor berserta bukti petikan untuk diluluskan oleh pensyarah."
url: https://code-viva.pisan.me/
author: "Code Viva"
author_url: https://code-viva.pisan.me/
resource_type: [assessment instrument, application]
access: [free]
last_verified: "2026-11-04"
foundations: [academic-integrity]
assessment: [oral-assessment, process-oriented-assessment]
discipline: [cs education]
audience: [instructors]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [oral-assessment, process-oriented-assessment, academic-integrity, cs-education]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Code Viva menjalankan versi bertulis dan bermasa bagi [[oral-assessment|viva]] untuk setiap pelajar dalam kursus pengaturcaraan, kira-kira lima belas hingga dua puluh minit seorang, tanpa pensyarah di dalam bilik. Ia membaca kod dan sejarah commit yang diserahkan pelajar, menulis empat hingga enam soalan tentang fungsi, nama dan commit pelajar itu sendiri, dan memberikan setiap pelajar pautan peribadi untuk menjawab.

## Apa yang boleh anda lakukan dengannya

Penyerahan datang daripada eksport Gradescope, muat turun zip Canvas, zip satu folder bagi setiap pelajar, atau GitHub Classroom dengan token baca. Pensyarah menetapkan tempoh sesi, bilangan soalan dan tarikh akhir, menandakan masa tambahan pada 1.25x hingga 3x, dan membaca, mengedit atau menggantikan soalan yang dijana sebelum menghantar pautan. Soalan meliputi kes asas rekursi, pengawal tepi, pilihan struktur data, nama pemboleh ubah yang legap, skala dan penjejakan, ayat daripada spesifikasi tugasan, dan corak commit seperti satu commit pukal atau commit lewat malam. Jawapan kembali sebagai kod respons, dan skrin semakan menunjukkan setiap transkrip di sebelah skor cadangan 0 hingga 3 berserta ayat yang menjadi asasnya, serta baris giliran bendera yang disusun mengikut sejauh mana sesuatu perbualan perlu diadakan. Keputusan dieksport ke CSV, dan sebelas kursus demo membolehkan pembaca mencuba keseluruhan gelung itu pada data rekaan.

## Untuk siapa ia

Pensyarah kursus pengaturcaraan yang mahukan bukti bahawa seorang pelajar dapat menjelaskan kodnya sendiri, dan yang lebih suka berbual dengan senarai pendek pelajar daripada dengan kesemuanya; soalan tentang commit menjadikannya satu bentuk [[process-oriented-assessment|pentaksiran berorientasikan proses]].

## Nota dan kaveat

Semuanya berjalan di dalam pelayar: kursus disimpan dalam storan setempat dengan eksport JSON, soalan bergerak dalam bahagian pautan yang tidak dihantar oleh pelayar kepada pelayan, dan jawapan kembali hanya sebagai kod yang dipilih pelajar untuk dihantar, jadi tiada data pelajar sampai kepada pihak ketiga. Penjana soalan bersifat berasaskan peraturan dan bukan dipacu model. Menurut pengakuan alat itu sendiri, pembaca kodnya bersifat heuristik, jadi pemformatan atau makro yang luar biasa boleh menyembunyikan sesuatu fungsi, dan skor boleh memberi ganjaran kepada pengetahuan istilah dan bukan pemahaman kod, sebab itulah skor merupakan cadangan yang diluluskan oleh pensyarah dan sebab itulah ia menasihatkan agar taruhannya dikekalkan rendah. Tiada lesen dan tiada repositori sumber diterbitkan, dan kerana pautan membawa soalan, panjangnya mencecah beberapa kilobait, cukup panjang untuk melimpah dalam kotak mesej sistem pengurusan pembelajaran.
