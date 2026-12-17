---
title: "Hogyan épüljön be a MI a tanulási élménybe?"
created: "2026-08-25T09:20:00-04:00"
connected_faqs: [designing-educational-ai-software, developing-ai-tutor]
connected_resources: [ai-ready-learning-pathways, teaching-ai, georgia-tech-academic-ai-playbook]
connected_videos: [ai-adapted-learning-designer]
connected_podcasts: [friction-is-your-friend]
weight: 72
audience: [instructional designers, instructors]
foundations: [learning-design, reducing-ai-misuse]
pedagogy: [active-learning, pedagogy, scaffolding]
updated: "2026-12-03T01:45:00-05:00"
type: faq
translation_of: faqs/designing-ai-into-learning
source_updated: "2026-12-16T11:29:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

A modulvázlatban van egy sor, amely azt mondja: „MI-tevékenység”, és senki nem tudja megmondani, mit vált fel. Vagy egy oktató azt kérte, hogy tegyenek [[conversational-ai|csevegőbotot]] egy már működő kurzusba, és az Ön feladata, hogy elhelyezze anélkül, hogy eltörné azt a részt, amelytől a kurzus működött.

A tanulási célból induljon ki, és abból a tevékenységből, amely létrehozza. Ugyanaz a modell lehet állvány, [[socratic-method|szókratészi]] partner, vázlatolvasó, [[simulation|szimuláció]] vagy válaszautomata, és hogy melyiket kapja, a tervezéstől függ, nem a modelltől. Nevezze meg a módot, amelyet épít, tegye a tanuló kísérletét bármilyen segítség elé, és tartson meg legalább egy útvonalat a kurzuson, amely eszköz nélkül fut.

## A rövid változat

**1.** Írja meg a mondatot arról, mit tudnak a tanulók utána az eszköz nélkül, és minden MI-funkciót ehhez mérjen.

**2.** Sorrendezze az interakciót: a tanuló kísérletet tesz, a MI támogat, a tanuló értékel vagy revideál, a tanuló bizonyít.

**3.** Nevezze meg a módot az ICAP-létrán. A megkerülés és az állványozás ugyanaz az eszköz lehet különböző fokokon.

**4.** Ott helyezze el a MI-t, ahol a kurzussorrend már szándékol egy konkrét tevékenységet, ne a végén, bónuszként.

**5.** Tartsa vissza az eszközt, amíg egy képesség formálódik, majd állítsa vissza egy olyan ellenőrzőponton, amelyet a diák nem tud megjátszani.

## Döntse el, mit tesz a tanuló az eszköz nélkül

A [[pedagogy|pedagógiák és tanítási stratégiák]] fogalma adja a próbát: megőrzi-e a konfiguráció azt a tevékenységet, amely a szándékolt tanulást létrehozza? Válaszoljon erre papíron, mielőtt bárki funkciót választ.

Az [[finkelstein-principled-ai-education-2025|Elvi MI-oktatási keretrendszer]] kimondja az általános szabályt: a technológiának bővítenie kell azokat az emberi képességeket, amelyeket az oktatás fejleszteni kíván, nem kiszorítania. Modulra alkalmazott próbaként ez azt jelenti, hogy nevezze meg a képességet, nevezze meg a képességet építő tevékenységet, és kérdezze meg, hogy a MI azon a tevékenységen belül vagy mellette van-e.

Feladatonként alkalmazza, ne eszközönként egyszer. Négy tanárra irányuló esetben az automatizálás és a bővítés együtt jelent meg: a helyettesítés korlátozott elemző részfeladatokon belül maradt, a bővítés pedig abban mutatkozott meg, amit a tanár a kimenettel tett, ezért ugyanaz az eszköz képes az egyik lépést automatizálni és a másikat bővíteni ([[horvers-hybrid-intelligence-automation-augmentation-2026|Horvers et al. (2026)]]).

## A kísérlet kerüljön a segítség elé

