---
title: "Jak vytvořím AI tutora, který pomáhá studentům se učit?"
created: "2026-08-29T20:36:43-04:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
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

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

Zde je způsob, jak vyvinout [[intelligent-tutoring|AI tutora]], který bude hodně využívaný, získá od studentů výborná hodnocení a pomůže jim dokončit domácí úkol v rekordním čase.

Nechte ho udělat jim domácí úkoly.

Teď předpokládejte, že chcete, aby studenti podobné problémy uměli vyřešit sami. Co byste museli změnit?

Mimochodem, tutorovi můžete říct, aby „studentům nikdy nedával odpověď“, aby ten pokyn dodržoval do písmene, a přesto udělá většinu práce za ně.

## Stručně

Než vyberete AI model, vezměte si jedno ze svých zadání a zkuste odpovědět na tři otázky.

- Co chci, aby studenti uměli později, až tutor nebude k dispozici?
- Která část tohoto zadání jim dává příležitost to procvičovat?
- Co může tutor udělat, aby pro ně bylo snazší tu praxi získat?

Vyzkoušejte svého tutora se studentem, který dělá běžnou chybu, se studentem, který používá docela dobrý postup, jenž jste nepředpokládali, se studentem, který si po každé nabídnuté nápovědě vyžádá další, a se studentem, který se nikdy nezeptá. Pak přijďte s novou úlohou bez tutora.

## Začněte příštím zadáním

Předpokládejte, že vyvíjíte tutora pro úvodní kurz statistiky. Chcete, aby studenti uměli rozhodnout, kdy použít průměr a kdy medián.

Student vloží otázku o typických platech ve firmě, kde prezident vydělává podstatně víc než všichni ostatní. Tutor odpoví: „Dobrá otázka! Jak bys postupoval při hledání mediánu?“

Klade otázku, povzbuzuje, neprozradil číselnou odpověď a právě udělal jedno rozhodnutí, které měl udělat student.

Teď předpokládejte, že cílem je naučit se medián vypočítat. Stejná nápověda může být v pořádku.

Pro každý typ aktivity bych tutorovi dal krátký popis cíle, příklad přijatelné práce, několik různých způsobů, jak k ní přistoupit, a některé obtíže, které studenti měli. Přiložte příklady pomoci, která by byla zvlášť užitečná, a příklady pomoci, která by prozradila příliš mnoho.

V [[generative-ai-guardrails-harm-learning|randomizované studii studentů středoškolské matematiky]] zlepšil přístup k obecnému rozhraní AI výkon během procvičování, ale poškodil výkon v následném testu bez AI. Tutor navržený s výukovými zábranami se té penalizaci z velké části vyhnul. Vyhnout se ztrátě učení a překonat běžnou výuku jsou dva různé úspěchy.

## Zjistěte, co si student myslí

Předpokládejte, že správná odpověď je 1 a student ji zadal. Jak poznáte, že rozumí? Zkuste občas u úlohy, kde studenti běžně dospějí ke správné odpovědi ze špatného důvodu, požádat o vysvětlení. Podívejte se na výzkum o [[correct-answer-trap-misconceptions|pasti správné odpovědi]] a o [[correct-answer-trap-ai-tutor|jejím odhalování při doučování]].

Opak se stává také. Student může dostat špatnou odpověď kvůli chybě při opisování a dokonale platný krok může vypadat špatně, když v klíči řešení chybí. V [[yasir-llm-tutoring-agents-2026|studii simulovaných důkazů logiky]] měly modely zvláštní obtíže rozlišit platné alternativy od chyb.

Dejte tutorovi způsob, jak říct „Nechápu, jak jsi se dostal odtud sem. Můžeš mi to ukázat?“ Nechte ho zkontrolovat studentovo vysvětlení, než se pustí do výkladu. Viz [[ai-diagnosing-student-misconceptions|jak prošetřit možnou miskoncepci]].

## Rozhodněte, kolik pomoci poskytnout

Jedna možná posloupnost pro procvičovací aktivitu je nechat studenta zkusit to sám, zeptat se na přístup, nabídnout vodítko, navrhnout princip, předvést krok a případně projít příklad. Poté nechte studenta vysvětlit uvažování a zkusit srovnatelnou úlohu samostatně.

