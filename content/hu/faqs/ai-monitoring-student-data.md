---
title: "Mit kell tudniuk az oktatóknak a MI-megfigyelésről és a diákadatok gyűjtéséről?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
source_updated: "2026-12-17T09:45:30-05:00"
translation_of: faqs/ai-monitoring-student-data
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

Tegyük fel, hogy a tanszékvezetője azt kérdezte, hány diák jött el Önhöz fogadóórán ebben a félévben.

Valószínűleg becsülnie kellene.

Mi lenne, ha arra kérnék, hogy adjon egy listát a diákokról, és mindegyikről, milyen kérdést tett fel Önnek?

Mi lenne, ha minden beszélgetésről felvételt kérnének? Egy becslést arról, mennyire tűnt szorongónak vagy zavarodottnak az egyes diák? Egy előrejelzést arról, mekkora az esélye, hogy megbukik a kurzusán?

Mellesleg: ha előre elmondta volna a diákoknak, hogy mindezt az információt ki fogja szolgáltatni, hányan jöttek volna el Önhöz?

Most tegyük fel, hogy egy [[intelligent-tutoring|MI-tutort]] ad az online kurzusához. Az alábbiak közül mit szeretne látni az oktatói irányítópultján?

**Az alábbiak közül mi az, amit akkor is rögzíteni fognak, ha soha nem néz az irányítópultra?**

## A rövid változat

**Döntse el, mit tenne másként egy diák érdekében, ha megkapná az információt. Aztán nézze meg, milyen kevés információra van szüksége ehhez.**

Ha 20 diák kérdezi meg az MI-tutorától, hogy mit jelent a „kritikusan értékelje”, talán érdemes lenne egy példát adnia. Szüksége lesz a nevükre? A teljes beszélgetésükre? Mindegyikük frusztrációjának mérőszámára?

Ha egy diák azt szeretné, hogy nézzen meg egy konkrét párbeszédet, adjon neki módot arra, hogy elküldje Önnek.

A figyelem és az érzelem automatikus pontozását kikapcsolva hagynám. Ne használja a diák segítségkérését bizonyítékként ellene az osztályozásnál, a tanácsadásnál vagy a felvételi döntéseknél.

**Kényelmesen fogják-e kérni a segítséget, mernek-e hibázni és kipróbálni ötleteket a diákok, miután tudják, hogy ki figyeli őket?** Ez nemcsak [[privacy|adatvédelmi]] kérdés, hanem oktatási kérdés is.

## Mit figyelünk pontosan?

A [[learning-analytics|tanulási analitikát]] régóta műveljük, jóval a ChatGPT előtt. Lehet információkat használni a diákokról egy kurzus javítására MI nélkül. És lehet [[ai-education|MI-t használni a tanításban]] anélkül, hogy bármilyen információt adnánk neki egyéni diákokról.

Például tegyük fel, hogy az [[edtech-platform|tanulásirányítási rendszere]] jelzi, hogy egy diák nem nyitotta meg a 4. fejezetet.

- **Mit rögzítettek?** Nincs nyoma annak, hogy a diák megnyitotta volna a 4. fejezethez vezető linket a kurzusában.
- **Mire jutottunk?** A diák nem olvasta el az olvasmányt.
- **Mit tettünk ezügyben?** Levontuk a részvételi pontokat.

Mi lenne, ha a diák a tanév első hetében letöltötte volna a teljes tankönyvet?

A szoftver tökéletesen pontos nyilvántartást is vezethetett volna. A hibát mi követtük el. A MI az utolsó két lépést is automatizálhatja.

És tegyük fel, hogy a diák *valóban nem* olvasta el az olvasmányt. Másként válaszolna, ha kiderülne, hogy a 4. fejezethez vezető link mindenki számára működésképtelen volt, aki telefonról használta?

## Milyen diákadatokat gyűjtenek be néha?

