---
title: "Canvas MCP"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Pelayan MCP sumber terbuka yang membolehkan Claude, Cursor, Codex dan agen lain membaca serta bertindak dalam Canvas LMS — alat pelajar, pendidik dan pereka pembelajaran, dengan tindakan menulis berpagar dan penganoniman pilihan untuk data pelajar."
url: https://github.com/vishalsachdev/canvas-mcp
source_code: https://github.com/vishalsachdev/canvas-mcp
author: "Vishal Sachdev"
author_url: https://github.com/vishalsachdev
resource_type: [developer tool, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-16"
foundations: [agentic-ai]
technology: [llm]
audience: [instructors, instructional designers, administrators, learners]
level: [higher ed]
connected_resources: []
translation_of: "resources/canvas-mcp"
source_updated: "2026-11-16T07:29:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [agentic-ai, institutional-ai-infrastructure]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**Canvas MCP** ialah pelayan Model Context Protocol [[open-source|sumber terbuka]] oleh Vishal Sachdev yang menyambungkan klien AI kepada satu instans Canvas LMS: agen boleh menyenaraikan kerja akan datang seorang pelajar, membaca tugasan dan penyerahan sesuatu kursus, menghantar mesej kepada kelas, atau mengaudit kursus untuk kebolehcapaian, semuanya melalui alat yang didedahkan oleh pelayan itu dan bukan pengikisan skrin secara ad hoc.

## Apa yang anda boleh lakukan dengannya

Pelayan ini menyediakan tiga keluarga alat. Alat pelajar menjawab "apa yang perlu dihantar minggu ini", "adakah saya telah menyerahkan semuanya", "berapa banyak percubaan kuiz yang tinggal" terhadap titik akhir `self` milik Canvas sendiri. Alat pendidik menyenaraikan dan mencipta tugasan, membaca penyerahan, menggred secara pukal, menghantar perbualan dan menarik [[learning-analytics|analitik]] tugasan. Alat pereka pembelajaran merangkumi pemeriksaan kualiti kursus dan imbasan kebolehcapaian WCAG. Sehingga 128 alat tersedia secara keseluruhan, walaupun profil lalai mendaftarkan lebih sedikit dan alat berpagar ciri menambah kiraan itu. Di atas alat tersebut, lapan kemahiran agen membungkus resipi berbilang langkah — pelan mingguan, pemeriksaan kesihatan kursus pada waktu pagi, pokok keputusan penggredan pukal, saluran semakan rakan, audit kursus pra-semester — yang boleh dipasang ke dalam 40 lebih agen melalui `skills.sh`.

## Untuk siapa

Pensyarah yang mahu agen mengendalikan pembacaan dan pemesejan rutin sekitar sesuatu kursus, dan [[institutional-ai-infrastructure|pasukan institusi]] yang menilai apa yang sebenarnya boleh dicapai oleh agen yang bersambung ke LMS. Pereka pembelajaran mendapat perkara yang paling hampir di sini kepada semakan kursus automatik. Projek ini ialah contoh kerja [[agentic-ai|peralatan agentik]] pada peringkat LMS satu institusi dan bukan [[conversational-ai|chatbot]] generik.

## Nota dan kaveat

Persediaan bersifat tempatan: Python 3.11 atau lebih baharu, token dan URL API Canvas, serta klien MCP, dengan sambungan boleh klik dua kali untuk Claude Desktop. Pelayan hos awam telah ditarik balik, jadi penggunaan kongsi bermaksud hos kendiri di belakang pengesahan institusi sendiri. Alat tulis berpagar — pelayan HTTP adalah baca sahaja melainkan alat tulis dibenarkan secara jelas, pemadaman memerlukan token pengesahan, dan pelaksanaan kod berjalan dalam kotak pasir yang gagal tertutup. Kawalan privasi bersifat pilihan masuk: penganoniman respons, penyamaran e-mel dan penapisan PII mesti diaktifkan, dan README berhati-hati bahawa ini boleh menyokong kewajipan FERPA tanpa mewujudkan pematuhan, yang bergantung pada penggunaan dan penyedia AI. Tiada telemetri dalam pelayan itu, tetapi Canvas dan klien yang dipilih menyimpan log mereka sendiri. Projek ini berlesen MIT, dibangunkan secara aktif, dan panduannya sendiri ialah autoriti tentang nama alat dan konfigurasi semasa.
