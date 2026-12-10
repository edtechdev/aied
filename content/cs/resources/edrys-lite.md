---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Open-sourceová učebna pro vzdálené laboratoře v prohlížeči: studenti se připojují odkazem, sdílejí skutečné vybavení na stanici a spolupracují v místnostech, s lokálním vývojovým serverem, který umožňuje agentu AI laboratoř postavit a agentu tutora odpovídat studentům během ní."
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
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**edrys-Lite** je učebna pro vzdálené laboratoře, která běží celá v prohlížeči. [[teacher-role|Učitel]] zapíše výuku jako soubor `lab.yml`, v němž pojmenuje její místnosti, stanice a moduly; studenti otevřou odkaz a ten, kdo má stanici, sdílí skutečné vybavení — Arduino, robota, sériový přístroj — se všemi v místnosti přes peer-to-peer spojení. Na serveru není co instalovat, není databáze ani účet: identitou je pár klíčů vygenerovaný v prohlížeči a stav výuky se synchronizuje pomocí CRDT, takže dva studenti upravující stejný kód se navzájem nepřepíší.

Tam, kde síť blokuje WebRTC, může výuka přejít na WebSocket relay, což je jediná část infrastruktury, kterou může instituce potřebovat provozovat sama.

## Co s tím můžete dělat

**Stanice** je karta prohlížeče připojená k hardwaru. **Místnost** seskupuje studenty a lze ji přesouvat, dělit na skupinové místnosti nebo uzamknout, aby mezi nimi lidi přesouval jen učitel. **Modul** je panel — editor, terminál, sériový plotter, video plocha, kvíz — a moduly spolu komunikují přes malé real-time API, takže měření ze stanice se může objevit v grafu studenta a kód studenta může běžet na desce stanice. Projekt dodává knihovnu modulů a šablon laboratoří: vestavěné systémy pro kurz TU Bergakademie Freiberg, robotiku ROS2, starter web-serial a šablonu Arduino Alvik.

Dělá to z něj [[virtual-labs|vzdálenou laboratoř]] pro výuku, která hardware skutečně má, ale nemá ho dost, nikoli [[simulation|simulátor]]. Aparatura zůstává skutečná; na internet se přesouvá stůl, fronta a místnost.

### Dva agenti

Projekt přidal vrstvu AI na konci roku 2026 a oba agenti jsou záměrně asymetričtí.

**Agent učitele** běží na lokálním vývojovém serveru (`edrys-dev`) a je to váš vlastní kódovací agent — Claude Code nebo Copilot — připojený přes MCP. Upravuje `lab.yml` a vaše moduly z chatového panelu ukotveného vedle živé výuky a umí číst běžící výuku: místnosti, uživatele, který modul poslal jakou zprávu a chyby z vašeho vlastního kódu. Tlačítko „Execute“, které nikam nevede, se ukáže jako zpráva, která nikdy nedorazila, místo hádání z konfigurace.

**[[pedagogical-agent|Agent tutora]]** se studentům nabízí tlačítkem v pruhu výuky. Odpovídá na otázky o laboratoři v jazyce studenta, dává nápovědy místo řešení, čte aktuální `lab.yml` a to, co sdílejí moduly v místnosti daného studenta. Soubor `tutor.md` vedle souboru laboratoře ho řídí — „úkol 2 je o hodnotách zpoždění, neuváděj čísla“ — a studenti ten soubor nikdy nedostanou.

Každá otázka spouští samostatný proces bez nástrojů, bez serverů MCP a bez jakéhokoli vašeho nastavení, v prázdné složce, takže student se přes tutora nedostane k vašim souborům ani k vašemu shellu. U agentů bez jediného přepínače „žádné nástroje“ server zakáže každý nástroj a zahodí každou odpověď, která ho přesto použila. Limity platí na studenta za hodinu a na výuku, chat je šifrovaný mezi prohlížečem a kartou učitele a studentům se říká, že odpovídá AI a že učitel může konverzaci číst.

## Pro koho je určeno

Kurzy, které už aparaturu vlastní a nemohou k ní posadit všechny: vestavěné systémy, robotika, řízení a instrumentace a školní verze stejného problému, kdy jedna deska Arduino obsluhuje celou třídu. Je také pro vývojáře, kteří chtějí stavět laboratorní moduly, a ne platformu — moduly jsou běžné webové komponenty a soubor výuky je krátký dokument YAML.

## Poznámky a upozornění

Software je zdarma pod licencí Mozilla Public License 2.0. **Agenti zdarma v tomto smyslu nejsou**: každá otázka utrácí kredit na účtu, ke kterému je agent přihlášen, a odpovídání výuce na osobním plánu Claude nebo [[generative-ai|ChatGPT]] může porušit jeho podmínky, takže výuka potřebuje API klíč. Tutor potřebuje Node.js 20 nebo novější a lokálního kódovacího agenta, což znamená, že učitelův počítač je součástí výuky — karta musí zůstat otevřená, dokud studenti pracují.

Meze jsou poctivé. Tutor nevidí studentovu obrazovku ani terminál, takže ho žádá, aby vložil výstup. `tutor.md` není tajné úložiště, protože odhodlaný student může tutora přimět, aby ho zopakoval. Oba agenti dělají chyby a projekt to říká: nejprve si laboratoř vyzkoušejte jako student v druhém prohlížeči, přečtěte si každý kód, který agent napsal, než se spustí na stanici, a během prvních lekcí sledujte otázky.

Platforma je popsaná v konferenční kapitole — Dietrich, Zug, Aubel a Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, s. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Kapitola není otevřeně dostupná, takže vše výše uvedené pochází z dokumentace projektu, jeho repozitářů a blogu; její abstrakt popisuje stejnou architekturu — WebRTC pro přenos, Yjs pro distribuovaný stav, bezserverový design argumentovaný škálovatelností a odolností a sdílení modulů jako OER.

## Proč patří vedle virtuálních a vzdálených laboratoří

Je to konkrétní implementace uspořádání, které literatura stále popisuje a málokdy staví: skutečná aparatura, vzdálený přístup, několik studentů na jedné sestavě, žádný server k údržbě. Nese také [[pedagogy|pedagogiku]] stejně jako laboratorní stůl — návrhová práce je v souboru výuky a v úlohách, ne v platformě — a to je mezera, kterou [[meta-analysis-systematic-review|scopingový přehled]] o vzdálených laboratořích pojmenovává. A staví [[llm|LLM]] podporu tam, kde je ta literatura nejtenčí, dovnitř laboratorní lekce, ne vedle ní, s výslovným rozdělením mezi agentem, který staví, a agentem, který pomáhá.
