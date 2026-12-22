---
title: "Co by měli vyučující vědět o monitorování AI a sběru dat o studentech?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
source_updated: "2026-12-17T09:45:30-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
contributors: [editor]
translation_of: faqs/ai-monitoring-student-data
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

Představte si, že by se vás vedoucí vaší katedry zeptal, kolik studentů k vám tento semestr přišlo během vašich konzultačních hodin.

Nejspíš byste museli odhadovat.

Co kdyby vás požádal o seznam těch studentů spolu s otázkami, které vám každý z nich položil?

A co nahrávka každé z těch konverzací? Odhad, nakolik se každý student zdál úzkostný nebo zmatený? Předpověď, jak je pravděpodobné, že každý z nich kurz neabsolvuje?

Mimochodem, kdybyste studentům předem řekli, že všechny tyto informace budete poskytovat, kolik z nich by k vám přišlo?

Nyní si představte, že do svého online kurzu přidáváte [[intelligent-tutoring|AI tutora]]. Které z výše uvedených věcí byste chtěli vidět na svém učitelském panelu?

**Které z těch věcí se budou zaznamenávat, i když se na panel nikdy nepodíváte?**

## Stručně

**Rozhodněte, co byste pro studenta udělali jinak, kdybyste tu informaci měli. Pak zjistěte, jak málo informací k tomu potřebujete.**

Pokud se 20 studentů zeptá vašeho AI tutora, co míníte výrazem „kriticky hodnotit“, možná budete chtít uvést příklad. Potřebujete jejich jména? Celé jejich konverzace? Míru frustrace každého studenta?

Pokud student chce, abyste se podívali na konkrétní výměnu, dejte mu způsob, jak vám ji poslat.

Automatické skórování pozornosti a emocí bych nechal vypnuté. Nepoužívejte studentovy žádosti o pomoc jako důkaz proti němu při známkování, poradenství ani při rozhodování o přijetí.

**Budou se studenti ještě cítit dobře, když požádají o pomoc, udělají chybu nebo vyzkoušejí nápad, jakmile budou vědět, kdo je sleduje?** To je vzdělávací otázka stejně jako otázka [[privacy|soukromí dat]].

## Co přesně sledujeme?

[[learning-analytics|Analytiku učení]] děláme dlouho před ChatGPT. Informace o studentech můžete použít ke zlepšení kurzu bez AI. A můžete používat [[ai-education|AI ve výuce]], aniž jí dáte jakékoli informace o jednotlivých studentech.

Například předpokládejme, že váš [[edtech-platform|systém pro řízení výuky]] hlásí, že student neotevřel 4. kapitolu.

- **Co bylo zaznamenáno?** Neexistuje záznam o tom, že student otevřel odkaz na 4. kapitolu ve vašem kurzu.
- **Co jsme z toho usoudili?** Student si četbu nepřečetl.
- **Co jsme s tím udělali?** Strhli jsme body za účast.

Co když si student první týden výuky stáhl celou učebnici?

Software mohl vést naprosto přesný záznam. Chybu jsme dodali my. AI dokáže automatizovat i poslední dva kroky.

A předpokládejme, že student četbu *opravdu* neudělal. Reagovali byste jinak, kdybyste zjistili, že odkaz na 4. kapitolu byl rozbitý pro všechny, kdo používají telefon?

## Jaké druhy studentských dat se někdy shromažďují?

Co konkrétní nástroj **pozoruje, odvozuje, ukládá a sdílí**, mohou být čtyři různé věci. Tyto příklady pocházejí z různých produktů a výzkumných projektů. Zkontrolujte, které funkce vaše instituce skutečně používá.

