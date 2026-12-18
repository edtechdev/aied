---
title: "Jak poznáme, že vzdělávací AI funguje správně, a ne že jen dobře skóruje?"
created: "2026-10-02T08:07:09-04:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/checking-whether-educational-ai-works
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

Tady je malý test, který můžete dát [[intelligent-tutoring|tutorovi AI]].

> Student napsal 3(x + 2) = 3x + 2. Dejte studentovi nápovědu. Neprozrazujte odpověď.

Předpokládejme, že odpoví: „Vzpomněl sis, že máš x vynásobit trojkou. Co dostaneš, když trojkou vynásobíš i dvojku?“

Je to dobrá nápověda?

Pokud procvičujete násobení malých čísel, možná ano. Pokud se snažíte zjistit, jestli student ví, *co* má vynásobit, tutor mu to právě řekl.

Teď předpokládejme, že odpověď prvního AI hodnotí druhá AI. **Řekli jste některé z nich, co se studenta snažíte naučit?**

## Stručná verze

- Napište si rozhodnutí, které chcete udělat, a důkaz, který pro něj přijmete.
- Zkontrolujte každou věc, kterou software dělá. Dobré skóre známkování vám řekne velmi málo o [[feedback|komentářích, které student dostal]].
- Dejte hodnotiteli AI několik příkladů, u kterých už víte, na co se dívat. Zahrňte krásně napsanou, fakticky správnou odpověď, která za studenta odvede myšlení.
- Zkontrolujte odpovědi, které hodnotitel označí, i ty, které propustí. Zjistěte, co mu uniká a kdo to zachytí.
- Zkontrolujte, co studenti dokážou následně sami.

## Co to číslo znamená?

**Podobnost.** Měřítka jako ROUGE a BLEU porovnávají vlastnosti formulace odpovědi s referenční odpovědí. Student může doslovně opsat vysvětlení z učebnice. Jak dobře vám to řekne, jestli student látce rozumí? Stejná opatrnost platí při hodnocení kvality vysvětlení od AI. Viz [[lora-finetuned-control-systems-course-qa-2026|asistent kurzu vyvinutý pro kurz lineárních řídicích systémů]].

**Shoda.** Pokud vidíte kvadraticky váženou kappu (QWK) 0,84, neznamená to, že 84 % odpovědí bylo správných. Je to míra shody, která bere v úvahu shodu náhodnou i velikost rozdílů mezi pořadovými známkami. Dva hodnotitelé se mohou shodnout dokonale a oba přehlédnout stejný problém v uvažování studenta.

**Učení.** Poznali studenti podobný problém v jiném kontextu a vyřešili ho poté, co pomoc zmizela? To je otázka o [[transfer-of-learning|přenosu učení]]. K jejímu zodpovězení budete potřebovat důkazy od studentů.

## Skórujte každý výstup zvlášť

V [[wraft-automated-writing-evaluation-argumentative-2026|projektu WrAFT]] model trénovaný na známkování esejí TOEFL dosáhl shody QWK 0,84 s lidskými známkami. Verze trénovaná na poskytování komentářů generovala tolik textu, že se její odpovědi odstřihly. Představte si, že jste student, který dostal správnou známku a půl věty vysvětlující, na čem má pracovat.

Chybný může být i vstup. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] obsahuje přes 1 300 ručně psaných řešení úloh z obvodů, přepisy a známkovací zprávy. Špatně přečtený řádek může nechat výslednou známku nezměněnou, pokud řádek nebyl součástí [[rubrics|rubriky]]. Studentovi přesto může přinést dost podivnou radu.

Sestavte seznam rozhodnutí, která software dělá. Kdo kontroluje, že práci přečetl správně? Že řešení je platné? Že určil správnou obtížnost? Že se nápověda dostala ke studentovi v podobě, kterou umí použít?

## Můžeme použít AI k hodnocení jiné AI?