Az az alapminta, amely kibírja a valódi osztállyal való találkozást: **a tanuló kísérletet tesz, a MI támogat, a tanuló értékel vagy revideál, a tanuló bizonyítja a megértést.**

A gyakorlatban ez azt jelenti, hogy kezdeti jóslatot vagy megoldást kér, mielőtt bármilyen segítség megjelenik, és a kérdéseket, tippeket, példákat, ellenérveket és a [[feedback|visszajelzést]] részesíti előnyben az azonnali befejezéssel szemben. Őrizze meg a [[productive-failure|produktív kudarcot]] ott, ahol a tanulást szolgálja. Követelje meg a lényeges állítások ellenőrzését, építsen be magyarázatot és [[learning-by-teaching|visszatanítást]], és halványítsa a támogatást, ahogy a kompetencia nő. Tartson meg némi MI nélküli munkát, hogy a tanulók kalibrálhassák, mit tudnak egyedül.

A [[reducing-ai-misuse|MI-visszaélés csökkentése]] szintézis ugyanezt az alakot ajánlja: az „először gondolkodj, aztán MI, majd reflektálj” sorrendet, szándékos értékelő ellenőrzőpontokkal.

## Arra a kérdésre tervezzen, amelyet a diák feltesz

Az a tutor, aki válaszol, még nem az a tutor, akitől kérdeznek. 18 egyetemi hallgató 112 spontán kérdésében, akik egy nagy nyelvi modell tutorral dolgoztak termodinamikából, a legmélyebb párbeszédet kísérő kérdések monitorozó lépések voltak, saját megértésük ellenőrzése a megoldás közben, amelyek a legmagasabb átvételi szinten a 13 válaszból 11-et adtak, míg a visszatekintő értékelő kérdések ritkák voltak (112-ből 7), és soha nem érték el ezt a szintet ([[kim-student-questioning-physics-tutoring-2026|Kim és Jho, 2026]]). Ebből két tervezési tanulság következik. A leggyakoribb kérdés a feladat feltételeire vonatkozott, nem a végrehajtására (32,1%), ezért az a feladat, amely feltételezések melletti elköteleződést kér a diákoktól, helyet ad a monitorozásnak. És mivel a 648 naplózott interakció közül 318-ban egyáltalán nem volt diákkérdés, miközben három diák adta a feladathoz kapcsolódó kérdések 58%-át, a kérdezés puszta engedélyezése csak a már elkötelezett kisebbséget éri el: a tutornak meg kell hívnia rá, a megoldási útvonal előtti vagy egy hibás kísérlet utáni döntési ponton.

## Nevezze meg a módot, amelyre tervez

[[thermomix-genai-education-analogy-2026|Rummel, Nachtigall és Panadero konyhagép-analógiája]] átkeretezi a kérdést arról, hogy használnak-e a tanulók [[generative-ai|generatív MI-t]], arra, hogy ez a használat hogyan alakítja, mivé válnak. Az [[icap-framework|ICAP]]-ra és a [[samr-model|SAMR]]-ra leképezve létrát ad. Egy feladat teljes kiszervezése revízió és [[critical-thinking|kritikus elköteleződés]] nélkül passzív helyettesítés (Passive substitution), és [[cognitive-offloading|készségvesztés és túlzott támaszkodás]] kockázatával jár. A [[prompt-engineering|promptok finomítása]] és a kimenetek keresztellenőrzése [[prior-knowledge|előzetes tudást]] és [[self-regulated-learning|önszabályozást]] igényel, ami Active vagy Augmentation. A MI használata ötletelésre, vázlatkészítésre és az eredeti munka értékelésére Constructive vagy Modification. A MI mint valódi párbeszédpartner a közös építéshez és az adaptív visszajelzéshez Interactive vagy Redefinition.

A következmény közvetlen. Ugyanaz az eszköz az egyik fokon megkerülés, a következőn [[scaffolding|állvány]], ezért a tervezési dokumentumnak meg kell neveznie a szándékolt módot.

