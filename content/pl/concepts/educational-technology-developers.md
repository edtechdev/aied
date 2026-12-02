---
connected_resources: [playlab]
title: Twórcy technologii edukacyjnych
type: concept
foundations: [educational-development, learning-design]
technology: [learning-analytics, edtech-platform, open-source]
audience: [instructional designers, software developers, learning analytics designers, institutions, educational technology developers]
page_kind: [evaluation]
confidence: high
methods: [design-based-research]
translation_of: concepts/educational-technology-developers
source_updated: "2026-11-30T06:42:37-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [edtech-platform, learning-design, curriculum-design, design-based-research, educational-development, open-source, learning-analytics, intelligent-tutoring, human-in-the-loop-ai, human-ai-collaboration, teacher-ai-competency, technology-acceptance-model, universal-design-for-learning, assessment-validity, ai-ed-evaluation, governance, educational-policy-ai, sustainability, privacy]
connected_articles: [oatutor-open-source-adaptive-tutor-2023, moodle-ai-tutoring-deep-learning, learnlm-improving-gemini-learning, savvy-student-attention-video-learning, xai-teachers-trust-edtech-recommendations-2026, oneill-presumed-effective-meta-analysis-2026, a4l-analytics-pipeline, stanbkt-bayesian-knowledge-tracing, instructional-agents-multi-agent-course-gen, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, credential-cognitive-stewardship-ai-assessment, reclaiming-epistemic-agency-co-agency-2026, genai-mindtool-generative-learning, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, vocabulary-difficulty-prediction, shen-sustainable-ai-knowledge-base-cs-education-2026, tuo-armada-multi-agent-debate-overreliance-2026]
contributors: [editor]
created: "2026-12-01T19:35:16-05:00"
updated: "2026-12-01T19:35:16-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Twórcy technologii edukacyjnych** — ludzie i organizacje, które budują technologie edukacyjne: projektanci produktów, programiści, inżynierowie uczenia się, projektanci analityki uczenia się oraz firmy edtech, laboratoria uniwersyteckie i projekty [[open-source|open source]], w których pracują. W [[ai-education|SI w edukacji]] to rola, która zamienia możliwość modelu w coś, z czego [[teacher-role|nauczyciel]] lub uczący się może faktycznie skorzystać. Niesie ze sobą decyzje, których żaden późniejszy etap nie cofnie: na jakich dowodach opiera się twierdzenie projektowe, w jakim stopniu potok [[learning-analytics|analityki]] lub system [[intelligent-tutoring|korepetycji]] jest osadzony w materiałach licencjonowanych przez samą instytucję i czy nauczyciele oraz uczący się są włączeni w projektowanie. Ustala też, które założenia [[learning-design|projektowania dydaktycznego]] są wpisane w ustawienia domyślne i co dzieje się z produktem po zakończeniu finansowania. W raportach systemowych i studiach wdrożeniowych powtarza się lekcja, że wąskim gardłem jest zwykle kontekst wdrożenia, a nie model.

## Pytania do rozważenia

- Jeśli metaanalizy twierdzące, że „SI poprawia uczenie się", opierają się na wadliwej metodologii, jak wykazał audyt w [[oneill-presumed-effective-meta-analysis-2026]], na jakich dowodach roadmapa produktu może właściwie się opierać?
- Czy wyjaśnienia algorytmu powinny być sformułowane językiem programowym nauczyciela, nawet gdy kosztuje to więcej pracy projektowej niż ujawnienie ważności cech — i kto za tę pracę płaci?
- Gdy narzędzie jest współprojektowane z uczniami, czyj werdykt rozstrzyga: zmierzone [[learning-gains|przyrosty uczenia się]], czy 96%, które chciało je zachować?
- Czy wdrożenie lokalne na licencji otwartej to wybór techniczny, czy zarządczy — i czy wymogi przejrzystości powinny stać się warunkiem zakupu?
- Co twórca jest winien instytucji, gdy kończy się grant: utrzymywany produkt, repozytorium do sforkowania, czy szczere stwierdzenie, że system nigdy nie był zwalidowaną interwencją?