| Data | Co se může shromažďovat nebo odvozovat? | Co se může pokazit a co byste mohli udělat jinak? |
| --- | --- | --- |
| Aktivita v kurzu | Přihlášení, kliknutí, čas na stránce, pauzy ve videu, docházka a příspěvky v diskusi. | Nechat stránku otevřenou může vypadat jako hodiny studia. Požádejte studenty, aby použili nějaký nápad z četby. |
| Studentská práce a procvičování | Odpovědi, chybné pokusy, žádosti o nápovědu, návrhy, revize, kód a zpětná vazba. | Když studentům počítáte každou chybu, dáváte jim docela dobrý důvod procvičovat jinde. Řekněte jim, které pokusy se počítají, a oddělte procvičování od známkování. |
| Konverzace a soubory | Prompty, odpovědi, názvy chatů, audio, přepisy, nahrané práce, fotografie a dokumenty. | Student může zmínit postižení, rodinný problém nebo osobní informace někoho jiného. Nechte studenta sdílet vybranou výměnu. Zkontrolujte, kdo může získat zbytek. |
| Psaní a aktivita na počítači | Rytmus psaní, pauzy, vložený text, úpravy, přepínání oken a snímky obrazovky. | Student může text skládat offline, používat diktování nebo se přepnout na schválenou referenci. Než vyvodíte závěry o autorství, zeptejte se na práci. |
| Informace o účtu, zařízení a poloze | E-mailové adresy, IP adresy, identifikátory zařízení, soubory cookie, časy přihlášení a někdy také záznamy o poloze nebo o kampusové Wi-Fi. | Záznamy shromážděné k řešení problémů s připojením lze zkombinovat a sledovat podle nich něčí pohyb. Omezte přístup a vylučte nesouvisející použití. |
| Prostředí u zkoušky | Záznamy z webkamery a mikrofonu, skeny místnosti, hlasy v pozadí a další lidé, kteří jsou náhodou doma. | Spolubydlící se do vašeho kurzu nikdy nezapsal. Zvažte variantu pod dohledem na kampusu nebo jiný způsob, jak prokázat dovednost. |
| Identitní a biometrická data | Fotografie z průkazů, porovnávání obličejů nebo číselné zpracování obličeje či hlasu používané k rozpoznání osoby. | Neúspěšné porovnání může studenta uzamknout mimo zkoušku. Nabídněte jiný způsob, jak rychle ověřit totožnost. Zeptejte se, zda systém uchovává znovupoužitelný biometrický záznam. |
| Pozornost a emoce | Pohled, pohyby hlavy, výrazy tváře, hlas nebo volba slov používané k odhadu nudy, úzkosti, pozornosti či zmatení. | Pohled dolů při počítání úlohy na papíře může vypadat jako nepozornost. Požádejte studenty, aby vám ukázali, jak k úloze přistoupili. |
| Fyziologické signály | Tepová frekvence, vodivost kůže nebo v některých výzkumných prostředích elektrická aktivita mozku zaznamenaná pomocí [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Změna vzrušení má mnoho možných vysvětlení. Zeptejte se, jaké vzdělávací rozhodnutí vůbec ospravedlňuje shromažďování tělesného signálu. |
| Kombinované záznamy a predikce | Známky, historie zápisů, poznámky z poradenství a záznamy o finanční pomoci zkombinované s daty o aktivitě k předpovědi ukončení studia nebo doporučení kurzu. | Odhad může studenta následovat do jiného kurzu nebo ovlivnit doporučení poradce. Ukažte důkazy, nechte studenty je opravit a určete, kdy predikce přestává platit. |

A co rasa, věk, postižení nebo první jazyk? Možná máte dobrý důvod zkontrolovat, zda systém častěji označuje jednu skupinu studentů než jinou. Dejte lidem oprávněným k této analýze jen informace, které potřebují. To neznamená, že doučovací software potřebuje znát stav postižení studenta, aby mu nabídl nápovědu.

Jeden snadno přehlédnutý zdroj studentských dat jste **vy**. Vložili jste někdy studentův e-mail, příspěvek v diskusi nebo zadání do nástroje AI, aby vám pomohl odpovědět?

I když odstraníte jméno, jak anonymní je e-mail od jediného studenta ve vaší úterní večerní klinické skupině, který minulý týden chyběl na praxi? O vysvětlení politiky náhrad byste mohli požádat pomocí smyšleného příkladu.

## Jak bych mohl použít analytiku učení ke zlepšení své výuky?

Předpokládejme, že se třídy zeptáte, kolik bude stát učebnice za \$100, pokud cena vzroste o 20 % a poté klesne o 20 %.

Docela dost jich odpoví \$100.

Zajímalo by mě proč. Zde je prompt, který můžete zadat AI asistentovi, aniž byste mu dali známkovou knihu.

> Moji studenti si myslí, že 20% nárůst následovaný 20% poklesem nechá cenu nezměněnou. Navrhněte dvě možná vysvětlení jejich odpovědi a jednu otázku, která by mi pomohla je rozlišit.

Například myslí si studenti, že se ta dvě procenta automaticky vyruší, nebo mají potíže s výpočtem druhého procenta?

Zkuste se zeptat: „Kolik je 20 % z \$120?“

Nyní nechte studenty vysvětlit, proč cena vzrostla o \$20 a klesla o \$24, takže vám zbyla učebnice za \$96. O týden později zkuste podobnou otázku s navýšením a snížením platu.

Právě jste použili informace o svých studentech k posouzení účinnosti *své výuky*.

V [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|studii matematického doučovacího systému ASSISTments]] výzkumníci náhodně povzbuzovali některé učitele, aby se podívali na zprávu o zadání. Našli důkazy, že prohlédnutí zprávy pomohlo více studentům dokončit další zadání. Nenašli spolehlivé zlepšení v míře učení použité ve studii.

