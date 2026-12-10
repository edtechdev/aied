---
title: "edrys-Lite"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/edrys-lite"
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Bilik darjah sumber terbuka berasaskan pelayar untuk makmal jauh: pelajar menyertai melalui pautan, berkongsi peralatan sebenar di satu stesen, dan bekerja bersama dalam bilik, dengan pelayan pembangunan setempat yang membolehkan agen AI membina makmal itu dan agen tutor menjawab pelajar semasa ia berjalan."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**edrys-Lite** ialah bilik darjah makmal jauh yang berjalan sepenuhnya dalam pelayar. [[teacher-role|Guru]] menulis kelas sebagai fail `lab.yml` yang menamakan bilik, stesen dan modulnya; pelajar membuka pautan, dan sesiapa yang memegang stesen berkongsi peralatan sebenar — Arduino, robot, instrumen bersiri — dengan semua orang di dalam bilik melalui sambungan rakan-ke-rakan. Tiada apa yang perlu dipasang pada pelayan, tiada pangkalan data, dan tiada akaun: identiti ialah pasangan kunci yang dijana dalam pelayar, dan keadaan kelas disegerakkan dengan CRDT supaya dua pelajar yang mengedit kod yang sama tidak menulis ganti kerja satu sama lain.

Apabila WebRTC disekat oleh rangkaian, kelas boleh beralih kepada penyampai WebSocket, iaitu satu-satunya bahagian infrastruktur yang mungkin perlu dijalankan sendiri oleh institusi.

## Apa yang boleh anda lakukan dengannya

**Stesen** ialah tab pelayar yang dipasang pada perkakasan. **Bilik** mengelompokkan pelajar dan boleh dipindahkan, dipecahkan kepada bilik kecil, atau dikunci supaya hanya guru memindahkan orang antara bilik. **Modul** ialah panel — editor, terminal, plotter bersiri, permukaan video, kuiz — dan modul berkomunikasi antara satu sama lain melalui API masa nyata yang kecil, jadi ukuran sesuatu stesen boleh muncul dalam carta pelajar dan kod pelajar boleh berjalan pada papan stesen. Projek ini menyertakan pustaka modul dan templat makmal: sistem terbenam untuk kursus TU Bergakademie Freiberg, robotik ROS2, templat permulaan web-serial, templat Arduino Alvik.

Ini menjadikannya [[virtual-labs|makmal jauh]] bagi kelas yang sebenarnya mempunyai perkakasan tetapi tidak cukup banyak, dan bukan [[simulation|simulator]]. Radasnya kekal benar; apa yang berpindah ke dalam talian ialah bangku, barisan giliran dan bilik.

### Dua agen itu

Projek ini menambah lapisan AI pada akhir 2026, dan kedua-dua agen itu sengaja tidak simetri.

**Agen guru** berjalan dalam pelayan pembangunan setempat (`edrys-dev`) dan ialah agen pengekodan anda sendiri — Claude Code atau Copilot — yang disambungkan melalui MCP. Ia mengedit `lab.yml` dan modul anda daripada panel sembang yang didokkan di sebelah kelas langsung, dan ia boleh membaca kelas yang sedang berjalan: bilik, pengguna, modul mana yang menghantar mesej apa, dan ralat daripada kod anda sendiri. Butang "Execute" yang tidak disambungkan kepada apa-apa akan kelihatan sebagai mesej yang tidak pernah tiba, dan bukan sebagai tekaan daripada konfigurasi.

**[[pedagogical-agent|Agen tutor]]** ditawarkan kepada pelajar melalui butang dalam bar kelas. Ia menjawab soalan tentang makmal dalam bahasa pelajar, memberikan petunjuk dan bukan penyelesaian, membaca `lab.yml` semasa dan apa sahaja yang dikongsi oleh modul di bilik pelajar itu. Fail `tutor.md` di sebelah fail makmal memandunya — "tugasan 2 adalah tentang nilai kelewatan, jangan beri nombornya" — dan pelajar tidak pernah menerima fail itu.

