---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Nyílt forráskódú, böngészőben futó tanterem távlaboratóriumokhoz: a diákok hivatkozással csatlakoznak, egy állomáson megosztják a valódi eszközöket, és szobákban dolgoznak együtt, helyi fejlesztői szerverrel, amely lehetővé teszi, hogy egy MI-agent felépítse a labort, egy tutor agent pedig válaszoljon a diákoknak a labor ideje alatt."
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
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

Az **edrys-Lite** olyan távlaboratóriumi tanterem, amely teljes egészében a böngészőben fut. A [[teacher-role|tanár]] egy `lab.yml` fájlban írja le az osztályt, megnevezve annak szobáit, állomásait és moduljait; a diákok megnyitnak egy hivatkozást, és aki az állomást birtokolja, peer-to-peer kapcsolaton keresztül megosztja a valódi eszközt — egy Arduinót, egy robotot, egy soros műszert — a szobában lévő mindenkivel. Nincs semmi, amit szerverre kellene telepíteni, nincs adatbázis és nincs fiók: az identitás a böngészőben generált kulcspár, az osztály állapotát pedig CRDT szinkronizálja, így két diák, aki ugyanazt a kódot szerkeszti, nem írja felül egymás munkáját.

Ahol egy hálózat blokkolja a WebRTC-t, az osztály WebSocket relayre állhat át, ami az egyetlen infrastruktúraelem, amelyet egy intézménynek esetleg magának kell futtatnia.

## Mire használható

Egy **állomás** egy hardverhez kapcsolt böngészőfül. Egy **szoba** diákokat csoportosít, és áthelyezhető, kisebb csoportszobákra bontható vagy zárolható, hogy csak a tanár mozgassa az embereket közöttük. Egy **modul** egy panel — szerkesztő, terminál, soros plotter, videofelület, kvíz —, a modulok pedig egy kis valós idejű API-n keresztül beszélnek egymással, így egy állomás mérései megjelenhetnek a diák diagramján, és a diák kódja futhat az állomás lapján. A projekt modul- és laborsablon-könyvtárat szállít: beágyazott rendszereket egy TU Bergakademie Freiberg-i kurzushoz, ROS2 robotikát, egy web-serial kezdőcsomagot és egy Arduino Alvik sablont.

Ez [[virtual-labs|távlaboratóriumot]] csinál belőle azoknak az osztályoknak, amelyek valóban rendelkeznek hardverrel, csak nem eleget, és nem [[simulation|szimulátort]]. A berendezés valódi marad; ami online kerül, az a munkaasztal, a sor és a szoba.

### A két agent

A projekt 2026 végén MI-réteget adott hozzá, és a két agent szándékosan aszimmetrikus.

**A tanári agent** a helyi fejlesztői szerverben (`edrys-dev`) fut, és az Ön saját kódoló agentje — Claude Code vagy Copilot —, amely MCP-n keresztül csatlakozik. Az élő osztály mellé dokkolt chatpanelből szerkeszti a `lab.yml`-t és az Ön moduljait, és olvasni tudja a futó osztályt: a szobákat, a felhasználókat, hogy melyik modul milyen üzenetet küldött, valamint az Ön kódjának hibáit. Egy „Execute” gomb, amelyhez senki nincs bekötve, olyan üzenetként válik láthatóvá, amely soha nem érkezett meg, nem pedig a konfigurációból származó találgatásként.

**A [[pedagogical-agent|tutor agent]]** az osztály felső sávjában lévő gombbal érhető el a diákok számára. A diák nyelvén válaszol a laborral kapcsolatos kérdésekre, megoldások helyett tippeket ad, olvassa az aktuális `lab.yml`-t és mindazt, amit a diák szobájában lévő modulok megosztanak. A laborfájl mellett lévő `tutor.md` irányítja — „a 2. feladat a késleltetési értékekről szól, ne add meg a számokat” —, és a diákok soha nem kapják meg ezt a fájlt.

