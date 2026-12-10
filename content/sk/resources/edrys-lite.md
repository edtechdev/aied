---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Open-sourceová trieda pre vzdialené laboratóriá, ktorá beží v prehliadači: študenti sa pripájajú odkazom, zdieľajú skutočné vybavenie na stanici a spolupracujú v miestnostiach, pričom lokálny vývojový server umožňuje AI agentovi postaviť laboratórium a tútorovi odpovedať študentom počas neho."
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
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**edrys-Lite** je trieda pre vzdialené laboratóriá, ktorá beží celá v prehliadači. [[teacher-role|Vyučujúci]] napíše triedu ako súbor `lab.yml`, v ktorom pomenuje jej miestnosti, stanice a moduly; študenti otvoria odkaz a ten, kto má stanicu, zdieľa skutočné vybavenie — Arduino, robota, sériový prístroj — so všetkými v miestnosti cez peer-to-peer spojenie. Netreba nič inštalovať na server, nie je tu databáza ani účet: identitou je pár kľúčov vygenerovaný v prehliadači a stav triedy sa synchronizuje cez CRDT, takže dvaja študenti upravujúci ten istý kód si navzájom neprepíšu zmeny.

Tam, kde sieť blokuje WebRTC, môže trieda namiesto toho prejsť na WebSocket relay, čo je jediná časť infraštruktúry, ktorú môže inštitúcia potrebovať prevádzkovať sama.

## Čo s tým môžete robiť

**Stanica** je karta prehliadača pripojená k hardvéru. **Miestnosť** zoskupuje študentov a dá sa presúvať, rozdeliť na menšie skupinové miestnosti alebo uzamknúť, aby ľudí medzi nimi presúval iba vyučujúci. **Modul** je panel — editor, terminál, sériový plotter, videoplocha, kvíz — a moduly spolu komunikujú cez malé API v reálnom čase, takže merania stanice sa môžu objaviť v grafe študenta a študentov kód sa môže spustiť na doske stanice. Projekt prináša knižnicu modulov a šablón laboratórií: embedded systémy pre kurz na TU Bergakademie Freiberg, robotiku ROS2, web-serial štartér a šablónu Arduino Alvik.

Vďaka tomu je to [[virtual-labs|vzdialené laboratórium]] pre triedy, ktoré hardvér naozaj majú, ale nie v dostatočnom množstve, a nie [[simulation|simulátor]]. Prístroj zostáva skutočný; online sa presúva laboratórny stôl, poradie a miestnosť.

### Dvaja agenti

Projekt koncom roka 2026 pridal vrstvu AI a títo dvaja agenti sú zámerne asymetrickí.

**Agent vyučujúceho** beží v lokálnom vývojovom serveri (`edrys-dev`) a je to váš vlastný kódovací agent — Claude Code alebo Copilot — pripojený cez MCP. Upravuje `lab.yml` a vaše moduly z chatového panela ukotveného vedľa živej triedy a dokáže čítať bežiacu triedu: miestnosti, používateľov, ktorý modul poslal akú správu, aj chyby z vášho vlastného kódu. Tlačidlo „Execute“, ktoré nie je pripojené k ničomu, sa prejaví ako správa, ktorá nikdy nedorazila, a nie ako dohad z konfigurácie.

**[[pedagogical-agent|Agenta tútora]]** dostanú študenti cez tlačidlo v lište triedy. Odpovedá na otázky o laboratóriu v študentovom jazyku, dáva nápovedy namiesto riešení, číta aktuálny `lab.yml` a všetko, čo zdieľajú moduly v miestnosti toho študenta. Súbor `tutor.md` vedľa súboru laboratória ho usmerňuje — „úloha 2 je o hodnotách oneskorenia, nedávaj čísla“ — a študenti ten súbor nikdy nedostanú.

Každá otázka spúšťa samostatný proces bez nástrojov, bez MCP serverov a bez akéhokoľvek vášho nastavenia, v prázdnom priečinku, takže študent sa cez tútora nedostane k vašim súborom ani k vášmu shellu. Pri agentoch, ktoré nemajú jediný prepínač „bez nástrojov“, server zakáže každý nástroj a zahodí každú odpoveď, ktorá napriek tomu nejaký použila. Limity sa uplatňujú na každého študenta za hodinu a na celú triedu, chat je medzi prehliadačom a kartou vyučujúceho šifrovaný a študenti sú upozornení, že odpovedá AI a že vyučujúci môže rozhovor čítať.

## Pre koho je to určené

Kurzy, ktoré už majú prístroje, ale nedokážu k nim posadiť všetkých: embedded systémy, robotika, riadenie a prístrojová technika a školská verzia toho istého problému, kde jediné Arduino obsluhuje celú triedu. Je aj pre vývojárov, ktorí chcú stavať moduly laboratórií, a nie platformu — moduly sú obyčajné webové komponenty a súbor triedy je krátky dokument YAML.

## Poznámky

Softvér je zadarmo pod licenciou Mozilla Public License 2.0. **Agenti však nie sú zadarmo v tom istom zmysle**: každá otázka míňa kredit na tom účte, do ktorého je agent prihlásený, a odpovedanie triede na osobnom pláne Claude alebo [[generative-ai|ChatGPT]] môže porušiť jeho podmienky, takže trieda potrebuje API kľúč. Tútor potrebuje Node.js 20 alebo novší a lokálneho kódovacieho agenta, čo znamená, že počítač vyučujúceho je súčasťou triedy — karta musí zostať otvorená, kým študenti pracujú.

Obmedzenia sú poctivé. Tútor nevidí študentovu obrazovku ani terminál, takže študenta žiada, aby vložil výstup. `tutor.md` nie je tajný trezor, pretože odhodlaný študent môže tútora prehovoriť, aby ho zopakoval. Obaja agenti robia chyby a projekt to hovorí: vyskúšajte laboratórium ako študent v druhom prehliadači, prečítajte si každý kód, ktorý agent napísal, skôr než sa spustí na stanici, a počas prvých stretnutí sledujte otázky.

Platformu samotnú opisuje konferenčná kapitola — Dietrich, Zug, Aubel a Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Tá kapitola nie je open access, takže všetko vyššie pochádza z vlastnej dokumentácie projektu, repozitárov a blogu; jej abstrakt opisuje tú istú architektúru — WebRTC ako transport, Yjs pre distribuovaný stav, serverless dizajn obhajovaný ako škálovateľnosť a odolnosť a zdieľanie modulov ako OER.

## Prečo patrí vedľa virtuálnych a vzdialených laboratórií

Je to konkrétna implementácia usporiadania, ktoré literatúra stále opisuje a len zriedka stavia: skutočné prístroje, vzdialený prístup, viac študentov na jednom zariadení a žiadny server na údržbu. [[pedagogy|Pedagogiku]] nesie rovnako ako laboratórny stôl — dizajnová práca je v súbore triedy a v úlohách, nie v platforme —, čo je medzera, ktorú pomenúva [[meta-analysis-systematic-review|scoping review]] o vzdialených laboratóriách. A umiestňuje pomoc [[llm|LLM]] tam, kde je táto literatúra najredšia, dovnútra laboratórneho stretnutia, nie vedľa neho, s výslovným rozdelením medzi agentom, ktorý stavia, a agentom, ktorý pomáha.
