---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Een opensource-wallet, SDK en netwerk voor W3C Verifiable Credentials, met een CLI en agentskill voor het uitgeven van badges en een MCP-connector waarmee Claude of ChatGPT de credentials van een lerende kan lezen en sessiesamenvattingen kan opslaan als verifieerbare records."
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
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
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

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**LearnCard** is de opensourcepoging van de Learning Economy Foundation tot een [[learner-identity|levenslang leerrecord]] voor [[lifelong-learning|levenslang leren]], dat de lerende bezit in plaats van de instelling: een wallet-app op web, iOS en Android plus een SDK en netwerk voor het uitgeven van W3C Verifiable Credentials, meestal Open Badges 3.0, zodat een badge die in het ene systeem is geclaimd in het andere kan worden geverifieerd zonder de uitgever te bellen.

## Wat u ermee kunt doen

**Geef een credential uit aan iedereen met een e-mailadres.** De flow is uitgever → credential → houder → verifieerder. `send()` levert aan een profiel, een DID, of een e-mailadres of telefoonnummer via een Universal Inbox die de ontvanger een claimlink geeft; bij claimen wordt de credential versleuteld opgeslagen onder een DID die de houder beheert. De uitgever kan de status van een credential markeren maar niet in de kopie van de houder komen.

**Geef een AI-assistent het werkelijke record van de lerende.** De MCP-connector op `https://mcp.learncard.ai/` laat Claude (Pro of hoger) of ChatGPT (Plus of hoger) met toestemming de credentials van een lerende lezen, zodat begeleiding kan voortbouwen op wat iemand aantoonbaar heeft gedaan — en een sessiesamenvatting kan opslaan als verifieerbare credential. De lerende keurt toegang goed bij het verbinden en kan de verbinding verbreken.

**Bouw ermee vanuit een agent.** `npx @learncard/cli skill install` schrijft een LearnCard-skill in een Claude Code-, Cursor- of Codex-project, en de documentatie publiceert `llms.txt`, `llms-full.txt` en elke pagina als `.md`. De CLI geeft één JSON-regel per commando terug, weigert schrijfacties zonder `--write`, en de agentrichtlijnen zijn ondubbelzinnig: blijf op `--network staging`, vraag nooit om invoer, print nooit de seed.

**Gebruik de [[open-source|opensource]]-delen zonder de gehoste.** De wallet, de SDK en de netwerkcomponenten zitten in één MIT-repository; het zusterplatform LearnCloud is een gehoste LER-dienst.

## Voor wie het is

Registrars, programmamakers en [[edtech-platform|platform]]teams die overdraagbare microcredentials willen; ontwikkelaars die tutors of dashboards op leerrecords bouwen; lerenden die één portemonnee willen over scholen, clubs en werkgevers heen.

## Opmerkingen en kanttekeningen

De AI-gerichte functies leunen op betaalde chatniveaus, en de connector leest een wallet alleen als de lerende dat toestaat. Uitgeven in productie is een handeling in de echte wereld: de agentdocumentatie zegt dat een verzending niet kan worden teruggedraaid, en de seed in de `.env` van een map is de volledige bevoegdheid van de uitgever, dus de staging-first-regel van de CLI is geen formaliteit. Digitale badges kennen een lange geschiedenis van geringe opname, en een standaardformaat lost verificatie op, niet of iemand verifieert.

Dezelfde stichting runt LearnCloud, ScoutPass (de wallet van World Scouting, die volgens haar in de eerste week meer dan 70,000 badges uitgaf), SuperSkills! met de LEGO Foundation, Metaversity, de Skills Bridge en het Internet of Education.

## Gerelateerde concepten

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
