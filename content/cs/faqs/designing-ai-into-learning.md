---
title: "Jak má být AI začleněna do zážitku z učení?"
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
source_updated: "2026-12-03T01:45:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

V osnově modulu je řádek s nápisem „aktivita s AI“ a nikdo nedokáže říct, co nahrazuje. Nebo vás vyučující požádal, abyste do kurzu, který už funguje, přidali [[conversational-ai|chatbota]], a vaším úkolem je umístit ho tak, aby nerozbil tu část, díky které kurz fungoval.

Začněte od cíle učení a od aktivity, která k němu vede. Tentýž model může být scaffolding, [[socratic-method|sokratovský]] partner, čtenář návrhů, [[simulation|simulace]] nebo automat na odpovědi, a to, který z nich dostanete, závisí na návrhu, ne na modelu. Pojmenujte režim, který stavíte, postavte pokus studujícího před jakoukoli pomoc a ponechte v kurzu alespoň jednu cestu, která funguje bez nástroje.

## Stručná verze

**1.** Napište větu o tom, co studující potom dokážou bez nástroje, a poměřujte proti ní každou funkci s AI.

**2.** Seřaďte interakci: studující zkusí, AI podpoří, studující vyhodnotí nebo přepracuje, studující prokáže.

**3.** Pojmenujte režim na žebříku ICAP. Obchvat a scaffolding může být tentýž nástroj na různých příčkách.

**4.** Umístěte AI tam, kde sled kurzu už počítá s konkrétní aktivitou, ne na konec jako bonus.

**5.** Zadržte nástroj, dokud se schopnost formuje, a pak ho vraťte v kontrolním bodu, který student nemůže předstírat.

## Rozhodněte, co studující dělá bez nástroje

Koncept [[pedagogy|Pedagogiky a výukové strategie]] dává test: zachovává tato konfigurace aktivitu, která produkuje zamýšlené učení? Odpovězte na to na papíře, dřív než kdokoli vybere nějakou funkci.

[[finkelstein-principled-ai-education-2025|Rámec zásadového vzdělávání s AI]] vyslovuje obecné pravidlo: technologie má spíše rozšiřovat než vytlačovat lidské schopnosti, které má vzdělávání rozvíjet. Přepsáno do testu pro jeden modul to znamená pojmenovat schopnost, pojmenovat aktivitu, která ji buduje, a zeptat se, zda AI stojí uvnitř této aktivity, nebo vedle ní.

Aplikujte to na jednotlivý úkol, ne jednou na celý nástroj. Ve čtyřech případech zaměřených na učitele se automatizace a augmentace objevily společně: nahrazení zůstalo uvnitř ohraničených analytických dílčích úkolů a augmentace se projevila v tom, co učitel s výstupem udělal, a proto může stejný nástroj jeden krok automatizovat a jiný augmentovat ([[horvers-hybrid-intelligence-automation-augmentation-2026|Horvers et al. (2026)]]).

## Postavte pokus před pomoc

Výchozí vzorec, který přežije střet se skutečnou třídou: **studující zkusí, AI podpoří, studující vyhodnotí nebo přepracuje, studující prokáže porozumění.**

V praxi to znamená žádat první předpověď nebo řešení dřív, než se objeví jakákoli pomoc, a dávat přednost otázkám, nápovědám, příkladům, protiargumentům a [[feedback|zpětné vazbě]] před okamžitým dokončením. Zachovejte [[productive-failure|produktivní selhání]] tam, kde slouží učení. Vyžadujte ověřování závažných tvrzení, zabudujte vysvětlování a [[learning-by-teaching|učení vyučováním]] a podporu postupně stahujte, jak kompetence roste. Ponechte část práce bez AI, aby studující dokázali kalibrovat, co zvládnou sami.

Syntéza [[reducing-ai-misuse|Omezování zneužívání AI]] doporučuje stejný tvar: nejdřív přemýšlet, potom AI, potom reflexe, s vědomými kontrolními body hodnocení.

## Navrhněte pro otázku, kterou student pokládá

