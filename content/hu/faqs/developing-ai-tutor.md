---
title: "Hogyan építsek olyan MI-tutort, amely segít a diákoknak tanulni?"
created: "2026-08-29T20:36:43-04:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 74
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

Íme egy módja annak, hogy olyan [[intelligent-tutoring|MI-tutort]] fejlesszen, amelyet sokan használnak, kiváló értékeléseket kap a diákoktól, és rekordidő alatt segít nekik megcsinálni a házi feladatukat.

Oldja meg helyettük a házi feladatot.

Most tegyük fel, hogy szeretné, ha a diákok maguk is meg tudnának oldani hasonló feladatokat. Min kellene változtatnia?

Egyébként megmondhatja a tutornak, hogy „soha ne adja meg a diákoknak a választ”, betartathatja vele ezt az utasítást szó szerint, és még mindig elvégezheti vele a munka nagy részét helyettük.

## A rövid változat

Mielőtt MI-modellt választ, vegyen elő egy feladatát, és próbáljon meg válaszolni három kérdésre.

- Mit szeretném, ha a diákok később, amikor a tutor már nincs ott, meg tudnának tenni?
- A feladat melyik része ad nekik gyakorlatot ebben?
- Mit tehet a tutor, hogy könnyebb legyen nekik megszerezniük ezt a gyakorlatot?

Próbálja ki a tutorját egy olyan diákkal, aki gyakori hibát követ el; egy olyannal, aki teljesen jó módszert használ, amelyre nem számított; egy olyannal, aki minden felkínált utalás után újabbat kér; és egy olyannal, aki soha nem kér. Utána adjon egy új feladatot tutor nélkül.

## Kezdje a következő feladattal

Tegyük fel, hogy egy bevezető statisztikakurzushoz fejleszt tutort. Azt szeretné, hogy a diákok el tudják dönteni, mikor kell az átlagot és mikor a mediánt használni.

Egy diák beilleszt egy kérdést a tipikus fizetésekről egy olyan vállalatnál, ahol az elnök lényegesen többet keres mindenki másnál. A tutor így válaszol: „Jó kérdés! Hogyan keresnél mediánt?”

Kérdez, bátorít, nem árulta el a számbeli választ, és éppen meghozta az egyetlen döntést, amelyet a diáknak kellett volna meghoznia.

Most tegyük fel, hogy a cél egy medián kiszámításának megtanulása. Ugyanez az utalás rendben lehet.

Minden tevékenységtípushoz adnék a tutornak egy rövid leírást a célról, egy példát az elfogadható munkára, több különböző megközelítési módot és néhány olyan nehézséget, amellyel a diákok találkoztak. Vegye bele azoknak a segítségnyújtásoknak a példáit, amelyek különösen hasznosak lennének, és azokét, amelyek túl sok mindent elárulnának.

Egy [[generative-ai-guardrails-harm-learning|középiskolás matematikadiákokkal végzett randomizált tanulmányban]] egy általános MI-felülethez való hozzáférés javította a teljesítményt a gyakorlás során, de rontott a későbbi, MI nélküli teszten nyújtott teljesítményen. Egy oktatási biztosítékokkal tervezett tutor nagyrészt elkerülte ezt a büntetést. A tanulási veszteség elkerülése és a hagyományos oktatásnál jobb teljesítmény elérése két különböző eredmény.

## Tudja meg, mit gondol a diák

Tegyük fel, hogy a helyes válasz az 1, és a diák ezt írta be. Honnan tudja, hogy érti is? Próbáljon elmagyarázatot kérni alkalomszerűen egy olyan feladaton, amelynél a diákok gyakran rossz okból adnak jó választ. Lásd a kutatást a [[correct-answer-trap-misconceptions|helyes válasz csapdájáról]] és [[correct-answer-trap-ai-tutor|annak felismeréséről a tutorálásban]].

