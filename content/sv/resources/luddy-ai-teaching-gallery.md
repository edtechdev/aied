---
title: "Luddy AI Teaching Gallery"
type: resource
summary: "Akesha Hortons index över AI-verktyg för undervisning, byggda för lärare och studenter vid Luddy School vid Indiana University: en kursgranskningskonsult, en strukturerad AI-svarsövning, elva Canvas-pluginer, ett sexmånadersprogram för lärare och lärarguider, alla med en levande sida och de flesta med källkod."
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent

---


*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**Luddy AI Teaching Gallery** är Akesha Hortons kurerade index över AI-arbete gjort för lärare och studenter vid Luddy School of Informatics, Computing, and Engineering vid Indiana University. Den blandar levande program, fungerande verktyg, prototyper och personliga projekt, och undervisningsdelen är den del en läsare kan använda i praktiken. Varje post öppnar en levande sida, och de flesta verktyg publiceras som separata repon under [github.com/akesha](https://github.com/akesha) i stället för att länkas från själva galleriet.

## Vad du kan göra med den

Den starkaste posten för [[learning-design|kursdesign]] är **Luddy Course Coach** ([course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)), en AI-konsult som granskar en kurs på ungefär 45 minuter. Den sorterar varje betygsatt moment i *Bedrock*, arbete som studenterna måste äga utan hjälp, och *Signature*, arbete där AI är en medarbetare, och betygsätter sedan varje moment för risken att AI ersätter det. Den stresstestar stora projekt mot en lat AI och en slipad student och avslutar med en Strategic Audit Report som innehåller färdiga formuleringar om AI-status för varje uppgift. Sidan uppger att en människa godkänner varje betyg, att ingen AI-detektor används och att den arbetar inom IU:s dataregler.

**DAIL** ([akesha.github.io/dail](https://akesha.github.io/dail/)) är studenternas motsvarighet: en strukturerad granskning av ett enda AI-svar där en lärande först anger sitt eget svar, bygger en medveten [[prompt-engineering|prompt]], märker vad utdata har rätt och fel om, poängsätter det och reviderar. Den exporterar en ”AI Use Note” som registrerar vad den lärande accepterade och förkastade, vilket gör den till ett [[process-oriented-assessment|process]]underlag snarare än en poäng, och till en konkret väg in i [[ai-literacy|AI-kompetens]].

**Canvas-plugingalleriet** ([akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/), källkod: [akesha/canvasplugins](https://github.com/akesha/canvasplugins)) rymmer elva HTML-verktyg i en enda fil – veckoschema, arbetsflödesgraf, sprinttavla, kalibrering av uppskattningar, retrospektiv. Var och en räknar fram något av det studenten matat in och lämnar tillbaka det medan arbetet fortfarande kan ändras, och ingen av dem lagrar något utanför studentens webbläsare.

Lärarsidan omfattar **100 Days of #AIinED** ([akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/), källkod: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)), ett sex månader långt [[educational-development|lärarutvecklingsprogram]] från oktober till mars med en uppvisning i april, som räknar ett försvarbart beslut att *inte* använda AI som ett godkänt resultat. Vid sidan av det finns tre guider: en fältguide med inbyggd fråge- och svarassistent, ett evidensnav för lärare i datavetenskap och en retrospektiv över 176 blogginlägg om undervisning.

Studentverktygen täcker rollspelsövning med AI för professionella samtal ([akesha/scenario](https://github.com/akesha/scenario)), en handledare byggd för att vägra svaret och webbläsarbaserade handledningar för terminalen och Git.

## Vem den är för

Lärare och lärandedesigners som avgör vad AI ska röra i en kurs, och fakultetsutvecklare som driver ett kohortprogram snarare än en entimmesworkshop. Studentverktygen passar en kurs där målet är [[evaluative-judgment|omdöme]] om AI-utdata snarare än flyt i att arbeta med en modell.

## Anteckningar och förbehåll

- **En utställning, ingen produktlinje.** Galleriet säger det självt: några poster är levande program, några fungerande verktyg, några prototyper med mockdata. Tarotappen, vision boarden och musikvideorna på samma sida är personligt arbete.
- **Ingen licens, nästan ingen spridning.** Vid läsning den 28 november 2026 anger utbildningsreporna ingen licens och visar inga stjärnor; bara ett repo på kontot har MIT. Den offentliga koden går att läsa men är inte licensierad för återanvändning.
- **En designers samlade verk.** Det här är inte ett underhållet ekosystem med en supportkanal, och posterna varierar mellan släppta verktyg och prototyper.
- **Efterlevnadspåståendena är författarens.** ”WCAG 2.2 AA”, ”i linje med IU:s datapolicy” och ”inga AI-detektorer, någonsin” står på sidorna; ingen av dem är oberoende granskad.
- **Course Coach ger råd, inte bevis.** Den kan inte visa att en omdesign förbättrar lärandet, och dess rekommendationer ärver vad de bifogade [[assessment|bedömnings]]materialen säger.
- **Några poster är grindade.** Syllabus Studio kräver en IU-inloggning, så läsare utanför universitetet ser bara beskrivningen.
