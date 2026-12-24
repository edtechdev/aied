---
title: Transfer uczenia się
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
translation_of: concepts/transfer-of-learning
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-02T02:25:08-05:00"
updated: "2026-12-13T23:00:19-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Transfer uczenia się** — zakres, w jakim wiedza lub umiejętności nabyte w jednym kontekście (np. ćwiczenie z narzędziem SI) utrzymują się i znajdują zastosowanie w innym kontekście (np. samodzielne działanie bez narzędzia). W [[ai-education|edukacji z SI]] transfer jest centralnym otwartym pytaniem: czy przyrosty wyników, które uczniowie pokazują *z* narzędziami SI, przekładają się na trwałe uczenie się, które potrafią wykazać *bez* nich.

## Pytania do rozważenia

- Oto uderzający wzorzec: uczniowie często od razu osiągają przyrosty w zadaniach wspieranych przez SI, a jednak te przyrosty mogą zniknąć — a nawet się odwrócić — gdy SI zostaje wycofana. Zanim przeczytasz wyjaśnienia, jak myślisz: dlaczego narzędzie, które wyraźnie pomaga w danej chwili, mogłoby ostatecznie zostawić uczniów w gorszej sytuacji bez niego?
- Przypomnij sobie coś, czego nauczyłeś się robić z korepetytorem, kalkulatorem lub asystentem, a potem musiałeś zrobić sam. Czy umiejętność się przeniosła, czy czułeś się zależny od pomocy? Czym różniły się doświadczenia, które przeniosły się dobrze, od tych, które się nie przeniosły?
- Częsta intuicja mówi, że „ćwiczenie to ćwiczenie” — że wykonywanie zadania z pomocą buduje tę samą umiejętność co wykonywanie go samemu. Gdzie ta intuicja może wprowadzać w błąd, zwłaszcza gdy pomocą jest SI, która wykonuje rozumowanie za ciebie, zamiast cię przez nie prowadzić?
- Rozróżnienie dotyczy „efektów z” technologią i „efektów” technologii: lepszego działania podczas korzystania z narzędzia versus stawania się bardziej zdolnym bez niego. Jeśli jesteś nauczycielem, projektantem lub uczniem, który z tych celów jest twoim prawdziwym celem i skąd będziesz wiedzieć, że go osiągnąłeś?
- Dowody sugerują, że znaczenie ma to, ile pracy poznawczej delegujesz: odciążanie zadań powierzchniowych, takich jak gramatyka, szkodzi transferowi mniej niż odciążanie głębokiego rozumowania i struktury. Pomyśl o ostatnim razie, gdy używałeś SI przy zadaniu. Którą „warstwę” delegowałeś i co ten wybór przewiduje o tym, co zapamiętasz?
- Kilka warunków może wspierać pozytywny transfer: [[pedagogy|pedagogiczne]] [[guardrails|bariery ochronne]], wygaszanie wsparcia, dostosowanie do gotowości uczącego się. Gdybyś projektował (lub był użytkownikiem) narzędzia do uczenia się z SI, na czym byś nalegał, aby przyrosty podczas korzystania z niego stały się trwałą zdolnością bez niego?

## Wprowadzenie

Transfer uczenia się to fundamentalny problem w edukacyjnych [[research-methods-aied|badaniach]], a narzędzia SI uczyniły go pilnym. Charakterystyczny wzorzec empiryczny udokumentowany w badaniach nad SI w edukacji to **paradoks transferu**: uczniowie korzystający z SI zwykle pokazują natychmiastowe, mierzalne przyrosty w zadaniach, w których SI jest dostępna, ale te przyrosty często nie utrzymują się — a nawet odwracają — gdy SI zostaje wycofana i uczniowie muszą samodzielnie wykazać się zrozumieniem. Wzorzec ten wskazuje na [[cognitive-offloading|nadmierne poleganie]], teorię obciążenia poznawczego i [[metacognition|metakognicję]] jako działające mechanizmy oraz łączy się bezpośrednio z debatami o projektowaniu [[intelligent-tutoring|korepetycji z SI]].

Gotowość to nie transfer: ćwiczenie mówienia wspierane przez SI wiązało się z niższym [[anxiety-and-stress|lękiem]] przed mówieniem i większą gotowością do komunikowania się z ludźmi, a jednak żadne z badań nie obserwowało mówienia z człowiekiem, pozostawiając drogę od prób z SI do ludzkiej zdolności komunikacyjnej niesprawdzoną propozycją pedagogiczną ([[ai-speaking-practice-communicative-readiness-2026|Wang i Li (2026)]]).

### Paradoks transferu