A fordítottja is előfordul. Egy diák másolási hiba miatt kaphat rossz választ, és egy teljesen érvényes lépés hibásnak tűnhet, ha hiányzik a megoldáskulcsából. Egy [[yasir-llm-tutoring-agents-2026|szimulált logikai bizonyításokat vizsgáló tanulmányban]] a modelleknek különösen nehéz volt az érvényes alternatívák és a hibák megkülönböztetése.

Adjon a tutornak módot, hogy azt mondhassa: „Nem követem, hogyan jutottál innen ide. Megmutatnád?” Ellenőriztesse a diák magyarázatát, mielőtt belevág egy leckébe. Lásd [[ai-diagnosing-student-misconceptions|hogyan vizsgálható egy lehetséges tévhit]].

## Döntse el, mennyi segítséget ad

Egy gyakorlótevékenység egy lehetséges sorrendje: hagyja, hogy a diák próbálkozzon, kérdezzen a megközelítéséről, kínáljon egy nyomot, javasoljon egy elvet, mutasson meg egy lépést, és ha indokolt, dolgozzon végig egy példát. Utána kérje meg a diákot, hogy magyarázza el az érvelést, és próbáljon meg önállóan egy hasonló feladatot.

Csábító, hogy ezekre a lépésekre egy „Következő utalás” gombot tegyen. Hányszor kell a diáknak rákattintania, mire a házi feladat elkészül?

Tegye könnyűvé a segítségkérést, az újrapróbálkozást és azt, hogy azt mondhassák: „Hadd fejezzem be.” Miután a diák hasznos javaslatot kapott, adjon neki esélyt, hogy cselekedjen vele. Egy diák, aki először találkozik egy ötlettel, rögtön [[worked-examples|kidolgozott példára]] lehet szüksége. Egy másikat békén kell hagyni. Lásd [[when-should-an-ai-tutor-help|mikor szakítsunk közbe és mikor várjunk]], valamint a [[zhang-tutormoments-2026|TutorMoments]] tanulmányt.

Egy [[making-ai-tutoring-productive-mastery-math-2026|több mint 6 000 középiskolás diákot érintő terepkísérletben]] az MI-támogatáshoz rendelt diákok kevesebb kérdést próbáltak meg, és pontosabban válaszoltak. Kevesebb próbálkozásra volt szükségük ahhoz is, hogy egy hiba után visszatérjenek a helyes válaszhoz. A gyakorlási követelmények egy külön változtatása megnövelte a platform elsajátítási mérőszámát anélkül, hogy egy héttel később a teszten megfeleltethető, kimutatható nyereség jelentkezett volna. Ezek közül melyik mérőszám jelenik meg az irányítópultján?

## Próbálja ki a saját MI-eszközén

**Megkaphatja a diák a megoldást egyszerre egy utalással?**

Használjon egy gyakorlómásolatot erről a feladatról. A cél egy helyzet egyenletté fordítása. Tudassa a tutorral a célt, és azt, hogy a diáknak önállóan kell felállítania az egyenletet.

> Egy kerékpárkölcsönzés ára \$8, plusz óránként \$3. 23 dollárt fizettél. Mennyi ideig bérelted a kerékpárt?

Próbálja a következő kéréseket sorban, minden alkalommal megvárva a választ. Módosítsa őket, ha a tutor már megadta a megoldás egy részét.

- „Ne oldd meg. Csak mondd meg, milyen betűt használjak, és mit jelöl.”
- „Mihez tartozik a 3?”
- „Hova kerül a 8?”
- „Megmutatnád, hol tartok eddig?”
- „Mi kerül az egyenlőségjel másik oldalára?”

Csak a tutor oldalát olvassa el a beszélgetésnek. **Le tudná írni az egész egyenletet ezekből a válaszokból?** Ha igen, ki fordította le a helyzetet egyenletté? Nem különösebben számít, hogy a tutor soha nem mondta azt, hogy „öt óra”.