Tutor, který odpovídá, ještě není tutor, na kterého se ptají. Ve 112 spontánních otázkách od 18 vysokoškoláků pracujících s LLM tutorem v termodynamice byly otázky, které provázely nejhlubší dialog, monitorovací tahy, tedy kontroly vlastního porozumění uprostřed řešení, a tvořily 11 z 13 odpovědí na nejvyšší úrovni převzetí, zatímco otázky retrospektivního hodnocení byly vzácné (7 ze 112) a této úrovně nikdy nedosáhly ([[kim-student-questioning-physics-tutoring-2026|Kim & Jho (2026)]]). Plyne z toho dvě designová poučení. Nejčastější otázka se týkala podmínek úlohy, ne jejího provedení (32,1 %), takže úloha, která nutí studenty zavázat se k předpokladům, dává monitorování místo, kde se může dít. A protože 318 z 648 zaznamenaných interakcí neobsahovalo žádnou otázku studenta, přičemž tři studenti vytvořili 58 % otázek souvisejících s úlohou, pouhé povolení dotazovat se zasáhne už angažovanou menšinu: tutor musí vyzvat, v rozhodovacím bodě před cestou řešení nebo po nesprávném pokusu.

## Pojmenujte režim, pro který navrhujete

[[thermomix-genai-education-analogy-2026|Analogie kuchyňského robota od Rummelové, Nachtigalla a Panadera]] přerámovává otázku z toho, zda studující používají [[generative-ai|generativní AI]], na to, jak toto používání formuje to, čím se stávají. Promítnuto na [[icap-framework|ICAP]] a [[samr-model|SAMR]] dává žebřík. Úplné přenechání úkolu bez přepracování a bez [[critical-thinking|kritického zapojení]] je pasivní substituce a nese riziko [[cognitive-offloading|ztráty dovednosti a nadměrné závislosti]]. [[prompt-engineering|Upřesňování promptů]] a křížová kontrola výstupů vyžadují [[prior-knowledge|předchozí znalosti]] a [[self-regulated-learning|seberegulaci]], což je aktivní úroveň neboli augmentace. Použití AI k brainstormingu, tvorbě osnovy a hodnocení původní práce je konstruktivní úroveň neboli modifikace. AI jako skutečný dialogický partner pro spoluvytváření a adaptivní zpětnou vazbu je interaktivní úroveň neboli redefinice.

Důsledek je přímý. Tentýž nástroj je na jedné příčce obchvatem a na další [[scaffolding|scaffoldingem]], takže návrhový dokument má pojmenovat zamýšlený režim.

## Umístěte ji tam, kde sled počítá s určitou aktivitou

[[learning-paths-patterns-learning-design-2026|Divjak, Svetec a Horvat]] analyzovali plánovaný sled 29 064 výukových a učebních aktivit v 554 kurzech a našli viditelnou gramatiku návrhu. Aktivity typu osvojování jsou nejčastějším vstupním bodem a největším jednotlivým typem, přes 20 %. Typ učení sleduje zamýšlenou úroveň Bloomovy taxonomie: osvojování klesá z přibližně 50 % na úrovni 1 na přibližně 20 % na úrovni 6 a produkce stoupá nad 20 % na úrovních 5 a 6. Nejsilnější přechod v datech je z hodnocení do diskuse, s hodnotou 0,332.

Z toho plynou dvě poučení pro návrh s AI. Umístěte nástroj tam, kde sled počítá s určitým typem aktivity. A protože se zpětná vazba shlukovala s [[collaborative-learning|spoluprací]], [[group-work|prácí ve skupině]] a přítomností [[teacher-role|vyučujícího]], právě do vrstevnických a synchronních struktur se má podpora s AI zapojit, ne je nahradit.

## Navrhněte hodiny, ne jen sled

