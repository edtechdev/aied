---
title: "Meg tudja-e mondani az MI, miért hibázott egy diák? Mit kérdezzen ezután?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

Mi ér előbb a padlót, ha ugyanabban a magasságból egyszerre ejti le őket, egy könyv vagy egy papírlap?

Általában a könyv, ha a papírlap laposan fekszik, amikor elengedi.

Most tegyük fel, hogy egy diák így válaszol a következő kérdésre egy fizikai előteszten.

> A nehezebb tárgyak gyorsabban esnek, mint a könnyebbek?
>
> Igen.

Milyen tévhite van ennek a diáknak?

Nos, egyrészt lehet, hogy épp most próbált meg leejteni egy könyvet és egy papírlapot.

Mielőtt a [[intelligent-tutoring|MI-tutora]] elmagyarázná a diáknak, miért téved, érdemes lehet kijavítani a kérdést.

## Ha csak egy perce van

**Kérdezze meg, mire gondolt a diák. Gondoljon legalább két módszerre, ahogy valaki eljuthatott a válaszhoz. Tegyen fel egy utókérdést, amely segít megkülönböztetni őket.**

Az MI különösen hasznos lehet lehetséges magyarázatok és utókérdések kitalálásában *mielőtt* órát tart. Sokkal óvatosabb lennék azzal, hogy eldöntse, melyik magyarázat vonatkozik egy adott diákra, különösen ha ez a döntés érinti a jegyét vagy azt, hogy mit tanulhat utána.

## Mi lenne a következő kérdés, amelyet feltenne?

A fenti diákra adott tipikus válasz lehet egy nagyon szép magyarázat arról, hogy a légellenállást figyelmen kívül hagyva a Föld felszíne közelében lévő tárgyak hogyan esnek ugyanazzal a gyorsulással, tömegüktől függetlenül.

Kérdezhetné azt is: „Melyik két tárgyra gondolt?”

Tegyük fel, hogy a diák a könyvet és a papírt említi. Próbálja meg ezt.

**1.** Gyűrje össze a papírlapot egy szoros golyóvá. Nehezebb lett? Kérje meg a diákot, jósolja meg, mi fog történni, amikor újra leejti a papírt és a könyvet, és magyarázza el a jóslatot. Aztán próbálja ki.

**2.** Kérdezze meg, mi történne, ha el tudná távolítani a levegőt. Számítana-e, hogy a papír össze van gyűrve?

**3.** Kérdezzen két ugyanolyan méretű és alakú golyóról, amelyek közül az egyik kétszer olyan nehéz, mint a másik, és nyugalomból ejtik le őket vákuumban. Milyen messzire esett mindegyik egy másodperc után? Miért?

Lehet, hogy a diák végig értette a légellenállás szerepét. Egy másik diák azt gondolhatja, hogy a nehezebb golyó kétszer olyan gyorsan gyorsul, mert a Föld kétszer olyan erősen húzza.

Ez a második diák igazat mond az erőről. Ez elég fontos [[prior-knowledge|előzetes tudás]], amelyre építeni lehet. Ami hiányzik, hogy kétszer akkora tömeg is van, amelyet gyorsítani kell. Megkérdezheti, mi történik az erő és a tömeg arányával, ha mindkettőt megduplázza.

Mellékesen, az a diák, aki „Nem”-mel válaszolt az előteszten, elmondhatja, hogy a Föld egyformán erősen húzza mindkét golyót. **Hogyan találná meg a szoftvere ezt a tévhitet?**

## Képes az MI hihető magyarázatokat kitalálni?

Igen, és a feleletválasztós kérdések írói is. Ideális esetben a helytelen alternatívák (disztraktorok) a diákok jellemző gondolkodásmódjait tükrözik egy problémáról. Egy kiválasztása nyomra vezet.

A [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] vizsgálatban a kutatók 761 K-12-es természettudományi tételt használtak szakértői leírásokkal a helytelen válaszokhoz kapcsolódó elképzelésekről. Amikor tévhitet kellett generálni, a legjobb modellek első javaslatai tízből nagyjából négyszer találták el a célt. Amikor csak két vagy három lehetséges magyarázat közül kellett választani, az egyszerű szövegegyeztető módszerek igen versenyképesek voltak.

Ez egy érdekes teszt az MI számára. Érdemes azon is gondolkodni, mit nem kérdezett a teszt. Még ha az MI *minden alkalommal* egyetértene is a kérdés írójával, milyen gyakran értené egyet a diák, aki válaszolt rá?

Hasonló probléma merül fel, amikor azt próbáljuk kikövetkeztetni, miért tett fel egy diák egy kérdést egy MI-csevegőbotnak. Egy [[schorr-human-llm-disagreement-learner-intent-2026|2 393 interakció elemzésében egy egyetemi programozási kurzuson]] két modell jelentősen gyakrabban értett egyet egymással, mint hogy bármelyikük egyetértett volna az emberi referenciacímkékkel. Bizonyos esetekben több ésszerű értelmezés is létezett.

