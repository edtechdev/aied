---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Ett klassrum med öppen källkod som körs i webbläsaren för fjärrlaboratorier: studenter ansluter via en länk, delar riktig utrustning vid en station och arbetar tillsammans i rum, med en lokal utvecklingsserver där en AI-agent bygger labbet och en handledaragent svarar studenterna under tiden."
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
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**edrys-Lite** är ett klassrum för fjärrlaboratorier som körs helt i webbläsaren. En [[teacher-role|lärare]] skriver en kurs som en `lab.yml`-fil som namnger dess rum, stationer och moduler; studenterna öppnar en länk, och den som håller stationen delar riktig utrustning – en Arduino, en robot, ett seriellt instrument – med alla i rummet över en peer-to-peer-anslutning. Det finns inget att installera på en server, ingen databas och inget konto: identiteten är ett nyckelpar som genereras i webbläsaren, och klassens tillstånd synkroniseras med en CRDT så att två studenter som redigerar samma kod inte skriver över varandra.

Där ett nätverk blockerar WebRTC kan klassen i stället falla tillbaka på ett WebSocket-relä, och det är den enda infrastruktur som en institution kan behöva driva själv.

## Vad du kan göra med den

En **station** är en webbläsarflik kopplad till hårdvara. Ett **rum** grupperar studenter och kan flyttas, delas upp i breakout-rum eller låsas så att bara läraren flyttar personer mellan dem. En **modul** är en panel – en editor, en terminal, en seriell plotter, en videoyta, ett quiz – och moduler talar med varandra via ett litet realtids-API, så att en stations mätvärden kan dyka upp i en students diagram och en students kod kan köras på stationens kort. Projektet levererar ett bibliotek med moduler och labsmallar: inbyggda system för en kurs på TU Bergakademie Freiberg, ROS2-robotik, en web-serial-start och en Arduino Alvik-mall.

Det gör den till ett [[virtual-labs|fjärrlaboratorium]] för de klasser som faktiskt har utrustning men inte tillräckligt av den, snarare än en [[simulation|simulator]]. Apparaturen förblir verklig; det som flyttar online är bänken, kön och rummet.

### De två agenterna

Projektet lade till ett AI-lager i slutet av 2026, och de två agenterna är medvetet asymmetriska.

En **läraragent** körs i den lokala utvecklingsservern (`edrys-dev`) och är din egen kodningsagent – Claude Code eller Copilot – ansluten via MCP. Den redigerar `lab.yml` och dina moduler från en chattpanel som ligger intill den pågående klassen, och den kan läsa den körande klassen: rum, användare, vilken modul som skickade vilket meddelande och felen från din egen kod. En ”Execute”-knapp som inte är kopplad till någon blir synlig som ett meddelande som aldrig kom fram, i stället för som en gissning utifrån konfigurationen.

En **[[pedagogical-agent|handledaragent]]** erbjuds studenterna med en knapp i klassraden. Den svarar på frågor om labbet på studentens språk, ger ledtrådar i stället för lösningar, läser den aktuella `lab.yml` och det som modulerna i studentens rum delar. En `tutor.md` bredvid labbfilen styr den – ”uppgift 2 handlar om fördröjningsvärdena, ge inte siffrorna” – och studenterna får aldrig den filen.

Varje fråga startar en separat process utan verktyg, utan MCP-servrar och utan några av dina inställningar, i en tom mapp, så att en student inte kan nå dina filer eller ditt skal genom handledaren. För agenter som saknar en enda ”inga verktyg”-brytare stänger servern av varje verktyg för sig och kastar varje svar som ändå använde ett. Hastighetsgränser gäller per student och timme och per klass, chatten är krypterad mellan webbläsare och lärarflik, och studenterna får veta att en AI svarar och att läraren kan läsa samtalet.

## Vem den är för

Kurser som redan äger apparatur och inte kan sätta alla vid den: inbyggda system, robotik, regler- och mätteknik, och skolvarianten av samma problem där en enda Arduino betjänar en klass. Den är också för utvecklare som vill bygga labbmoduler i stället för en plattform – modulerna är vanliga webbkomponenter, och klassfilen är ett kort YAML-dokument.

## Anteckningar och förbehåll

Programvaran är gratis under Mozilla Public License 2.0. **Agenterna är inte gratis i samma mening**: varje fråga förbrukar kredit på det konto som agenten är inloggad på, och att svara en klass på ett personligt Claude- eller [[generative-ai|ChatGPT]]-abonnemang kan bryta mot dess villkor, så en klass vill ha en API-nyckel. Handledaren kräver Node.js 20 eller nyare och en lokal kodningsagent, vilket betyder att lärarens maskin är en del av klassrummet – fliken måste vara öppen medan studenterna arbetar.

Gränserna är ärliga. Handledaren kan inte se en students skärm eller terminal och ber dem därför klistra in utdata. `tutor.md` är inte ett hemligt förvar, eftersom en envis student kan övertala handledaren att upprepa den. Båda agenterna gör misstag, och projektet säger det: prova labbet som student i en andra webbläsare först, läs kod som en agent skrivit innan den körs på en station, och följ frågorna under de första sessionerna.

Plattformen beskrivs i ett konferenskapitel – Dietrich, Zug, Aubel och Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, i Auer et al. (red.), Smart Technologies for an All-Electric Society (STE 2025), Springer, s. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Det kapitlet är inte open access, så allt ovan kommer från projektets egen dokumentation, dess repositorier och blogg; dess abstract beskriver samma arkitektur – WebRTC för transport, Yjs för distribuerat tillstånd, den serverlösa designen argumenterad som skalbarhet och motståndskraft, och moduldelning som OER.

## Varför den hör hemma bredvid virtuella och fjärrlaboratorier

Det är en konkret implementering av det arrangemang som litteraturen ständigt beskriver och sällan bygger: riktig apparatur, fjärråtkomst, flera studenter på en uppställning, ingen server att underhålla. Den bär också [[pedagogy|pedagogiken]] på samma sätt som en labbänk – designarbetet ligger i klassfilen och uppgifterna, inte i plattformen – vilket är det gap som [[meta-analysis-systematic-review|scoping-översikten]] om fjärrlaboratorier pekar ut. Och den placerar [[llm|LLM]]-stöd där den litteraturen är tunnast, inne i laborationspasset i stället för bredvid det, med en uttalad uppdelning mellan agenten som bygger och agenten som hjälper.
