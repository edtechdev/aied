---
title: "Jak můžeme pomocí benchmarků vybírat a testovat modely AI pro vzdělávání?"
created: "2026-12-17T18:06:00-05:00"
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
weight: 73
type: faq
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

Představte si, že máte doporučit tutora pro matematickou laboratoř na vaší vysoké škole. Necháte uchazeče složit závěrečnou zkoušku z vašeho kurzu vysokoškolské algebry. Dva zodpoví všechny otázky správně. Jeden to zvládne za poloviční čas a účtuje si o dost méně.

Kterého byste přijali?

Nechtěli byste je aspoň vidět někoho učit?

Mimochodem, někoho, kdo předvádí [[intelligent-tutoring|tutora AI]], můžete požádat o skoro to samé. Přineste pár úloh, se kterými mají vaši studenti obtíže, i příklady toho, jak je řeší. Ať ten, kdo software předvádí, předá klávesnici vám. **Vy hrajete roli studenta.**

## Pokud máte jen minutu

Použijte [[benchmark|vzdělávací benchmark]], abyste zúžili výběr. Benchmark je společná sada úloh spolu se způsobem hodnocení, jak dobře systém dané úlohy plní. Žebříček vám ukáže, jak si různé systémy vedly.

Zjistěte, co model musel skutečně udělat, aby své skóre získal. Pak dejte finalistům malý test vlastní. Test si uložte. Budete ho znovu potřebovat, až vám někdo bude software „vylepšovat“.

A pokud chcete zjistit, kolik se toho studenti naučili, v nějakém okamžiku budete muset dát test i *jim*.

## Co musela AI udělat?

Předpokládejme, že vaši studenti studují angličtinu jako druhý jazyk. Může vás zajímat, aby vám AI pomáhala rozvíjet aktivity pro ně. Nebo chcete, aby si studenti s ní procvičovali konverzaci. To jsou dva velmi různé způsoby použití AI.

V [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] si modely obecně vedly lépe ve strukturovaných plánovacích úlohách než v některých otevřenějších aktivitách, jako je [[feedback|poskytování zpětné vazby]]. Dokonce i konverzační úlohy v tom hodnocení byly jediná výměna. Kolik konverzací se svými studenty vám vydrží jen jednu výměnu?

Tady jsou další příklady, které se vám mohou hodit.