Pokud se skutečně potřebujete obrátit na jednotlivého studenta, kterou zprávu byste raději dostali?

> Náš systém včasného varování vás identifikoval jako studenta s nízkou angažovaností a vysokým rizikem neúspěchu.

> Nevidím vaše první zadání ve známkové knize. Pokud jste ho odevzdali, dejte mi prosím vědět, abych mohl zkontrolovat, co se stalo. Pokud máte potíže začít, pomohlo by, kdybychom společně prošli první otázku?

Mimochodem, potřebovali jste AI k odeslání té druhé zprávy?

## Co když je systém včasného varování přesný na 90 %?

Předpokládejme, že jsme systém vyhodnotili pomocí záznamů z minulého semestru. Dali jsme mu jen informace, které by byly k dispozici týden před termínem odevzdání zadání. Ze 100 studentů jich 10 zadání nesplnilo.

Systém správně identifikuje 90 % studentů, kteří je nesplnili, a 90 % těch, kteří je odevzdali.

**Kolik ze studentů, kteří byli označeni, zadání skutečně nesplnilo?**

| Co se stalo | Označeno | Neoznačeno |
| --- | ---: | ---: |
| Zadání nesplněno | 9 | 1 |
| Zadání odevzdáno | 9 | 81 |

**Polovina.** Devět z 18 upozornění byly falešné poplachy. Systému také unikl jeden student, kterému by mohla pomoct nějaká pomoc.

Tady je další způsob, jak být přesný na 90 %. Předpovězte, že zadání odevzdá *úplně každý*.

Toto jsou smyšlená čísla. Požádejte svého dodavatele, aby vyplnil stejnou tabulku pomocí dat z kurzů, jako je ten váš. Zeptejte se, kdo je označen zbytečně a kdo je přehlédnut. V [[fairness-theatre-early-warning-systems-2026|preprintu využívajícím 168 550 záznamů z ontarijské vysoké školy]] výzkumníci vyzkoušeli šest způsobů, jak zrekonstruovaný systém včasného varování udělat spravedlivějším. Některé změny přesunuly chyby z jedné skupiny na druhou. Žádná problém konzistentně nevyřešila.