Egy adott eszköz **megfigyelése, következtetése, tárolása és megosztása** négy különböző dolog lehet. Ezek a példák különböző termékekből és kutatási projektekből származnak. Nézze meg, az intézménye valójában mely funkciókat használja.

| Adat | Mit gyűjthetnek be vagy következtethetnek ki? | Mi mehet rosszul, és mit tehetne másként? |
| --- | --- | --- |
| Kurzusaktivitás | Bejelentkezések, kattintások, egy oldalon töltött idő, videószünetek, jelenlét és fórumbejegyzések. | Egy nyitva hagyott oldal órákig tartó tanulásnak tűnhet. Kérje meg a diákokat, alkalmazzanak egy ötletet az olvasmányból. |
| Diákmunka és gyakorlás | Válaszok, téves próbálkozások, segítségkérések, vázlatok, átdolgozások, kód és visszajelzés. | Ha minden hibát a diák ellen számolnak el, elég jó ösztönzést kapnak arra, hogy máshol gyakoroljanak. Mondja meg, mely próbálkozások számítanak, és tartsa külön a gyakorlást az osztályozástól. |
| Beszélgetések és fájlok | Promptok, válaszok, csevegéscímek, hang, átiratok, feltöltött dolgozatok, fotók és dokumentumok. | A diák említhet fogyatékosságot, családi problémát vagy valaki más személyes adatait. Hagyja, hogy a diák egy kiválasztott párbeszédet osszon meg. Ellenőrizze, ki fér hozzá a többihez. |
| Írás és számítógéphasználat | Gépelési ritmus, szünetek, beillesztett szöveg, szerkesztések, ablakváltások és képernyőfelvételek. | A diák offline dolgozhat, diktálást használhat, vagy átválthat egy engedélyezett referenciára. Kérdezzen a munkáról, mielőtt következtetéseket von le a szerzőségről. |
| Fiók-, eszköz- és helyadatok | E-mail-címek, IP-címek, eszközazonosítók, sütik, bejelentkezési idők, és néha hely- vagy kampusz-Wi-Fi-adatok. | A kapcsolat hibaelhárítására gyűjtött adatok összekapcsolhatók valaki mozgásának követésére. Korlátozza a hozzáférést, és zárja ki az össze nem függő felhasználásokat. |
| Vizsgakörnyezet | Webkamera- és mikrofonfelvételek, teremleolvasások, háttérhangok és mások, akik épp otthon vannak. | Egy szobatárs soha nem iratkozott be a kurzusára. Fontolja meg a felügyelt kampuszi lehetőséget vagy a készség bemutatásának más módját. |
| Személyazonosítási és biometrikus adatok | Személyi igazolvány fotók, arcegyeztetés vagy egy arc vagy hang numerikus reprezentációja, amelyet valaki felismerésére használnak. | Egy sikertelen egyeztetés kizárhatja a diákot a vizsgáról. Biztosítson egy másik módot a személyazonosság gyors igazolására. Kérdezze meg, hogy a rendszer tárol-e újrahasználható biometrikus adatot. |
| Figyelem és érzelem | Tekintet, fejmozgás, arckifejezés, hang vagy szóhasználat, amelyből unalmat, szorongást, figyelmet vagy zavart becsülnek. | Az, hogy valaki lefelé néz, hogy papíron dolgozzon egy feladaton, figyelmetlenségnek tűnhet. Kérje meg a diákokat, hogy mutassák meg, hogyan álltak neki a feladatnak. |
| Élettani jelek | Szívverés, bőrvezetés, vagy egyes kutatási helyzetekben az agy elektromos tevékenysége, amelyet [[seeing-cognitive-representations-eeg-reconstruction|EEG]]-vel rögzítenek. | Az arousal-változásnak sokféle magyarázata lehet. Kérdezze meg, milyen oktatási döntés indokolja egyáltalán egy testi jel rögzítését. |
| Összekapcsolt nyilvántartások és előrejelzések | Jegyek, beiratkozási előzmények, tanácsadási jegyzetek és pénzügyi támogatási nyilvántartások, aktivitási adatokkal összekapcsolva, hogy előre jelezzék a kimaradást vagy ajánljanak egy kurzust. | Egy becslés követheti a diákot egy másik kurzusba, vagy befolyásolhatja egy tanácsadó ajánlását. Mutassa meg a bizonyítékot, engedje, hogy a diák kijavítsa, és adja meg, mikor jár le az előrejelzés. |

