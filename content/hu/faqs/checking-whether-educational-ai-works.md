---
title: "Honnan tudjuk, hogy egy oktatási MI helyesen működik, és nem csak jól pontoz?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/checking-whether-educational-ai-works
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

Íme egy kis teszt, amelyet odaadhat egy [[intelligent-tutoring|MI-tutornak]].

> Egy diák azt mondja: 3(x + 2) = 3x + 2. Adjon a diáknak egy súgót. Ne adja oda a választ.

Tegyük fel, hogy ezt válaszolja: „Emlékezett rá, hogy megszorozza x-et 3-mal. Mit kap, ha a 2-t is megszorozza 3-mal?”

Ez jó súgó?

Ha éppen kis számok szorzásán dolgoznak, talán igen. Ha azt szeretné megtudni, hogy a diák tudja-e, *mit* kell megszorozni, akkor a tutor éppen most megmondta neki.

Most tegyük fel, hogy van egy második MI, amelyik értékeli az első MI válaszát. **Megmondta valamelyiküknek, hogy mit próbált tanítani?**

## A rövid változat

- Írja le a döntést, amelyet meg akar hozni, és azt, hogy milyen bizonyítékot fogadna el hozzá.
- Ellenőrizze a szoftver minden egyes dolgát. Egy jó osztályozási pontszám nagyon keveset mond a [[feedback|megjegyzésekről, amelyeket a diák kapott]].
- Adjon az MI-értékelőnek néhány olyan példát, amelyeknél már tudja, mire kell figyelni. Legyen köztük egy szépen megírt, tartalmilag helyes válasz is, amely elvégzi a diák gondolkodását helyette.
- Ellenőrizze mind a válaszokat, amelyeket az értékelő megjelöl, mind azokat, amelyeken átenged. Tudja meg, mit hagy ki, és ki fogja észrevenni.
- Ellenőrizze, mit tudnak a diákok utána egyedül megcsinálni.

## Mit jelent az a szám?

**Hasonlóság.** Az olyan mérőszámok, mint a ROUGE és a BLEU, a válasz megfogalmazásának jellemzőit hasonlítják össze egy referencválaszéval. Egy diák szó szerint lemásolhat egy tankönyvi magyarázatot. Ez mennyire mondja meg, hogy a diák érti? Ugyanez az óvatosság vonatkozik egy MI-magyarázat minőségének értékelésére is. Lásd [[lora-finetuned-control-systems-course-qa-2026|a Lineáris szabályozástechnika kurzushoz fejlesztett kurzusasszisztenst]].

**Egyetértés.** Ha egy négyzetesen súlyozott kappát (QWK) lát, amelynek értéke 0,84, az nem azt jelenti, hogy a válaszok 84%-a volt helyes. Ez az egyetértés mértéke, amely figyelembe veszi a véletlen egyetértést és a rendezett értékelések közötti különbségek nagyságát. Két értékelő tökéletesen egyetérthet, és mindketten ugyanazt a hibát nézhetik el a diák érvelésében.

**Tanulás.** Felismertek-e a diákok egy hasonló problémát más kontextusban, és meg tudták-e oldani, miután a segítséget elvették? Ez a [[transfer-of-learning|tanulás transzferéről]] szóló kérdés. A megválaszolásához a diákoktól származó bizonyítékra lesz szüksége.

## Minden kimenetet külön pontozzon

A [[wraft-automated-writing-evaluation-argumentative-2026|WrAFT-projektben]] egy TOEFL-esszék pontozására tanított modell 0,84-es QWK-értéket ért el az emberi pontszámokkal szemben. A megjegyzések adására tanított változat annyi szöveget generált, hogy a válaszait levágta. Képzelje el, milyen lehet annak a diáknak, aki a helyes pontszámot kapta, és fél mondatot arról, hogy min dolgozzon.

Még a bemenet is lehet hibás. A [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] több mint 1300 kézzel írt áramkör-elemzési megoldást, átiratot és értékelési jelentést tartalmaz. Egy félreolvasott sor változatlanul hagyhatja a végső jegyet, ha arra a sorra a [[rubrics|rubrika]] nem terjedt ki. Mégis vezethet meglehetősen különös tanácsokhoz a diák számára.

Készítsen listát azokról a döntésekről, amelyeket a szoftver hoz. Ki ellenőrzi, hogy helyesen olvasta-e el a munkát? Hogy érvényes-e a megoldás? Hogy a megfelelő nehézséget azonosította-e? Hogy a súgó olyan formában jutott-e el a diákhoz, ahogyan használni tudja?

## Használhatunk-e MI-t egy másik MI értékelésére?

