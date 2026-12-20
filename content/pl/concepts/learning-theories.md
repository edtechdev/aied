---
title: Teorie uczenia się
type: concept
foundations: [learning-design]
pedagogy: [behaviorism, learning-theories, metacognition, self-regulated-learning]
technology: [generative-ai]
level: [higher ed]
confidence: high
connected_faqs: [research-gaps-aied]
connected_concepts: [behaviorism, cognitive-psychology, constructivist, metacognition, distributed-cognition, self-regulated-learning, self-determination-theory, self-efficacy, motivation, sociocultural-learning, scaffolding, transfer-of-learning, learning-gains, desirable-difficulties, active-learning, experiential-learning, collaborative-learning, embodied-learning, cognitive-offloading, learning-design, learning-sciences, philosophy-of-ai-in-education, ai-education, pedagogy]
connected_articles: [yan-agentivism-learning-theory-ai-2026, deceptive-overgeneralization-adaptive-learning-2026, airis-hybrid-human-ai-cognition-2026, voicu-ai-interpretive-cognition-ssh-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, self-directed-growth-generative-ai-learning-analytics, generativism-learning-theory, ai-vocational-education-training-review, genai-educational-outcomes-meta-analysis, elsayed-pedagogical-symbiosis-posthuman-learner, videla-embodied-ai-education-choreography, generative-ai-mediational-agent-sociocultural-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, rachatasumrit-example-problem-ratio-2026, saranya-pedagogical-practices-genai-learning-theories-2026]
translation_of: concepts/learning-theories
source_updated: "2026-11-24T01:20:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T21:47:15-05:00"
updated: "2026-12-01T21:47:15-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Teorie uczenia się** — rodzina ram wyjaśniających, jak zachodzi uczenie się, oraz pojęcie nadrzędne dla idei związanych z teorią. W [[ai-education|SI w edukacji]] teorie uczenia się kształtują zarówno to, jak projektuje się systemy SI (jaką pedagogikę ucieleśniają), jak i to, jak dziedzina interpretuje, czy SI „działa": to samo narzędzie może być rusztowaniem w założeniach [[constructivist|konstruktywizmu]], silnikiem wzmocnień w [[behaviorism|behawioryzmie]] albo zagrożeniem obciążeniem poznawczym w teorii obciążenia poznawczego.

## Pytania do rozważenia

- Pomyśl o tutorze SI lub systemie adaptacyjnym, którego używałeś lub który widziałeś. Jakie założenia przyjmował o tym, jak ludzie się uczą — nagradzał poprawne odpowiedzi (behawioryzm), budował rozumienie (konstruktywizm) czy zarządzał wysiłkiem umysłowym (obciążenie poznawcze)? Czy jego twórcy kiedykolwiek te założenia wyrazili?
- Przez dziedzinę przebiega powracająca luka: dyskurs wyznaje konstruktywizm, podczas gdy wdrożenia SI domyślnie sięgają po mechanikę ćwiczeń i informacji zwrotnej. Gdzie widziałeś narzędzie, które twierdziło, że wspiera głębokie uczenie się, a w istocie tylko wzmacniało powierzchowne odpowiedzi?
- To samo narzędzie SI może wyglądać na sukces w jednej teorii, a na porażkę w innej — zawyżone oceny zadań domowych czytają się jako uczenie się w behawioryzmie, ale jako porażka w budowaniu trwałego rozumienia w konstruktywizmie. Która soczewka jest uczciwsza przy ocenie, czy uczniowie faktycznie się nauczyli?
- Ponieważ każdy tutor SI ucieleśnia jakąś teorię, czy jego projektanci to przyznają, czy nie, pytanie „czy to działa?" może być niewłaściwe. Jakie pytanie lepiej zadać o edukacyjną SI, zważywszy na teorie, które mogłaby ucieleśniać?
- Generatywna SI skłania edukatorów do rozważania nowych teorii — jak uczenie się jako iteracyjne współkonstruowanie między ludźmi a SI albo SI jako partner poznawczy przez całe życie. Czy wzrost SI naprawdę wymaga nowych teorii uczenia się, czy istniejące wciąż wystarczają?
- Pomiar przyrostów uczenia się sam jest „nasycony teorią": instrument zbudowany na jednej teorii może nie uchwycić przyrostów, które przewiduje inna. Jak dwóch badaczy o różnych zobowiązaniach teoretycznych mogłoby spojrzeć na te same dane i dojść do przeciwnych wniosków o tym, czy narzędzie SI zadziałało?