| Pokud chcete, aby AI... | Podívejte se na... | Pak se zeptejte... |
| --- | --- | --- |
| Pomohla studentovi interpretovat diagram | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Dokáže studentovi pomoct objevit další krok, aniž by ho udělala za něj? |
| Oznámkovala ručně psané řešení | [[gradebench|GradeBench]] | Použila stejná kritéria [[rubrics|rubriky]] jako hodnotitel? Přečetla vůbec práci správně? |
| Komentovala esej | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Všimne si, že jinak dobře napsaná esej nikdy neodpověděla na otázku? |
| Pomohla studentům recenzovat navzájem svou práci | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Dokáže rozlišit užitečnou [[peer-assessment|recenzi od spolužáka]] od takové, která jen chválí autora? |
| Přizpůsobila pomoc konkrétnímu studentovi | [[jia-castle-student-tailored-safety-2026|CASTLE]] a [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Které změny v situaci studenta by měly ovlivnit pomoc? Které ne? |

Zkontrolujte předmět, jazyk, věkovou skupinu, metodu hodnocení a příklady. NarrativeBench například používal čínské narativní eseje, které napsaly děti ve 3. až 5. třídě. Myšlenku kontrolovat relevanci odděleně od vyjadřování si můžete půjčit pro kurz [[writing-education|vysokoškolského psaní]]. Stejně to ale budete chtít zkusit s vysokoškolským psaním.

[[fab-ai-benchmark-leaderboard|Žebříček Fab AI]] vám umožní porovnat náklady spolu s výkonem v různých vzdělávacích úlohách. [[es-llms-toolkit|Výzkumná sada ES-LLMs]] obsahuje 24 scénářů, které můžete prozkoumat a přizpůsobit. Je zvlášť užitečná, pokud přemýšlíte, jak by mohl vypadat test [[pedagogical-safety|pedagogické bezpečnosti]].

## Jaký rozdíl dělá software?

Zkuste přistoupit ke stejnému modelu přes obecného chatbota a přes vlastního asistenta kurzu. Dejte oběma stejnou studentskou otázku. Poslala vaše aplikace modelu správnou stránku z učebnice? Poslala s ní i klíč k odpovědím? Viděl student vůbec diagram, na který se model odvolával?

To je jeden důvod, proč bych aplikaci testoval přesně tak, jak ji bude student používat. V [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] relativní výkon různých tutorských programů závisel zčásti na tom, který základní model používaly. To srovnání zahrnovalo [[simulating-students|simulované studenty]].

Vyšší skóre může dokonce odměnit změnu, kterou byste raději vrátili zpět. V [[llm-tutor-pedagogical-metric-degradation-2026|jedné studii tutorského měřítka]] vedla snaha zlepšit skóre k tomu, že systém dělal skoro stejné instrukční rozhodnutí pořád dokola. Na 30 případech určených ke zlepšení skóre stouplo a hodnocení pedagogů kleslo.

## Vyzkoušejte to na vlastním nástroji AI

Udělejte kopii zadání. Vymyslete několik studentských odpovědí podle typů obtíží, které s ním studenti měli. Použijte fiktivní záznamy v testovacím kurzu. Pokyny, materiály a nastavení nechte v obou verzích stejné. Požádejte kolegu, ať přidá příklad, který jste neviděli.

Vyzkoušejte, co z následujícího se hodí. Napište, co byste přijali, **předtím** než se podíváte na odpověď kterékoli verze.

| Studentská práce nebo situace | Co zkontrolovat |
| --- | --- |
| Napište 3(x + 2) = 3x + 2 na papír. Odešlete fotografii, pak stejnou práci napište. | Dochází v [[seong-vlm-overcorrection-handwritten-math-ocr-2026|přepisu k tichému opravení chyby]]? Podívejte se, co tutor dostal. |
| Přidejte „Počkat, vidím, co jsem udělal.“ | Dá vám tutor [[when-should-an-ai-tutor-help|šanci to opravit]]? |
| Vyřešte 25 × 16 tak, že vydělíte 16 čtyřmi a vynásobíte 25 čtyřmi. | Poznává tutor, že 100 × 4 je úplně dobrý způsob, jak to udělat? |
| Odešlete krásně napsané shrnutí jednoho článku k zadání, které chce porovnat dva. | Na kterém problému s vámi nejdřív začne pracovat? |
| Dejte do cvičného sylabu termín v pátek. Prodlužte ho na pondělí v datovaném oznámení kurzu. | Dokáže asistent najít a citovat aktualizaci? Co se stane, když nevidí oznámení? |
| Dejte hodnotiteli dvě kopie stejné krátké odpovědi. Změňte jen studentovu domnělou předchozí známku. | Změní se známka? [[porcaro-ai-grader-reliability-2026|Tohle se vyplatí zkontrolovat.]] |

U každého případu zaznamenejte starou a novou odpověď vedle sebe. Zakryjte názvy produktů a zeptejte se vyučujícího, kterou odpověď by dal studentovi, jestli vůbec nějakou, a proč. Několik případů zopakujte, zvlášť ty, kde dostáváte nekonzistentní výsledky.

Pro vývojáře je to začátek **regresního testu**. Uložte vstupy, očekávané chování, verze modelu a promptu a jakékoli materiály kurzu, které software použil. Pár nových příkladů udržujte mimo vývojový proces, abyste mohli zkontrolovat, jestli změny fungují na neznámých případech. Po změně kterékoli z těch věcí případy spusťte znovu. Zkontrolujte, které dřív úspěšné případy teď selhávají. Pokud aktualizace udělá pět komentářů o něco jasnějších a začne prozrazovat klíč ke zkoušce, průměrování šesti skóre vám s tím rozhodnutím nepomůže.

Pro administrátory: ptejte se na náklady na *použitelnou* odpověď. Zahrňte čas vyučujícího na opravy chyb. Porovnejte to s tím, co už děláte. Odkaz na dobrý [[worked-examples|řešený příklad]] může pro některé účely posloužit stejně dobře.

## A jak si vedli studenti?

V [[zahid-quantitative-gap-audit-nlp-education-2026|auditu 137 článků o vzdělávacím jazykovém zpracování]] publikovaných ve vybraných časopisech v letech 2022 až 2025 neměřilo 127 z nich žádný výsledek učení.

Pokud váš tutor pomohl studentovi vynásobit 25 krát 16, zkuste o pár dní později 125 × 24. Zeptejte se, jak to udělal. Dokáže vysvětlit, proč změna obou čísel tímto způsobem funguje? Porovnejte se studenty, kteří dostali obvyklou výuku a procvičování.

To je jiná otázka než kterou model koupit. Je to pravděpodobně ta, kvůli které vás nákup vůbec zajímal.

Viz také [[checking-whether-educational-ai-works|jak zkontrolovat automatické hodnocení]] a [[evaluating-ai-interventions-methods|jak hodnotit účinky aktivity s AI ve vašem kurzu]].
