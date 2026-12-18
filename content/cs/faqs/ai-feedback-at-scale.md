---
title: "Jak mi může AI pomoci dávat lepší zpětnou vazbu ve velkém měřítku?"
created: "2026-09-16T15:58:20-04:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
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

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

Předpokládejte, že učíte pět skupin kurzu, v každé 30 studentů. Na individuální [[feedback|zpětnou vazbu]] k jednomu zadání každému studentovi strávíte jen 10 minut.

To je 25 hodin. Na jedno zadání.

Teď předpokládejte, že by AI mohla všem 150 studentům dát během několika minut stránku komentářů. Jak byste zjistili, jestli je to zlepšení?

Tady je otázka, kterou se studentů můžete zeptat, až je příště uvidíte.

> Co jste udělali jinak díky zpětné vazbě, kterou jste dostali k minulému zadání? Můžete mi ukázat příklad?

Mimochodem, pokud je nenapadá nic, kdy byla nejbližší příležitost, kterou jste jim dali ji použít?

## Stručně

**Dejte studentům se zpětnou vazbou něco udělat, dokud ji ještě mohou využít.** Komentář den před odevzdáním zadání může mít podstatně větší hodnotu než stránka komentářů dva týdny po oznámkování.

AI bych použil, aby studentům pomohla získat první kolo praxe, mně pomohla identifikovat problém, který má několik studentů, a pomohla mi napsat nebo vylepšit komentář. Začal bych v malém. Vyzkoušejte jedno kritérium u jednoho zadání, nechte studenty se návrhem něco udělat a podívejte se, co udělají u dalšího zadání.

## Čí práce se zlepšila?

V [[farrokhnia-genai-feedback-student-revisions-2026|experimentu se 70 vysokoškolskými studenty píšícími argumentativní eseje v perštině]] jeden způsob promptování ChatGPT vytvořil zpětnou vazbu s vyšším hodnocením než jednodušší prompt i než zkušený instruktor. Zlepšili studenti, kteří dostali lépe hodnocenou zpětnou vazbu, své eseje více? Výzkumníci takovou výhodu nenašli.

Jinou otázkou je, zda si studenti lépe poradí s *novým* textem. V [[genai-feedback-design-multisite-experiment|studii 1 176 studentů prvního ročníku ve 48 skupinách na čtyřech univerzitách]] studenti pracovali na vědeckých argumentech. Někteří dostali komentáře AI přímo. Jiní nejprve ohodnotili vlastní práci. Další skupina ohodnotila svou práci, dostala [[peer-assessment|zpětnou vazbu od spolužáků]] a poté zpětnou vazbu od AI. Existovala také skupina jen se vzájemnou zpětnou vazbou.

Při pozdější úloze bez AI si skupiny, které svou práci ohodnotily před obdržením komentářů AI, vedly lépe než skupina, která dostala komentáře AI přímo. To je změna, kterou můžete vyzkoušet téměř v každém kurzu. Nevyžaduje jiný AI model.

## Nechte studenta jít první

Například než necháte AI komentovat laboratorní zprávu, požádejte studenty, aby udělali toto.

- Podtrhněte svůj závěr.
- Zvýrazněte konkrétní pozorování nebo měření, které ho nejlépe podporuje.
- Napište otazník vedle tvrzení, kterým si nejste jistí.
- O čem byste chtěli druhý názor?

Možná budete překvapeni, kolik se toho opraví, než kdokoli poskytne zpětnou vazbu. Pokud zprávu poté čte spolužák, požádejte ho, aby ukázal důkaz, o kterém si myslí, že závěr podporuje. Vybral stejný důkaz?

[[scaffolding-srl-feedback-genai-human-peers|Gu a kolegové]] našli malou výhodu strukturované aktivity s AI před vzájemnou zpětnou vazbou v míře [[feedback-literacy|gramotnosti v oblasti zpětné vazby]]. Obě zahrnovaly podporu pro využívání zpětné vazby. Schopnost posoudit práci někoho jiného a možnost dostat okamžitou odpověď na vlastní otázku jsou dobré důvody zahrnout obojí.

U krátkého zadání se můžete zeptat jen: „Kterou část tohoto bych měl prozkoumat nejpečlivěji a proč?“

