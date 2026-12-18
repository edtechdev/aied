---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "Otevřená infrastruktura AI pro vzdělávací produkty: graf znalostí standardů a kurikul, evaluátory pro skórování výstupu LLM, na modelu nezávislé agentní dovednosti pro učitelské pracovní postupy a Curriculum Sync pro načítání kurikul do systému pro řízení výuky."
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
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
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

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**Learning Commons** vydává tři otevřené nástroje pro vrstvení funkcí AI na skutečný obsah kurikula — **[[knowledge-graph|graf znalostí]]** akademických standardů, kurikul a výzkumu vědy o učení, knihovnu **Evaluators** pro posuzování generovaného textu a na modelu nezávislé **[[agentic-ai|agentní dovednosti]]** pro běžné učitelské pracovní postupy — a provozuje platformu, která přidává Curriculum Sync pro načítání kurikul do [[edtech-platform|systému pro řízení výuky]].

## Co s ním můžete dělat

**Slaďte generovaný obsah se standardem.** Graf znalostí modeluje standardy, [[curriculum-design|kurikula]] a výzkum jako entity a vztahy pod jedním sdíleným schématem. Produkt může vyhledat standard, na který má položka cílit, projít vztahy předpokladů nebo ukotvit obsah tutora v kurikulu, které má učit, aniž by si stavěl a udržoval vlastní datovou pipeline.

**Ohodnoťte generovaný výstup, než ho studenti uvidí.** **Evaluators** měří vlastnosti [[llm|výstupu LLM]] — složitost textu, [[feedback]], soulad se standardy a trvalé dovednosti — a dodávají se jako Python a TypeScript SDK na npm a PyPI. V praxi slouží jako regresní kontrola při změně promptu nebo modelu, jako srovnání kandidátských modelů nebo jako filtr generovaných položek a vysvětlení.

**Zabalte učitelský pracovní postup s Agent Skills.** Learning Commons vydává [Agent Skills](https://github.com/learning-commons-org/agent-skills), otevřené dovednosti nezávislé na modelu, které pomáhají AI asistentům vytvářet výukové materiály pro K-12 sladěné se standardy tím, že pro konkrétní učitelský pracovní postup spojují instrukce, reference a [[guardrails|mantinely]]. Současná sada pokrývá pět úloh: vytvoření krátké matematické kontroly porozumění, audit a opravu existujícího plánu hodiny podle standardů, které cituje, diferenciaci hodiny do úrovní pod/průměr/nad úrovní zdatnosti, vytvoření plánu hodiny sladěného se standardy a přípravu učitele na předvídání obtíží studentů v existující hodině. Dovednosti používají otevřený formát Agent Skills — instalovatelný pomocí `npx skills add learning-commons-org/agent-skills` a použitelný v Claude Code, Cursor nebo Codex — a mohou čerpat z grafu znalostí prostřednictvím volitelného serveru MCP. Repozitář obsahuje hodnoticí rubriky ve složce `evals/` a [dokumentace](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) vysvětluje dovednosti a případy použití; počáteční dovednosti a rubriky byly vyvinuty ve spolupráci s Anthropic.

**Přesuňte kurikulum do systému pro řízení výuky.** Curriculum Sync je krok platformy, který mění mapu standardů v něco, co kurz může v LMS skutečně použít.

## Pro koho je určen

Vývojáři, kteří stavějí funkce AI do produktů pro kurikula a [[assessment|hodnocení]], a týmy pro kurikula či standardy, které dodávají data, k nimž se tyto produkty slaďují. [[teacher-role|Instruktoři]] mohou agentní dovednosti používat sami, ale rámování samotného repozitáře je infrastruktura pro lidi, kteří dodávají nástroje.

## Poznámky a upozornění

Otevřenost [[open-source|zdrojového kódu]] nedělá data otevřenými. Kód Knowledge Graph a Evaluators je MIT a Agent Skills pod licencí Apache-2.0, zatímco každý dataset nese vlastní označení přístupu — Open, Open + Gated nebo Gated — a obsah Gated není pokryt otevřenými licencemi, které repozitář uvádí, takže si předpokládané právo na opětovné použití ověřte v katalogu datasetů. Obsah promptů Evaluators je CC BY 4.0, ale anotované korpusy CLEAR a PERSUADE 2.0, které používá, jsou CC BY-NC-SA 4.0. Platforma a datasety za ní vyžadují účet.
