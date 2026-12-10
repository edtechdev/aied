---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Een veldgids voor docenten over het bouwen van een statische onderwijssite met een AI-codeerassistent: vier Markdown-instructiebestanden voor ontwerp, beveiliging, leerlingprivacy en herstel, plus een bibliotheek met agent-klare skills en een downloadbaar pakket."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**The Vibe-Coding Center** is Miguel Guhlins gratis veldgids voor een [[teacher-role|docent]] die met een AI-codeerassistent een kleine statische onderwijssite wil [[vibe-coding|vibe-coden]] — een exit ticket, een quiz, een klasportfolio — zonder daarbij een blootgestelde API-sleutel of leerlinggegevens mee te leveren.

## Wat u ermee kunt doen

Vier instructiebestanden dragen de begeleiding: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md`, en een nieuwer vierde bestand, Vibe-Code Rescue, om een project te stabiliseren dat maar blijft stuklopen. Download ze naar de hoofdmap van een project, samen met een ingevulde `PROJECT_BRIEF.md` die vastlegt wat u bouwt en voor wie, en vraag de assistent ze alle vier te lezen en toe te passen; de gids zegt uitdrukkelijk dat aanwezigheid geen activering is, dus de bestanden moeten in het verzoek worden genoemd. Leesbare gidsen leggen elk bestand uit, inclusief een doorloop met vier controles voordat u deelt: minder leerlinggegevens verzamelen, een blootgestelde API-sleutel inspecteren, het ontwerp van een tool laten passen bij de leertaak, en een bug reproduceren en verhelpen voordat u de oplossing vertrouwt.

Naast de gidsen staat een bibliotheek van 25 herbruikbare skills voor leren, schrijven, bewijs en app-ontwikkeling, elk geleverd als Markdown met een installatieprompt en een gebruiksprompt, plus conceptschetsen en hero-illustraties die kant-en-klare apps suggereren in plaats van ze te leveren. Elke skill kan ook binnen een project als agent-skill worden aangemaakt. Het complete pakket bevat de vier uitgelichte gidsen, 29 agent-klare skillbestanden inclusief de gidsen zelf, de SecureVCC-referentie- en herkomstbestanden, voorbeeldverwijzingen voor zowel AGENTS.md als CLAUDE.md, hero-art en beide visuele uitleggers, en de sitiebron met scripts voor resourcebeoordeling en herbouw. Bij de download hoort een SHA-256-manifest, en lezen vereist geen account.

De bijbehorende pagina met [EduSynth Hub-voorbeelden](https://mguhlin.github.io/funquiz/examples.html) toont de resultaten als werkende statische tools in plaats van screenshots: een generator voor exit tickets die een vraag op een gekozen niveau van de SOLO-taxonomie schrijft, een studentenportfolio dat één HTML-bestand op GitHub Pages is, en een doorzoekbare bibliotheek met professionaliseringsmateriaal, allemaal client-side draaiend zonder LMS-login.

## Voor wie het is

Docenten en [[learning-design|onderwijsontwerpers]] in het [[k-12|basis-, voortgezet]] en [[higher-ed|hoger onderwijs]] die kunnen beschrijven welke tool ze willen en bereid zijn te controleren wat de assistent heeft opgeleverd. Het past ook bij een vakgroep die één gedeelde checklist wil voordat iemand een tool voor studenten publiceert, en bij docenten die [[ai-literacy|AI-geletterdheid]] onderwijzen via bouwen in plaats van via kritiek.

## Opmerkingen en kanttekeningen

Het centrum is begeleiding, geen nalevingsproduct: de onderwijsgids scheidt technische waarborgen van juridische toetsing en autorisatie door de school, dus een technische beoordeling vervangt geen van beide. De beveiligingsgids vraagt om bronbewijs en veilige synthetische tests in plaats van een verborgen knop, een werkende login of een schoon scannerrapport te behandelen als bewijs dat privé-informatie beschermd is. Het herbouwen van de gepubliceerde HTML-pagina's vereist Python en de afhankelijkheid die in `requirements.txt` staat, wat een bouwafhankelijkheid is en geen bezoekersafhankelijkheid. De repository is MIT-gelicenseerd, terwijl artwork van derden en de gelinkte projecten hun eigen voorwaarden houden, gedocumenteerd in `CREDITS.md`; de site schrijft de ontwerpverfijning toe aan unslop van Damir Sokolovsky onder CC BY 4.0.
