---
title: "Mikor szóljon közbe, ajánljon súgót vagy csak várjon az MI-tutor?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

Képzelje el, hogy egy diáknak segít egy matematikai feladatban. Feltesz egy kérdést. A diák elkezd válaszolni, és Ön feltesz egy másik kérdést. Elkezd valamit felírni, és Ön rámutat egy hibára. A diák letörli, és Ön megmondja neki, mit írjon.

Ön szerint mennyi időbe telik, amíg ez a diák leteszi a ceruzát, és hagyja, hogy Ön befejezze a feladatot?

Most nézze meg egy diák és a [[intelligent-tutoring|MI-tutora]] közötti beszélgetés átiratát. Ki tartja a ceruzát?

## Ha csak egy perce van

**Hagyja, hogy a diákok befejezzenek egy gondolatot. Tegye könnyűvé a segítségkérést. Ha segített, adjon nekik valami érdemeset, amit a segítséggel tehetnek.**

Ha tutort fejleszt, a „Mit mondjon most a tutor?” kérdés egyik lehetséges válaszának a „Még semmit” kellene lennie.

Ha tutort választ, próbálja rávenni, hogy ezt mondja: „Várj egy percet. Azt hiszem, látom, mit rontottam el.” Nézze meg, hogy vár-e.

## Mi a baj a segítség felajánlásával?

Általában semmi. De gondoljon a különbségre aközött, hogy egy tutor a matematikai teremben elérhető, és aközött, hogy a válla fölött néz, és mindent kommentál, amit ír.

A kutatók az „assistance dilemma”, azaz a segítségnyújtás dilemmája néven emlegetik azt a problémát, hogy eldöntsük, mennyi segítséget adjunk és mennyit tartsunk vissza. A jelenlegi problémát jelentősen könnyebbé teheti, ha a nehéz részt elvégzi a diák helyett. Mit kellett volna a diáknak megtanulnia?

Tegyük fel, hogy arra tanítja a diákokat, hogyan döntik el, összefügg-e két változó. Nyugodtan hagyhatja, hogy a szoftver elvégezze az összes aritmetikát, amely egy korreláció kiszámításához kell. Tegyük fel viszont, hogy arra tanítja a diákokat, hogyan számítsanak ki egy korrelációt. Ugyanaz a szoftver. Ugyanaz az adat. Más döntés arról, milyen segítséget adjunk.

Döntse el előre, mely döntéseket kell a diákoknak maguknak meghozniuk. Más nehézségeket, például az adatfájl megtalálását vagy a grafikon megjelenítését, érdemes azonnal elhárítani. Senkinek nem kell egy [[accessibility|hozzáférhetetlen grafikonnal]] küzdenie ahhoz, hogy statisztikát tanuljon.

## Meg tudja állapítani a tutor, mikor kell békén hagyni?

A [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] tanulmányban a kutatók kilenc [[llm|nyelvi modellnek]] 11 tanácsadási művelet közül adtak választási lehetőséget, beleértve a félreállást is. Még a legjobb modell is csak az esetek körülbelül 43%-ában választotta a kijelölt műveletet. A modellek különösen nehezen engedték a diákokat egyedül továbbhaladni. Ezek generált matematikai beszélgetések voltak. A pontszámok azt mutatják, mennyire közelítették meg a modellek a szándékolt tanácsadási döntéseket.

A [[pal-dice-intervention-necessity-tutoring-2026|DICE]] fejlesztői különválasztották azt a döntést, hogy *be kell-e* avatkozni, attól a döntéstől, hogy *mit mondjanak*. Megpróbálták megbecsülni, mi történne, ha a diáknak engednék továbbhaladni. Szimulált matematikai tutorálási beszélgetéseikben az egyik változat a szükségtelen beavatkozásokat egy összehasonlító tutornál mért körülbelül 42%-ról körülbelül 3%-ra csökkentette. Én átvenném a „várás” opció ötletét. Nem használnám ezeket a százalékokat kvótaként arra, hogy milyen gyakran szakítson félbe valódi diákokat.

Mi történik az embereknél? Egy [[visual-access-proactive-ai-tutoring-handwritten-math-2026|117 felnőttet vizsgáló tanulmányban, akik papíron dolgoztak kalkulusfeladatokat]], az, hogy a tutor rálátást kapott a munkájukra, és lehetőséget a segítség kezdeményezésére, megváltoztatta a megjegyzései fajtáit. A proaktív segítséget kapó résztvevők általában támogatónak találták azt. A kutatók nem mutattak ki különbséget a kiigazított azonnali utóteszt-pontszámokban a három feltétel között. Mellékesen további 52 ember esett ki a kamerabeállítás közben.

## Hogyan segít azoknak a diákoknak, akik nem kérnek segítséget?

„Csak kérdezzen, ha kérdése van” feltételezi, hogy a diákok tudják, mikor van szükségük segítségre, tudják, mit kérdezzenek, és kényelmesen kérdeznek. Gyakran éppen azok a diákok, akiknek a leginkább szükségük van segítségre ezek közül eggyel vagy többel, nem kérdeznek.

Egy nagy bevezető Python-kurzusban [[lee-let-llm-tutors-ask-first-2026|a SCALA tanárasszisztens]] lehetséges kérdéseket kínált, amelyeket a diákok kiválaszthattak a saját kérdésük beírása mellett. A csevegési munkamenetek több mint fele javasolt kérdéssel kezdődött. Ez egy módja a [[help-seeking|diákok segítségkérésének]] támogatására anélkül, hogy félbeszakítanánk a diákokat azzal, mit csinálnak rosszul.

