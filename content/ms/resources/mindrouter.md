---
title: "MindRouter"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/mindrouter"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Gerbang inferens Apache-2.0 daripada University of Idaho yang meletakkan kluster kampus nod GPU vLLM dan Ollama di belakang satu API serasi OpenAI, sambil menambah penjadualan perkongsian adil, kuota token setiap pengguna, SSO, pengelogan audit dan pemantauan GPU serta tenaga secara langsung."
url: https://github.com/ui-insight/MindRouter
source_code: https://github.com/ui-insight/MindRouter
author: "University of Idaho (ui-insight)"
resource_type: [developer tool, agent skill]
access: [free]
license: "Apache-2.0"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed]
connected_resources: [amplify-genai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [llm, open-source, edtech-platform]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Kebanyakan perbincangan AI kampus bermula dengan model mana yang hendak dibeli dan berhenti sebelum soalan yang lebih sukar: di mana ia berjalan, siapa yang menyukatnya, dan siapa yang boleh melihat log. MindRouter ialah jawapan kepada soalan kedua itu. Ia ialah gerbang yang dihoskan sendiri yang duduk di hadapan kluster heterogen pelayan [[llm|LLM]] (nod vLLM dan Ollama pada GPU milik institusi) dan mendedahkan satu API yang bertutur dialek OpenAI, Anthropic dan Ollama, menterjemah antaranya supaya kod klien sedia ada terus berfungsi.

## Apa yang boleh anda lakukan dengannya

Halakan alat ke gerbang dan bukannya ke titik akhir vendor. Di belakangnya, MindRouter mengendalikan bahagian yang diperlukan oleh penggunaan bersama: penjadualan perkongsian adil dengan weighted deficit round robin, kuota token dan permintaan setiap pengguna, akses berasaskan peranan dengan SSO pilihan melalui Azure AD/Entra, Google, mana-mana penyedia OIDC atau SAML 2.0, dan pengelogan audit penuh bagi prompt, respons dan artifak. Ejen sampingan GPU melaporkan penggunaan, memori, suhu dan kuasa setiap nod, supaya [[administrator|pentadbir]] dapat melihat kos tenaga setiap permintaan dan mengalirkan keluar backend dengan baik apabila penyelenggaraan tiba. Ia meliputi lebih daripada sembang: embeddings, penglihatan, penjanaan imej dan video, [[speech-and-voice-technologies|teks-ke-ucapan]] dan ucapan-ke-teks, serta OCR dokumen. Ia juga menyertakan pelayan MCP dan kemahiran agen untuk pembantu pengekodan.

Hujah untuk sebuah kolej ialah yang dinamakan oleh projek itu: [[institutional-ai-infrastructure|kedaulatan AI institusi]]. Prompt dan dokumen kekal pada infrastruktur yang dikendalikan institusi dan bukannya melalui awan pihak ketiga, yang lebih mudah dipertahankan kepada senat fakulti atau pejabat [[privacy|privasi]] daripada perjanjian pemprosesan data dengan vendor. Sama ada hujah itu bertahan bergantung kepada sama ada institusi mempunyai GPU, kuasa dan kakitangan. Gerbang itu menjadikan pengehosan tempatan terurus, bukan murah.

## Untuk siapa

Kumpulan pengkomputeran penyelidikan dan IT pusat dengan kapasiti GPU sedia ada, pusat pengajaran dan pembelajaran yang mahukan satu tempat untuk menyukat penggunaan fakulti dan pelajar, serta pentadbir yang menimbang platform perusahaan terhos berbanding menjalankan inferens sendiri. Ia ialah penggunaan Docker Compose dengan konfigurasi SSO yang didokumenkan dan penjenamaan tersuai, dan ia diselenggara di University of Idaho, tempat pengarang membentangkannya di PEARC '26; projek itu mempunyai 22 bintang dan 3 fork setakat November 2026.

## Nota dan kaveat

Percuma dan [[open-source|sumber terbuka]] di bawah Apache-2.0, tetapi kosnya berpindah dan bukannya hilang: perkakasan, elektrik, dan masa kakitangan untuk menjalankan kluster. Perisian ini masih muda mengikut piawaian infrastruktur, dengan tiga penyumbang, satu institusi asal dan keluaran bernombor dalam ratusan tag, jadi sesebuah kolej patut mengujinya secara rintis di sisi perkhidmatan sedia ada dan bukannya sebagai satu-satunya laluan kepada model. Penilaian terbitan tentang tingkah laku penjadualan dan kuota di bawah beban kampus sebenar tiada dalam repositori; kertas PEARC ialah tempat untuk mencari akaun pengarang sendiri.