## Oda helyezze, ahol a sorrend tevékenységet szándékol

[[learning-paths-patterns-learning-design-2026|Divjak, Svetec és Horvat]] 29 064 tanítási és tanulási tevékenység tervezett sorrendjét elemezte 554 kurzuson, és látható tervezési nyelvtant talált. Az elsajátítás típusú tevékenységek a leggyakoribb belépési pont és a legnagyobb egyetlen típus, 20% felett. A tanulástípus követi a szándékolt Bloom-szintet: az elsajátítás az 1. szinten mért körülbelül 50%-ról a 6. szinten körülbelül 20%-ra esik vissza, a produkció pedig 20% fölé emelkedik az 5. és 6. szinten. Az adatok legerősebb átmenete az értékelésből a vitába vezet, 0,332-vel.

Két tanulság következik a MI tervezésére. Oda tegye az eszközt, ahol a sorrend egy tevékenységtípust szándékol. És mivel a visszajelzés a [[collaborative-learning|kollaborációval]], a [[group-work|csoportmunkával]] és a [[teacher-role|tanár]] jelenlétével klasztereződött, a társas és szinkron struktúrák azok, ahol a MI-támogatásnak be kell kapcsolódnia, nem pedig azok, ahol helyettesítenie kell.

## Az órát tervezze meg, ne csak a sorrendet