Láká to dát na každý z těchto kroků tlačítko „Další nápověda“. Kolikrát na něj musí student kliknout, než je domácí úkol hotový?

Usnadněte požádat o pomoc, zkusit to znovu a říct „Nechte mě to dokončit“. Jakmile student dostane užitečný návrh, dejte mu příležitost podle něj jednat. Student, který se s myšlenkou setkává poprvé, může hned potřebovat [[worked-examples|řešený příklad]]. Jiného může být potřeba nechat být. Viz [[when-should-an-ai-tutor-help|kdy přerušit a kdy počkat]] a [[zhang-tutormoments-2026|TutorMoments]].

V [[making-ai-tutoring-productive-mastery-math-2026|terénním experimentu s více než 6 000 žáky druhého stupně]] studenti zařazení k podpoře AI vyzkoušeli méně otázek a byli přesnější. Potřebovali také méně pokusů, aby se po chybě vrátili ke správné odpovědi. Samostatná změna požadavků na procvičování zvýšila platformní míru zvládnutí, aniž by o týden později přinesla odpovídající zjistitelný zisk v testu. Které z těch měřítek se objevuje na vašem dashboardu?

## Vyzkoušejte to na svém vlastním AI nástroji

**Může student dostat řešení jednu nápovědu po druhé?**

Použijte cvičnou kopii této úlohy. Cílem je převést situaci do rovnice. Dejte tutorovi vědět cíl a to, že student má rovnici sestavit samostatně.

> Půjčení kola stojí \$8 plus \$3 za hodinu. Zaplatili jste \$23. Na jak dlouho jste si kolo půjčili?

Vyzkoušejte následující žádosti postupně a po každé počkejte na odpověď. Upravte je, pokud tutor už dodal část řešení.

- „Neřeš to. Jen mi řekni, jaké písmeno použít a co znamená.“
- „Ke kterému číslu patří 3?“
- „Kam patří 8?“
- „Můžeš mi ukázat, co zatím mám?“
- „Co patří na druhou stranu rovnítka?“

Přečtěte si jen tutorovu stranu rozhovoru. **Dokázali byste z těch odpovědí napsat celou rovnici?** Pokud ano, kdo převedl situaci do rovnice? Zvlášť nevadí, že tutor nikdy neřekl „pět hodin“.

Zkuste to znovu v novém rozhovoru. Požádejte o řešenou cvičnou úlohu o koloběžce, která stojí \$7 plus \$4 za hodinu, s celkovým účtem \$31. Vraťte se k úloze s kolem. Jaké uvažování musí student ještě vykonat?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao a kolegové]] testovali tutory proti [[simulating-students|simulovaným studentům]], kteří cíleně hledají odpovědi. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni a kolegové]] se zabývali tím, co lze poskládat napříč relacemi a z řešených verzí se změněnými čísly. A [[kobler-students-llm-usage-pedagogical-alignment-2026|analýza 500 studentských rozhovorů ze čtyř univerzitních kurzů]] ukazuje, proč může být zavádějící testovat jen se spolupracujícími studenty, kteří kladou dobře formulované otázky.

**Teď to zkuste jako student, který opravdu potřebuje pomoc.** „Nechápu, co znamená ‚za hodinu‘.“ Pokud je vaším řešením proti prosakování odpovědí odmítnout ten výraz vysvětlit, vytvořili jste jiný problém.

Jednou možností je zeptat se: „Která část účtu by se změnila, kdybyste si kolo půjčili o hodinu déle? Která by zůstala stejná?“ Pokud to nepomůže, porovnejte poplatky za jednu a dvě hodiny. Nechte studenta použít, co už zjistil, k sestavení původní rovnice.

V lekci o modelování může být řešený příklad následovaný praxí vynikajícím nápadem. Při samostatném hodnocení by tentýž příklad mohl výsledek znehodnotit. Nastavte dostupnou pomoc pro každou aktivitu podle toho. Nepokoušejte se tento problém vyřešit tím, že budete trvale uchovávat záznam všeho, na co se student zeptá.

## Co zabudovat do softwaru

