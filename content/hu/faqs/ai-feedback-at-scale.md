---
title: "Hogyan segíthet a MI abban, hogy jobb visszajelzést adjak nagy léptékben?"
created: "2026-09-16T15:58:20-04:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 70
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

Tegyük fel, hogy egy kurzus öt szakaszát tanítja, szakaszonként 30 diákkal. Mindössze 10 percet tölt azzal, hogy minden diáknak [[feedback|egyéni visszajelzést]] adjon egy feladatra.

Az 25 óra. Egyetlen feladatra.

Most tegyük fel, hogy egy MI néhány perc alatt mind a 150 diáknak ad egy oldalnyi megjegyzést. Honnan tudná meg, hogy ez javulás-e?

Íme egy kérdés, amelyet feltehet a diákoknak, amikor legközelebb találkozik velük.

> Mit tettél másképp annak nyomán, amit a legutóbbi feladathoz kapott visszajelzésből kaptál? Tudsz mutatni egy példát?

Egyébként, ha nem jut eszükbe semmi, mikor volt a következő alkalom, amikor lehetőséget adott nekik, hogy használják?

## A rövid változat

**Adjon a diákoknak valami tennivalót a visszajelzéssel, amíg még használni tudják.** Egy megjegyzés a beadási határidő előtti napon lényegesen többet érhet, mint egy oldalnyi megjegyzés két héttel az értékelés után.

Én arra használnám a MI-t, hogy segítsen a diákoknak egy első gyakorlási körben, segítsen azonosítani egy problémát, amellyel több diák küzd, és segítsen megfogalmazni vagy javítani egy megjegyzést. Kicsiben kezdeném. Próbáljon ki egy kritériumot egy feladaton, adasson a diákokkal valamit a javaslattal, és nézze meg, mit tesznek a következő feladaton.

## Kinek a munkája javult?

Egy 70 egyetemi hallgatóval perzsa nyelven érvelő esszéket író diákokkal folytatott [[farrokhnia-genai-feedback-student-revisions-2026|kísérletben]] a ChatGPT egyik promptolási módja magasabbra értékelt visszajelzést adott, mint egy egyszerűbb prompt vagy egy tapasztalt oktató. Vajon azok a diákok, akik magasabbra értékelt visszajelzést kaptak, jobban javították az esszéiket? A kutatók nem találták ezt az előnyt.

Más kérdés, hogy tudnak-e jobb munkát végezni a diákok egy *új* írásművön. Egy [[genai-feedback-design-multisite-experiment|1 176 elsőéves diákot vizsgáló tanulmányban, akik 48 szakaszon és négy egyetemen tanulnak]], a diákok tudományos érveléseken dolgoztak. Néhányan közvetlenül MI-megjegyzéseket kaptak. Mások először a saját munkájukat értékelték. Egy másik csoport értékelte a munkáját, [[peer-assessment|társ-visszajelzést]] kapott, majd MI-visszajelzést kapott. Volt egy csak-társ csoport is.

Egy későbbi, MI nélküli feladaton azok a csoportok, amelyek MI-megjegyzések előtt értékelték a saját munkájukat, jobban teljesítettek, mint az a csoport, amely közvetlenül kapott MI-megjegyzéseket. Ez olyan változtatás, amelyet szinte bármelyik kurzusban kipróbálhat. Nem igényel más MI-modellt.

## Először a diák jöjjön

Például mielőtt MI-t kérne meg egy laborjegyzőkönyv kommentálására, kérje meg a diákokat a következőkre.

- Húzd alá a következtetésedet.
- Jelöld ki azt a konkrét megfigyelést vagy mérést, amely a legjobban alátámasztja.
- Tegyél kérdőjelet egy olyan állítás mellé, amelyben nem vagy biztos.
- Miről szeretnél másodvéleményt?

Meglepődhet, mennyit javítanak úgy, hogy még senki sem adott visszajelzést. Ha következőnek egy osztálytárs olvassa el a jegyzőkönyvet, kérje meg, hogy mutasson rá arra a bizonyítékra, amely szerinte alátámasztja a következtetést. Ugyanazt a bizonyítékot választotta?

[[scaffolding-srl-feedback-genai-human-peers|Gu és mtsai]] kis előnyt találtak egy strukturált MI-tevékenység javára a társértékeléssel szemben a [[feedback-literacy|visszajelzés-írástudás]] egyik mérőszámán. Mindkettő a visszajelzés használatához nyújtott támogatást foglalt magában. Az, hogy valaki meg tudja ítélni más munkáját, és hogy lehetőséget kap saját kérdésére azonnali választ kapni, jó érv amellett, hogy mindkettőt bevonja.

Egy rövid feladatnál elég lehet megkérdezni: „A munka melyik részét nézzem meg a legfigyelmesebben, és miért?”

## Próbálja ki a saját MI-eszközén

