---
title: "ES-LLMs Research Toolkit"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Ang MIT-licensed na reproducibility toolkit para sa ES-LLMs tutoring architecture: mga pedagogical rule, isang 24-scenario na safety benchmark, isang simulator ng synthetic na mag-aaral, mga rubrik sa ebalwasyon, at isang multi-LLM judge."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
translation_of: "resources/es-llms-toolkit"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**ES-LLMs Research Toolkit** ang opisyal na reproducibility repository para sa [[intelligent-tutoring|intelligent tutoring]] architecture na inilarawan sa [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], na naghihiwalay ng mga [[pedagogy|pedagogical]] na desisyon mula sa pananalita ng isang sagot. MIT-licensed ang code at inayos bilang research toolkit kaysa isang maipapatupad na tutor: naglalaman ito ng rule-based orchestrator at mga specialized agent, isang 24-scenario na [[pedagogical-safety|pedagogical safety]] benchmark, isang Monte Carlo [[simulation|simulator]] na may apat na synthetic na archetype ng mag-aaral, isang multi-LLM judge na may pitong-dimensyon na rubrik, at ang mga materyal sa ebalwasyon ng tao na ginamit sa papel.

## Ano ang magagawa mo rito

Taglay ng `benchmark` folder ang 24-scenario na safety set, kabilang ang mga kaso ng hint abuse at off-topic na distraction, bilang JSON. Ang `simulator` ay nagpapatakbo ng malalaking batch ng synthetic na sesyon ng mag-aaral mula sa mga parameter ng BKT. Taglay ng `evaluator` ang mga judge prompt at isang script sa pagmamarka ng dialogue log gamit ang anim na frontier model, samantalang kinukuwenta ng `metrics` ang hint efficiency at constraint adherence. May human rubric ang `evaluation` folder, at may kasamang anonymized na iskor ng eksperto at output ng simulation ang `examples` folder. May Colab notebook na nagpapakita ng pipeline, at may pampublikong sandbox na naka-link mula sa repository.

## Para kanino ito

Mga mananaliksik na nagnanais i-reproduce o hamunin ang mga paghahambing sa papel, at mga developer na gumagawa ng isang [[llm|LLM]] tutor na mabigat sa constraint at nagnanais ng halimbawang nagawa na ng isang deterministic orchestrator na may isang hakbang sa pag-render. Maaaring basahin ng mga instructional designer ang mga rule at [[rubrics|rubrik]] upang makita kung ano ang hitsura ng isang auditable na [[agentic-ai|multi-agent]] tutoring policy, ngunit ang repository ay hindi isang aplikasyong handa na sa kurso.

## Mga tala at pag-iingat

Ang toolkit ay isang research prototype, hindi isang LMS integration o isang hosted na serbisyo ng tutoring. Ang pagpapatakbo nito ay nangangailangan ng Python at, para sa LLM judge at renderer, ng mga API key ng provider; sinasaklaw ng MIT license ang code, hindi ang paggamit ng modelo. Ang sandbox at evaluation data ay sariling release ng mga may-akda, at walang naka-tag na release at dalawang star ang repository nang suriin noong 27 Nobyembre 2026, kaya ituring ito bilang maagang reproducibility package kaysa isang pinapanatiling produkto. Isinasabuhay ng benchmark at mga rubrik ang mga pedagogical rule ng papel na ito; ang paggamit ng mga ito upang hatulan ang ibang tutor ay nagpapalagay na ang mga tuntuning iyon ang tamang pamantayan, na siya mismong tanong na dapat subukan ng isang hiwalay na ebalwasyon.

## Mga kaugnay na konsepto

[[intelligent-tutoring]], [[llm]], [[agentic-ai]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
