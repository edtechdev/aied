---
title: "EmbedMy Lesson"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-13T14:50:00-05:00"
type: resource
summary: "En åpen kildekode-app og -kobling for ChatGPT, Claude og Grok som gjør en beskrevet leksjon om til en spillbar H5P-aktivitet — hvilken som helst av 55 innholdstyper — inne i chatsvaret, og gir tilbake en .h5p-fil for Moodle eller WordPress."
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
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**EmbedMy Lesson** legger H5P-oppretting inn i en AI-chat. Beskriv en quiz, en interaktiv video eller et forgrenet scenario, og svaret inneholder en fungerende aktivitet som spilles av der den står, pluss en `.h5p`-fil du kan legge inn i Moodle, WordPress eller et annet H5P-nettsted. Den kjører som en kobling for ChatGPT, Claude og Grok; adressen for en chat som tar egendefinerte koblinger, er `https://mcp.embed-my.org/mcp`.

## Hva du kan gjøre med den

**Bygg en [[formative-assessment|sjekk]] uten å installere H5P.** En H5P-aktivitet trenger vanligvis et H5P-nettsted å forfatte den på. Her skrives aktiviteten av chatten og bygges i nettleseren, så en quiz med fem spørsmål, en dra-ordene-oppgave, et sett dialogkort eller en interaktiv bok kommer i svaret uten noe å hoste. Appen kjenner 55 H5P-innholdstyper, spør etter dem ved navn eller velger en fra en beskrivelse.

**Gjør ditt eget materiale om til en aktivitet.** Utgangspunktet kan være et tema, innlimt tekst, en PDF eller en video fra YouTube eller Vimeo. For video ser ikke chatten klippet: du oppgir lengden og hva det handler om, og den plasserer spørsmål på tidspunkter du deretter kontrollerer ved å spille aktiviteten gjennom.

**Ta resultatet med deg til et annet sted.** Hvert kort laster ned en standard `.h5p`-pakke, så et artefakt laget i en chat kan leveres gjennom institusjonens egen [[learning-design|kursdesign]] og LMS.

**Iterer ved å spørre.** «Gjør det andre spørsmålet enklere» gir et nytt kort med den endrede aktiviteten i stedet for en økt i en editor.

## Hvem den er for

Undervisere og instruksjonsdesignere som vil ha H5P-lignende interaktivitet, men ikke en server, en plugin-installasjon eller en H5P-editor å lære seg. Den passer også for alle som allerede bruker [[generative-ai|generativ AI]] til undervisningsmateriell og vil ha resultatet i et flyttbart format i stedet for en vegg av tekst. En chatapp som godtar koblinger, er den eneste forutsetningen, og det abonnementet er den reelle kostnaden.

## Merknader og forbehold

Den er gratis, MIT-lisensiert og krever ingen konto; nettstedet sier at filene blir liggende på enheten og at serveren ikke beholder noe, med detaljer på personvernsiden. Effektivitetspåstanden — at rundt 70 % av en aktivitet skrives av nettleserbyggingen, 1,730 tokens mot 5,680 for den samme leksjonen spurt rett ut — er prosjektets egen måling av [[llm|modell]]-utdata, nyttig som retning snarere enn som referansepunkt. De genererte spørsmålene er chatterens, så hver aktivitet må kontrolleres før elever møter den. Pakkene bygges med gjeldende H5P-biblioteker og krever Moodle 4.5.11, 5.0.7, 5.1.4 eller nyere, eller WordPress H5P-plugin 1.17 eller nyere. Nettstedet er ikke tilknyttet H5P Group.

## Tilknyttede begreper

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
