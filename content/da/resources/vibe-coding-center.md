---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "En undervisers feltguide til at bygge et statisk uddannelsessite med en AI-kodeassistent: fire Markdown-instruktionsfiler til design, sikkerhed, elevprivatliv og genopretning, plus et bibliotek af agentklare skills og en downloadbar bundle."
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
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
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


*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**Vibe-Coding Center** er Miguel Guhlins gratis feltguide til en [[teacher-role|lærer]], der vil [[vibe-coding|vibe-kode]] et lille statisk uddannelsessite med en AI-kodeassistent — en exit ticket, en quiz, en klasseportfolio — uden at sende en blottet API-nøgle eller elevdata med.

## Hvad du kan gøre med det

Fire instruktionsfiler bærer vejledningen: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` og en nyere fjerde guide, Vibe-Code Rescue, til at stabilisere et projekt, der bliver ved med at gå i stykker. Download dem ned i en projektrod sammen med en udfyldt `PROJECT_BRIEF.md`, der beskriver, hvad du bygger, og hvem det tjener, og bed derefter assistenten om at læse og anvende alle fire; guiden er udtrykkelig om, at tilstedeværelse ikke er aktivering, så filerne skal navngives i anmodningen. Læsbare guider forklarer hver af dem, herunder en gennemgang af fire tjek, før du deler: indsaml færre elevdata, inspicér en blottet API-nøgle, tilpas et værktøjs design til dets læringsopgave, og reproducer og ret en fejl, før du stoler på rettelsen.

Ved siden af guiderne ligger et bibliotek med 25 genbrugelige skills, der dækker arbejdsgange for læring, skrivning, evidens og app-udvikling, hver leveret som Markdown med en opsætningsprompt og en brugsprompt, plus konceptskitser og hero-illustrationer, der antyder frem for at levere færdige apps. Hver skill kan også oprettes inde i et projekt som en agent-skill. Den komplette bundle indeholder de fire fremhævede guider, 29 agentklare skill-filer inklusive guiderne selv, SecureVCC-reference- og proveniensfiler, pointer-eksempler til både AGENTS.md og CLAUDE.md, hero-art og begge de visuelle forklaringer samt sitets kildekode med scripts til ressourcegennemgang og genopbygning. Et SHA-256-manifest følger med downloadet, og læsning kræver ingen konto.

Den ledsagende [EduSynth Hub-eksempelside](https://mguhlin.github.io/funquiz/examples.html) viser resultaterne som fungerende statiske værktøjer frem for skærmbilleder: en exit ticket-generator, der skriver et spørgsmål på et valgt SOLO Taxonomy-niveau, en studenterportfolio, der er én HTML-fil på GitHub Pages, og et søgbart bibliotek af faglige udviklingsressourcer, alle kørende klientside uden LMS-login.

## Hvem den er for

Lærere og [[learning-design|undervisningsdesignere]] i [[k-12|K-12]] og [[higher-ed|videregående uddannelse]], der kan beskrive det værktøj, de vil have, og er villige til at tjekke, hvad assistenten producerede. Den passer også til en afdeling, der vil have én fælles tjekliste, før nogen publicerer et elevvendt værktøj, og til undervisere, der underviser i [[ai-literacy|AI-kompetence]] gennem byggeri frem for gennem kritik.

## Noter og forbehold

Centeret er vejledning, ikke et compliance-produkt: uddannelsesguiden adskiller tekniske sikkerhedsforanstaltninger fra juridisk gennemgang og skoleautorisation, så en teknisk gennemgang erstatter ingen af delene. Sikkerhedsguiden beder om kildebevis og sikre syntetiske tests frem for at behandle en skjult knap, et fungerende login eller en ren scannerrapport som bevis for, at private oplysninger er beskyttet. Genopbygning af de publicerede HTML-sider kræver Python og den afhængighed, der er angivet i `requirements.txt`, hvilket er en buildafhængighed og ikke en besøgsafhængighed. Repositoriet er MIT-licenseret, mens tredjeparts artwork og de linkede projekter beholder deres egne vilkår, dokumenteret i `CREDITS.md`; sitet krediterer designforfining til unslop af Damir Sokolovsky under CC BY 4.0.