## Wprowadzenie

Twórca stoi o poziom niżej niż platforma. [[edtech-platform|Platforma edtech]] opisuje wdrożony system i interesariusza, w którego się zamienia, gdy trafi do szkoły lub na uczelnię; twórcy decydują, co ten system robi. Rozróżnienie ma znaczenie, ponieważ ustalenia na poziomie platformy — niska adopcja, przekrzywienie [[equity-in-ai-education|równości]], tarcie w zamówieniach — są zwykle konsekwencją decyzji projektowych podjętych wcześniej przez kogoś, kto nigdy nie spotkał uczących się.

Rola ta różni się też od sąsiednich. [[learning-design|Projektowanie dydaktyczne]] i [[curriculum-design|projektowanie programu nauczania]] projektują kurs dla znanej kohorty; twórca technologii projektuje produkt, którego użyje wiele kursów prowadzonych przez osoby, których nigdy nie spotka — dlatego ustawienia domyślne, konfigurowalność i dokumentacja mają wagę pedagogiczną. [[educational-development|Rozwój edukacyjny]] wspiera kadrę dydaktyczną instytucji od wewnątrz; twórcy stoją obok lub na zewnątrz i dostarczają narzędzia, których przyjęcia oczekuje się potem od tej kadry. A [[design-based-research|badania oparte na projektowaniu]] to standard dowodowy, któremu takich twórców coraz częściej się poddaje: iteracyjny, kontekstowy i raportowany wraz z własnymi ograniczeniami.

## Kto buduje edukacyjną SI

**Laboratoria badawcze budujące infrastrukturę publiczną.** [[oatutor-open-source-adaptive-tutor-2023|OATutor]] powstał na UC Berkeley jako pierwszy w pełni otwartoźródłowy adaptacyjny system korepetycji oparty na zasadach [[intelligent-tutoring|ITS]]: baza kodu na licencji MIT z biblioteką algebry na Creative Commons, szacowanie opanowania przez [[knowledge-tracing|bayesowskie śledzenie wiedzy]], infrastruktura testów A/B i wsparcie LTI. Powodem jego istnienia jest decyzja projektowa — zastrzeżone platformy zamknęły badania nad [[adaptive-learning|uczeniem adaptacyjnym]] w systemach zamkniętych — a jego ścieżka tworzenia treści to druga decyzja: 16 twórców przygotowało kurs College Algebra w ciągu sześciu miesięcy po 2,27 godziny szkolenia.

**Budowniczowie modeli.** [[learnlm-improving-gemini-learning|Zespół LearnLM (2025)]] ujmuje ulepszanie modelu do uczenia się jako [[prompt-engineering|podążanie za instrukcjami pedagogicznymi]]: zachowanie ustala się dla każdej aplikacji przez instrukcje systemowe, a nie przez jedną stałą definicję [[pedagogy|pedagogiki]], a eksperccy recenzenci preferowali je o +31% względem GPT-4o i o +13% względem bazowego Gemini. Praktyczny wniosek jest taki, że pedagogika jest zbyt zależna od kontekstu, by definiować ją globalnie; użyteczną zdolnością jest trzymanie się instrukcji, które pisze twórca, mierzone scenariuszami na poziomie rozmowy, a nie jednostrurnowymi [[benchmark|benchmarkami]].

**Architekci modeli wiedzy.** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] twierdzi, że [[personalized-learning|personalizowane uczenie się]] potrzebuje czegoś więcej niż statycznej ontologii, i proponuje systemy zmapowanych ontologii wraz z regułami i analityką w miejsce klasycznej czteromodelowej architektury ITS oraz ramę ponownego użycia z ośmiu klas metadanych, która ma obniżać koszt każdej nowej budowy.

