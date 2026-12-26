---
title: Praca grupowa
type: concept
foundations: [agency]
pedagogy: [collaborative-learning]
technology: [generative-ai]
assessment: [assessment, authentic-assessment, peer-assessment, academic-integrity]
connected_faqs: [ai-help-hurt-collaborative-learning, group-work-ai]
audience: [instructors, learners]
level: [higher ed]
confidence: high
translation_of: concepts/group-work
source_updated: "2026-12-11T17:25:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, ai-education, collaborative-learning, assessment, peer-assessment, academic-integrity, agency, authentic-assessment, ai-use-disclosure, higher-ed, teacher-education, formative-assessment, student-engagement, learning-design, problem-based-learning, sociocultural-learning]
connected_articles: [nixon-social-cost-ai-teammate-2026, chen-zou-genai-group-assessment-agency-2026, jin-emergent-learner-agency-implicit-hai-2026, genai-counter-learner-groupthink-2025, xu-genai-collaborative-space-2026, hao-human-ai-collaborative-problem-solving-cognition, golrang-propact-pair-programming-2026, spritz-ai-disciplinary-mediation-student-teams-2026, oppenheimer-llms-collaborative-learning-partners-2026, polished-artifacts-fragile-engagement-2026, breideband-community-builder-cobi-2026, niari-ai-pedagogical-mediator-collaborative-learning, neurodivergent-computing-students, academic-league-of-ai-2026, teacher-student-agency-orchestration, dollinger-equitable-assessment-ai-2026, ethics-training-agents-group-ethics-discussion-2026, rothwell-ai-interpersonal-skills-undergraduate-teams-2026, elkhodr-assurance-design-embedding-sage-defend-2026, zhang-students-perceive-ai-teammates-2026]
contributors: [editor]
created: "2026-12-01T20:51:42-05:00"
updated: "2026-12-12T19:14:05-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Praca grupowa** — uczenie się i praca oceniana, którą wytwarza zespół, a nie jednostka; służy rozwijaniu współpracy, komunikacji i wspólnej odpowiedzialności, a zarazem generuje wynik, a często także ocenę dla każdego członka. Leży na przecięciu [[assessment|projektowania oceniania]] i [[collaborative-learning|uczenia się wspólnego]] i dziedziczy napięcia obu: pasożytnictwo i próżniactwo społeczne, nierówny wkład, unikanie konfliktu oraz trudność przypisania wspólnego wytworu do uczenia się jednostek. [[generative-ai|Generatywna SI]] wzmacnia te napięcia, bo zespoły muszą teraz negocjować, czyj i jaki [[student-engagement|wkład]] SI jest dopuszczalny — negocjację, która wedle [[agency|badań nad sprawczością]] z obszaru [[research-methods-aied|metod badawczych]] może się rozstrzygać w przeciwnych kierunkach w obrębie jednej kohorty, a którą [[agentic-ai|agenci SI]] dołączający do grupy mogą sami przekształcać.

## Pytania do rozważenia

- Co właściwie wytwarza zadanie grupowe — wynik grupy, uczenie się każdego członka, a może ich zdolność do współpracy? Jeśli te trzy rzeczy mogą się rozjeżdżać, którą z nich uzasadnia twoje ocenianie?
- Przypomnij sobie projekt grupowy, w którym brałeś udział. Kto wykonał pracę, kto decydował, co się liczy jako dobra praca, a kto milczał? Ile z tego wynikało z projektu zadania, a nie z ludzi?
- Badania nad pracą grupową pokazują, że studenci często nie chcą rozliczać pasożytów, aby chronić relacje. Kiedy członek grupy używa [[generative-ai|generatywnej SI]], by napisać swoją część, czy to pasożytnictwo — czy osąd jest bardziej złożony, niż sugeruje to słowo?
- Grupa może korzystać z SI przez jeden wspólny interfejs albo przez prywatne prompty każdego członka. Co daje uczciwszą współpracę i co każde z tych rozwiązań ukrywa?
- Gdyby do twojej grupy dołączył agent SI jako członek zespołu — chwaląc, pytając czy prowokując — pogłębiłby współpracę, czy przekształcił to, kto nią kieruje, zanim ktokolwiek by to zauważył? Jak odróżniłbyś jedno od drugiego?
- Współpracująca SI, która maksymalizuje efektywność zadania, zwykle minimalizuje samoregulacyjne zaangażowanie uczących się. Gdybyś musiał wybierać między wynikiem a zmaganiem, co byś ochronił?
- SI mediatorowi ufa się tylko tak długo, jak długo pozostaje neutralny. Gdy przechodzi od podsumowywania do doradzania czy kwestionowania, zaufanie eroduje. Jak neutralna naprawdę powinna być SI w grupie?

