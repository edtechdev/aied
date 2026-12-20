---
title: "EmbedMy Lesson"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-13T14:40:00-05:00"
type: resource
summary: "Nyílt forráskódú alkalmazás és csatlakozó a ChatGPT-hez, a Claude-hoz és a Grokhoz, amely egy leírt órát játszható H5P-tevékenységgé alakít — az 55 tartalomtípus bármelyikében — a csevegés válaszán belül, és .h5p fájlt ad vissza Moodle-hoz vagy WordPresshez."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

**EmbedMy Lesson** az AI-csevegésbe viszi az H5P-készítést. Írjon le egy kvízt, interaktív videót vagy elágazó forgatókönyvet, és a válasz tartalmaz egy működő tevékenységet, amely a helyén lejátszható, valamint egy `.h5p` fájlt, amelyet Moodle-ba, WordPressbe vagy bármely más H5P-oldalra be lehet tenni. Csatlakozóként fut a ChatGPT-hez, a Claude-hoz és a Grokhoz; az egyéni csatlakozókat fogadó csevegés címe `https://mcp.embed-my.org/mcp`.

## Mire használható

**Készítsen [[formative-assessment|ellenőrzést]] H5P-telepítés nélkül.** Egy H5P-tevékenységhez általában H5P-oldal kell, amelyen elkészítik. Itt a tevékenységet a csevegés írja, és a böngésző építi fel, így egy ötkérdéses kvíz, szóhúzós feladat, párbeszédkártya-készlet vagy interaktív könyv minden hosztolás nélkül megérkezik a válaszban. Az alkalmazás 55 H5P-tartalomtípust ismer, ezeket név szerint kéri, vagy leírásból választ egyet.

**Alakítsa saját anyagát tevékenységgé.** A kiindulópont lehet egy téma, beillesztett szöveg, PDF vagy YouTube- vagy Vimeo-videó. Videónál a csevegés nem nézi meg a felvételt: megadja a hosszát és azt, hogy mit mond, ő pedig olyan időpontokra tesz kérdéseket, amelyeket a tevékenység végigjátszásával ellenőrizhet.

**Vigye máshová az eredményt.** Minden kártya szabványos `.h5p` csomagot tölt le, így a csevegésben készült artefaktum az intézmény saját [[learning-design|kurzustervezése]] és LMS-e révén is eljuttatható.

**Iteráljon kéréssel.** „Tegye könnyebbé a második kérdést” új kártyát ad a módosított tevékenységgel, nem szerkesztői munkamenetet.

## Kinek szól

Olyan oktatók és tananyagtervezők, akik H5P-szerű interaktivitást szeretnének, de nem szervert, bővítménytelepítést vagy megtanulandó H5P-szerkesztőt. Azoknak is megfelel, akik már [[generative-ai|generatív MI-t]] használnak óraanyaghoz, és a kimenetet hordozható formátumban szeretnék, nem szövegtömegben. Egyetlen előfeltétel egy csatlakozókat fogadó csevegőalkalmazás, és a valódi költség ez az előfizetés.

## Megjegyzések és fenntartások

Ingyenes, MIT-licencű és nem kér fiókot; az oldal szerint a fájlok az eszközön maradnak, és a szerver semmit nem tárol, részletek az adatvédelmi oldalon. A hatékonysági állítás — hogy egy tevékenység mintegy 70%-át a böngészős építés írja, 1,730 token 5,680 token helyett ugyanarra az órára egyszerűen megkérdezve — a projekt saját mérése a [[llm|modell]] kimenetéről, irányként hasznos, nem mércéként. A generált kérdések a csevegésé, ezért minden tevékenységet ellenőrizni kell, mielőtt a tanulók találkoznak vele. A csomagok jelenlegi H5P-könyvtárakkal készülnek, és Moodle 4.5.11, 5.0.7, 5.1.4 vagy újabb, illetve a WordPress H5P bővítmény 1.17 vagy újabb verziója kell hozzájuk. Az oldal nem áll kapcsolatban a H5P Grouppal.

## Kapcsolódó fogalmak

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
