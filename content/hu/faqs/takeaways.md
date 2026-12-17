---
created: "2026-12-11T20:33:00-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
confidence: high
title: "Mik a fő tanulságok a MI oktatási kutatásából, és mit kellene másképp tennünk?"
updated: "2026-12-16T22:23:03-05:00"
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

## Ha csak egy perce van

Az [[ai-education|MI az oktatásban]] kutatásának talán legfontosabb tanulsága, hogy **a MI segíthet jobban teljesíteni egy feladatban, miközben kevésbé teszi képessé Önt hasonló munka önálló elvégzésére.**

Az is lehet, hogy segít megtanulni olyasmit, amit korábban nem tudott volna megtenni.

Például tegyük fel, hogy csaknem 1 000 [[secondary-education|középiskolás]] diáknak adott néhány matematikai feladatot gyakorlásra. Néhány diák használhatta a tankönyvét és a jegyzeteit, mások egy általános célú MI-[[conversational-ai|chatbotot]] is használhattak, egy harmadik csoport pedig hozzáférhetett egy, a tanárai segítségével tervezett [[intelligent-tutoring|MI-tutorhoz]].

**Melyik csoporttól várná, hogy a legjobban teljesítsen egy későbbi vizsgán, amikor egyik diák sem használhat MI-t?**

Íme, amit [[generative-ai-guardrails-harm-learning|Bastani és munkatársai (2025)]] találtak.

| Diákok, akik… | Teljesítmény a gyakorlófeladatokon | Teljesítmény egy későbbi vizsgán MI nélkül |
| --- | --- | --- |
| Nem használtak MI-t | Összehasonlító csoport | Összehasonlító csoport |
| Általános célú MI-chatbotot | 48%-kal magasabb | 17%-kal alacsonyabb |
| Tanulást támogató MI-tutort | 127%-kal magasabb | Nincs szignifikáns különbség |

Mindkét MI-eszköz ugyanazon alapmodellre (GPT-4) épült. A tanárok segítettek az egyiket úgy megtervezni, hogy utalásokat adjon, előre jelezze a gyakori hibákat, és vezesse a diákokat a feladatokon. A másik hasonló volt ahhoz, amivel a diákok egy általános célú chatbot használatakor találkozhatnak. A százalékok a MI nélkül gyakorló csoporthoz viszonyított relatív különbségek.

Egyébként vegye észre, hogy még azok a diákok sem teljesítettek szignifikánsan jobban a vizsgán, akik a gyakorlófeladataikon **127%-kal jobban** teljesítettek.

Egy másik, [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|egyetemi fizikahallgatókat érintő kísérletben]] viszont a speciálisan tervezett MI-tutort használó diákok több mint kétszeres medián [[learning-gains|tanulási nyereséget]] értek el, mint az [[active-learning|aktív tanulásos]] órán részt vevő diákok, kevesebb idő alatt. Ez két konkrét leckére vonatkozott, a tanulást röviddel utána mérték.

Tehát segít vagy árt a MI a tanulásnak?

Nos, segít vagy árt a tanulásának, ha valaki segít a házi feladatában?

Ez valószínűleg nagymértékben attól függ, mit tesz Ön és mit tesz az a másik személy.

Ha ezer kutatási cikk következményeit néhány ajánlásra kellene szűkítenem, azok a következők lennének.

- **Figyeljen arra, mit tanul meg megtenni az, aki a MI-t használja.** Egy oktatási tevékenység sikeres befejezése és az abból a tevékenységből való tanulás két különböző dolog.
- **Használja a MI-t további gyakorlási, [[feedback|visszajelzési]], ötletfelfedezési és a tanultak alkalmazási lehetőségek létrehozására.** Legyen különösen óvatos, amikor ezeket a lehetőségeket akarja kiváltani vele.
- **Ne feltételezze, hogy észreveszi, amikor a MI téved, vagy amikor túlzottan függővé válik tőle.** Ezek egyikében sem vagyunk különösebben jók (lásd [[automation-bias|automatizálási torzítás]] és [[metacognition|metakogníció]]).
- **Gondolja át újra néhány meglévő oktatási gyakorlatunkat.** A MI olyan problémákat tár fel, amelyekkel hagyományosan tanítunk, értékelünk, motiválunk és támogatjuk a diákokat.
- **Tudjon meg többet arról, hogyan tanulnak az emberek.** A tanulás, a motiváció, az emberi viselkedés és a hatékony tanítás megértése valószínűleg tovább szolgálja Önt, mint bármely konkrét MI-eszköz használatának ismerete.

## Ki Ön?