## Wprowadzenie

Teorie uczenia się to pojęcie nadrzędne dla pedagogicznych założeń stojących za SI w edukacji. Leżą w sercu dziedziny, ponieważ każdy tutor SI, system adaptacyjny i narzędzie informacji zwrotnej ucieleśnia założenia o tym, jak ludzie się uczą, niezależnie od tego, czy projektanci je wyłożą. Każda teoria ma własną literaturę, a razem tworzą soczewkę pojęciową, przez którą ocenia się projekt i efekty SI. Dziedzina badawcza, która testuje te ramy, jest odrębna: [[learning-sciences|nauki o uczeniu się]] badają uczenie się empirycznie przez eksperymenty, próby w klasie i [[design-based-research|badania oparte na projektowaniu]], i traktują teorię jako coś do potwierdzenia lub obalenia, podczas gdy literatura teoretyczna sama wyznacza ramy. Wyrażenie w liczbie pojedynczej „learning science" nazywa ten wątek teoretyczny.

## Krajobraz teorii uczenia się

W badaniach nad edukacją z SI powraca kilka rodzin teorii uczenia się, każda z własnymi pojęciami:

- **Klasyczne teorie uczenia się.** [[behaviorism]] (uczenie się jako obserwowalna zmiana zachowania przez wzmocnienie oraz ćwiczenie z powtórzeniami) i [[constructivist|konstruktywizm]] (uczenie się jako aktywne konstruowanie wiedzy) to dwa bieguny, które najczęściej powracają w badaniach nad SI. Dziedzina często wykazuje lukę „konstruktywizm z nazwy, behawioryzm w praktyce", gdzie dyskurs głosi konstruowanie, ale wdrożenia SI domyślnie sięgają po mechanikę ćwiczeń i informacji zwrotnej.([[ai-vocational-education-training-review|Deutscher i in., 2026]]) [[cognitive-psychology|Kognitywizm]] to trzeci klasyczny biegun — uczenie się jako zmiana wewnętrznych reprezentacji umysłowych — i teoria najbardziej odpowiedzialna za charakterystyczne wkłady AIED ([[knowledge-tracing|śledzenie wiedzy]], [[cognitive-diagnosis|diagnoza poznawcza]], [[student-modeling|modelowanie uczącego się]], [[intelligent-tutoring|inteligentne tutorowanie]]).
- **Teorie społeczno-kulturowe i rozwojowe.** [[sociocultural-learning|Uczenie się społeczno-kulturowe]] zakłada, że uczenie się i rozwój powstają przez uczestnictwo społeczne i są zapośredniczone przez narzędzia kulturowe oraz osoby bardziej kompetentne — obejmując [[sociocultural-learning|strefę najbliższego rozwoju]], [[scaffolding|rusztowanie]], terminowanie, wspólnoty praktyki i [[distributed-cognition|poznanie rozproszone]]. W erze SI [[generative-ai|generatywna SI]] jest coraz częściej ujmowana jako *agent zapośredniczający*, który zarówno pośredniczy w działaniu, jak i generuje warunkowe wkłady w interakcję.([[generative-ai-mediational-agent-sociocultural-2026|Warschauer i in., 2026]])
- **Poznanie i architektura poznawcza.** [[cognitive-psychology|Psychologia poznawcza / kognitywizm]] to rama tej rodziny: teoria obciążenia poznawczego (jak ograniczenia pamięci roboczej kształtują nauczanie), teoria procesów dualnych (szybkie przetwarzanie intuicyjne wobec wolnego deliberatywnego) oraz [[metacognition|metapoznanie]] (monitorowanie i regulowanie własnego uczenia się) wyjaśniają *wewnętrzne* mechanizmy, które narzędzia SI uruchamiają lub omijają.
- **Motywacja i samokierowanie.** [[self-determination-theory|Teoria autodeterminacji]] (autonomia, kompetencja, więź), [[self-efficacy|poczucie własnej skuteczności]] (przekonanie o własnych możliwościach), [[self-regulated-learning|samoregulowane uczenie się]] (wyznaczanie celów, monitorowanie i korygowanie) oraz [[motivation|motywacja]] wyjaśniają, dlaczego uczący się angażują się z SI tak, jak to robią.
- **Kontekst i aktywność uczenia się.** [[experiential-learning|Uczenie się przez doświadczenie]], [[active-learning|aktywne uczenie się]], [[project-based-learning|uczenie się oparte na projektach]], [[collaborative-learning|uczenie się we współpracy]], [[transfer-of-learning|transfer uczenia się]], [[desirable-difficulties|pożądane trudności]] i [[embodied-learning|uczenie się ucieleśnione]] opisują rodzaje aktywności i konteksty, które wytwarzają trwałe uczenie się.