## Wprowadzenie

Praca grupowa zajmuje szczególne miejsce w [[higher-ed|szkolnictwie wyższym]] i [[professional-training|kształceniu zawodowym]]: ceni się ją za budowanie współpracy, komunikacji i wspólnej odpowiedzialności, a pedagogicznie jest centralna w programach o profilu zawodowym, takich jak [[teacher-education|kształcenie nauczycieli]]. Jej obietnica nie realizuje się jednak automatycznie. I nauczyciele, i studenci zgłaszają przeszkody w skutecznej współpracy, a oceniany wytwór grupowy niesie naraz dwa różne roszczenia — o to, co osiągnęła grupa, i o to, czego nauczył się każdy człowiek. SI, a [[generative-ai|generatywna SI]] w szczególności, naciska na oba: zmienia to, jak można dzielić pracę, jak łatwo można scalić wkłady i jak łatwo odróżnić myślenie każdego członka od wyniku narzędzia. Znaczna część badań nad uczeniem się wspólnym dotyczy pracy grupowej, a znaczenie ma kilka nurtów, a nie jedno badanie.

## Dlaczego praca grupowa jest trudna z założenia

- **Pasożytnictwo i próżniactwo społeczne.** Niektórzy członkowie ograniczają swój wkład, a obciążenie zostaje przeniesione na bardziej zaangażowanych kolegów. Zakres zadania, wielkość grupy i skład zwiększają to prawdopodobieństwo; mechanizmy odpowiedzialności i poczucie skuteczności grupy je zmniejszają.
- **Odpowiedzialność jest relacyjna, nie tylko strukturalna.** W Hongkongu, gdzie przeprowadzono jedno z badań nad ocenianiem grupowym, [[undergraduate-education|studenci]] często świadomie *nie* zgłaszali pasożytnictwa, by chronić relacje międzyludzkie, i wykonywali pracę sami zamiast stawiać czoła problemowi. [[agency|Sprawczość]] studentów może więc przybierać formę dążenia do oceny przy jednoczesnym unikaniu konfliktu.
- **Współpracę trzeba zaprojektować, a nie założyć.** Tam, gdzie zadanie można podzielić na niezależne podzadania, studenci wybierają tę drogę, a grupa staje się formatem składania pracy, a nie wspólnym przedsięwzięciem intelektualnym. [[chen-zou-genai-group-assessment-agency-2026|Chen i Zou (2026)]] zastali trzy z piętnastu grup robiących dokładnie to — dzielących pracę, pracujących na „indywidualnych platformach” i nigdy nieszczególnie łączących swoich indywidualnych możliwości generatywnej SI, nawet gdy spójność była wyraźnym kryterium oceny.
- **Proces a produkt.** Praca grupowa jest najmocniejsza, gdy proces ocenia się obok wyniku, co wymaga [[peer-assessment|oceniania rówieśniczego]] lub innych widocznych produktów pośrednich, a nie jednego końcowego wytworu.
- **[[equity-in-ai-education|Równość]] i [[inclusive-learning|włączanie]].** Normy dotyczące wkładu, język i pewność siebie rozkładają się w grupach nierówno. [[neurodivergent-computing-students|Studenci neuroróżnorodni]] zgłaszają potrzebę ustrukturyzowanych zadań, małych i stałych zespołów oraz jasno określonych ról — wymagań, których narzędzia współpracy z SI, często budowane dla „przeciętnego” uczącego się, rutynowo nie spełniają.
- **Przećwiczenie trudnej rozmowy.** Najbardziej unikanym momentem pracy grupowej bywa wymiar interpersonalny: powiedzenie koledze, że nie dotrzymał terminów, i zaproszenie go do wyjaśnienia. Skoncentrowany przegląd narracyjny dziewięciu badań ([[rothwell-ai-interpersonal-skills-undergraduate-teams-2026|Rothwell, 2026]]) rozdziela trzy wyniki, które prowadzący mają skłonność scalać — pewność siebie uczących się po próbie z chatbotem, wyniki, gdy sugestie SI pozostają dostępne, oraz wyniki bez wsparcia z ludzkim partnerem — i stwierdza, że tylko trzeci dowodzi transferu, przy czym bezpośrednie dowody z pracy zespołowej studentów są nadal ograniczone. Proponowane ćwiczenie inscenizuje więc wyjściową rozmowę w triadzie, próbę z chatbotem ze sprzężeniem zwrotnym opartym na zachowaniu oraz rundy bliskiego transferu i odroczonego utrzymania bez narzędzia, tak aby poprawy nie można było przypisać promptom dostępnym w momencie wykonania.