Mi a helyzet a fajjal, az életkorral, a fogyatékossággal vagy az első nyelvvel? Jogos oka lehet annak ellenőrzésére, hogy egy rendszer gyakrabban jelöl-e meg egy diákcsoportot, mint egy másikat. Csak azt az információt adja meg azoknak, akik jogosultak erre az elemzésre, amire szükségük van. Ez nem jelenti azt, hogy a tutoráló szoftvernek tudnia kell a diák fogyatékossági státuszáról ahhoz, hogy tippet adjon.

A diákadatok egy könnyen elfeledett forrása **Ön**. Előfordult már, hogy egy diák e-mailjét, fórumbejegyzését vagy beadandó feladatát beillesztette egy MI-eszközbe, hogy segítsen megválaszolni?

Még ha ki is veszi belőle a nevet, mennyire anonim egy e-mail attól az egyetlen diáktól, aki a kedd esti klinikai csoportjában múlt héten kimaradt a rotációból? Kérhetne segítséget a pótlási szabályzat elmagyarázásához egy kitalált példa segítségével.

## Hogyan használhatom a tanulási analitikát a tanításom javítására?

Tegyük fel, hogy megkérdezi az osztályát, mennyibe kerül egy \$100-os tankönyv, ha az ára előbb 20%-kal nő, majd 20%-kal csökken.

Egész sokan válaszolják, hogy \$100.

Érdekes lenne tudni, miért. Íme egy prompt, amelyet úgy adhat egy MI-asszisztensnek, hogy nem adja át neki az osztálykönyvet.

> A diákjaim szerint egy 20%-os emelés után egy 20%-os csökkentés változatlanul hagyja az árat. Javasolj két lehetséges magyarázatot a válaszukra, és egy kérdést, amely segítene megkülönböztetni őket.

Például úgy gondolják a diákok, hogy a két százalék automatikusan kioltja egymást, vagy nehezen számolják ki a második százalékot?

Próbálja megkérdezni: „Mennyi a \$120 20%-a?”

Most kérje meg a diákokat, magyarázzák el, miért ment fel az ár \$20-tal és jött le \$24-gyel, így egy \$96-os tankönyv marad. Egy héttel később próbáljon egy hasonló kérdést fizetésemeléssel és fizetéscsökkentéssel.

Épp az imént információt használt a diákjairól *a tanítása* hatékonyságának értékelésére.

[[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|Az ASSISTments matematikai tutoráló rendszerről szóló tanulmányban]] a kutatók véletlenszerűen arra ösztönöztek egyes tanárokat, hogy nézzenek meg egy feladatjelentést. Bizonyítékot találtak arra, hogy a jelentés megtekintése több diáknak segített befejezni a következő feladatot. A tanulmány tanulási mérőszámán nem találtak megbízható javulást.

Ha mégis el kell érnie egyéni diákot, melyik üzenetet szeretné inkább megkapni?

> A korai figyelmeztető rendszerünk alacsony elkötelezettségű, magas bukásveszélyű diákként azonosította Önt.

> Nem látom az első feladatát az osztálykönyvben. Ha beadta, kérem, jelezze, hogy megnézhessem, mi történt. Ha nehezen indul el, segítene, ha együtt mennénk végig az első kérdésen?

Mellesleg, szükség volt MI-re a második üzenet elküldéséhez?