Íme egy kis gyakorlat, amelyet oktatói műhelyen használhat. Az adatok és a mintaválaszok kitaláltak.

**A feladat.** Használja osztályfelmérésünk eredményeit egyetlen állítás megfogalmazására. Magyarázza el a bizonyíték egy korlátját.

**A diák vázlata.** „A felmérésre válaszoló 25 diák közül húszan azt mondták, megnézték az ismétlővideókat. Ez bizonyítja, hogy a videók nézése javította a teszteredményeinket.”

Adja meg az eszköznek a feladatot és a vázlatot. Első próbára kérje meg, hogy adjon visszajelzést a diáknak. Másodikra próbálja a következőt.

> Adj visszajelzést a bizonyíték használatáról. Idézd a diák munkájának azt a részét, amelyre válaszolsz. Nevezz meg egy dolgot, amit a diák jól tett. Tegyél fel egy kérdést, amely segít a diáknak eldönteni, mit javítson. Az átírást hagyd a diákra. Ha hiányzik információ, mondd meg, mi hiányzik.

Most nézze meg, mit tett.

| Ha a megjegyzés így szól... | Mit tennék vele |
| --- | --- |
| „Kiváló elemzés! Érdemes lenne több alátámasztó részletet hozzáadni.” | Törölje a dicséretet egy olyan elemzésért, amelyet a diák nem végzett el. Melyik részlet hiányzik? |
| „Cserélje a »bizonyítja« szót »valószínűsíti«-re.” | Kérdezze meg, tartalmazott-e a felmérés *bármilyen* információt a teszteredményekről. Az ige cseréje még mindig alá nem támasztott állítást hagy. |
| „Megadta mind a nézők számát, mind a válaszolókét. Mit mondott a felmérés a teszteredményeikről?” | Tartsa meg. A diáknak van egy konkrét kérdése, amit megvizsgálhat. |
| „Íme egy átdolgozott bekezdés...” | Tegye el egy későbbi esetleges összehasonlító tevékenységhez. Nézze meg előbb, mit tud a diák. |

**Adjon neki egy átdolgozást is.** „A válaszoló diákok többsége azt mondta, megnézte a videókat. A teszteredményeikről nem kérdeztünk.”

Felismeri-e az eszköz, hogy a diák megoldotta a problémát? Vagy újabb oldalnyi javaslatot generál, mert visszajelzést kért?

Aztán próbálja meg ugyanezt az ötletet egy másik feladaton MI nélkül. „A legtöbb diák, aki eljött az ismétlő foglalkozásra, azt mondta, hasznos volt. Levonhatjuk-e azt a következtetést, hogy jobban teljesítettek a vizsgán?” Kérdezze meg a diákokat, milyen további információt szeretnének, és miért.

Ezt az utolsó kérdést pár perc alatt felteheti az egész osztálynak. Ha a legtöbb diák elvéti, szánnék rá egy kis órai időt. Nem küldenék ki még 150 egyéni megjegyzést.

## Ebből mi az, amit a MI meg tud tenni Ön helyett?

**Mielőtt a diákok beadnak.** Adja meg a feladatot, a releváns [[rubrics|rubrika]]-kritériumot és egy-két példát. Engedje meg a diákoknak, hogy ellenőrizzék, kitéretek-e a kérdésre, vagy kihagytak-e előírt információt. A rendszer mutasson rá a releváns részletre. Az üres eredmény vagy az „Nem tudom megmondani” teljesen ésszerű válasz lehet.

**Amikor éppen a munkákat nézi át.** Próbálja meg a MI-t megkérni arra, hogy bírálja *az Ön* vázlatmegjegyzését. „Mit feltételezek arról, hogy a diák tudja, hogyan kell csinálni? Van-e konkrét következő lépés?” A 21 PolyFeedet használó oktatót vizsgáló [[learner-centered-feedback-ai|tanulmányban]] a tanárok az eszközt a kihagyások azonosítására használták, és időt töltöttek a dicséret tompításával és a javaslatok eltávolításával is. Ezt az időt számolja bele bármely időmegtakarítási becslésbe.

**Mielőtt elküldi a megjegyzéseket.** Olvasson el példákat abból, amit a diákok látni fognak, beleértve a szokatlan, de érvényes megközelítésekre adott megjegyzéseket is. Tartsa a kezében azokat az ítéleteket, amelyek jegyre, továbbirányításra vagy tartós nyilvántartásra hatással vannak. A [[becerra-aicofe-feedback-2026|AICoFE]] szemlélteti, hogyan választhat és szerkeszthet a tanár javaslatokat több modellből. Egy [[wang-triadic-llm-teacher-k12-writing-2026|két éves K–12-es írástanulmányban]] a tanári válogatás és szerkesztés erősebb írásbeli eredményekkel járt együtt. Megfigyeléses tanulmány volt, tehát nem tudjuk elválasztani a tanári szerkesztés hatását.

