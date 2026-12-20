---
title: "EmbedMy Lesson"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-13T14:50:00-05:00"
type: resource
summary: "En öppen källkodsapp och anslutning för ChatGPT, Claude och Grok som gör en beskriven lektion till en spelbar H5P-aktivitet — vilken som helst av 55 innehållstyper — direkt i chattens svar, och lämnar tillbaka en `.h5p`-fil för Moodle eller WordPress."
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
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**EmbedMy Lesson** lägger H5P-författande inuti en AI-chatt. Beskriv ett quiz, en interaktiv video eller ett förgrenat scenario och svaret bär en fungerande aktivitet som spelas på plats, plus en `.h5p`-fil att lägga in i Moodle, WordPress eller någon annan H5P-sajt. Det körs som en anslutning för ChatGPT, Claude och Grok; adressen för en chatt som tar egna anslutningar är `https://mcp.embed-my.org/mcp`.

## Vad du kan göra med den

**Bygg en [[formative-assessment|kontroll]] utan H5P-installation.** En H5P-aktivitet behöver normalt en H5P-sajt att författas på. Här skrivs aktiviteten av chatten och byggs i webbläsaren, så ett quiz med fem frågor, en uppgift där man drar ord, en uppsättning dialogkort eller en interaktiv bok kommer i svaret utan något att hosta. Appen känner till 55 H5P-innehållstyper, frågar efter dem vid namn eller väljer en från en beskrivning.

**Gör eget material till en aktivitet.** Utgångspunkten kan vara ett ämne, inklistrad text, en PDF eller en video från YouTube eller Vimeo. För video tittar chatten inte på klippet: du anger dess längd och vad det säger, och den placerar frågor vid tidpunkter som du sedan kontrollerar genom att spela igenom aktiviteten.

**Ta resultatet någon annanstans.** Varje kort laddar ner ett standardpaket `.h5p`, så en artefakt gjord i en chatt kan levereras genom institutionens egen [[learning-design|kursdesign]] och LMS.

**Iterera genom att fråga.** ”Gör den andra frågan lättare” ger ett nytt kort med den ändrade aktiviteten i stället för en redigerarsession.

## Vem den är för

Lärare och instruktionsdesigners som vill ha H5P-liknande interaktivitet men inte en server, en plugin-installation eller en H5P-redigerare att lära sig. Den passar också den som redan använder [[generative-ai|generativ AI]] för lektionsmaterial och vill ha utdata i ett portabelt format i stället för en textvägg. En chattapp som tar anslutningar är det enda förkravet, och den prenumerationen är den verkliga kostnaden.

## Anteckningar och förbehåll

Den är gratis, MIT-licensierad och kräver inget konto; sajten säger att filerna stannar på enheten och att servern inte behåller något, med detaljer på dess integritetssida. Effektivitetsanspråket — att ungefär 70% av en aktivitet skrivs av webbläsarbygget, 1,730 tokens mot 5,680 för samma lektion frågad rakt ut — är projektets egen mätning av [[llm|modell]]utdata, användbart som riktning snarare än som måttstock. De genererade frågorna är chattens, så varje aktivitet behöver granskas innan elever möter den. Paketen byggs med aktuella H5P-bibliotek och kräver Moodle 4.5.11, 5.0.7, 5.1.4 eller senare, eller WordPress H5P-tillägget 1.17 eller senare. Sajten är inte knuten till H5P Group.

## Anslutna begrepp

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