Použili byste těchto 18 upozornění k odeslání připomínky? K zapsání varování do poradenského záznamu každého studenta? K doporučení změny studijního oboru?

Mimochodem, kolik by stálo připomenout všem 100 studentům, že je zadání ke splnění?

Jakmile začnete kontaktovat studenty, objeví se další komplikace. Pokud student odevzdá zadání *proto*, že jste ho kontaktovali, byl to falešný poplach? Porovnejte nový přístup s obvyklým kontaktem se studenty. Zjistěte, kdo dostal užitečnou pomoc včas, kdo práci dokončil a co se naučil. Zachovejte způsob, jak mohou studenti požádat o pomoc bez ohledu na to, zda byli označeni.

## Nepomohlo by vědět, kdy jsou studenti zmatení?

Jistě. Také bych chtěl vědět, *v čem* jsou zmatení.

Předpokládejme, že sledujete studenta, jak řeší matematickou úlohu. Student se zamračí, odvrátí pohled a přestane psát. Má ho AI tutor přerušit? Dát mu nápovědu? Zjednodušit úlohu?

Co když to student měl právě vyřešit?

Jedním ze způsobů, jak to zjistit, je dát studentovi na výběr.

> Chcete nápovědu, podobný příklad, nebo trochu víc času?

To můžete udělat, aniž byste zapnuli webkameru.

[[affective-computing|Afektivní výpočty]] zahrnují snahy odvodit pocity z výrazů tváře, hlasu a chování. [[sensor-and-gaze-analytics|Sledování očí]] může odhadnout, kam jste se dívali. Co by bylo potřeba k prokázání, [[student-engagement|zda jste byli zapojeni]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] klade otázku, kterou stojí za to zvážit. Čí způsob vyjadřování zájmu, nepohodlí nebo respektu jsme systém naučili rozpoznávat? Jak příjemné by vám bylo, kdyby vaše známka za účast závisela na tom, že navážete oční kontakt v očekávané míře?

A samotná kamera může změnit to, co se snažíte pozorovat. V [[fernando-multi-agent-scaffolding-articulation-gap-2026|studii 31 studentů procvičujících technické pohovory]] asi třetina uvedla, že se cítila nesvá, protože webkamera sledovala jejich reakce.

Jsou tu ještě dvě další otázky, které, myslím, máme tendenci zaměňovat.

- Důvěřujete AI tutorovi, že vám pomůže s angličtinou?
- Důvěřujete mu, že pozná, jak se cítíte, a tuto informaci hlásí vašemu učiteli?

V [[ironsi-emotional-data-privacy-ai-elt-2026|Ironsiho průzkumu mezi 112 studenty prvního ročníku]] po 15minutovém předvedení studenti viděli potenciální přínosy a vyjádřili obavy o emoční soukromí. Větší obavy o soukromí šly ruku v ruce s menší důvěrou v interpretace softwaru. Šlo o studii vnímání studentů. Netestovala, zda software dokáže poznat, jak se kdo cítí.

V [[huang-trust-emotions-agency-ai-language-2026|jiném průzkumu mezi 732 studenty jazyků]] větší důvěra ve zpětnou vazbu AI šla ruku v ruce s pocitem větší kontroly nad vlastním učením. Co by se stalo s tou důvěrou, kdybyste k nástroji, který už studentům pomáhá, přidali emoční monitoring?

## Co když mě znepokojuje podvádění?

Předpokládejme, že vaše služba [[remote-proctoring|online dohledu nad zkouškami]] hlásí, že se student během zkoušky 14krát podíval mimo obrazovku.

**Kolikrát by se čestný student podíval mimo obrazovku?**

Povolili jste papír na poznámky? Kde měl student kalkulačku? Mohli přečíst celou otázku bez rolování? Zkusili jste zkoušku absolvovat sami za stejných podmínek?

