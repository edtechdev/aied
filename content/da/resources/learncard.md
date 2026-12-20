---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "En open source-tegnebog, SDK og netværk til W3C Verifiable Credentials med en CLI og et agentskill til at udstede badges og en MCP-connector, der lader Claude eller ChatGPT læse en learners kvalifikationer og gemme sessionsresuméer tilbage som verificerbare poster."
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
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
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

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**LearnCard** er Learning Economy Foundations open source-forsøg på en [[learner-identity|bærbar læringsrecord]], der understøtter [[lifelong-learning|livslang læring]], og som den lærende har i hånden i stedet for institutionen: en tegnebogsapp på web, iOS og Android plus et SDK og et netværk til at udstede W3C Verifiable Credentials, oftest Open Badges 3.0, så et badge, der er hentet i ét system, kan verificeres i et andet uden at ringe til udstederen.

## Hvad du kan gøre med det

**Udsted en kvalifikation til alle med en e-mailadresse.** Flowet er udsteder → kvalifikation → indehaver → verifikator. `send()` leverer til en profil, en DID eller en e-mail eller telefon gennem en Universal Inbox, der giver modtageren et claim-link; når det hentes, gemmes kvalifikationen krypteret under en DID, som indehaveren kontrollerer. Udstederen kan markere en kvalifikations status, men kan ikke nå ind i indehaverens kopi af dataene.

**Giv en AI-assistent den lærendes faktiske record.** MCP-connectoren på `https://mcp.learncard.ai/` lader Claude (Pro eller højere) eller ChatGPT (Plus eller højere) læse en learners kvalifikationer med samtykke, så vejledning kan bygge på det, personen beviseligt har gjort — og gemme et sessionsresumé tilbage som en verificerbar kvalifikation. Den lærende godkender adgang ved forbindelsen og kan afbryde den.

**Byg med det fra en agent.** `npx @learncard/cli skill install` skriver et LearnCard-skill ind i et Claude Code-, Cursor- eller Codex-projekt, og dokumentationen publicerer `llms.txt`, `llms-full.txt` og enhver side som `.md`. CLI'en returnerer én JSON-linje pr. kommando, afviser skrivninger uden `--write`, og agentvejledningen er entydig: bliv på `--network staging`, spørg aldrig, udskriv aldrig seedet.

**Brug [[open-source|open source]]-delene uden de hostede.** Tegnebogen, SDK'et og netværkskomponenterne ligger i ét MIT-repository; søsterplatformen LearnCloud er en hostet LER-tjeneste.

## Hvem det er til

Registratorer, programdesignere og [[edtech-platform|platform]]teams, der vil have flytbare mikrokvalifikationer; udviklere, der bygger vejledere eller dashboards på learner records; og lærende, der vil have én tegnebog på tværs af skoler, klubber og arbejdsgivere.

## Noter og forbehold

De AI-vendte funktioner hviler på betalte chat-niveauer, og connectoren læser kun en tegnebog, hvis den lærende giver lov. Udstedelse i produktion er en handling i den virkelige verden: agentdokumentationen siger, at en afsendelse ikke kan kaldes tilbage, og seedet i en mappe `.env` er udstederens hele autoritet, så CLI'ens staging-først-regel er ikke ceremoni. Digitale badges har en lang historie med lav tilslutning, og et standardformat løser verifikation, ikke om nogen verificerer.

Samme fond driver LearnCloud, ScoutPass (World Scoutings tegnebog, som den siger udstedte over 70,000 badges i sin første uge), SuperSkills! med LEGO Foundation, Metaversity, Skills Bridge og Internet of Education.

## Relaterede begreber

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
