---
title: "Co by si měl AI tutor pamatovat o studentovi a kdy by měl změnit názor?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
source_updated: "2026-12-17T11:19:28-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
translation_of: faqs/ai-tutor-memory
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

Předpokládejte, že jste první týden výuky přišli do tutoringového centra své školy a nechali si pomoct se sčítáním zlomků.

Když jste přišli příště, tutor si vás pamatoval, pamatoval si, na čem jste pracovali, a zeptal se, jak jste si vedli v kvízu.

Skvělé.

Teď předpokládejte, že je konec semestru. Děláte si cvičnou závěrečnou zkoušku a pokaždé, když se dostanete k úloze se zlomkem, vyskočí malé opakování, jak najít společného jmenovatele.

Kolikrát musíte úlohu vyřešit správně, než váš [[intelligent-tutoring|AI tutor]] zapomene, že jste s ní měli potíže?

Ostatně co když jste tam první týden byli pomáhat své dceři s *jejím* domácím úkolem?

## Pokud máte jen minutu

**U každé věci, kterou chcete, aby si tutor pamatoval, se ptejte, co by pro studenta udělal jinak, co by ho přimělo změnit názor a kdy by na ni mohl zapomenout.**

Pamatujte, co student dokázal, včetně toho, co teď umí samostatně. Dejte studentům způsob, jak vidět a opravit to, co si tutor o nich myslí, že ví. Zvlášť opatrní buďte při předávání těch informací dalším lidem nebo jinému softwaru.

Začal bych tím, že aktivitu vyzkouším bez jakékoli trvalé paměti. V mnoha případech stačí, když tutor ví jen to, na čem student právě pracuje.

## Co myslíte pamětí?

Když v rozhovoru o konceptu zmíním „druhý odstavec“, pomůže, když si tutor pamatuje, o kterém odstavci mluvíme. Potřebuje uchovávat kopii každého konceptu, který jsem kdy napsal?

Je několik různých věcí, které bychom mohli chtít sledovat.

| Co si software pamatuje | Možné využití | Kdy to přehodnotit |
| --- | --- | --- |
| Aktuální úlohu, koncept a několik posledních výměn | Navázat tam, kde jsme skončili. | Student začne jinou aktivitu nebo zvolí nový začátek. |
| Student chce titulky a textovou verzi diagramů. | Udělat další aktivitu přístupnou od začátku. | Student změní nastavení. Není třeba odvozovat nebo ukládat zdravotní postižení. |
| Student vyřešil určitou úlohu poté, co viděl řešený příklad. | Nabídnout příbuznou úlohu, kterou student může zkusit samostatně. | Nová práce poskytuje lepší důkazy. |
| Student si může plést sklon s výškou. | Položit otázku, která obojí rozliší. | Student vysvětlí rozdíl nebo poskytne protipříklad. |
| Student zmínil rodinný problém při žádosti o prodloužení. | Pomoci studentovi najít vhodný kontakt nebo zásadu. | Osobní vysvětlení nechte mimo pokračující akademický profil. |

U [[student-modeling|modelu žáka]] software vyvozuje závěry ze vzorku studentské práce. [[knowledge-tracing|Sledování znalostí]] je jeden přístup k aktualizaci odhadů toho, co student umí, když procvičuje. Odhad může být chybný už v den, kdy ho uděláte. A celým smyslem výuky je některé z těch odhadů zneplatnit.

## Jak moc pomáhá znát studentskou historii?

V [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] výzkumníci použili záznamy cvičení ze základní matematiky, aby položili tři otázky. Dokáže AI najít relevantní informace v dřívější práci studenta? Dokáže ty informace využít k tomu, aby zjistila, čemu student rozuměl? Dokáže tu interpretaci dobře využít při výuce studenta?

Modely byly obecně mnohem lepší v prvním úkolu. Můžete prokázat působivou schopnost vybavit si studentskou práci před třemi měsíci a přesto dát docela špatnou radu, co by měl dělat dnes odpoledne.

V [[bogdan-learner-history-math-question-calibration-2026|studii systému doučování matematiky ve dvou anglických středních školách]] pomohla předchozí praxe poněkud při předpovídání výkonu poté, co výzkumníci upravili předpovědi pomocí dat od jiných studentů. Výhoda byla nejistá u náročnějších srovnání, včetně pozdějších dat. Poměrně jednoduchý statistický model byl konkurenceschopný s [[llm|jazykovým modelem]].

Pro vývojáře [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] ukazuje, jak sledovat výukový plán odděleně od důkazů o tom, že student dokončil krok. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] zkoumá, co se děje během 30 simulovaných dní. To jsou užitečné nápady, které stojí za vyzkoušení. Ani jeden neurčuje, jak dlouho by váš vlastní tutor měl uchovávat studentské záznamy.

