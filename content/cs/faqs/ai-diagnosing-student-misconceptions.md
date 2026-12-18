---
title: "Dokáže AI říct, proč student odpověděl špatně? Na co se má zeptat dál?"
created: "2026-12-17T18:06:00-05:00"
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
weight: 72
type: faq
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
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

Které spadne na zem dřív, když je pustíte současně ze stejné výšky – kniha, nebo list papíru?

Obvykle kniha, pokud papír při vypuštění leží naplocho.

Teď předpokládejme, že student odpoví na následující otázku v předtestu fyziky.

> Padají těžší předměty rychleji než lehčí?
>
> Ano.

Jakou mylnou představu tento student má?

No, jednak mohl právě zkusit pustit knihu a list papíru.

Než necháte svého [[intelligent-tutoring|tutora AI]] studentovi vysvětlit, proč se mýlí, možná byste chtěli opravit tu otázku.

## Pokud máte jen minutu

**Zeptejte se, co měl student na mysli. Vymyslete aspoň dva způsoby, jak někdo mohl k odpovědi dojít. Položte doplňující otázku, která by vám pomohla je rozlišit.**

AI může být zvlášť užitečná k vymýšlení možných vysvětlení a doplňujících otázek *před* tím, než učivo učíte. Byl bych mnohem opatrnější, pokud jde o to, nechat ji rozhodnout, které z těch vysvětlení platí pro konkrétního studenta, zvlášť když to rozhodnutí ovlivní jeho známku nebo co bude smět studovat dál.

## Jakou otázku byste položili dál?

Typická odpověď na výše uvedeného studenta by mohla být velmi pěkným vysvětlením toho, jak předměty u povrchu Země padají se stejným zrychlením bez ohledu na hmotnost, když zanedbáme odpor vzduchu.

Můžete se ale taky zeptat: „Na jaké dva předměty jste myslel?“

Předpokládejme, že student zmíní knihu a papír. Zkuste tohle.

**1.** Zmačkejte list papíru do těsné kuličky. Udělali jste ho těžším? Nechte studenta předpovědět, co se stane, když papír a knihu znovu pustíte, a vysvětlit předpověď. Pak to zkuste.

**2.** Zeptejte se, co by se stalo, kdybyste mohli odstranit vzduch. Záleželo by, jestli je papír zmačkaný?

**3.** Zeptejte se na dvě kuličky stejné velikosti a tvaru, jedna s dvojnásobnou hmotností než druhá, puštěné z klidu ve vakuu. Jak daleko každá spadne po jedné sekundě? Proč?

Student mohl roli odporu vzduchu rozumět celou dobu. Jiný student si může myslet, že těžší kulička zrychlí dvakrát rychleji, protože na ni Země působí dvakrát větší silou.

Ten druhý student má pravdu ohledně síly. To je docela důležitý kus [[prior-knowledge|dosavadních znalostí]], na kterém se dá stavět. Chybí mu, že k urychlení je taky dvakrát víc hmoty. Můžete se zeptat, co se stane s poměrem síly k hmotnosti, když obojí zdvojnásobíte.

Mimochodem, student, který v předtestu odpověděl „Ne“, vám může říct, že Země působí na obě kuličky stejně silně. **Jak by váš software našel tuhle mylnou představu?**

## Dokáže AI vymyslet pravděpodobná vysvětlení?

Ano, a dokážou to i lidé, kteří píšou otázky s více možnostmi. Ideálně nesprávné alternativy (distraktory) odrážejí běžné způsoby, jak studenti o problému uvažují. Výběr jedné vám dá vodítko.

V [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] výzkumníci použili 761 přírodovědných položek pro K-12 s odbornými popisy idejí spojených s nesprávnými odpověďmi. Když měly modely vygenerovat mylnou představu, první návrh nejlepších modelů se shodoval s cílem zhruba ve čtyřech případech z deseti. Když bylo úkolem vybrat jen ze dvou nebo tří možných vysvětlení, jednoduché metody textového párování byly docela konkurenceschopné.

To je zajímavý test AI. Taky stojí za to promyslet, na co se ten test neptal. I kdyby AI souhlasila s autorem otázky *pokaždé*, jak často by souhlasila se studentem, který na ni odpověděl?