Uczniowie korzystający z SI zwykle pokazują **natychmiastowe, mierzalne przyrosty** w zadaniach, w których SI jest dostępna. Jednak gdy SI zostaje wycofana:

- Efekty stają się **mieszane lub negatywne**
- Przyrosty często **nie przenoszą się** na warunki bez oceniania
- Uczniowie mogą stać się **zależni od narzędzia** kosztem samodzielnego rozumowania

Baza dowodowa, podsumowana w przeglądzie [[stanford-evidence-base-ai-k12-2026|Stanford Evidence Base on AI in K-12]], jest spójna w różnych dziedzinach:

| Badanie | Kontekst | Efekt natychmiastowy | Efekt transferu | Mechanizm |
|---|---|---|---|---|
| Bastani et al. (2025) | Matematyka w szkole średniej | Wyższe oceny za ćwiczenia | **Około 17% gorzej** na egzaminach zamkniętych | Czatbot ogólnego przeznaczenia wykonał pracę |
| Chen et al. (2025) | Praca domowa z programowania | Wyższe wyniki zadań domowych | **Brak poprawy** na egzaminach bez pomocy | Tutor oparty na [[llm|LLM]] rozwiązywał zadania za uczniów |
| Lehmann et al. (2025) | Programowanie | Więcej omówionych tematów | **Szkodził zrozumieniu**; poszerzył luki | Ogólna SI dla uczniów z niską wiedzą wstępną |
| Stadler et al. (2024) | Badania akademickie | Szybsze ukończenie zadania | **Niższa jakość rozumowania** niż przy wyszukiwaniu | Zmniejszone poznawcze [[student-engagement|zaangażowanie]] |
| Kosmyna et al. (2025) | Pisanie esejów | Wyższa jakość eseju | **83% nie potrafiło przypomnieć** własnych cytatów | Zlecenie autorstwa na zewnątrz |

Wszystkie pięć badań pokazuje wzorzec **negatywnego lub zerowego transferu**, gdy interwencją jest SI ogólnego przeznaczenia.

### Mechanizmy osłabiające transfer

**Przemieszczenie metakognitywne.** SI wykonująca rozumowanie zmniejsza uczniom możliwości monitorowania własnego zrozumienia i wybierania strategii. Uczniowie korzystający z SI słabiej potrafili wyjaśnić swoje odpowiedzi, gdy ich pytano. Łączy się to z badaniami nad [[metacognition|metakognicją]] dotyczącymi samomonitorowania oraz z [[vibe-compiler-metacognition-genai-agency-2026|dowodami, że ustrukturyzowane kursy zwiększają kompetencję metakognitywną, a surowe asystenty LLM tego nie robią]].

**Tłumienie obciążenia swoistego.** SI ogólnego przeznaczenia zmniejsza nie tylko obciążenie poznawcze zbędne (rozpraszające), ale także obciążenie *swoiste* — produktywny wysiłek umysłowy, który koduje trwałą wiedzę. Łatwiejsza praktyka wydaje się lepsza, ale przechowuje słabsze ślady. Zob. teorię obciążenia poznawczego oraz rozróżnienie między [[stanford-evidence-base-ai-k12-2026|SI wyspecjalizowaną w korepetycjach a SI ogólną]].

**Nadmierne poleganie / odwrócenie ekspertyzy.** Nowicjusze, którym podaje się odpowiedzi, nie budują schematów. Ogólna SI dostarcza odpowiedzi; skuteczne korepetycje dostarczają ustrukturyzowanego prowadzenia. Gdy nowicjuszom daje się skróty na poziomie eksperta, uczenie się zostaje zakłócone — zasada [[desirable-difficulties|pożądanych trudności]] w odwrotności.

**Działanie zależne od narzędzia.** Uczniowie mogą optymalizować pod kątem konkretnych możliwości narzędzia SI ([[prompt-engineering|inżynieria podpowiedzi]], poleganie na strukturze generowanego kodu), zamiast budować generalizację dziedzinową — forma [[cognitive-offloading-speedup-illusion|odciążenia poznawczego]], która wydaje się produktywna, ale wypiera trwałe uczenie się.