Minden kérdés külön folyamatot indít, eszközök, MCP-szerverek és az Ön beállításai nélkül, egy üres mappában, így a diák a tutoron keresztül nem érheti el az Ön fájljait vagy shelljét. Azoknál az agenteknél, amelyeknek nincs egyetlen „eszközök nélkül” kapcsolójuk, a szerver letiltja az egyes eszközöket, és eldob minden olyan választ, amely mégis használt valamelyiket. A korlátok diákonként óránként és osztályonként érvényesek, a chat a böngésző és a tanár füle között titkosított, a diákok pedig tájékoztatást kapnak arról, hogy MI válaszol, és hogy a tanár olvashatja a beszélgetést.

## Kinek szól

Olyan kurzusoknak, amelyek már rendelkeznek berendezéssel, de nem tudnak mindenkit leültetni mellé: beágyazott rendszerek, robotika, irányítástechnika és méréstechnika, valamint ugyanennek a problémának az iskolai változata, ahol egyetlen Arduino szolgál ki egy osztályt. Azoknak a fejlesztőknek is szól, akik laboratóriumi modulokat szeretnének építeni platform helyett — a modulok közönséges webkomponensek, az osztályfájl pedig egy rövid YAML-dokumentum.

## Megjegyzések és fenntartások

A szoftver ingyenes a Mozilla Public License 2.0 alatt. **Az agentek azonban nem ugyanabban az értelemben ingyenesek**: minden kérdés kreditet költ azon a fiókon, amelybe az agent be van jelentkezve, és egy osztály kiszolgálása személyes Claude- vagy [[generative-ai|ChatGPT]]-csomagon sértheti annak feltételeit, ezért egy osztálynak API-kulcs kell. A tutorhoz Node.js 20 vagy újabb és egy helyi kódoló agent szükséges, ami azt jelenti, hogy a tanár gépe a tanterem része — a fülnak nyitva kell maradnia, amíg a diákok dolgoznak.

A korlátok őszinték. A tutor nem látja a diák képernyőjét vagy terminálját, ezért megkéri, hogy illessze be a kimenetet. A `tutor.md` nem titkos tárhely, mert egy elszánt diák ráveheti a tutort, hogy ismételje meg. Mindkét agent téved, és a projekt ezt kimondja: először próbálja ki a labort diákként egy második böngészőben, olvasson el minden kódot, amelyet egy agent írt, mielőtt az egy állomáson fut, és az első foglalkozásokon figyelje a feltett kérdéseket.

Maga a platform egy konferenciakötet-fejezetben van leírva — Dietrich, Zug, Aubel és Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). A fejezet nem open access, ezért a fentiek mind a projekt saját dokumentációjából, repozitáraiból és blogjából származnak; absztraktja ugyanazt az architektúrát írja le — WebRTC a szállításra, Yjs az elosztott állapotra, a szerver nélküli kialakítás, amelyet a skálázhatóság és a reziliencia érveként tárgyal, valamint a modulok megosztása OER-ként.

## Miért van a helye a virtuális és távlaboratóriumok mellett

Ez annak az elrendezésnek a konkrét megvalósítása, amelyet a szakirodalom újra meg újra leír, és ritkán épít meg: valódi berendezés, távoli hozzáférés, több diák egy berendezésen, karbantartandó szerver nélkül. Ugyanúgy hordozza a [[pedagogy|pedagógiát]], ahogy egy laboratóriumi asztal is — a tervezési munka az osztályfájlban és a feladatokban van, nem a platformban —, és éppen ezt a hiányt nevezi meg a távlaboratóriumokról szóló [[meta-analysis-systematic-review|scoping review]]. Ráadásul oda teszi az [[llm|LLM]]-támogatást, ahol ez a szakirodalom a legvékonyabb: a laborfoglalkozás belsejébe, nem mellé, éles különbségtétellel az építő agent és a segítő agent között.