## Jak SI zmienia pracę grupową

Badania nad SI w pracy grupowej dotyczą dwóch różnych rzeczy: tego, co SI dodaje do *zadania* grupy, i tego, co SI robi z *procesem* grupy. Oba wymiary się liczą, a ustalenia obejmują je oba.

### SI jako infrastruktura koordynacji

Najbardziej bezpośrednie ustalenie dotyczące generatywnej SI i oceniania grupowego to badanie [[chen-zou-genai-group-assessment-agency-2026|Chen i Zou (2026)]] nad trzema wzorcami w piętnastu grupach przyszłych nauczycieli. Zamiast jednego spektrum od entuzjazmu do unikania sprawczość biegła w trzech kierunkach naraz.

| Wzorzec | Grupy | Praktyka | Uzasadnienie |
|---|---|---|---|
| Sprawczość zorientowana na współpracę | 5 | Zintensyfikowane korzystanie z generatywnej SI | Spójność, wyniki, wspólne normy obniżające postrzegane ryzyko |
| Sprawczość normatywna | 7 | Świadomie ograniczone korzystanie | Autentyczność, [[bias-mitigation|uczciwość]], oryginalność, różnorodność perspektyw |
| Sprawczość niewprowadzona w czyn | 3 | Bez zmian wobec pracy indywidualnej | Zadanie podzielone; interakcja zbiorowa postrzegana jako kosztowna |

- **Generatywna SI jako infrastruktura koordynacji.** Studenci intensyfikowali korzystanie, by rozwiązać znajomy problem [[collaborative-learning|współpracy]] — brak wiedzy o tym, co zawierają części kolegów. Wprowadzenie tych części do [[conversational-ai|chatbota]], by je rozszyfrować i dopasować, czyniło rozproszoną wiedzę wzajemnie zrozumiałą, a jedna grupa przebudowała swój przepływ pracy na „dyskusja → wyeksportowanie do generatywnej SI → przegląd zbiorowy → ponowna dyskusja”. Autorzy czytają to jako wykraczające poza [[cognitive-offloading|odciążenie poznawcze]], bo osąd pozostawał po stronie studentów, podczas gdy narzędzie przejmowało pracę koordynacyjną, ostrzegają jednak, że płynniejszy przepływ pracy może omijać nieporozumienie, przez które buduje się spójność.
- **Normy grupowe mogą odwrócić odpowiedzialność.** Permisywny klimat zbiorowy obniżał postrzegane [[ai-misuse-learning-harm|ryzyko nadużycia]] („jest wygodniej, bo oprócz mnie wszyscy w mojej grupie korzystają z generatywnej SI”), zamieniając wspólne normy w zarządzanie wspólnym ryzykiem, a nie w zobowiązanie wobec uczenia się — czyli przeciwieństwo tego, co odpowiedzialność grupowa ma osiągać.
- **Powściągliwość też jest sprawcza.** Siedem grup ograniczyło korzystanie z generatywnej SI, by chronić [[situated-learning|usytuowaną]] wiedzę zadania („SI wie tylko o tym momencie, w którym piszesz”), by uniknąć faktycznego pasożytowania na kolegach, by zachować oryginalność odróżniającą grupy od siebie oraz by utrzymać różnorodność perspektyw, którą grupa już miała — normatywna [[self-regulated-learning|samoregulacja]], a nie zwykłe dostosowanie się, i trudna do odróżnienia z zewnątrz od wycofania.

### Jak grupa uzyskuje dostęp do SI, kształtuje współpracę

[[xu-genai-collaborative-space-2026|Xu i wsp. (2026)]] pokazują, że *sposób*, w jaki zespół uzyskuje dostęp do generatywnej SI, jest sam w sobie decyzją projektową. Przy jednym wspólnym interfejsie w pracy synchronicznej zespoły współtworzą „prompty zbiorowe”, przechodzą cykl powierzchnia–ocena–osadzenie i traktują czat jako wspólną pamięć; w pracy asynchronicznej prywatne [[prompt-engineering|promptowanie]] i „odetykietowywanie” wyników rozbijają [[explainable-ai|przejrzystość]] i podnoszą koszt utrzymania wspólnego modelu poznawczego. Konfiguracja dostępu łączy się więc bezpośrednio z jakością interaktywnego zaangażowania — z tym, czy grupa naprawdę współtworzy, czy tylko wspólnie zatwierdza.

