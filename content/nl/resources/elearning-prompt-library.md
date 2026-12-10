---
title: "eLearning-promptbibliotheek en ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyers twee repositories voor instructional design: een promptbibliotheek met 22 kopieer-en-plakbare AI-prompts die elk zijn gelabeld met de leertheorie die ze toepassen, en ActionMap Prompt Studio, een bouwer die alleen in de browser draait en een prestatiedoel en een SOP omzet in een JSON-prompt en het antwoord van het model weergeeft in een vaste, toegankelijke schil."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**eLearning-promptbibliotheek** is een GitHub-repository van Sunil Iyer die [[prompt-engineering|AI-prompts]] verzamelt voor instructional designers, eLearning-ontwikkelaars en L&D-projectmanagers. Tweeëntwintig promptbestanden staan in zeven categoriemappen — [[learning-design|instructional design]], contentontwikkeling, Articulate Storyline en Rise, assessment, projectmanagement, QA en review, en AI-media. Elk bestand is een blok om te kopiëren en plakken met plaatsaanduidingen tussen vierkante haken, en elk bestand noemt de [[learning-theories|leertheorie]] die het toepast; een begeleidend referentiedocument somt zestig theorieën in zes families op. De insteek van de auteur is dat generieke prompts content opleveren die er instructief uitziet zonder geworteld te zijn in hoe mensen leren, en dat het labelen van elke prompt met een genoemde theorie is wat de set bruikbaar maakt.

**ActionMap Prompt Studio** is de metgezel van dezelfde auteur die volledig in de browser draait, op [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Het neemt een prestatiedoel en een bronprocedure, selecteert een primaire en een secundaire theorie uit dezelfde set van zestig theorieën, en stelt een masterprompt samen waarvan de uitvoer tot JSON beperkt blijft. De prompt wordt met de hand in Gemini, Claude of [[generative-ai|ChatGPT]] geplakt, het antwoord wordt teruggeplakt, en een vaste cursusschil rendert dat tot één zelfstandig `.html`-bestand. Er draait niets op een server en er komt geen API-sleutel aan te pas.

## Wat u ermee kunt doen

De bibliotheek is geordend naar productietaak in plaats van naar tool. De instructional-design-prompts bestrijken een gap-analyse tegen de [[bloom-taxonomy|taxonomie van Bloom]], een audit van cognitieve belasting, het omzetten van SME-notities in een lesplan, het kiezen van een theorie, het plannen van een Gagné-module met negen gebeurtenissen, action mapping en een UDL-toegankelijkheidsaudit. Contentprompts bouwen storyboardskeletten, narratiescripts en een ARCS-motivatiecheck. De Storyline- en Rise-prompts behandelen triggerlogica, de volgorde van Rise-blokken en specificaties voor HTML5-interacties; de assessmentprompts bestrijken vertakkende scenario's, vragenbanken en Kirkpatrick-evaluatieplanning; en twee projectmanagementprompts en twee QA-prompts ronden de set af.

De prompts zijn tool-agnostisch — de README zegt dat ze werken in Claude, ChatGPT of Gemini — en de richtlijn voor bijdragen vraagt elke auteur om drie tot vijf korte "Notes" met iteratietips.

De studio maakt van dezelfde theoryset een productiepad met drie stappen. U voert het doel en de SOP in; de beslissingsengine kiest de theorieën en neemt de werkwoordregels uit de herziene taxonomie van Bloom en een leesbaarheidsplafond van leerjaar 8 op in de prompt; u kopieert die prompt naar een model en plakt de JSON terug. De schil levert vervolgens de lay-out, zodat een model dat slechte markup schrijft de pagina niet kan breken.

De repository bevat twee exports uit één brondocument, een SOP voor phishingrespons: een passieve studiepagina met flipkaarten en beoordeling Correct/Onjuist, en een action-mapped simulatie die opent met een vervalste e-mail van een leidinggevende en de gevolgen op een tijdlijn rapporteert. Dat tweetal is de duidelijkste demonstratie van de bewering van de auteur, en het is de eigen vergelijking van de auteur, geen onafhankelijke test.

De uitvoer is één HTML-bestand, dat volgens de README geschikt is voor webhosting, voor insluiting in Rise 360 of voor het verpakken in SCORM.

## Voor wie het is

Instructional designers en ontwikkelaars van educatieve technologie die een met theorie gelabeld startpunt willen in plaats van een leeg promptvak, en L&D-teams die Articulate Rise- of Storyline-cursussen bouwen. Het past bij iemand die al weet welke theorie bij een project past en het promptskelet wil. Het is een set voor professionele productie, gericht op leren door volwassenen en [[professional-training|op de werkplek]], geen klassikaal hulpmiddel voor studenten.

De studio past bij dezelfde persoon in een latere fase, wanneer het eindproduct een scenario is in plaats van een document. De studio vraagt om een bronprocedure en is dus eerder een werkplek- of compliance-instrument dan een onderwijsinstrument.

## Opmerkingen en kanttekeningen

- **De aantallen kloppen niet.** De README-badge en de categorietabel van de bibliotheek zeggen beide 23 prompts; de repository bevat 22 Markdown-promptbestanden, en de eigen indextabel stopt bij 22.
- **Theorielabels zijn de eigen mapping van de auteur.** Niets valideert dat een prompt de theorie toepast die hij noemt. "Evidence-based" en "production-ready" zijn beweringen van de auteur, en elke uitvoer moet nog op vakinhoud worden gecontroleerd voordat hij in een cursus belandt. De bibliotheek van zestig theorieën in de studio is dezelfde ongevalideerde mapping.
- **Toegankelijkheid is een bewering, geen audit.** De schil van de studio wordt beschreven als vergrendeld en WCAG 2.1 AA-conform, en er wordt geen controle door derden gemeld. Beschouw die als een beter startpunt dan een door een model geschreven pagina, niet als een compliance-dossier.
- **De demovergelijking is die van de auteur.** Twee exports uit één SOP tonen een passieve pagina naast een action-mapped simulatie; of de tweede meer leert, is niet gemeten.
- **De licenties verschillen.** De promptbibliotheek heeft een MIT-licentie: vrij te kopiëren en aan te passen met vermelding van de bron. De studio-repository vermeldt geen licentie, dus de code is leesbaar maar niet gelicenseerd voor hergebruik.
- **Erg jong en niet getoetst.** De bibliotheek heeft één bijdrager en twee sterren en is aangemaakt op 15 november 2026; de studio is aangemaakt op 26 november 2026 met acht commits en twee sterren. Voor geen van beide zijn releases gepubliceerd. De adoptieaantallen zijn gelezen op 28 november 2026.
- **Afhankelijk van het model.** De kwaliteit van de uitvoer van de studio hangt af van de JSON die een model teruggeeft; een misvormd antwoord en een ongeschikte theoretische keuze belanden beide ongewijzigd in de schil.