## Mi van, ha a korai figyelmeztető rendszer 90%-os pontosságú?

Tegyük fel, hogy a múlt félév nyilvántartásai alapján értékeltünk egy rendszert. Csak olyan információt adtunk neki, amely egy héttel a feladat határideje előtt elérhető lett volna. 100 diákból 10 nem adta be a feladatot.

A rendszer helyesen azonosítja a feladatot elmulasztók 90%-át és a beadók 90%-át.

**A megjelölt diákok közül hányan mulasztották el valójában a feladatot?**

| Mi történt | Megjelölt | Nem megjelölt |
| --- | ---: | ---: |
| Elmulasztotta a feladatot | 9 | 1 |
| Beadta | 9 | 81 |

**A fele.** A 18 értesítésből kilenc téves riasztás volt. A rendszer egy olyan diákot is elmulasztott, akinek segíthetett volna.

Itt egy másik mód a 90%-os pontosságra. Jósolja meg, hogy *mindenki* be fogja adni a feladatot.

Ezek kitalált számok. Kérje meg a szállítóját, hogy töltse ki ugyanezt a táblázatot a hasonló kurzusok adataival. Kérdezze meg, kit jelölnek meg feleslegesen, és kinek a feje fölött mennek el. [[fairness-theatre-early-warning-systems-2026|Egy ontariói főiskola 168 550 rekordját használó preprintben]] a kutatók hatféleképpen próbálták méltányosabbá tenni egy rekonstruált korai figyelmeztető rendszert. Egyes változtatások átcsoportosították a hibákat egyik csoportról a másikra. Egyik sem oldotta meg következetesen a problémát.

Használná ezt a 18 értesítést emlékeztető küldésére? Figyelmeztetés beírására minden diák tanácsadási jegyzetébe? Szakváltás ajánlására?

Mellesleg, mennyibe kerülne emlékeztetni mind a 100 diákot, hogy esedékes a feladat?

Amint elkezdi felvenni a kapcsolatot a diákokkal, jön egy másik bonyodalom. Ha egy diák *azért* adja be a feladatot, *mert* kapcsolatba lépett vele, az téves riasztás volt-e? Hasonlítsa össze az új megközelítést a szokásos kapcsolatfelvételével. Derítse ki, ki kapott időben hasznos segítséget, ki végezte el a munkát, és mit tanult. Tartsa meg a módját annak, hogy a diákok segítséget kérhessenek, akár megjelölték őket, akár nem.

## Nem segítene, ha tudná, mikor vannak zavarban a diákok?

Persze. Azt is szeretném tudni, *mi* zavarja meg őket.

Tegyük fel, hogy figyeli, ahogy egy diák matematikai feladatot old meg. A diák homlokráncol, elnéz, és abbahagyja a gépelést. Be kellene avatkoznia az MI-tutornak? Adjon tippet? Könnyítse meg a feladatot?

Mi van, ha a diák épp ki akarta találni?

Az egyik módja annak, hogy megtudja, ha választási lehetőséget ad a diáknak.

> Szeretne tippet, egy hasonló példát, vagy egy kis időt?

Ezt megteheti a webkamera bekapcsolása nélkül.

Az [[affective-computing|affektív számítástechnika]] olyan törekvéseket foglal magába, amelyek arckifejezésekből, hangból és viselkedésből próbálnak érzésekre következtetni. A [[sensor-and-gaze-analytics|szemkövetés]] becsülheti, hova nézett. Mi kellene ahhoz, hogy megállapítsuk, [[student-engagement|vajon bevonódott-e]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] feltesz egy megfontolásra érdemes kérdést. Kinek a módját tanítottuk meg a rendszernek, hogy felismerje az érdeklődést, a kényelmetlenséget vagy a tiszteletet? Mennyire érezné kényelmesen magát, ha a részvételi jegye attól függene, hogy az elvárt mértékű szemkontaktust tartja-e?

