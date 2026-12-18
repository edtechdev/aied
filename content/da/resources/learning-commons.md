---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "Åben AI-infrastruktur til uddannelsesprodukter: en vidensgraf over standarder og undervisningsplaner, evaluatorer til at score LLM-output, modeluafhængige agent skills til lærerarbejdsgange og Curriculum Sync til at indlæse undervisningsplaner i et learning management system."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**Learning Commons** udgiver tre åbne værktøjer til at lægge AI-funktioner oven på rigtigt undervisningsindhold — en **[[knowledge-graph|vidensgraf]]** over akademiske standarder, undervisningsplaner og forskning i læringsvidenskab, et bibliotek af **Evaluators** til at vurdere genereret tekst og modeluafhængige **[[agentic-ai|agent skills]]** til almindelige lærerarbejdsgange — og driver en platform, der tilføjer Curriculum Sync til at indlæse undervisningsplaner i et [[edtech-platform|learning management system]].

## Hvad du kan gøre med det

**Tilpas genereret indhold til en standard.** Vidensgrafen modellerer standarder, [[curriculum-design|undervisningsplaner]] og forskning som entiteter og relationer under ét fælles skema. Et produkt kan slå den standard op, som et element skal ramme, følge forudsætningsrelationer eller forankre en tutors indhold i den undervisningsplan, den skal undervise efter, uden at bygge og vedligeholde sin egen datapipeline.

**Vurdér genereret output, før eleverne ser det.** **Evaluators** måler egenskaber ved [[llm|LLM-output]] — tekstkompleksitet, [[feedback]], standardoverensstemmelse og varige kompetencer — og leveres som Python- og TypeScript-SDK'er på npm og PyPI. I praksis fungerer de som en regressionskontrol, når en prompt eller model ændres, som en sammenligning på tværs af kandidatmodeller eller som et filter på genererede elementer og forklaringer.

**Pak en lærerarbejdsgang med Agent Skills.** Learning Commons udgiver [Agent Skills](https://github.com/learning-commons-org/agent-skills), åbne, modeluafhængige skills, der hjælper AI-assistenter med at producere standardtilpassede K-12-undervisningsmaterialer ved at samle instruktioner, referencer og [[guardrails]] for en bestemt lærerarbejdsgang. Det nuværende sæt dækker fem opgaver: at generere en kort matematisk forståelseskontrol, at gennemgå og rette en eksisterende lektionsplan ud fra de standarder, den henviser til, at differentiere en lektion i niveauerne under/ved/over kompetenceniveau, at lave en standardtilpasset lektionsplan og at forberede en lærer på at forudse de studerendes vanskeligheder i en eksisterende lektion. Skillerne bruger det åbne Agent Skills-format — kan installeres med `npx skills add learning-commons-org/agent-skills` og bruges i Claude Code, Cursor eller Codex — og kan trække på Vidensgrafen via en valgfri MCP-server. Repositoriet indeholder evalueringsrubrikker i `evals/`, og [dokumentationen](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) forklarer skillerne og anvendelsesmulighederne; de første skills og rubrikker blev udviklet sammen med Anthropic.

**Flyt en undervisningsplan ind i et learning management system.** Curriculum Sync er platformstrinnet, der gør et standardkort til noget, et kursus faktisk kan bruge i LMS'et.

## Hvem det er til

Udviklere, der bygger AI-funktioner ind i produkter til undervisningsplaner og [[assessment|evaluering]], og de curriculum- eller standardteams, der leverer de data, som disse produkter tilpasses til. [[teacher-role|Undervisere]] kan bruge agent skills på egen hånd, men repositoriets egen ramme er infrastruktur for folk, der udgiver værktøjer.

## Noter og forbehold

At være åben i [[open-source|kildekode]] gør ikke dataene åbne. Koden i Knowledge Graph og Evaluators er MIT, og Agent Skills er Apache-2.0, mens hvert datasæt har sin egen adgangsmærkning — Open, Open + Gated eller Gated — og Gated-indhold er ikke omfattet af de åbne licenser, som repositoriet henviser til, så tjek datasætkataloget, før du antager genbrugsrettigheder. Promptindholdet i Evaluators er CC BY 4.0, men de annoterede CLEAR- og PERSUADE 2.0-korpora, den bruger, er CC BY-NC-SA 4.0. Platformen og datasættene bag den kræver en konto.
