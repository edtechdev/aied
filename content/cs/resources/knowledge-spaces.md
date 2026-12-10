---
title: "Znalostní prostory"
type: resource
summary: "Bezplatná sada deseti agentních dovedností pro Claude Code s licencí MIT, která mění materiály kurzu na graf znalostí podle teorie znalostních prostorů, adaptivní hodnocení a personalizované plány výuky."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**Znalostní prostory** jsou sada deseti agentních dovedností pro Claude Code od Vanderbilt Data Science Institute, která nad vlastními materiály kurzu realizuje celý postup teorie znalostních prostorů. Dejte jí sylabus, učebnici nebo dokument se standardy a dovednosti vytáhnou atomické jednotky znalosti, navrhnou vztahy předpokladů, sestrojí možné stavy znalosti a tuto strukturu pak použijí pro adaptivní hodnocení a plánování výuky. Výstupem je [[knowledge-graph|graf znalostí]] v JSON.

## Co s ním můžete dělat

Dovednosti organizují čtyři fáze. Analýza domény vytahuje jednotky a rozkládá cíle učení; konstrukce struktury staví vztah předpokladů a vyjmenovává možné stavy, okraje a učební cesty; aplikace pokrývá adaptivní hodnocení s BLIM nebo PoLIM, generování personalizovaných materiálů a plánování přednášek v pravý čas; údržba aktualizuje strukturu, když se [[curriculum-design|kurikulum]] změní. Validační dovednost kontroluje matematické a vzdělávací vlastnosti, než se struktura použije. Projekt staví postup na teorii znalostních prostorů, KST založené na kompetencích, formální konceptové analýze a designu zaměřeném na důkazy, s bibliografií více než 60 odkazů.

## Pro koho je určena

Pro učitele, kteří chtějí vidět strukturu předpokladů za kurzem, [[learning-design|návrháře výuky]], kteří stavějí [[adaptive-learning|adaptivní]] cesty, a vývojáře, kteří potřebují principiální model, ne ad hoc značkování. Výzkumníci mohou postup použít ke generování struktur pro studium, ale výsledné grafy by měli brát jako hypotézy, ne jako validované doménové modely.

## Poznámky a upozornění

Úložiště má licenci MIT a lze je volně klonovat, ale není samostatným nástrojem: vyžaduje Claude Code CLI a Python 3.9 nebo novější a používání dovedností spotřebovává využití modelů Anthropic, takže software je zdarma, kdežto inference ne. Claude při navrhování předpokladů vystupuje jako doménový expert a validační dovednost kontroluje vnitřní matematické a vzdělávací vlastnosti, ne to, zda jsou tyto vztahy správné pro konkrétní kurikulum; učitel musí graf stejně projít. Projekt je mladý — tři commity, žádná vydání a 35 hvězd a 5 forků při kontrole 27. listopadu 2026 — a jeho vlastní poznámky pro přispěvatele uvádějí empirickou validaci na reálných studentských datech a integraci s LMS jako práci, která ještě zbývá.

## Související pojmy

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|návrh kurikula]], [[intelligent-tutoring]]
