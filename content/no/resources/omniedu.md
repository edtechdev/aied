---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Åpne grunnmodeller for K–12 på 4B, 9B og 27B, utgitt sammen med instruksjonsmiksen, datapipelinen, finjusteringsoppsettet og et verktøysett for evaluering."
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
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**OmniEdu** er den utgitte siden av [[omniedu-open-educational-foundation-models-2026|OmniEdu-artikkelen]]: tre K–12-modeller på 4B, 9B og 27B på Qwen-grunnstammer, publisert sammen med instruksjonsmiksen på 69 999 eksempler, den sekstrinns pipelinen som produserte den, finjusteringsoppsettet og et verktøysett for evaluering. Artikkelen rapporterer hva modellene skårer; repoet er det som lar et laboratorium eller et skoledistrikt drifte dem selv og trene dem på nytt.

## Hva du kan bruke den til

Du kan kjøre hvilken som helst av de tre skalaene selv. BF16-vektene utgjør til sammen 8,46, 17,53 og 50,96 GiB som safetensors, og FP8-byggene kutter nedlastingen med 37–44 % (5,14, 11,09 og 28,30 GiB), mens en Pro-utgivelse i november 2026 legger til GGUF-bygg for lokal inferens. Repoet leverer en vLLM-oppskrift for et OpenAI-kompatibelt endepunkt med 32 768 tokens kontekstvindu og tenkning slått av, siden treningen brukte en mal uten tenkning. En Python-pakke, `omniedu`, omslutter chat, bildeinndata, oppgavespesifikke undervisningsinstrukser, JSONL-batkjøringer og en evalueringspakke som spenner over tolv pedagogiske og generelle benchmarker, med poengsetting for åpne svar. Instruksjonsmiksen lastes fra Hugging Face som `core_v6_full_system_prompted`, og `data_preparation/` og `training/` inneholder pipelinen og LLaMA-Factory-oppsettet bak fullparameter-[[llm-training-and-fine-tuning|finjusteringen]].

## Hvem den er for

Undervisere og forskere som vil ha en reproduserbar K–12-baseline de kan inspisere selv, i stedet for et API-kall; utviklere som bygger et [[intelligent-tutoring|intelligent veiledningslag]] eller et [[scaffolding|støttelag]] på vekter de drifter selv; og grupper som studerer utformingen av veiledningssignalet, siden hvert eksempel i miksen er merket etter ferdighet snarere enn etter fag eller kilde.

## Merknader og forbehold

Koden er Apache-2.0; vektene og hvert tredjeparts datasett og hver tredjeparts benchmark beholder sine egne lisenser, så kommersiell bruk krever egen gjennomgang. En mindre FP8-nedlasting garanterer ikke lavere minnebruk ved servering — Transformers kan dekomprimere de blokkvise FP8-vektene ved lasting, og derfor peker repoet på vLLM for det formatet, mens visjonstårnet forblir ukvantisert. Forfatterne oppgir at [[benchmark|benchmarker]] ikke etablerer [[learning-gains|læringsgevinster]] i klasserommet, og at resultatene må gjennomgås av en underviser før de brukes med konsekvenser. Deres egne resultater er ujevne: en proprietær modell leder fortsatt på seiersraten for støtteoppgaver, og diagnostisering av kunnskapstilstand når bare opp mot 54 %.
