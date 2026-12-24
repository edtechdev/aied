---
title: "Teórie a rámce"
created: "2026-09-19T05:40:00-04:00"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
updated: "2026-12-13T23:13:23-05:00"
translation_of: "concepts/theories-and-frameworks"
source_updated: "2026-12-11T16:40:00-05:00"
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-08"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
---

*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

> **Teórie a rámce** — pracovný inventár vysvetľujúcich a organizačných štruktúr, ktoré táto vedomostná báza skutočne používa. Teórie vysvetľujú, prečo sa učenie deje ([[learning-theories|teórie učenia]], [[self-determination-theory|teória sebaurčenia]], [[sociocultural-learning|sociokultúrna teória]], [[activity-theory-aied|teória činnosti]]); rámce organizujú rozhodnutia o dizajne, výučbe a osvojení ([[tpack|TPACK]], [[samr-model|SAMR]], [[technology-acceptance-model|modely osvojenia technológií]], [[icap-framework|ICAP]], [[universal-design-for-learning|univerzálny dizajn pre učenie]]); modely robia tvrdenia o učení testovateľnými a vypočítateľnými ([[item-response-theory|teória odpovede na položku]], [[assessment-validity|platnosť hodnotenia]], [[knowledge-tracing|sledovanie vedomostí]]). Použite túto stránku na nájdenie šošovky, na ktorej štúdia stojí, alebo na výber jednej pre vlastnú prácu.

## Otázky na zamyslenie

- Teória predpovedá, čo sa stane, keď sa niečo zmení; rámec vám hovorí, na čo dávať pozor. Keď štúdia hlási zisk pod hlavičkou rámca, ale neprináša žiadnu predpoveď, ktorá by mohla zlyhať, čo sa vlastne dozvedelo?
- [[tpack|TPACK]], [[samr-model|SAMR]], [[universal-design-for-learning|UDL]], [[technology-acceptance-model|modely osvojenia]] a [[icap-framework|ICAP]] všetky predchádzajú [[llm|veľkým jazykovým modelom]]. Ktoré ich časti stále platia, keď nástroj dokáže písať, vysvetľovať a prispôsobovať sa sám, a ako by ste to zistili?
- Viacero teórií katalogizovaných nižšie vzniklo pre AI v posledných niekoľkých rokoch. Čo by bolo potrebné, aby jedna z nich bola nesprávna, a pokúsil sa to niekto ukázať?
- Osvojenie sa často hlási ako pohyb cez fázy. Ak kolega uvádza, že jeho kurz sa tento rok posunul „od substitúcie k redefinícii", aký nezávislý dôkaz by ste žiadali, než by ste tomu uverili?
- Veľká časť tohto odboru uplatňuje prevzatú teóriu namiesto jej testovania. Vyberte zistenie, na ktoré sa spoliehate: dalo by sa preformulovať ako test [[self-determination-theory|teórie]] a aké meranie by to vyžadovalo?

## Úvod

Každý AI tutor, systém spätnej väzby a prehľad v sebe nesie predpoklady o tom, ako sa ľudia učia, či ich dizajnéri uvádzajú alebo nie. Táto stránka zhromažďuje teórie, rámce a modely, z ktorých tie predpoklady pochádzajú, zoradené voľne podľa toho, o koľko sa o ne súčasná výskumná literatúra opiera, a stručne hovorí, na čo je každý z nich dobrý. Rozdiely medzi tromi označeniami sú reálne, ale menšie, a sú zhrnuté skôr na konci, než by boli predmetom stránky. Prakticky záleží na tom, na ktorej šošovke tvrdenie stojí a či tá šošovka to tvrdenie dokáže podporiť.

## Teórie učenia, ktoré literatúra uplatňuje

Tieto vysvetľujú mechanizmy: pomenúvajú časti, ktoré prácu robia, a predpovedajú, čo nasleduje, keď sa tie časti zmenia. V literatúre o AI sa väčšinou preberajú z psychológie a [[learning-sciences|vied o učení]] a používajú sa ako interpretačné rámce okolo nového nástroja.