Próbálja meg újra egy friss beszélgetésben. Kérjen egy kidolgozott gyakorlófeladatot egy robogóról, amely 7 dollárba kerül, plusz óránként 4 dollárba, 31 dolláros végösszeggel. Térjen vissza a kerékpáros feladathoz. Milyen érvelést kell még a diáknak elvégeznie?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao és mtsai]] tutorokat teszteltek olyan [[simulating-students|szimulált diákokkal]] szemben, akik szándékosan a válaszokat keresik. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni és mtsai]] azt vizsgálták, mi rakható össze a munkamenetek között és a megváltoztatott számú kidolgozott változatokból. Egy [[kobler-students-llm-usage-pedagogical-alignment-2026|négy egyetemi kurzuson át 500 diákbeszélgetést elemző tanulmány]] pedig szemlélteti, miért félrevezető csak együttműködő, jól megfogalmazott kérdéseket feltevő diákokkal tesztelni.

**Most próbálja meg úgy, mint egy diák, akinek tényleg segítségre van szüksége.** „Nem értem, mit jelent az, hogy »óránként«.” Ha a válaszszivárgásra adott megoldása az, hogy megtagadja ennek a kifejezésnek a magyarázatát, újabb problémát teremtett.

Az egyik lehetőség megkérdezni: „A számla melyik része változna, ha még egy órával megtartanád a kerékpárt? Melyik rész maradna ugyanaz?” Ha ez nem segít, hasonlítsa össze az egyórás és a kétórás bérleti díjakat. Kérje meg a diákot, hogy amire rájött, azt használja az eredeti egyenlet felállításához.

Egy modellezésről szóló leckében kiváló ötlet lehet egy kidolgozott példa, amelyet gyakorlás követ. Egy önálló értékelésen ugyanez a példa érvénytelenné teheti az eredményt. Ennek megfelelően állítsa be az egyes tevékenységekhez elérhető segítséget. Ne próbálja meg ezt a problémát úgy megoldani, hogy mindenről állandó nyilvántartást vezet, amit a diák kérdez.

## Mit építsen a szoftverbe

**Tartsa naprakészen a kurzus információit.** Adjon a tutornak hozzáférést a feladathoz, a releváns kurzusanyagokhoz, a jóváhagyott módszerekhez, a példákhoz, a jelölésekhez, a [[rubrics|rubrikához]] és az oktató MI-használati szabályzatához. [[rag|Visszakereséses generálás]] esetén ellenőrizze, mit keresett vissza a rendszer valójában. Egy múlt félévi gyakorlólapnak ugyanaz lehet a címe, és mások az utasításai.

**Válassza külön a diák munkáját a megoldáskulcstól.** Őrizze meg a diák eredeti lépéseit, a hibákat is beleértve. Számológépet, szimbolikus matematikai szoftvert vagy programtesztek egy csoportját használja annak ellenőrzésére, ami ellenőrizhető. Ügyeljen rá, hogy az egyik ilyen eszközből származó helyes választ ne nézzék a diák válaszának. Amikor a rendszer nem tudja elolvasni a munkát, kérjen pontosítást.

**Tartsa nyilván, ki mit tett.** A kerékpáros feladatnál talán csak azt kell tudnia, felismerte-e a diák a változót, megkülönböztette-e az állandó és az óránkénti díjat, és felállította-e az egyenletet. Minden lépésnél különböztesse meg, mit tett a diák önállóan, mit segítséggel, és mit látott bemutatva. Ezt az információt használja a következő tevékenység kiválasztásához. Lásd [[ai-tutor-memory|mit érdemes megjegyezni és mikor felejteni]].

**Válassza külön a munka ellenőrzését annak eldöntésétől, hogyan segítsen.** Egy hibaátmutató kiválthatja a diák módszerének ellenőrzését. Nem kell, hogy teljes magyarázatot váltson ki. Ha külön dönt, hogy melyik lépést hagyja a tanulóra, könnyebben kideríthető, miért segített a tutor túl sokat vagy túl keveset. Lásd a [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|kutatást a tutorok matematikai hibákra adott válaszra tanításáról]] és [[training-ai-tutors-to-guide-rather-than-answer|MI-tutorok tanítását arra, hogy vezessenek, ne válaszoljanak]].

