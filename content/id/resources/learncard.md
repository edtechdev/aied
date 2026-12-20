---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Dompet, SDK dan jaringan sumber terbuka untuk W3C Verifiable Credentials, dengan CLI dan keterampilan agen untuk menerbitkan lencana serta konektor MCP yang memungkinkan Claude atau ChatGPT membaca kredensial seorang pembelajar dan menyimpan ringkasan sesi kembali sebagai catatan yang dapat diverifikasi."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**LearnCard** adalah upaya sumber terbuka Learning Economy Foundation untuk [[learner-identity|catatan pembelajar portabel]] yang mendukung [[lifelong-learning|pembelajaran seumur hidup]] yang dipegang pembelajar, bukan institusi: aplikasi dompet di web, iOS dan Android plus SDK dan jaringan untuk menerbitkan W3C Verifiable Credentials, biasanya Open Badges 3.0, sehingga lencana yang diklaim di satu sistem dapat diverifikasi di sistem lain tanpa menghubungi penerbitnya.

## Apa yang dapat Anda lakukan dengannya

**Terbitkan kredensial kepada siapa pun yang punya alamat surel.** Alurnya adalah penerbit → kredensial → pemegang → verifikator. `send()` mengirimkan ke profil, DID, atau surel dan telepon melalui Universal Inbox yang memberikan tautan klaim kepada penerima; saat diklaim, kredensial disimpan terenkripsi di bawah DID yang dikendalikan pemegangnya. Penerbit dapat menandai status kredensial tetapi tidak dapat menyentuh salinan data milik pemegang.

**Beri asisten AI catatan pembelajar yang sebenarnya.** Konektor MCP di `https://mcp.learncard.ai/` memungkinkan Claude (Pro atau lebih tinggi) atau ChatGPT (Plus atau lebih tinggi) membaca kredensial seorang pembelajar dengan persetujuan, sehingga tutorial dapat dibangun di atas apa yang terbukti telah dilakukan orang itu — dan menyimpan ringkasan sesi kembali sebagai kredensial yang dapat diverifikasi. Pembelajar menyetujui akses saat menyambungkan dan dapat memutusnya.

**Bangun dengannya dari agen.** `npx @learncard/cli skill install` menulis keterampilan LearnCard ke proyek Claude Code, Cursor atau Codex, dan dokumentasinya menerbitkan `llms.txt`, `llms-full.txt` dan halaman apa pun sebagai `.md`. CLI mengembalikan satu baris JSON per perintah, menolak penulisan tanpa `--write`, dan panduan agennya tidak ambigu: tetap di `--network staging`, jangan pernah meminta masukan, jangan pernah mencetak seed.

**Pakai bagian [[open-source|sumber terbuka]] tanpa yang terhosting.** Dompet, SDK dan komponen jaringannya ada dalam satu repositori MIT; platform saudaranya, LearnCloud, adalah layanan LER terhosting.

## Untuk siapa

Registrar, perancang program dan tim [[edtech-platform|platform]] yang menginginkan mikro-kredensial portabel; pengembang yang membangun tutor atau dasbor di atas catatan pembelajar; pembelajar yang menginginkan satu dompet lintas sekolah, klub dan pemberi kerja.

## Catatan dan peringatan

Fitur yang menghadap AI bergantung pada tingkat obrolan berbayar, dan konektornya membaca dompet hanya jika pembelajar memberinya izin. Penerbitan produksi adalah tindakan dunia nyata: dokumen agen menyatakan pengiriman tidak dapat ditarik kembali, dan seed di `.env` sebuah folder adalah seluruh kewenangan penerbit, jadi aturan staging-first di CLI bukan sekadar formalitas. Lencana digital punya sejarah panjang penerimaan yang rendah, dan format standar memecahkan verifikasi, bukan apakah ada yang memverifikasi.

Yayasan yang sama menjalankan LearnCloud, ScoutPass (dompet World Scouting, yang menurutnya menerbitkan lebih dari 70,000 lencana pada minggu pertamanya), SuperSkills! bersama LEGO Foundation, Metaversity, Skills Bridge, dan Internet of Education.

## Konsep terkait

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
