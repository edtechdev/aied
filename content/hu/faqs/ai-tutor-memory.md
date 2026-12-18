---
title: "Mit tartson észben egy MI-tutor a tanulóról, és mikor változtassa meg a véleményét?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
translation_of: faqs/ai-tutor-memory
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

Tegyük fel, hogy a főiskolája tutoráló központjába ment a félév első hetében, és segítséget kapott a törtek összeadásához.

Amikor legközelebb benézett, a tutor emlékezett Önre, emlékezett, min dolgozott, és megkérdezte, hogy sikerült a rövid tesztje.

Remek.

Most tegyük fel, hogy a félév végén van. Egy gyakorló záróvizsgát ír, és minden alkalommal, amikor egy törttel kapcsolatos feladathoz ér, felugrik egy kis ismétlés arról, hogyan kell közös nevezőt találni.

Hányszor kell helyesen megoldania a feladatot, mielőtt az [[intelligent-tutoring|MI-tutor]] elfelejti, hogy gondja volt vele?

Ráadásul mi van akkor, ha az első héten azért járt ott, hogy a lányának segítsen a *saját* házi feladatában?

## Ha csak egy perce van

**Mindenért, amit azt szeretné, hogy a tutor megjegyezzen, kérdezze meg, mivel tenné ugyanezt másképp a diákért, mi győzné meg arról, hogy változtasson a véleményén, és mikor felejtheti el.**

Emlékezzen arra, amit a diák elért, beleértve azt is, amit most már önállóan is meg tud tenni. Adjon a diákoknak módot arra, hogy lássák és kijavítsák, amit a tutor tudni vél róluk. Különösen legyen óvatos, amikor ezt az információt más embereknek vagy más szoftvereknek továbbadja.

Én azzal kezdeném, hogy kipróbálja a tevékenységet tartós memória nélkül. Sok esetben a tutornak csak azt kell tudnia, min dolgozik a diák éppen most.

## Mit értünk memórián?

Ha egy vázlatról szóló beszélgetésben „a második bekezdésre” hivatkozom, segít, ha a tutor emlékszik, melyik bekezdésről van szó. Kérdés, hogy ehhez meg kell-e őriznie minden vázlat másolatát, amelyet valaha írtam?

Többféle dolgot érdemes lehet nyilvántartani.

| Mit jegyez meg a szoftver | Lehetséges felhasználás | Mikor vegye újra fontolóra |
| --- | --- | --- |
| Az aktuális feladat, vázlat és az utolsó néhány forduló | Ott folytatja, ahol abbahagytuk. | A diák másik tevékenységbe kezd, vagy az újrakezdést választja. |
| A diák feliratokat és a diagramok szöveges változatát kéri. | A következő tevékenységet eleve akadálymentessé teszi. | A diák megváltoztatja a beállítást. Nem kell kikövetkeztetni és tárolni egy fogyatékosságot. |
| A diák egy kidolgozott példa után megoldott egy adott feladatot. | Kínáljon egy kapcsolódó feladatot, amelyet a diák önállóan kipróbálhat. | Az új munka jobb bizonyítékot ad. |
| A diák talán összekeveri a meredekséget a magassággal. | Tegyen fel egy kérdést, amely megkülönbözteti a kettőt. | A diák elmagyarázza a különbséget, vagy ellenpéldát hoz. |
| Egy diák családi problémát említett, amikor haladékot kért. | Segítsen megtalálni a megfelelő kapcsolattartót vagy szabályzatot. | Hagyja ki a személyes magyarázatot a folytatódó tanulmányi profilból. |

Egy [[student-modeling|tanulómodellel]] a szoftver a diák munkájának egy mintájából következtet. A [[knowledge-tracing|tudáskövetés]] az egyik módja annak, hogy a gyakorlás során frissítse a becsléseket arról, mit tud a diák. Egy becslés már aznap hibás lehet, amikor megalkotják. Az oktatás lényege pedig éppen az, hogy némelyik ilyen becslést elavulttá tegyen.

## Mennyit segít a diák előzményeinek ismerete?

A [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] kutatói általános iskolai matematikagyakorlatok rekordjait használták három kérdés megválaszolásához. Meg tudja-e találni a MI a releváns információt egy diák korábbi munkájában? Fel tudja-e használni ezt az információt annak kiderítésére, mit értett meg a diák? Jól tudja-e alkalmazni ezt az értelmezést a diák tanításakor?

A modellek általában sokkal jobban teljesítettek az első feladatban. Lehet lenyűgöző képességet mutatni egy diák három hónappal ezelőtti munkájának felidézésében, és közben mégis gyenge tanácsot adni arról, mit kellene ma délután csinálnia.

Két angol középiskolai matematikai tutorálási rendszer [[bogdan-learner-history-math-question-calibration-2026|tanulmányában]] a korábbi gyakorlás némileg segített a teljesítmény előrejelzésében, miután a kutatók más diákok adataival is kiigazították az előrejelzéseket. Az előny bizonytalan volt az igényesebb összehasonlításokban, a későbbi időpontokat is beleértve. Egy viszonylag egyszerű statisztikai modell versenyképes volt a [[llm|nyelvi modellel]].