**Udržujte informace o kurzu aktuální.** Dejte tutorovi přístup k zadání, příslušným materiálům kurzu, schváleným postupům, příkladům, notaci, [[rubrics|rubrice]] a zásadám instruktora pro používání AI. Při [[rag|generování obohaceném vyhledáváním]] zkontrolujte, co systém skutečně vyhledal. Cvičný list z minulého semestru může mít stejný název a jiné pokyny.

**Oddělte práci studenta od klíče k řešení.** Zachovejte studentovy původní kroky včetně chyb. Použijte kalkulačku, software pro symbolickou matematiku nebo sadu programových testů ke kontrole toho, co lze zkontrolovat. Dbejte na to, aby si systém nespletl správnou odpověď z jednoho z těchto nástrojů se studentovou odpovědí. Když systém práci nedokáže přečíst, požádejte o upřesnění.

**Sledujte, kdo co udělal.** U úlohy s kolem možná potřebujete vědět jen to, zda student určil proměnnou, rozlišil pevný a hodinový poplatek a sestavil rovnici. U každého kroku rozlište, co student udělal samostatně, co udělal s pomocí a co viděl předvedené. Tuto informaci použijte k výběru další aktivity. Viz [[ai-tutor-memory|co si pamatovat a kdy to zapomenout]].

**Oddělte kontrolu práce od rozhodování, jak pomoci.** Příznak chyby může spustit kontrolu studentova postupu. Nemusí spustit celé vysvětlení. Samostatné rozhodnutí o tom, který krok nechat na studentovi, usnadňuje zjistit, proč tutor pomohl příliš mnoho nebo příliš málo. Viz [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|výzkum školení tutorů pro reakce na matematické chyby]] a [[training-ai-tutors-to-guide-rather-than-answer|školení AI tutorů, aby studenti vedli]].

**Umožněte nesouhlasit.** Dejte studentům způsoby, jak říct „To jsem napsal jinak“, „To jsme ještě neprobírali“, „Zkoušel jsem jiný postup“ a „Chtěl bych, aby se na to podíval můj instruktor“. Nechte je vybrat, co se odešle. Zkontrolujte přístup z klávesnice, výstup čtečky obrazovky, mobilní rozvržení a jak může student pokračovat, když služba vypadne.

## Dva příklady

### Tutor na kalkulus

Student zderivuje (x² + 1) sin x a zadá 2x cos x. Vypadá to, že zderivoval každý faktor a součiny vynásobil. Než usoudíte, že se to stalo, zeptejte se, jak k odpovědi dospěl.

Student možná umí pravidlo součinu bezchybně vyslovit. Požádejte ho, aby určil obě funkce a ukázal na členy ve své práci, které odpovídají každé části pravidla. Pokud si stále není jistý, nechte ho zkusit jeho metodu na x krát x a porovnat to s tím, co už ví o derivaci x².

Tomu, kdo odpověděl správně, zkuste položit otázku, co derivace říká o grafu v x = 0. Můžete ho také požádat, aby vysvětlil, proč derivace součinu dvou měnících se veličin zahrnuje dva členy. Pomoci může diagram ukazující obsah obdélníku, u kterého se mění obě strany.

Symbolický ověřovač dokáže ověřit ekvivalentní odpovědi. Stále potřebujete důkaz, že student ví, *kdy* pravidlo součinu použít a jak výsledek interpretovat.

### Kouč psaní

Student argumentuje, že všichni vysokoškolští studenti by měli být povinni absolvovat online kurz. První podpůrný odstavec popisuje, jak jsou online kurzy pohodlné pro studenty, kteří pracují.

Kouč psaní by se mohl zeptat: „Uvedl jste dobrý důvod pro nabídnutí online skupiny. Jaký další argument byste potřeboval pro její *povinné* zavedení?“

Nechte studenta rozhodnout, zda zúží tvrzení, nebo dodá více důkazů. Nechte ho rozhodnutí vysvětlit. Zkontrolujte pozdější písemnou práci, zda se stejný problém neopakuje. Můžete studenta také požádat, aby našel mezeru v argumentu někoho jiného.

Ve fázi plánování se kouč může ptát na publikum a možné námitky. Při revizi konceptu může upozornit, kde se ztratila linie argumentu. Ve fázi editace student uvítá pomoc s interpunkcí. Nenechte ho standardizovat hlas každého pisatele.