- **[[learning-theories|Teórie učenia (zastrešujúce)]]** — rodina ako celok vrátane klasických pólov [[behaviorism|behaviorizmu]] a [[constructivist|konštruktivizmu]] a medzery „konštruktivizmus v názve, behaviorizmus v praxi", ktorá sa opakuje v implementáciách AI. Konektivizmus a teória kognitívnej záťaže sú tu tiež pokryté.
- **[[constructivist|Konštruktivizmus]]** — učenie ako aktívna konštrukcia vedomostí. Podopiera [[project-based-learning|projektovú]] prácu, dialógové [[intelligent-tutoring|AI doučovanie]] a kritiku, že systémy drilu a spätnej väzby porušujú vlastnú deklarovanú pedagogiku.
- **[[sociocultural-learning|Sociokultúrna teória]]** — učenie sprostredkované nástrojmi a sociálnou interakciou, a preto sa AI teoretizuje ako mediačný artefakt, nie ako obyčajná pomôcka.
- **[[mindset|Nastavenie mysle]] a [[belonging|spolupatričnosť]]** — dve presvedčenia o sebe, ktoré vysvetľujú vytrvalosť: či sa schopnosť považuje za rozvíjateľnú a či sa študent počíta za člena skupiny, ktorej vedomosti sa ponúkajú. Ani jedno nie je vlastnosťou nástroja, takže obe platia bez ohľadu na používanú technológiu.
- **[[activity-theory-aied|Teória činnosti]]** — berie celý systém činnosti vrátane protirečení ako jednotku analýzy. Bežná v štúdiách AI orientovaných na učiteľov, kde je zaujímavým zistením zvyčajne napätie medzi nástrojmi, pravidlami a komunitou.
- **[[situated-learning|Situované učenie]]** a **[[embodied-learning|telové učenie]]** — učenie ako viazané na kontext a na telo, protiváha k pokladaniu AI za čisto jazykové médium.
- **[[distributed-cognition|Distribuované poznávanie]]** — myslenie rozložené naprieč ľuďmi a artefaktmi, čo rámuje pomoc AI ako prerozdelenie kognitívnej práce, nie ako jej substitúciu.
- **[[community-of-inquiry|Komunita skúmania]]** — sociálna, kognitívna a vyučovacia prítomnosť, ktoré robia online skúsenosť funkčnou; teória skúsenosti a zároveň dizajnový rámec.
- **[[self-determination-theory|Teória sebaurčenia]]** — autonómia, kompetencia a vzťahovosť ako motivačné predpoklady. Často je to vysvetlenie ponúkané vtedy, keď používanie AI zvyšuje angažovanosť bez zvyšovania učenia.
- **[[cognitive-psychology|Kognitivizmus]]** — spracovanie informácií, pracovná pamäť a divergencia medzi pocitom učenia a skutočným učením.
- **Teória sociálneho vnímania (vrelosť a kompetencia)** — prebratá zo sociálnej kognície a výskumu servisných robotov, rámuje, ako používatelia posudzujú dôveryhodnosť [[agentic-ai|AI agenta]]: vnímaná kompetencia priamo predikovala dôveryhodnosť spätnej väzby ChatGPT, kým vrelosť pôsobila len cez ľudskú [[empathy|empatiu]] (SEM, 230 študentov; [[chatgpt-feedback-credibility-perceived-learning|Pérez-López a spol. (2026)]]).
- **Štvrtá kategória afordancií bola navrhnutá, nie testovaná.** Pri kódovaní 24 štúdií proti trojdielnej schéme afordancií recenzenti zistili, že angažovanosť, bezpečnosť a sebaúčinnosť nezapadali do technologických, [[pedagogy|pedagogických]] ani sociálnych kategórií, a navrhli emocionálne afordancie zakotvené v Bandurovom recipročnom determinizme ([[genai-chatbots-language-learning-affordances-review-2026|Lopez a Arabadzhy (2026)]]).

## Modely študenta a procesu učenia

- **[[self-regulated-learning|Samoregulované učenie]]** — plánovanie, monitorovanie a hodnotenie vlastného učenia. Pracovný kôň konštruktov na otázku, či podpora AI zasahuje fázy, na ktorých záleží, alebo len vykonávanie.
- **[[metacognition|Metakognícia]]** — myslenie o vlastnom myslení a konštrukt najčastejšie menovaný vtedy, keď je AI obviňovaná, že myslí za študentov.
- **[[motivation|Motivácia]]** — prečo sa študenti angažujú, a konštrukt, ktorý v štúdiách AI oddeľuje angažovanosť od učenia.
- **[[self-efficacy|Sebaúčinnosť]]** — presvedčenie o vlastnej schopnosti, odlišné od kompetencie, a častý mediátor medzi používaním AI a výsledkami.
- **[[agency|Agentúra]]** — kto riadi prácu: konštrukt za napätím kontroly verzus autonómie v odbore a za mechanizmom delegovanej agentúry v najnovšej teórii.
- **[[desirable-difficulties|Žiaduce ťažkosti]]**, **[[retrieval-spacing-interleaving|vybavovanie, rozloženie a prelínanie]]** a **[[refutation-text|vyvracajúci text]]** — zistenia, ktoré robia trenie pedagogicky hodnotným, uplatnené na rozhodnutia o tom, koľko má AI robiť.
- **[[transfer-of-learning|Transfer učenia]]** — či schopnosť pretrvá, keď sa podpora stiahne, čo nedávna teória pokladá za kritérium oddeľujúce učenie od pomoci, a nie za jeden výsledok medzi viacerými.

