---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Det MIT-licensierade reproducerbarhetsverktyget för ES-LLMs handledningsarkitektur: pedagogiska regler, ett säkerhetsbenchmark med 24 scenarier, en simulator för syntetiska studenter, utvärderingsrubriker och en domare med flera LLM:er."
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
translation_note: "*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**ES-LLMs Research Toolkit** är det officiella reproducerbarhetsrepot för den [[intelligent-tutoring|intelligenta handlednings]]arkitektur som beskrivs i [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] och som skiljer [[pedagogy|pedagogiska]] beslut från formuleringen av ett svar. Koden är MIT-licensierad och organiserad som ett forskningsverktyg snarare än en driftsättbar handledare: den innehåller den regelbaserade orkestreraren och specialiserade agenter, ett [[pedagogical-safety|pedagogiskt säkerhetsbenchmark]] med 24 scenarier, en Monte Carlo-[[simulation|simulator]] med fyra syntetiska studentarketyper, en domare med flera LLM:er och en sjudimensionell rubric samt de mänskliga utvärderingsmaterial som användes i artikeln.

## Vad du kan göra med den

Mappen `benchmark` rymmer säkerhetsseten med 24 scenarier, inklusive fall med missbruk av ledtrådar och distraktion utanför ämnet, som JSON. `simulator` kör stora batcher syntetiska studentsessioner från BKT-parametrar. `evaluator` innehåller domarprompts och ett skript för att poängsätta dialogloggar med sex frontiermodeller, medan `metrics` beräknar ledtrådseffektivitet och regelefterlevnad. Mappen `evaluation` har den mänskliga rubricen och mappen `examples` innehåller anonymiserade expertpoäng och simuleringsutdata. En Colab-notebook demonstrerar pipelinen och en offentlig sandlåda länkas från repot.

## Vem den är för

Forskare som vill reproducera eller bestrida artikelns jämförelser, och utvecklare som bygger en [[llm|LLM]]-handledare med många begränsningar och vill ha ett genomarbetat exempel på en deterministisk orkestrerare med ett enda renderingssteg. Lärandedesigners kan läsa reglerna och [[rubrics|rubricerna]] för att se hur en granskningsbar [[agentic-ai|multiagent]] handledningspolicy ser ut, men repot är ingen kursfärdig applikation.

## Anteckningar och förbehåll

Verktygsseten är en forskningsprototyp, inte en LMS-integration eller en hostad handledningstjänst. Att köra den kräver Python och, för LLM-domaren och renderaren, API-nycklar från en leverantör; MIT-licensen täcker koden, inte modellanvändning. Sandlådan och utvärderingsdata är författarnas egen release, och repot hade inga taggade releaser och två stjärnor vid kontroll den 27 november 2026, så behandla det som ett tidigt reproducerbarhetspaket snarare än en underhållen produkt. Benchmarken och rubricerna kodar den här artikelns pedagogiska regler; att använda dem för att bedöma en annan handledare förutsätter att reglerna är rätt standard, vilket är precis den fråga en separat utvärdering bör pröva.

## Anslutna begrepp

[[intelligent-tutoring]], [[llm]], [[agentic-ai|agentisk AI]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