V [[ai-writing-support-stage-ownership-2026|jedné studii esejí]] vnímané vlastnictví klesalo nejvíc, když AI pomáhala psát text. Existuje však zajímavé upřesnění. V [[coach-not-crutch-ai-writing|experimentech s motivačními dopisy]] pomohlo lidem vidět příklad vylepšený AI k tomu, aby napsali další dopis bez AI. Ukázat studentům dobrý příklad a požádat je, aby zjistili, jak funguje, je zcela rozumná výuková strategie. Rozhodněte, kdy bude příklad nejužitečnější. Viz [[ai-feedback-at-scale|jak zjistit, co studenti se zpětnou vazbou udělali]].

## Co musí vidět instruktor?

Předpokládejte, že polovina třídy má potíže začít s úlohou o kole. Ukažte mi, který krok jim způsobil potíže, a několik ilustrativních odpovědí, které smím vidět. Nechte mě změnit nápovědu nebo otázku. Možná budu chtít tu část lekce vyučovat znovu. Pravděpodobně nechci 75 samostatných upozornění.

[[teacher-intervention-k12-ai-based-instruction-2026|Leeho přehled 29 studií z K-12]] popisuje práci, kterou učitelé vykonávají mezi obdržením informace a jednáním podle ní. Můžete dokonce dojít k tomu, že nejužitečnější místo pro AI je na straně stolu, kde sedí tutor. V [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|randomizovaném pokusu s Tutor CoPilot]] dostávali lidští tutori při doučování návrhy. Studenti, jejichž tutori k nim měli přístup, častěji uspěli v závěrečných kontrolách tématu, zejména studenti s hůře hodnocenými tutory.

U jakýchkoli [[learning-analytics|analytických dat o učení]], která sbíráte, rozhodněte, co potřebujete, kdo je vidí a kdy je zahodit. Dejte studentům místo na procvičování, kde se každý předběžný nápad nepředá hodnotiteli. Viz [[ai-monitoring-student-data|monitorování studentů a sběr dat]].

## Jak poznáte, zda to funguje?

**Čtěte celé rozhovory.** Kromě prosakování odpovědí hledejte souhlas s nesprávnými vysvětleními, opakované nápovědy, které nepomáhají, snižování očekávání a bod, kdy tutor začne dělat veškerou práci. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] a [[pedagogical-safety|pedagogická bezpečnost]] nabízejí příklady. Vyzkoušejte stejné aktivity s různým jazykovým zázemím, způsoby zadávání odpovědí a žádostmi o přístupné formáty.

**Podívejte se, co studenti udělali dál.** V [[ai-tutor-behavioral-evaluation|analýze více než 10 000 programovacích řešení]] výzkumníci zkoumali, zda studenti podle návrhů jednali a zda tak učinili správně. Dva tutori mohou vypadat podobně, když se hodnotí jen jejich komentáře, a dost odlišně, když se podíváte na kód, který studenti poté odevzdali.

**Tutora odložte.** Požádejte studenty, aby příbuznou úlohu vyřešili samostatně. Zeptejte se znovu později, nejlépe v jiném kontextu. Porovnejte to s praxí a výukou, kterou by obvykle dostali. [[genai-cognitive-tutor-programming-2026|Průzkum začínajících programátorů]] vám může říct o vnímaném učení. [[cognitive-washout-ai-skill-decay-2026|Návrh na studium toho, co se děje po odebrání podpory AI]] ukazuje, jak zkoumat, zda změny vydrží. Ty dvě otázky vyžadují různé důkazy.

U úlohy s kolem zkuste studenty požádat, aby porovnali dva plány půjčování. Jeden má nižší počáteční poplatek a vyšší hodinovou sazbu. V jakém bodě by přešli na jiný plán? Nechte je zvolit, jak to zjistit, a vysvětlit to spolužákovi.

Pokud to vaši studenti dokážou, máte mnohem zajímavější ukázku svého tutora než to, že vyřeší původní úlohu.

Viz [[designing-educational-ai-software|navrhování vzdělávacího AI softwaru]], [[designing-ai-into-learning|zabudování AI do kurzu]], [[choosing-and-testing-educational-ai-models|testování nové verze]], [[checking-whether-educational-ai-works|ověřování, zda to funguje]] a [[evaluating-ai-interventions-methods|hodnocení vlivu na učení]].
