---
title: "ES-LLMs-forskningsværktøjssæt"
type: resource
summary: "Det MIT-licenserede reproducerbarhedsværktøjssæt til ES-LLMs-tutorarkitekturen: pædagogiske regler, en sikkerhedsbenchmark med 24 scenarier, en simulator med syntetiske studerende, evalueringsrubrikker og en multi-LLM-dommer."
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
translation_note: "*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**ES-LLMs Research Toolkit** er det officielle reproducerbarhedsrepositorium til den [[intelligent-tutoring|intelligente tutor]]-arkitektur, der beskrives i [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], og som adskiller [[pedagogy|pædagogiske]] beslutninger fra formuleringen af et svar. Koden har MIT-licens og er organiseret som et forskningsværktøjssæt snarere end en udrulbar tutor: det indeholder den regelbaserede orkestrator og specialiserede agenter, en [[pedagogical-safety|pædagogisk sikkerhedsbenchmark]] med 24 scenarier, en [[simulation|Monte Carlo-simulator]] med fire syntetiske studerendearketyper, en multi-LLM-dommer med en rubrik i syv dimensioner og de menneskelige evalueringsmaterialer, der blev brugt i artiklen.

## Hvad du kan gøre med det

Mappen `benchmark` indeholder sikkerhedssættet med 24 scenarier, herunder tilfælde med misbrug af hints og distraktion væk fra emnet, som JSON. `simulator` kører store batchkørsler af syntetiske studiesessioner ud fra BKT-parametre. `evaluator` indeholder dommerprompterne og et script til at score dialoglogs med seks frontiermodeller, mens `metrics` beregner hint-effektivitet og overholdelse af begrænsninger. Mappen `evaluation` har den menneskelige rubrik, og mappen `examples` indeholder anonymiserede ekspertscorer og simuleringsoutput. En Colab-notebook demonstrerer pipelinen, og en offentlig sandbox er linket fra repositoriet.

## Hvem det er til

Forskere, der vil reproducere eller bestride artiklens sammenligninger, og udviklere, der bygger en begrænsningstung [[llm|LLM]]-tutor og vil have et gennemarbejdet eksempel på en deterministisk orkestrator med et enkelt rendereringstrin. Læringsdesignere kan læse reglerne og [[rubrics|rubrikkerne]] for at se, hvordan en reviderbar [[agentic-ai|multiagent]]-tutorpolitik ser ud, men repositoriet er ikke en kursusklar applikation.

## Noter og forbehold

Værktøjssættet er en forskningsprototype, ikke en LMS-integration eller en hostet tutoringtjeneste. At køre det kræver Python og, for LLM-dommeren og rendereren, API-nøgler fra en udbyder; MIT-licensen dækker koden, ikke modelbrug. Sandboxen og evalueringsdataene er forfatternes egen udgivelse, og repositoriet havde ingen taggede udgivelser og to stjerner ved kontrol den 27. november 2026, så det bør behandles som en tidlig reproducerbarhedspakke snarere end et vedligeholdt produkt. Benchmarken og rubrikkerne indkoder denne artikels pædagogiske regler; at bruge dem til at bedømme en anden tutor forudsætter, at disse regler er den rigtige standard, hvilket netop er det spørgsmål, en separat evaluering bør teste.

## Relaterede begreber

[[intelligent-tutoring]], [[llm]], [[agentic-ai|agentbaseret AI]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