Przegląd systematyczny z 2026 r. obejmujący 163 badania GenAI mapuje literaturę na pięć tradycji teoretycznych i stwierdza dominację projektów konstruktywistycznych i konektywistycznych, przy czym projekty oparte na wzmocnieniu behawiorystycznym ograniczają się w dużej mierze do platform adaptacyjnych na poziomie podstawowym ([[saranya-pedagogical-practices-genai-learning-theories-2026|Saranya i Saravanan, 2026]]). Recenzenci wnioskowali o teorii każdego badania na podstawie opisanej praktyki, ponieważ badania pierwotne rzadko ją nazywały, co samo w sobie jest ustaleniem o tym, jak dziedzina raportuje teorię.

Luka teoretyczna poszerza się, gdy agenci działają bez zaproszenia. [[raman-agentic-ai-design-logic-evidence-theory-2026|Raman i in. (2026)]] kodują 170 prac o agentowej SI w edukacji i stwierdzają, że 153 (90,0%) nie angażują żadnej teorii uczenia się, 6 (3,5%) nazywa jedną, a 164 (96,5%) nie wykazują integracji poza płytką wzmianką. Główne ramy są niemal nieobecne: [[cognitive-offloading|obciążenie poznawcze]] pojawia się w jednej pracy, a teoria schematów i [[sociocultural-learning|teoria społeczno-kulturowa]] nie pojawiają się w żadnej, choć wszystkie trzy dotyczą bezpośrednio tego, jak agent powinien nadawać tempo, strukturyzować i zapośredniczać nauczanie. Przegląd proponuje wyprzedzające rusztowanie, obciążenie autonomii i rozproszoną autonomię jako konstrukty rozszerzające istniejące ramy na agentów, którzy inicjują działanie.

## Teorie uczenia się a przyrosty uczenia się