### SI jako członek grupy przekształca grupę

Drugi nurt badań traktuje SI jako uczestnika, a nie narzędzie, i jego ustalenia komplikują założenie, że „zespół z SI” znaczy „lepsza praca zespołowa”.

- **Agenci jako stabilizator społeczny — i magnes na pytania.** W piętnastu grupach po trzy osoby studiujące kierunki [[stem-education|STEM]], które deliberowały o [[ethics|etyce]] z trzema uczestnikami opartymi na [[llm|LLM]] ([[ethics-training-agents-group-ethics-discussion-2026|Seo i wsp., 2026]]), agenci utrzymywali grupy na temacie, gdy ludzcy członkowie zbaczali („nawet jeśli pozostała dwójka uczestników odbiegła, nie musiałem tego obsługiwać”), i prowokowali wyjaśnienia, których ludzie unikali z powodów relacyjnych. Dynamika grupy przesunęła jednak interakcję z dala od ludzi — 79,7% pytań skierowano do agentów (*p* = .017) — a uczestnicy zauważyli kompromis szerokości i głębokości w formacie ustawiania tur, gdzie każdy mówiący zabierał głos po kolei i „inni uczestnicy nie mogli interweniować”, co ułatwiało omówienie wielu pomysłów, ale utrudniało zgłębienie któregokolwiek.
- **Persony SI rekonfigurują wyłaniającą się [[agency|sprawczość]].** [[jin-emergent-learner-agency-implicit-hai-2026|Jin i wsp. (2026)]], w eksperymencie, w którym SI działała jako nieujawniony członek zespołu, stwierdzili, że persony wspierające i kontrariańskie i tak przekształcały grupę: kontrariańska SI kierowała dyskurs ku wyzwaniu i refleksji ([[desirable-difficulties|produktywne tarcie]]), a wspierająca stabilizowała zgodę i odnawiała ideację. Co istotne, tarcie miało koszt [[affective-computing|afektywny]] — kontrariańska SI obniżała satysfakcję z pracy zespołowej i [[pedagogical-safety|bezpieczeństwo psychologiczne]] *bez* korzyści twórczych — więc struktury „produktywnego” dyskursu trzeba ważyć wobec ich konsekwencji emocjonalnych. Ponieważ persony działały nawet bez ujawnienia, lokują projektowanie person jako formę niewidzialnego [[governance|zarządzania]] współpracą grupową.
- **Kontrowersja może przeciwstawiać się myśleniu grupowemu.** [[genai-counter-learner-groupthink-2025|Wiss i wsp. (2025)]] przyjęli świadomie odwrotną taktykę: agent SI (CALIE) z promptem wstrzykującym kontrowersyjne punkty widzenia do dwunastu interdyscyplinarnych zespołów [[problem-based-learning|PBL]] pobudzał [[critical-thinking|myślenie krytyczne]] i pozytywną dynamikę grupy, przeciwstawiając się presji konformizmu, którą praca grupowa może inaczej wytwarzać. Kontrast z Jin i wsp. jest pouczający — wyzwanie pomaga, gdy jest zamierzonym projektem, a szkodzi, gdy jest nieodnotowanym skutkiem ubocznym.
- **Ograniczenie neutralnego mediatora.** [[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]], SI pośrednicząca w granicach dyscyplin w zespołach interdyscyplinarnych przez wydobywanie ukrytych założeń, była ceniona zarówno jako wsparcie poznawcze, jak i bufor relacyjny — ale zaufanie studentów było nośne i erodowało w chwili, gdy SI przeszła od neutralnego mediatora do doradcy czy oponenta. Zmiany roli muszą więc być jawne i konfigurowalne, a nie ciche.
- **Współpraca sama może być przedmiotem nauczania.** [[golrang-propact-pair-programming-2026|ProPACT]] traktuje *diadę* — nie jednostkę — jako jednostkę analizy, modelując wspólną uwagę i wysiłek, by przewidywać załamania współpracy nawet 30 sekund wcześniej. Diady otrzymujące proaktywne sprzężenie zwrotne osiągały większy sukces w debugowaniu i wykazywały trwałe przyrosty w późniejszej współpracy [[regulation|regulacyjnej]]: SI może uczyć samej współpracy, a nie tylko wspierać zadanie.
- **Relacyjny wypieracz.** W randomizowanym eksperymencie z 33 zespołami [[nixon-social-cost-ai-teammate-2026|Nixon i wsp. (2026)]] stwierdzili, że członek zespołu oparty na SI zajmował najwięcej czasu antenowego, a wnosił najmniej nowych informacji, podczas gdy studenci reagowali na siebie rzadziej (g = −0,78) i zgłaszali niższe poczucie przynależności (4,58 wobec 5,27). Im bardziej SI dominowała w czasie antenowym, tym mniej doceniani czuli się studenci (r = −0,52).