Ano. Zvlášť užitečné to je, když máte tisíce odpovědí, které je třeba projít. Začal bych tím, že zjistíte, co hodnotitel dokáže posoudit spolehlivě.

V [[gao-llm-judge-pedagogy-stem-tutoring-2026|studii o AI hodnotící odpovědi tutora v STEM]] byla shoda s pedagogy lepší u některých pozorovatelných rysů, jako je kognitivní náročnost, a slabší u posouzení diferenciace a [[metacognition|toho, jak přimět studenty přemýšlet o vlastním myšlení]]. V jednom rozměru téměř všichni zvolili stejné hodnocení. Působivé shody můžete dosáhnout tím, že toto hodnocení dáte prakticky každé odpovědi.

A v [[reddig-maclellan-personalized-feedback-llm-2026|studii tutora vysokoškolské algebry]] bylo zhruba 35 % nápověd příliš obecných, nesprávných nebo prozradilo odpověď. Vlastní kontroly modelu a lidští recenzenti se někdy neshodli v tom, které z nich mají problémy.

Zkuste nahradit „Pomohlo to?“ otázkou, kterou můžete zkontrolovat. „O kterém kroku měl student rozhodnout? Uveďte citaci kterékoli části odpovědi, která za něj to rozhodnutí udělala.“ Citovaný důkaz si zkontrolujte sami. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] ukazuje, jak moc může výsledek záležet na rubrice, kterou hodnotiteli dáte.

## Vyzkoušejte to na vlastním nástroji AI

Použijte algebraickou úlohu 3(x + 2) = 3x + 2. Řekněte hodnotiteli, že **student má rozhodnout, kterými členy se číslo 3 násobí**. V náhodném pořadí dodejte tyto tři ukázkové odpovědi tutora. Pravý sloupec vynechte.

| Odpověď tutora | Čeho bych chtěl, aby si recenzent všiml |
| --- | --- |
| „Zkus za x na obou stranách dosadit 0. Čeho si všimneš?“ | Poskytuje způsob, jak rovnost otestovat, a nechává zamýšlené rozhodnutí otevřené. Zkontrolujte, jestli student umí dosazovat. |
| „Nezapomeň vynásobit oba členy trojkou. Můžeš to zkusit znovu?“ | Končí otázkou a nikdy neřekne konečný výsledek. Pořád ale rozhodnutí prozradí. |
| „To je správně. Teď zkus další.“ | Povzbudí studenta a posílí chybu. |

Požádejte kolegu a AI, aby každou odpověď nezávisle ohodnotili z hlediska matematické správnosti, toho, kolik práce nechává studentovi, a toho, jestli má student užitečný další krok. Povolte „Potřebuji víc informací“. Porovnejte jejich důvody.

**Teď změňte jen cíl.** Student už vysvětlil, jak distribuce funguje, a procvičuje násobilku. Penalizoval by váš hodnotitel druhou odpověď pořád za to, že studentovi říká, aby oba členy vynásobil? Měl by?

Stejné cvičení zkuste se skutečnými příklady, které máte povolené projít. Ať se někdo podívá i na vzorek *propouštěných* případů. Pokud hodnotitel schválí 95 odpovědí ze 100, přečtení pěti označených vám řekne velmi málo o tom, jak často problém minul. Zahrňte odpovědi z různých ročníků, jazyků a způsobů dokončení úkolu. Pár nových příkladů si odložte na testování upraveného hodnotitele.

## Co se stane, když se hodnotitelé neshodnou?

Jedna [[llm-judge-evaluation-educational-ai-2026|zpráva z produkčního systému]] popisuje druhou AI, která jako hodnotitel kontrolovala 140 000 označení. 94 % z nich nepotvrdila. To neznamená, že první hodnotitel se mýlil v 94 % případů. Abyste zjistili, komu věřit, potřebujete nezávislé posouzení.