## Rámce výučby, integrácie a osvojenia

- **[[tpack|TPACK]]** — vedomosti učiteľa, ktoré spájajú technológiu, pedagogiku a obsah; predvolený rámec pre štúdie AI orientované na učiteľov.
- **[[bloom-taxonomy|Taxonómia Blooma]]** — spoločná slovná zásoba pre kognitívnu náročnosť úloh, používaná na kódovanie aj na ich poradie; v AI vo vzdelávaní sa stala rovnako meracím problémom ako dizajnovým.
- **[[technology-acceptance-model|Modely osvojenia]]** — zámer ako funkcia vnímanej užitočnosti a ľahkosti používania. Používajú sa dosť široko na to, aby bola závislosť odboru na zámere namiesto správania trvalou kritikou. [[theory-of-planned-behavior|Teória plánovaného správania]] je druhou polovicou tejto rodiny: zachováva sociálne očakávanie, ktoré modely osvojenia opúšťajú, a vysvetľuje medzery medzi zámerom a správaním, ktoré samotná vnímaná užitočnosť vysvetliť nedokáže.
- **Model potvrdenia očakávaní (ECM)** — spokojnosť ako potvrdenie predchádzajúcich očakávaní, pričom výsledkom je pokračovanie, nie počiatočné osvojenie. V jednosemesačnom piloti z sociológie s 24 [[undergraduate-education|bakalármi]] hodnotilo 87 % Copilota ako dobrého alebo vynikajúceho a 91 % by ho odporučilo, no len 57 % malo v úmysle ho naďalej používať ([[wells-genai-research-assistant-sociology-2026|Wells, 2026]]). Medzera je podstatou modelu: spokojný používateľ sa môže stále rozhodnúť nevrátiť sa, takže spokojnosť a pokračovanie treba merať oddelene.
- **[[icap-framework|ICAP]]** — zoraďuje angažovanosť na pasívnu, aktívnu, konštruktívnu, interaktívnu; užitočný na otázku, aký mód [[student-ai-interaction|interakcia s AI]] skutočne umožňuje.
- **[[samr-model|SAMR]]** — od substitúcie po redefiníciu. Populárny ako príbeh zrelosti, slabý ako merací nástroj.
- **[[universal-design-for-learning|Univerzálny dizajn pre učenie]]**, **[[inclusive-learning|inkluzívne učenie]]** a **[[accessibility|prístupnosť]]** — dizajnové rámce pre to, komu sa dostáva, a tie najčastejšie uvádzané v práci o postihnutí a [[equity-in-ai-education|rovnosti]].
- **[[learning-design|Návrh učenia]]**, **[[curriculum-design|návrh kurikula]]** a **[[design-thinking|dizajnové myslenie]]** — ako sa úlohy, sekvencie a programy štruktúrujú predtým, než sa vyberie akýkoľvek nástroj.
- **[[change-management|Riadenie zmien]]** — či sa systém vôbec osvojí, čo je zvyčajne inštitucionálna, nie pedagogická otázka.

## Meranie a výpočtové modely