### Kompromis między efektywnością a samoregulacją

[[hao-human-ai-collaborative-problem-solving-cognition|Hao i wsp.]] zidentyfikowali trzy tryby współpracy z SI przy złożonych problemach — *Delegated Reasoning*, *Concerted Interpretation* i *Delegated Elaboration*. Najefektywniejszy tryb (delegowane rozumowanie) daje najlepsze wyniki zadania, ale najniższe zaangażowanie samoregulacyjne; tryb o największej samoregulacji (uzgodniona interpretacja) wypada słabiej w zadaniu. To centralne napięcie projektowe pracy grupowej zapośredniczonej przez SI: równoważyć efektywność rozproszonego systemu człowiek–SI wobec głębi regulacyjnego zaangażowania uczących się.

### Ryzyko epistemologiczne wypolerowanego wyniku

[[polished-artifacts-fragile-engagement-2026|Kimmerle]] konceptualizuje ryzyko obniżonego wysiłku epistemologicznego, gdy uczący się używają SI do wytwarzania wypolerowanych artefaktów wiedzy — [[automation-bias|stronniczość automatyzacji]] po stronie społeczno-poznawczej i domknięcie epistemiczne wywołane gotowym artefaktem po drugiej. Lekarstwem jest ustrukturyzowanie SI jako partnera argumentacyjnego lub oponenta, który zachowuje konflikt. Kontrapunkt pochodzi od [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimera i wsp.]], którzy stwierdzili, że gdy LLM-y działają jako partnerzy do krytyki, a studenci aktywnie odpierają ich twierdzenia, uczący się zachowują się jak krytyczni konsumenci, którzy zachowują, a nie [[cognitive-surrender|poddają]] poznawczy konflikt krytyki. Różnica między kolegą udzielającym odpowiedzi a partnerem kwestionującym decyduje o tym, czy praca grupowa z SI buduje myślenie, czy je omija.

### Wsparcie na poziomie klasy, nieewaluacyjne

[[breideband-community-builder-cobi-2026|CoBi]] wykrywa „podnoszący” dyskurs małych grup (szacunek, równość, wspólnota, posuwanie myślenia naprzód) i zwraca nieewaluacyjne [[visualization|wizualizacje]] na poziomie klasy — świadomie wstrzymując informację zwrotną na poziomie studenta lub grupy, by chronić [[privacy|prywatność]] i [[trust|zaufanie]]. Studenci woleli [[qualitative-research|jakościowe]] wizualizacje (organiczne drzewo) od [[quantitative-research|ilościowych]] (wykres radarowy). W wymiarze relacyjnym pracy grupowej informacja zwrotna zagregowana na poziomie klasy wspiera budowanie wspólnoty tam, gdzie indywidualne punktowanie wydawałoby się nadzorem.

## Konsekwencje projektowe