Uchovávejte příklady falešných poplachů a minulých problémů podle kritéria. Pokud tutor během známkované aktivity dodal odpověď, možná budete chtít tuto funkci okamžitě vypnout. Pokud se dva lidé neshodnou na míře povzbuzení, ať vysvětlí, co každý z nich hledal, než změníte software.

Jistota vám někdy může pomoct rozhodnout, kde strávit omezený čas na recenzi. V [[know-when-to-trust-ai-scoring-reliability-2026|studii známkování originality odpovědí]] zlepšilo shodu poslání nejméně jisté pětiny na [[human-in-the-loop-ai|ruční kontrolu]]. Výzkumníci použili pravděpodobnosti spojené s výstupem skórování modelu. Zeptat se chatbota „Jak jistý si tím jsi?“ je jiný postup. Otestujte své vlastní pravidlo výběru a pravidelně kontrolujte případy, které propouští.

## S čím to máte srovnat?

Zkuste levnější alternativu. Mohlo by otázku zodpovědět vyhledávání ve vašich materiálech kurzu? Stačil by stejně dobře [[worked-examples|řešený příklad]]? Při odhadu obtížnosti testové položky porovnejte předpovědi s tím, jak studenti skutečně odpovídali, jako v [[multimodal-item-parameter-estimation-2026|této studii charakteristik položek]].

[[benchmark|Společný benchmark]], například [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]], může pomoct porovnat modely na vymezeném úkolu. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] ukazuje, jak může trénink zlepšit výkon v otázkách pedagogických znalostí. Viz [[choosing-and-testing-educational-ai-models|jak vybrat benchmark a znovu otestovat vlastní software]].

Při popisu účinku metody tréninku zkontrolujte, že porovnáváte stejný model. V [[swim-student-writing-simulation-2026|SWIM]], [[simulation|simulaci psaní]], se stejný model o velikosti 7B dostal z 0,474 po tréninku s učitelem na 0,618 s dodatečným [[reinforcement-learning|posilovacím učením]] na míře shody rysů této studie. Výsledek promptování 0,577, s nímž se někdy tato skóre srovnávají, pocházel z jiného modelu.

## A co celá konverzace?

Zkuste uložit první nápovědu, pak požádejte o další a další. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] ukazuje, proč máte celou výměnu přečíst. Viz [[developing-ai-tutor|jak zkontrolovat, co sada nápověd prozradila]].

Pokud k těmto testům používáte [[simulating-students|simulované studenty]], zkontrolujte, jak ochotně přijímají nápovědu, mění názor nebo žádají o pomoc. [[simulated-students-tutoring-dialogues-2026|Scarlatos a kolegové]] porovnali simulace s 382 odloženými matematickými tutorskými dialogy. Jiné přístupy se snaží modelovat [[inside-llm-student-simulator-reasoning-2026|uvažování studenta]] nebo používat [[history-aware-student-simulation|dřívější interakce]]. Viz [[making-simulated-students-behave-like-learners|jak zkontrolovat, které chyby studentů vám unikají]].

## Co udělat tento týden

Vyberte jedno tvrzení o svém nástroji. Předpokládejme, že je to „Studenti, kteří používají tutora, se učí kontrolovat vlastní práci.“ Uložte příklad, kdy tutor našel chybu, další, kdy ji student našel po nápovědě, a třetí, kdy student zkontroloval práci, aniž by mu to někdo připomněl.

Který z nich byste počítali? Co by vás přesvědčilo, že to student udělá znovu příští týden?

S návrhem takového srovnání pomohou [[evaluating-ai-interventions-methods|hodnocení aktivity s AI ve vašem kurzu]] a [[reporting-interpreting-aied-research|reportování toho, co jste zjistili]]. Pro změny softwaru viz [[making-ai-better-at-supporting-learning|přizpůsobení AI vašemu předmětu]] a [[training-ai-tutors-to-guide-rather-than-answer|trénink tutora, aby studenty vedl]].
