---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "En öppen källkodsplånbok, SDK och ett nätverk för W3C Verifiable Credentials, med ett CLI och en agentskill för att utfärda badges och en MCP-anslutning som låter Claude eller ChatGPT läsa en elevs meriter och spara sessionssammanfattningar tillbaka som verifierbara poster."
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
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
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

*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**LearnCard** är Learning Economy Foundations öppen källkods-försök till en [[learner-identity|livslång lärandepost]] som stöder [[lifelong-learning|livslångt lärande]] och som eleven äger i stället för institutionen: en plånboksapp på webb, iOS och Android plus ett SDK och ett nätverk för att utfärda W3C Verifiable Credentials, vanligen Open Badges 3.0, så att en badge som hämtats i ett system kan verifieras i ett annat utan att fråga utfärdaren.

## Vad du kan göra med den

**Utfärda en merit till vem som helst med en e-postadress.** Flödet är utfärdare → merit → innehavare → verifierare. `send()` levererar till en profil, ett DID, eller en e-post eller telefon via en Universal Inbox som ger mottagaren en claimlänk; när den hämtas lagras meriten krypterad under ett DID som innehavaren kontrollerar. Utfärdaren kan markera en merits status men kan inte nå in i innehavarens kopia av data.

**Ge en AI-assistent elevens faktiska post.** MCP-anslutningen på `https://mcp.learncard.ai/` låter Claude (Pro eller högre) eller ChatGPT (Plus eller högre) läsa en elevs meriter med samtycke, så handledning kan bygga på vad personen bevisligen har gjort — och spara en sessionssammanfattning tillbaka som en verifierbar merit. Eleven godkänner åtkomst vid anslutning och kan koppla från.

**Bygg med den från en agent.** `npx @learncard/cli skill install` skriver en LearnCard-skill i ett Claude Code-, Cursor- eller Codex-projekt, och dokumentationen publicerar `llms.txt`, `llms-full.txt` och vilken sida som helst som `.md`. CLI:t returnerar en JSON-rad per kommando, vägrar skrivningar utan `--write`, och agentvägledningen är entydig: håll dig till `--network staging`, fråga aldrig, skriv aldrig ut seed.

**Använd [[open-source|öppen källkod]]-delarna utan de hostade.** Plånboken, SDK:t och nätverkskomponenterna finns i ett MIT-förråd; systerplattformen LearnCloud är en hostad LER-tjänst.

## Vem den är för

Studieadministratörer, programdesigners och [[edtech-platform|plattform]]team som vill ha portabla mikromeriter; utvecklare som bygger handledare eller instrumentpaneler på elevposter; elever som vill ha en plånbok över skolor, klubbar och arbetsgivare.

## Anteckningar och förbehåll

AI-funktionerna vilar på betalda chattnivåer, och anslutningen läser en plånbok bara om eleven ger tillstånd. Produktionsutfärdande är en handling i verkligheten: agentdokumentationen säger att en sändning inte kan återkallas, och seed i en mapps `.env` är utfärdarens hela behörighet, så CLI:ts staging-först-regel är inte ceremoni. Digitala badges har en lång historia av lågt upptag, och ett standardformat löser verifiering, inte huruvida någon verifierar.

Samma stiftelse driver LearnCloud, ScoutPass (World Scoutings plånbok, som den säger utfärdade över 70,000 badges under sin första vecka), SuperSkills! med LEGO Foundation, Metaversity, Skills Bridge och Internet of Education.

## Anslutna begrepp

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
