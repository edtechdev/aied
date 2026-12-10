---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Een opensource-klaslokaal in de browser voor remote laboratoria: studenten komen binnen via een link, delen echte apparatuur op een station en werken samen in ruimtes, met een lokale ontwikkelserver waarmee een AI-agent het lab bouwt en een tutor-agent studenten tijdens de sessie antwoordt."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**edrys-Lite** is een klaslokaal voor remote laboratoria dat volledig in de browser draait. Een [[teacher-role|docent]] schrijft een klas uit als een `lab.yml`-bestand dat de ruimtes, stations en modules benoemt; studenten openen een link, en wie het station beheert, deelt echte apparatuur — een Arduino, een robot, een serieel instrument — met iedereen in de ruimte via een peer-to-peerverbinding. Er hoeft niets op een server te worden geïnstalleerd, er is geen database en geen account: de identiteit is een sleutelpaar dat in de browser wordt gegenereerd, en de toestand van de klas wordt gesynchroniseerd met een CRDT, zodat twee studenten die dezelfde code bewerken elkaar niet overschrijven.

Waar een netwerk WebRTC blokkeert, kan de klas terugvallen op een WebSocket-relay; dat is het enige stuk infrastructuur dat een instelling zelf moet draaien.

## Wat u ermee kunt doen

Een **station** is een browsertabblad dat aan hardware is gekoppeld. Een **ruimte** groepeert studenten en kan worden verplaatst, opgesplitst in breakouts of vergrendeld zodat alleen de docent mensen tussen ruimtes verplaatst. Een **module** is een paneel — een editor, een terminal, een seriële plotter, een videovlak, een quiz — en modules praten met elkaar via een kleine realtime-API, zodat metingen van een station in de grafiek van een student verschijnen en de code van een student op het bord van het station kan draaien. Het project levert een bibliotheek met modules en labtemplates: embedded systems voor een cursus aan de TU Bergakademie Freiberg, ROS2-robotica, een web-serial-starter en een Arduino-Alvik-template.

Daarmee is het een [[virtual-labs|remote laboratorium]] voor de klassen die wel apparatuur hebben maar niet genoeg, en geen [[simulation|simulator]]. De apparatuur blijft echt; wat online gaat, zijn de werkbank, de wachtrij en de ruimte.

### De twee agenten

Het project voegde eind 2026 een AI-laag toe, en de twee agenten zijn bewust asymmetrisch.

Een **docentagent** draait in de lokale ontwikkelserver (`edrys-dev`) en is uw eigen coding-agent — Claude Code of Copilot — die via MCP is verbonden. Hij bewerkt `lab.yml` en uw modules vanuit een chatpaneel naast de live klas, en hij kan de draaiende klas lezen: ruimtes, gebruikers, welke module welk bericht stuurde, en de fouten uit uw eigen code. Een knop „Uitvoeren” die aan niemand is gekoppeld, wordt zichtbaar als een bericht dat nooit aankwam, in plaats van als een gok uit de configuratie.

Een **[[pedagogical-agent|tutoragent]]** wordt studenten aangeboden met een knop in de klasbalk. Hij beantwoordt vragen over het lab in de taal van de student, geeft hints in plaats van oplossingen, en leest de actuele `lab.yml` en wat de modules in de ruimte van die student delen. Een `tutor.md` naast het labbestand stuurt hem — „taak 2 gaat over de vertragingswaarden, geef de getallen niet” — en studenten krijgen dat bestand nooit.

Elke vraag start een apart proces zonder tools, zonder MCP-servers en zonder een van uw instellingen, in een lege map, zodat een student via de tutor niet bij uw bestanden of uw shell kan. Voor agenten zonder één schakelaar „geen tools” schakelt de server elke tool af en gooit elk antwoord weg dat er toch een gebruikte. Er gelden snelheidslimieten per student per uur en per klas, de chat is versleuteld tussen browser en docenttabblad, en studenten krijgen te horen dat een AI antwoordt en dat de docent het gesprek kan lezen.

## Voor wie het is

Cursussen die al apparatuur bezitten en niet iedereen er tegelijk aan kan laten werken: embedded systems, robotica, regel- en meettechniek, en de schoolvariant van hetzelfde probleem, waarbij één Arduino een klas bedient. Het is er ook voor ontwikkelaars die labmodules willen bouwen in plaats van een platform — de modules zijn gewone webcomponenten, en het klasbestand is een kort YAML-document.

## Opmerkingen en kanttekeningen

De software is gratis onder de Mozilla Public License 2.0. **De agenten zijn niet gratis in dezelfde zin**: elke vraag verbruikt tegoed op het account waarbij de agent is aangemeld, en een klas beantwoorden op een persoonlijk Claude- of [[generative-ai|ChatGPT]]-abonnement kan in strijd zijn met de voorwaarden, dus een klas wil een API-sleutel. De tutor vereist Node.js 20 of nieuwer en een lokale coding-agent, wat betekent dat de machine van de docent deel uitmaakt van het klaslokaal — het tabblad moet open blijven terwijl studenten werken.

De beperkingen zijn eerlijk. De tutor kan het scherm of de terminal van een student niet zien en vraagt daarom om uitvoer te plakken. `tutor.md` is geen geheime opslag, want een vastberaden student kan de tutor zover krijgen dat hij het bestand herhaalt. Beide agenten maken fouten, en het project zegt dat ook: probeer het lab eerst als student in een tweede browser, lees code die een agent schreef voordat die op een station draait, en kijk tijdens de eerste sessies naar de vragen.

Het platform zelf wordt beschreven in een conferentiehoofdstuk — Dietrich, Zug, Aubel en Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (red.), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Dat hoofdstuk is niet open access, dus alles hierboven komt uit de documentatie, de repositories en de blog van het project; de samenvatting beschrijft dezelfde architectuur — WebRTC voor transport, Yjs voor gedistribueerde toestand, het serverloze ontwerp beargumenteerd als schaalbaarheid en veerkracht, en het delen van modules als OER.

## Waarom het naast virtuele en remote laboratoria hoort

Het is een concrete implementatie van de opzet die de literatuur blijft beschrijven en zelden bouwt: echte apparatuur, toegang op afstand, meerdere studenten aan één opstelling, geen server om te onderhouden. Het draagt ook de [[pedagogy|pedagogiek]] op dezelfde manier als een werkbank — het ontwerpwerk zit in het klasbestand en de taken, niet in het platform — en dat is precies de leemte die de [[meta-analysis-systematic-review|scopingreview]] over remote laboratoria benoemt. En het plaatst [[llm|LLM]]-ondersteuning waar die literatuur het dunst is, binnen de labsessie in plaats van ernaast, met een uitdrukkelijke scheiding tussen de agent die bouwt en de agent die helpt.
