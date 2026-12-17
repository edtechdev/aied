---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Sada nástrojov na reprodukovateľnosť s licenciou MIT pre architektúru doučovania ES-LLMs: pedagogické pravidlá, bezpečnostný benchmark s 24 scenármi, simulátor syntetických študentov, rubriky hodnotenia a sudca s viacerými LLM."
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
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**ES-LLMs Research Toolkit** je oficiálny reprodukovateľný repozitár pre architektúru [[intelligent-tutoring|inteligentného doučovania]] opísanú v [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], ktorá oddeľuje [[pedagogy|pedagogické]] rozhodnutia od formulácie odpovede. Kód má licenciu MIT a je usporiadaný ako výskumná sada nástrojov, nie ako nasaditeľný tútor: obsahuje orchestrátor založený na pravidlách a špecializovaných agentov, benchmark [[pedagogical-safety|pedagogickej bezpečnosti]] s 24 scenármi, [[simulation|simulátor]] Monte Carlo so štyrmi syntetickými archetypmi študentov, sudcu s viacerými LLM so sedemdimenzionálnou rubrikou a materiály ľudského hodnotenia použité v článku.

## Čo s ním môžete robiť

Priečinok `benchmark` obsahuje 24-scenárovú sadu bezpečnosti vrátane prípadov zneužitia nápovedy a odvedenia mimo témy, vo formáte JSON. `simulator` spúšťa veľké dávky syntetických študentských relácií z parametrov BKT. `evaluator` obsahuje prompty sudcu a skript na skórovanie záznamov dialógu šiestimi špičkovými modelmi, zatiaľ čo `metrics` počíta efektívnosť nápovedy a dodržiavanie obmedzení. Priečinok `evaluation` má ľudskú rubriku a priečinok `examples` obsahuje anonymizované expertné skóre a výstup simulácie. Notebook Colab demonštruje pipeline a verejný sandbox je prelinkovaný z repozitára.

## Pre koho je určený

Výskumníci, ktorí chcú reprodukovať alebo spochybniť porovnania z článku, a vývojári, ktorí stavajú [[llm|LLM]] tútora s množstvom obmedzení a chcú spracovaný príklad deterministického orchestrátora s jediným krokom vykreslenia. Dizajnéri učenia môžu čítať pravidlá a [[rubrics|rubriky]], aby videli, ako vyzerá auditovateľná [[agentic-ai|multiagentná]] politika doučovania, ale repozitár nie je aplikácia pripravená na kurz.

## Poznámky a upozornenia

Sada nástrojov je výskumný prototyp, nie integrácia s LMS ani hostovaná doučovacia služba. Na spustenie potrebuje Python a pre sudcu LLM a vykresľovač kľúče API poskytovateľa; licencia MIT pokrýva kód, nie používanie modelov. Sandbox a hodnotiace dáta sú vlastným vydaním autorov a repozitár nemal žiadne otagované vydania a mal dve hviezdy pri kontrole 27. novembra 2026, takže ho berte ako raný balík reprodukovateľnosti, nie ako udržiavaný produkt. Benchmark a rubriky kódujú pedagogické pravidlá tohto článku; ich použitie na posúdenie iného tútora predpokladá, že tieto pravidlá sú správnym štandardom, čo je presne otázka, ktorú má otestovať samostatné hodnotenie.

## Prepojené pojmy

[[intelligent-tutoring]], [[llm]], [[agentic-ai|agentická AI]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