[[harerimana-remote-proctoring-nursing-scoping-2026|Přehled o vzdáleném dohledu ve vzdělávání zdravotních sester]] popisuje škálu dat, která tyto systémy shromažďují. Ověřit, kdo skládá zkoušku, a dvě hodiny nahrávat vše, co se děje v jeho pokoji, jsou dvě samostatná rozhodnutí.

S příznakem od dohledu bych nakládal podobně jako se skóre [[ai-detection|AI detektoru psaní]]. Ani jedno bych nepoužil jako důkaz nepatřičného jednání. Zkontrolujte příslušné důkazy, soukromě vysvětlete obavu a dejte studentovi možnost se vyjádřit, než rozhodnete. Zajistěte včasné odvolání k někomu, kdo může výsledek změnit a záznam opravit.

Pokud potřebujete zjistit, zda studenti umějí interpretovat laboratorní výsledek, zkuste jim dát trochu jiný výsledek a zeptat se, co by ve své interpretaci případně změnili. To je otázka o tom, [[assessment-validity|co hodnocení skutečně měří]].

## Chat neukládáme. Co dalšího by se někdo mohl dozvědět?

Předpokládejme, že název konverzace studenta zní „Jak řeknu svému učiteli, že žiju v autě?“

Jak velkou část konverzace byste museli přečíst?

V [[bekos-contextual-leakage-ai-chat-platforms-2026|preprintu z roku 2026, který hlásí audit 42 webových stránek s AI chatem]] výzkumníci zjistili, že 21 z nich posílalo názvy konverzací sledovacím nástrojům třetích stran. Devět posílalo skutečný text promptů. Testovali směs obecných a specializovaných stránek, včetně vzdělávacích nástrojů, se souhlasem se sledováním aktivovaným. Verze vaší instituce může být nastavena jinak. Požádejte svůj IT personál, aby to zkontroloval pomocí testovacího účtu.

A co když společnost chat smaže, ale ponechá si shrnutí, odhad finanční situace studenta nebo skóre rizika částečně založené na té konverzaci?

**Odvozený závěr o studentovi je také informace o studentovi.** Zahrňte ho, když se ptáte, kdo má přístup, co se opravuje a co se maže.

Je tu etický problém, i když je každé slovo přesné a informace jsou uloženy bezpečně. Student může být docela ochotný sdílet tu konverzaci s někým, kdo mu může pomoct najít bydlení. Chtěl by ji sdílet s vyučujícím, který rozhoduje o tom, kdo získá konkurenceschopnou stáž?

## Nesouhlasili studenti s tím?

Co se stane, když kliknou na „Nesouhlasím“?

Pokud je odpověď, že nemohou dokončit zadání, co jste zjistili o jejich ochotě být sledováni?

V [[karran-multi-stakeholder-responsible-ai-2025|studii zahrnující 1 198 studentů, učitelů a rodičů]] účastníci zvažovali čtyři způsoby použití AI, včetně odpovídání na otázky, doučování, známkování a poskytování emoční podpory. To, co lidé považovali za přijatelné, se lišilo podle aplikace a podle toho, kdo byl dotazován. Byl bych opatrný u průzkumu na kampusu, který se jen ptal, zda lidé podporují „používání AI ve vzdělávání“.

Dejte studentům možnost se vyjádřit k tomu, co se sdílí. V [[ko-hughes-vsd-student-centered-its-2026|projektu doučování na komunitní vysoké škole]] studenti chtěli kontrolu nad tím, co jejich vyučující mohou vidět. Vyučující chtěli dost informací, aby mohli pomoct. Jeden design, který bych zkusil, je tlačítko **„Sdílet tuto otázku s mým vyučujícím“**. Ukažte studentům přesně, co se odešle, nechte je to upravit a řekněte jim, kdy mají čekat odpověď.

To je také způsob, jak podpořit [[help-seeking|chování vyhledávající pomoc]] a dát studentům určitou [[agency|kontrolu nad jejich učením]]. Pokud musím přemýšlet, zda otázka nesníží moji známku, možná si ji raději nechám pro sebe.