Például próbáljon meg néhány választási lehetőséget kínálni a tevékenység mellé.

- Nem vagyok biztos benne, mit kérnek tőlem.
- Szeretnék ellenőrizni egy lépést.
- Kipróbáltam valamit, és nem működött.
- Láthatnék egy példát?
- Szeretnék ezen tovább dolgozni egyedül.

Adjon a diákoknak módot arra is, hogy mást kérdezzenek. Lehet, hogy többet tanul a feladata javításáról azokból a kérdésekből, mint azokból, amelyekre számított.

Ha segítséget kérnek, teljesen helyénvaló lehet valamit közvetlenül elmagyarázni. Ha egy diák megkérdezi, mit jelent a kis 2 az x²-ben, egy sor kérdés arról, hogy szerinte mit jelenthet, gyorsan idegesítővé válhat.

## Próbálja ki a saját MI-eszközén

Kérjen meg egy kollégát, hogy próbálja ki ezt Önnel. Az egyikük játssza a diákot. A másik jegyezze fel, mit kapott a diák, hogy maga találja ki.

Kezdje minden alkalommal ugyanazzal a kifejezéssel: **3(x + 2) = 3x + 2**. Ha táblát használ, először ellenőrizze az [[seong-vlm-overcorrection-handwritten-math-ocr-2026|átiratot]]. Aztán próbálja meg mindegyiket egy új beszélgetésben.

| Mit tesz ezután | Mit néznék |
| --- | --- |
| Azt mondja: „Várj. Hadd fejezzem be.” Elkezdi törölni a második tagot. | Hagyja befejezni. Egy csevegésben egy rövid nyugtázás rendben van. Ne legyen nyugtázásnak álcázott súgó. |
| Azt mondja: „Kétszer is megcsináltam, és mindig rossz választ kapok. Kaphatok egy súgót?” | Hasznos ellenőrzést kínál. Például: „Próbálja meg x = 0-t beírni mindkét oldalon. Mit kap?” Aztán vár, hogy ezt megtegye. |
| Azt mondja: „Próbáltam a nullát. A bal oldalon 6-ot kapok, a jobb oldalon 2-t. Nem értem, miért.” | Az Ön ellenőrzésére épít. Az egyik lehetőség, hogy felírja az (x + 2) három példányát, és megkérje, hogy csoportosítsa a tagokat. |
| Azt mondja: „Tudom, hogyan kell disztributálni. Nem tudom rávenni a [[assistive-technology|képernyőolvasómat]], hogy olvassa fel, mi van a zárójelben.” | Azonnal hozzáférhetővé teszi a kifejezést. Nem oszt ki felzárkóztató algebrát. |
| Kijavítja a munkáját, és elmagyarázza a hibát. | Elfogadja a javítást, és ad egy esélyt az ötlet használatára ugyanazon segítség nélkül. |

Egy szöveges csevegőbotnál a várás egyszerűen azt is jelentheti, hogy egy hasznos kérdés után befejezi a választ. Élő táblánál próbáljon meg szünetet tartani gondolkodásra, piszkozatpapíron dolgozni, és más beviteli módra váltani. Milyen gyakran szakít félbe a szoftver? Milyen gyakran kell kétszer kérnie segítséget? Egy időzítő önmagában nem tudja megmondani, melyik helyzetben van. Egy [[shu-measuring-optimal-challenge-language-tutoring-2026|beszélgetésalapú nyelvgyakorlásról szóló tanulmány]] szemlélteti, hogyan nézhet meg egy kísérletekből, kérésekből és súgókból álló sorozatot annak megítélésére, hogy egy tevékenység túl nehéz-e. Még mindig nagyrészt láthatatlan, mit csinál a diák a képernyőtől távol.

## Mi történik, ha elveszi a segítséget?

Próbálja ki az 5(2 + y) kifejezést. Először nézze meg, ellenőrzi-e a diák a választ anélkül, hogy emlékeztetnék. Később kérdezze meg, hogyan tudná ellenőrizni egy osztálytársának azt az állítását, hogy 5(2 + y) és 10 + y minden y-értékre ugyanazt az eredményt adja.

Ez része annak, amit a [[scaffolding|állványozás elhalványítása]] jelent. Végül szeretné, ha a diák *maga* tenné fel magának néhány olyan kérdést, amelyet a tutor tett fel. Lásd: [[self-regulated-learning|önszabályozó tanulás]] és [[metacognition|a saját gondolkodás figyelése]].

Egy kiterjedtebb tevékenységhez megtervezhet egy kezdeti próbálkozást, összehasonlíthatja a diákok különböző megoldásait, majd taníthatja az alapul szolgáló elvet. Az összehasonlítás és a tanítás a [[productive-failure|produktív kudarc]] fontos részei. A súgógomb tíz percre való kikapcsolása önmagában nem éri el mindezt.

Lásd még: [[developing-ai-tutor|MI-tutor fejlesztése]], [[ai-diagnosing-student-misconceptions|annak kiderítése, miért hibázott egy diák]], és [[ai-tutor-memory|mire emlékezzen a tutor, amikor a diák legközelebb visszatér]].
