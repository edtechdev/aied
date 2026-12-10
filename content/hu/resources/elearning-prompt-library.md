---
title: "E-learning promptkönyvtár és ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyer két oktatástervezési adattára: egy 22 másolható-beilleszthető MI-promptból álló könyvtár, mindegyik az általa alkalmazott tanuláselmélettel jelölve, és az ActionMap Prompt Studio, egy csak böngészőben futó építő, amely egy teljesítménycélt és egy SOP-t JSON-prompttá alakít, és a modell válaszát egy rögzített, akadálymentes héjban rendereli."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

**Az E-learning promptkönyvtár** Sunil Iyer GitHub-adattára, amely [[prompt-engineering|MI-promptokat]] gyűjt oktatásszervezőknek, e-learning fejlesztőknek és L&D projektmenedzsereknek. Huszonkét promptfájl található 7 kategóriamappában — [[learning-design|oktatástervezés]], tartalomfejlesztés, Articulate Storyline és Rise, értékelés, projektmenedzsment, minőségbiztosítás és átvizsgálás, valamint MI-média. Minden fájl másolható-beilleszthető blokk szögletes zárójeles helyőrzőkkel, és mindegyik megnevezi az alkalmazott [[learning-theories|tanuláselméletet]]; egy kísérő referenciadokumentum 60 elméletet sorol fel 6 családban. A szerző álláspontja, hogy az általános promptok oktatásinak látszó tartalmat állítanak elő anélkül, hogy az emberek tanulási módján alapulnának, és hogy az egyes promptok megnevezett elmélettel való jelölése teszi használhatóvá a gyűjteményt.

**Az ActionMap Prompt Studio** ugyanazon szerző kizárólag böngészőben futó kiegészítője, a [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio) címen. Teljesítménycélt és forrás-eljárást vesz be, elsődleges és másodlagos elméletet választ ugyanabból a 60 elméletből álló készletből, és olyan mesterpromptot állít össze, amelynek kimenete JSON-ra korlátozódik. A promptot kézzel kell bemásolni a Geminibe, a Claude-ba vagy a [[generative-ai|ChatGPT]]-be; a választ vissza kell illeszteni; egy rögzített kurzushéj pedig egyetlen önálló `.html` fájllá rendereli. Semmi nem fut szerveren, és API-kulcs nem játszik szerepet.

## Mire használható

A gyűjtemény a gyártási feladat, nem az eszköz szerint szerveződik. Oktatástervezési promptjai a [[bloom-taxonomy|Bloom-féle taxonómiához]] viszonyított hiányelemzést, kognitív terhelésről szóló auditot, szakértői jegyzetek óravázlattá alakítását, elméletválasztást, egy Gagné-féle kilenc eseményes modul tervezését, akciótérképezést és UDL akadálymentesítési auditot fednek le. A tartalmi promptok storyboard-vázakat, narrációs forgatókönyveket és ARCS motivációs átvizsgálást építenek. A Storyline és Rise promptok a triggerlogikát, a Rise blokksorrendjét és a HTML5 interakciós specifikációkat tárgyalják; az értékelési promptok elágazó forgatókönyveket, kérdésbankokat és Kirkpatrick-féle értékeléstervezést fednek le; két projektmenedzsment- és két minőségbiztosítási prompt pedig kerekíti a készletet.

A promptok eszközfüggetlenek — a README szerint a Claude-ban, a ChatGPT-ben vagy a Geminiben futnak —, a közreműködési útmutató pedig három-öt rövid „Megjegyzést" kér minden szerzőtől, iterációs tippekkel.

A stúdió ugyanebből az elméletkészletből három lépéses gyártási útvonalat csinál. Megadja a célt és az SOP-t; a döntési motor kiválasztja az elméleteket, és a promptba beépíti a revideált Bloom-ige szabályokat és egy 8. osztályos olvashatósági plafont; a promptot bemásolja egy modelbe, és visszailleszti a JSON-t. A héj ezután biztosítja az elrendezést, így a rossz jelölést író modell nem tudja tönkretenni az oldalt.

Adattára két, egyetlen forrásdokumentumból, egy adathalász-válasz SOP-ból készült exportot tartalmaz: egy passzív tanulóoldalt kártyaflipekkel és Helyes/Helytelen értékeléssel, valamint egy akciótérképezett szimulációt, amely egy hamisított vezetői e-maillel nyílik, és egy idővonalon jelenti a következményeket. Ez a páros a legvilágosabb bemutatása a szerző állításának, és a szerző saját összehasonlítása, nem pedig független teszt.

A kimenet egyetlen HTML-fájl, amely a README szerint webtárhelyhez, Rise 360 beágyazáshoz vagy SCORM-csomagoláshoz illik.

## Kinek szól

Oktatásszervezőknek és oktatástechnológiai fejlesztőknek, akik elmélettel jelölt kiindulópontot szeretnének egy üres promptmező helyett, valamint L&D csapatoknak, amelyek Articulate Rise vagy Storyline kurzusokat építenek. Olyannak való, aki már tudja, melyik elmélet illik egy projekthez, és a prompt vázát szeretné. Ez professzionális gyártásra szánt készlet, amely felnőtt- és [[professional-training|munkahelyi tanulásra]] irányul, nem pedig tanulóknak szóló osztálytermi eszköz.

A stúdió ugyanannak a személynek a későbbi szakaszban felel meg, amikor a szállítandó eredmény nem dokumentum, hanem forgatókönyv. Forrás-eljárást kér, így munkahelyi vagy megfelelőségi eszköz, mielőtt tanítási eszköz lenne.

## Megjegyzések és figyelmeztetések

- **A számok nem egyeznek.** A README jelvénye és a kategóriatáblázata egyaránt 23 promptot említ; az adattár 22 Markdown promptfájlt tartalmaz, saját indextáblázata pedig 22-nél megáll.
- **Az elméletjelölés a szerző saját leképezése.** Semmi nem igazolja, hogy egy prompt alkalmazza a megnevezett elméletet. A „bizonyítékalapú" és a „gyártásra kész" a szerző állításai, és minden kimenetet még szaktárgyi ellenőrzésnek kell alávetni, mielőtt kurzusba kerül. A stúdió 60 elméletes könyvtára ugyanaz az igazolatlan leképezés.
- **Az akadálymentesség állítás, nem audit.** A stúdió héját zároltnak és WCAG 2.1 AA-nak megfelelőnek írják le, harmadik fél ellenőrzéséről azonban nem számolnak be. Tekintse jobb kiindulópontnak egy modell írta oldalnál, nem pedig megfelelőségi nyilvántartásnak.
- **A demóbeli összehasonlítás a szerzőé.** Két export egyetlen SOP-ból passzív oldalt mutat egy akciótérképezett szimuláció mellett; hogy a második többet tanít-e, nincs mérve.
- **A licenc eltér a kettő között.** A promptkönyvtár MIT licencű, szabadon másolható és adaptálható attribúcióval. A stúdió adattára nem nevez meg licencet, így kódja olvasható, de újrafelhasználásra nem licencelt.
- **Nagyon fiatal és ellenőrizetlen.** A könyvtárnak egy közreműködője és két csillaga van, és 2026. november 15-én jött létre; a stúdió 2026. november 26-án jött létre nyolc committal és két csillaggal. Egyikhez sem publikáltak kiadást. Az átvételi számok a 2026. november 28-i állapotot tükrözik.
- **Modellfüggő.** A stúdió kimenetének minősége a modell által visszaadott JSON-tól függ; a hibás válasz és a nem megfelelő elméletválasztás is változatlanul kerül a héjba.