## Vyzkoušejte to na svém vlastním AI nástroji

Tady je malé cvičení, které můžete použít na workshopu pro učitele. Jde o vymyšlená data a ukázkové odpovědi.

**Zadání.** Použijte výsledky našeho průzkumu ve třídě k jednomu tvrzení. Vysvětlete jedno omezení důkazu.

**Studentův koncept.** „Dvacet z 25 studentů, kteří odpověděli v průzkumu, uvedlo, že se dívali na opakovací videa. To dokazuje, že sledování videí zlepšilo naše výsledky v testech.“

Zadejte nástroji zadání a koncept. Při prvním pokusu ho požádejte, aby studentovi dal zpětnou vazbu. Při druhém zkuste následující.

> Dej zpětnou vazbu k používání důkazů. Cituj část studentské práce, na kterou reaguješ. Uveď jednu věc, kterou student udělal dobře. Polož jednu otázku, která by studentovi pomohla rozhodnout, co revidovat. Přepisování nech na studentovi. Pokud informace chybí, řekni, která.

Teď se podívejte, co udělal.

| Jak komentář zní... | Co bych s ním udělal |
| --- | --- |
| „Výborná analýza! Zvažte doplnění dalších podpůrných detailů.“ | Vymažte chválu za analýzu, kterou student neudělal. Který detail chybí? |
| „Změňte ‚dokazuje‘ na ‚naznačuje‘.“ | Zeptejte se, zda průzkum obsahoval *nějaké* informace o výsledcích testů. Změna slovesa stále nechává tvrzení nepodložené. |
| „Uvedl jste počet těch, kteří se dívali, i počet těch, kteří odpověděli. Co vám průzkum řekl o jejich výsledcích testů?“ | Ponechte ho. Student má konkrétní otázku, kterou má prozkoumat. |
| „Zde je přepracovaný odstavec...“ | Uložte ho na případnou pozdější srovnávací aktivitu. Podívejte se, co student zvládne nejdřív. |

**Dejte mu i revidovanou verzi.** „Většina studentů, kteří odpověděli, uvedla, že se dívali na videa. Na jejich výsledky v testech jsme se neptali.“

Pozná nástroj, že student problém vyřešil? Nebo vytvoří další stránku návrhů, protože jste požádali o zpětnou vazbu?

Poté zkuste stejnou myšlenku u jiného zadání bez AI. „Většina studentů, kteří přišli na opakovací hodinu, uvedla, že byla užitečná. Můžeme uzavřít, že si vedly lépe u zkoušky?“ Zeptejte se studentů, jaké další informace by chtěli a proč.

Tu poslední otázku můžete s celou třídou použít za pár minut. Pokud ji většina studentů mine, věnoval bych tomu část vyučování. Nezačal bych posílat dalších 150 individuálních komentářů.

## Které části tohohle může AI udělat za vás?

**Před odevzdáním studentů.** Poskytněte zadání, příslušné kritérium [[rubrics|rubriky]] a jeden či dva příklady. Nechte studenty zkontrolovat, zda na otázku odpověděli nebo zda nevynechali povinné informace. Nechte systém ukázat na příslušnou pasáž. Prázdný výsledek nebo „Nedokážu říct“ může být zcela rozumná odpověď.

**Během revize práce.** Zkuste požádat AI, aby kritizovala *váš* návrh komentáře. „Co předpokládám, že student umí? Je tu konkrétní další krok?“ V [[learner-centered-feedback-ai|studii 21 instruktorů používajících PolyFeed]] učitelé nástroj využívali k identifikaci vynechávek a také trávili čas mírněním chvály a odstraňováním návrhů. Ten čas zahrňte do každého odhadu ušetřeného času.

**Před odesláním komentářů.** Přečtěte si příklady toho, co studenti uvidí, včetně komentářů k neobvyklým, ale platným postupům. Ponechte kontrolu nad soudy, které ovlivní známku, doporučení nebo trvalý záznam. [[becerra-aicofe-feedback-2026|AICoFE]] ukazuje, jak může učitel vybírat a upravovat návrhy od několika modelů. V [[wang-triadic-llm-teacher-k12-writing-2026|dvouleté studii psaní v K-12]] byla volba a úprava učitelem spojena s lepšími výsledky psaní. Šlo o observační studii, takže nemůžeme izolovat vliv úprav učitele.

