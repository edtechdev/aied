---
title: "OmniEdu"
created: "2026-11-29T11:49:42-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "4B, 9B ve 27B ölçeklerinde açık K-12 temel modelleri; yönerge karışımı, veri işlem hattı, ince ayar yapılandırması ve bir değerlendirme araç setiyle birlikte yayımlandı."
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
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**OmniEdu**, [[omniedu-open-educational-foundation-models-2026|OmniEdu makalesinin]] yayımlanmış tarafı: Qwen omurgaları üzerinde 4B, 9B ve 27B'lik üç K-12 modeli, 69.999 örneklik yönerge karışımı, onu üreten altı aşamalı işlem hattı, ince ayar yapılandırması ve bir değerlendirme araç setiyle birlikte yayımlandı. Makale modellerin hangi puanları aldığını bildiriyor; depo ise bir laboratuvarın ya da bir okul bölgesinin onları barındırmasını ve yeniden eğitmesini sağlayan şey.

## Bu kaynakla neler yapılabilir

Üç ölçekten herhangi birini kendiniz çalıştırın. BF16 ağırlıkları safetensors olarak toplam 8,46, 17,53 ve 50,96 GiB tutuyor ve FP8 yapıları indirmeyi %37–44 kısaltıyor (5,14, 11,09 ve 28,30 GiB); Kasım 2026'da çıkan bir Pro sürümü yerel çıkarım için GGUF yapılarını ekliyor. Depo, eğitim düşünme özelliği olmayan bir şablonla yapıldığı için düşünme kapalıyken 32.768 belirteçlik bağlamda OpenAI uyumlu bir uç nokta için bir vLLM tarifi içeriyor. Bir `omniedu` Python paketi sohbeti, görüntü girdisini, göreve özgü öğretim yönergelerini, JSONL toplu çalıştırmalarını ve on iki eğitim ve genel karşılaştırma testine yayılan bir değerlendirme paketini sarıyor; açık uçlu yanıtlar için puanlama da var. Yönerge karışımı Hugging Face'ten `core_v6_full_system_prompted` olarak yükleniyor; `data_preparation/` ve `training/` ise tam parametreli [[llm-training-and-fine-tuning|ince ayar]] çalıştırmasının arkasındaki işlem hattını ve LLaMA-Factory yapılandırmasını barındırıyor.

## Kimler için

Bir API çağrısı yerine inceleyebilecekleri, yeniden üretilebilir bir K-12 referansı isteyen öğretim elemanları ve araştırmacılar; kendi barındırdıkları ağırlıklar üzerine bir [[intelligent-tutoring|akıllı özel öğretim]] ya da [[scaffolding|iskeleleme]] katmanı kuran geliştiriciler; ve karışımdaki her örnek derse ya da kaynağa göre değil yeteneğe göre etiketlendiği için denetim tasarımını inceleyen gruplar.

## Notlar ve uyarılar

Kod Apache-2.0; ağırlıklar ile her üçüncü taraf veri kümesi ve karşılaştırma testi kendi lisanslarını koruyor, bu yüzden ticari kullanım ayrı bir inceleme gerektiriyor. Daha küçük bir FP8 indirmesi daha düşük sunucu belleği garanti etmez — Transformers blok bazlı FP8 ağırlıklarını yükleme sırasında açabilir, deponun bu biçim için vLLM'e işaret etmesi de bu yüzden ve görüntü kulesi nicemlenmemiş kalıyor. Yazarlar [[benchmark|karşılaştırma testi]] puanlarının sınıfta [[learning-gains|öğrenme kazanımı]] ortaya koymadığını ve çıktıların sonuç doğuracak kullanımdan önce eğitimci incelemesinden geçmesi gerektiğini belirtiyor. Kendi sonuçları da dengesiz: tescilli bir model hâlâ iskeleleme kazanma oranında önde ve bilgi durumu tanısı %54 civarında tavan yapıyor.