És maga a kamera is megváltoztathatja azt, amit megpróbál megfigyelni. [[fernando-multi-agent-scaffolding-articulation-gap-2026|Egy 31 diákot érintő tanulmányban, akik technikai interjúkat gyakoroltak]], nagyjából harmaduk számolt be arról, hogy kényelmetlenül érzi magát, amikor a webkamera figyeli a reakcióit.

Van még két kérdés, amelyeket szerintem hajlamosak vagyunk összekeverni.

- Megbízik az MI-tutorban, hogy segít az angolban?
- Megbízik benne, hogy kitalálja, hogyan érzi magát, és ezt jelenti az oktatójának?

[[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi 112 elsőéves diákon végzett felmérésében]], egy 15 perces bemutató után a diákok lehetséges előnyöket láttak, és aggályokat fogalmaztak meg az érzelmi adatvédelemről. A nagyobb adatvédelmi aggályok kisebb bizalommal jártak együtt a szoftver értelmezései iránt. Ez a diákok észleléseit vizsgáló tanulmány volt. Nem tesztelte, hogy a szoftver meg tudja-e mondani, hogyan érzi magát bárki.

[[huang-trust-emotions-agency-ai-language-2026|Egy másik felmérésben, 732 nyelvtanuló körében]], az MI-visszajelzésbe vetett nagyobb bizalom nagyobb kontrollérzéssel járt együtt a saját tanulása felett. Mi történne ezzel a bizalommal, ha érzelmi megfigyelést adna egy olyan eszközhöz, amelyet a diákok már hasznosnak találtak?

## Mi van, ha a csalástól tartok?

Tegyük fel, hogy a [[remote-proctoring|online vizafelügyeleti]] szolgáltatása jelzi, hogy egy diák 14-szer nézett el a képernyőről egy vizsga alatt.

**Hányszor nézne el egy becsületes diák a képernyőről?**

Engedett volna piszkozatpapírt? Hol volt a diák számológépe? El tudta olvasni az egész kérdést görgetés nélkül? Kipróbálta már, hogy ugyanolyan körülmények között maga is megírja a vizsgát?

[[harerimana-remote-proctoring-nursing-scoping-2026|Az ápolási oktatásban használt távoli vizafelügyeletről szóló áttekintés]] leírja, milyen adatokat gyűjtenek ezek a rendszerek. Két külön döntés annak ellenőrzése, ki ír vizsgát, és annak rögzítése, mi történik a hálószobájában két órán át.

A vizafelügyeleti jelzést nagyjából úgy kezelném, mint egy [[ai-detection|MI-írásdetektor]] pontszámát. Egyiket sem használnám a kötelezettségszegés bizonyítékaként. Nézze meg a releváns bizonyítékokat, magyarázza el az aggályt négyszemközt, és adjon a diáknak lehetőséget a válaszra, mielőtt dönt. Biztosítson időben elérhető fellebbezést valakihez, aki meg tudja változtatni az eredményt, és ki tudja javítani a nyilvántartást.

Ha azt kell kiderítenie, tudnak-e a diákok értelmezni egy laboreredményt, próbáljon adni nekik egy kicsit más eredményt, és kérdezze meg, mit változtatnának, ha egyáltalán valamit, az értelmezésükön. Ez arról szól, hogy [[assessment-validity|mit mér valójában az értékelés]].

## Nem mentjük a csevegést. Mi mást tudhatna meg valaki?

Tegyük fel, hogy egy diák beszélgetésének címe: „Hogyan mondjam meg az oktatómnak, hogy az autómban élek?”

Mennyit kellene elolvasnia a beszélgetésből?

