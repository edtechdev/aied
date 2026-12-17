---
title: "Výzkumná sada ES-LLMs"
type: resource
summary: "Sada pro reprodukovatelnost s licencí MIT k architektuře doučování ES-LLMs: pedagogická pravidla, bezpečnostní benchmark s 24 scénáři, simulátor syntetických studentů, hodnoticí rubriky a multi-LLM soudce."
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
translation_note: "*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**Výzkumná sada ES-LLMs** je oficiální úložiště pro reprodukovatelnost architektury [[intelligent-tutoring|inteligentního doučování]] popsané v [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], která odděluje [[pedagogy|pedagogická]] rozhodnutí od formulace odpovědi. Kód má licenci MIT a je uspořádán jako výzkumná sada, nikoli jako nasaditelný tutor: obsahuje orchestrátor založený na pravidlech a specializované agenty, [[pedagogical-safety|bezpečnostní benchmark]] s 24 scénáři, [[simulation|simulátor Monte Carlo]] se čtyřmi archetypy syntetických studentů, multi-LLM soudce se sedmidimenzionální rubrikou a materiály lidského hodnocení použité v článku.

## Co s ním můžete dělat

Složka `benchmark` obsahuje bezpečnostní sadu 24 scénářů včetně případů zneužití nápovědy a odvedení od tématu, a to jako JSON. `simulator` spouští velké dávky syntetických studentských sezení z parametrů BKT. `evaluator` obsahuje prompty soudce a skript pro skórování dialogových logů šesti špičkovými modely, zatímco `metrics` počítá efektivitu nápověd a dodržování omezení. Složka `evaluation` má lidskou rubriku a složka `examples` zahrnuje anonymizovaná expertní skóre a výstup simulace. Postup předvádí notebook Colab a z úložiště je odkazován veřejný sandbox.

## Pro koho je určena

Pro výzkumníky, kteří chtějí reprodukovat nebo rozporovat srovnání z článku, a vývojáře, kteří stavějí [[llm|LLM]] tutora silně svázaného omezeními a chtějí rozpracovaný příklad deterministického orchestrátoru s jediným krokem vykreslení. Návrháři výuky si mohou přečíst pravidla a [[rubrics|rubriky]] a vidět, jak vypadá auditovatelná [[agentic-ai|multi-agentní]] politika doučování, ale úložiště není aplikace připravená pro kurz.

## Poznámky a upozornění

Sada je výzkumný prototyp, ne integrace s LMS ani hostovaná služba doučování. Ke spuštění potřebuje Python a pro LLM soudce a renderer klíče API poskytovatele; licence MIT pokrývá kód, ne využití modelů. Sandbox a evaluační data jsou vlastním vydáním autorů a úložiště nemělo žádná označená vydání a mělo dvě hvězdy při kontrole 27. listopadu 2026, takže je berte jako raný balíček pro reprodukovatelnost, ne jako udržovaný produkt. Benchmark a rubriky zakódovávají pedagogická pravidla tohoto článku; jejich použití k posouzení jiného tutora předpokládá, že tato pravidla jsou správným standardem, což je přesně otázka, kterou má samostatné hodnocení otestovat.

## Související pojmy

[[intelligent-tutoring]], [[llm]], [[agentic-ai|agentní AI]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