- **[[item-response-theory|Teória odpovede na položku]]** — odhad položky a schopnosti a model, ktorý robí čísla testu interpretovateľnými.
- **[[educational-measurement|Vzdelávacie meranie]]** — krajina nástrojov vrátane meraní postavených špecificky pre [[ai-literacy|AI gramotnosť]].
- **[[assessment-validity|Platnosť]]** — či nástroj meria konštrukt, ktorý tvrdí, čo rozhoduje o tom, či hlásený výsledok podporuje teoretické tvrdenie, ktoré je k nemu pripojené.
- **[[self-report-measures|Samozapísané merania]]** — dominantný a najkrehkejší zdroj dôkazov v tejto literatúre; viacero vyššie uvedených konštruktov sa podľa všetkého výrazne rozchádza medzi samozapísaním a výkonom.
- **[[knowledge-tracing|Sledovanie vedomostí]]** a **[[student-modeling|modelovanie študenta]]** — odhad stavu študenta v čase z interakčných dát.
- **[[cognitive-diagnosis|Kognitívna diagnostika]]** — pripisovanie výkonu konkrétnym zložkám zručnosti, modelový náprotivok diagnostickej výučby.
- **[[benchmark|Benchmarky]]**, **[[ai-ed-evaluation|hodnotenie AI vo vzdelávaní]]** a **[[psychometrically-aware-ai|psychometrické uvedomenie v dizajne AI]]** — ako sa systémy a intervencie skórujú, porovnávajú a auditujú.
- **[[design-based-research|Výskum založený na dizajne]]** — metóda, ktorá generuje teóriu z navrhnutých intervencií namiesto jej testovania vopred.

## Teórie vytvorené pre éru AI

Štyri návrhy vo vedomostnej báze teóriu budujú, namiesto toho aby si ju požičiavali. Sú to stránky článkov, nie konceptové uzly, pretože každý z nich je jediný argument:

- **[[generativism-learning-theory|Generativizmus]]** — nová teória učenia argumentujúca, že klasické štyri vykazujú významné konceptuálne obmedzenia, ako sa [[generative-ai|generatívna AI]] rozširuje.
- **[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|Epistemická spoluagentúra]]** — model toho, ako študenti a systémy AI spoločne produkujú poznanie a porozumenie.
- **[[absent-cognitive-baseline-2026|Chýbajúca kognitívna základňa]]** — teoretizuje, prečo študenti vyrastení s AI preceňujú svoje vlastné učenie, keď AI nafukuje výkon.
- **[[yan-agentivism-learning-theory-ai-2026|Agentivizmus]]** — stredodosahová teória pomenúvajúca štyri mechanizmy (delegovaná agentúra, epistemické monitorovanie a overovanie, rekonštruktívna internalizácia a transfer pri zníženej podpore) a uvádzajúca šesť testovateľných tvrdení.

## Ako rozlíšiť tri označenia

Slová sa v literatúre používajú voľne a rozdiel si zaslúži jeden odsek, nie celú stránku:

- **Teória vysvetľuje mechanizmus** a predpovedá, čo sa stane, keď sa jej časti zmenia. Môže zlyhať, a preto štúdie, ktoré ju testujú, môžu hlásiť veľkosti efektu.
- **Rámec organizuje alebo predpisuje.** Pomenúva zložky, na ktoré treba dávať pozor, zvyčajne bez predpovedania veľkostí, a nemožno ho falzifikovať.
- **Model je formálna reprezentácia**, najčastejšie merania alebo stavu študenta. Dá sa fittovať, porovnávať a ukázať ako nesprávny spôsobom, aký rámec nedokáže.
- **Označenia sa prekrývajú.** [[community-of-inquiry|Komunita skúmania]] je teória a dizajnový rámec zároveň; [[activity-theory-aied|teória činnosti]] je vysvetľujúca a analytická. Berte označenie ako stopu o tom, čo zdroj tvrdí, nie ako zatrieďovaciu kategóriu.

## Súvisiace vrstvy

Dve susedné stránky sú zámerne o niečom inom. [[philosophy-of-ai-in-education|Filozofia AI vo vzdelávaní]] kladie normatívne a konceptuálne otázky — *na čo* je vzdelávanie, či stroj dokáže učiť — a nepredpovedá veľkosti efektu; štúdia môže byť filozoficky naivná a teoreticky správna, alebo naopak. [[theory-development-aied|Vývoj teórie]] je metačinnosťou budovania, preberania a revidovania teórie vrátane trvalej kritiky, že veľká časť práce [[ai-education|AIED]] uplatňuje existujúcu teóriu namiesto jej testovania. Táto stránka je inventárom; vývoj teórie je o produkovaní a revidovaní inventára. [[learning-environments-as-systems|učebné prostredia ako systémy]] je tretí sused. Nie je to teória učenia a nepredpovedá veľkosti efektu, ale postoj k jednotke analýzy: učebné prostredie je viacúrovňový systém, ktorého časti spolu interagujú, takže úroveň, ktorú štúdia merá, je teoretické rozhodnutie, nie pohodlie výberu vzorky.

## Výber šošovky, keď je otázka praktická