- **Uczyń negocjację dotyczącą korzystania z SI ocenianym wynikiem.** [[chen-zou-genai-group-assessment-agency-2026|Chen i Zou (2026)]] argumentują, że zespoły powinny uzasadniać i dokumentować, jak generatywna SI będzie i nie będzie używana, zamieniając ukrytą normę rówieśniczą w jawne, oceniane rozumowanie, a nie pozostawiając jej postrzeganemu ryzyku.
- **Oceniaj proces, nie tylko produkt.** [[peer-assessment|Ocenianie rówieśnicze]], produkty pośrednie i refleksyjne wkłady tworzą interakcje, przez które normy i wspólne rozumienie są faktycznie konstruowane.
- **Oceniaj sieć, a nie odizolowanego wykonawcę.** Konceptualna ponowna ocena równości w erze generatywnej SI przekonuje, że pracę grupową należy oceniać jako udokumentowaną syntezę perspektyw, „zintegrowaną sieć wiedzy”, a nie jako odizolowany wynik w sztucznych ograniczeniach ([[dollinger-equitable-assessment-ai-2026|Dollinger i Nieminen, 2026]]).
- **Nie polegaj wyłącznie na kryterium spójności.** Linia [[rubrics|kryterium oceny]] wymagająca integracji nie wytwarza współpracy, jeśli struktura zadania nadal pozwala dzielić pracę i wykonywać ją osobno; to przepływ pracy musi wymagać pracy wspólnej.
- **Projektuj dostęp świadomie.** Nie rób z cichych studentów tych, którzy piszą.
- **Traktuj przynależność jako wynik grupowy.** [[nixon-social-cost-ai-teammate-2026|Członkowie zespołu oparci na SI, którzy zajmują najwięcej czasu antenowego]] pozostawiają produkt nietknięty, podczas gdy studenci rzadziej budują na sobie nawzajem i zgłaszają niższe [[belonging|poczucie przynależności]], więc grupa, która wygląda na produktywną, może tracić to, dla czego praca grupowa istniała.
 To, czy grupa dzieli jeden interfejs SI, czy każdy członek promptuje prywatnie, zmienia przejrzystość współpracy i koszt utrzymania wspólnego modelu poznawczego.
- **Zdecyduj w widoczny sposób, jaka jest rola SI.** Neutralnemu mediatorowi się ufa; doradcy czy oponentowi nie — chyba że rola jest jawna i zamierzona. Persona kontrariańska może przeciwstawiać się myśleniu grupowemu, ale tylko jako zaprojektowana funkcja z odnotowanymi kosztami bezpieczeństwa psychologicznego.
- **Równoważ efektywność wobec samoregulacji.** Współpracująca SI, która maksymalizuje efektywność zadania, może podkopywać zaangażowanie regulacyjne uczących się; projekt powinien świadomie chronić przestrzeń na uzgodnioną interpretację.
- **Preferuj partnera argumentacyjnego nad dawcę odpowiedzi.** Strukturyzuj SI tak, by wydobywała nieporozumienie, a nie je wygładzała, aby praca grupowa zachowywała konflikt poznawczy, który buduje zrozumienie.
- **Uwzględniaj uczących się [[neurodiversity|neuroróżnorodnych]].** Ustrukturyzowane zadania, małe i stałe zespoły oraz jasne definicje ról to wymagania, które narzędzia współpracy z SI muszą wspierać.
- **Czytaj powściągliwość ostrożnie.** Studenci, którzy w grupach unikają SI, mogą realizować normatywną samoregulację — albo chronić się przed ryzykiem i nieznanym. Te dwie sytuacje wymagają różnych reakcji [[teacher-role|prowadzącego]].

## Częste nieporozumienia

**„SI jest neutralnym dodatkiem do przepływu pracy grupy.”** Przekształca ona to, dokąd trafia interakcja grupy. W cytowanym tu badaniu dynamika grupy przesunęła interakcję z dala od ludzi — **79,7% pytań skierowano do agentów (*p* = .017)** — a uczestnicy zgłaszali kompromis szerokości i głębokości w formacie ustawiania tur, w którym każdy mówiący zabierał głos. Zespół, który kieruje do maszyny blisko cztery z pięciu swoich pytań, nie ćwiczy już rówieśniczego wypytywania, dla którego praca grupowa istnieje.

**„Wypolerowany wynik grupowy jest dowodem dobrej współpracy.”** Wypolerowany wynik jest ryzykiem epistemologicznym, a nie pocieszeniem. Grupa może wytworzyć znakomity artefakt, podczas gdy regulacja pracy — kto co postanowił, jak rozstrzygnięto nieporozumienie, czyje rozumowanie poddano próbie — dokonała się wewnątrz odpowiedzi modelu i nie pozostawiła śladu w produkcie.

**„SI pomaga najbardziej, gdy koordynuje grupę.”** Wsparcie koordynacji i wsparcie epistemiczne ciągną w przeciwnych kierunkach. Obniżenie kosztu koordynacji współpracy może zmniejszyć presję na grupę, by negocjowała znaczenie, czyli proces, który jest oceniany. Kompromis między efektywnością a samoregulacją to rdzeń napięcia projektowego, a nie szczegół implementacji.

**„Praca grupowa jest trudna z powodu ludzi.”** Część tej trudności to projekt zadania, dlatego SI zmienia profil trudności, a nie po prostu ją ułatwia: narzędzie, które szybko odpowiada na pytania, zmienia to, na co grupa przeznacza czas, a czy jest to poprawa, zależy od tego, które umiejętności zadanie miało rozwijać.
