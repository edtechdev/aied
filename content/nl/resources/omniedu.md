---
title: "OmniEdu"
created: "2026-11-29T11:41:17-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Open K-12-basismodellen van 4B, 9B en 27B, vrijgegeven met het instructiemengsel, de datapijplijn, de fine-tuningconfiguratie en een evaluatietoolkit."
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
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**OmniEdu** is de vrijgegeven kant van [[omniedu-open-educational-foundation-models-2026|the OmniEdu paper]]: drie K-12-modellen van 4B, 9B en 27B op Qwen-backbones, gepubliceerd samen met het instructiemengsel van 69.999 voorbeelden, de zesfasige pijplijn die het produceerde, de fine-tuningconfiguratie en een evaluatietoolkit. Het artikel rapporteert wat de modellen scoren; de repository is wat een lab of een district in staat stelt ze te hosten en opnieuw te trainen.

## Wat u ermee kunt doen

Draai elk van de drie schalen zelf. BF16-gewichten beslaan samen 8,46, 17,53 en 50,96 GiB als safetensors, en de FP8-builds verkleinen de download met 37–44% (5,14, 11,09 en 28,30 GiB), waarbij een Pro-release uit november 2026 GGUF-builds voor lokale inferentie toevoegt. De repository levert een vLLM-recept voor een OpenAI-compatibel eindpunt met een context van 32.768 tokens en redeneren uitgeschakeld, omdat de training een niet-redenerend template gebruikte. Een Python-pakket `omniedu` verpakt chat, beeldinvoer, taakspecifieke onderwijsopdrachten, JSONL-batchruns en een evaluatiesuite over twaalf onderwijs- en algemene benchmarks, met scoring voor open antwoorden. Het instructiemengsel laadt van Hugging Face als `core_v6_full_system_prompted`, en `data_preparation/` plus `training/` bevatten de pijplijn en de LLaMA-Factory-configuratie achter de full-parameter [[llm-training-and-fine-tuning|fine-tuning]]-run.

## Voor wie het is

Docenten en onderzoekers die een reproduceerbare K-12-baseline willen die ze kunnen inspecteren in plaats van een API-aanroep; ontwikkelaars die een [[intelligent-tutoring|intelligent tutoring]]- of [[scaffolding|scaffolding]]-laag bouwen op gewichten die ze zelf hosten; en groepen die supervisieontwerp bestuderen, omdat elk voorbeeld in het mengsel is gelabeld naar vaardigheid en niet naar vak of bron.

## Opmerkingen en kanttekeningen

De code is Apache-2.0; de gewichten en elke dataset en benchmark van derden behouden hun eigen licenties, dus commerciële inzet vraagt een eigen beoordeling. Een kleinere FP8-download garandeert geen lager servergeheugen — Transformers kunnen de bloksgewijze FP8-gewichten bij het laden decompresseren, en daarom verwijst de repository voor dat formaat naar vLLM, terwijl de visietoren ongekwantiseerd blijft. De auteurs stellen dat [[benchmark|benchmark]]-scores geen [[learning-gains|leerwinst]] in de klas aantonen en dat uitvoer door docenten moet worden nagekeken voordat er gevolgen aan worden verbonden. Hun eigen resultaten zijn ongelijk: een propriëtair model leidt nog steeds het scaffold-winpercentage, en de diagnose van kennisstatus komt niet boven ongeveer 54% uit.