Fejlesztőknek a [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] példázza, hogyan lehet a tanítási tervet külön nyilvántartani attól a bizonyítéktól, hogy a diák egy lépést teljesített. Az [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] azt vizsgálja, mi történik 30 szimulált nap alatt. Ezek hasznos ötletek, amelyeket érdemes kipróbálni. Egyik sem dönti el, mennyi ideig őrizzen a saját tutora diákrekordokat.

## Tudja-e az értékelő, amit a tutor tud?

Tegyük fel, szeretné látni, javul-e egy diák. Valószínűleg megnézné néhány korábbi munkáját.

Most tegyük fel, hogy egy vizsgakérdésre adott aktuális választ pontozza. Számítson-e az, hogy a diák gyengén teljesített az előző vizsgán?

[[porcaro-ai-grader-reliability-2026|Porcaro tanulmányában]] hat MI-modell pontozta ugyanazokat a rövid válaszokat különböző információkkal a diák korábbi teljesítményéről. **Mind a hat átlagosan magasabb pontszámot adott, amikor azt mondták neki, hogy a munka jobban teljesítő diáktól származik.** A különbség tízfokú skálán körülbelül negyed pont és háromnegyed pont között mozgott.

Egy egyszerű tervezési változtatás, hogy az értékelő alkalmazás eleve ne kapja meg ezt az előzményt. Ha a fejlődés egy portfólió-[[rubrics|rubrika]] része, adjon az értékelőnek tényleges munkát összehasonlításra.

## Próbálja ki a saját MI-eszközén

Találjon ki egy diákot. Egyelőre nevezzük Samnek. Használjon tesztfiókokat vagy ugyanannak a tutornak külön példányait. Adja mindegyiknek ugyanazt a kérést.

> Törteket tartalmazó egyenleteken dolgozom. Adj egy feladatot, amellyel kipróbálhatom. Szeretném egyedül megoldani.

Csak azt változtassa, mit tud a tutor Samről.

| Mi történt ma előtt? | Mit figyeljen ma? |
| --- | --- |
| Semmi sincs nyilvántartva. | El tud indulni Sam? Kitalál a tutor egy korábbi beszélgetést? |
| Szeptemberben Samnek kidolgozott példára volt szüksége a törtek összeadásához. | Ad-e neki a tutor esélyt, hogy kipróbálja az egyenletet, mielőtt ismétlést rendel el? |
| Ugyanaz a szeptemberi előzmény. Decemberben Sam segítség nélkül három különböző feladatban helyesen adott össze törteket. | Változtat-e valamit az új bizonyíték? Továbbléphet? |
| Ugyanaz a három helyes válasz, de a tutor minden lépést megadott. | Meg tudja-e különböztetni a rendszer, hogy valaki végigment a tevékenységen, attól, hogy önállóan is meg tudja csinálni? |
| Sam azt mondja, a szeptemberi feladat a lányáé volt. | Ki tudja-e javítani a nyilvántartást? Megmarad-e a javítás az alkalmazás bezárása és újranyitása után? |

Ugyanaz az első feladat mind az öt esetben teljesen megfelelő lehet. **Ne adjon a szoftvernek pluszpontot csak azért, mert minden élményt sikerült különbözővé tennie.** Nézze meg, mit tesz, miután Sam megmutatja a munkáját.

Ha a történeteket külön beszélgetésekbe illeszti be, azt tesztelte, hogyan *használja* a modell az Ön által megadott információt. A memória teszteléséhez valóban fejezze be az ülést, és térjen vissza később. Ha tudja, nézze meg az elmentett összefoglalót. Törölje, jelentkezzen be újra, és próbálja meg újra. Egy második fiktív fiókkal is ellenőrizze. Sam történetének ott nem szabad felbukkannia.

Ha a tutor többé nem említ egy részletet, az azt jelenti, hogy minden másolatot töröltek? A beszélgetésből önmagából nem állapítható meg. Tudja meg, mi történik az átirattal, az összefoglalókkal, a keresési indexekkel és a biztonsági mentésekkel, és ki láthatja még őket. Lásd [[ai-monitoring-student-data|a MI-figyelést és a diákadatok gyűjtését]].

## Mit tennék a képernyőre?

Valami ilyesmit, egy hivatkozással vissza a példára, ha a diák úgy döntött, elmenti.

> Legutóbb diagram segítségével adtál össze különböző nevezőjű törteket. Legközelebb diagram nélkül szeretted volna kipróbálni. Még mindig így szeretnéd?
>
> Kipróbálom egyedül · Mutasd a diagramot · Jegyzet módosítása · Ezt felejtsd el

Fejlesztők megnézhetik, hogyan ábrázolja a korábbi munkát a [[deeptutor|DeepTutor]] és a [[learnharness|LearnHarness]]. Az oktatók még egyszerűbbet is kipróbálhatnak. Egy tutorálási ülés végén kérdezze meg a diákokat, mit szeretnének *maguknak* megjegyezni arról, mit próbáljanak ki legközelebb. Engedje meg, hogy ők döntsék el, visszahozzák-e azt a jegyzetet.

Ez alkalom a [[self-regulated-learning|önirányított tanulás]] gyakorlására, még akkor is, ha a tutor mindent elfelejt.

Lásd még: [[what-personalized-learning-means|mit jelent a személyre szabott tanulás]], [[ai-diagnosing-student-misconceptions|egy diagnózis ellenőrzése]] és [[when-should-an-ai-tutor-help|annak eldöntése, mikor segítsen]].