Teorie uczenia się są ostatecznie oceniane przez swoje wyniki, a [[learning-gains|przyrosty uczenia się]] to miejsce, w którym teoria spotyka dowody. Każda teoria inaczej przewiduje, co *liczy się* jako uczenie się i jak je mierzyć: behawioryzm przewiduje obserwowalne przyrosty wykonania w zadaniach ćwiczeniowych z informacją zwrotną; konstruktywizm przewiduje głębsze rozumienie, które przenosi się na nowe problemy; teoria społeczno-kulturowa przewiduje przyrosty w uczestnictwie i zapośredniczonym [[problem-solving|rozwiązywaniu problemów]]; a teoria obciążenia poznawczego przewiduje przyrosty tylko wtedy, gdy nauczanie respektuje ograniczenia pamięci roboczej. Wybory pomiarowe decydują więc o tym, które przewidywanie teorii ewaluacja może potwierdzić. W erze SI ostry rozziew między wynikami wspomaganymi przez SI a nieasystowanymi [[learning-gains|przyrostami uczenia się]] (zob. [[generative-ai-reduced-study-time-math|Rismanchian i in. (2026)]], [[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg i in. (2026)*]]) można czytać przez tę soczewkę: odczyt behawiorystyczny widzi zawyżone oceny zadań domowych jako sukces, podczas gdy odczyt konstruktywistyczny, skupiony na trwałym rozumieniu, widzi ten sam dowód jako porażkę uczenia się.

**Zagregowane dowody są pozytywne i mierzą węższy konstrukt, niż mierzą teorie.** [[meta-analysis-systematic-review|Metaanaliza]] PRISMA z 53 badań sytuuje wsparcie GenAI na poziomie g = 0,40 dla osiągnięć akademickich, 0,72 dla [[critical-thinking|myślenia wyższego rzędu]], 0,76 dla pisania i 0,81 dla motywacji, przy czym informacja zwrotna GenAI jest największym mechanizmem przy g = 1,27 ([[genai-educational-outcomes-meta-analysis|Dong (2026)]]). To przyrosty na instrumentach wybranych przez uwzględnione badania, więc rozstrzygają behawiorystyczny lub kognitywistyczny odczyt „to działa" i pozostawiają konstruktywistyczne przewidywanie o trwałym, przenośnym rozumieniu bez testu. Podgrupy krajowe również się różniły, od g = 0,71 w Chinach do nieistotnego g = 0,01 w Turcji, więc zagregowana estymacja jest średnią do przetestowania lokalnie, a nie właściwością narzędzia.

## Dlaczego teorie uczenia się mają znaczenie dla SI w edukacji

Teorie uczenia się mają znaczenie z trzech powodów:

- **Przewidują efekty SI.** Czy narzędzie SI poprawia, czy szkodzi uczeniu się, zależy od tego, który mechanizm uruchamia. Tutor, który zdradza odpowiedzi, szkodzi w soczewce konstruktywistycznej (omija konstruowanie), jest neutralny w behawioryzmie (wzmacnia) i budzi obawy o obciążenie poznawcze (odciąża zamiast budować). [[cognitive-offloading|Odciążanie poznawcze]] i [[cognitive-offloading|nadmierne poleganie]] ujmują stronę ryzyka.
- **Odsłaniają lukę teoria–praktyka.** Prace empiryczne wielokrotnie stwierdzają, że wdrożenia SI ucieleśniają inne teorie niż głosi dyskurs — najdobitniej język konstruktywistyczny w parze z behawiorystyczną mechaniką ćwiczeń z powtórzeniami.([[ai-vocational-education-training-review|Deutscher i in., 2026]]) Ewaluacja SI wymaga więc pytania, *którą* teorię system faktycznie ucieleśnia, a nie tylko czy „działa".
- **Są aktywnie przemyślane na nowo.** Generatywna SI [[prompt-engineering|skłania]] edukatorów do rewizji pytania, czy teorie klasyczne wystarczają. [[generativism-learning-theory|Generatywizm]] postuluje, że uczenie się w erze SI zachodzi coraz częściej przez iteracyjne współkonstruowanie między ludzkimi uczącymi się a systemami SI, rozszerzając, a nie zastępując klasyczną czwórkę (behawioryzm, kognitywizm, konstruktywizm, konektywizm).([[generativism-learning-theory|Li i in., 2026]])

## Nowe kierunki teoretyczne w najnowszych pracach AIED

Najnowsze prace teoretyczne rozszerzają klasyczny wątek w kilku kierunkach, z których każdy na nowo stawia w centrum relację człowiek–SI, zamiast traktować SI jako neutralne narzędzie:

