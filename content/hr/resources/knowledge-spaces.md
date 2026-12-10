---
title: "Knowledge Spaces"
type: resource
summary: "Besplatan skup od deset Claude Code Agent Skills pod licencom MIT koji materijale kolegija pretvara u graf znanja iz Teorije prostora znanja, prilagodljive procjene i personalizirane planove poučavanja."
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
translation_note: "*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**Knowledge Spaces** skup je od deset Claude Code Agent Skills iz instituta Vanderbilt Data Science Institute koji provodi cjelovit postupak Teorije prostora znanja nad vlastitim materijalima kolegija. Predajte mu nastavni plan, udžbenik ili dokument sa standardima i vještine izdvajaju atomske jedinice znanja, predlažu odnose preduvjeta, konstruiraju moguća stanja znanja te zatim tu strukturu rabe za prilagodljivu procjenu i planiranje nastave. Rezultat je JSON [[knowledge-graph|graf znanja]].

## Što možete raditi s tim

Četiri faze organiziraju vještine. Analiza domene izdvaja jedinice i raščlanjuje ishode učenja; izgradnja strukture gradi odnos preduvjeta i nabraja moguća stanja, rubove i putove učenja; primjena obuhvaća prilagodljivu procjenu s BLIM ili PoLIM, personalizirano stvaranje materijala i pravodobno planiranje predavanja; održavanje ažurira strukturu kada se [[curriculum-design|kurikul]] promijeni. Vještina validacije provjerava matematička i obrazovna svojstva prije nego se struktura upotrijebi. Projekt temelji taj postupak na Teoriji prostora znanja, KST-u utemeljenom na kompetencijama, formalnoj analizi pojmova i oblikovanju usmjerenom na dokaze, s bibliografijom od više od 60 referenci.

## Za koga je

Nastavnici koji žele vidjeti strukturu preduvjeta iza kolegija, [[learning-design|dizajneri nastave]] koji grade [[adaptive-learning|prilagodljive]] putove i developeri kojima treba utemeljen model, a ne ad hoc označavanje. Istraživači mogu rabiti postupak za stvaranje struktura za proučavanje, ali rezultirajuće grafove trebaju tretirati kao hipoteze, a ne kao validirane modele domene.

## Napomene i upozorenja

Repozitorij je pod licencom MIT i besplatan za kloniranje, ali nije samostalan alat: traži Claude Code CLI i Python 3.9 ili noviji, a upotreba vještina troši Anthropicove modele, pa je softver besplatan, dok inferencija nije. Claude djeluje kao stručnjak za domenu kada predlaže preduvjete, a vještina validacije provjerava unutarnja matematička i obrazovna svojstva, ne jesu li ti odnosi ispravni za određeni kurikul; nastavnik ipak mora pregledati graf. Projekt je mlad — tri commita, nijedno izdanje te 35 zvjezdica i 5 forkova pri provjeri 27. studenoga 2026. — a njegove vlastite bilješke za suradnike navode empirijsku validaciju na stvarnim podacima studenata i integraciju s LMS-om kao posao koji tek treba obaviti.

## Povezani pojmovi

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|oblikovanje kurikuluma]], [[intelligent-tutoring]]
