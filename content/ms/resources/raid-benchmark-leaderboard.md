---
title: "Papan pendahulu penanda aras RAID"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/raid-benchmark-leaderboard"
source_updated: "2026-11-17T13:05:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Papan pendahulu awam bagi pengesan teks AI yang dinilai pada RAID, penanda aras yang dibina untuk menguji ketahanan terhadap model, domain, tetapan penyahkodan dan serangan adversarial."
url: https://raid-bench.xyz/leaderboard
author: "Liam Dugan and the RAID team (University of Pennsylvania)"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
assessment: [ai-detection, academic-integrity]
audience: [researchers, administrators, instructors]
level: [higher ed]
connected_concepts: [ai-detection, academic-integrity, benchmark]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

RAID ialah penanda aras di sebalik kebanyakan dakwaan serius tentang [[ai-detection|pengesanan teks AI]], dan papan pendahulunya ialah tempat untuk menyemak sama ada ketepatan terbitan sesuatu pengesan bertahan apabila model, domain, tetapan penyahkodan atau serangan yang disengajakan berubah. Entri dinilai pada set ujian dan boleh diserahkan oleh sesiapa yang mengikut proses penyerahan repositori itu.

## Apa yang boleh anda lakukan dengannya

Tapis mengikut domain — abstrak, buku, berita, puisi, resipi, Reddit, ulasan, wiki — mengikut strategi penyahkodan (greedy atau pensampelan), mengikut penalti ulangan, dan mengikut serangan adversarial, termasuk ruang putih, homoglif, penggantian sinonim, parafrasa, ruang lebar sifar dan pemadaman artikel. Kemudian bandingkan sesuatu pengesan merentas metrik: AUROC, TPR pada kadar positif palsu 5%, dan TPR pada 1%.

Set penapis itulah intinya. Pengesan yang memperoleh hampir 1.000 secara agregat boleh merudum apabila teks diparafrasa atau model sumber berubah, dan papan pendahulu membolehkan anda melihat kemerosotan itu sebelum institusi mempertaruhkan kes [[academic-integrity|salah laku]] padanya. Lajur positif palsu 1% paling penting dalam pendidikan, kerana pada skala institusi kadar ralat 1% bermakna beratus-ratus pelajar yang dituduh secara salah.

## Untuk siapa ia

Penyelidik yang menilai kaedah pengesanan, pentadbir yang menulis dasar yang mungkin merujuk sesuatu pengesan, dan pensyarah yang mahukan jawapan konkrit kepada "bolehkah ini dikesan?" sebelum menyatakannya dalam sukatan pelajaran.

## Nota dan kaveat

Penanda aras ini mengukur pengesanan teks terjana mesin, bukan salah laku: pelajar yang menggunakan AI untuk merancang, menggariskan atau menyemak semula menghasilkan teks yang pengesan tidak dibina untuk menangkap, dan pelajar yang [[language-learning|menulis dalam bahasa kedua]] ialah risiko positif palsu yang diketahui yang tidak dapat ditunjukkan oleh papan pendahulu. RAID ialah artifak penyelidikan yang diselenggara oleh pasukan akademik; liputannya menjejaki model penjana dalam set ujiannya, jadi model lebih baharu mungkin kurang diwakili sehingga penanda aras itu disegarkan semula. Papan pendahulu meletakkan kedudukan pengesan, bukan amalan pengendalian data vendor mereka, dan AUROC yang tinggi tidak mengatakan apa-apa tentang sama ada menyerahkan kerja pelajar kepada perkhidmatan itu sah atau beretika dalam bidang kuasa anda.
