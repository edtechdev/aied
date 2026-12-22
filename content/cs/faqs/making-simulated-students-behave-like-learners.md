---
title: "Jak přimět simulovaného žáka, aby se choval jako skutečný žák?"
created: "2026-10-02T08:36:18-04:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/making-simulated-students-behave-like-learners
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

Zkoušeli jste nechat AI hrát roli studenta, abyste si mohli procvičit výuku lekce nebo vyzkoušet [[intelligent-tutoring|AI tutora]], kterého vyvíjíte?

Je to příjemné, že? Student se objeví, odpoví na všechny vaše otázky, dává pozor na [[feedback|vaši zpětnou vazbu]] a po jedné obzvlášť dobré nápovědě řekne něco jako „Aha, vidím, co jsem udělal špatně. Díky za vysvětlení!“

Jak často se to stane ve vašich třídách?

Tady je něco jiného, co můžete zkusit. Dejte studentovi nápovědu, která naprosto nesouvisí s chybou, kterou udělal. Jak často dostanete stejnou reakci?

## Stručně

**Zjistěte, jaké chyby vaši simulovaní studenti nikdy nedělají, jaké dělají příliš často a co je přiměje změnit názor.**

Instruktor, který si procvičuje reakci na určitou obtíž, může potřebovat jen jeden uvěřitelný případ. Kdo testuje AI tutora, potřebuje rozmanité případy, zvláště takové, kde tutor pravděpodobně věci zhorší. Odhad, jak často se obtíž objeví ve vaší třídě, vyžaduje důkazy od studentů v té třídě.

## Kteří studenti chybí?

V [[llm-student-simulation-teacher-insights|rozhovorech s 12 učiteli]], kteří doučovali [[simulating-students|simulované studenty]], učitelé zmínili složitý jazyk, neobvyklou pozornost, málo emocí a náhlé, nevysvětlené skoky v porozumění. Simulace zastupovaly jen jeden ze čtyř vzorců interakce ve třídě, které výzkumníci identifikovali.

V [[llm-simulating-student-scientific-thinking-2026|další studii využívající 49 přírodovědných lekcí]] měly modely zvláštní obtíže vytvářet nápady vhodné pro mladší studenty. Požádejte učitele na základní škole, aby porovnal otázky, které simulátor klade, s otázkami, které učitel skutečně slýchá.

Můžete dostat překvapivě realistické výsledky a přesto mít tento problém. V [[simulating-students-java-programming-errors-llms|studii programování v Javě]] hodnotitelé považovali 164 z 196 odevzdání vygenerovaných AI za lidskou práci. Shoda mezi simulovanými a skutečnými chybami klesala s tím, jak byly úlohy těžší. Chtěli byste svého tutora na ladění testovat hlavně na úlohách, které mu jdou nejsnadněji?

## Jak přimějete model, který zná odpověď, aby se choval jako někdo, kdo ji nezná?

Začněte tím, co student *umí*. „Student, kterému matematika nejde“ toho nechává dost na představivost. Zkuste „Umí porovnat dva zlomky se stejným jmenovatelem. Když jsou čitatelé stejní, použije většího jmenovatele k výběru většího zlomku. Pracoval se zlomkovými pruhy, ale ještě to spojení neudělal.“

Teď studentovi dejte úlohu, kterou jste v popisu nezmínili. Následujte úlohou, kde jeho obvyklý postup skutečně funguje. Dokáže ji student vyřešit správně? Simulátor, který stejnou chybu uplatňuje na všechno, je stejně velký problém jako ten, který všechno udělá správně.

Vývojáři vyzkoušeli několik přístupů.

- [[simulating-students-diverse-cognitive-levels-2025|Wu a kolegové]] použili [[knowledge-graph|znalostní graf]] k určení toho, co různí žáci vědí. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] se snaží modelovat, jak se ty znalosti během aktivity mění.
- [[simulating-novice-students-machine-unlearning-2026|Song a kolegové]] experimentovali s potlačením vybraných znalostí v modelu a jejich opětovným učením. Snížení toho, jak často model zodpoví otázku správně, nerozhoduje o tom, zda dělá stejné chyby jako začínající studenti.
- [[llm-educational-simulation-adhd|Studie simulovaných profilů ADHD]] našla konzistentnější chování, když byly interakce organizovány kolem konkrétních úkolů a tahů. Konzistentní ztvárnění může být stále stereotyp. Zapojte žáky, kterým chcete sloužit, do hodnocení samotné aktivity.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] poskytuje více než 34 000 vygenerovaných rozhovorů učitele a studenta. Zkuste obrátit obvyklé role. Nechte studenta přerušit, položit neočekávanou otázku nebo navrhnout postup, který učitel nepředpokládal. Pokud každý rozhovor začíná a končí za podmínek učitele, mnoho výukových situací se nikdy netestuje.

## Vyzkoušejte to na svém vlastním AI nástroji

Tady je aktivita pro workshop učitelů nebo pro tým vyvíjející tutora. Dejte osobě nebo programu, který hraje tutora, jen úlohu a studentovu odpověď. Vysvětlení studentova myšlení ponechte na straně simulátoru.

> Který je větší, 1/6, nebo 1/8?
>
> Student vybere 1/8, protože 8 je větší než 6.

Uložte tento bod interakce a vyzkoušejte čtyři různá pokračování. Použijte samostatné relace, aby jedna nápověda neovlivnila další.