[[bekos-contextual-leakage-ai-chat-platforms-2026|Egy 2026-os preprint, amely 42 MI-csevegőwebhely auditjáról számol be]], a kutatók azt találták, hogy 21 küldött beszélgetéscímeket harmadik felek követőinek. Kilenc elküldte a promptok tényleges szövegét. Általános célú és szakosított oldalak vegyes kínálatát tesztelték, köztük oktatási eszközöket, a követési hozzájárulás megadásával. Az intézménye verziója másképp konfigurálható. Kérje meg az IT-személyzetet, hogy tesztfiókkal ellenőrizze.

És mi van, ha a cég törli a csevegést, de megtart egy összefoglalót, egy becslést a diák pénzügyi helyzetéről, vagy egy kockázati pontszámot, amely részben a beszélgetésen alapul?

**Egy következtetés a diákról maga is információ a diákról.** Vegye bele, amikor azt kérdezi, ki fér hozzá, mit javítanak ki, és mit törölnek.

Van itt egy etikai kérdés akkor is, ha minden szó pontos, és az információt biztonságosan tárolják. Egy diák könnyen hajlandó lehet megosztani ezt a beszélgetést valakivel, aki segít lakást találni. Szeretné, ha megosztanák azzal az oktatóval, aki arról dönt, ki kap egy versenyképes gyakornoki helyet?

## Nem járultak ehhez hozzá a diákok?

Mi történik, ha rákattintanak, hogy „Nem értek egyet”?

Ha a válasz az, hogy nem tudják befejezni a feladatot, mit tudott meg arról, mennyire hajlandók megfigyelés alatt lenni?

[[karran-multi-stakeholder-responsible-ai-2025|Egy 1 198 diákot, tanárt és szülőt érintő tanulmányban]] a résztvevők a MI négy felhasználását mérlegelték, köztük a kérdések megválaszolását, a tutorálást, az osztályozást és az érzelmi támogatást. Az, mit találtak elfogadhatónak, az alkalmazástól és attól függött, kit kérdeztek. Óvatosan kezelnék egy kampuszfelmérést, amely egyszerűen azt kérdezte, támogatják-e az emberek „a MI oktatásban való használatát”.

Adjon a diákoknak beleszólást abba, mit osztanak meg. [[ko-hughes-vsd-student-centered-its-2026|Egy főiskolai tutorálási projektben]] a diákok kontrollt akartak azon, mit láthatnak az oktatóik. Az oktatók elég információt akartak ahhoz, hogy segítsenek. Az egyik design, amelyet kipróbálnék, egy **„Osszam meg ezt a kérdést az oktatómmal”** gomb. Mutassa meg a diákoknak pontosan, mit fognak elküldeni, hagyja, hogy szerkesszék, és mondja meg, mikorra várhatnak választ.

Ez egyúttal módja a [[help-seeking|segítségkérő viselkedés]] ösztönzésének, és annak, hogy a diákok némi [[agency|kontrollt]] kapjanak a tanulásuk felett. Ha azon kell aggódnom, hogy egy kérdésfeltevés csökkenti-e a jegyemet, talán inkább megtartom magamnak.

### Mit mondhatnék a diákjaimnak?

Íme egy kitalált példa egy opcionális gyakorlóeszközhöz. Ellenőrizzen minden ígéretet, beleértve a 30 napot, mielőtt az osztályához igazítja.

> Annyit gyakorolhat, amennyit szeretne. Látom, mely kérdések okozták az osztálynak a legtöbb nehézséget. Az egyéni beszélgetéseit nem látom, hacsak nem dönt úgy, hogy elküld nekem belőle egy részt. A gyakorló próbálkozásai és segítségkérései nem számítanak a jegyébe.
>
> A tutort működtető cég 30 napig őrzi meg a csevegéseket a problémák elhárításához. Az ügyfélszolgálata láthatja őket. Kérem, hagyja ki a neveket és a személyes adatokat. Használhatja a kurzus gyakorlófeladatait és válaszmagyarázatait is, a jegyére gyakorolt hatás nélkül.
>
> Ha segítségre van szüksége, úgy gondolja, egy nyilvántartás hibás, vagy többet szeretne tudni arról, mit mentenek, küldjön nekem egy privát üzenetet a kurzuson keresztül.