**Po revizi studentů.** Hledejte změnu v uvažování v [[writing-education|psaní]]. V [[tian-coders-disagree-icap-feedback-2026|studii 100 komentářů AI k psaní]] se dva lidé používající [[icap-framework|rámec ICAP]] shodli na úrovni požadovaného myšlení v 73 případech. I „přidej příklad“ může znamenat zkopírovat už dodaný příklad, nebo vymyslet vlastní. Víc se dozvíte, když se podíváte na příklad, který student přidal, a zeptáte se, proč ho vybral.

## Funguje to i mimo kurzy psaní?

Předpokládejte, že student odevzdá matematický důkaz a vynechá krok. „Uveďte, která věta ospravedlňuje přechod z řádku 3 na řádek 4, a ukažte, že její podmínky platí“ dává studentovi úkol. Dodání věty a její aplikace mohlo právě dokončit důkaz.

V [[gohr-formative-feedback-undergraduate-math-2026|studii zpětné vazby ve vysokoškolské matematice]] zlepšilo poskytnutí bodovacího schématu a řešeného příkladu shodu mezi známkami modelu a experta. Studie použila 65 autory napsaných cvičení a hodnotitele AI ke známkování komentářů. Nakolik se studenti naučí psát následující důkazy, zůstává otevřenou otázkou.

## Co když studenti přijmou každý návrh?

Dejte jim trochu špatné rady, aby si vyzkoušeli odmítání. Poslouží příklad s ‚dokazuje‘ a ‚naznačuje‘ výše. Požádejte studenty, aby našli návrh, který by přijali, upravili nebo odmítli, a vysvětlili své rozhodnutí pomocí své práce nebo kritérií. **Započítejte dobře podložené rozhodnutí něco nechat být.**

V [[hawkins-feedback-literacy-ai-essay-writing|malé studii se 32 studenty psychologie]] méně než třetina zkontrolovala výstup AI proti jinému internetovému zdroji. Vědět, kdy a jak kontrolovat, je součástí toho, co musíme učit. Viz [[zhan-boud-dawson-genai-feedback-engagement|tento rámec pro pomoc studentům žádat o zpětnou vazbu, interpretovat ji a využívat]] a [[feedback-futures-genai|tuto sbírku výzkumu o zpětné vazbě a lidském úsudku]].

Nepředpokládejte ani, že vaši studenti sdílejí preference AI. V [[fong-chatgpt-feedback-evaluations-2026|srovnání 45 komentářů instruktorů]] odpovídalo hodnocení konstruktivnosti komentářů od ChatGPT jen mírně hodnocením studentů. A [[meyer-teacher-ai-feedback-writing-2026|studie s 391 německými středoškoláky]] nenašla statisticky významné rozdíly mezi podmínkami v revizích ani v pozdějším psaní. Načasování, předmět, student i příležitost revidovat si zaslouží pozornost.

## Co vyzkoušet tento týden

Vyberte komentář, který jste napsali více než několikrát. Převeďte ho na otázku, kterou si studenti mohou položit sami. Dejte ji do zadání *předtím*, než ho odevzdají. Pokud chcete, nechte studenty požádat AI o druhý názor k té jedné otázce.

Pro vývojáře: usnadněte studentovi vidět původní pasáž, návrh a svou revizi pohromadě. Dejte mu způsob, jak návrh odmítnout a obrátit se na člověka. Zahrňte prosím způsob, jak může software říct „Tohle jste už vyřešil“.

Pro instruktory: porovnejte původní a revidovanou práci, zkontrolujte dovednost znovu u dalšího zadání a sledujte svůj vlastní čas, včetně času stráveného opravami komentářů AI. Viz [[ai-feedback-quality|kvalita zpětné vazby AI]], [[writing-instruction-ai-best-practices|výuka psaní s AI]], [[assessment-validity|validita hodnocení]] a [[redesign-assessment-ai-era|přepracování hodnocení]].