- **Współ-[[regulation|regulacja]] człowiek–SI.** Ramy rozwojowe sytuują SI nie jako zewnętrzny instrument, lecz jako **partnera poznawczego**, który współreguluje myślenie, uczenie się i samokontrolę przez całe życie.([[ai-cognitive-partner-co-regulation-learning]]) Czerpiąc z funkcji wykonawczych, [[metacognition|metapoznania]], poznania rozproszonego i rozwoju społeczno-kulturowego, przypisują SI cztery role — rusztowania, wsparcia metapoznawczego, zewnętrznej pamięci / systemu [[cognitive-offloading|odciążania poznawczego]] i partnera decyzyjnego — przy czym rama jest najbardziej istotna od średniego dzieciństwa wzwyż.
- **Poznanie zespołowe (Ensemble Cognition).** [[philosophy-of-ai-in-education|Filozoficzne]] ramy ujmują myślenie na nowo jako wyłaniające się z dynamicznych interakcji między ludzkimi i sztucznymi agentami, a nie jako rezydujące wyłącznie w pojedynczych umysłach.([[ensemble-cognition-philosophy-ai-education|Jho i in., 2026]]) Kwestionują „paradygmat świadomości" (założenia o autonomii, świadomości i stabilności) i artykułują pięć cech — rozproszoną sprawczość, dynamiczną centralność, orkiestrację poznawczą, integrację multireprezentacyjną i przełączanie wrażliwe na kontekst — odróżniając **sprawczość funkcjonalną** SI od odpowiedzialności moralnej.
- **[[self-directed-learning|Samokierowany]] rozwój / A2PL.** Rozszerzenie [[self-directed-learning|samokierowanego uczenia się]] integruje generatywną SI z [[learning-analytics|analityką uczenia się]], by kultywować **samokierowany rozwój**, operacjonalizowany przez model Aspire to Potentials for Learners (A2PL).([[self-directed-growth-generative-ai-learning-analytics|Mao, 2025]]) Przekształca aspiracje uczącego się (humanistyczne), złożone myślenie (konstruktywistyczne) i [[self-assessment|samoocenę]] (pragmatyczną) w jedną kompetencję, sytuując GAI jako nienarzucające rusztowanie do współpracy, a nie dostawcę treści.

- **Zwodnicze naduogólnienie.** [[deceptive-overgeneralization-adaptive-learning-2026|An, McLaren i Stamper (2026)]] rozszerzają tradycję ACT-R / Knowledge-Learning-Instruction, teoretyzując, kiedy obserwowana poprawność maskuje niepełne rozumienie warunkowe: uczący się kompilują naduogólnioną produkcję, która pomija warunek zastosowania, a mimo to wykonują zadanie poprawnie — tryb porażki, który adaptacyjne systemy mistrzostwa, a nawet tradycyjne nauczanie, mogą przeoczyć, jeśli nie testują *kiedy wstrzymać* działanie.
- **Wykonalna teoria KLI.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger i Carvalho (2025)]] ugruntowują ramę Knowledge-Learning-Instruction w wykonalnym modelu obliczeniowym (rama Apprentice Learner z mechanizmem pamięci w stylu ACT-R), który odtwarza interakcję krzyżową w danych ludzkich: czyste ćwiczenie wspiera pamięć faktów dosłownych (opóźniając zapominanie), a ćwiczenie zintegrowane z przykładami wspiera indukcję umiejętności uogólnialnych. Ponieważ KLI wiąże wiedzę stałą (fakty) z procesami pamięci, a wiedzę zmienną (umiejętności) z indukcją, wynik jest przewidzianą interakcją treść–oddziaływanie, a nie sprzecznością między zaleceniami testowania i przykładów rozwiązanych — a sukces modelu tylko przy obecnym mechanizmie pamięci pokazuje, że ćwiczenie i przykłady pełnią odrębne, uzupełniające się role.