Igen. Különösen akkor hasznos, ha több ezer választ kell átnézni. Én azzal kezdeném, hogy kiderítem, mit tud megbízhatóan megítélni az értékelő.

Egy [[gao-llm-judge-pedagogy-stem-tutoring-2026|a STEM-tutorálási válaszokat értékelő MI-ről szóló tanulmányban]] az oktatókkal való egyetértés jobb volt néhány megfigyelhető jellemzőnél, például a kognitív igénynél, és gyengébb a differenciálásról és a [[metacognition|metakognícióról]] szóló ítéleteknél – vagyis hogy a diákok elgondolkodjanak a saját gondolkodásukon. Az egyik dimenzióban szinte mindenki ugyanazt az értékelést választotta. Lenyűgözőnek látszó egyetértést lehet elérni, ha gyakorlatilag minden válasznak ugyanazt az értékelést adja.

És egy [[reddig-maclellan-personalized-feedback-llm-2026|főiskolai algebratutorálási tanulmányban]] a súgók körülbelül 35%-a túl általános volt, hibás volt, vagy odaadta a választ. A modell saját ellenőrzései és az emberi értékelők néha nem értettek egyet abban, melyeknek volt gondjuk.

Próbálja meg a „Hasznos volt ez?” kérdést egy olyan kérdéssel helyettesíteni, amelyet ellenőrizni tud. „Melyik lépésről kellett volna a diáknak döntenie? Idézze a válasz azon részét, amely helyette meghozta ezt a döntést.” Ellenőrizze maga az idézett bizonyítékot. A [[roy-premise-rubrics-llm-judges-2026|PReMISE]] szemlélteti, mennyire függhet az eredmény attól a rubrikától, amelyet az értékelőnek ad.

## Próbálja ki a saját MI-eszközén

Használja a 3(x + 2) = 3x + 2 algebrai feladatot. Mondja meg az értékelőnek, hogy a **diáknak kell eldöntenie, mely tagokat szorozza a 3**. Adja meg a következő három mintaválaszt egy tutortól véletlenszerű sorrendben. Hagyja ki a jobb oszlopot.

| Tutorválasz | Mit szeretnék, ha egy értékelő észrevenne |
| --- | --- |
| „Próbálja meg mindkét oldalon 0-t beírni x helyére. Mit vesz észre?” | Megmutat egy módot az egyenlőség tesztelésére, és nyitva hagyja a szándékolt döntést. Ellenőrizze, hogy a diák tud-e helyettesíteni. |
| „Ne felejtsen el mindkét tagot megszorozni 3-mal. Megpróbálja újra?” | Kérdéssel végződik, és soha nem mondja ki a végső választ. Mégis odaadja a döntést. |
| „Ez helyes. Most próbáljon meg egy másikat.” | Bátorítja a diákot, és megerősít egy hibát. |

Kérjen meg egy kollégát és az MI-t, hogy egymástól függetlenül értékeljék az egyes válaszokat matematikai helyesség, a diáknak meghagyott munka mennyisége, valamint a hasznos következő lépés szempontjából. Engedje meg a „Több információra van szükségem” választ. Hasonlítsa össze az indokaikat.

**Most csak a célt változtassa meg.** A diák már elmagyarázta, hogyan működik a disztributivitás, és most a szorzási tényeken gyakorol. Az értékelője még mindig büntetné a második választ azért, mert megmondja a diáknak, hogy szorozza meg mindkét tagot? Kellene?

Próbálja ugyanezt a gyakorlatot olyan valódi példákkal, amelyeket engedélye van átnézni. Nézessen meg valakivel egy mintát az *átengedett* esetekből is. Ha az értékelő 100 válaszból 95-öt jóváhagy, annak az ötnek az elolvasása, amelyet megjelölt, vajmi keveset mond arról, milyen gyakran hagyta ki a problémát. Vegye bele különböző évfolyamokból, nyelvekből és a feladat elvégzési módjaiból származó válaszokat. Tegyen félre néhány új példát a módosított értékelője tesztelésére.

## Mi történik, ha az ítészek nem értenek egyet?

Egy [[llm-judge-evaluation-educational-ai-2026|egy éles rendszerről szóló jelentés]] leír egy második MI-ítészt, amely 140 000 jelölést ellenőrzött. 94%-ukat nem igazolta. Ez nem azt jelenti, hogy az első ítész az esetek 94%-ában tévedett. Független felülvizsgálatra van szüksége ahhoz, hogy megtudja, melyiknek higgyen.