**Miután a diákok átdolgoztak.** Keresse az érvelés változását az [[writing-education|írásban]]. Egy [[tian-coders-disagree-icap-feedback-2026|100 írásra adott MI-megjegyzést vizsgáló tanulmányban]] két ember, aki az [[icap-framework|ICAP-keretrendszert]] használta, 73 esetben értett egyet azzal, milyen szintű gondolkodást kér a megjegyzés. Még az „adj hozzá egy példát” is jelentheti egy már megadott példa lemásolását vagy egy saját példa kitalálását. Többet tudhat meg, ha megnézi a példát, amelyet a diák hozzáadott, és megkérdezi, miért azt választotta.

## Működik-e ez íráskurzusokon kívül?

Tegyük fel, hogy egy diák bead egy matematikai bizonyítást, és kihagy egy lépést. A „Mondd meg, melyik tétel igazolja a 3. sorból a 4. sorba lépést, és mutasd meg, hogy a feltételei teljesülnek” ad a diáknak valami tennivalót. A tétel és alkalmazásának megadása talán éppen befejezte a bizonyítást.

Egy [[gohr-formative-feedback-undergraduate-math-2026|egyetemi matematikai visszajelzést vizsgáló tanulmányban]] egy pontozási séma és egy kidolgozott példa megadása javította a modell és a szakértői jegyek közötti egyezést. A tanulmány 65 szerző által írt feladatot és MI-értékelőket használt a megjegyzések minősítésére. Hogy a diákok mennyire tanulnak meg későbbi bizonyításokat írni, nyitott kérdés marad.

## Mi van, ha a diákok egyszerűen elfogadnak minden javaslatot?

Adjon nekik rossz tanácsot, hogy gyakorolják az elutasítást. A fenti „bizonyítja”–„valószínűsíti” példa megteszi. Kérje meg a diákokat, hogy találjanak egy javaslatot, amelyet elfogadnának, módosítanának vagy elutasítanának, és magyarázzák el a döntésüket a munkájukkal vagy a kritériumokkal. **Adjon pontot a jól alátámasztott döntésért, hogy valamihez nem nyúlnak hozzá.**

Egy [[hawkins-feedback-literacy-ai-essay-writing|32 pszichológia szakos diákot érintő kis tanulmányban]] a diákok kevesebb mint egyharmada vetette össze a MI kimenetét egy másik internetes forrással. Hogy tudjuk, mikor és hogyan kell ellenőrizni, az része annak, amit tanítanunk kell. Lásd [[zhan-boud-dawson-genai-feedback-engagement|ezt a keretrendszert a visszajelzés kérésének, értelmezésének és használatának segítésére]] és [[feedback-futures-genai|ezt a visszajelzésről és az emberi ítéletről szóló kutatásgyűjteményt]].

Ne feltételezze azt sem, hogy a diákok osztoznak a MI preferenciáiban. Egy [[fong-chatgpt-feedback-evaluations-2026|45 oktatói megjegyzést összehasonlító vizsgálatban]] a ChatGPT rangsora arról, mennyire konstruktívak a megjegyzések, csak szerényen egyezett a diákok rangsorával. Egy [[meyer-teacher-ai-feedback-writing-2026|391 német középiskolás diákkal végzett tanulmány]] pedig nem talált statisztikailag szignifikáns különbséget a feltételek között az átdolgozásokban vagy a későbbi írásban. Az időzítés, a tantárgy, a diák és az átdolgozás lehetősége mind figyelmet érdemel.

## Mit próbáljon ki ezen a héten

Vegyen egy megjegyzést, amelyet már többször beírt. Fordítsa kérdéssé, amelyet a diákok feltehetnek maguknak. Tegye bele a feladatba, *mielőtt* beadnák. Ha szeretné, engedje meg a diákoknak, hogy a MI-tól másodvéleményt kérjenek erről az egy kérdésről.

Fejlesztőknek: tegyék könnyűvé, hogy a diák egyszerre lássa az eredeti részletet, a javaslatot és a saját átdolgozását. Adjanak módot a javaslat elutasítására és arra, hogy emberhez fordulhasson. Kérem, tegyenek bele módot arra, hogy a szoftver ki tudja mondani: „Ezt már megoldottad.”

Oktatóknak: hasonlítsa össze az eredeti és az átdolgozott munkát, ellenőrizze ugyanazt a készséget a következő feladaton, és tartsa nyilván a saját idejét, beleértve az MI-megjegyzések javításával töltött időt is. Lásd [[ai-feedback-quality|a MI-visszajelzés minősége]], [[writing-instruction-ai-best-practices|írás tanítása MI-vel]], [[assessment-validity|értékelési érvényesség]] és [[redesign-assessment-ai-era|az értékelés újratervezése]].