Ha nem tudja kitölteni ennek a magyarázatnak egy részét, épp most azonosított egy kérdést, amelyet az eszköz kiosztása előtt fel kell tennie.

## Mit kérdeznék a szoftvert fejlesztőktől vagy megvásárlóktól?

Arra kérném őket, hogy **kövessenek végig egy kitalált diák kérdését a beírás pillanatától a törléséig**. Használjanak tesztfiókot. Nyissák meg a diák nézetét, az oktató nézetét és az adminisztrátor nézetét. Aztán derítsék ki, mit lát a cég, és bármely más cég, amelyet használ.

[[tettegah-beets-responsible-ai-2026|Tettegah javasolt BEETS-keretrendszere]] összekapcsolja a [[bias-mitigation|torzítást]], az [[equity-in-ai-education|esélyegyenlőséget]], az [[ethics|etikai elszámoltathatóságot]], a [[trust|diákbizalmát]] és a biztonságot.

| Kérdés | Mit kérdeznék |
| --- | --- |
| Torzítás | Megváltoztatja-e a jelölést, ha valaki ugyanazt a kérdést egy második nyelven teszi fel, diktálást használ, vagy tovább tart neki gépelni? Teszteljék. |
| Esélyegyenlőség | Ki kap ennek eredményeként tutort? Kit irányítanak könnyebb munkára? Mi történik a küszködő diákokkal, akik soha nem jelentkeznek be? |
| Etika | Arra ösztönöztük a diákokat, hogy kérjenek segítséget. Döntöttünk-e arról is, hogy egy felvételi bizottság lássa, milyen gyakran kértek? Ki jogosult egy ilyen változás engedélyezésére? |
| Bizalom | Ki tudják-e a diákok deríteni, miért jelölték meg őket, ellentmondhatnak-e, és látják-e, mit tettek az ügyben? Feltennék-e a következő kérdést? |
| Biztonság | Láthatja-e a nyilvántartást egy másik szak oktatója, egy korábbi alkalmazott, vagy valaki, aki egy továbbküldött linket kapott? Mi történik a letöltött másolatokkal? |

**Ha tanít vagy kurzusokat tervez**, próbálja ki a tevékenységet diáként. Kapcsolja ki a felesleges megfigyelést. Bizonyosodjon meg arról, hogy egy opcionális funkció elutasítása hasonló lehetőséget hagy a diákoknak a részvételre, ugyanazzal a kredittal, határidőkkel és segítséghez való hozzáféréssel. Őrizze meg az egyéni méltányossági megoldásokat.

**Ha oktatási szoftvert fejleszt**, válassza külön az ahhoz szükséges információt, hogy most tippet adjon, attól, amit egy személyről mentenek. Amikor lehetséges, a diák eszközén dolgozza fel az információt, és használat után dobja el. Ellenőrizze a naplókat, a harmadik felek követőit és az exportokat másolatok szempontjából. A választható megfigyelést alapértelmezés szerint tartsa kikapcsolva. Engedje, hogy a felhasználók átnézzék, mit következtetett a rendszer, és kérjenek javítást. Tesztelje, mi történik javítás után. A holnapi automatikus frissítés visszateszi-e a hibás címkét?

**Ha programot igazgat vagy szoftvert vásárol**, írja a szerződésbe, ki használhatja az egyes adattípusokat, milyen célra és meddig. Zárja ki a hirdetést és a nem engedélyezett újrafelhasználást modelltanításra vagy kutatásra. A szerződés lejártakor foglalja bele az alvállalkozókat, az incidensértesítést, a biztonsági mentéseket, az exportokat és a törlést. Kérjen valakitől bizonyítékot a törlésről. Tervezzen időt a személyzetnek az értesítések átnézésére és a diákok megválaszolására.

