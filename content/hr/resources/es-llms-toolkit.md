---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Alatni paket pod licencom MIT za reproducibilnost arhitekture poučavanja ES-LLMs: pedagoška pravila, benchmark sigurnosti s 24 scenarija, simulator sintetičkih studenata, rubrike za vrednovanje i sudac s više LLM-ova."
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
translation_note: "*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**ES-LLMs Research Toolkit** službeni je repozitorij za reproducibilnost arhitekture [[intelligent-tutoring|inteligentnog poučavanja]] opisane u [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], koja [[pedagogy|pedagoške]] odluke odvaja od formulacije odgovora. Kod je pod licencom MIT i ustrojen kao istraživački alatni paket, a ne kao tutor za primjenu: sadrži orkestrator utemeljen na pravilima i specijalizirane agente, benchmark [[pedagogical-safety|pedagoške sigurnosti]] s 24 scenarija, Monte Carlo [[simulation|simulator]] s četiri sintetička arhetipa studenata, suca koji rabi više LLM-ova, s rubrikom od sedam dimenzija te materijale za ljudsko vrednovanje rabljene u radu.

## Što možete raditi s tim

Mapa `benchmark` sadrži skup od 24 scenarija sigurnosti, uključujući slučajeve zlouporabe savjeta i skretanja s teme, u JSON-u. `simulator` pokreće velike serije sintetičkih studentskih sesija iz BKT parametara. `evaluator` sadrži poticaje za suca i skriptu za ocjenjivanje zapisa razgovora sa šest vrhunskih modela, dok `metrics` računa učinkovitost savjeta i poštovanje ograničenja. Mapa `evaluation` sadrži ljudsku rubriku, a mapa `examples` uključuje anonimizirane ocjene stručnjaka i rezultate simulacije. Colab bilježnica pokazuje postupak, a javni sandbox povezan je iz repozitorija.

## Za koga je

Istraživači koji žele reproducirati ili osporiti usporedbe iz rada, i developeri koji grade [[llm|LLM]] tutora s mnogo ograničenja i žele razrađen primjer determinističkog orkestratora s jednim korakom oblikovanja ispisa. Dizajneri nastave mogu pročitati pravila i [[rubrics|rubrike]] da vide kako izgleda provjerljiva [[agentic-ai|višeagentska]] tutorska politika, ali repozitorij nije aplikacija spremna za kolegij.

## Napomene i upozorenja

Alatni je paket istraživački prototip, a ne integracija s LMS-om ni ugošćena tutorska usluga. Za pokretanje treba Python, a za LLM suca i renderer ključeve API-ja pružatelja; licenca MIT pokriva kod, ne upotrebu modela. Sandbox i podaci za vrednovanje vlastito su izdanje autora, a repozitorij nije imao označena izdanja i imao je dvije zvjezdice pri provjeri 27. studenoga 2026., pa ga treba tretirati kao rani paket za reproducibilnost, a ne kao održavani proizvod. Benchmark i rubrike kodiraju pedagoška pravila ovog rada; njihova upotreba za ocjenjivanje drugog tutora pretpostavlja da su ta pravila ispravan standard, što je upravo pitanje koje bi zasebno vrednovanje trebalo provjeriti.

## Povezani pojmovi

[[intelligent-tutoring]], [[llm]], [[agentic-ai|agentska umjetna inteligencija]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