- **Učitelia** začínajúci od problému môžu postupovať spätne: ak sa študenti neangažujú, [[icap-framework|ICAP]] a [[self-determination-theory|SDT]] pomenúvajú odlišné príčiny a navrhujú odlišné riešenia; ak je otázkou, či nástroj vôbec osvojiť, [[technology-acceptance-model|modely osvojenia]] a [[samr-model|SAMR]] sa naň pýtajú odlišné veci.
- **Návrhári učenia** získajú najviac z dizajnových rámcov — [[universal-design-for-learning|UDL]], [[learning-design|návrhu učenia]] a [[scaffolding|podporného lešenia]] — v spojení s teóriou, ktorá predpovedá, čo sa stane, keď sa lešenie odstráni.
- **Výskumníci** by mali uviesť, ktorý uzol štúdia tvrdí a či ho dizajn dokáže skutočne testovať; meracie modely ([[item-response-theory|IRT]], [[assessment-validity|platnosť]], [[self-report-measures|samozapísané merania]]) rozhodujú, či hlásený výsledok podporuje to tvrdenie.
- **Administrátori** sa s týmito rámcami stretávajú ako s otázkami osvojenia a zmien, kde sa fázový model často používa ako príbeh zrelosti, nie ako nástroj.

## Čo rámce nedokážu

Rámce nie sú dôkaz. Zvyčajne sa preberajú z kontextov pred LLM a lokalizuje ich ten, kto ich uplatňuje, môžu fungovať ako branding a fázové modely pozývajú osvojenie na zaškrtávanie, ktoré hlási pohyb cez úrovne, a nie učenie. Tvrdenia stojace na rámci by sa mali čítať popri [[limitations-in-aied-research|prierezových obmedzeniach odboru]], [[assessment-validity|platnosti]] toho, čo výsledok meralo, a známych limitoch [[self-report-measures|samozapísania]].

Zosúladenie mechanizmu s teóriou však môže byť rozhodujúce: tematická syntéza 55 štúdií [[game-based-learning|učenia založeného na hrách]] podporovaného AI zistila, že účinnosť závisela od toho, či mechanizmus AI uplatňoval pedagogiku, ktorej mal slúžiť, a nie od algoritmickej sofistikovanosti ([[ai-game-based-learning-systematic-review-2026|Kaşarcı a Yurt (2026)]]).

Kritický integratívny prehľad triedi spôsoby, akými vzdelávacie rámce vstrebávajú AI, do piatich módov: aplikácia, kontextová špecifikácia, rozšírenie konštruktu, relačná rekonfigurácia a syntéza špecifická pre AI [[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas a Kotsis]]. Podpora slabne, ako tvrdenie rastie. Prvé dva stoja na demonštráciách a redefiníciách, rozšírenie na vývoji škál a expertnom konsenze a posledné dva len na argumente.

## Časté mylné predstavy

**„Uplatniť prevzatú teóriu na nástroj AI je používanie teórie."** Veľká časť tohto odboru uplatňuje prevzatú teóriu namiesto jej testovania a rozdiel je v tom, či rámec urobil predpoveď, ktorá mohla zlyhať. Keď štúdia hlási zisk pod hlavičkou rámca a nezaväzuje sa k žiadnej falzifikovateľnej predpovedi, o rámci sa nič nedozvedelo — výsledok zlučiteľný s každou teóriou v katalógu je dôkazom pre žiadnu z nich.

**„Hodnota rámca je v tom, ako dobre opisuje systém, ktorý ste už postavili."** To je post hoc označkovanie. Taxonómia, ktorá pojme akýkoľvek dizajn, nemá rozlišovaciu silu, a preto by sa opisné rámce mali posudzovať podľa toho, čo vylučujú. Hodnotiaca otázka nie je „zapadá môj systém do tohto?", ale „aký druh systému by tento rámec označil za nesprávny?"

**„Teórie učenia, modely študenta a rámce osvojenia sú zameniteľné šošovky."** Odpovedajú na odlišné otázky — ako sa učenie deje, aký je stav študenta a prečo sa prax šíri — a ich typy dôkazov sa podľa toho líšia. Výber nesprávnej vrstvy produkuje štúdiu, ktorá meria správnu premennú proti nesprávnej predpovedi, čo sa číta ako nulový výsledok, hoci ide o kategorickú chybu.

**„Viac rámcov znamená zrelší odbor."** Rámce vytvorené pre éru AI sa hromadia rýchlejšie, než sa testujú, a hromadenie bez falzifikácie je symptóm, nie pokrok. Zrelosť sa ukazuje v tom, že sa súperiace predpovede vyriešia, nie v raste slovnej zásoby.