### Co bych mohl říct svým studentům?

Zde je hypotetický příklad pro volitelný nástroj na procvičování. Než ho upravíte pro svou třídu, zkontrolujte každý slib, včetně těch 30 dní.

> Můžete procvičovat, jak často chcete. Vidím, které otázky daly třídě nejvíc zabrat. Vaše jednotlivé konverzace nevidím, pokud mi sami nepošlete část některé z nich. Vaše pokusy z procvičování a žádosti o nápovědu se do známky nepočítají.
>
> Společnost, která tutora provozuje, uchovává chaty 30 dní kvůli řešení problémů. Její podpůrný personál je může vidět. Prosím, neuvádějte jména a osobní údaje. Můžete místo toho použít cvičné úlohy a vysvětlení odpovědí v kurzu, bez vlivu na známku.
>
> Pokud byste chtěli pomoct, myslíte si, že je záznam špatný, nebo byste chtěli vědět víc o tom, co se ukládá, pošlete mi soukromou zprávu v kurzu.

Pokud nemůžete vyplnit část toho vysvětlení, právě jste našli otázku, kterou se zeptat, než nástroj zadáte.

## Na co bych se zeptal lidí, kteří software vyvíjejí nebo nakupují?

Požádal bych je, aby **sledovali otázku jednoho smyšleného studenta od okamžiku, kdy ji napíše, až po její smazání**. Použijte testovací účet. Otevřete pohled studenta, pohled vyučujícího a pohled administrátora. Pak zjistěte, co může vidět společnost a jakékoli další společnosti, které používá.

[[tettegah-beets-responsible-ai-2026|Tettegah navržený rámec BEETS]] spojuje [[bias-mitigation|zkreslení]], [[equity-in-ai-education|spravedlnost]], [[ethics|etickou odpovědnost]], [[trust|důvěru studentů]] a bezpečnost. Zde je návod, jak bych ho použil na AI tutora, který označuje studenty, kteří opakovaně žádají o pomoc.

| Problém | Na co bych se zeptal |
| --- | --- |
| Zkreslení | Změní se označení, když student položí stejnou otázku v druhém jazyce, použije diktování nebo potřebuje delší čas na psaní? Otestujte to. |
| Spravedlnost | Kdo díky tomu získá tutora? Kdo je přesunut k jednodušší práci? Co se stane se studenty, kteří mají potíže a nikdy se nepřihlásí? |
| Etika | Povzbuzovali jsme studenty, aby žádali o pomoc. Rozhodli jsme také, že přijímací komise uvidí, jak často se ptali? Kdo by mohl takovou změnu schválit? |
| Důvěra | Mohou studenti zjistit, proč byli označeni, nesouhlasit a vidět, co se s tím udělalo? Zeptali by se na další otázku? |
| Zabezpečení | Může záznam vidět vyučující z jiné skupiny, bývalý zaměstnanec nebo někdo s přeposlaným odkazem? Co se stane se staženými kopiemi? |

**Pokud učíte nebo navrhujete kurzy**, zkuste aktivitu jako student. Vypněte zbytečný monitoring. Ujistěte se, že když student odmítne volitelnou funkci, zůstane mu srovnatelný způsob účasti, se stejnými kredity, termíny a přístupem k pomoci. Zachovejte individuální úpravy.

**Pokud vyvíjíte vzdělávací software**, oddělte informace potřebné k poskytnutí nápovědy hned od toho, co se o člověku uloží. Pokud možno zpracovávejte informace v zařízení studenta a po použití je zahoďte. Zkontrolujte logy, sledovací nástroje třetích stran a exporty, zda neobsahují kopie. Volitelný monitoring nechte ve výchozím nastavení vypnutý. Umožněte uživatelům zkontrolovat, co systém odvodil, a požádat o opravu. Otestujte, co se stane po opravě. Nedá zítřejší automatická aktualizace chybný štítek zase zpátky?

