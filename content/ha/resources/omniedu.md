---
title: "OmniEdu"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/omniedu"
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Buɗaɗɗen samfuran tushe na K–12 a 4B, 9B da 27B, waɗanda aka saki tare da cakudar umarni, tsarin sarrafa bayanai, saitin daidaita samfuri da kayan aikin kimantawa."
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
    date: "2026-12-04"
    agent: hermes-agent
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

**OmniEdu** shi ne ɓangaren da aka saki na [[omniedu-open-educational-foundation-models-2026|takardar OmniEdu]]: samfuran K–12 guda uku a 4B, 9B da 27B a kan tushen Qwen, waɗanda aka wallafa tare da cakudar umarni mai misalai 69,999, tsarin matakai shida da ya samar da ita, saitin daidaita samfuri da kayan aikin kimantawa. Takardar tana bayar da rahoton abin da samfuran suka ci; ajiyar ita ce ke ba dakin gwaji ko gunduma damar ɗaukar bakuncinsu da sake horar da su.

## Abin da za ka iya yi da shi

Ka gudanar da kowane ɗaya daga cikin girman samfuri uku da kanka. Nauyin BF16 suna jimillar 8.46, 17.53 da 50.96 GiB a matsayin safetensors, kuma gine-ginen FP8 suna rage saukarwa da 37–44% (5.14, 11.09 da 28.30 GiB), tare da sakin Pro na Nuwamba 2026 wanda ya ƙara gine-ginen GGUF don inference na gida. Ajiyar tana ɗauke da girke-girken vLLM don ƙarshen wuri mai jituwa da OpenAI a mahallin token 32,768 tare da kashe tunani, tunda horo ya yi amfani da samfuri marar tunani. Kunshin Python `omniedu` yana naɗewa da hira, shigar da hoto, umarnin koyarwa na takamaiman aiki, gudanar da JSONL a rukuni da rukunin kimantawa wanda ya shafi maʼaunan gwaji na ilimi da na gama gari guda goma sha biyu, tare da ba da maki don amsoshi buɗaɗɗu. Cakudar umarni tana lodawa daga Hugging Face a matsayin `core_v6_full_system_prompted`, kuma `data_preparation/` da `training/` suna ɗauke da tsarin da saitin LLaMA-Factory da ke bayan gudanarwar [[llm-training-and-fine-tuning|daidaita samfuri]] mai cikakken siga.

## Ga wa aka yi shi

Malamai da masu bincike waɗanda suke son maʼaunin tushe na K–12 mai iya sakewa wanda za su iya dubawa maimakon kiran API; masu ƙirƙira da ke gina [[intelligent-tutoring|koyarwar AI]] ko [[scaffolding|tallafin koyo]] a kan nauyin da suka ɗauki bakuncinsa da kansu; da ƙungiyoyin da ke nazarin ƙirar kulawa, tunda kowane misali a cikin cakudar an yi masa lakabi bisa iyawa maimakon bisa darasi ko tushe.

## Bayanai da gargadi

Lambar tana ƙarƙashin Apache-2.0; nauyin da kowane rukunin bayanai da maʼaunin gwaji na ɓangare na uku suna riƙe da nasu lasisi, don haka turawa zuwa kasuwanci na buƙatar nata bita. Ƙaramin saukarwar FP8 ba ya tabbatar da ƙaramin ƙwaƙwalwar hidima — Transformers na iya buɗe nauyin FP8 na block-wise a lokacin loda, wanda shi ne dalilin da ajiyar ta nuna vLLM don wannan tsari, kuma hasumiyar gani ta kasance ba a ƙididdige ta ba. Marubuta sun bayyana cewa makin [[benchmark|maʼaunin gwaji]] ba ya tabbatar da [[learning-gains|ribar koyo]] a aji kuma fitarwa na buƙatar bitar malami kafin amfani mai sakamako. Nasu sakamakon ba daidai ba ne: samfurin mallakar wani har yanzu yana kan gaba a ƙimar nasarar tallafi, kuma gano yanayin ilimi ya tsaya kusa da 54%.