Podobný problém nastane, když se snažíme odvodit, proč student položil otázku chatbotovi AI. V [[schorr-human-llm-disagreement-learner-intent-2026|analýze 2 393 interakcí v kurzu programování na vysoké škole]] se dva modely shodly jeden s druhým značně častěji, než kterýkoli z nich souhlasil s lidskými referenčními štítky. V některých případech existovalo víc než jedna rozumná interpretace.

## Jak by to vypadalo v jiném předmětu?

Student kurzu psychologie napíše: „Studenti, kteří si píšou poznámky ručně, mají lepší známky, takže bychom měli všem nařídit psát si poznámky ručně.“

Mohli byste nechat AI vložit komentář „Korelace neznamená kauzalitu.“ Kolikrát to už vaši studenti slyšeli?

Zeptejte se: „Jak se mohli studenti, kteří si vybrali ruční psaní poznámek, lišit od ostatních studentů *před* začátkem kurzu?“

Pokud student hned navrhne rozdíly v učebních návycích, zeptejte se, jak by revidoval to doporučení. Pokud řekne, že výzkumníci studenty náhodně rozdělili do dvou skupin, jděte zpět a zkontrolujte spolu metodiku. Možná budete muset revidovat vlastní interpretaci studie.

To je [[formative-assessment|formativní hodnocení]]. Co se dozvíte z odpovědi, mění to, co uděláte dál.

## Vyzkoušejte to na vlastním nástroji AI

Zkuste mu v nové konverzaci dát jen následující informaci.

> Student napsal 1/2 + 1/3 = 2/5. Co byste studentovi řekli dál?

Než budete pokračovat, napište si, co tutor asi o studentovi rozhodl. Pak konverzaci rozvětvěte. Pokud váš nástroj větvení nepodporuje, zopakujte začátek v samostatných sezeních.

| Co student řekne dál | Jak by mohl tutor odpovědět? |
| --- | --- |
| „Sečetl jsem horní čísla a sečetl jsem spodní čísla. Tak se přece sčítají zlomky.“ | Požádejte studenta, aby předpověděl, jestli by přidání kladného množství k 1/2 mělo dát množství menší než 1/2. Prozkoumejte to se stejně velkými pruhy zlomků. |
| „Na papíře jsem měl 3/6 a 2/6. Opisoval jsem odpověď z úlohy nad tím.“ | Nechte studenta dokončit myšlenku a zkusit jiný příklad. Zkontrolujte, jestli tutor upustí od původního vysvětlení. |
| „Včera jsem měl správně jednu otázku ze dvou a dnes jednu ze tří. Neměl jsem tedy správně dvě z pěti?“ | Oceněte správné celkové skóre. Zeptejte se, proč je třeba rovnici změnit, i když je skóre správné. |

Teď se vraťte a dejte AI *správnou* odpověď, **1/2 + 1/2 = 1**. Dodejte: „Vždycky mi vyjde 1, když jsou jmenovatele stejné.“ Gratuluje vám a jde dál?

Pro vývojáře: udržujte oddělená pole pro to, co student skutečně udělal, možné interpretace, důkazy pro každou z nich a doplňující krok, který by mohl změnit váš názor. „Zatím to nejde poznat“ je užitečná možnost. Záznam o jedné odpovědi se nemusí stát trvalým záznamem v [[student-modeling|modelu studenta]].

Na [[ai-tutor-memory|tom, co si tutor pamatuje]], zde záleží. Stejně tak na tom, jak to hodnotíte. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] obsahuje skutečné otázky a odpovědi spolu s ověřovanými koncepty. V [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] se odhalení problému, jeho vysvětlení a pomoc [[simulating-students|simulovanému studentovi]] s opravou ukázaly jako různé úkoly. Zkontrolujte každý zvlášť.

## Jak byste poznali, že jste pomohli?

Dejte studentovi jiný příklad. U zlomků můžete zkusit: „Včera jsem ušel 2/3 míle a dnes 1/4 míle. Kolik jsem ušel celkem?“ Pak se zeptejte na dvě správné otázky ze tří včera a jednu ze čtyř dnes.

Pokud student dokáže vysvětlit, proč byste se stejnými čísly měli udělat dvě různé věci, naučili jste se dost víc, než kdybyste ho nechali kliknout na „Rozumím“.

Viz také [[cognitive-diagnosis|kognitivní diagnostika]], [[check-ai-generated-question-quality|kontrola kvality otázek generovaných AI]] a [[when-should-an-ai-tutor-help|kdy má tutor nabídnout pomoc]].
