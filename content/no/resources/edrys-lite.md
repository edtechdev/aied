---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Et åpent, nettleserbasert klasserom for fjernlaboratorier: studentene blir med via en lenke, deler ekte utstyr på en stasjon og arbeider sammen i rom, med en lokal utviklingsserver som lar en AI-agent bygge laben og en veilederagent svare studentene underveis."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**edrys-Lite** er et klasserom for fjernlaboratorier som kjører helt i nettleseren. En [[teacher-role|lærer]] skriver en klasse som en `lab.yml`-fil som navngir rommene, stasjonene og modulene; studentene åpner en lenke, og den som har stasjonen, deler ekte utstyr — en Arduino, en robot, et serielt instrument — med alle i rommet over en peer-to-peer-forbindelse. Det er ingenting å installere på en server, ingen database og ingen konto: identiteten er et nøkkelpar som genereres i nettleseren, og klassetilstanden synkroniseres med en CRDT, slik at to studenter som redigerer den samme koden, ikke overskriver hverandre.

Der WebRTC blokkeres av et nettverk, kan klassen i stedet falle tilbake på et WebSocket-relé, som er den ene infrastrukturdelen en institusjon kan måtte drifte selv.

## Hva du kan bruke den til

En **stasjon** er en nettleserfane knyttet til maskinvare. Et **rom** grupperer studenter og kan flyttes, deles i grupperom eller låses slik at bare læreren flytter folk mellom dem. En **modul** er et panel — en editor, en terminal, en seriell plotter, en videoflate, en quiz — og modulene snakker med hverandre gjennom et lite sanntids-API, slik at målinger fra en stasjon kan dukke opp i en students diagram, og en students kode kan kjøre på stasjonens kort. Prosjektet leverer et bibliotek med moduler og labmaler: innebygde systemer for et kurs ved TU Bergakademie Freiberg, ROS2-robotikk, en web-serial-startpakke og en Arduino Alvik-mal.

Dette gjør det til et [[virtual-labs|fjernlaboratorium]] for klassene som faktisk har maskinvare, men ikke nok av den, snarere enn en [[simulation|simulator]]. Apparaturen forblir ekte; det som flytter på nettet, er benken, køen og rommet.

### De to agentene

Prosjektet la til et AI-lag sent i 2026, og de to agentene er bevisst asymmetriske.

**En læreragent** kjører i den lokale utviklingsserveren (`edrys-dev`) og er din egen kodeagent — Claude Code eller Copilot — koblet til over MCP. Den redigerer `lab.yml` og modulene dine fra et chatpanel som ligger ved siden av den levende klassen, og den kan lese den kjørende klassen: rom, brukere, hvilken modul som sendte hvilken melding, og feilene fra din egen kode. En «Execute»-knapp som ikke er koblet til noe, blir synlig som en melding som aldri kom fram, snarere enn som en gjetning ut fra konfigurasjonen.

**En [[pedagogical-agent|veilederagent]]** tilbys studentene med en knapp øverst i klassen. Den svarer på spørsmål om laben på studentens språk, gir hint snarere enn løsninger, og leser gjeldende `lab.yml` og det modulene i studentens rom deler. En `tutor.md` ved siden av labfilen styrer den — «oppgave 2 handler om forsinkelsesverdiene, ikke oppgi tallene» — og studentene får aldri den filen.

Hvert spørsmål starter en egen prosess uten verktøy, uten MCP-servere og uten noen av innstillingene dine, i en tom mappe, slik at en student ikke kan nå filene dine eller skallet ditt gjennom veilederen. For agenter som ikke har en enkelt «ingen verktøy»-bryter, deaktiverer serveren hvert verktøy og forkaster ethvert svar som likevel brukte ett. Frekvensbegrensninger gjelder per student per time og per klasse, chatten er kryptert mellom nettleseren og lærerfanen, og studentene får vite at en AI svarer, og at læreren kan lese samtalen.

## Hvem den er for

Kurs som allerede eier apparatur og ikke kan gi alle plass ved den: innebygde systemer, robotikk, reguleringsteknikk og instrumentering, og skoleversjonen av det samme problemet, der én enkelt Arduino betjener en klasse. Den er også for utviklere som vil bygge labmoduler snarere enn en plattform — modulene er vanlige webkomponenter, og klassefilen er et kort YAML-dokument.

## Merknader og forbehold

Programvaren er gratis under Mozilla Public License 2.0. **Agentene er ikke gratis i samme forstand**: hvert spørsmål bruker kreditt på den kontoen agenten er innlogget på, og å svare en klasse på en personlig Claude- eller [[generative-ai|ChatGPT]]-plan kan bryte vilkårene, så en klasse trenger en API-nøkkel. Veilederen krever Node.js 20 eller nyere og en lokal kodeagent, noe som betyr at lærerens maskin er en del av klasserommet — fanen må stå åpen mens studentene arbeider.

Grensene er ærlige. Veilederen kan ikke se studentens skjerm eller terminal, så den ber dem lime inn utdata. `tutor.md` er ikke et hemmelig lager, fordi en målbevisst student kan overtale veilederen til å gjenta den. Begge agentene gjør feil, og prosjektet sier det selv: prøv laben som student i en annen nettleser først, les koden en agent har skrevet før den kjører på en stasjon, og følg med på spørsmålene i de første øktene.

Plattformen selv er beskrevet i et konferansekapitel — Dietrich, Zug, Aubel og Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, i Auer et al. (red.), Smart Technologies for an All-Electric Society (STE 2025), Springer, s. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Det kapitlet er ikke åpent tilgjengelig, så alt ovenfor kommer fra prosjektets egen dokumentasjon, repoer og blogg; abstraktet beskriver den samme arkitekturen — WebRTC til transport, Yjs til distribuert tilstand, den serverløse utformingen begrunnet med skalerbarhet og robusthet, og deling av moduler som OER.

## Hvorfor den hører hjemme ved siden av virtuelle og fjernlaboratorier

Det er en konkret implementasjon av ordningen litteraturen stadig beskriver og sjelden bygger: ekte apparatur, ekstern tilgang, flere studenter på ett oppsett, ingen server å drifte. Den bærer også [[pedagogy|pedagogikken]] på samme måte som en laboratoriebenk gjør — designarbeidet ligger i klassefilen og oppgavene, ikke i plattformen — og det er nettopp gapet [[meta-analysis-systematic-review|scopinggjennomgangen]] om fjernlaboratorier peker på. Og den plasserer [[llm|LLM]]-støtte der litteraturen er tynnest, inne i laboratoriesesjonen snarere enn ved siden av den, med en tydelig arbeidsdeling mellom agenten som bygger og agenten som hjelper.