Setiap soalan memulakan proses berasingan tanpa alat, tanpa pelayan MCP dan tanpa mana-mana tetapan anda, dalam folder kosong, jadi pelajar tidak boleh mencapai fail atau shell anda melalui tutor. Bagi agen yang tiada suis "tiada alat" tunggal, pelayan melumpuhkan setiap alat dan membuang mana-mana jawapan yang tetap menggunakannya. Had kadar dikenakan bagi setiap pelajar sejam dan bagi setiap kelas, sembang disulitkan antara pelayar dan tab guru, dan pelajar diberitahu bahawa AI menjawab dan guru boleh membaca perbualan itu.

## Untuk siapa ia

Kursus yang sudah memiliki radas dan tidak dapat menyediakan tempat duduk untuk semua orang: sistem terbenam, robotik, kawalan dan instrumentasi, dan versi sekolah bagi masalah yang sama apabila satu Arduino digunakan untuk satu kelas. Ia juga untuk pembangun yang mahu membina modul makmal dan bukan platform — modulnya ialah komponen web biasa, dan fail kelas ialah dokumen YAML yang pendek.

## Nota dan kaveat

Perisian ini percuma di bawah Mozilla Public License 2.0. **Agen-agen itu tidak percuma dalam erti kata yang sama**: setiap soalan membelanjakan kredit pada mana-mana akaun yang agen itu log masuk, dan menjawab kelas pada pelan peribadi Claude atau [[generative-ai|ChatGPT]] mungkin melanggar termanya, jadi sesuatu kelas memerlukan kunci API. Tutor memerlukan Node.js 20 atau lebih baharu dan agen pengekodan setempat, yang bermakna mesin guru ialah sebahagian daripada bilik darjah — tab itu mesti kekal terbuka semasa pelajar bekerja.

Hadnya jujur. Tutor tidak dapat melihat skrin atau terminal pelajar, jadi ia meminta pelajar menampal output. `tutor.md` bukan storan rahsia, kerana pelajar yang bertekad mungkin memujuk tutor untuk mengulanginya. Kedua-dua agen membuat kesilapan, dan projek itu menyatakannya: cuba makmal sebagai pelajar dalam pelayar kedua dahulu, baca mana-mana kod yang ditulis agen sebelum ia dijalankan di stesen, dan perhatikan soalan semasa sesi pertama.

Platform itu sendiri dijelaskan dalam satu bab persidangan — Dietrich, Zug, Aubel dan Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, dalam Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, hlm. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Bab itu bukan akses terbuka, jadi semua di atas datang daripada dokumentasi, repositori dan blog projek itu sendiri; abstraknya menerangkan seni bina yang sama — WebRTC untuk pengangkutan, Yjs untuk keadaan teragih, reka bentuk tanpa pelayan yang dihujahkan atas alasan kebolehskalaan dan ketahanan, dan perkongsian modul sebagai OER.

## Mengapa ia wajar diletakkan bersebelahan makmal maya dan jauh

Ia ialah pelaksanaan konkrit bagi susunan yang sentiasa diperihalkan oleh literatur dan jarang dibina: radas sebenar, akses jauh, beberapa pelajar pada satu set peralatan, tiada pelayan untuk diselenggara. Ia juga membawa [[pedagogy|pedagogi]] dengan cara yang sama seperti bangku makmal — kerja reka bentuk terletak pada fail kelas dan tugasan, bukan pada platform — iaitu jurang yang dinamakan oleh [[meta-analysis-systematic-review|ulasan skop]] tentang makmal jauh. Dan ia meletakkan bantuan [[llm|LLM]] di tempat literatur itu paling tipis, di dalam sesi makmal dan bukan di sisinya, dengan pemisahan eksplisit antara agen yang membina dan agen yang membantu.