- [Diák vagyok](#if-you-are-a-student)
- [Oktató vagy tanár vagyok](#if-you-are-an-instructor-or-teacher)
- [Szülő vagy gondozó vagyok](#if-you-are-a-parent-or-caregiver)
- [Oktatástervező vagyok](#if-you-are-an-instructional-designer)
- [Oktatói vagy szakmai fejlesztést nyújtok](#if-you-provide-faculty-or-professional-development)
- [Oktatási szoftvert vagy MI-eszközöket fejlesztek](#if-you-develop-educational-software-or-ai-tools)
- [Oktatási vezető vagy politikai döntéshozó vagyok](#if-you-are-an-educational-administrator-or-policymaker)
- [Oktatáskutatással foglalkozom](#if-you-conduct-educational-research)

A többi csoportnak szóló javaslatok közül is találhat hasznosakat.

## Ha diák

**A rövid változat.** A MI-nek néhány leggyakrabban csábító, az iskolát megkönnyítő használati módja egyben megnehezítheti, hogy későbbi kurzusokban és a karrierjében sikeres legyen. Szerencsére vannak viszonylag egyszerű módok a MI használatára, amelyek valóban segíthetnek többet tanulni és jobban kihasználni a tanulásra szánt idejét.

### Mennyit tanul valójában?

Gondoljon az utolsó feladatra, amelyet a MI segítségével fejezett be.

- Ha holnap MI nélkül kellene befejeznie egy hasonló feladatot, milyen jól teljesítene szerinte?
- El tudná magyarázni a válaszait valaki másnak? El tudná magyarázni, miért lennének bizonyos alternatív válaszok hibásak?
- Ha a MI hibás választ adott volna, mennyire valószínű, hogy észrevette volna?
- Előfordult már, hogy jól teljesített házi feladatokban, majd meglepődött, milyen gyengén teljesített egy vizsgán ugyanabból az anyagból?

Mielőtt tovább olvassa, talán tényleg próbáljon meg válaszolni a feladat egyik kérdésére anélkül, hogy megnézné a korábbi válaszait.

Hogy sikerült?

### „De mindent megértettem, amit a MI elmagyarázott nekem.”

Valószínűleg tényleg megértette. Sajnos, ha valamit megért, miközben valaki elmagyarázza Önnek, az nem feltétlenül jelenti azt, hogy később fel is tudja idézni vagy alkalmazni tudja.

Látott már valakit hangszert játszani, sportolni, képet rajzolni vagy matematikai feladatot megoldani, és úgy tűnt, hogy viszonylag könnyű, amíg maga is ki nem próbálta?

Valami hasonló történik tanulás közben is. A jegyzetek újraolvasása, a videók nézése és a MI által generált magyarázatok olvasása mind megtévesztő *tudásérzést* adhat.

A pszichológusok ezt a [[metacognition|metakogníció]] részeként vizsgálják (annak képessége, hogy figyelemmel kísérjük és szabályozzuk a saját gondolkodásunkat és tanulásunkat).

Egy [[kreijkes-llm-note-taking-reading-comprehension-2026|hét középiskolás diákjait érintő tanulmányban]] a diákok történelmi eseményekről tanultak jegyzeteléssel, MI-chatbottal folytatott interakcióval vagy mindkettővel.

A diákok könnyebbnek, élvezetesebbnek és hasznosabbnak találták a chatbot használatát a jegyzetelésnél.

Három nappal később a diákok magasabb pontszámot értek el jegyzetelés után, mint a chatbot önmagában való használata után **a tanulás mindhárom mérőszámán**, beleértve az [[reading-education|olvasott szöveg értését]] is.

Sajnos, hogy mennyire *érzi* úgy, hogy tanul, nem feltétlenül jó jelzése annak, mennyit tanul valójában.

### „Miért kell ezt megtanulnom, ha a MI meg tudja csinálni helyettem?”

Ez valójában jó kérdés, és olyan, amelyre az oktatóinak fel kell készülniük, hogy válaszoljanak.

Biztosan vannak dolgok, amelyeket a jövőben valószínűleg nem kell olyan sokáig tanulnia, hogy meg tudjon tenni.

Azonban tegyük fel, hogy alkalmaz valakit, hogy elkészítse az adóbevallását, tervezzen egy hidat, diagnosztizáljon egy egészségügyi állapotot, vagy fejlesszen szoftvert az üzletének.

Kényelmesen felvenne olyan valakit, aki tudta, hogyan kérje meg a MI-t ezek elvégzésére, de nem tudná megmondani, helyesek-e az eredmények?

Az egyik nehézség azzal, ha valaki [[reducing-over-reliance|túlzottan támaszkodik a MI-re]], amikor először tanul valamit, hogy kihagyhatja éppen azokat a tapasztalatokat, amelyek idővel lehetővé tennék, hogy hatékonyan használja a MI-t és felismerje a hibáit.

Minél többet tud egy tárgyról, a MI potenciálisan annál hasznosabb lehet Önnek.

### Néhány javaslat a MI-vel való tanuláshoz

**1. Próbáljon először önállóan válaszolni a kérdésre.**

Még akkor is, ha elég biztos benne, hogy rossz lesz.

Ha megpróbál válaszolni egy kérdésre, az segíthet felismerni a megértésében lévő hiányokat, és meghatározott dolgot ad, amit kereshet, amikor visszajelzést kap.

Ha abszolút fogalma sincs, hol kezdje, kérjen egy [[worked-examples|megoldott példát]] egy hasonló feladat megoldására.

**2. Kérje meg a MI-t, hogy vizsgáztassa, ahelyett hogy csak magyarázna.**

Az egyik leghatékonyabb tanulási stratégia a [[retrieval-spacing-interleaving|felidéző gyakorlás]] (önmagát teszteli).

Például kipróbálhatja az alábbi promptot olyan anyaggal, amelyet megengedhető megosztania.

> Egy bevezető pszichológiai vizsgára tanulok. Tegyen fel nekem egyenként egy-egy kérdést ezek alapján a tanulási célok alapján. Tartalmazzon olyan helyzeteket, amelyekben alkalmaznom kell a tanultakat. Várja meg a válaszomat, mielőtt visszajelzést ad. Ha valamit rosszul csinálok, segítsen kitalálni, miért. Időnként tegyen fel egy másik kérdést valamiről, amit korábban kihagytam.

Valószínűleg nehezebbnek találja ezt, mint azt, ha a MI tanulási útmutatót generálna Önnek.

Ennek része az is, hogy miért érdemes ezt tenni.

**3. Használja a MI-t, hogy kitalálja, miért hibázik valamit.**

> Így próbáltam megoldani ezt a feladatot. Melyik ponton kezdtem el hibázni? Még ne oldja meg a feladat többi részét helyettem.

**4. Ossza el tanulását több napra.**

Kérjen meg a MI-t, hogy segítsen megtervezni több rövidebb tanulási alkalmat. Időnként térjen vissza és gyakoroljon korábbi, a félév elejéről származó anyagot.

Az sokkal könnyebben elérhető eredmény, ha valaki öt perccel az anyag tanulmányozása után tud válaszolni egy kérdésre, mint ha két héttel később tudná megválaszolni.

**5. Kérjen második véleményt (különösen, amikor a MI egyetért Önnel).**

A MI-eszközök néha egyetértenek a felhasználókkal akkor is, amikor tévednek (lásd [[ai-sycophancy|MI-hízelgés]]).

Ellenőrizze a fontos információkat a tankönyve, a tananyagai, az eredeti források, az oktatók, tutorok stb. alapján.

**6. Derítse ki, milyen MI-használat engedélyezett az egyes feladatokban.**

Valami, amit az egyik kurzusban ösztönöznek, a másikban csalásnak számíthat. Még ugyanazon kurzuson belül is feladatonként változhat a MI megfelelő használata.

És ha azért használ a MI-t, mert túlterhelt, összezavarodott, le van maradva a munkájával, vagy fél, hogy elbukik, fontolja meg, hogy tájékoztatja az oktatóját, hogy nehézségei vannak. Sokkal több lehetősége lehet a [[help-seeking|segítségkérésre]], mint amivel tisztában van.

### Próbáljon ki valamit ezen a héten

A következő vizsgája előtt jósolja meg, milyen osztályzatot fog kapni. Aztán írjon gyakorlóvizsgát anélkül, hogy a jegyzeteit nézné vagy segítséget kérne a MI-től.

Hasonlítsa össze a jósolt és a tényleges pontszámát.

Valószínűleg sokkal hasznosabb dolgot tanul meg arról, hogyan készüljön a vizsgájára, mint ha ugyanannyi időt a jegyzetei újraolvasásával töltene.

**Lásd még**

- [[study-with-ai|Hogyan használjam a MI-t hatékony tanulásra és tanuláshoz?]]
- [[prepare-students-ai-careers|Hogyan készüljek fel MI-vel kapcsolatos karrierre?]]
- [[verify-ai-output|Hogyan ellenőrizhetek MI által generált információkat?]]
- [[cognitive-offloading|Kognitív tehermentesítés]]
- [[help-seeking|Segítségkérés]]

## Ha oktató vagy tanár

**A rövid változat.** Ha egy dolgot javasolnék a MI-re válaszul, az az lenne, hogy gondolja át újra, mit kell a diákoknak ténylegesen megtenniük, hogy sikeresek legyenek a kurzusában. Mennyire felel meg ez annak, amit Ön szeretne, hogy megtanuljanak?

### Egy kis gondolatkísérlet

Képzeljen el egy diákot, aki a következőket teszi.

- Nem jár az előadásaira, és nem nézi meg az [[video-education|oktatóvideóit]].
- Nem olvassa el a kijelölt olvasmányokat.
- A MI-t használja a házi feladatok, dolgozatok és megbeszélésbejegyzések többségének elkészítésére.
- Annyi információt memorizál, hogy átmenjen a megmaradó kvízeken vagy vizsgákon.
- Viszonylag kevés további tudással vagy készséggel fejezi be a félévet.

Milyen osztályzatot kaphatna ez a diák az Ön kurzusán?

Egy A-t? Egy B-t? Egy C-t?

Most képzeljen el egy másik diákot, aki elolvassa az összes olvasmányt, jár az órákra, küszködik a feladatokkal, hibázik, visszajelzést kap, és jelentősen javítja a megértését és a készségeit a félév során.

Kaphatna ez a diák alacsonyabb osztályzatot, mint az első?

Ha igen, érdemes lehet újragondolnia a kurzustervezése és értékelési gyakorlata néhány aspektusát.

Egyébként e probléma némely változata régóta létezett már a ChatGPT előtt.

### „A MI-vel kapcsolatos legnagyobb problémám, hogy a diákok csalásra használják.”

Ez természetesen jogos aggodalom.

Azonban képzelje el, hogy holnap valaki feltalál egy teljesen pontos [[ai-detection|MI-detektort]], amely minden jelenlegi és jövőbeli MI-eszközzel működik.

A diákjainak hány százaléka tenné most a következőket?

- Elolvasná a kijelölt olvasmányokat?
- Korábban kezdene hozzá a feladatokhoz?
- Hatékonyabban tanulna?
- Segítséget kérne, amikor nehézségekbe ütközik?
- Alkalmazná a visszajelzéseit?
- Emlékezne és használná a tanultakat hat hónappal a kurzus befejezése után?

A tanulás elkerülésének egy módját kiküszöbölve nem feltétlenül eredményez olyan tevékenységeket, amelyek segítenének a diákoknak tanulni.

És persze jelenleg semmilyen, teljesen pontos MI-detektorhoz hasonló dologgal nem rendelkezünk. A meglévő detektorok tévesen azonosíthatják az emberi írást, nem ismerik fel a MI által generált írást, és aránytalanul érintenek egyes diákcsoportokat. Azt javasolom, ne használjon detektorpontszámokat annak megállapítására, hogy egy diák csalt.

Lásd [[should-we-use-ai-detectors|Használjunk-e MI-detektorokat?]].

### Gondolja át újra, mit értékelnek a feladatai

Tegyük fel, hogy az egyik tanulási célja az, hogy a diákok képesek legyenek értékelni az információk hitelességét.

Megköveteli, hogy a diákok öt tudományos forrást felhasználó kutatási dolgozatot írjanak.

Korábban a feladat elvégzése során a diákoknak talán mindezt meg kellett tenniük.

1. Azonosítsanak egy kutatásra alkalmas kérdést.
2. Keressenek releváns információkat.
3. Olvassanak el és hasonlítsanak össze több forrást.
4. Értékeljék e források hitelességét.
5. Egyeztessék össze az ellentmondó eredményeket.
6. Dolgozzanak ki és kommunikáljanak egy bizonyítékokon alapuló érvet.

A MI most potenciálisan mind a hat lépést el tudja végezni.

Még ha az eredményül kapott dolgozat kiváló is, mennyit tud ebből következtetni arra, hogy a diák képes-e ezek bármelyikére?

Ez az [[assessment-validity|értékelési érvényesség]] kérdése.

Megfontolhatja, hogy a feladatba beépítse az alábbi tevékenységek némelyikét.

| Ahelyett, hogy teljes egészében támaszkodna… | A diákoknak lehetőséget adhatna arra is, hogy… |
| --- | --- |
| Bibliográfia | Magyarázzák el, miért vettek fel egy forrást és miért utasítottak el egy másikat. |
| [[meta-analysis-systematic-review|Szakirodalmi áttekintés]] | Egyeztessenek össze két látszólag ellentmondó kutatási eredményt. |
| Megoldott matematikai feladat | Diagnosztizáljanak egy hibát valaki más megoldásában. |
| Laboratóriumi jegyzőkönyv | Magyarázzanak el egy váratlan eredményt, és javasoljanak egy nyomon követő kísérletet. |
| Számítógépes program | Módosítsák a programot egy új követelményre válaszul. |
| Megbeszélésbejegyzés | Válaszoljanak egy osztálytárs konkrét ellenvetésére, és gondolják át újra eredeti álláspontjukat. |
| Záródolgozat | Magyarázzanak el két tartalmi változtatást, amelyet tettek, és hogy miért. |

Természetesen a MI potenciálisan segíthet a diákoknak e kiinduló tevékenységek elvégzésében is.

Ez az egyik oka, amiért nem töltenék túl sok időt teljesen MI-biztos feladatok kitalálásával. Ehelyett próbáljon meg több különböző fajta bizonyítékot gyűjteni a diákok tanulásáról, beleértve olyan lehetőségeket, amelyekben a diákok az értékelt készségnek megfelelő körülmények között mutathatják meg megértésüket.

Egy [[asynchronous-online-courses-ai|aszinkron online kurzus]] esetében ez rövid egyéni konzultációkat, akadálymentes felvett magyarázatokat, interaktív eseteket vagy rendszeres lehetőségeket jelenthet arra, hogy a korábban tanult anyagot ismeretlen helyzetekben alkalmazzák.

Lásd [[redesign-assessment-ai-era|Az értékelés újratervezése a MI korszakában]].

### Gondolja át újra, miért használják a diákok a MI-t

Ha egy diák arra használja a MI-t, hogy helyette elvégezze a feladatait, mi okozza ezt a viselkedést?

Talán a diák…

- Kevés relevanciát lát a feladatban.
- Azt hiszi, mindenki más is használ MI-t.
- Az utolsó pillanatig várt.
- Nem hiszi, hogy képes sikeresen elvégezni a feladatot.
- Két állást is dolgozik, és családtagokról gondoskodik.
- Nem tudja, hogyan tanuljon vagy hogyan kezdjen neki.
- Jobban aggódik a pontvesztés miatt, mint a tanulás miatt.
- Rájött, hogy jobb osztályzatot kaphat, ha a MI végzi el a feladatot.

Ugyanaz a beavatkozás egyformán jól működne mind a nyolc diáknál?

Valószínűleg nem.

Számos jól megalapozott pszichológiai elmélet segíthet átgondolni ezeket a kérdéseket.

| Elmélet vagy keretrendszer | Kérdések, amelyeket a kurzusáról feltehet |
| --- | --- |
| [[self-determination-theory|Önmeghatározás-elmélet]] | A diákoknak van-e értelmes választásuk? Lehetőségük a siker megtapasztalására? Kapcsolataik más emberekkel? |
| [[theory-of-planned-behavior|Tervezett viselkedés elmélete]] | Mit hisznek a diákok a MI használatáról? Mit gondolnak, mit tesznek az osztálytársaik? Mennyire érzik képesnek magukat a munka önálló elvégzésére? |
| [[self-efficacy|Önhatékonyság]] | Van-e a diákoknak elég bizonyítékuk arra, hogy a saját erőfeszítéseikkel sikerrel járhatnak? |
| [[self-regulated-learning|Önszabályozó tanulás]] | Megtanulták-e a diákok, hogyan tervezzenek, mennyire kísérjék figyelemmel a megértésüket, hogyan kérjenek segítséget, és hogyan igazítsák a tanulási stratégiáikat? |
| [[belonging|Társas hovatartozás]] | Kényelmesen érzik-e magukat a diákok, ha beismerik, hogy nehézségeik vannak? |

Ezek sokkal több lehetőséget sugallnak a [[ai-misuse-learning-harm|MI-visszaélés]] kezelésére, mint hogy egyszerűen csak egy újabb bekezdést adunk a tantervhez.

Például, ha a halogatás hozzájárul a MI-visszaéléshez, megkérheti a diákokat, hogy egy nagyobb feladat első öt percét az órán vagy egy korábbi online tevékenység részeként végezzék el.

Ha a diákok kételkednek a sikerre való képességükben, adjon példákat korábbi diákok küzdelmeire és fejlődésére, lehetőségeket alacsony tétű gyakorlásra, és olyan visszajelzést, amelyet ténylegesen fel tudnak használni a záró osztályzat megszerzése előtt.

### „De a diákok a karrierjükben is használni fogják a MI-t. Nem kellene most engedni nekik?”

Gyakran igen.

Azonban vegye figyelembe a különbséget, mit tanulhat egy tapasztalt könyvelő és egy kezdő könyvelőhallgató abból, ha a MI-t használja pénzügyi kimutatás elkészítésére.

A könyvelő időt takaríthat meg valami olyan elvégzésén, amit már megtanult, hogyan kell csinálni. A hallgató időt takaríthat meg azzal, hogy elkerüli azt a tevékenységet, amelyen keresztül megtanulta volna, hogyan kell csinálni.

Három különböző oktatási cél között különböztethet.

- **Egy készség önálló gyakorlása.** A diákok maguk gyakorolják és mutassák be a készséget, megfelelő oktatási támogatással.
- **Egy készség MI-vel való gyakorlása.** Tanítsa meg a diákoknak, hogyan használják hatékonyan a MI-t, és hogyan ismerjék fel és javítsák ki a hibáit.
- **Annak megtanulása, mikor és hogyan használják a MI-t.** A diákok hasonlítsanak össze alternatívákat, és indokolják a döntéseiket.

Mindhárom lehet tanulási cél ugyanabban a kurzusban.

### Tegye konkrétabbá a MI-szabályzatait

Ahelyett, hogy egyszerűen azt mondaná a diákoknak, hogy a MI engedélyezett vagy tilos, adjon néhány példát az adott feladathoz kapcsolódóan.

Például egy kutatási dolgozathoz adhat a diákoknak ilyen irányelveket.

- **Ösztönzött.** Kérje meg a MI-t, hogy javasoljon lehetséges ellenérveket a saját tézisével szemben.
- **Közzététellel engedélyezett.** Kérjen visszajelzést a vázlata felépítéséről, és magyarázza el, mely javaslatokat építette be.
- **Tilos.** Nyújtson be MI által generált elemzést olyan forrásokról, amelyeket nem olvasott el.

Magyarázza el, miért tette ezeket a megkülönböztetéseket abból a szempontból, mit tanulnak meg a diákok. Lásd [[course-ai-policy|Kurzus MI-szabályzatának kialakítása]].

### Mi a helyzet azzal, ha Ön is használ MI-t?

Vannak itt is ígéretes eredmények.

Egy [[roy-chatgpt-lesson-preparation-nfer-2024|68 angliai középiskolát érintő randomizált vizsgálatban]] a ChatGPT-t használó természettudományos tanárok hetente körülbelül 56 percet töltöttek a vizsgált osztályok óráinak és anyagainak előkészítésével, szemben a kontrollcsoport 82 percével. Független értékelők nem találtak szignifikáns különbséget az anyagok minőségében.

Néhány dolog, amelyre kipróbálhatja a MI használatát, a következő.

- Példák és ellenpéldák generálása egy nehéz fogalomhoz.
- Lehetséges tévképzetek vagy zavaró részek azonosítása egy feladatban.
- További gyakorlófeladatok kidolgozása visszajelzéssel.
- A diákok érdeklődéséhez és karriercéljaihoz kapcsolódó esetek és forgatókönyvek létrehozása.
- Alternatív magyarázatok javasolása valamire, amivel a diákok küszködnek.
- Lehetséges illeszkedési problémák azonosítása a tanulási célok, a tevékenységek és az értékelés között.

Sokkal óvatosabb lennék azzal, ha a MI-re bíznám az [[ai-grading-fairness-reliability|osztályozást]], a [[ai-feedback-at-scale|következményekkel járó visszajelzést]] és az egyes diákokról szóló döntéseket. Nézze át maga a generált anyagokat, és védje a [[privacy|diákok adatait]].

Azt is érdemes átgondolnia, mit tehet a megtakarított idővel. Például tölthetne egy kicsit többet abból az időből olyan diákokkal való foglalkozással, akik egyébként viszonylag kevés egyéni figyelmet kapnának?

### Próbáljon ki valamit a következő félév előtt

Válasszon egy fontos feladatot a kurzusából. Végezze el maga a MI használatával, a diákjai számára elérhetőhöz hasonló körülmények között.

Aztán tegye fel magának a következő kérdéseket.

1. Mit kellett tudnom ahhoz, hogy elvégezzem ezt a feladatot?
2. Miről tudhattam volna abszolút semmit, és mégis megúszhattam volna?
3. Ebből mi az, amit ténylegesen szeretnék, hogy a diákjaim megtanuljanak?
4. Milyen változtatásokat tehetnék, hogy a diákok több gyakorlást kapjanak, és jobb bizonyítékot adjanak a tanulásukról?

**Lásd még**

- [[reducing-over-reliance|Hogyan akadályozhatom meg, hogy a diákok túlzottan támaszkodjanak a MI-re?]]
- [[reduce-ai-cheating|Hogyan csökkenthetem a MI-vel kapcsolatos csalást?]]
- [[incorporating-ai-literacy|Hogyan építsem be az MI-írástudást a kurzusomba?]]
- [[asynchronous-online-courses-ai|MI az aszinkron online kurzusokban]]
- [[what-not-to-do-ai-education|Mit kerüljenek el a tanárok az MI használatában?]]

## Ha szülő vagy gondozó

**A rövid változat.** Legalább annyi figyelmet szenteljen annak, mire válik képessé a gyermeke, mint az osztályzatainak és annak, elvégezte-e a házi feladatot.

### Mikor kellene aggódnia?

Tegyük fel, hogy a gyermeke korábban egy órát töltött a matekházi elkészítésével, gyakran elakadt, és időnként segítséget kért Öntől.

Most 15 perc alatt elkészíti a házi feladatot, majdnem mindent helyesen old meg, és ritkán kér segítséget.

Jó hírnek tartaná?

Az is lehet. Lehet, hogy sokkal jobban megérti az anyagot.

Azt is jelentheti, hogy valaki vagy valami más egyre több munkát végez helyette.

Egy [[generative-ai-guardrails-harm-learning|középiskolás matekos diákokat érintő nagyszabású kísérletben]] az általános célú MI-chatbotot használó diákok 48%-kal jobban teljesítettek a gyakorlófeladatokon, de később 17%-kal rosszabbul teljesítettek egy MI nélküli vizsgán, mint azok, akik MI nélkül gyakoroltak.

### „A gyermekemnek nem kellene segítségre lennie a házi feladatban.”

Valójában a [[help-seeking|segítségkérés hogyanja és mikorja]] önmagában is fontos készség.

Fontoljon meg néhány különböző módot, ahogy segíthet egy gyereknek megtanulni kerékpározni.

Foghatja a kerékpárt, amíg a gyerek megtanul egyensúlyozni, megmutathatja, hogyan kell használni a fékeket, vagy segíthet felállni, miután elesett.

Ülletheti kerékpáros utánfutóba is, és körbehúzhatja a szomszédban.

Valószínűleg sokkal nagyobb haladást ér el az utóbbi megközelítéssel.

Ugyanez a kérdés vonatkozik a szülőktől, tutoroktól, testvérektől és a MI-tól érkező házi segítségre is.

### Néhány dolog, amit kipróbálhat

- Időnként kérje meg a gyermekét, hogy tanítsa meg Önnek valamit, amit nemrég tanult.
- Kérdezze meg, mi tűnt neki először nehéznek, és mi segített megérteni.
- Kérje meg, mutasson egy példát, ahol a MI hibázott.
- Bátorítsa, hogy próbáljon megoldani egy feladatot, mielőtt segítséget kér, amikor ez megfelelő.
- Ha küszködik, segítsen neki megfogalmazni egy konkrét kérdést, amit a tanárának feltehet.
- Kérdezze meg a tanárától, milyen MI-használat megfelelő azokhoz a tevékenységekhez, amelyeket éppen végez.
- Derítse ki, milyen információkat gyűjt egy MI-eszköz, milyen korosztálynak szánják, és milyen felügyeletre vagy engedélyre van szükség.

Nem feltétlenül kell magának tudnia a választ ahhoz, hogy segítőkész legyen.

Például egy életkorának megfelelő, jóváhagyott eszközzel felteheti a következő kérdést.

> A gyermekem nehezen érti, miért kisebb az 1/4 az 1/3-nál. Javasolj egy tevékenységet, amit együtt végezhetünk olyan dolgokkal, amelyek a ház körül vannak. Tartalmazzon néhány kérdést, amit feltehetek, hogy megtudjam, min gondolkozik.

Végül kettéhajthat két azonos papírdarabot, az egyiket harmadokra, a másikat negyedekre. Kérje meg a gyermekét, hogy jósolja meg, melyik darab lesz nagyobb, mielőtt egymásra teszi őket.

Egyébként ha egy gyerek elmagyarázza, min gondolkozik, sokkal informatívabb lehet, mint egyszerűen azt megtudni, helyesen válaszolt-e.

### Mi van, ha a gyermekemet azzal vádolják, hogy MI-vel csalt?

Kérdezze meg, milyen bizonyíték van, mit mondtak a feladat utasításai, és hogy a gyermekének van-e lehetősége elmagyarázni a munkáját.

Önmagában egy [[should-we-use-ai-detectors|MI-detektor pontszáma]] nem bizonyítja, hogy egy diák csalt.

És ha a gyermeke túlzottan függővé válik a MI-től, próbálja kideríteni, miért. A [[anxiety-and-stress|szorongás]], az anyaggal való nehézségek, az önbizalom hiánya, az időnyomás és a követelményekkel kapcsolatos bizonytalanság különböző típusú támogatást igényelhet.

**Lásd még**

- [[parents-and-families|Szülők és családok]]
- [[ai-guidance-children-under-13|Útmutató a 13 év alatti gyermekek MI-használatához]]
- [[ai-anxiety-wellbeing|MI-szorongás és jóllét]]

## Ha oktatástervező

**A rövid változat.** Amikor a MI-t beépíti egy tanulási tevékenységbe, pontosan azonosítsa, mely szellemi tevékenységeket adja át a MI-nek, és melyeket hagy a tanulónak.

### Ki tanul valójában?

Tegyük fel, hogy kifejlesztett egy online leckét, amelyben a diákoknak korábban a következőket kellett tenniük.

- Több cikk elolvasása.
- A legfontosabb gondolatok azonosítása.
- Különböző magyarázatok összehasonlítása.
- Gondolattérkép készítése a gondolatokból.
- A fogalmak közötti összefüggések elmagyarázása.

Úgy dönt, hogy a leckét érdekesebbé és elérhetőbbé teszi egy MI-eszköz beépítésével, amely összefoglalja a cikkeket, azonosítja a fő gondolatokat, gondolattérképet generál, és elmagyarázza a fogalmak közötti összefüggéseket.

A diákok imádják. Feleannyi idő alatt végzik el a tevékenységet.

Mi történt a tanulási célokkal?

Lehet, hogy éppen sikeresen automatizálta a tanulási tevékenység nagy részét.

### „De csökkentjük a kognitív terhelést.”

A [[cognitive-load-theory|kognitív terhelés]] csökkentése valóban segíthet, különösen azoknak a diákoknak, akik nem ismerik a tárgyat.

Az oktatási következmények azonban nagymértékben attól függnek, *mely* kognitív tevékenységeket távolítja el.

Például vegyen figyelembe két MI-használati módot egy történelemkurzusban.

- A MI segít a diáknak eligazodni egy rosszul rendszerezett történelmi dokumentumgyűjteményben.
- A MI azonosítja az ellentmondó nézőpontokat ezekben a dokumentumokban, és értelmezést dolgoz ki arról, miért különböznek.

Ha a tanulási cél az ellentmondó történelmi beszámolók értelmezése, elég fontos különbség van a két MI-használat között.

Ugyanaz az MI által generált összefoglaló rendkívül hasznos lehet az egyik tanulási célhoz, és kontraproduktív a másikhoz.

Lásd [[cognitive-offloading|Kognitív tehermentesítés]] és [[worked-examples|Megoldott példák]].

### Gondolja át újra, mi számít interaktív tanulási tevékenységnek

Az egyik keretrendszer, amelyet különösen hasznosnak találok a MI-vel gazdagított oktatási tevékenységek átgondolásához, Michelene Chi [[icap-framework|ICAP-keretrendszere]].

Vegye figyelembe négy különböző módját annak, hogyan építsen be egy MI által generált magyarázatot egy leckébe.

| A bevonódás típusa | Példa |
| --- | --- |
| Passzív | Olvasson el egy MI által generált magyarázatot. |
| Aktív | Jelölje meg a magyarázat fontos részeit. |
| Konstruktív | Dolgozzon ki alternatív magyarázatot, vagy azonosítson egy ki nem mondott feltételezést. |
| Interaktív | Dolgozzon együtt egy másik diákkal, hogy feloldjanak egy nézeteltérést a magyarázatról, egymás érvelésére építve. |

Egy chatbotbal egyszerűen interakcióba lépni nem feltétlenül jelent interaktív bevonódást a keretrendszer által szándékolt értelemben. Egy diák hosszú beszélgetést folytathat egy MI-eszközzel úgy, hogy nagyon kevés eredeti gondolkodással járul hozzá.

### Tervezzen a tanulási támogatástól való függés csökkentésére

Hosszú kutatási hagyománya van az [[scaffolding|állványozásnak]], a [[worked-examples|megoldott példáknak]], a kognitív mesterképzésnek és az irányított gyakorlásnak, amely különösen releváns a MI-támogatott tanulási tevékenységek tervezésében.

Például tervezhet egy sorozatot, amelyben a diákok a következőket teszik.

1. Tanulmányozzák egy példát, ahol valaki megold egy feladatot, és elmagyarázza a döntéseit.
2. Fejezzenek be egy részben megoldott feladatot.
3. Oldjanak meg egy feladatot elérhető utalásokkal.
4. Oldjanak meg egy hasonló feladatot önállóan.
5. Alkalmazzák a tanultakat ismeretlen helyzetben.
6. Értékeljenek egy MI által generált megoldást, amely egy hihető hibát tartalmaz.

A MI hasznos lehet e tevékenységek mindegyikének kifejlesztésében és támogatásában.

A diákok által igényelt segítség mennyisége és típusa jelentősen változik az [[prior-knowledge|előzetes tudás]] szerint. Ha egy teljes kezdőtől azt kérjük, hogy végtelen ideig küszködjön, mielőtt bármilyen magyarázatot kap, az éppolyan kontraproduktív lehet, mint azonnal minden választ megadni.

### Gondolja át újra, mit ért akadálymentességen

A MI nagyon hasznos segítséget nyújthat átírásban, fordításban, alternatív reprezentációkban, rendszerezésben, olvasásban és kommunikációban.

Legyen óvatos azzal a feltételezéssel, hogy egy akkomodáció interferál a tanulással, csak mert megkönnyít valamit.

Például ha egy diák [[speech-and-voice-technologies|szöveg-beszéd]] funkcióval fér hozzá egy [[biology-education|biológiai]] tankönyvhöz, és az Ön célja a sejtlégzés megértése, milyen oktatási célt szolgálna, ha nehezebbé tenné annak a diáknak a szöveg elérését?

A válasz más lehet egy olyan tevékenységben, amelyet kifejezetten az önálló olvasási folyékonyság felmérésére terveztek.

Lásd [[ai-disabled-neurodivergent-learners|Hogyan támogathatja a MI a fogyatékossággal élő és neurodivergens tanulókat?]].

### Valami kipróbálásra a következő tervezési projektjében

Adjon két oszlopot a meglévő kurzus-illesztési dokumentumához vagy forgatókönyvéhez.

| Tanulási cél | Mit tesz valójában a tanuló? | Mit tesz a MI? |
| --- | --- | --- |
| Versengő magyarázatok értékelése | Azonosítson feltételezéseket és mérlegeljen bizonyítékokat | Alternatív magyarázatokat adjon értékelésre |
| Hiba diagnosztizálása | Keresse meg és magyarázza el a hibát | Példákat generáljon gyakori hibákkal |
| Kommunikáció egy ügyféllel | Tegyen fel kérdéseket és válaszoljon aggályokra | Szimuláljon egy ügyfelet sajátos szükségletekkel |
| Érvelés kidolgozása | Válasszon bizonyítékokat és védjen meg egy álláspontot | Hozzon fel ellenvetéseket és azonosítson lehetséges gyengeségeket |

Ha a tanulási céljaiban szereplő igék többsége átvándorolt a MI oszlopba, érdemes lehet újragondolnia a tervezését.

**Lásd még**

- [[designing-ai-into-learning|Az MI beépítése a tanulásba]]
- [[learning-design|Tanulástervezés]]
- [[transfer-of-learning|A tanulás transzfere]]
- [[universal-design-for-learning|Univerzális tervezés a tanuláshoz]]

## Ha oktatói vagy szakmai fejlesztést nyújt

**A rövid változat.** Fontolja meg, hogy szakmai fejlesztési idejének kevesebb részét tölti azzal, hogy bemutatja, mire képes a MI, és többet azzal, hogy segít az oktatóknak átgondolni, mire kéri a diákokat.

### Mennyire volt hatékony az utolsó MI-műhelye?

A résztvevők hány százaléka tette utána a következők bármelyikét?

- Módosított egy feladatot vagy értékelést.
- Megváltoztatta, hogyan ad visszajelzést.
- Beépített egy [[ai-literacy|MI-írástudás]]-tevékenységet egy kurzusba.
- Megváltoztatta, hogyan kezelte a feltételezett akadémiai visszaélést.
- Jobb bizonyítékokat gyűjtött a diákok tanulásáról.

Honnan tudná?

Néha ugyanazokat a feltételezéseket tesszük a tanárok tanulásáról, amelyeket a tanároknak a diákok tanulásáról való újragondolását ajánljuk.

Előadást tartunk, bemutatunk néhány érdekes eszközt, megosztunk egy forráslistát, és megkérdezzük a résztvevőket, mennyire találták hasznosnak az élményt.

Aztán reméljük, hogy alkalmazzák, amit tanultak.

### „A tanároknak kényelmesebben kell érezniük magukat a MI használatában.”

Néhányuknak biztosan.

Másoknak talán kicsit kevésbé kényelmesen kellene érezniük magukat néhány olyan mód miatt, ahogy már most használják.

Egy [[ai-literacy-assessment-misalignment|288 tanárt érintő tanulmányban]] a kutatók összehasonlították a tanárok önbevallásos MI-írástudását az MI-írástudás felmérésén nyújtott teljesítményükkel.

A résztvevők közül 43 következetesen viszonylag magasra értékelte magát, miközben gyengébben teljesített a felmérésen. További 59 főnél az ellenkező mintázat jelent meg. Összességében az észlelt és a kimutatott kompetencia közötti kapcsolatok gyengék voltak. Ez a tanulmány preprintként volt elérhető, és K–12-es tanárokat érintett, ezért óvatosan általánosítanám a pontos számokat a [[higher-ed|felsőoktatási]] oktatókra.

A MI használatába vetett bizalom növelése és a MI használatának kompetenciájának növelése különböző szakmai fejlesztési célok.

### Néhány alternatíva a hagyományos MI-eszköz-műhelyhez

**1. Kérje meg a résztvevőket, hogy próbálják meg a saját feladataikat MI-vel elvégezni.**

Kérje meg őket, hogy azonosítsák, mit kerülhetnek el megtanulni a diákok, miközben még sikeresen elvégzik a feladatot.

Aztán adjon nekik időt az újratervezésre.

**2. Kérje meg a résztvevőket, hogy értékeljenek néhány valódi példát.**

Íme néhány lehetőség, szükség esetén fiktív vagy megfelelően anonimizált példákkal.

- Három diákdolgozat, amelyek közül néhányat MI segítségével írtak.
- Több MI által generált feleletválasztós kérdés különböző típusú hibákkal.
- MI által generált visszajelzés egy szándékosan hibás diákválaszra.
- Egy diák [[academic-integrity|akadémiai integritás]] esete, amely kétértelmű bizonyítékokat tartalmaz.
- Egy MI által generált óraterv, amely látványosnak tűnik, de kevés lehetőséget ad a diákoknak a gyakorlásra.

Kérje meg a résztvevőket, hogy egyénileg hozzanak döntéseket, mielőtt megbeszélnék azokat kollégáikkal.

**3. Építsen előrejelzést és visszajelzést a műhelyeibe.**

A kutatási eredmények bemutatása előtt kérje meg a résztvevőket, hogy jósolják meg azokat.

Például egy [[generative-ai-guardrails-harm-learning|középiskolás matematikai kísérletben]] a diákok általános célú chatbotbal, speciálisan tervezett MI-tutorral vagy MI nélkül gyakoroltak. Melyik csoporttól várnák a résztvevők, hogy a legjobban teljesítsen egy MI nélküli vizsgán? Mennyire biztosak benne, hogy felismerik a MI által generált írást?

Az emberek hajlamosabbak lehetnek egy nézet újragondolására, ha először volt lehetőségük felismerni, hogy vallják azt.

Lásd [[refutation-text|Cáfoló szöveg]] és [[misconceptions|Tévképzetek]].

**4. Fejlesszen [[discipline-specific-aied|szakterületspecifikus]] tanulási közösségeket.**

Egy angoltanárnak, egy hegesztőtanárnak, egy ápolótanárnak és egy kalkulustanárnak jelentősen különböző aggodalmai lehetnek a MI-vel kapcsolatban.

Adjon a résztvevőknek lehetőséget arra, hogy kollégákkal dolgozzanak a tantárgyaik tanításához kapcsolódó konkrét problémákon.

**5. Kövesse nyomon a műhely után.**

Például szervezhet egy három alkalmas programot.

| Alkalom | Tevékenység |
| --- | --- |
| A félév előtt | Tervezzen át újra egy meglévő feladatot kollégákkal. |
| A félév során | Vizsgálja meg a diákok munkáit, kérdéseit és a váratlan nehézségeket. |
| A félév után | Értékelje az eredményeket, módosítsa a feladatot, és osszon meg példákat. |

### Valami, amit érdemes újragondolni

Tegyük fel, hogy a tavalyi műhelyeiben bemutatott összes MI-eszköz holnap eltűnik.

A résztvevők által tanultak mekkora része lenne még hasznos nekik?

Az [[assessment|értékeléstervezés]], a [[motivation|diákmotiváció]], a [[feedback|visszajelzés]], a [[learning-theories|tanulástudomány]], az [[accessibility|akadálymentesség]], a [[verify-ai-output|ellenőrzés]] és az [[ethics|etikai döntéshozatal]] ismerete valószínűleg túlélne jó néhány technológiai változást.

Ezeket visszatérő témákká tenném egy MI-szakmai fejlesztési programban.

**Lásd még**

- [[faculty-development-ai|Hogyan tervezzek oktatói fejlesztést az MI-hez, amely valóban megváltoztatja a gyakorlatot?]]
- [[faculty-ai-competencies|Tanári MI-kompetenciák]]
- [[educational-development|Oktatásfejlesztés]]

## Ha oktatási szoftvert vagy MI-eszközöket fejleszt

**A rövid változat.** Egy oktatási MI-eszköz egyik legfontosabb jellemzője az lehet, hogy mit segít a tanulónak végül képessé válni megtenni az eszköz nélkül.

### Átmenne a terméke ezen a teszten?

Tegyük fel, hogy a diákok egy teljes féléven át használják az oktatási alkalmazását.

A pontszámaik javulnak az alkalmazáson belül. Több tevékenységet végeznek el. Azt jelentik, hogy hasznosnak találják. A tanárok azt jelentik, hogy időt takarít meg nekik.

Aztán valaki függetlenül felméri a diákok képességét, hogy alkalmazzák a tanultakat ismeretlen feladatokra.

Nincs különbség az alkalmazását használó és a nem használó diákok között.

Még mindig sikeresnek tartaná a termékét?

Lehet, a céljától és a költségeitől függően. De ha azt állítja, hogy javítja a tanulást, akkor problémája van.

### „Ha az alapul szolgáló MI elég intelligens lesz, kiváló tutorunk lesz.”

Képzeljen el, hogy felvesz egy kalkulustutort, aki a következőket tudja.

- Helyesen megoldja a tankönyve minden feladatát.
- Azonnal magyarázatot generál minden megoldáshoz.
- Teljes válaszokat ad a diákoknak, amikor csak kérik.

A tutor ritkán tudja meg, min gondolkoznak a diákok, nem veszi észre, amikor a diákok egyre inkább függővé válnak a segítségtől, és fogalma sincs, mire emlékeznek a diákok az egyik alkalomból a következőre.

Kiváló tutornak tartaná ezt a személyt?

Egy tárgy ismerete és annak ismerete, hogyan segítsünk másnak megtanulni azt a tárgyat, különböző kompetenciák.

E megkülönböztetésnek hosszú története van az oktatáskutatásban (lásd [[tpack|pedagógiai tartalmi tudás és TPACK]]).

### Minden felületi döntés potenciálisan oktatási döntés

Vegye figyelembe néhány alternatívát, amelyek akkor elérhetők, amikor egy diák nehéz feladattal találkozik.

| Funkció | Alternatíva, amelyet érdemes megvizsgálni |
| --- | --- |
| Válasz megjelenítése | Kapcsolódó megoldott példa megjelenítése |
| Magyarázat generálása | Kérdezze meg először a diákot, szerinte mi történik |
| Esszém átírása | Azonosítson egy területet, amely magyarázatot igényel |
| Adj még egy utalást | Kérje meg a diákot, hogy alkalmazza az előző utalást |
| Gratulálok! | Magyarázza el, az érvelés mely része volt hatékony |
| Tovább a következő leckére | Ütemezzen későbbi lehetőséget a fogalom felidézésére és alkalmazására |
| Mérlegelési pontszám megjelenítése | Mutassa meg, mit tud a diák önállóan és segítséggel |

Ezek tervezési hipotézisek, amelyeket érdemes tesztelni. Néhány diáknak több explicit instrukcióra lesz szüksége, és ha minden interakciót [[socratic-method|szókratészi kérdések]] végtelen sorozatává teszünk, az frusztráló és hatástalan lehet.

### Fontolja meg MI-eszközök fejlesztését azoknak, akik segítenek a diákoknak tanulni

Az egyik érdekesebb példa a [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Ahelyett, hogy emberi tutorokat helyettesítenének MI-vel, a kutatók egy olyan MI-eszközt fejlesztettek, amely javaslatokat adott az emberi tutoroknak a tutorálási ülések során.

Egy randomizált kísérletben azok a diákok, akiknek tutorai hozzáfértek az eszközhöz, **4 százalékponttal nagyobb valószínűséggel mutattak mesterfokú ismeretet** a témából egy kilépőjegyen. Az alacsonyabban értékelt tutorokkal dolgozó diákok körében a különbség 9 százalékpont volt.

Ez érdekes alternatívákat sugall egy újabb általános célú diákchatbot fejlesztéséhez képest.

Például mi lenne, ha a MI segítene egy oktatónak vagy tutornak a következők bármelyikében?

- Azonosítsa egy diák mögöttes tévképzetét.
- Találjon ki egy hasznos nyomon követő kérdést.
- Ismerje fel, hogy több diáknak ugyanaz a nehézsége.
- Dolgozzon ki egy nehéz fogalom másfajta reprezentációját.
- Vegyen észre, mely diákok nem kapnak részvételi lehetőséget.

### Gondolja át újra, mit jelent a személyre szabás

Ha minden diáknak egy kicsit más magyarázatot adunk ugyanarról az anyagról, az a [[personalized-learning|személyre szabás]] viszonylag korlátozott formája.

Tegyük fel, hogy két diák ugyanarra a matematikai kérdésre hibásan válaszol.

Az egyik nem érti a törteket. A másik tökéletesen érti a törteket, de félreértelmezte a kérdés megfogalmazását.

Valószínűleg különböző oktatási beavatkozásokra van szükségük.

Egy valóban hasznos [[adaptive-learning|adaptív rendszer]] segíthet azonosítani ezeket a különbségeket, elismeri a diagnózisával kapcsolatos bizonytalanságot, és lehetőséget ad a diákoknak és az oktatóknak a feltételezései korrigálására.

### Mit kellene mérnie?

A [[usability-research|használhatóságon]], a bevonódáson, a befejezésen és az elégedettségen túl fontolja meg a következők mérését.

- Teljesítmény függetlenül kidolgozott felméréseken.
- Megőrzés hetekkel vagy hónapokkal később.
- [[transfer-of-learning|Transzfer ismeretlen feladatokra és helyzetekre]].
- Változások a diákok által igényelt segítség mennyiségében.
- A diákok képessége saját hibáik felismerésére.
- Különbségek az eredményekben a különböző szintű előzetes tudással, nyelvi jártassággal és [[accessibility|akadálymentességi]] igényekkel rendelkező diákok között.
- A rendszer által az oktatóknak teremtett további munka.
- Mi történik, amikor a rendszer helytelen vagy nem megfelelő útmutatást ad.

És adjon a tanároknak és a diákoknak értelmes kontrollt afölött, hogyan működik a rendszer, és mi történik az adataikkal.

**Lásd még**

- [[designing-educational-ai-software|Az oktatási MI-szoftver tervezésének bevált gyakorlatai]]
- [[developing-ai-tutor|MI-tutor fejlesztése]]
- [[what-personalized-learning-means|Mit jelent a személyre szabott tanulás?]]
- [[checking-whether-educational-ai-works|Annak ellenőrzése, hogy az oktatási MI működik-e]]
- [[pedagogical-safety|Pedagógiai biztonság]]

## Ha oktatási vezető vagy politikai döntéshozó

**A rövid változat.** Mielőtt jelentős összeget költ MI-re, azonosítsa azt az oktatási problémát, amelyet meg akar oldani, és hogyan fogja meghatározni, megoldotta-e. Vegye figyelembe annak lehetőségét is, hogy valami más, mint a MI, jobb befektetés lenne.

### Tegyük fel, hogy további \$100,000 áll rendelkezésére a diákok sikerének javítására.

Melyikbe fektetne be az alábbiak közül?

- Egy campus-szintű MI-asszisztens.
- További emberi tutorok.
- MI-asszisztens a meglévő tutoroknak.
- MI-detektálási szolgáltatás.
- Oktatói felszabadított idő a nagy létszámú kurzusok újratervezésére.
- További tanulmányi tanácsadás.
- Egy oktatói fejlesztési program.
- Szükséghelyzeti anyagi támogatás diákoknak.

Milyen információra lenne szüksége a döntéshez?

Most gondolja át, hogyan hoz döntéseket jelenleg az intézménye MI-termékek vásárlásáról.

Összehasonlítják egymással az alternatívákat?

### „Szükségünk van MI-stratégiára.”

Valószínűleg igen.

Azt is érdemes lehet átgondolnia, hogy a diákok tanulásának, megtartásának, akadálymentességének, munkaerőpiaci felkészítésének és az oktatói hatékonyságnak a javítására irányuló jelenlegi stratégiái megfelelően kezelik-e a MI-vel kapcsolatos lehetőségeket és problémákat.

Például ha a diákok nem veszik igénybe a meglévő tutorálási szolgáltatásokat, a 24 órán át elérhető MI-tutor segíthet az ütemezési nehézségeken.

Sokkal kevesebbet tehet azokért a diákokért, akik nem ismerik fel, hogy küszködnek, szégyellik segítséget kérni, vagy nem tudják, hogyan fogalmazzanak meg egy hasznos kérdést.

Egy oktatási erőforrás elérhetővé tétele és a diákok rávezetése, hogy profitáljanak belőle, két különböző probléma.

Lásd [[help-seeking|Segítségkérés]] és [[student-support-and-success|Diákok támogatása és sikere]].

### Gondolja át újra, hogyan fejleszt MI-szabályzatokat

Íme egy viszonylag egyszerű módja az intézménye [[educational-policy-ai|MI-szabályzatának]] értékelésére.

Adjon ugyanazokat a forgatókönyveket diákok, oktatók, tanácsadók és vezetők egy csoportjának.

Például képzelje el, hogy egy diák a következők mindegyikét teszi.

- A MI-t használja a feladat utasításainak fordítására.
- A MI-t használja egy dolgozat vázlatának generálására.
- A MI-t használja nyelvtani hibák azonosítására.
- A MI-t használja több bekezdés átírására.
- A MI-t használja annak elmagyarázására, miért nem működik a számítógépes programja.
- A MI-t használja gyakorlókérdések generálására a jegyzeteiből.
- Egy olyan akadálymentességi eszközt használ, amely [[generative-ai|generatív MI-t]] tartalmaz.

Kérje meg a résztvevőket, hogy jelöljék meg, hogy az egyes tevékenységek engedélyezettek, tiltottak, közzétételt igényelnek, vagy az adott feladattól függnek.

Aztán hasonlítsa össze a válaszaikat.

Ha azok, akik a szabályzat kidolgozásáért és érvényesítéséért felelősek, nem tudnak megegyezni abban, hogyan alkalmazandó a gyakori helyzetekre, érdemes lehet újragondolnia, mennyire ésszerű azt várni, hogy a diákok megértsék.

### Legyen különösen óvatos a diákokat érintő automatizált döntésekkel

A MI-eszközök potenciálisan segíthetnek az osztályozásban, a tanácsadásban, a küszködő diákok azonosításában és a támogatási szolgáltatások elosztásában.

Ezek szisztematikusan hátrányos helyzetbe is hozhatnak bizonyos diákcsoportokat.

Például egy [[ai-scoring-language-bias-physics|116 fizikai fogalomról írt magyarázatot vizsgáló tanulmányban]] a kutatók 11 különböző [[automated-assessment|automatizált pontozási]] megközelítést értékeltek. Mindegyik hajlamos volt alábecsülni a fogalmi megértést az alacsonyabb nyelvi minőségű magyarázatokban.

Érdekes módon hasonló problémákat azonosítottak emberi értékelőknél is.

Egy általános pontossági vagy egyetértési pontszám elfedhet nagyon is következményekkel járó különbségeket abban, ki kap pontatlan értékelést.

A MI bármely következményekkel járó használata esetén szeretnék választ néhány kérdésre.

- Ki felel a döntések felülvizsgálatáért?
- Hogyan kérdezheti meg vagy fellebbezheti meg egy diák a döntést?
- Milyen gyakran hibázik a rendszer, és kikkel?
- Milyen információkat gyűjtenek és őriznek meg?
- Mi történik, ha a diákok nem tudják vagy nem szeretnék használni a rendszert?
- Mi történik, ha a beszállító megváltoztatja a feltételeit, modelljeit vagy árazását?

### Néhány kérdés, amelyet az MI-beszállítóknak feltehet

1. Mit tanultak valójában a diákok a termékük használatának eredményeként?
2. Hogyan mérték ezt a tanulást?
3. Mit tettek az összehasonlító csoport diákjai?
4. Hogyan teljesítettek a diákok, amikor nem használták a terméküket?
5. Mennyire emlékeztek rá hetekkel vagy hónapokkal később?
6. Mely diákok profitáltak a legkevésbé?
7. A vállalatuktól függetlenül bárki megismételte-e az eredményeket?
8. Milyen további oktatói időre, képzésre, támogatásra és infrastruktúrára lesz szükségünk?
9. Kapnánk-e hasonló eredményeket valami sokkal olcsóbbal?
10. Milyen bizonyíték győzné meg Önt arról, hogy a termékük nem megfelelő az intézményünk számára?

Az utolsó kérdés különösen érdekes lehet.

### Valami, amibe érdemes befektetni, függetlenül attól, milyen MI-eszközöket vásárol

Adjon a tanároknak időt, segítséget és lehetőséget, hogy kollégáikkal és oktatástervezőkkel dolgozzanak a kurzusaik és értékeléseik javításán.

Befektetés a tanárok képességébe, hogy hatékony tanulási élményeket tervezzenek, értékeljenek bizonyítékokat és szakmai ítéletet gyakoroljanak, sokkal tovább szolgálhatja a diákokat, miután a jelenlegi MI-előfizetése lejár.

**Lásd még**

- [[institutional-ai-policy|Hogyan írjunk és valósítsunk meg intézményi MI-szabályzatot?]]
- [[adopting-ai-options-and-issues|Lehetőségek és problémák az MI bevezetésében]]
- [[governance|MI-irányítás]]
- [[equity-in-ai-education|Esélyegyenlőség az MI-oktatásban]]
- [[should-we-use-ai-detectors|Használjunk-e MI-detektorokat?]]

## Ha oktatáskutatással foglalkozik

**A rövid változat.** Jelentősen több kutatásra lenne szükségünk arról, hogyan tanulnak az emberek, hogyan szereznek szakértelmet, hogyan változtatják a viselkedésüket, és hogyan lépnek kapcsolatba egymással MI-t tartalmazó környezetekben. Már elég sok tanulmány bizonyítja, hogy a MI képes valamit generálni.

### Mire lenne jogos következtetni a tanulmányából?

Tegyük fel, hogy azt találta, hogy a MI-t használó diákok a következőket mind megtették.

- Gyorsabban végeztek el egy feladatot.
- Magasabb minőségű dolgozatokat készítettek.
- Nagyobb elégedettséget jelentettek.
- Azt jelentették, hogy többet tanultak.
- Magasabb kurzusosztályzatokat kaptak.

Jogosan következtetne arra, hogy a MI javította a diákok tanulását?

Talán. De mind az öt eredményt elérhetné olyan helyzetben is, amelyben a diákok kevesebbet tanultak.

Ez az egyik legfontosabb módszertani probléma a [[research-methods-aied|MI oktatási kutatásában]].

### Gondolja át újra a függő változót

Fontolja meg a következő megkülönböztetéseket.

| Ha érdekli… | Legyen óvatos, ha kizárólag erre támaszkodik… | Fontolja meg továbbá a mérését… |
| --- | --- | --- |
| Tanulás | Az MI-t támogatott munka minősége | Önálló teljesítmény és késleltetett megőrzés |
| [[critical-thinking|Kritikai gondolkodás]] | Önbevallásos kritikai gondolkodási skála | Ismeretlen állítások és bizonyítékok értékelése |
| MI-írástudás | A MI használatába vetett bizalom | Hihető MI-hibák felismerése és javítása |
| Metakogníció | Észlelt fejlődés | A saját teljesítményről szóló előrejelzések pontossága |
| Bevontság | Kattintások, üzenetek és feladatra fordított idő | Magyarázatok, revíziók, kérdések és érvelés |
| [[ai-feedback-quality|Visszajelzés hatékonysága]] | A generált visszajelzés minősége | Hogyan használják a tanulók a visszajelzést, és hogyan teljesítenek utána |
| [[creativity|Kreativitás]] | Egy generált termék minősége | Önálló ötletgenerálás és a későbbi megoldások sokfélesége |
| Oktatói fejlesztés | Részvétel és elégedettség | Változások a [[pedagogy|tanítási gyakorlatban]] és a [[student-experience|diákélményben]] |
| Esélyegyenlőség | Átlagos teljesítmény | Különbségek az előnyökben, hibákban és hozzáférésben csoportok között |

Lásd [[self-report-measures|Önbevallásos mérőeszközök]] és [[assessment-validity|Értékelési érvényesség]].

### „Javítja a MI a tanulást?”

Javítja a könyvek használata a tanulást?

Javítja a tanulást, ha valakivel együtt dolgozik?

Javítja az internet használata a tanulást?

Ezek mind potenciálisan kutatásra érdemes kérdések, bár nehezen tudná kitalálni, mit kezdjen a válaszokkal.

Egy MI-rendszer működhet tankönyvként, válaszkulcsként, tutorként, szimulált páciensként, szerkesztőként, munkatársként, számológépként, keresőmotorként, coachként vagy valakiként, aki helyettük elvégzi a házi feladatot.

Néha ugyanabban a beszélgetésben.

Sokkal több egyediségre van szükségünk arról, mit tesznek az emberek a MI-vel, mit tettek volna egyébként, és mi változik ennek eredményeként.

### Fordítson nagyobb figyelmet az összehasonlító feltételre

Tegyük fel, hogy egy MI-tutor személyre szabott gyakorlást, azonnali visszajelzést, megoldott példákat, utalásokat és hibáik kijavítására alkalmat biztosít a diákoknak.

Az összehasonlító csoport diákjai előadást hallgatnak.

Ha a MI-csoport jobban teljesít, a különbség mekkora része tulajdonítható a MI-nek?

Mi történne, ha az összehasonlító csoportnak ugyanazon gyakorlási lehetőségeket, visszajelzést, példákat és utalásokat hagyományos oktatási anyagokkal biztosítaná?

Ez egy évtizedek óta tartó vita változata az oktatástechnológiai kutatásban az oktatási média és az oktatási módszerek relatív hozzájárulásáról.

A MI jelentősen bonyolítja ezt a vitát, mivel dinamikusan részt vehet magában az oktatási módszerben és módosíthatja azt.

### Fontoljon meg néhány alternatív elméleti perspektívát

A MI körüli vita nagy része egy hallgatólagos feltételezést tartalmaz, hogy a tudás valami olyasmi, ami átvihető egyik információfeldolgozó rendszerből a másikba.

Ha a tanulás elsődlegesen pontos, megfelelően formázott információ befogadásából állna, az oktatási probléma sokkal egyszerűbb lenne, mint amilyen.

Több más perspektíva különböző kutatási kérdéseket sugall.

| Elméleti perspektíva | Példa kutatási kérdés |
| --- | --- |
| [[constructivist|Konstruktivizmus]] | Hogyan befolyásolja a MI-segítség a tanulók saját magyarázataik kialakítását és felülvizsgálatát? |
| [[sociocultural-learning|Szociokulturális tanulás]] | Hogyan változtatja meg a MI a részvételt, a tanítványi viszonyt, a párbeszédet és a kapcsolatokat egy tanulási közösségen belül? |
| [[distributed-cognition|Elosztott kogníció]] | Milyen képességek emelkednek ki emberek, MI-rendszerek és más erőforrások együttes tevékenységéből? |
| [[embodied-learning|Testesült tanulás]] | Mi történik, amikor a fizikai manipulációt, észlelést, kísérletezést és cselekvést nyelvalapú magyarázatok váltják fel? |
| [[situated-learning|Szituált tanulás]] | Alkalmazhatják-e a tanulók a MI-támogatott tevékenységeken tanultakat azokban a helyzetekben, ahol a tudásra ténylegesen szükség van? |
| [[self-determination-theory|Önmeghatározás-elmélet]] | Milyen feltételek mellett támogatja vagy ássa alá a MI az [[self-determination-theory|autonómiát, a kompetenciát és a kapcsolatokat]]? |
| [[activity-theory-aied|Tevékenységelmélet]] | Hogyan változtatja meg a MI bevezetése a célokat, szerepeket, szabályokat és a munkamegosztást egy oktatási tevékenységen belül? |

Például képzelje el, hogy valakit teljesen egy rendkívül tudós MI-tutorral folytatott beszélgetésen keresztül próbál megtanítani kerékpározni.

Most gondolja végig, mennyire lehet része az elvontabb fogalmak (erő, egyensúly, gyorsulás, határértékek, változási sebességek stb.) megértésének is a világra ható és azzal való interakció tapasztalata.

Hogyan nézne ki egy testesült vagy enactivista perspektívából tervezett MI-tutor?

Talán jelentősen kevesebb időt töltene magyarázatok generálásával, és jelentősen többet azzal, hogy rávegye a diákokat tárgyak manipulálására, előrejelzések készítésére, jelenségek megfigyelésére, ötletek tesztelésére és értelmezéseik újragondolására.

Ezek olyan elméleti és tervezési lehetőségek, amelyeket különösen szívesen látnék kivizsgálva.

### Néhány kutatási kérdés, amelyekre több figyelmet szeretnék

- Mi történik, amikor a diákok egy teljes diploma tanulmányi ideje alatt hozzáférnek a MI-hez?
- Miben különböznek azok a diákok, akik kezdetben MI nélkül fejlesztenek szakértelmet, azoktól, akik kiterjedt MI-segítséggel fejlesztik?
- Milyen tudásra és tapasztalatra van szükség a MI által generált hibák felismeréséhez?
- Mikor szabadít fel forrásokat a [[cognitive-offloading|kognitív tehermentesítés]] a kifinomultabb gondolkodás számára, és mikor akadályozza a szakértelem fejlődését?
- Hogyan befolyásolja a MI a diákok hajlandóságát a kitartásra, segítségkérésre, a bizonytalanság tolerálására és meggyőződéseik felülvizsgálatára?
- Hogyan befolyásolja a MI-vel való kiterjedt interakció a diákok interakcióit az oktatókkal és más diákokkal?
- Segíthet-e a MI az oktatóknak hatékonyabb tanárokká válni akkor is, amikor a MI már nem elérhető?
- Milyen viszonylag olcsó, nem MI-alapú beavatkozások eredményeznek hasonló vagy jobb oktatási eredményeket?
- Hogyan tervezhetünk olyan oktatási MI-t, amely segít az embereknek fokozatosan egyre kevésbé függenek annak segítségétől?
- Milyen oktatási képességek válnak lehetségessé tartós [[human-ai-collaboration|ember–MI együttműködés]] révén, amelyeket egyikük sem tudna önállóan elérni?

Ez az utolsó kérdés különösen fontos. Az önálló teljesítmény mérése elengedhetetlen, amikor az önálló képességek fejlődése érdekel minket. Nem fog megragadni mindent, amit jogosan szeretnénk, hogy a diákok megtanuljanak arról, hogyan dolgozzanak más emberekkel és technológiákkal.

Mindkettőre jó mérőszámokra van szükségünk.

**Lásd még**

- [[limitations-in-aied-research|Korlátok az AIED-kutatásban]]
- [[research-gaps-aied|Jelentős hiányok a kutatási szakirodalomban]]
- [[evaluating-ai-interventions-methods|MI-beavatkozások értékelése]]
- [[reporting-interpreting-aied-research|A jelentéstétel és az értelmezés bevált gyakorlatai a MI-oktatási kutatásban]]
- [[theories-and-frameworks|Elméletek és keretrendszerek]]

## Néhány dolog, amit érdemes észben tartani a MI oktatási kutatásáról

Nem feltétlenül jelent annyi független, egyformán megbízható bizonyítékot egy bizonyos következtetés mellett, ha ezer kutatási cikk van egy témáról.

Néhány ezek közül kísérlet, néhány felmérés, néhány szakirodalmi áttekintés, néhány új technológiák fejlesztését írja le, néhány elméleti cikk, és néhány olyan preprint, amely még nem esett át lektoráláson.

Továbbá, a [[history-of-aied|MI oktatási kutatásának]] jelentős része a ChatGPT megjelenése előtt keletkezett.

Több okunk is van az óvatosságra az egyes eredmények értelmezésében.

- Sok tanulmány viszonylag kis számú résztvevőt érint egy adott kurzuson vagy intézményben.
- Sok viszonylag rövid távú eredményeket mér.
- Néhány erősen támaszkodik a résztvevők saját tanulásukról alkotott érzékelésére.
- Néhány jelentősen különböző oktatási megközelítéseket hasonlít össze.
- A MI-eszközök jelentősen változhatnak a tanulmány elvégzése és a publikálása között.
- A diákok, akik egy bizonyos technológia használata mellett döntenek, már eleve különbözhetnek azoktól, akik nem.
- Egy átlagos javulás jelentős különbségeket rejthet el abban, ki profitál, és ki tapasztal nehézségeket.

További információért lásd [[limitations-in-aied-research|Korlátok az AIED-kutatásban]].

Különösen óvatos lennék azzal, ha olyan címsor alapján általánosítanék, amely szerint a MI valamilyen konkrét százalékkal javítja vagy rontja a tanulást.

Azonban nem kell még tíz évet várnunk ahhoz, hogy megalapozott oktatási döntéseket hozzunk.

Már évtizedek óta rendelkezünk kutatással a tanulásról, a memóriáról, a motivációról, a visszajelzésről, a gyakorlásról, az oktatástervezésről, az ember–számítógép interakcióról és a szakértelem fejlődéséről, amely segíthet ezekben a döntésekben.

A MI érdekes új módokat ad arra, hogy e kutatást alkalmazzuk, vizsgáljuk és időnként újragondoljuk.

## Egy utolsó gondolat

Képzelje el, hogy megszerezheti valaki más oktatásának összes termékét.

Megvolnának minden elkészült feladata, jegyzetei, kutatási dolgozatai, számítógépes programjai, [[technical-and-professional-writing|laboratóriumi jegyzőkönyvei]], helyes válaszai a vizsgakérdésekre stb.

Akkor megvolna az oktatása?

Nyilvánvalóan néhány elég fontos dolog hiányzik.

Most képzelje el, hogy hozzáfér valakihez, aki további magyarázatokat tud nyújtani, amikor csak szüksége van rá, segít gyakorolni azt, amivel küszködik, megkérdőjelezi a feltételezéseit, megismerteti alternatív perspektívákkal, szimulálja azokat a helyzeteket, amelyekkel a karrierjében találkozhat, és visszajelzést ad, amikor valami újat próbál ki.

Mit tanulhatna meg, amit korábban nem tudott volna?

A MI potenciálisan jelentősen több ember számára elérhetővé teszi mindkét forgatókönyvet.

**Ezek közül mely tapasztalatokat tervezik oktatási rendszereink úgy, hogy bátorítsák, jutalmazzák és lehetővé tegyék?**

## Hová tovább

Ha szeretne ezen ajánlások mögötti kutatásból felfedezni valamit, kezdheti a következőkkel.

- [[top-10-findings-ai-education-instructors|A tíz legfontosabb eredmény a MI oktatási kutatásából]]
- [[addressing-common-misconceptions-ai-education|Gyakori tévképzetek a MI-ről az oktatásban]]
- [[does-ai-help-students-learn|Segít a MI a diákoknak tanulni?]]
- [[what-not-to-do-ai-education|Mit kerüljenek el a tanárok az MI használatában?]]
- [[making-ai-better-at-supporting-learning|Hogyan tehetjük jobbá a MI-t a tanulás támogatásában?]]
- [[interpreting-and-applying-aied-research|Hogyan értelmezzük és alkalmazzuk a MI oktatási kutatását]]
