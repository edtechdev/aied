---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Et klasseværelse med åben kildekode, der kører i browseren, til fjernlaboratorier: studerende kommer ind via et link, deler rigtigt udstyr på en station og arbejder sammen i rum, med en lokal udviklingsserver hvor en AI-agent bygger laboratoriet, og en tutor-agent svarer de studerende undervejs."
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
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**edrys-Lite** er et klasseværelse til fjernlaboratorier, der kører helt i browseren. En [[teacher-role|lærer]] skriver en klasse som en `lab.yml`-fil, der navngiver dens rum, stationer og moduler; de studerende åbner et link, og den, der har stationen, deler rigtigt udstyr — en Arduino, en robot, et serielt instrument — med alle i rummet over en peer-to-peer-forbindelse. Der er intet at installere på en server, ingen database og ingen konto: identiteten er et nøglepar, der genereres i browseren, og klassens tilstand synkroniseres med en CRDT, så to studerende, der redigerer den samme kode, ikke overskriver hinanden.

Hvor et netværk blokerer WebRTC, kan klassen i stedet falde tilbage på et WebSocket-relay, og det er det ene stykke infrastruktur, som en institution kan have brug for at drive selv.

## Hvad du kan gøre med det

En **station** er en browserfane, der er knyttet til hardware. Et **rum** grupperer studerende og kan flyttes, deles op i breakouts eller låses, så kun læreren flytter folk mellem dem. Et **modul** er et panel — en editor, en terminal, en seriel plotter, en videoflade, en quiz — og moduler taler sammen gennem en lille realtids-API, så en stations målinger kan dukke op i en studerendes diagram, og en studerendes kode kan køre på stationens board. Projektet leverer et bibliotek af moduler og labskabeloner: indlejrede systemer til et kursus på TU Bergakademie Freiberg, ROS2-robotik, en web-serial-starter og en Arduino Alvik-skabelon.

Det gør det til et [[virtual-labs|fjernlaboratorium]] for de klasser, der faktisk har udstyr, men ikke nok af det, snarere end en [[simulation|simulator]]. Apparaturet forbliver virkeligt; det, der flytter online, er bænken, køen og rummet.

### De to agenter

Projektet tilføjede et AI-lag i slutningen af 2026, og de to agenter er bevidst asymmetriske.

En **læreragent** kører i den lokale udviklingsserver (`edrys-dev`) og er din egen coding-agent — Claude Code eller Copilot — forbundet via MCP. Den redigerer `lab.yml` og dine moduler fra et chatpanel ved siden af den kørende klasse, og den kan læse den kørende klasse: rum, brugere, hvilket modul der sendte hvilken besked, og fejlene fra din egen kode. En »Udfør«-knap, der ikke er koblet til nogen, bliver synlig som en besked, der aldrig nåede frem, i stedet for som et gæt ud fra konfigurationen.

En **[[pedagogical-agent|tutoragent]]** tilbydes de studerende med en knap i klasselinjen. Den svarer på spørgsmål om laboratoriet på den studerendes sprog, giver vink i stedet for løsninger og læser den aktuelle `lab.yml` og det, som modulerne i den studerendes rum deler. En `tutor.md` ved siden af labfilen styrer den — »opgave 2 handler om forsinkelsesværdierne, giv ikke tallene« — og de studerende får aldrig den fil.

Hvert spørgsmål starter en separat proces uden værktøjer, uden MCP-servere og uden nogen af dine indstillinger, i en tom mappe, så en studerende ikke kan nå dine filer eller din shell gennem tutoren. For agenter uden en enkelt »ingen værktøjer«-kontakt deaktiverer serveren hvert værktøj og kasserer ethvert svar, der alligevel brugte et. Der gælder hastighedsgrænser pr. studerende pr. time og pr. klasse, chatten er krypteret mellem browser og lærerfane, og de studerende får at vide, at en AI svarer, og at læreren kan læse samtalen.

## Hvem den er for

Kurser, der allerede ejer apparatur og ikke kan sætte alle ved den: indlejrede systemer, robotik, regulerings- og måleteknik og skoleversionen af det samme problem, hvor en enkelt Arduino betjener en klasse. Den er også for udviklere, der vil bygge labmoduler i stedet for en platform — modulerne er almindelige webkomponenter, og klassefilen er et kort YAML-dokument.

## Noter og forbehold

Softwaren er gratis under Mozilla Public License 2.0. **Agentene er ikke gratis i samme forstand**: hvert spørgsmål bruger kredit på den konto, agenten er logget ind på, og at svare en klasse på et personligt Claude- eller [[generative-ai|ChatGPT]]-abonnement kan være i strid med vilkårene, så en klasse har brug for en API-nøgle. Tutoren kræver Node.js 20 eller nyere og en lokal coding-agent, hvilket betyder, at lærerens maskine er en del af klasseværelset — fanen skal være åben, mens de studerende arbejder.

Grænserne er ærlige. Tutoren kan ikke se en studerendes skærm eller terminal og beder dem derfor om at indsætte output. `tutor.md` er ikke et hemmeligt lager, fordi en ihærdig studerende kan tale tutoren til at gentage den. Begge agenter laver fejl, og det siger projektet: prøv laboratoriet som studerende i en anden browser først, læs kode, som en agent har skrevet, før den kører på en station, og følg med i spørgsmålene i de første sessioner.

Platformen selv er beskrevet i et konferencekapitel — Dietrich, Zug, Aubel og Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, i Auer et al. (red.), Smart Technologies for an All-Electric Society (STE 2025), Springer, s. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Det kapitel er ikke open access, så alt ovenstående kommer fra projektets egen dokumentation, dets repositories og blog; dets abstract beskriver den samme arkitektur — WebRTC til transport, Yjs til distribueret tilstand, det serverløse design argumenteret som skalerbarhed og robusthed, og moduldeling som OER.

## Hvorfor den hører til ved siden af virtuelle og fjernlaboratorier

Det er en konkret implementering af den ordning, som litteraturen bliver ved med at beskrive og sjældent bygger: rigtigt apparatur, fjernadgang, flere studerende på en opstilling, ingen server at vedligeholde. Den bærer også [[pedagogy|pædagogikken]] på samme måde som en labbænk — designarbejdet ligger i klassefilen og opgaverne, ikke i platformen — og det er netop det hul, som [[meta-analysis-systematic-review|scoping-reviewet]] om fjernlaboratorier peger på. Og den placerer [[llm|LLM]]-støtte der, hvor den litteratur er tyndest, inde i laboratoriets session i stedet for ved siden af, med en eksplicit opdeling mellem agenten, der bygger, og agenten, der hjælper.