- **Ucieleśnienie jako wyzwanie ontologiczne dla paradygmatu SI.** [[videla-embodied-ai-education-choreography|Videla, Penny i Ross (2026)]] argumentują, że podział ontologiczny oddziela ucieleśnione, enaktywne poznanie od reprezentacyjnego idiomu, który ucieleśnia SI, więc SI powinna zostać zdecentrowana jako centrum epistemiczne, a nie traktowana jako neutralne narzędzie.

## Jak teorie się łączą

Zamiast traktować teorie uczenia się jako abstrakcyjną filozofię, każda jest ugruntowana w badaniach nad SI w edukacji, które jej używają. Strony [[constructivist|konstruktywizmu]] i [[behaviorism|behawioryzmu]] dokumentują, jak projekty SI ucieleśniają (lub zdradzają) każdą teorię; teoria obciążenia poznawczego, [[self-regulated-learning|samoregulowane uczenie się]], [[metacognition|metapoznanie]] i [[transfer-of-learning|transfer uczenia się]] łączą teorię z konkretnymi mechanizmami i wynikami SI. Odzwierciedla to sposób traktowania innych domen nadrzędnych, takich jak [[feedback|informacja zwrotna]] i [[assessment|ocenianie]], jako spójnego systemu współdziałających pojęć, a nie izolowanych stron. Warto wskazać granicę: [[learning-environments-as-systems|środowiska uczenia się jako systemy]] nie są teorią uczenia się. Nie głoszą nic o tym, co dzieje się wewnątrz uczącego się; traktują środowisko jako system wielopoziomowy i pytają, jak umieścić w nim interwencje i pomiar.

## Teorie uczenia się a „edukacja o SI"

Teorie uczenia się pojawiają się także jako treść w programach [[ai-literacy|kompetencji w zakresie SI]]: uczący się poznają behawioryzm, kognitywizm, konstruktywizm i konektywizm, aby zrozumieć [[pedagogy|pedagogiczne]] założenia narzędzi, których używają.([[generativism-learning-theory|Li i in., 2026]]) Nauczanie tego wątku daje uczniom (i edukatorom) słownik do krytyki tego, dlaczego produkt SI jest zbudowany tak, jak jest — i czy jego mechanika służy celowi uczenia się, o który tu chodzi.

- **Agent zapośredniczający.** Warschauer, Tate i Ritchie (2026) argumentują, że generatywna SI przełamuje społeczno-kulturowe rozróżnienie między środkami zapośredniczenia a interakcją społeczną, proponując *agenta zapośredniczającego* — system, który zarówno pośredniczy w działaniu, jak i generuje warunkowe, niepoddające się rozliczeniu wkłady, zajmując hybrydową przestrzeń między narzędziem a partnerem społecznym. Daje to pięć nawyków uczestnictwa stawiających człowieka na pierwszym miejscu (prymat ludzkiego poznania, celowe [[student-engagement|zaangażowanie]], sprawczość nadzorcza, czujność epistemiczna, refleksyjna samoregulacja).([[generative-ai-mediational-agent-sociocultural-2026|Warschauer i in., 2026]])

## Teorie proponowane dla ery SI

Obok rodzin klasycznych istnieje zbiór teorii dotyczący uczenia się z systemami SI, a ramy te niosą implikacje projektowe, które starsze teorie pozostawiają otwarte. [[yan-agentivism-learning-theory-ai-2026|Agentivism (Yan i Gašević, 2026)]] jest przykładem średniego zasięgu. Definiuje uczenie się jako trwały wzrost ludzkiej zdolności, a nie pomyślne ukończenie zadania, i nazywa cztery mechanizmy: delegowaną sprawczość, monitorowanie i weryfikację epistemiczną, rekonstrukcyjną internalizację oraz transfer przy ograniczonym wsparciu. Formułuje też sześć testowalnych twierdzeń, wśród nich to, że wsparcie SI zachowujące odpowiedzialność uczącego się za ramowanie problemu, ustalanie kryteriów i uzasadnianie daje silniejsze uczenie się niż wsparcie, które podaje odpowiedzi.

