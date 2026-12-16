---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Nyílt forráskódú, saját szerveren futtatható kurzusépítő, amely egy témából vagy feltöltött dokumentumokból leckéket, gyakorlatokat, forrásokra támaszkodó tutort és OpenUI-val menet közben generált felületeket készít."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

A **SkillNet** az ANFAIA projekt [[open-source|nyílt forráskódú]] adaptív kurzusrendszere, Apache 2.0 alatt kiadva, amely Dockerrel a saját infrastruktúráján fut. Ad neki egy témát, vagy töltsön fel PDF-, DOCX-, Markdown- vagy TXT-anyagot; a rendszer leckékkel és gyakorlatokkal épít kurzust, olyan tutorral tölti fel, amely előkeresi a beiratkozott forrásokat és visszaadja azok eredetét, valamint rögzíti a beiratkozásokat, próbálkozásokat és az elsajátítást. Az oldal a kiadást fejlesztés alatt állóként jelöli.

## Mire használható

A megkülönböztető rész a felület. A SkillNet minden tanulási élményt a [OpenUI](https://github.com/thesysdev/openui) segítségével állít össze, amely generatív UI-keretrendszer, és amelynek OpenUI Lang nyelve tömör, streamingre épülő formátum a modell által kibocsátott felületjelöléshez; egy komponenskönyvtár promptutasításokká alakul, a renderer pedig a tokenek érkezésekor rajzolja ki az eredményt. A SkillNet a valódi csomagokat, a `@openuidev/react-lang@0.2.9` és a `@openuidev/lang-core@0.2.10` verziót pontos kiadásokhoz rögzíti, a promptot a saját frontend-komponens katalógusából generálja egy build-lépésben, és a visszakapott dialektust a saját maga által regisztrált komponenseken rendereli. Az adaptációról szóló dokumentuma kikapcsolva tartja a reaktív réteget: nincs eszközszolgáltató, nincsenek műveletek, nincsenek a modellhez visszaáramló állapotfrissítések, így a felületek tanulónként változnak, de nem társalognak egymással. A tanulási komponensek a Didact rögzített részhalmazából származnak, amely oktatásra épített React komponenskönyvtár. Ha a szolgáltatók be vannak állítva, podcastokat, infografikákat, diasorokat és narrált videókat is generál, a REST API, valamint az opcionális A2A- és MCP-adapterek pedig más eszközöknek is lehetővé teszik a vezérlését.

## Kinek szól

[[adaptive-learning|Adaptív tanulás]] csapatok, amelyek inkább megvizsgálnák és saját szerveren futtatnák a teljes vermet, mint hogy API-t hívjanak; oktatók és kurzustervezők, akik inkább a saját anyagaikat töltik fel, mint hogy üres modellből induljanak; és fejlesztők, akiket a [[generative-ai|generatív felület]] működő mintaként érdekel, mert ez kiadott tanulási termék, amely modell által generált felületeket renderel, nem modell által generált szöveget. Szervezeti bevezetéshez is alkalmas, amelyet az oldal a tantermek és az egyéni tanulás mellett sorol fel.

## Megjegyzések és fenntartások

A hozzáférési modell a saját üzemeltetés: a szoftver ingyenes, de a modell következtetéséért Ön fizet, OpenAI-kompatibilis szolgáltatón vagy helyi modellen keresztül. Az OpenUI 0.2.x API-n van, amelyről saját integrátorai is azt várják, hogy el fog törni, ezért a SkillNet pontos verziókat rögzít és eltérési tesztet tart. A reaktív réteg kikapcsolása valódi korlátja a [[personalized-learning|személyre szabásnak]]: a rendszer megváltoztathatja, melyik felületet látja a tanuló, de nem engedi, hogy azon keresztül cselekedjen és azt visszacsatolja. Az oldal saját megfogalmazása szerint az interaktív élmények jó előállítása még mindig drága és lassú, és a legkorábbi példák demonstrációk, nem általános képesség.

## Kapcsolódó fogalmak

- [[generative-ai|generatív MI]]
- [[adaptive-learning|adaptív tanulás]]
- [[personalized-learning|személyre szabott tanulás]]
- [[open-source|nyílt forráskód]]
