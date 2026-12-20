---
title: "EmbedMy Lesson"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-13T14:40:00-05:00"
type: resource
summary: "Een opensource-app en -connector voor ChatGPT, Claude en Grok die een beschreven les omzet in een speelbare H5P-activiteit — elk van de 55 inhoudstypen — in het chatantwoord zelf, en een .h5p-bestand teruggeeft voor Moodle of WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**EmbedMy Lesson** brengt H5P-auteurschap in een AI-chat. Beschrijf een quiz, een interactieve video of een vertakkend scenario en het antwoord bevat een werkende activiteit die ter plekke speelt, plus een `.h5p`-bestand om in Moodle, WordPress of een andere H5P-site te zetten. Het werkt als connector voor ChatGPT, Claude en Grok; het adres voor een chat die aangepaste connectors accepteert is `https://mcp.embed-my.org/mcp`.

## Wat u ermee kunt doen

**Bouw een [[formative-assessment|check]] zonder H5P-installatie.** Een H5P-activiteit heeft normaal een H5P-site nodig om haar op te maken. Hier wordt de activiteit door de chat geschreven en in de browser gebouwd, dus een quiz van vijf vragen, een sleep-de-woorden-taak, een set dialoogkaarten of een interactief boek komt in het antwoord zonder iets om te hosten. De app kent 55 H5P-inhoudstypen; u kunt ze bij naam vragen of er een uit een beschrijving laten kiezen.

**Maak van uw eigen materiaal een activiteit.** Het startpunt kan een onderwerp, geplakte tekst, een PDF of een video van YouTube of Vimeo zijn. Bij video kijkt de chat niet mee: u geeft de lengte en de inhoud op, en hij plaatst vragen op momenten die u vervolgens controleert door de activiteit helemaal af te spelen.

**Neem het resultaat mee naar elders.** Elke kaart downloadt een standaard `.h5p`-pakket, dus een artefact uit een chat kan via het eigen [[learning-design|cursusontwerp]] en de LMS van de instelling worden aangeboden.

**Itereer door te vragen.** "Maak de tweede vraag makkelijker" levert een nieuwe kaart op met de aangepaste activiteit, geen editorsessie.

## Voor wie het is

Docenten en onderwijsontwerpers die H5P-achtige interactiviteit willen zonder server, plug-ininstallatie of een H5P-editor om te leren. Het past ook bij iedereen die al [[generative-ai|generatieve AI]] voor lesmateriaal gebruikt en de output in een overdraagbaar formaat wil in plaats van een muur tekst. Een chatapp die connectors accepteert is de enige voorwaarde, en dat abonnement is de echte kosten.

## Opmerkingen en kanttekeningen

Het is gratis, MIT-gelicenseerd en vereist geen account; de site zegt dat bestanden op het apparaat blijven en de server niets bewaart, met details op de privacypagina. De efficiëntieclaim — dat ongeveer 70% van een activiteit door de browserbuild wordt geschreven, 1,730 tokens tegen 5,680 voor dezelfde les gewoon gevraagd — is de eigen meting van het project van [[llm|model]]-output, bruikbaar als richting, niet als benchmark. De gegenereerde vragen zijn van de chat, dus elke activiteit moet worden gecontroleerd voordat leerlingen haar tegenkomen. Pakketten worden met actuele H5P-bibliotheken gebouwd en vereisen Moodle 4.5.11, 5.0.7, 5.1.4 of later, of de WordPress H5P-plug-in 1.17 of later. De site is niet verbonden aan H5P Group.

## Gerelateerde concepten

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