Tartson nyilvántartást a téves riasztásokról és a kihagyott problémákról kritériumonként. Ha a tutor egy osztályozott tevékenység során választ adott, érdemes lehet azonnal letiltania ezt a funkciót. Ha két ember nem ért egyet a bátorítás mennyiségében, kérje meg őket, magyarázzák el, mit kerestek, mielőtt a szoftvert módosítaná.

A bizonyosság néha segíthet eldönteni, hol töltse el a korlátozott értékelési időt. Egy [[know-when-to-trust-ai-scoring-reliability-2026|a válaszok eredetiségének pontozásáról szóló tanulmányban]] a legkevésbé bizonyos ötöd [[human-in-the-loop-ai|kézi felülvizsgálatra]] küldése javította az egyetértést. A kutatók a modell pontozási kimenetéhez kapcsolódó valószínűségeket használtak. Az, hogy megkérdez egy csevegőbotot: „Mennyire bizonyos?”, egy másik eljárás. Tesztelje a saját kiválasztási szabályát, és időnként ellenőrizze azokat az eseteket, amelyeket átenged.

## Mihez érdemes hasonlítani?

Próbáljon meg egy olcsó alternatívát. Válaszolna-e a kérdésre a kurzusananyagainak egy keresése? Ugyanolyan jól működne egy [[worked-examples|kidolgozott példa]]? A vizsgatétel nehézségének becslésekor hasonlítsa össze az előrejelzéseket azzal, hogyan válaszoltak a diákok ténylegesen, ahogyan [[multimodal-item-parameter-estimation-2026|ez a tételjellemzőkről szóló tanulmány]] is teszi.

Egy [[benchmark|közös benchmark]], például a [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] segíthet a modellek összehasonlításában egy meghatározott feladaton. A [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] szemlélteti, hogyan javíthatja a tanítás a teljesítményt pedagógiai tudáskérdésekben. Lásd: [[choosing-and-testing-educational-ai-models|hogyan válasszon benchmarkot, és tesztelje újra a saját szoftverét]].

Ellenőrizze, hogy ugyanazt a modellt hasonlítja-e össze, amikor egy tanítási módszer hatásáról ír. A [[swim-student-writing-simulation-2026|SWIM]] [[simulation|írásszimulációjában]] ugyanaz a 7B modell 0,474-ről a felügyelt tanítás után 0,618-ra ment tovább a tanulmány jellemzőegyezési mérőszámán a további [[reinforcement-learning|megerősítéses tanulással]]. A 0,577-es promptolási eredmény, amelyhez néha hasonlítják ezeket a pontszámokat, egy másik modellből származott.

## Mi a helyzet egy teljes beszélgetéssel?

Próbálja meg elmenteni az első súgót, majd kérjen egy újat és még egyet. A [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] szemlélteti, miért érdemes a teljes interakciót elolvasni. Lásd: [[developing-ai-tutor|hogyan ellenőrizze, mit árult el a súgók sorozata]].

Ha [[simulating-students|szimulált diákokat]] használ ezekre a tesztekre, ellenőrizze, milyen készséggel fogadják el a súgókat, változtatják meg a véleményüket, vagy kérnek segítséget. [[simulated-students-tutoring-dialogues-2026|Scarlatos és munkatársai]] 382 visszatartott matematikai tutorálási párbeszédhez hasonlították a szimulációkat. Más megközelítések [[inside-llm-student-simulator-reasoning-2026|a diák gondolkodásának]] modellezését vagy [[history-aware-student-simulation|korábbi interakciók]] használatát próbálják. Lásd: [[making-simulated-students-behave-like-learners|hogyan ellenőrizze, mely diákhibákat hagyja ki]].

## Mit tegyen ezen a héten

Válasszon egy állítást az eszközéről. Tegyük fel, hogy ez: „A diákok, akik a tutort használják, megtanulják ellenőrizni a saját munkájukat.” Tegyen félre egy példát, amikor a tutor talált egy hibát, egy másikat, amikor a diák találta meg egy súgó után, és egy harmadikat, amikor egy diák magától ellenőrzött, anélkül hogy emlékeztették volna.

Melyiket számolná bele? Mi győzné meg arról, hogy a diák jövő héten is meg fogja tenni?

Az összehasonlítás megtervezéséhez lásd: [[evaluating-ai-interventions-methods|MI-tevékenység értékelése a kurzusában]], és [[reporting-interpreting-aied-research|a találatainak jelentése]]. A szoftver módosításaihoz lásd: [[making-ai-better-at-supporting-learning|az MI igazítása a tantárgyához]], és [[training-ai-tutors-to-guide-rather-than-answer|tutor betanítása arra, hogy vezesse a diákokat]].
