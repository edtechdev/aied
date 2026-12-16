---
title: "Papan pendahulu penanda aras Fab AI"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/fab-ai-benchmark-leaderboard"
source_updated: "2026-11-17T13:05:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Papan pendahulu model bagi penanda aras pendidikan yang menyasarkan negara berpendapatan rendah dan sederhana, merangkumi pedagogi, literasi asas, SEND, matematik visual dan prestasi berbilang bahasa, dengan lajur harga dan berat terbuka."
url: https://www.fab-ai.org/benchmarks
author: "Fab AI"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
technology: [generative-ai]
level: [primary education, secondary]
audience: [policymakers, researchers, educational technology developers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [benchmark, digital-divide, equity-in-ai-education]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Fab AI menilai model pada tugasan pendidikan yang penting di tempat bajet, lebar jalur dan liputan bahasa terhad, iaitu di [[global-south|negara berpendapatan rendah dan sederhana]] yang menjadi sasaran penanda aras itu, dan menerbitkan keputusan sebagai papan pendahulu yang boleh diisih dan bukannya sebagai kertas. Jadual teras menilai penanda aras [[pedagogy|pedagogi]] bersama SEND, matematik visual dan penaakulan visual, dengan tab berasingan untuk pedagogi berbilang bahasa, literasi asas dan pentaksiran bacaan lantang.

## Apa yang boleh anda lakukan dengannya

Bandingkan kira-kira 300 model pada skor pedagogi yang kini berkisar daripada awal sembilan puluhan hingga 21%, kemudian isih mengikut apa yang sebenarnya perlu ditimbang oleh kementerian pendidikan: harga per juta token, bilangan parameter, [[open-source|berat terbuka]] dan tarikh keluaran. Sebaran di hujung bawah itulah bahagian yang berguna. Model terbuka bawah 2B berada antara 21% dan 43% pada penanda aras pedagogi manakala model terdepan berada di awal sembilan puluhan, yang menjadikan "bolehkah kami menjalankan ini luar talian pada perkakasan murah" satu pertukaran yang terkuantifikasi dan bukan tekaan.

Tab pedagogi [[multilingual-learning|berbilang bahasa]] ialah sebab untuk menanda halaman ini. Kebanyakan [[benchmark|penanda aras]] pendidikan hanya dalam bahasa Inggeris, dan persoalan sama ada pedagogi sesebuah model bertahan selepas diterjemah ialah tepat persoalan yang perlu dijawab oleh kementerian dalam sistem berbilang bahasa. Data boleh dimuat turun sebagai CSV, jadi perbandingan boleh dijalankan semula secara setempat.

## Untuk siapa ia

Penggubal dasar dan pasukan perolehan yang memilih model untuk sistem kebangsaan, penyelidik yang mengkaji [[digital-divide|jurang akses]] dalam pendidikan berbantukan AI, dan pembangun yang memerlukan sasaran pedagogi yang bukan peperiksaan bahasa Inggeris.

## Nota dan kaveat

Papan pendahulu mengukur model pada tugasan penanda aras itu sendiri: skor pedagogi yang tinggi ialah bukti tentang item tersebut, bukan tentang bilik darjah. Lajur harga menggabungkan harga token input dan output pada nisbah 3:1, iaitu pilihan pemodelan dan bukan kos sebenar mana-mana penggunaan tertentu. Liputan bahasa dan model yang dihoskan secara setempat berubah apabila model baharu muncul, dan skor hujung rendah bagi model kecil sebahagiannya mencerminkan format tugasan sama banyak dengan keupayaan. Kerangka Fab AI secara jelas tertumpu pada negara berpendapatan rendah dan sederhana, jadi set item penanda aras itu mencerminkan konteks tersebut dan tidak patut dibaca sebagai kedudukan pendidikan umum. Semak tarikh keluaran: beberapa entri mendahului generasi model semasa.
