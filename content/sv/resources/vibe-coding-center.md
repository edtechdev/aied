---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "En fältguide för lärare till att bygga en statisk undervisningswebbplats med en AI-kodningsassistent: fyra Markdown-instruktionsfiler för design, säkerhet, elevers integritet och reparation, plus ett bibliotek med agent-redo skills och ett nedladdningsbart paket."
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
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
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


*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**The Vibe-Coding Center** är Miguel Guhlins gratis fältguide för en [[teacher-role|lärare]] som vill [[vibe-coding|vibe-koda]] en liten statisk undervisningssajt med en AI-kodningsassistent – en exit ticket, ett quiz, en klassportfolio – utan att skicka med en exponerad API-nyckel eller elevdata på köpet.

## Vad du kan göra med den

Fyra instruktionsfiler bär vägledningen: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` samt en nyare fjärde guide, Vibe-Code Rescue, för att stabilisera ett projekt som fortsätter att gå sönder. Ladda ner dem till en projektrot tillsammans med en ifylld `PROJECT_BRIEF.md` som dokumenterar vad du bygger och vem det är till för, och be sedan assistenten läsa och tillämpa alla fyra; guiden är tydlig med att närvaro inte är aktivering, så filerna måste namnges i förfrågan. Läsbara guider förklarar var och en, inklusive en genomgång av ”fyra kontroller innan du delar”: samla in mindre elevdata, granska en exponerad API-nyckel, anpassa ett verktygs design till dess lärandeuppgift, och återskapa och åtgärda en bugg innan du litar på fixen.

Vid sidan av guiderna finns ett bibliotek med 25 återanvändbara skills som täcker arbetsflöden för lärande, skrivande, evidens och apputveckling, var och en levererad som Markdown med en uppsättningsprompt och en användningsprompt, plus konceptskisser och hero-illustrationer som antyder snarare än levererar färdiga appar. Varje skill kan också skapas inne i ett projekt som en agentskill. Det kompletta paketet innehåller de fyra utvalda guiderna, 29 agent-redo skillfiler inklusive guiderna själva, SecureVCC:s referens- och proveniensfiler, pekarexempel för både `AGENTS.md` och `CLAUDE.md`, hero-bilder och båda de visuella förklaringarna, samt sajtens källkod med skript för resursgranskning och ombyggnad. Ett SHA-256-manifest följer med nedladdningen, och läsning kräver inget konto.

Den medföljande sidan [EduSynth Hub-exempel](https://mguhlin.github.io/funquiz/examples.html) visar resultaten som fungerande statiska verktyg i stället för skärmbilder: en generator för exit tickets som skriver en fråga på en vald nivå i SOLO-taxonomin, en studentportfolio som är en enda HTML-fil på GitHub Pages och ett sökbart bibliotek med resurser för kompetensutveckling, allt som körs på klientsidan utan LMS-inloggning.

## Vem den är för

Lärare och [[learning-design|instruktionsdesigners]] i [[k-12|K-12]] och [[higher-ed|högre utbildning]] som kan beskriva verktyget de vill ha och är villiga att kontrollera vad assistenten producerade. Den passar också en institution som vill ha en gemensam checklista innan någon publicerar ett elevvänt verktyg, och lärare som undervisar i [[ai-literacy|AI-kompetens]] genom att bygga i stället för genom kritik.

## Anteckningar och förbehåll

Centret är vägledning, inte en efterlevnadsprodukt: utbildningsguiden skiljer tekniska skyddsåtgärder från juridisk granskning och skolans godkännande, så en teknisk granskning ersätter inte någon av dem. Säkerhetsguiden begär källbevis och säkra syntetiska tester i stället för att behandla en dold knapp, en fungerande inloggning eller en ren skannerapport som bevis för att privat information är skyddad. Att bygga om de publicerade HTML-sidorna kräver Python och det beroende som listas i `requirements.txt`, vilket är ett byggberoende och inte ett beroende för besökaren. Repot är MIT-licensierat, medan tredjepartsbilder och de länkade projekten behåller sina egna villkor, dokumenterade i `CREDITS.md`; sajten krediterar designförfining till unslop av Damir Sokolovsky under CC BY 4.0.