**Inżynierowie infrastruktury i pomiaru.** [[a4l-analytics-pipeline|Bai i in. (2026)]] opisują modularny, niezależny od dziedziny potok danych o interakcjach uczących się, zwalidowany w trzech asystentach SI w edukacji, w którym metody zbudowane dla jednej dziedziny rozszerzyły się na inną — infrastruktura [[learning-analytics|analityki uczenia się]] wielokrotnego użytku, a nie pulpit dla jednego kursu. [[stanbkt-bayesian-knowledge-tracing|Pradhan i in. (2026)]] pokazują przypadek komplementarny: bayesowska reimplementacja dała *identyczne* prognozy jak ustalone narzędzie estymacji punktowej (AUC 0,711), różniąc się tylko kosztem i przedziałami wiarygodności, które czynią porównanie warunków interpretowalnym.

**Twórcy wewnątrz instytucji.** [[moodle-ai-tutoring-deep-learning|Ostrowska i in. (2026)]] osadzają korepetycje z [[llm|LLM]] w istniejącym LMS, zamiast dostarczać osobne narzędzie, obniżając próg adopcji, który literatura o ITS wskazuje jako powód niepowodzeń systemów w praktyce. [[savvy-student-attention-video-learning|Zhou i in. (2026)]] zamieniają [[multimodal|multimodalne]] sygnały uwagi w interfejs, który nauczyciel może odczytać przed udostępnieniem filmu. [[instructional-agents-multi-agent-course-gen|Instructional Agents]] automatyzuje pierwsze trzy fazy ADDIE za pomocą agentów wyspecjalizowanych w rolach, a jego ablacja jest lekcją projektową. Baseline jednoagentowy wypadł najgorzej, Full [[human-ai-collaboration|Co-Pilot]] pobił Autonomous o 0,5–0,9 punktu, a brak różnic w jakości między backendami uczynił najtańszy domyślnym.

## Na czym może opierać się twierdzenie projektowe

**Baza dowodowa jest słabsza, niż wygląda.** [[oneill-presumed-effective-meta-analysis-2026]] poddał audytowi 14 metaanaliz twierdzących, że SI poprawia edukację, i stwierdził, że żadna nie uzasadniała swoich twierdzeń: wszystkie poza dwiema definiowały interwencję jako narzędzie, a nie interwencję pedagogiczną, 61% z 59 zweryfikowanych badań pierwotnych miało problemy z trafnością, heterogeniczność była wysoka wszędzie, gdzie ją raportowano, analizy moderatorów były niedostatecznie zasilone, a stronniczości publikacyjnej nigdy nie oceniono w sposób trafny. Wycofana [[meta-analysis-systematic-review|metaanaliza]] wciąż miała autorytet dla 60% późniejszych próbkowanych prac. Dla twórcy „SI poprawia uczenie się" to twierdzenie o kategorii produktu, nie dana wejściowa do projektu.

**Raportuj niepewność i pełny koszt, nie tylko dokładność.** W przypadku [[stanbkt-bayesian-knowledge-tracing|StanBKT]] wnioskowanie bayesowskie nie daje niczego w prognozie i wszystkiego w możliwości powiedzenia, które efekty były wiarygodne. [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen i in. (2026)]] raportują ablacje wyszukiwania, świadome kwantyzacji [[llm-training-and-fine-tuning|dostrajanie]], VRAM, energię na zapytanie i [[hallucination-risk|halucynacje]] mierzone wobec wyszukanych otwartych zasobów — z własnym zastrzeżeniem autorów, że system nie jest zwalidowanym korepetytorem. To dyscyplina [[ai-ed-evaluation|ewaluacji]], która czyni twierdzenie wdrożeniowe sprawdzalnym.

**Nagłówek ze średnią może ukryć etap, na którym model się pogorszył.** GRACE opakowuje istniejący grafowy trzon [[cognitive-diagnosis|diagnozy poznawczej]] w ciągłą aktualizację: każde 128-wymiarowe osadzenie węzła dzieli się na połowę unikalną dla etapu i połowę ogólną dla etapów, dzięki czemu liczba parametrów i pamięć [[learning-analytics|analityki]] na encję pozostają stałe, gdy przychodzą nowi studenci i nowe ćwiczenia. Pobił naiwne dostrajanie w większości par zbiór–trzon (AUC 0,7108 wobec 0,7046 na ASSIST-17), ale pełny retrening nadal wygrywał w jakości rankingu w większości ustawień, a znane średnie zapominanie było wszędzie ujemne — GRACE tracił więcej dokładności z wcześniejszych etapów niż dostrajanie na ASSIST-17 (AF-ACC −0,2093 wobec −0,1654). Dostarczaj metryki per etap ([[liu-graph-continual-learning-cognitive-diagnosis-2026|Liu i in., 2026]]).