Chroniona klasa może też uczyć złego nawyku: [[shi-genai-experiential-learning-management-education-2026|Shi, Dai i Zhang (2026)]] ostrzegają, że [[simulation|symulacje]] ze z góry ustalonymi regułami odfiltrowują niepewność i wzmacniają przestrzeganie reguł, tak że nawyki decyzyjne ukształtowane w ich wnętrzu mogą stać się poznawczym obciążeniem, gdy uczniowie zetkną się w realnych warunkach ze sprzecznymi interesami i niepełną informacją.
**Odciążanie wrażliwe na warstwy a transfer.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]] bezpośrednio testuje rozróżnienie Salomona, Perkinsa i Globersona na „efekty z technologią a efekty technologii” w pisaniu wspieranym [[generative-ai|generatywną SI]]: ośmiotygodniowy quasi-eksperyment wykazał, że otwarta współpraca z SI maksymalizowała wyniki pisania wspieranego, ale dawała *najniższe* samodzielne wyniki transferu bliskiego bez SI, podczas gdy ograniczone wsparcie z refleksją zachowało samodzielną kompetencję. Głębsze warstwy odciążania (rozumowanie, struktura) przewidywały gorszy transfer niż warstwy powierzchniowe (gramatyka). To bezpośredni dowód z klasy, że przyrosty wyników *ze* wsparciem SI nie przenoszą się na samodzielne wyniki *bez* wsparcia — i że głębokość delegowania, a nie tylko samo korzystanie z SI, kształtuje transfer.

Uzupełniający, choć obciążony zakłóceniami, przykład pochodzi z [[physics-education|fizyki]]: przeprojektowanie wprowadzającego kursu fizyki jądrowej i cząstek elementarnych na Uniwersytecie Ruhry w Bochum ([[ai-particle-physics-education-redesign-2026|Mikhasenko i in., 2026]]) sprawiło, że studenci z powodzeniem rozwiązywali zespołowe, bogate w zasoby problemy badawcze z pomocą SI, a jednak ci sami studenci uzyskali średnio 20,6/80 na konwencjonalnym pisemnym egzaminie bez pomocy, przy czym kilka poważnych prób nie pozwoliło ukończyć standardowych obliczeń. Autorzy czytają to jako dowód, że wyniki wspierane nie przenoszą się automatycznie na wyniki bez podpowiedzi, a ich rozwiązaniem jest świadomy projekt: uczynienie egzaminu pisemnego jedynym wyznacznikiem oceny, udostępnianie zadań ćwiczeniowych z wyprzedzeniem, tak by czas zajęć stawał się przygotowaną dyskusją, oraz dodanie przygotowania wstępnego, rozwiązanych przykładów i konsolidacji wokół eksploracyjnej pracy z dopuszczoną SI.

Jej lustrzanym odbiciem jest [[deskilling|utrata umiejętności]], gdy zdolność nigdy nie powstaje lub zanika z braku użycia.

## Warunki wspierające pozytywny transfer

Ograniczone dowody sugerują, że transfer jest możliwy, gdy:

- **Obecne są pedagogiczne bariery ochronne** — podpowiedzi krok po kroku, celowanie w [[misconceptions|błędne przekonania]], [[socratic-method|pytania sokratejskie]] (wariant korepetycji Bastaniego i in., 2025)
- **Zachowane są tradycyjne strategie** — robienie notatek połączone z korzystaniem z SI poprawiło retencję (Kreijkes i in., 2026)
- **SI służy do praktyki [[formative-assessment|formującej]], a nie [[summative-assessment|sumującej]]** — rusztowanie podczas uczenia się, nie podczas oceniania
- **Format praktyki jest dopasowany do przenoszonej wiedzy.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger i Carvalho (2025)]] stwierdzają, że przyrosty z praktyki wydobywania często nie przenoszą się na nieznane problemy — wzmacniają pamięć procedury, nie umożliwiając jej użycia w nowych kontekstach — a trwała generalizacja na nowe zastosowania wymaga połączenia praktyki z rozwiązanymi przykładami wspierającymi indukcję umiejętności; optymalny stosunek przykładów do problemów zależy zatem od tego, czy treść jest faktem dosłownym, czy umiejętnością podlegającą generalizacji.
- **Ekspertyza uczącego się jest skalibrowana** — narzędzie dostosowuje wsparcie do gotowości, zamiast domyślnie oferować pełną pomoc

- **Transfer jako kryterium oddzielające uczenie się od pomocy.** [[yan-agentivism-learning-theory-ai-2026|Yan i Gašević (2026)]] budują swoją teorię uczenia się człowieka z SI wokół transferu przy ograniczonym wsparciu: wyniki wspierane liczą się jako uczenie się tylko wtedy, gdy zdolność utrzymuje się po wycofaniu wsparcia, co czyni transfer testem, a nie jednym z kilku wyników. Ich twierdzenie jest kierunkowe: wymaganie sprawdzania źródeł lub uzasadniania podczas pracy wspieranej przez SI powinno poprawiać wyniki odroczone, a powtarzane delegowanie o niskim tarciu bez rekonstrukcji powinno osłabiać kalibrację uczniów co do własnej kompetencji.