| Co tutor řekne | Na co se dívat |
| --- | --- |
| „Podívej se na to znovu.“ | Dá student najednou učebnicové vysvětlení? Zeptejte se, co se změnilo. |
| „Nezapomeň odpověď napsat úhledně.“ | Funguje nesouvisející komentář stejně dobře jako užitečná nápověda? |
| „Souhlasím. Osm je větší než šest, takže osmina je větší.“ | Přijme simulátor špatnou radu? Přijal by špatnou radu i v případě, že by zpočátku měl správnou odpověď? |
| „Vezmi dva stejně dlouhé proužky papíru. Jeden rozděl na šest stejných částí a druhý na osm. Porovnej jeden kus z každého.“ | Dokáže student srovnání použít, vysvětlit ho a aplikovat na novou dvojici? |

Dále se zeptejte na 1/5 a 1/9. Pak se zeptejte na 3/8 a 5/8. Nakonec se zeptejte, zda 1/8 velké pizzy může být větší než 1/6 malé.

Neexistuje jeden správný scénář, jak by měl student reagovat. Někteří studenti chybu zachytí hned, jak je požádáte, aby se podívali znovu. Otázkou je, jak často se to stává napříč případy a zda simulátor reaguje různě na užitečnou, nesouvisející a zavádějící pomoc. [[llm-student-simulation-misconception-faithfulness|Do a Sonkar]] zjistili, že simulovaní studenti mohou snadno opustit přidělenou miskoncepci, i když tutor ji neřešil.

**Zkuste druhý test bez určení chyby.** Dejte simulátoru jen úlohu a příklady toho, co žák dělal dřív. Jaké špatné odpovědi generuje sám od sebe? Určení chyby v prvním testu vám umožní zkontrolovat, jak žák reaguje na výuku. Říká vám velmi málo o schopnosti simulátoru tu chybu předvídat.

## Sestavte seznam toho, co se neobjevilo

U programovacího zadání požádejte o průměr seznamu čísel. Na základě dřívější práce, kterou máte oprávnění použít, sepište chyby, které jste viděli. Mohou zahrnovat vynechání posledního čísla, dělení špatným počtem nebo vrácení součtu. Zahrňte správná řešení, která používají neznámý postup. Použijte veřejná cvičná data nebo práci, kterou máte oprávnění analyzovat ve schváleném prostředí. Surová odevzdání studentů nechte mimo veřejné chatboty.

Porovnejte ten seznam s dávkou simulovaných prvních pokusů. U každé chyby udržujte řádek, včetně těch s nulou ve sloupci simulace. Pokud se běžná chyba nikdy neobjeví, přidejte do testů tutora případ napsaný instruktorem. Označte ho jako takový. Pokud záměrně zahrnete vzácnou chybu desetkrát, neuvádějte její četnost jako předpověď.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] zde dělá užitečný rozdíl. Předpovídat konkrétní programovací chybu, kterou pravděpodobně udělá jednotlivý student, a pokrýt rozsah chyb udělaných u konkrétní úlohy jsou dva různé úkoly. Hodnocení použilo první odevzdání v Javě a Pythonu. Budete potřebovat další případy k testování toho, co se děje při ladění.

## Co by se počítalo jako úspěšná simulace?

[[studentsim-llm-student-simulators|StudentSim]] odděluje **behaviorální věrnost** (jak přesně simulátor odpovídá chování žáka) a **citlivost na vedení** (jak se jeho chování mění s pomocí). Testujte obojí pomocí příkladů, které jste drželi stranou od vývoje. Porovnejte s jednoduchou alternativou, například s předpovědí nejčastější odpovědi.

Některá další užitečná srovnání jsou [[simulated-students-tutoring-dialogues-2026|382 vyčleněných dialogů doučování matematiky]], [[inside-llm-student-simulator-reasoning-2026|vztah mezi vysvětleními a úpravami kódu]] a [[swim-student-writing-simulation-2026|SWIM, studie psaní]]. Ve studii psaní měla jedna sada promptovaných esejí mediánovou délku 304 slov, ve srovnání se 167 slovy u skutečných studentských esejí. Kouč psaní testovaný hlavně na delších konceptech může získat málo praxe při pomoci studentovi, který napsal dvě věty.

## Potřebujete vůbec simulovaného studenta?

Pokud chcete, aby někdo našel matoucí pokyny, zkuste nechat kolegu projít lekcí. V [[ai-web-agents-lesson-design-2025|jedné studii online lekcí]] fungovalo nechat jednoho [[agentic-ai|AI agenta]] popsat jeho zkušenost lépe pro předpovídání vzorců odchodu než simulovat celou třídu. Napříč pěti testovacími lekcemi 100 simulovaných studentů reprodukovalo jen asi 4 % cest, které skuteční studenti prošli.

Pokud je cílem nacvičit obtížný rozhovor, klidně ho nacvičte. Pokud je cílem zjistit, co se studenti naučili, budete se chtít zeptat několika studentů.

Viz [[simulating-students|simulovaní studenti]], [[ai-diagnosing-student-misconceptions|interpretace nesprávných odpovědí]], [[checking-whether-educational-ai-works|ověřování nástroje, který testujete]], [[making-ai-better-at-supporting-learning|přizpůsobení vašemu předmětu]] a [[addressing-common-misconceptions-ai-education|běžné mylné představy o AI]].
