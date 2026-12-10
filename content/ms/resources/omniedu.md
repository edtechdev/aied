---
title: "OmniEdu"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/omniedu"
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Model asas K–12 terbuka pada 4B, 9B dan 27B, dikeluarkan bersama campuran arahan, saluran data, konfigurasi penalaan halus dan kit alat penilaian."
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
connected_videos: [omniedu-explained]
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**OmniEdu** ialah sisi terbitan [[omniedu-open-educational-foundation-models-2026|kertas OmniEdu]]: tiga model K–12 pada 4B, 9B dan 27B atas tulang belakang Qwen, diterbitkan bersama campuran arahan 69,999 contoh, saluran enam peringkat yang menghasilkannya, konfigurasi penalaan halus dan kit alat penilaian. Kertas itu melaporkan skor model; repositori itu ialah apa yang membolehkan sesebuah makmal atau daerah mengehos dan melatih semula model tersebut.

## Apa yang boleh anda lakukan dengannya

Jalankan mana-mana daripada tiga skala itu sendiri. Pemberat BF16 berjumlah 8.46, 17.53 dan 50.96 GiB sebagai safetensors, dan binaan FP8 memotong muat turun sebanyak 37–44% (5.14, 11.09 dan 28.30 GiB), dengan keluaran Pro November 2026 menambah binaan GGUF untuk inferens tempatan. Repositori menyertakan resipi vLLM untuk titik akhir serasi OpenAI pada konteks 32,768 token dengan pemikiran dimatikan, kerana latihan menggunakan templat bukan pemikiran. Pakej Python `omniedu` membalut sembang, input imej, arahan pengajaran khusus tugas, larian kelompok JSONL dan suite penilaian yang merentas dua belas penanda aras pendidikan dan umum, dengan pemarkahan untuk jawapan terbuka. Campuran arahan dimuatkan daripada Hugging Face sebagai `core_v6_full_system_prompted`, dan `data_preparation/` serta `training/` menyimpan saluran dan konfigurasi LLaMA-Factory di sebalik larian [[llm-training-and-fine-tuning|penalaan halus]] parameter penuh.

## Untuk siapa

Pensyarah dan penyelidik yang mahukan garis dasar K–12 yang boleh dihasilkan semula dan boleh mereka periksa dan bukannya panggilan API; pembangun yang membina lapisan [[intelligent-tutoring|tunjuk ajar pintar]] atau [[scaffolding|perancah]] pada pemberat yang mereka hos sendiri; dan kumpulan yang mengkaji reka bentuk penyeliaan, kerana setiap contoh dalam campuran dilabel mengikut keupayaan dan bukannya mengikut subjek atau sumber.

## Nota dan kaveat

Kod ialah Apache-2.0; pemberat dan setiap set data serta penanda aras pihak ketiga mengekalkan lesen mereka sendiri, jadi penggunaan komersial memerlukan semakan sendiri. Muat turun FP8 yang lebih kecil tidak menjamin memori penyajian yang lebih rendah — Transformers mungkin menyahmampat pemberat FP8 blok demi blok semasa muat, sebab itulah repositori menunjuk kepada vLLM untuk format itu, dan menara penglihatan kekal tidak dikuantisasi. Pengarang menyatakan bahawa skor [[benchmark|penanda aras]] tidak menetapkan [[learning-gains|keuntungan pembelajaran]] bilik darjah dan output memerlukan semakan pendidik sebelum penggunaan yang berakibat. Keputusan mereka sendiri tidak sekata: model proprietari masih mendahului kadar kemenangan perancah, dan diagnosis keadaan pengetahuan memuncak hampir 54%.
