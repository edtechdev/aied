---
title: "OmniEdu"
created: "2026-11-29T11:40:29-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Model dasar K–12 terbuka pada 4B, 9B dan 27B, dirilis bersama campuran instruksi, pipeline data, konfigurasi penyetelan halus dan perangkat evaluasi."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Terjemahan mesin otomatis halaman berbahasa Inggris ini, yang belum ditinjau oleh penutur asli.*

**OmniEdu** adalah sisi rilis dari [[omniedu-open-educational-foundation-models-2026|makalah OmniEdu]]: tiga model K–12 pada 4B, 9B dan 27B di atas tulang punggung Qwen, diterbitkan bersama campuran instruksi 69,999 contoh, pipeline enam tahap yang menghasilkannya, konfigurasi penyetelan halus dan perangkat evaluasi. Makalahnya melaporkan skor yang dicapai model; repositorinya adalah yang memungkinkan sebuah laboratorium atau distrik menghosting dan melatih ulang model tersebut.

## Apa yang dapat Anda lakukan dengannya

Jalankan sendiri salah satu dari ketiga skala. Bobot BF16 berjumlah total 8.46, 17.53 dan 50.96 GiB dalam bentuk safetensors, dan build FP8 memangkas unduhan sebesar 37–44% (5.14, 11.09 dan 28.30 GiB), dengan rilis Pro November 2026 yang menambahkan build GGUF untuk inferensi lokal. Repositori ini menyertakan resep vLLM untuk endpoint yang kompatibel dengan OpenAI pada konteks 32,768 token dengan thinking dinonaktifkan, karena pelatihan menggunakan templat non-thinking. Paket Python `omniedu` membungkus percakapan, input gambar, instruksi pengajaran khusus tugas, eksekusi batch JSONL dan rangkaian evaluasi yang mencakup dua belas tolok ukur pendidikan dan umum, dengan penilaian untuk jawaban terbuka. Campuran instruksi dimuat dari Hugging Face sebagai `core_v6_full_system_prompted`, dan `data_preparation/` serta `training/` menyimpan pipeline dan konfigurasi LLaMA-Factory di balik proses [[llm-training-and-fine-tuning|penyetelan halus]] parameter penuh.

## Untuk siapa

Pengajar dan peneliti yang menginginkan baseline K–12 yang dapat direproduksi dan dapat mereka periksa sendiri alih-alih panggilan API; pengembang yang membangun lapisan [[intelligent-tutoring|tutoring cerdas]] atau [[scaffolding|perancah]] di atas bobot yang mereka hosting sendiri; dan kelompok yang mempelajari desain supervisi, karena setiap contoh dalam campuran diberi label berdasarkan kemampuan alih-alih berdasarkan mata pelajaran atau sumber.

## Catatan dan peringatan

Kodenya berlisensi Apache-2.0; bobot serta setiap dataset dan tolok ukur pihak ketiga mempertahankan lisensinya masing-masing, sehingga penerapan komersial memerlukan tinjauan tersendiri. Unduhan FP8 yang lebih kecil tidak menjamin memori penyajian yang lebih rendah — Transformers dapat mendekompresi bobot FP8 blok demi blok saat memuat, itulah sebabnya repositori menunjuk ke vLLM untuk format itu, dan menara visi tetap tidak terkuantisasi. Para penulis menyatakan bahwa skor [[benchmark|tolok ukur]] tidak membuktikan [[learning-gains|perolehan belajar]] di kelas dan bahwa keluarannya perlu ditinjau pendidik sebelum digunakan secara berkonsekuensi. Hasil mereka sendiri tidak merata: model proprietary masih memimpin tingkat kemenangan perancah, dan diagnosis keadaan pengetahuan berhenti di sekitar 54%.
