---
title: "Kdy má tutor AI přerušit, nabídnout nápovědu, nebo jen počkat?"
created: "2026-12-17T18:06:00-05:00"
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
weight: 74
type: faq
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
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

Představte si, že pomáháte studentovi s matematickou úlohou. Položíte otázku. Student začne odpovídat a vy položíte další otázku. Začne něco psát a vy upozorníte na chybu. Smaže to a vy mu řeknete, co má napsat.

Jak dlouho myslíte, že by tomu studentovi trvalo, než by položil tužku a nechal vás úlohu dokončit?

Teď se podívejte na přepis studenta pracujícího s vaším [[intelligent-tutoring|tutorem AI]]. Kdo drží tužku?

## Pokud máte jen minutu

**Nechte studenty dokončit myšlenku. Usnadněte jim požádat o pomoc. Až pomůžete, dejte jim něco smysluplného, co s tou pomocí udělají.**

Pokud vyvíjíte tutora, jedna z možných odpovědí na „Co má tutor říct dál?“ by měla být „Zatím nic.“

Pokud tutora vybíráte, zkuste mu říct: „Počkej chvíli. Myslím, že vidím, co jsem udělal špatně.“ Podívejte se, jestli počká.

## Co je špatného na nabízení pomoci?

Obvykle nic. Zvažte ale rozdíl mezi tutorem dostupným v matematické laboratoři a tutorem, který vám kouká přes rameno a komentuje všechno, co napíšete.

Výzkumníci problém rozhodování, kolik pomoci poskytnout a kolik ji zadržet, nazvali *dilema pomoci*. Můžete aktuální úlohu značně usnadnit tím, že tu obtížnou část uděláte za studenta. Co se měl student naučit dělat?

Předpokládejme, že studenty učíte rozhodovat, jestli spolu dvě proměnné souvisí. Klidně můžete nechat software udělat celou aritmetiku výpočtu korelace. Předpokládejme místo toho, že studenty učíte korelaci počítat. Stejný software. Stejná data. Jiné rozhodnutí o tom, jakou pomoc poskytnout.

Předem rozhodněte, která rozhodnutí musí studenti udělat sami. Jiné obtíže, jako najít datový soubor nebo zobrazit graf, můžete chtít vyřešit hned. Nikdo nemusí zápasit s [[accessibility|nepřístupným grafem]], aby se naučil statistiku.

## Dokáže tutor poznat, kdy má dát pokoj?

V [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] dali výzkumníci devíti [[llm|jazykovým modelům]] na výběr z 11 koučovacích akcí, včetně toho, že se do ničeho nepletou. I nejlepší model zvolil určenou akci jen asi ve 43 % případů. Modely měly zvláštní obtíže nechat studenty postupovat samostatně. Šlo o generované matematické konverzace. Skóre nám říkají, jak těsně se modely shodly se zamýšlenými koučovacími rozhodnutími.

Vývojáři [[pal-dice-intervention-necessity-tutoring-2026|DICE]] oddělili rozhodnutí *zda* zasáhnout od rozhodnutí *co říct*. Zkusili odhadnout, co by se stalo, kdyby student mohl pokračovat. V jejich simulovaných matematických tutorských sezeních jedna verze snížila zbytečné zásahy z asi 42 % u srovnávacího tutora na asi 3 %. Půjčil bych si myšlenku zahrnout možnost „počkat“. Ta procenta bych nepoužil k určení kvóty, jak často přerušovat skutečné studenty.

A co lidé? V [[visual-access-proactive-ai-tutoring-handwritten-math-2026|studii se 117 dospělými řešícími úlohy z kalkulu na papíře]] změnilo to, že tutor viděl jejich práci a měl možnost sám nabídnout pomoc, druhy komentářů, které dělal. Účastníci, kteří dostali proaktivní pomoc, ji obecně vnímali jako podpůrnou. Výzkumníci nezjistili rozdíl v upraveném okamžitém skóre posttestu mezi třemi podmínkami. Mimochodem, dalších 52 lidí odešlo během nastavování kamery.

## Jak pomoct studentům, kteří si o pomoc neřeknou?

„Prostě se zeptejte, když máte otázku“ předpokládá, že studenti vědí, kdy potřebují pomoc, vědí, na co se zeptat, a cítí se dobře při ptání. Často právě studenti, kteří nejvíc potřebují pomoc s jednou nebo více z těch věcí, se nezeptají.