- **Prowadzenie jest współumiejscowione z pracą.** Wbrew wzorcowi negatywnego transferu z powyższej tabeli, porównanie z 36 uczestnikami wykazało, że uczący się wspierani przez robota biurkowego utrzymali wynik 7,0/10 po wycofaniu pomocy, podczas gdy uczący się wspierani przez ChatGPT spadli do 4,4/10, co daje o 60% wyższy wynik transferu krótkoterminowego ([[aifred-desk-robotic-ai-guidance-2026|Orlando i in. (2026)]]). Wynik dotyczy transferu krótkoterminowego mierzonego około 35 minut po zadaniu, bez testu odroczonej retencji, u 36 uczestników na jednym kampusie.

Jest to spójne z badaniami nad [[intelligent-tutoring|korepetycjami z SI]], które pokazują, że narzędzia wyspecjalizowane w korepetycjach, z pedagogicznymi barierami ochronnymi, przewyższają ogólnego przeznaczenia [[conversational-ai|czatboty]], oraz z zasadami [[scaffolding|rusztowania]] dotyczącymi wygaszania wsparcia w miarę wzrostu kompetencji.

### Nierozstrzygnięte pytania

1. **Skala czasowa:** Czy transfer poprawia się w ciągu tygodni i miesięcy używania, czy zależność się pogłębia?
2. **Różnice dziedzinowe:** Czy transfer jest lepszy w dobrze ustrukturyzowanych dziedzinach (matematyka) niż w słabo ustrukturyzowanych (pisanie)?
3. **Różnice indywidualne:** Czy uczniowie z wysoką [[prior-knowledge|wiedzą wstępną]] ponoszą mniejsze straty transferu niż nowicjusze?
4. **Naprawa umiejętności:** Czy wyraźne sesje praktyki „bez SI” mogą odwrócić zależność od narzędzia?

Pytanie o skalę czasową ma teraz formalizację. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] nazywa przedział po wycofaniu wymywaniem poznawczym i przypisuje mu cztery możliwe wyniki: sprężyste odbicie, częściowy plateau, utajone rusztowanie i nadmierny powrót. Artykuł argumentuje, że o nasileniu decyduje odwracalność, i proponuje możliwy do prerejestracji trójramienny, dwudziestodwutygodniowy protokół jej pomiaru. Powyższe badania testowały transfer godziny po zakończeniu pomocy, więc tygodnie po nim to ta część pierwszego otwartego pytania, która pozostaje naprawdę niezmierzona.

Luka nie ogranicza się też do powyższych badań. Przegląd 41 badań ESL/EFL nad akademickim pisaniem wspieranym przez generatywną SI znalazł jedno — Tekir — które zastosowało odroczony test końcowy, by sprawdzić, czy refleksyjne przyrosty się utrzymują, i żadnego, które wykazywałoby przyrosty przeżywające wycofanie narzędzia. Żadne inne uwzględnione badanie nie wraca do tych samych piszących, gdy model znika, więc w tej dziedzinie przedział po wycofaniu nie jest słabo zmierzony, lecz niezmierzony ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo i Ithindi, 2026]]).

**Wycofanie narzędzia zmienia warunki, a nie zadanie, więc retest na tym samym zadaniu mierzy niezależność, a nie transfer.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]] proponuje oceniać uczenie się zapośredniczone przez SI przez kompetencję szczątkową: samodzielne wykonanie po usunięciu SI, odniesione do poziomu wyjściowego i raportowane na jednym z czterech poziomów. Tylko dwa zewnętrzne, transfer bliski i daleki, są transferem w ścisłym sensie, podczas gdy dwa pierwsze sprawdzają wycofanie i opóźnienie. To samo rozliczenie czyni zależność czymś mierzalnym, ponieważ dwóch uczących się może pokazać ten sam spadek od wspomaganego do samodzielnego, a jeden zyskał znacznie więcej na miarze bez pomocy. To praca teoretyczna bez danych, a jej wkładem jest księgowanie, a nie dowód, że jakikolwiek program wytwarza kompetencję szczątkową.

Transfer między językami jest najcieńszą formą w zapisie. W piętnastotygodniowym badaniu [[english-education|EAP]] w Arabii Saudyjskiej twierdzenie, że strategie argumentacyjne przeniosły się do arabskiego, opierało się na 18 samoopisowych segmentach z 330 zakodowanych refleksji, a żadnego zadania argumentacyjnego nie przeprowadzono w pierwszym języku, by to sprawdzić; te same logi, które dostarczyły dowodu, dostarczyły też instrukcji do refleksji. Samoopisowy transfer jest stwierdzeniem o tym, w co uczący się wierzą, że zrobili, i nie potrafi oddzielić generalizacji od tego, że uczeń uczy się, co powinna zawierać refleksja ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed i in., 2026]]).

