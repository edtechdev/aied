---
title: "OmniEdu"
created: "2026-11-29T11:41:17-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Åbne K-12-grundmodeller på 4B, 9B og 27B, udgivet sammen med instruktionsblandingen, datapipelinen, finjusteringskonfigurationen og et evalueringsværktøjssæt."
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
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**OmniEdu** er den udgivne side af [[omniedu-open-educational-foundation-models-2026|OmniEdu-artiklen]]: tre K-12-modeller på 4B, 9B og 27B på Qwen-backbones, offentliggjort sammen med instruktionsblandingen på 69.999 eksempler, den sekstrins pipeline, der producerede den, finjusteringskonfigurationen og et evalueringsværktøjssæt. Artiklen rapporterer, hvad modellerne scorer; repositoriet er det, der gør det muligt for et laboratorium eller et skoledistrikt at hoste dem og træne dem igen.

## Hvad du kan gøre med det

Du kan selv køre hvilken som helst af de tre størrelser. BF16-vægte udgør i alt 8,46, 17,53 og 50,96 GiB som safetensors, og FP8-builds skærer downloadet med 37–44 % (5,14, 11,09 og 28,30 GiB), mens en Pro-udgivelse fra november 2026 tilføjer GGUF-builds til lokal inferens. Repositoriet leverer en vLLM-opskrift til et OpenAI-kompatibelt endepunkt med en kontekst på 32.768 tokens og thinking deaktiveret, da træningen brugte en ikke-tænkende skabelon. En Python-pakke `omniedu` omslutter chat, billedinput, opgavespecifikke undervisningsinstruktioner, JSONL-batchkørsler og en evalueringssuite, der spænder over tolv pædagogiske og generelle benchmarks, med scoring af åbne svar. Instruktionsblandingen indlæses fra Hugging Face som `core_v6_full_system_prompted`, og `data_preparation/` plus `training/` rummer pipelinen og LLaMA-Factory-konfigurationen bag [[llm-training-and-fine-tuning|finjusteringskørslen]] med fulde parametre.

## Hvem den er for

Undervisere og forskere, der vil have en reproducerbar K-12-baseline, de kan inspicere, frem for et API-kald; udviklere, der bygger et [[intelligent-tutoring|intelligent vejledningslag]] eller et [[scaffolding|stilladseringslag]] oven på vægte, de selv hoster; og grupper, der studerer supervisionsdesign, eftersom hvert eksempel i blandingen er mærket efter kompetence frem for efter fag eller kilde.

## Noter og forbehold

Koden er Apache-2.0; vægtene og hvert tredjepartsdatasæt og hvert benchmark beholder deres egne licenser, så kommerciel udrulning kræver sin egen gennemgang. Et mindre FP8-download garanterer ikke lavere hukommelsesforbrug ved servering — Transformers kan dekomprimere de blokvise FP8-vægte ved indlæsning, hvilket er grunden til, at repositoriet peger på vLLM til det format, og vision-tårnet forbliver ikke-kvantiseret. Forfatterne oplyser, at [[benchmark|benchmark]]-scorer ikke godtgør [[learning-gains|læringseffekter]] i klasseværelset, og at output kræver underviserens gennemgang før brug med konsekvenser. Deres egne resultater er ujævne: en proprietær model fører stadig på vinderraten for stilladsering, og diagnose af vidensstatus topper nær 54 %.