[[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] az időt tervezett állványként kezeli, nem a tanuló jellemzőjeként: a saját tempójú kurzus hetente mintegy 100 percet engedélyez, napi közel 20 perces céllal, időtudatos emlékeztetőkkel, előrehaladási irányítópulttal és egy rövid, 3–12 kérdéses ellenőrzéssel az alfejezet végén. Az a kiindulási helyzet, amelyre ez a tervezés válaszol, éles: több mint 600 tanuló csaknem 25 százaléka csak az utolsó héten kezd, és a csoport 95 százaléka megbukik.

Tervezési jelzésként olvassa, ne bizonyított hatásként. A tanulmány egy későbbi kurzust hasonlít egy korábbihoz ahelyett, hogy [[rct|kontrollált kísérletet]] végezne, így a javulás nem választható el a csoport és a tantárgy változásától, és a tanulási időzítést elmozdítani képes erősségű emlékeztetők egyben [[privacy|adatvédelem]]i kérdést is jelentenek, amelyre a tantárgyi programban kell válaszolnia.

## Döntse el, mit tart vissza, és mikor állítja vissza

[[refrain-amplify-genai-curriculum-2026|Torres-Sahli és mtsai „tartózkodj, majd erősíts” keretrendszere]] ezt programszintre viszi. Tartsa vissza a generatív eszközt, amíg egy képesség formálódik, majd állítsa vissza, amikor a diák már tudja irányítani, meg tudja ítélni, mit ad vissza, és felelni tud érte, minden fordulóponton nehezen megjátszható ellenőrzőponttal.

Az eszközöket a formálódás kontra [[cognitive-offloading|tehermentesítés]] kritérium irányítja: megengedettek ott, ahol az elkötelezett munkát támogatják, kizártak ott, ahol elszívják a figyelmet. Ez a tehermentesítési döntéseket [[curriculum-design|tantervi]] és [[governance|irányítási]] kérdéssé teszi, amely a kurzusszintű tervezés előtt jön, nem utána.

## Ellenőrizze, hogy az illesztés valódi

[[mcinnes-salvaging-constructive-alignment-genai-2026|McInnes és mtsai diskurzuselemzése]], amely 14 felsőoktatási útmutatót vizsgált, arra figyelmeztet, hogy a hatékonyságra keretezett tanács, például a tanulási eredmények, [[rubrics|rubrikák]] és kurzusvázlatok generatív MI-vel való megírása, olyan [[assessment|illesztést]] termel, amely illesztettnek látszik, miközben elhanyagolja a konstruktív felét. A tanulási eredmények, tevékenységek és értékelések elkülönülő tételekként generálódnak, nem egymástól függőkként.

Orvosságuk az átsorrendezés. Az oktatóknak elég jól kell érteniük a konstruktív illesztést ahhoz, hogy irányítsák, faggassák és elutasítsák a MI kimenetét, mielőtt annak bármely részét delegálják, mert egy hihető felszín elfogadása ugyanaz az értékelési hiba, amelyre az oktatók a diákjaikat figyelmeztetik. Ahol MI-t használnak, intézményileg körülhatárolt, [[rag|visszakereséssel bővített]] rendszereket javasolnak, amelyeket a helyi szabályzat és minőségi standardok köré konfiguráltak, nem általános, interneten tanított alapértelmezéseket.

## Amit az oktatástervezők elrontanak

A MI hozzáadása számít beavatkozásnak. A tanulást az a tevékenység változtatja meg, amelyet a diák végez, és a MI annak a környezetnek az egyik része. Egy jól elhelyezett tipp és egy jól elhelyezett válasz ugyanazon a modellen futhat, és ellentétes tanulást termel.

Az engedély megírása a tervezési munka. Egy engedély azt állítja be, mi megengedett. Nem állítja be a sorrendet, a módot vagy az ellenőrzőpontot, és ez a három dönti el, hogy túléli-e a tevékenység.

A hatékonyság az újratervezés célja. Tanulási eredményeket és rubrikákat modell segítségével megírni gyors, és a 14 dokumentumot vizsgáló elemzés azt találta, hogy az eredmény illesztettnek látszhat, miközben a részek már nem támasztják egymást.

## Mi jön vissza Önre

**„A diákok úgyis használni fogják, tehát naivitás köré tervezni.”** Használni fogják, és éppen ez az érv amellett, hogy meg kell határozni a módot, és tanítani kell. Egy modul, amely megnevezi a módot, ad a diáknak valamit, amihez igazodhat.

**„Nincs időnk egy egész kurzust átsorrendezni.”** Akkor rendezzen át egy modult és egy értékelést. A „tartózkodj, majd erősíts” fordulópont egyetlen ellenőrzőpont, az „először gondolkodj” sorrend pedig három utasítás egy segédlapon.

**„A MI-funkciónk már tartalmaz [[guardrails|korlátokat]].”** A korlátok azt szabályozzák, mit mond a modell. Nem döntik el, hogy a tanuló először kísérletet tett-e, hogy elhalványul-e a támogatás, vagy hogy létezik-e MI nélküli útvonal. Ezek az Ön kurzusának tervezési döntései, nem a termék beállításai.

## Mit tegyen ezen a héten

**1.** Írja meg a modul segítség nélküli teljesítményről szóló mondatát, és tegye a tevékenységlista fölé.

**2.** Jelölje meg a szándékolt ICAP-módot a vázlat minden MI-tevékenysége mellett.

**3.** Mozgasson át egy MI-tevékenységet úgy, hogy a tanuló először kísérletet tegyen a problémára.

**4.** Válasszon egy MI nélküli útvonalat a modulon át, és jelölje meg a diákoknak.

**5.** Nevezzen meg egy fordulópontot, ahol az eszközt visszatartják, és az ellenőrzőpontot, amely visszaállítja.

## Hová tovább

A [[learning-design|oktatástervezés]], az [[active-learning|aktív tanulás]] és az [[scaffolding|állványozás]] hordozzák a tervezési szókincset. Azokhoz az interakciószintű alapértelmezésekhez, amelyek eldöntik, megőrzi-e egy megtervezett tevékenység a tanulást, lásd a [[reduce-ai-cheating|MI-csalás csökkentése]] és az [[redesign-assessment-ai-era|értékelés újratervezése a MI korszakára]] oldalt. A [[designing-educational-ai-software|oktatási MI-szoftver tervezése]] fedi le, hogyan korlátozzák ugyanezek az elvek magát a szoftvert, a [[developing-ai-tutor|hatékony MI-tutor fejlesztése]] pedig lefordítja őket egy tutor architektúrájára.