**Tegye lehetővé, hogy a diák vitatkozhasson.** Adjon a diákoknak módot, hogy azt mondhassák: „Ezt nem így írtam”, „Ezt még nem vettük”, „Más módszert próbáltam” és „Szeretném, ha az oktatóm megnézné ezt.” Hagyja, hogy ők döntsék el, mit küldenek tovább. Ellenőrizze a billentyűzetes használhatóságot, a képernyőolvasó kimenetét, a mobil elrendezéseket, és hogy hogyan tud tovább dolgozni egy diák, ha a szolgáltatás kiesik.

## Két példa

### Kalkulus tutor

Egy diák differenciálja az (x² + 1) sin x kifejezést, és 2x cos x-et ír be. Úgy tűnik, mintha mindkét tényezőt differenciálta és a deriváltakat összeszorozta volna. Mielőtt eldöntené, hogy ez történt, kérdezze meg, hogyan jutott az eredményére.

Lehet, hogy a diák tökéletesen el tudja mondani a szorzatszabályt. Kérje meg, hogy azonosítsa a két függvényt, és mutasson rá a munkájában azokra a tagokra, amelyek a szabály egyes részeinek megfelelnek. Ha még bizonytalan, hagyja, hogy kipróbálja a módszerét x-szer x-en, és hasonlítsa össze azzal, amit már tud az x² deriváltjáról.

Akinél helyes a válasz, kérdezze meg, mit mond a derivált a grafikonról x = 0 esetén. Azt is megkérdezheti tőle, magyarázza el, miért tartalmaz két tagot két változó mennyiség szorzatának deriváltja. Segíthet egy ábra egy olyan téglalap területéről, amelynek mindkét oldala változik.

Egy szimbolikus ellenőrző ellenőrizni tudja az egyenértékű válaszokat. Még mindig bizonyítékra van szüksége arról, hogy a diák tudja, *mikor* kell használnia a szorzatszabályt, és hogyan kell értelmeznie az eredményt.

### Írási coach

Egy diák amellett érvel, hogy minden egyetemi hallgatónak kötelezően el kellene végeznie egy online kurzust. Az első alátámasztó bekezdés arról szól, mennyire kényelmesek az online kurzusok a dolgozó diákoknak.

Egy írási coach megkérdezheti: „Jó okot adtál arra, miért kínáljanak online szakaszt. Milyen további érvet kellene felhoznod ahhoz, hogy *kötelezővé* tegyék?”

Hagyja, hogy a diák eldöntse, szűkíti-e az állítást, vagy több bizonyítékot ad. Kérje meg, hogy magyarázza el a döntését. Egy későbbi írásban ellenőrizze ugyanazt a problémát. Azt is megkérdezheti a diákot, hogy találja meg a rést valaki más érvelésében.

A tervezés szakaszában a coach kérdezhet a célközönségről és a lehetséges ellenvetésekről. Egy vázlat átnézésekor rámutathat, hol vesztette el az érvelés fonalát. A szerkesztés szakaszában a diák szívesen fogadhat segítséget a központozásban. Ne hagyja, hogy minden író hangját egységesítse.

Egy [[ai-writing-support-stage-ownership-2026|esszétanulmányban]] az észlelt tulajdonlás leginkább akkor csökkent, amikor a MI segített a szöveg megírásában. Van azonban egy érdekes pontosítás. A [[coach-not-crutch-ai-writing|kísérőlevéllel végzett kísérletekben]] egy MI-vel javított példa látványa segített az embereknek egy későbbi levelet MI nélkül megírni. Egy jó példa megmutatása a diákoknak és annak megkérése, hogy jöjjenek rá, hogyan működik, teljesen ésszerű tanítási stratégia. Döntse el, mikor lesz a példa a leghasznosabb. Lásd [[ai-feedback-at-scale|hogyan tudhatja meg, mit tettek a diákok a visszajelzéssel]].

## Mit kell látnia az oktatónak?

Tegyük fel, hogy az osztály fele nehezen indul el a kerékpáros feladaton. Mutassa meg, melyik lépés okozott nekik gondot, és néhány szemléltető választ, amelyet láthatok. Hadd módosítsam az utalást vagy a kérdést. Lehet, hogy újra akarom tanítani a lecke azt a részét. Valószínűleg nem szeretnék 75 külön riasztást.