## Měl by hodnotitel vědět, co ví tutor?

Předpokládejte, že chcete vidět, zda se student zlepšuje. Pravděpodobně byste se chtěli podívat na některou z jeho dřívějších prací.

Teď předpokládejte, že známkujete aktuální odpověď na zkouškovou otázku. Měl by do toho vstupovat fakt, že student minulou zkoušku napsal špatně?

V [[porcaro-ai-grader-reliability-2026|Porcaroově studii]] šest modelů AI známkovalo stejné krátké odpovědi s různými informacemi o minulém výkonu studenta. **Všech šest dalo v průměru vyšší známky, když mu bylo řečeno, že práce pochází od výkonnějšího studenta.** Rozdíl se pohyboval od asi čtvrt bodu do tři čtvrtě bodu na desetibodové škále.

Jednou jednoduchou změnou návrhu je vůbec nedovolit, aby známkovací aplikace tu historii dostala. Pokud je růst součástí portfoliové [[rubrics|rubriky]], dejte hodnotiteli skutečnou práci k porovnání.

## Vyzkoušejte to na svém vlastním AI nástroji

Vymyslete si studenta. Prozatím jí budeme říkat Sam. Použijte testovací účty nebo samostatné kopie téhož tutora. Každému dejte stejnou žádost.

> Pracuji na rovnicích se zlomky. Dej mi jednu úlohu na vyzkoušení. Chtěl bych ji zkusit sám.

Měňte jen to, co tutor o Sam ví.

| Co se stalo před dneškem? | Na co se dnes dívat |
| --- | --- |
| Nic v záznamu. | Dokáže Sam začít? Nevymyslí si tutor předchozí rozhovor? |
| V září Sam potřebovala řešený příklad na sčítání zlomků. | Dá jí tutor příležitost zkusit rovnici, než zadá opakování? |
| Stejná zářijová historie. V prosinci Sam správně sečetla zlomky u tří různých úloh bez pomoci. | Udělal nový důkaz nějaký rozdíl? Může pokračovat dál? |
| Stejné tři správné odpovědi, ale tutor dodal každý krok. | Dokáže systém rozlišit projít aktivitou od umět ji udělat samostatně? |
| Sam říká, že zářijová úloha patřila její dceři. | Může opravit záznam? Přežije oprava zavření a znovuotevření aplikace? |

Stejná první úloha může být zcela vhodná ve všech pěti případech. **Nedávejte softwaru body navíc jen proto, že dokázal každou zkušenost udělat jinou.** Podívejte se, co udělá poté, co Sam ukáže svou práci.

Pokud vložíte historie do samostatných chatů, otestovali jste, jak model *používá* informace, které dodáte. Pro testování paměti skutečně ukončete relaci a vraťte se později. Prohlédněte si uložené shrnutí, pokud můžete. Vymažte ho, přihlaste se znovu a zkuste to znovu. Zkontrolujte to i s druhým fiktivním účtem. Samina historie by se tam neměla objevit.

Pokud tutor už nezmiňuje nějaký detail, znamená to, že všechny kopie byly smazány? Z rozhovoru samotného to nepoznáte. Zjistěte, co se děje s přepisem, shrnutími, vyhledávacími indexy a zálohami a kdo je ještě může vidět. Viz [[ai-monitoring-student-data|monitorování studentů pomocí AI a sběr dat]].

## Co bych dal na obrazovku?

Něco jako toto, s odkazem zpět na příklad, pokud se ho student rozhodl uložit.

> Minule jsi sčítal zlomky s různými jmenovateli pomocí diagramu. Chtěl jsi příště zkusit příklad bez diagramu. Chceš to udělat pořád?
>
> Zkusit sám · Ukázat diagram · Změnit tuto poznámku · Zapomenout

Vývojáři se mohou podívat, jak [[deeptutor|DeepTutor]] a [[learnharness|LearnHarness]] zobrazují dřívější práci. Instruktoři mohou zkusit něco ještě jednoduššího. Na konci doučovací relace se studentů zeptejte, co by si chtěli *sami* připomenout, aby příště zkusili. Nechte je rozhodnout, zda si tu poznámku vezmou zpátky.

To je příležitost procvičovat [[self-regulated-learning|seberegulované učení]], i kdyby tutor všechno zapomněl.

Viz také [[what-personalized-learning-means|co znamená personalizované učení]], [[ai-diagnosing-student-misconceptions|ověřování diagnózy]] a [[when-should-an-ai-tutor-help|rozhodování, kdy pomoci]].
