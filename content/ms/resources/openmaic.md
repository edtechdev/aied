---
title: "OpenMAIC"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Keluaran sumber terbuka MAIC: bilik darjah berbilang agen yang menukar sesuatu topik atau dokumen kepada slaid, kuiz, simulasi interaktif dan aktiviti berasaskan projek, disampaikan oleh guru dan rakan sekelas AI."
url: https://github.com/THU-MAIC/OpenMAIC
author: "Tsinghua University MAIC team"
resource_type: [custom app builder, developer tool, collection of tools, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-09-20"
foundations: [agentic-ai, learning-design]
pedagogy: [project-based-learning, online-teaching-and-learning]
technology: [generative-ai, llm, multimodal, conversational-ai]
assessment: [automated-question-generation]
level: [higher ed, k 12]
audience: [instructors, curriculum designers, instructional designers, learners, educational technology developers]
confidence: high
connected_resources: [deeptutor, lesson-md]
connected_videos: [openmaic-one-click-classroom]
connected_concepts: [agentic-ai, generative-ai, llm, open-source, project-based-learning, online-teaching-and-learning, personalized-learning, teacher-role, intelligent-tutoring, simulation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**OpenMAIC** ialah keluaran sumber terbuka bilik darjah berbilang agen MAIC yang diterangkan dalam [[intelligent-tutoring|kajian MAIC]]: huraikan sesuatu topik atau lampirkan bahan anda sendiri dan ia menjana satu pelajaran penuh — slaid, kuiz, simulasi HTML interaktif dan aktiviti berasaskan projek — kemudian menyampaikannya melalui guru AI dan rakan sekelas AI yang bercakap, melukis di papan putih dan mengambil bahagian dalam perbincangan. Ia ialah kod di sebalik bilik darjah yang boleh dijalankan, bukan sekadar dibaca tentangnya.

## Apa yang boleh anda lakukan dengannya

Penjanaan sekali klik menghasilkan satu pelajaran dalam beberapa minit daripada prompt atau dokumen, audio atau video yang dimuat naik. Lapisan berbilang agen menambah perbincangan bilik darjah yang boleh disertai atau dipanggil masuk oleh pelajar, perdebatan meja bulat antara persona dengan ilustrasi papan putih, dan soal jawab bebas di mana guru menjawab dengan slaid atau rajah. Sesi menyokong dek slaid, kuiz, simulasi interaktif dan PBL, serta dieksport sebagai `.pptx` yang boleh diedit atau `.html` interaktif. Versi 1.0.0 (Ogos 2026) menambah bangku kerja agen: ruang kerja berasaskan sembang yang merancang dan menyemak semula keseluruhan kursus, sesi tahan lama yang disokong pelayan yang boleh dibatalkan, disambung semula atau dikendalikan, dan 24 kemahiran terbina dalam yang merangkumi slaid, kuiz, interaktif, imej, video dan suara. Pakej `SKILL.md` membolehkan harness agen membina bilik darjah daripada aplikasi pemesejan.

## Untuk siapa ia

Pensyarah dan pasukan kursus yang mahukan bahan terjana yang masih boleh mereka edit, pereka bentuk pengajaran yang membuat prototaip aktiviti berbilang agen, dan pembangun yang memerlukan bilik darjah yang boleh dihoskan sendiri dan bukan produk berhos. Sekolah boleh menggunakannya di Vercel atau dengan Docker, dan projek ini menyediakan demo berhos di open.maic.chat.

## Nota

Berlesen MIT, dengan panduan pengguna bahasa Inggeris dan Cina serta komuniti aktif di Discord dan Feishu. Ia neutral model: anda membekalkan sekurang-kurangnya satu kunci penyedia LLM, dan komponen setempat pilihan (Lemonade untuk model setempat, FunASR untuk pengecaman pertuturan) membolehkan lebih banyak bahagian sistem dijalankan luar talian — jadi "percuma" merujuk kepada perisian, bukan bil inferens. Kertas di sebaliknya terbit dalam *Journal of Computer Science and Technology* (2026, DOI 10.1007/s11390-025-6000-0), dan repositori itu mempunyai lebih 38,000 bintang menjelang September 2026.