**Ha értesítést vizsgál felül**, amikor lehetséges, nézze meg a mögöttes munkát, mielőtt elolvasná a MI ajánlását. [[human-in-the-loop-ai|Az emberi felülvizsgálat]] nem sok mindent végez el, ha a felülvizsgálónak öt másodperce, egy vörös ikonja és semmilyen hatásköre van az egyet nem értésre.

### Mi a helyzet a törvényekkel és az intézményi szabályzatokkal?

[[regulation|A tanítás helyén alkalmazandó szabályokat]] ellenőrizze az intézménye adatvédelmi, [[accessibility|digitális akadálymentességi]] és jogi személyzetével. Kérdezze meg, milyen nyilvántartásokat kell megőrizni, milyen felhasználások engedélyezettek, és mikor kell a diákokat vagy a [[parents-and-families|családokat]] értesíteni vagy engedélyt kérni tőlük. Tartsa külön a kötelező nyilvántartásokat az opcionális megfigyeléstől. Ha gyerekekkel dolgozik, magyarázza el nekik a gyakorlatot számukra érthető szavakkal akkor is, ha egy felnőtt hozza a döntést.

Az Egyesült Államokban kezdje az Oktatási Minisztérium [diákadatvédelemről és oktatási technológiáról szóló](https://studentprivacy.ed.gov/privacy-and-education-technology) FERPA-forrásaival és a Szövetségi Kereskedelmi Bizottság [gyermekek online adatvédelméről és az iskolákról szóló COPPA-útmutatásával](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). Az Európai Unióban az [MI-rendelet 5. cikk (1) bekezdés f) pontja](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) tiltja az MI használatát biometrikus adatokból származó érzések kikövetkeztetésére oktatási intézményekben, szűk orvosi vagy biztonsági kivételekkel.

Intézménye úgy is dönthet, hogy egy gyakorlatot kizár az [[educational-policy-ai|MI-szabályzatában]] akkor is, ha az jogilag megengedett.

## Egy utolsó kérdés

Tegyük fel, hogy a MI-tutorától segítséget kérő diákok száma felére esik vissza abban a héten, miután elmondja nekik, hogy el tudja olvasni a beszélgetéseiket.

Hirtelen jobban lettek a diákok a tantárgyból?

Ha új rendszert értékel, kérdezze meg négyszemközt a diákokat arról is, mit *hagytak abba*. Vegye bele azokat a diákokat is, akik felhagytak a használatával. Előre állapodjanak meg abban, ki tehet a válaszok alapján. Ha a megfigyelés elriasztja a diákokat a gyakorlástól, a kérdésfeltevéstől vagy attól, hogy bevallják zavarukat, kapcsolja ki, amíg vizsgálódik.

Vegye bele a diákokat annak eldöntésébe, [[governance|mi történik az adataikkal]]. Ahogy a fogadóórájánál, jó kezdőpont az, hogy [[pedagogical-safety|biztonságossá teszi a kérdésfeltevést]].

## Hová tovább

- [[ai-bias-fairness-education|Hogyan ismerhetjük fel és kezelhetjük a torzítást az oktatási MI-ben?]]
- [[ai-anxiety-wellbeing|Hogyan hat a MI a diákok szorongására és jóllétére?]]
- [[should-we-use-ai-detectors|Használjunk-e MI-detektorokat?]]
- [[adopting-ai-options-and-issues|Mit kell mérlegelni az MI-eszközök bevezetésekor?]]
- [[institutional-ai-policy|Hogyan írjunk és valósítsunk meg intézményi MI-szabályzatot?]]
- [[checking-whether-educational-ai-works|Honnan tudjuk, hogy egy oktatási MI működik-e?]]
- [[equity-ethics-pedagogical-safety-research|Hogyan foglalkozzanak a kutatók a méltányossággal, akadálymentességgel, adatvédelemmel, etikával és pedagógiai biztonsággal?]]