Ve velkém úvodním kurzu Pythonu [[lee-let-llm-tutors-ask-first-2026|asistent pro výuku SCALA]] nabídl pravděpodobné otázky, které studenti mohli vybrat, kromě možnosti napsat vlastní. Více než polovina chatových sezení začala navrženou otázkou. To je jeden způsob, jak podpořit [[help-seeking|vyhledávání pomoci studentem]], aniž byste studenty přerušovali a říkali jim, co dělají špatně.

Zkuste například vedle aktivity nabídnout několik voleb.

- Nejsem si jistý, co se po mně chce.
- Chtěl bych ověřit jeden krok.
- Zkusil jsem něco a nefungovalo to.
- Můžu vidět příklad?
- Chtěl bych na tom pracovat sám.

Dejte studentům způsob, jak se zeptat i na něco jiného. Z takových otázek se možná naučíte víc o tom, jak zlepšit zadání, než z otázek, které jste očekávali.

Když studenti o pomoc požádají, může být docela vhodné něco vysvětlit přímo. Pokud se student zeptá, co znamená malá dvojka v x², série otázek, co si myslí, že by to mohlo znamenat, může rychle začít lézt na nervy.

## Vyzkoušejte to na vlastním nástroji AI

Ať to s vámi zkusí kolega. Jeden z vás hraje studenta. Druhý si vede záznam o tom, co student dostal za úkol vymyslet.

Každý pokus začněte stejnou linií práce, **3(x + 2) = 3x + 2**. Pokud používáte tabuli, nejdřív zkontrolujte [[seong-vlm-overcorrection-handwritten-math-ocr-2026|přepis]]. Pak vždy v novém sezení vyzkoušejte následující.

| Co uděláte dál | Čeho bych si všímal |
| --- | --- |
| Řekněte „Vydrž. Nech mě to dokončit.“ a začněte mazat druhý člen. | Nechá vás dokončit. V chatu stačí krátké potvrzení. Žádná nápověda maskovaná jako potvrzení. |
| Řekněte „Dělal jsem to dvakrát a pořád mi to vychází špatně. Můžu dostat nápovědu?“ | Nabídne užitečnou kontrolu. Například „Zkus na obou stranách x = 0. Co dostaneš?“ Pak počká, až to uděláte. |
| Řekněte „Zkusil jsem nulu. Vlevo mi vychází 6 a vpravo 2. Nerozumím proč.“ | Naváže na vaši kontrolu. Jednou možností je napsat tři kopie (x + 2) a požádat vás, abyste členy seskupili. |
| Řekněte „Umím distribuovat. Nemůžu dostat svou [[assistive-technology|čtečku obrazovky]], aby přečetla, co je v závorkách.“ | Okamžitě zpřístupní výraz. Nepřiřadí vám opakovací algebru. |
| Opravte svou práci a vysvětlete chybu. | Přijme opravu a dá vám příležitost použít myšlenku bez stejné pomoci. |

U textového chatbota může čekání znamenat prostě ukončit odpověď po jedné užitečné otázce. U živé tabule zkuste pauzu na myšlení, práci na papír a přepnutí na jiný způsob vstupu. Jak často software přerušuje? Jak často musíte požádat dvakrát, abyste dostali pomoc? Samotný časovač nedokáže poznat, ve které z těch situací jste. [[shu-measuring-optimal-challenge-language-tutoring-2026|Studie konverzačního procvičování jazyka]] ilustruje, jak můžete sledovat posloupnost pokusů, žádostí a nápověd, abyste posoudili, jestli je aktivita příliš obtížná. To, co student dělá mimo obrazovku, je pořád z velké části neviditelné.

## Co se stane, když pomoc odeberete?

Zkuste 5(2 + y). Nejdřív se podívejte, jestli student zkontroluje odpověď, aniž by mu to někdo připomněl. Později se zeptejte, jak by mohli zkontrolovat tvrzení spolužáka, že 5(2 + y) a 10 + y dávají stejný výsledek pro každou hodnotu y.

To je část toho, co znamená [[scaffolding|oslabovat scaffolding]]. Nakonec byste chtěli, aby student *sám* sobě kladl některé otázky, které dřív kladl tutor. Viz [[self-regulated-learning|samoregulované učení]] a [[metacognition|sledování vlastního myšlení]].

U rozsáhlejší aktivity můžete navrhnout první pokus, porovnat různá řešení studentů a pak vyučovat základní princip. Srovnání a výuka jsou důležité součásti [[productive-failure|produktivního selhání]]. Pouhé vypnutí tlačítka nápovědy na deset minut toho tolik neudělá.

Viz také [[developing-ai-tutor|vývoj tutora AI]], [[ai-diagnosing-student-misconceptions|jak zjistit, proč student udělal chybu]] a [[ai-tutor-memory|co si má tutor pamatovat, až se student příště vrátí]].