## Współprojektowanie z nauczycielami i uczącymi się

**Wyjaśnienia muszą mówić językiem nauczyciela.** [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor i in., 2025]] przeprowadzili eksperyment wewnątrzobiektowy z 41 nauczycielami [[chemistry-education|chemii]] nad narzędziem rekomendacyjnym opartym na uczeniu maszynowym: zrozumiałość, [[trust|zaufanie]] i akceptacja korelowały dodatnio, a wyjaśnienia oparte na dziedzinie, sformułowane językiem programu nauczania, dawały istotnie wyższą zrozumiałość, wyuczone [[trust-calibration|zaufanie]] i akceptację niż wyjaśnienia oparte na ważności cech. Zaufanie było też dynamiczne — kilkoro nauczycieli mówiło, że rozstrzygnie je dopiero doświadczenie klasowe — a akceptacja zależała od zgodności pedagogicznej i redukcji obciążenia pracą.

**Sygnały wiarygodności nie są dowodem poprawności.** Dodanie cytowań i sygnałów autorytetu do debaty [[agentic-ai|wieloagentowej]] podniosło porzucanie poprawnego sądu na rzecz stanowiska SI z 15,0% do 31,8%, więc pochodzenie treści musi być sprawdzalne w miejscu użycia ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo i in., 2026]]).

**Współprojektowanie w skali instytucji.** [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|AIDA]] na Open University powstał w ramach sześciu badań opartych na projektowaniu w ciągu 18 miesięcy z 498 studentami i 20 pracownikami. Około 20% było początkowo sceptycznych; po praktycznym użyciu 96% chciało go zachować, a eksploracyjny [[rct]] wykazał dwukrotny czas użytkowania, ale brak istotnych różnic w danych o procesie uczenia się. Czynnikami umożliwiającymi były sprawy organizacyjne — sponsorowanie na wysokim szczeblu, współpraca między jednostkami, iteracja oparta na danych — przy lukach w zdolności do myślenia systemowego.

## Zamówienia, otwartość i to, co po zakończeniu finansowania