**Pomoc, która podnosi wynik, może nie przetrwać własnego usunięcia.** [[wan-ai-radiology-education-meta-analysis-2026|Wan i in. (2026)]] połączyli 23 badania randomizowane nad nauczaniem radiologii wspieranym przez SI i stwierdzili duży przyrost krótkoterminowego wyniku testu (g = 0,96, 95% CI 0,75–1,16), ale tylko cztery badania z 252 uczącymi się oceniały interpretację bez narzędzia, i były zbyt heterogeniczne, by je łączyć (I² = 89,5%; przedział predykcji −0,60 do 3,07). Autorzy wskazują retencję i transfer bez pomocy jako wynik, którego dziedzina nie zmierzyła.

### Powiązania z pokrewnymi koncepcjami

Transfer uczenia się łączy się z [[metacognition|metakognicją]] (samomonitorowanie zrozumienia), teorią obciążenia poznawczego (obciążenie swoiste a zbędne), [[desirable-difficulties|pożądanymi trudnościami]] (produktywna walka), [[scaffolding|rusztowaniem]] (wygaszanie wsparcia), [[cognitive-offloading|nadmiernym poleganiem]] (zależność od narzędzia) i [[sociocultural-learning|uczeniem się społeczno-kulturowym]] (SI ogólnego przeznaczenia działa poza ZPD, wykonując pracę za uczniów). Jest mostem między wynikami wspieranymi a prawdziwym uczeniem się — rozróżnieniem [[stanford-evidence-base-ai-k12-2026|Walkera i in. (2026)]] i centralnym pytaniem o skuteczność [[intelligent-tutoring|korepetycji z SI]].

**Drugi test bez SI pochodzi z badania klasowego, a nie z przeglądu.** [[error-based-instruction-challenge-ai-stem-2026|Agastine i Badhri Narayanaa (2026)]] zmierzyli opóźniony transfer z usuniętą SI w 12 wcześniej przydzielonych klasach fizyki: 459 z 480 uczniów ukończyło test bez SI, a warunek krytyki błędów zachował przewagę na poziomie klasy, która utrzymała się po wyłączeniu dowolnej pojedynczej klasy. Projekt nie jest randomizowany, więc oszacowanie opiera się na korekcie wyjściowej i modelowaniu na poziomie klasy, ale to jedna z niewielu prób sprawdzenia, czy praca z krytyką błędów podróżuje poza narzędzie.

## Częste błędne przekonania

**„Przyrosty w zadaniach wspieranych przez SI dowodzą przenośnego uczenia się.”** Dowody wskazują na odwrotny wzorzec: **wszystkie pięć badań** w przywołanej tu syntezie pokazuje **negatywny lub zerowy transfer**, gdy interwencją jest SI ogólnego przeznaczenia — uczniowie szkół średnich z wyższymi ocenami za ćwiczenia uzyskujący **około 17% gorszy** wynik na egzaminach zamkniętych oraz badanie pisania esejów, w którym **83% nie potrafiło przypomnieć własnych cytatów**. Natychmiastowy wynik wspierany jest najmniej przenośną dostępną miarą.

**„Jeśli uczeń potrafi to zrobić z SI, to potrafi to zrobić.”** To definicja porażki, a nie jej brak. Transfer wymaga, by zdolność przetrwała wycofanie wsparcia, a badania testujące wycofanie stwierdzają, że zdolność tkwiła w narzędziu. Uczący się, który potrafi wytworzyć artefakt, podczas gdy rozumowanie wykonuje się gdzie indziej, został wyszkolony w innej umiejętności: obsłudze narzędzia.

**„Transfer bierze się z bardziej zdolnych modeli.”** Transfer bierze się z warunków, które go wytwarzają — ogólności praktyki, zmienności kontekstów i stopnia, w jakim uczący się sam wygenerował rozumowanie. Zdolność modelu podnosi pułap wyników wspieranych i nie robi nic szczególnego dla tego, co zostaje, gdy model znika.

**„Prowadzenie zawsze wspiera transfer, więc więcej prowadzenia jest lepsze.”** Prowadzenie, które wykonuje rozumowanie, zastępuje proces, od którego transfer zależy. Rozróżnienie dotyczy pomocy, która pozwala uczącemu się generować następny krok, i pomocy, która generuje go za niego — i tylko pierwsza jest po stronie transferu tej granicy.
