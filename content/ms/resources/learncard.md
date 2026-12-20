---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Dompet, SDK dan rangkaian sumber terbuka untuk W3C Verifiable Credentials, dengan CLI dan kemahiran ejen untuk mengeluarkan lencana serta penyambung MCP yang membolehkan Claude atau ChatGPT membaca kelayakan pelajar dan menyimpan ringkasan sesi semula sebagai rekod yang boleh disahkan."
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
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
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

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**LearnCard** ialah percubaan sumber terbuka Learning Economy Foundation untuk [[learner-identity|rekod pembelajaran sepanjang hayat]] bagi [[lifelong-learning|pembelajaran sepanjang hayat]] yang dipegang oleh pelajar dan bukan oleh institusi: aplikasi dompet di web, iOS dan Android serta SDK dan rangkaian untuk mengeluarkan W3C Verifiable Credentials, biasanya Open Badges 3.0, supaya lencana yang dituntut dalam satu sistem boleh disahkan dalam sistem lain tanpa menghubungi pengeluar.

## Apa yang boleh anda lakukan dengannya

**Keluarkan kelayakan kepada sesiapa yang mempunyai alamat e-mel.** Alirannya ialah pengeluar → kelayakan → pemegang → pengesah. `send()` menghantar ke profil, DID, atau e-mel atau telefon melalui Universal Inbox yang memberikan pautan tuntutan kepada penerima; apabila dituntut, kelayakan disimpan disulitkan di bawah DID yang dikawal pemegang. Pengeluar boleh menandakan status kelayakan tetapi tidak boleh menembusi salinan data pemegang.

**Berikan pembantu AI rekod sebenar pelajar.** Penyambung MCP di `https://mcp.learncard.ai/` membolehkan Claude (Pro atau lebih tinggi) atau ChatGPT (Plus atau lebih tinggi) membaca kelayakan pelajar dengan kebenaran, jadi tunjuk ajar boleh dibina atas apa yang telah ditunjukkan oleh orang itu — dan menyimpan ringkasan sesi semula sebagai kelayakan yang boleh disahkan. Pelajar meluluskan akses semasa menyambung dan boleh memutuskan sambungan.

**Bina dengannya daripada ejen.** `npx @learncard/cli skill install` menulis kemahiran LearnCard ke dalam projek Claude Code, Cursor atau Codex, dan dokumen menerbitkan `llms.txt`, `llms-full.txt` dan mana-mana halaman sebagai `.md`. CLI mengembalikan satu baris JSON bagi setiap arahan, menolak penulisan tanpa `--write`, dan panduan ejen tidak kabur: kekal pada `--network staging`, jangan sekali-kali bertanya, jangan sekali-kali mencetak seed.

**Gunakan bahagian [[open-source|sumber terbuka]] tanpa bahagian yang dihoskan.** Komponen dompet, SDK dan rangkaian berada dalam satu repositori MIT; platform kembarnya, LearnCloud, ialah perkhidmatan LER yang dihoskan.

## Untuk siapa ia

Pendaftar, pereka program dan pasukan [[edtech-platform|platform]] yang mahukan mikrokredensial mudah alih; pembangun yang membina tutor atau papan pemuka atas rekod pelajar; pelajar yang mahukan satu dompet merentas sekolah, kelab dan majikan.

## Nota dan kaveat

Ciri yang menghadap AI bergantung pada tahap sembang berbayar, dan penyambung hanya membaca dompet jika pelajar membenarkannya. Mengeluarkan kelayakan dalam penggunaan sebenar ialah tindakan dunia nyata: dokumen ejen menyatakan penghantaran tidak boleh ditarik balik, dan seed dalam `.env` sesuatu folder ialah seluruh kuasa pengeluar, jadi peraturan CLI yang mengutamakan staging bukan formaliti. Lencana digital mempunyai sejarah panjang penerimaan yang rendah, dan format standard menyelesaikan pengesahan, bukan sama ada sesiapa mengesahkan.

Yayasan yang sama mengendalikan LearnCloud, ScoutPass (dompet World Scouting, yang menurutnya mengeluarkan lebih daripada 70,000 lencana pada minggu pertamanya), SuperSkills! bersama LEGO Foundation, Metaversity, Skills Bridge, dan Internet of Education.

## Konsep berkaitan

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