[[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen i in. (2026)]] dostarczają danych wejściowych potrzebnych do decyzji zakupowej: minimalny sprzęt 12 GB VRAM, sufit dokładności dla modelu klasy 7B, energię na zapytanie oraz uporządkowanie wyborów — najpierw wyszukiwanie (bez niego model osiągał 52,3%, poniżej baseline'u TF-IDF), potem dostrajanie, potem kompresja świadoma kwantyzacji. Otwarta licencja jest warunkiem wstępnym serwowania korpusu lokalnie. [[reclaiming-epistemic-agency-co-agency-2026|Poudyal (2026)]] ujmuje tę samą decyzję jako zarządzanie: wymogi przejrzystości zmieniają zakup w zarządzanie epistemologiczne, kwestionowalność i pochodzenie stają się warunkami, a okręgi o najmniejszych zdolnościach stają przed najwyższą poprzeczką. [[credential-cognitive-stewardship-ai-assessment|Yao (2026)]] dodaje, że zarządzanie dostawcami pojawiło się tylko w 29% z 30 audytowanych pakietów polityk, które znacznie łatwiej określały, co SI może robić, niż jakie dowody uczenia się pozostają. [[genai-mindtool-generative-learning|Dabbagh i in. (2026)]] stawiają pytanie projektowe — czy produkt zachęca do uczenia się *z* narzędziem, czy przenosi pracę poznawczą na zewnątrz — a [[vocabulary-difficulty-prediction|Nohejl i in. (2026)]] pokazują ten kompromis w miniaturze: najlepiej oceniany [[explainable-ai|model czarnoskrzynkowy]] (r > 0.91) był mniej wyjaśnialny niż model interpretowalny (r > 0.77).

## Implikacje dla praktyki

**Dla twórców i projektantów**

- Oprzyj twierdzenie projektowe na badaniu, które przeczytałeś, a nie na wielkości efektu, którą zacytowałeś. Skoro 14 audytowanych metaanaliz zawiodło metodologicznie, a jedna wycofana wciąż krąży, liczba cytowań nie jest sygnałem trafności.
- Testuj autonomię jako zmienną, a nie dostarczaj jej jako ulepszenia. Przeprowadź ablację: jednoagentowy, co-pilot, autonomiczny. Wynik Instructional Agents pokazał, że wygrywa konfiguracja co-pilota, więc domyślna powinna być ta, która wypadła najlepiej w pomiarze, a nie ta, która brzmi najbardziej zdolnie.
- Oddziel akceptowalność od skuteczności w swoim własnym planie ewaluacji. Wysoka gotowość do zachowania narzędzia to realne ustalenie i nie jest dowodem uczenia się; mieszanie ich w raporcie to sposób, w jaki słaby produkt wygląda na mocny.
- Traktuj sygnały wiarygodności jako manipulację o zmierzonym efekcie. Dodanie cytowań przesunęło porzucanie poprawnej odpowiedzi z 15,0% do 31,8%, więc eksponowanie pochodzenia treści zmienia osąd użytkownika — projektuj pod to, zamiast zakładać, że informuje.

**Dla wykładowców oceniających narzędzie**

- Zapytaj, jak narzędzie ewaluowano na zadaniu, do którego zamierzasz go użyć, i czy ewaluacja dotyczyła co-pilota czy trybu autonomicznego. Te dwa nie są wymienne.
- Zapytaj, kiedy ewaluacja się odbyła. Twierdzenia o zdolnościach powiązane z nieokreśloną wersją modelu szybko się starzeją i opisują system, którego nie będziesz używać.

## Częste błędne przekonania

- **„Metaanalizy potwierdzają twierdzenie produktu."** Nie potwierdzają, a przyczyna jest konkretna, nie stopniowa. Audyt **14 metaanaliz** twierdzących, że SI poprawia edukację, wykazał, że **żadna nie uzasadniała swoich twierdzeń** — wszystkie poza dwiema zawiodły metodologicznie — a **wycofana metaanaliza była wciąż cytowana jako autorytatywna przez 60% próbkowanych późniejszych prac**. Wycofanie rozprzestrzeniło się szybciej niż korekta, co znaczy, że literatura, którą roadmapa prawdopodobnie zacytuje, zawiera twierdzenia, które dziedzina już wycofała.
- **„Dodawanie cytowań i pochodzenia czyni system bardziej godnym zaufania."** W ustawieniu debaty [[agentic-ai|wieloagentowej]] dodanie cytowań i sygnałów autorytetu do stanowiska SI **podniosło porzucanie poprawnego sądu z 15,0% do 31,8%**. Pochodzenie nie było neutralną informacją: czyniło błędną odpowiedź bardziej przekonującą. Sygnały wiarygodności muszą być dowodem poprawności, a nie ozdobą wokół twierdzenia.
- **„Współprojektowanie z użytkownikami waliduje projekt."** Współprojektowanie odpowiada na inne pytanie niż skuteczność. Gdy narzędzie jest współprojektowane z uczniami i **96% mówi, że chce je zachować**, to ustalenie o akceptowalności. Czy uczenie się poprawiło, jest osobnym pomiarem, a te dwa mogą wskazywać przeciwne kierunki, przy czym żaden nie musi być błędny.
- **„Agenci to następny poziom zdolności."** Ablacja [[instructional-agents-multi-agent-course-gen|Instructional Agents]] jest użytecznym kontrprzykładem: baseline jednoagentowy wypadł **najgorzej**, a konfiguracja Full Co-Pilot **pobiła** autonomiczną. Więcej autonomii nie było lepszym projektem; lepszy był układ co-pilota. Wybory architektoniczne trzeba ewaluować, a nie zakładać, że poprawiają się wraz ze wzrostem zdolności.