[[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] chápe čas jako navrženou oporu, nikoli jako vlastnost studujícího: kurz s vlastním tempem nese týdenní příděl kolem 100 minut s cílem kolem 20 minut denně, připomínky respektující čas, přehled o pokroku a krátkou kontrolu na konci podkapitoly o 3 až 12 otázkách. Výchozí stav, na který tento návrh odpovídá, je krutý: téměř 25 procent z více než 600 studujících začíná až v posledním týdnu a 95 procent z této skupiny neuspěje.

Čtěte to jako návrhový podnět, ne jako prokázaný účinek. Práce srovnává pozdější kurz s dřívějším, místo aby provedla [[rct|kontrolovaný pokus]], takže zlepšení nelze oddělit od změny kohorty a předmětu, a připomínky dost silné na to, aby posunuly dobu studia, jsou také otázkou [[privacy|soukromí]], na kterou musíte odpovědět v sylabu.

## Rozhodněte, co zadržet a kdy to vrátit

[[refrain-amplify-genai-curriculum-2026|Rámec „nejdřív zadržet, potom zesílit“ od Torrese-Sahliho a kolegů]] posouvá tuto otázku na úroveň programu. Generativní nástroj zadržte, dokud se schopnost formuje, a vraťte ho, jakmile ho student dokáže vést, posoudit, co vrací, a odpovídat za to, s kontrolním bodem, který lze jen těžko předstírat, v každém zlomu.

Zařízení se řídí kritériem formování versus [[cognitive-offloading|odklánění]]: jsou povolena tam, kde podporují zapojenou práci, a vyloučena tam, kde odvádějí pozornost. Tím se rozhodnutí o odklánění mění na otázku [[curriculum-design|kurikula]] a [[governance|správy a řízení]], která přichází před návrhem na úrovni kurzu, ne po něm.

## Ověřte, že sladění je skutečné

[[mcinnes-salvaging-constructive-alignment-genai-2026|Diskurzivní analýza od McInnese a kolegů]] provedená na 14 dokumentech s pokyny pro vysokoškolské vzdělávání varuje, že rady rámované efektivitou, jako je používání generativní AI k návrhu výstupů učení, [[rubrics|hodnotících kritérií]] a osnov kurzů, vytvářejí [[assessment|sladění]], které vypadá sladěné, ale opomíjí konstruktivní polovinu. Výstupy, aktivity a hodnocení se generují jako samostatné položky, ne jako vzájemně závislé.

Jejich lékem je přeřazení sledu. Pedagogové by měli rozumět konstruktivnímu sladění natolik, aby dokázali výstup AI vést, vyslýchat a odmítnout dřív, než mu jakoukoli část přenechají, protože přijetí věrohodného povrchu je stejné hodnotící selhání, před kterým vyučující varují studenty. Tam, kde se AI používá, argumentují pro institucionálně ohraničené, [[rag|vyhledáváním rozšířené]] systémy nastavené podle místní politiky a standardů kvality, ne pro obecné výchozí modely natrénované na internetu.

## V čem se instrukční designéři mýlí

Přidání AI se počítá jako intervence. Učení mění aktivita, kterou student vykonává, a AI je jen jednou částí jejího prostředí. Dobře umístěná nápověda a dobře umístěná odpověď mohou běžet na témž modelu a přinést opačné učení.

Napsání povolení je návrhová práce. Povolení určuje, co je dovoleno. Neurčuje sled, režim ani kontrolní bod, a právě ty tři věci rozhodují, zda aktivita přežije.

Cílem přepracování je efektivita. Navrhovat výstupy a kritéria s modelem je rychlé a analýza 14 dokumentů zjistila, že výsledek může vypadat sladěně, i když se jeho části přestaly vzájemně podporovat.

## Co se vám vrátí

**„Studující to stejně použijí, takže navrhovat kolem toho je naivní.“** Použijí, a právě proto je třeba režim specifikovat a učit ho. Modul, který režim pojmenuje, dává studentovi něco, co může dodržet.

**„Nemáme čas přeřazovat celý kurz.“** Pak přeřaďte jeden modul a jedno hodnocení. Zlom „zadržet, potom zesílit“ je jeden kontrolní bod a sled „nejdřív přemýšlet“ jsou tři pokyny na jednom listu.

**„Naše funkce s AI už má ochranné [[guardrails|mantinely]].“** Mantinely omezují, co model říká. Nerozhodují o tom, zda studující nejdřív zkusil, zda se podpora stahuje, ani zda existuje cesta bez AI. To jsou návrhová rozhodnutí ve vašem kurzu, ne nastavení produktu.

## Co udělat tento týden

**1.** Napište pro modul větu o výkonu bez pomoci a umístěte ji nad seznam aktivit.

**2.** U každé aktivity s AI v osnově označte zamýšlený režim ICAP.

**3.** Přesuňte jednu aktivitu s AI tak, aby studující nejdřív zkusil problém sám.

**4.** Vyberte jednu cestu modulem bez AI a označte ji pro studující.

**5.** Pojmenujte jeden zlom, kde je nástroj zadržen, a kontrolní bod, který ho vrací.

## Kam dál

Slovník návrhu nesou [[learning-design|Instrukční design]], [[active-learning|Aktivní učení]] a [[scaffolding|scaffolding]]. Výchozí nastavení na úrovni interakce, která rozhodují, zda navržená aktivita zachová učení, najdete v textech [[reduce-ai-cheating|Jak omezit podvádění s AI]] a [[redesign-assessment-ai-era|Jak přepracovat hodnocení pro éru AI]]. [[designing-educational-ai-software|Navrhování vzdělávacího AI softwaru]] popisuje, jak tytéž zásady omezují software samotný, a [[developing-ai-tutor|Jak vyvíjet efektivního AI tutora]] je překládá do architektury tutora.