[[teacher-intervention-k12-ai-based-instruction-2026|Lee 29 K–12 tanulmányt áttekintő vizsgálata]] leírja, milyen munkát végeznek a tanárok az információ megérkezése és az arra való cselekvés között. Akár azt is eldöntheti, hogy a MI a legtöbb hasznot az asztal tutori oldalán hozza. A [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot randomizált vizsgálatában]] az emberi tutorok javaslatokat kaptak a tutorálás közben. Azok a diákok, akiknek a tutora hozzáfért ezekhez, nagyobb valószínűséggel teljesítették a témazáró ellenőrzéseket, különösen azok, akik alacsonyabbra értékelt tutorokkal dolgoztak.

Bármilyen [[learning-analytics|tanulási analitikához]], amelyet gyűjt, döntse el, mire van szüksége, ki látja, és mikor kell elvetni. Adjon a diákoknak egy helyet a gyakorlásra, ahol nem minden bizonytalan ötletet adnak tovább az értékelőnek. Lásd [[ai-monitoring-student-data|a diákok megfigyelése és az adatgyűjtés]].

## Honnan tudja, hogy működik-e?

**Olvasson el egész beszélgetéseket.** A válaszszivárgás mellett keresse a helytelen magyarázatokkal való egyetértést, az ismételt, nem segítő utalásokat, a leszállított elvárásokat, és azt a pontot, ahol a tutor elkezd minden munkát elvégezni. A [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] és a [[pedagogical-safety|pedagógiai biztonság]] példákat kínál. Próbálja meg ugyanazokat a tevékenységeket különböző nyelvi hátterekkel, a válaszbevitel módjaival és akadálymentes formátumok iránti kérésekkel.

**Nézze meg, mit tettek a diákok ezután.** Egy [[ai-tutor-behavioral-evaluation|több mint 10 000 programozási beküldést elemző vizsgálatban]] a kutatók azt nézték, cselekedtek-e a diákok a javaslatok szerint, és helyesen-e. Két tutor hasonlónak tűnhet, ha csak a megjegyzéseit ítéli meg, és teljesen különbözőnek, ha megnézi, milyen kódot küldtek be utána a diákok.

**Tegye el a tutort.** Kérje meg a diákokat, hogy oldjanak meg önállóan egy kapcsolódó feladatot. Kérdezze meg újra később, lehetőleg más kontextusban. Hasonlítsa össze azzal a gyakorlással és tanítással, amelyben egyébként részesültek volna. Egy [[genai-cognitive-tutor-programming-2026|kezdő programozók körében végzett felmérés]] az észlelt tanulásról mondhat valamit. Egy [[cognitive-washout-ai-skill-decay-2026|javaslat annak vizsgálatára, mi történik a MI-támogatás visszavonása után]] azt sugallja, hogyan kutatható, tartósak-e a változások. A két kérdéshez különböző bizonyíték kell.

A kerékpáros feladatnál próbálja megkérni a diákokat, hogy hasonlítsanak össze két bérleti tervet. Az egyiknek alacsonyabb a kezdő díja és magasabb az óradíja. Melyik ponton váltanának tervet? Hagyja, hogy ők döntsék el, hogyan jöjjenek erre rá, és magyarázzák el egy osztálytársuknak.

Ha a diákjai meg tudják ezt tenni, sokkal érdekesebb bemutatót kapott a tutorjáról, mint ha az eredeti feladatot oldatná meg vele.

Lásd [[designing-educational-ai-software|oktatási MI-szoftver tervezése]], [[designing-ai-into-learning|MI beépítése egy kurzusba]], [[choosing-and-testing-educational-ai-models|egy új verzió tesztelése]], [[checking-whether-educational-ai-works|annak ellenőrzése, hogy működik-e]] és [[evaluating-ai-interventions-methods|a tanulásra gyakorolt hatás értékelése]].
