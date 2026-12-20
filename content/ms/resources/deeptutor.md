---
title: "DeepTutor"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/deeptutor"
source_updated: "2026-09-20T17:30:00-04:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Keluaran sumber terbuka bagi rangka kerja tutoran agenik DeepTutor: satu ruang kerja untuk tutoran, penjanaan soalan, latihan penguasaan, penyelidikan dan visualisasi, dengan memori pelajar yang boleh diperiksa."
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
connected_videos: [deeptutor-ollama-lifelong-tutoring]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**DeepTutor** ialah pelaksanaan sumber terbuka bagi rangka kerja tutoran yang dinilai dalam [[intelligent-tutoring|kajian DeepTutor]], dan ia telah berkembang jauh melepasi skop kertas itu menjadi ruang kerja pembelajaran asli agen yang umum. Tutoran, penyelesaian masalah, penjanaan kuiz, latihan penguasaan, penyelidikan dan visualisasi berkongsi satu masa jalan keupayaan dan satu konteks sesi, jadi profil pelajar yang dibina semasa menyelesaikan masalah menentukan penjelasan dan item latihan yang menyusul.

## Apa yang boleh anda lakukan dengannya

Sepuluh mod — Chat, Ask Questions, Quiz, Research, Visualize, Solve, Course Study, Mastery Path, Immersive Reading dan Immersive Watching — berjalan pada masa jalan yang sama, menggunakan pangkalan pengetahuan, buku, draf, buku nota, bank soalan dan persona yang boleh diguna semula. Perolehan semula sengaja berbilang enjin: pustaka RAG berversi atas LlamaIndex, PageIndex, GraphRAG, LightRAG atau pelayan LightRAG jauh, serta pangkalan WeKnora yang dihoskan sendiri, pustaka Tencent IMA atau MarginNote, atau peti besi Obsidian yang dipautkan. Memori boleh diperiksa dan bukan legap: jejak L1, ringkasan permukaan L2 dan sintesis L3 kelihatan dan boleh diedit, dengan Graf Memori yang memautkan setiap ringkasan kepada bukti di belakangnya. Binari `deeptutor` menyediakan REPL terminal dan menstrim NDJSON untuk mana-mana agen yang mahu memandunya sebagai alat, dan komuniti EduHub mengedarkan kemahiran yang boleh dipasang.

## Untuk siapa ia

Pensyarah dan penyelidik pengajian tinggi yang mahukan versi boleh guna bagi rangka kerja yang dilaporkan dalam kertas itu, pembangun yang membina atas masa jalan yang boleh dipasang pemalam, dan pelajar kendiri yang sanggup menjalankan instans sendiri. Dokumentasi terletak di deeptutor.info.

## Nota

Berlesen Apache 2.0, pada versi 1.6.9 setakat September 2026 dengan kira-kira 40,000 bintang GitHub. Penilaian yang diterbitkan di belakangnya — peningkatan purata 10.8% pada metrik peribadi berbanding garis dasar yang kukuh dan 29.4% penaakulan agenik umum yang lebih kukuh merentas lima model teras, pada penanda aras TutorBench — diringkaskan pada [[zhao-deeptutor-agentic-personalized-tutoring-2026|halaman artikel]], yang batasannya juga terpakai di sini. Seperti mana-mana timbunan AI sumber terbuka, anda membekalkan kunci penyedia model, dan penggunaan desktop atau pelayan memerlukan Python 3.11 dan Node.
