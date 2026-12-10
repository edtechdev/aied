---
title: "Knowledge Spaces"
type: resource
summary: "En gratis MIT-lisensiert pakke med ti Claude Code Agent Skills som gjør emnemateriell om til en kunnskapsgraf etter Knowledge Space Theory, adaptive vurderinger og personaliserte undervisningsplaner."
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
translation_note: "*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**Knowledge Spaces** er en pakke på ti Claude Code Agent Skills fra Vanderbilt Data Science Institute som implementerer en full Knowledge Space Theory-pipeline over emnets egne materialer. Gi den en studieplan, en lærebok eller et standarddokument, og skillene trekker ut atomære kunnskapselementer, foreslår forkunnskapsrelasjoner, konstruerer de mulige kunnskapstilstandene og bruker deretter strukturen til adaptiv vurdering og undervisningsplanlegging. Utdataene er en JSON-[[knowledge-graph|kunnskapsgraf]].

## Hva du kan gjøre med den

Fire faser organiserer skillene. Domeneanalyse trekker ut elementer og bryter ned læringsmål; strukturoppbygging bygger forkunnskapsrelasjonen og lister opp mulige tilstander, fringer og læringsstier; anvendelse dekker adaptiv vurdering med BLIM eller PoLIM, personalisert materiellgenerering og just-in-time forelesningsplanlegging; vedlikehold oppdaterer strukturen når en [[curriculum-design|læreplan]] endres. En valideringsskill kontrollerer matematiske og pedagogiske egenskaper før strukturen tas i bruk. Prosjektet forankrer pipelinen i Knowledge Space Theory, Competence-Based KST, Formal Concept Analysis og Evidence-Centered Design, med en bibliografi på mer enn 60 referanser.

## Hvem den er for

Undervisere som vil se forkunnskapsstrukturen bak et emne, [[learning-design|undervisningsdesignere]] som bygger [[adaptive-learning|adaptive]] læringsstier, og utviklere som trenger en prinsipiell modell i stedet for ad hoc-tagging. Forskere kan bruke pipelinen til å generere strukturer for studier, men bør behandle grafene som hypoteser og ikke som validerte domenemodeller.

## Merknader og forbehold

Repositoriet har MIT-lisens og kan klones gratis, men det er ikke et frittstående verktøy: det krever Claude Code CLI og Python 3.9 eller nyere, og bruk av skillene forbruker Anthropic-modellbruk, så programvaren er gratis mens inferensen ikke er det. Claude opptrer som domeneekspert når den foreslår forkunnskaper, og valideringsskillen kontrollerer interne matematiske og pedagogiske egenskaper, ikke om relasjonene er riktige for en bestemt læreplan; en underviser må fortsatt gjennomgå grafen. Prosjektet er ungt – tre commits, ingen utgivelser, og 35 stjerner og 5 avgreninger ved sjekk 2026-11-27 – og prosjektets egne bidragsnotater lister empirisk validering mot reelle studentdata og LMS-integrasjon som arbeid som gjenstår.

## Tilknyttede begreper

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|læreplansdesign]], [[intelligent-tutoring]]
