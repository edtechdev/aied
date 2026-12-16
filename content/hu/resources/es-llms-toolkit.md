---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Az ES-LLMs tutorálási architektúra MIT-licencű reprodukálhatósági eszközkészlete: pedagógiai szabályok, 24 forgatókönyves biztonsági benchmark, szintetikus diák-szimulátor, értékelési rubrikák és több LLM-es bíra."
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
translation_note: "*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

**ES-LLMs Research Toolkit** a [[intelligent-tutoring|intelligens tutorálás]] [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] tanulmányban leírt architektúrájának hivatalos reprodukálhatósági repozitóriuma, amely a [[pedagogy|pedagógiai]] döntéseket elválasztja a válasz megfogalmazásától. A kód MIT-licencű, és kutatási eszközkészletként, nem telepíthető tutorként szerveződik: tartalmazza a szabályalapú orchestrátort és a specializált ágenseket, egy 24 forgatókönyves [[pedagogical-safety|pedagógiai biztonsági]] benchmarkot, egy Monte Carlo [[simulation|szimulátort]] négy szintetikus diákarchetípussal, egy több LLM-es bírát hétdimenziós rubrikával, valamint a tanulmányban használt emberi értékelési anyagokat.

## Mire használható

A `benchmark` mappa tartalmazza a 24 forgatókönyves biztonsági készletet JSON-ban, köztük a súgóval való visszaélés és a témától való elkalandozás eseteit. A `simulator` szintetikus diákszessziók nagy kötegeit futtatja BKT-paraméterekből. Az `evaluator` a bíra promptjait és a párbeszédnaplók hat élvonalbeli modellel való pontozására szolgáló szkriptet tartalmazza, a `metrics` pedig a súgóhatékonyságot és a megkötések betartását számítja. Az `evaluation` mappa az emberi rubrikát tartalmazza, az `examples` mappa anonimizált szakértői pontszámokat és szimulációs kimenetet. Egy Colab-jegyzetfüzet bemutatja a folyamatot, és a repozitóriumból egy nyilvános homokozó érhető el.

## Kinek szól

Kutatók, akik reprodukálni vagy vitatni akarják a tanulmány összehasonlításait, és fejlesztők, akik megkötésekkel teli [[llm|LLM]] tutort építenek, és kidolgozott példát keresnek egy determinisztikus orchestrátorra, egyetlen megjelenítési lépéssel. Az oktatástervezők elolvashatják a szabályokat és [[rubrics|rubrikákat]], hogy lássák, milyen egy auditálható [[agentic-ai|többágenses]] tutorálási politika, de a repozitórium nem kurzuskész alkalmazás.

## Megjegyzések és fenntartások

Az eszközkészlet kutatási prototípus, nem LMS-integráció és nem hosztolt tutorálási szolgáltatás. Futtatásához Python kell, az LLM-bírához és a renderelőhöz pedig szolgáltatói API-kulcsok; az MIT-licenc a kódra vonatkozik, nem a modellhasználatra. A homokozó és az értékelési adatok a szerzők saját kiadása, a repozitóriumnak pedig nem volt címkézett kiadása, és 2026. november 27-i ellenőrzéskor két csillaga volt, ezért korai reprodukálhatósági csomagként, nem karbantartott termékként kell kezelni. A benchmark és a rubrikák ennek a tanulmánynak a pedagógiai szabályait kódolják; más tutor megítélésére használni őket azt feltételezi, hogy ezek a szabályok a helyes mérce, ami épp az a kérdés, amelyet egy külön értékelésnek kellene vizsgálnia.

## Kapcsolódó fogalmak

[[intelligent-tutoring]], [[llm]], [[agentic-ai|ügynöki MI]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