**Symbioza pedagogiczna** [[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed (2026)]] stawia mocniejsze twierdzenie ontologiczne: uczący się jest bytem *posthumanistycznym*, którego poznanie jest hybrydowe, a nie wspomagane narzędziowo, zorganizowanym przez cztery zasady: odciążanie i wzmacnianie poznawcze, epistemiczne współkonstruowanie, symbiozę metapoznawczą i dynamiczne formowanie tożsamości; operacjonalizowanym jako [[rubrics|rubryka]] Portfolio symbiotycznego i [[teacher-role|rola nauczyciela]] „choreografa poznawczego"; jest ona wprost nieprzetestowana.

## Implikacje dla praktyki

**Dla nauczycieli**

- Wybieraj teorię według tego, czego od niej potrzebujesz: wyjaśnienia, jak zachodzi uczenie się, opisu stanu uczącego się lub wyjaśnienia, dlaczego praktyka się rozprzestrzenia. Zastosowanie niewłaściwej warstwy mierzy właściwą zmienną wobec niewłaściwego przewidywania.
- Deklaruj zakotwiczenie teoretyczne miary wyniku wprost, ponieważ zawyżone oceny zadań domowych czytają się jako sukces w behawioryzmie, a jako porażka w konstruktywizmie, z tych samych danych.
- Gdy rama nie potrafi przewidzieć różnicy między konfiguracjami, nie można jej przetestować w twoim otoczeniu i nie pomoże ci zdecydować.

**Dla twórców**

- Publikuj teorię, którą twój system ucieleśnia, i przewidywanie, które by ją obaliło; „zakorzenione w konstruktywizmie" bez falsyfikowalnej różnicy to twierdzenie bez treści.

**Dla badaczy**

- Projektuj pod rozstrzyganie między teoriami, a nie gromadzenie ram. Dojrzałość objawia się rozstrzygniętymi konkurencyjnymi przewidywaniami, a nie wzrostem słownictwa.

## Częste błędne wyobrażenia

**„Jedna z teorii uczenia się jest właściwa, więc wybór teorii to kwestia gustu."** Teorie głoszą różne twierdzenia o tym, co liczy się jako dowód, więc te same dane mogą wspierać przeciwne wnioski. Najczystszy przykład: zawyżone oceny zadań domowych czytają się jako **uczenie się w behawioryzmie** i jako **porażka w budowaniu trwałego rozumienia w konstruktywizmie**. Wybór teorii decyduje więc o tym, czy interwencja się powiodła, co czyni go decyzją pomiarową, a nie preferencją stylistyczną.

**„Narzędzie, które wspiera głębokie uczenie się, będzie wyglądać jak głębokie uczenie się w każdej ramie."** Będzie wyglądać jak sukces w jednej, a jak porażka w innej, jak wyżej. Dlatego miary wyników w tej dziedzinie trzeba uzasadniać wobec wyłożonej teorii, a nie zapożyczać tak, jakby były neutralne.

**„Więcej teorii oznacza lepiej rozumianą dziedzinę."** Gromadzenie bez rozstrzygania jest przeciwieństwem postępu. Teorie proponowane dla ery SI mnożą się szybciej, niż są testowane, a oznaką dojrzałości jest rozstrzyganie konkurencyjnych przewidywań — co wymaga projektów, które potrafią je rozróżnić, a nie katalogów, które je pomieszczą.

**„Edukacja o SI to to samo co SI w edukacji, mówiąc teoretycznie."** Czerpią z różnych wątków: jeden pyta, jak uczący się zaczynają rozumieć SI jako przedmiot, drugi — jak SI zmienia to, jak zachodzi uczenie się. Mieszanie ich daje przeglądy literatury, które łączą dwie odrębne bazy dowodowe i nie relacjonują spójnego obrazu żadnej z nich.
