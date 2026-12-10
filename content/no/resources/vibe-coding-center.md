---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "En feltguide for undervisere til å bygge et statisk undervisningsnettsted med en AI-kodeassistent: fire Markdown-instruksjonsfiler for design, sikkerhet, studentpersonvern og reparasjon, pluss et bibliotek med agentklare ferdigheter og en nedlastbar pakke."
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
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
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


*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**The Vibe-Coding Center** er Miguel Guhlins gratis feltguide for en [[teacher-role|lærer]] som vil [[vibe-coding|vibe-kode]] et lite statisk undervisningsnettsted med en AI-kodeassistent – en utgangsbillett, en quiz, en klasseportefølje – uten å sende med en eksponert API-nøkkel eller studentdata på kjøpet.

## Hva du kan bruke den til

Fire instruksjonsfiler bærer veiledningen: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` og en nyere fjerde guide, Vibe-Code Rescue, for å stabilisere et prosjekt som stadig går i stykker. Last dem ned i roten av et prosjekt sammen med en utfylt `PROJECT_BRIEF.md` som beskriver hva du bygger og hvem det er for, og be deretter assistenten lese og anvende alle fire; guiden er tydelig på at tilstedeværelse ikke er aktivering, så filene må navngis i forespørselen. Lesbare guider forklarer hver av dem, inkludert en gjennomgang av fire sjekker før du deler: samle inn mindre studentdata, inspiser en eksponert API-nøkkel, tilpass et verktøys design til læringsoppgaven, og reproduser og reparer en feil før du stoler på rettelsen.

Ved siden av guidene ligger et bibliotek med 25 gjenbrukbare ferdigheter som dekker arbeidsflyter for læring, skriving, belegg og apputvikling, hver levert som Markdown med en oppsettprompt og en bruksprompt, pluss konseptskisser og helteillustrasjoner som antyder snarere enn leverer ferdige apper. Hver ferdighet kan også opprettes inne i et prosjekt som en agentferdighet. Den komplette pakken inneholder de fire fremhevede guidene, 29 agentklare ferdighetsfiler når guidene selv telles med, SecureVCC-referansen og opphavsfilene, pekereksempler for både AGENTS.md og CLAUDE.md, heltekunst og begge de visuelle forklaringene, og nettstedets kildekode med skript for ressursgjennomgang og gjenoppbygging. Et SHA-256-manifest følger med nedlastingen, og lesing krever ingen konto.

Den medfølgende [EduSynth Hub-eksempelsiden](https://mguhlin.github.io/funquiz/examples.html) viser resultatene som fungerende statiske verktøy snarere enn skjermbilder: en utgangsbillett-generator som skriver et spørsmål på et valgt SOLO Taxonomy-nivå, en studentportefølje som er en enkelt HTML-fil på GitHub Pages, og et søkbart bibliotek med ressurser for profesjonell utvikling, alt som kjører klientside uten LMS-innlogging.

## Hvem den er for

Lærere og [[learning-design|undervisningsdesignere]] i [[k-12|grunnskole, videregående]] og [[higher-ed|høyere utdanning]] som kan beskrive verktøyet de vil ha og er villige til å sjekke det assistenten produserte. Den passer også en avdeling som vil ha én felles sjekkliste før noen publiserer et studentrettet verktøy, og undervisere som lærer bort [[ai-literacy|AI-kompetanse]] gjennom å bygge snarere enn gjennom kritikk.

## Merknader og forbehold

Senteret er veiledning, ikke et samsvarsprodukt: utdanningsguiden skiller tekniske sikkerhetstiltak fra juridisk vurdering og skolens godkjenning, så en teknisk gjennomgang ikke erstatter noen av dem. Sikkerhetsguiden ber om kildebelegg og trygge syntetiske tester i stedet for å behandle en skjult knapp, en fungerende innlogging eller en ren skannerrapport som bevis på at privat informasjon er beskyttet. Gjenoppbygging av de publiserte HTML-sidene krever Python og avhengigheten som står i `requirements.txt`, som er en byggavhengighet og ikke en besøksavhengighet. Repoet er MIT-lisensiert, mens kunstverk fra tredjeparter og de lenkede prosjektene beholder sine egne vilkår, dokumentert i `CREDITS.md`; nettstedet krediterer designforbedringen til unslop av Damir Sokolovsky under CC BY 4.0.
