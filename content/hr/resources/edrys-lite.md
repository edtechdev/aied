---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Otvorena, u pregledniku pokrenuta učionica za laboratorije na daljinu: studenti se pridružuju preko poveznice, dijele stvarnu opremu na stanici i rade zajedno u sobama, uz lokalni razvojni poslužitelj koji omogućuje AI agentu da izgradi laboratorij, a tutor agentu da odgovara studentima tijekom njega."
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
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**edrys-Lite** je učionica za laboratorije na daljinu koja u cijelosti radi u pregledniku. [[teacher-role|Nastavnik]] piše razred kao datoteku `lab.yml` u kojoj imenuje njegove sobe, stanice i module; studenti otvaraju poveznicu, a onaj koji drži stanicu dijeli stvarnu opremu — Arduino, robota, serijski instrument — sa svima u sobi preko peer-to-peer veze. Ništa se ne instalira na poslužitelj, nema baze podataka ni računa: identitet je par ključeva generiran u pregledniku, a stanje razreda sinkronizira se CRDT-om pa dva studenta koja uređuju isti kod ne prepisuju jedno drugo.

Kad mreža blokira WebRTC, razred se može prebaciti na WebSocket relay, jedini dio infrastrukture koji ustanova možda mora sama pokretati.

## Što možete raditi s njim

**Stanica** je kartica preglednika povezana s hardverom. **Soba** okuplja studente i može se premještati, dijeliti u manje skupine ili zaključati tako da ljude među njima premješta samo nastavnik. **Modul** je okno — uređivač, terminal, serijski plotter, videopovršina, kviz — a moduli međusobno razgovaraju preko malog API-ja u stvarnom vremenu, pa se mjerenja stanice mogu pojaviti na studentovu grafikonu, a studentov kod može se izvršavati na ploči stanice. Projekt isporučuje knjižnicu modula i predložaka laboratorija: ugrađene sustave za kolegij na TU Bergakademie Freiberg, ROS2 robotiku, web-serial početnicu i predložak Arduino Alvik.

Zato je to [[virtual-labs|laboratorij na daljinu]] za razrede koji stvarno imaju opremu, ali je nemaju dovoljno, a ne [[simulation|simulator]]. Aparatura ostaje stvarna; na mrežu se seli radni stol, red čekanja i soba.

### Dva agenta

Projekt je krajem 2026. dodao AI sloj, a dva su agenta namjerno asimetrična.

**Agent nastavnika** radi na lokalnom razvojnom poslužitelju (`edrys-dev`) i vaš je vlastiti agent za kodiranje — Claude Code ili Copilot — povezan preko MCP-a. Uređuje `lab.yml` i vaše module iz chat-panela usidrenog uz razred uživo i može čitati razred koji radi: sobe, korisnike, koji je modul poslao koju poruku i pogreške iz vašeg vlastitog koda. Gumb „Execute” koji nije povezan ni s čim postaje vidljiv kao poruka koja nikad nije stigla, a ne kao nagađanje iz konfiguracije.

**[[pedagogical-agent|Agent tutor]]** studentima je ponuđen gumbom u traci razreda. Odgovara na pitanja o laboratoriju na studentovu jeziku, dajući naputke umjesto rješenja, čitajući trenutačni `lab.yml` i sve što dijele moduli u sobi tog studenta. `tutor.md` uz datoteku laboratorija usmjerava ga — „2. zadatak je o vrijednostima kašnjenja, ne daj brojeve” — i studenti tu datoteku nikada ne dobiju.

Svako pitanje pokreće zaseban proces bez alata, bez MCP poslužitelja i bez ijedne vaše postavke, u praznoj mapi, pa student preko tutora ne može doći do vaših datoteka ni vašeg shella. Za agente bez jednog prekidača „bez alata” poslužitelj onemogućuje svaki alat i odbacuje svaki odgovor koji je ipak upotrijebio neki. Ograničenja brzine vrijede po studentu na sat i po razredu, chat je šifriran između preglednika i nastavnikove kartice, a studentima se kaže da odgovara AI i da nastavnik može čitati razgovor.

## Za koga je

Kolegiji koji već imaju aparaturu i ne mogu svakoga smjestiti uz nju: ugrađeni sustavi, robotika, upravljanje i instrumentacija, te školska verzija istog problema u kojoj jedan Arduino služi cijeli razred. Namijenjen je i razvijateljima koji žele graditi module laboratorija, a ne platformu — moduli su obične web-komponente, a datoteka razreda kratak je YAML dokument.

## Napomene i upozorenja

Softver je besplatan pod licencijom Mozilla Public License 2.0. **Agenti nisu besplatni u istom smislu**: svako pitanje troši kredit na računu na koji je agent prijavljen, a odgovaranje razredu na osobnom planu Claude ili [[generative-ai|ChatGPT]] može prekršiti njegove uvjete, pa razredu treba API ključ. Tutor treba Node.js 20 ili noviji i lokalnog agenta za kodiranje, što znači da je nastavnikovo računalo dio učionice — kartica mora ostati otvorena dok studenti rade.

Ograničenja su poštena. Tutor ne vidi studentov zaslon ni terminal, pa od njega traži da zalijepi izlaz. `tutor.md` nije spremište tajni jer uporan student može nagovoriti tutora da ga ponovi. Oba agenta griješe, i projekt to kaže: prvo isprobajte laboratorij kao student u drugom pregledniku, pročitajte svaki kod koji je agent napisao prije nego se izvrši na stanici i pratite pitanja tijekom prvih susreta.

Sama je platforma opisana u konferencijskom poglavlju — Dietrich, Zug, Aubel i Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). To poglavlje nije open access, pa sve gore dolazi iz vlastite dokumentacije projekta, repozitorija i bloga; njegov sažetak opisuje istu arhitekturu — WebRTC za prijenos, Yjs za distribuirano stanje, serverless dizajn koji se argumentira skalabilnošću i otpornošću te dijeljenje modula kao OER.

## Zašto mu je mjesto uz virtualne laboratorije i laboratorije na daljinu

To je konkretna provedba uređenja koje literatura stalno opisuje, a rijetko gradi: stvarna aparatura, daljinski pristup, više studenata na jednom postavu, nijedan poslužitelj za održavanje. [[pedagogy|Pedagogiju]] nosi jednako kao i laboratorijski stol — projektni rad je u datoteci razreda i u zadatcima, ne u platformi — a to je praznina koju imenuje [[meta-analysis-systematic-review|scoping pregled]] o laboratorijima na daljinu. I postavlja [[llm|LLM]] pomoć tamo gdje je ta literatura najtanja, unutar laboratorijskog susreta, a ne uz njega, s izričitom podjelom između agenta koji gradi i agenta koji pomaže.