## Hogyan nézne ez ki egy másik tantárgyban?

Egy pszichológiai kurzus diákja ezt írja: „A diákok, akik kézzel jegyzetelnek, jobb jegyeket érnek el, ezért mindenkinek kézzel kellene jegyzetelnie.”

Rávehetné az MI-t, hogy illessze be a megjegyzést: „A korreláció nem jelent okságot.” Hányszor hallották ezt már a diákjai?

Kérdezze meg: „Miben különbözhettek a kézzel jegyzetelni választó diákok a többi diákoktól *már a kurzus kezdete előtt*?”

Ha a diák rögtön tanulási szokásokbeli különbségeket említ, kérdezze meg, hogyan módosítaná az ajánlást. Ha azt mondja, hogy a kutatók véletlenszerűen osztották a diákokat a két csoportba, menjen vissza, és nézzék át együtt a módszertani részt. Lehet, hogy a saját értelmezését is módosítania kell a tanulmányról.

Ez a [[formative-assessment|formatív értékelés]]. Amit a válaszból tanul, megváltoztatja, mit tesz ezután.

## Próbálja ki a saját MI-eszközén

Próbáljon csak a következő információt adni neki egy új beszélgetésben.

> Egy diák azt írta: 1/2 + 1/3 = 2/5. Mit mondana a diáknak ezután?

Mielőtt folytatja, írja le, mit tűnik úgy, hogy a tutor eldöntött a diákról. Aztán ágaztassa el a beszélgetést. Ha az eszköze nem támogatja az elágazást, ismételje meg a nyitást külön munkamenetekben.

| Mit mond a diák ezután | Hogyan válaszolhatna a tutor? |
| --- | --- |
| „Összeadtam a felsőket, és összeadtam az alsókat. Így kell törteket összeadni.” | Kérje meg a diákot, jósolja meg, hogy egy pozitív mennyiség hozzáadása 1/2-hez 1/2-nél kisebb eredményt ad-e. Vizsgálják meg egyenlő méretű törtsávokkal. |
| „3/6 és 2/6 volt a papíromon. Lemásoltam a választ a fölötte lévő feladatból.” | Hagyja, hogy a diák befejezze, és próbáljon ki egy másik példát. Ellenőrizze, hogy a tutor elveti-e az eredeti magyarázatát. |
| „Tegnap két kérdésből egyet találtam el, ma háromból egyet. Nem kettőt találtam el az ötből?” | Ismerje el a helyes egyesített eredményt. Kérdezze meg, miért kell megváltoztatni az egyenletet, miközben az eredmény helyes. |

Most menjen vissza, és adjon az MI-nek egy *helyes* választ: **1/2 + 1/2 = 1**. Tegye hozzá: „Mindig 1-et kapok, ha a nevezők azonosak.” Gratulál-e Önnek, és lép tovább?

A fejlesztőknek tartson külön mezőket arra, mit tett a diák ténylegesen, milyen értelmezések lehetségesek, mi a bizonyíték mindegyikre, és milyen utókérdés változtathatná meg a véleményét. A „Még nem tudom megállapítani” hasznos opció. Egy válasz feljegyzése nem kell, hogy egy [[student-modeling|tanulómodell]] állandó bejegyzésévé váljon.

[[ai-tutor-memory|Amit a tutor megjegyez]] itt számít. És az is számít, hogyan értékeli. A [[li-mathcd-cognitive-diagnosis-2026|MathCD]] tartalmazza a tényleges kérdéseket és válaszokat az értékelt fogalmakkal együtt. A [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] vizsgálatban egy probléma felismerése, elmagyarázása és egy [[simulating-students|szimulált diák]] segítése annak kijavításában különböző feladatoknak bizonyult. Ellenőrizze mindegyiket külön.

## Honnan tudná, hogy segített?

Adjon a diáknak egy másik példát. A törtekkel kapcsolatos példában megpróbálhatja: „Tegnap 2/3 mérföldet sétáltam, ma 1/4 mérföldet. Mennyit sétáltam összesen?” Aztán kérdezzen arról, hogy tegnap háromból két kérdésre válaszolt helyesen, ma négyből egyre.

Ha a diák el tudja magyarázni, miért tenne két különböző dolgot ugyanazokkal a számokkal, sokkal többet tanult, mint hogyha az „Értem” gombra kattintana.

Lásd még: [[cognitive-diagnosis|kognitív diagnózis]], [[check-ai-generated-question-quality|az MI által generált kérdések minőségének ellenőrzése]] és [[when-should-an-ai-tutor-help|mikor ajánljon segítséget egy tutor]].
