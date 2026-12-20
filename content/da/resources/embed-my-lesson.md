---
title: "EmbedMy Lesson"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-13T14:30:00-05:00"
type: resource
summary: "En open source-app og -connector til ChatGPT, Claude og Grok, der gør en beskrevet lektion til en spilbar H5P-aktivitet — en af 55 indholdstyper — direkte i chat-svaret og giver en .h5p-fil til Moodle eller WordPress tilbage."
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
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**EmbedMy Lesson** lægger H5P-forfatterskab ind i en AI-chat. Beskriv en quiz, en interaktiv video eller et forgrenet scenarie, og svaret indeholder en fungerende aktivitet, der kan afspilles med det samme, plus en `.h5p`-fil, der kan lægges ind i Moodle, WordPress eller et andet H5P-site. Det kører som connector til ChatGPT, Claude og Grok; adressen til en chat, der tager imod egne connectors, er `https://mcp.embed-my.org/mcp`.

## Hvad du kan gøre med det

**Byg en [[formative-assessment|kontrol]] uden at installere H5P.** En H5P-aktivitet kræver normalt et H5P-site at bygge den på. Her skriver chatten aktiviteten, og browseren bygger den, så en quiz med fem spørgsmål, en træk-ordene-opgave, et sæt dialogkort eller en interaktiv bog lander i svaret uden noget at hoste. Appen kender 55 H5P-indholdstyper, man kan bede om dem ved navn eller vælge en ud fra en beskrivelse.

**Lav dit eget materiale om til en aktivitet.** Udgangspunktet kan være et emne, indsat tekst, en PDF eller en video fra YouTube eller Vimeo. Ved video ser chatten ikke klippet: du angiver længden og hvad der siges, og den placerer spørgsmål på tidspunkter, som du derefter tjekker ved at afspille aktiviteten igennem.

**Tag resultatet med et andet sted hen.** Hvert kort downloader en standard `.h5p`-pakke, så et artefakt lavet i en chat kan leveres gennem institutionens eget [[learning-design|kursusdesign]] og LMS.

**Iterér ved at spørge.** "Gør det andet spørgsmål lettere" giver et nyt kort med den ændrede aktivitet i stedet for en editorsession.

## Hvem det er til

Undervisere og undervisningsdesignere, der vil have H5P-agtig interaktivitet, men ikke en server, en plugin-installation eller en H5P-editor at lære. Det passer også til alle, der allerede bruger [[generative-ai|generativ AI]] til undervisningsmateriale og vil have output i et flytbart format i stedet for en mur af tekst. En chatapp, der accepterer connectors, er den eneste forudsætning, og det abonnement er den reelle pris.

## Noter og forbehold

Det er gratis, MIT-licenseret og kræver ingen konto; sitet siger, at filer bliver på enheden, og at serveren intet gemmer, med detaljer på dets side om privatliv. Effektivitetsclaimet — at omkring 70% af en aktivitet skrives af browserbyggeriet, 1,730 tokens mod 5,680 for samme lektion spurgt direkte — er projektets eget mål for [[llm|model]]-output, brugbart som retning snarere end som benchmark. De genererede spørgsmål er chattens, så hver aktivitet skal tjekkes, før eleverne møder den. Pakkerne bygges med aktuelle H5P-biblioteker og kræver Moodle 4.5.11, 5.0.7, 5.1.4 eller nyere, eller WordPress-H5P-pluginnet 1.17 eller nyere. Sitet er ikke tilknyttet H5P Group.

## Relaterede begreber

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
