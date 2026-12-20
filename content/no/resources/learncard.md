---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "En åpen kildekode-lommebok, SDK og nettverk for W3C Verifiable Credentials, med en CLI og en agentferdighet for å utstede merker og en MCP-kobling som lar Claude eller ChatGPT lese en elevs bevis og lagre øktsammendrag tilbake som verifiserbare poster."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**LearnCard** er Learning Economy Foundations åpen kildekode-forsøk på en [[learner-identity|livslang læringsjournal]] som støtter [[lifelong-learning|livslang læring]] og som eleven eier i stedet for institusjonen: en lommebokapp på web, iOS og Android pluss et SDK og et nettverk for å utstede W3C Verifiable Credentials, vanligvis Open Badges 3.0, slik at et merke som er hentet i ett system kan verifiseres i et annet uten å kontakte utstederen.

## Hva du kan gjøre med den

**Utsted et bevis til alle med en e-postadresse.** Flyten er utsteder → bevis → innehaver → verifiserer. `send()` leverer til en profil, en DID eller en e-post eller telefon via en Universal Inbox som gir mottakeren en innløsningslenke; når beviset hentes, lagres det kryptert under en DID innehaveren kontrollerer. Utstederen kan markere statusen til et bevis, men kan ikke nå inn i innehaverens kopi av dataene.

**Gi en AI-assistent elevens faktiske journal.** MCP-koblingen på `https://mcp.learncard.ai/` lar Claude (Pro eller høyere) eller ChatGPT (Plus eller høyere) lese en elevs bevis med samtykke, slik at veiledning kan bygge på det personen beviselig har gjort — og lagre et øktsammendrag tilbake som et verifiserbart bevis. Eleven godkjenner tilgang ved tilkobling og kan koble fra.

**Bygg med det fra en agent.** `npx @learncard/cli skill install` skriver en LearnCard-ferdighet inn i et Claude Code-, Cursor- eller Codex-prosjekt, og dokumentasjonen publiserer `llms.txt`, `llms-full.txt` og hvilken som helst side som `.md`. CLI-en returnerer én JSON-linje per kommando, nekter skriving uten `--write`, og agentveiledningen er entydig: hold deg på `--network staging`, spør aldri, skriv aldri ut seed-ordet.

**Bruk [[open-source|åpen kildekode]]-delene uten de hostede.** Lommeboken, SDK-en og nettverkskomponentene ligger i ett MIT-repositorium; søsterplattformen LearnCloud er en hostet LER-tjeneste.

## Hvem den er for

Studieadministrasjon, programdesignere og [[edtech-platform|plattform]]team som vil ha flyttbare mikrokrediteringer; utviklere som bygger veiledere eller dashbord på elevjournaler; elever som vil ha én lommebok på tvers av skoler, klubber og arbeidsgivere.

## Merknader og forbehold

AI-funksjonene hviler på betalte chatnivåer, og koblingen leser bare en lommebok hvis eleven gir tillatelse. Utstedelse i produksjon er en handling i den virkelige verden: agentdokumentasjonen sier at en sending ikke kan tilbakekalles, og seed-ordet i `.env`-filen i en mappe er utstederens hele myndighet, så CLI-ens regel om å starte på staging er ikke seremoni. Digitale merker har en lang historie med lav oppslutning, og et standardformat løser verifisering, ikke hvorvidt noen verifiserer.

Den samme stiftelsen driver LearnCloud, ScoutPass (World Scoutings lommebok, som den sier utstedte over 70,000 merker i sin første uke), SuperSkills! med LEGO Foundation, Metaversity, Skills Bridge og Internet of Education.

## Tilknyttede begreper

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
