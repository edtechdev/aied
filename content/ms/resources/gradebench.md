---
title: "GradeBench"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/gradebench"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Papan pendahulu awam untuk model terdepan yang menggred jawapan tulisan tangan sebenar universiti dalam STEM terhadap item rubrik yang dipilih oleh pensyarah."
url: https://gradebench.com/
author: "Yoonseok Yang, Hayoung Lim, Minjune Kim (Pensive)"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
assessment: [automated-assessment]
technology: [generative-ai]
audience: [instructors, assessment professionals, researchers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [automated-assessment, assessment-validity, benchmark]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

GradeBench mengemukakan satu soalan yang sempit tetapi berguna tentang [[automated-assessment|pentaksiran automatik]]: diberikan jawapan tulisan tangan seorang pelajar, [[rubrics|rubrik]] pensyarah, penyelesaian rujukan dan item rubrik yang benar-benar dipilih oleh pensyarah, adakah model terdepan memilih item yang sama? Label emas ialah pilihan rubrik sebenar pensyarah dan pembantu pengajar daripada peperiksaan dan kuiz, dan bukannya output model yang digred semula.

## Apa yang boleh anda lakukan dengannya

Baca papan pendahulu sebelum mempercayai sebarang dakwaan ketepatan vendor penggredan, dan baca pembinaan tugasan sebelum mempercayai papan pendahulu itu. [[benchmark|Penanda aras]] itu mengandungi 464 tugasan yang diambil daripada 125 soalan merentas 45 [[higher-ed|kursus universiti]] di lebih sepuluh institusi, terhad kepada item peperiksaan dan kuiz jawapan bebas yang disemak baris demi baris oleh seorang profesor atau pembantu pengajar, dan condong ke arah kredit separa — tugasan markah penuh dan markah sifar dihadkan pada 5% setiap satu kerana model mendapati tugasan itu mudah.

Papan pendahulu semasa mencapai kemuncak jauh di bawah persetujuan manusia: model terbaik mencapai 57.3% padanan rubrik tepat, dan laman itu memplotkan ketepatan berbanding kos per 1,000 jawapan, di mana model yang ketinggalan 0.8 mata berharga kira-kira satu pertujuh daripadanya. Paksi kos itulah bahagian yang berguna secara praktikal, kerana penggredan ialah operasi berskala besar.

Untuk instrumen kedua yang dibina secara bebas, lihat [AI Grading Benchmark](https://github.com/Learning-Design-Alliance/ai-grading-benchmark) daripada Learning Design Alliance, yang dikemas sebagai repositori terbuka dan bukannya papan pendahulu yang dihoskan, dan diringkaskan dalam [[porcaro-ai-grading-benchmark-2026|kajian Porcaro]].

## Untuk siapa ia

Pensyarah yang memutuskan sama ada mahu membenarkan alat penggredan melepaskan markah tanpa semakan, profesional pentaksiran yang menulis keperluan perolehan, dan penyelidik yang memerlukan sasaran peringkat rubrik dan bukannya korelasi pemarkahan esei.

## Nota dan kaveat

GradeBench diterbitkan oleh Pensive, sebuah platform penggredan AI komersial, jadi penanda aras dan produk itu berkongsi pemilik; pembinaan tugasan didokumenkan dan boleh dipertahankan, tetapi anggaplah kerangkanya sebagai kerangka vendor. Ia meliputi peperiksaan STEM dengan rubrik sekurang-kurangnya empat item, yang mengecualikan esei, jawapan pendek dan catatan perbincangan — format di mana kebanyakan penggredan [[humanities-education|kemanusiaan]] berlaku. Padanan rubrik tepat ialah metrik yang ketat: dua penggred boleh berbeza pendapat tentang sesuatu item dan kedua-duanya betul tentang pelajar itu. Skor itu menerangkan versi model yang tersedia pada November 2026 dan akan berubah.
