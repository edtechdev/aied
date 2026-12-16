---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "ES-LLMs özel ders mimarisi için MIT lisanslı yeniden üretilebilirlik araç seti: pedagojik kurallar, 24 senaryolu güvenlik kıyaslaması, sentetik öğrenci simülatörü, değerlendirme rubrikleri ve çoklu LLM hakemi."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**ES-LLMs Research Toolkit**, [[pedagogy|pedagojik]] kararları bir yanıtın ifadesinden ayıran [[intelligent-tutoring|akıllı özel ders]] mimarisi için resmî yeniden üretilebilirlik deposudur; bu mimari [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]]'da betimlenmiştir. Kod MIT lisanslı ve dağıtılabilir bir öğreticiden çok bir araştırma araç seti olarak düzenlenmiş: kural tabanlı orkestratörü ve uzmanlaşmış ajanları, 24 senaryolu [[pedagogical-safety|pedagojik güvenlik]] kıyaslamasını, dört sentetik öğrenci arketipli bir Monte Carlo [[simulation|simülatörünü]], yedi boyutlu rubriğe sahip çoklu LLM hakemini ve makalede kullanılan insan değerlendirme materyallerini içeriyor.

## Bu kaynakla neler yapılabilir

`benchmark` klasörü, ipucu suiistimali ve konu dışı dikkat dağıtma vakaları dahil 24 senaryolu güvenlik setini JSON olarak barındırır. `simulator`, BKT parametrelerinden büyük partiler halinde sentetik öğrenci oturumları çalıştırır. `evaluator`, hakem istemlerini ve diyalog günlüklerini altı öncü modelle puanlayan bir betiği içerir; `metrics` ise ipucu verimliliğini ve kısıtlara uyumu hesaplar. `evaluation` klasöründe insan rubriği, `examples` klasöründe ise anonimleştirilmiş uzman puanları ve simülasyon çıktısı var. Bir Colab not defteri hattı gösteriyor ve herkese açık bir sandbox depodan bağlantılanıyor.

## Kimler için

Makalenin karşılaştırmalarını yeniden üretmek ya da bunlara itiraz etmek isteyen araştırmacılar ve kısıt ağırlıklı bir [[llm|LLM]] öğretici kuran, tek bir işleme adımı olan deterministik bir orkestratörün işlenmiş örneğini isteyen geliştiriciler. Öğretim tasarımcıları kuralları ve [[rubrics|rubrikleri]] okuyarak denetlenebilir bir [[agentic-ai|çok ajanlı]] özel ders politikasının neye benzediğini görebilir, ancak depo derse hazır bir uygulama değil.

## Notlar ve uyarılar

Araç seti bir araştırma prototipi, bir LMS entegrasyonu ya da barındırılan bir özel ders hizmeti değil. Çalıştırmak Python ve LLM hakemi ile işleyici için sağlayıcı API anahtarları gerektirir; MIT lisansı kodu kapsar, model kullanımını kapsamaz. Sandbox ve değerlendirme verileri yazarların kendi sürümü ve depo, 27 Kasım 2026'da kontrol edildiğinde etiketli sürüm içermiyordu ve iki yıldızı vardı; bu yüzden ona bakımlı bir ürün değil, erken bir yeniden üretilebilirlik paketi olarak bakın. Kıyaslama ve rubrikler bu makalenin pedagojik kurallarını kodlar; bunları başka bir öğreticiyi yargılamak için kullanmak, bu kuralların doğru standart olduğunu varsayar; ayrı bir değerlendirmenin sınaması gereken soru tam da budur.

## Bağlı kavramlar

[[intelligent-tutoring|Akıllı özel öğretim]], [[llm|büyük dil modelleri]], [[agentic-ai|etkenik YZ]], [[knowledge-tracing|bilgi i̇zleme]], [[assessment|değerlendirme]], [[explainable-ai|açıklanabilir YZ]]
