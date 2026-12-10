---
title: "OmniEdu"
created: "2026-11-29T11:40:30-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Öppna grundmodeller för K–12 i 4B, 9B och 27B, utgivna tillsammans med instruktionsmixen, datapipelinen, finjusteringskonfigurationen och en utvärderingsverktygslåda."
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
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**OmniEdu** är den utgivna delen av [[omniedu-open-educational-foundation-models-2026|OmniEdu-artikeln]]: tre K–12-modeller i 4B, 9B och 27B på Qwen-backbones, publicerade tillsammans med instruktionsmixen på 69 999 exempel, den sexstegs-pipeline som tog fram den, finjusteringskonfigurationen och en utvärderingsverktygslåda. Artikeln redovisar vad modellerna får för resultat; repot är det som gör att ett labb eller ett skoldistrikt kan hosta dem själva och träna om dem.

## Vad du kan göra med den

Kör vilken som helst av de tre storlekarna själv. BF16-vikterna uppgår som safetensors till 8,46, 17,53 respektive 50,96 GiB, och FP8-byggena skär nedladdningen med 37–44 % (5,14, 11,09 respektive 28,30 GiB), medan en Pro-utgåva från november 2026 lägger till GGUF-byggen för lokal inferens. Repot levererar ett vLLM-recept för en OpenAI-kompatibel slutpunkt med 32 768 tokens kontextfönster och thinking avstängt, eftersom träningen använde en mall utan thinking. Ett Python-paket, `omniedu`, omsluter chatt, bildinmatning, uppgiftsspecifika undervisningsinstruktioner, JSONL-batchkörningar och en utvärderingssvit över tolv utbildnings- och allmänna benchmarkar, med poängsättning för öppna svar. Instruktionsmixen laddas från Hugging Face som `core_v6_full_system_prompted`, och `data_preparation/` plus `training/` innehåller pipelinen och LLaMA-Factory-konfigurationen bakom den fullparameters-[[llm-training-and-fine-tuning|finjustering]] som kördes.

## Vem den är för

Lärare och forskare som vill ha en reproducerbar K–12-baslinje de kan granska i stället för ett API-anrop; utvecklare som bygger ett lager för [[intelligent-tutoring|intelligent handledning]] eller [[scaffolding|stöttning]] på vikter de själva hostar; och grupper som studerar hur övervakningen är designad, eftersom varje exempel i mixen är märkt efter förmåga i stället för efter ämne eller källa.

## Anteckningar och förbehåll

Koden är Apache-2.0; vikterna och varje tredjepartsdataset och benchmark behåller sina egna licenser, så kommersiell driftsättning kräver en egen granskning. En mindre FP8-nedladdning garanterar inte lägre serveringsminne – Transformers kan dekomprimera de blockvisa FP8-vikterna vid laddning, vilket är varför repot pekar på vLLM för det formatet, och syntornet förblir okvantiserat. Författarna uppger att [[benchmark|benchmarkresultat]] inte fastställer [[learning-gains|lärandevinster]] i klassrummet och att utdata behöver granskas av lärare före användning där det får konsekvenser. Deras egna resultat är ojämna: en proprietär modell leder fortfarande vinstfrekvensen för stöttning, och diagnos av kunskapstillstånd når som högst omkring 54 %.