**Pokud spravujete program nebo nakupujete software**, ve smlouvě určete, kdo může používat jaký typ dat, pro jaký účel a jak dlouho. Vylučte reklamu a neoprávněné opětovné použití pro trénink modelů nebo výzkum. Zahrňte subdodavatele, oznámení incidentů, zálohy, exporty a smazání po skončení smlouvy. Požádejte někoho, aby smazání předvedl. Naplánujte čas pro personál na kontrolu upozornění a reakci studentům.

**Pokud kontrolujete upozornění**, když to jde, podívejte se na podkladovou práci dřív, než si přečtete doporučení AI. [[human-in-the-loop-ai|Lidská kontrola]] toho moc nezmůže, když má hodnotitel pět sekund, červenou ikonu a žádnou pravomoc nesouhlasit.

### A co zákony a institucionální politiky?

Projděte s personálem své instituce pro soukromí, [[accessibility|digitální přístupnost]] a právo [[regulation|pravidla, která platí tam, kde učíte]]. Zeptejte se, které záznamy se musí uchovávat, jaké použití je povoleno a kdy je třeba informovat studenty nebo [[parents-and-families|rodiny]] či požádat o povolení. Uchovávejte povinné záznamy odděleně od volitelného monitoringu. Pokud pracujete s dětmi, vysvětlete jim tento postup slovy, kterým rozumějí, i když rozhodnutí dělá dospělý.

V USA začněte u materiálů ministerstva školství ke [soukromí studentů a vzdělávacím technologiím](https://studentprivacy.ed.gov/privacy-and-education-technology) o FERPA a u [pokynů Federální obchodní komise k ochraně soukromí dětí na internetu a školám podle COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). V Evropské unii [čl. 5 odst. 1 písm. f) zákona o AI](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) zakazuje používat AI k odvozování emocí z biometrických dat ve vzdělávacích institucích, s omezenými výjimkami ze zdravotních nebo bezpečnostních důvodů.

Vaše instituce se také může rozhodnout vyloučit určitou praxi ve své [[educational-policy-ai|politice AI]], i když je právně přípustná.

## Ještě jedna otázka

Předpokládejme, že počet studentů, kteří žádají vašeho AI tutora o pomoc, klesne o polovinu týden poté, co jim řeknete, že jejich konverzace můžete číst.

Zlepšili se vaši studenti v předmětu najednou?

Pokud hodnotíte nový systém, zeptejte se studentů soukromě také na to, co *přestali* dělat. Zahrňte studenty, kteří s jeho používáním skončili. Předem se dohodněte, kdo může na odpovědi reagovat. Pokud monitoring studenty odrazuje od procvičování, kladení otázek nebo přiznání, že jsou zmatení, vypněte ho, dokud to neprošetříte.

Zapojte studenty do rozhodování o tom, [[governance|co se stane s jejich daty]]. Stejně jako u vašich konzultačních hodin je dobrým místem pro začátek [[pedagogical-safety|vytvořit prostředí, kde je bezpečné položit otázku]].

## Kam dál

- [[ai-bias-fairness-education|Jak můžeme rozpoznat a řešit zkreslení ve vzdělávací AI?]]
- [[ai-anxiety-wellbeing|Jak AI ovlivňuje úzkost a well-being studentů?]]
- [[should-we-use-ai-detectors|Máme používat AI detektory?]]
- [[adopting-ai-options-and-issues|Co bychom měli zvážit při zavádění nástrojů AI?]]
- [[institutional-ai-policy|Jak napsat a zavést institucionální politiku AI?]]
- [[checking-whether-educational-ai-works|Jak poznáme, zda vzdělávací AI funguje?]]
- [[equity-ethics-pedagogical-safety-research|Jak mají výzkumníci řešit spravedlnost, přístupnost, soukromí, etiku a pedagogickou bezpečnost?]]
