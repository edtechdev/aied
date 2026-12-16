---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Det MIT-lisensierte reproduserbarhetsverktøysettet for ES-LLMs-veiledningsarkitekturen: pedagogiske regler, en sikkerhetsbenchmark med 24 scenarioer, en simulator med syntetiske studenter, evalueringsrubricer og en multi-LLM-dommer."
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
translation_note: "*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**ES-LLMs Research Toolkit** er det offisielle reproduserbarhetsrepoet for [[intelligent-tutoring|intelligent veiledning]]-arkitekturen som beskrives i [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], og som skiller [[pedagogy|pedagogiske]] beslutninger fra formuleringen av et svar. Koden har MIT-lisens og er organisert som et forskningsverktøysett, ikke som en veileder klar til bruk: det inneholder den regelbaserte orkestratoren og spesialiserte agenter, en [[pedagogical-safety|pedagogisk sikkerhetsbenchmark]] med 24 scenarioer, en Monte Carlo-[[simulation|simulator]] med fire syntetiske studentarketyper, en multi-LLM-dommer med en rubric på sju dimensjoner, og de menneskelige evalueringsmaterialene som ble brukt i artikkelen.

## Hva du kan gjøre med den

Mappen `benchmark` inneholder sikkerhetssettet med 24 scenarioer, inkludert tilfeller av hintmisbruk og avsporing utenfor tema, som JSON. `simulator` kjører store batcher med syntetiske studentsesjoner fra BKT-parametere. `evaluator` inneholder dommerpromptene og et skript for å skåre dialoglogger med seks frontiermodeller, mens `metrics` beregner hinneffektivitet og overholdelse av begrensninger. Mappen `evaluation` har den menneskelige rubricen, og mappen `examples` inneholder anonymiserte ekspertskårer og simuleringsutdata. En Colab-notatbok demonstrerer pipelinen, og en offentlig sandkasse er lenket fra repoet.

## Hvem den er for

Forskere som vil reprodusere eller utfordre sammenligningene i artikkelen, og utviklere som bygger en [[llm|LLM]]-veileder med mange begrensninger og vil se et gjennomarbeidet eksempel på en deterministisk orkestrator med ett enkelt rendertrinn. Utviklere av undervisning kan lese reglene og [[rubrics|rubricene]] for å se hvordan en reviderbar [[agentic-ai|multi-agent]]-veiledningspolicy ser ut, men repoet er ikke en emneklar applikasjon.

## Merknader og forbehold

Verktøysettet er en forskningsprototype, ikke en LMS-integrasjon eller en driftet veiledningstjeneste. Å kjøre det krever Python og, for LLM-dommeren og rendereren, API-nøkler fra en leverandør; MIT-lisensen dekker koden, ikke modellbruken. Sandkassen og evalueringsdataene er forfatternes egen utgivelse, og repoet hadde ingen taggede utgivelser og to stjerner ved sjekk 2026-11-27, så det bør behandles som en tidlig reproduserbarhetspakke og ikke som et vedlikeholdt produkt. Benchmarken og rubricene koder de pedagogiske reglene i denne artikkelen; å bruke dem til å vurdere en annen veileder forutsetter at disse reglene er riktig standard, og nettopp det er spørsmålet en egen evaluering bør teste.

## Tilknyttede begreper

[[intelligent-tutoring]], [[llm]], [[agentic-ai|agentisk AI]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
