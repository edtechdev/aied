---
title: Analiza sieciowa (Network Analysis)
translation_of: concepts/network-analysis
source_updated: "2026-11-23T11:40:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
type: concept
technology: [knowledge-graph, learning-analytics]
confidence: high
methods: [network-analysis, research-methods-aied]
connected_concepts: [learning-analytics, knowledge-graph, meta-analysis-systematic-review, student-modeling, student-engagement, collaborative-learning, metacognition, ai-literacy, scaffolding, feedback]
connected_articles: [caeai-response-length-ai-ethics-education-2026, penny-transition-network-analysis-efl-writing-2026, tracing-genai-literacy-interaction-patterns, hao-human-ai-collaborative-problem-solving-cognition, misiejuk-cognitive-offloading-prompting-2026, youtube-frames-chatgpt-education, agency-gap-ai-writing, synthetic-educational-data-structural-fidelity-2026, dang-human-ai-collaboration-competency-2026, saqr-transition-network-analysis-framework-2025]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T23:12:11-05:00"
updated: "2026-12-01T23:12:11-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Analiza sieciowa** — rodzina [[research-methods-aied|metod badawczych]], które modelują byty (osoby, pojęcia, działania lub kody) jako **węzły** połączone **krawędziami** reprezentującymi relacje lub przejścia, a następnie analizują strukturę i dynamikę powstałej sieci, by ujawnić wzorce niewidoczne dla zliczeń częstości lub porównań parami. W badaniach nad SI w edukacji analizę sieciową stosuje się do mapowania wzorców interakcji między uczącymi się a narzędziami SI, modelowania współwystępowania elementów wiedzy lub dyskursu oraz śledzenia czasowych sekwencji zachowań. Obejmuje odrębne warianty — **Epistemiczną Analizę Sieciową** (ENA, modelującą współwystępowanie kodów/konstruktów), **Społeczną Analizę Sieciową** (SNA, modelującą relacje między ludźmi) i **Analizę Sieci Przejść** (TNA, modelującą czasowe sekwencje stanów) — z których każdy w inny sposób operacjonalizuje „uczenie się jako połączenie”. ([[tracing-genai-literacy-interaction-patterns|Chen et al. (2026)]]) ([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]]) ([[misiejuk-cognitive-offloading-prompting-2026|Misiejuk et al., 2026]])

## Pytania do rozważenia

- Gdy słyszysz w edukacji „analiza sieciowa”, jakie obrazy przychodzą ci do głowy — mapy przyjaźni uczniów, powiązania między ideami czy coś innego? Czym różnią się one od zwykłego zliczania, jak często coś występuje?
- Wyobraź sobie, że chcesz wiedzieć, czy uczniowie faktycznie korzystają z informacji zwrotnej narzędzia SI do pisania, czy tylko dostają odpowiedzi. Dlaczego metryka „ile razy kliknęli” może zgubić historię, którą ujawniłaby sekwencja działań (np. pętla rewizji vs. pętla czatu)?
- Istotne są trzy warianty: epistemiczna, społeczna i przejściowa analiza sieciowa. Nie znając szczegółów, czy potrafisz zgadnąć, którego wariantu użyłbyś do badania (a) tego, jak ludzie współpracują, (b) tego, które idee współwystępują w rozumowaniu uczniów, i (c) tego, jak uczący się przechodzą między stanami w czasie?
- Badacz stwierdza, że uczący się o wysokich i niskich kompetencjach używają tego samego narzędzia SI, ale tworzą bardzo różne struktury sieci rozumowania. Co to mówi o ocenianiu narzędzi SI pojedynczym średnim wynikiem?
- Metryki sieciowe, takie jak „gęstość” i „centralność”, opisują, czy interakcja jest losowa, czy zorganizowana wokół hubów. Kiedy zorganizowana sieć skupiona wokół jednego uczącego się jest oznaką dobrej współpracy — a kiedy problemu?

## Wprowadzenie

Metody analizy sieciowej dzielą jedną przesłankę: struktura połączeń — nie tylko ich obecność czy częstość — niesie znaczenie. Zamiast pytać „ile X się wydarzyło”, pytają „jak elementy są połączone i co ta łączność ujawnia o [[metacognition|poznaniu]], [[collaborative-learning|współpracy]] lub procesach uczenia się?”. Czyni to je szczególnie wartościowymi w badaniach nad SI w edukacji, gdzie badacze coraz częściej chcą rozumieć *proces* [[student-ai-interaction|interakcji uczącego się z SI]] (jak uczący się poruszają się po [[feedback|informacji zwrotnej]], dialogu i rewizji), a nie tylko produkt (wyniki końcowe, wskaźniki błędów).

## Warianty stosowane w badaniach

- **Epistemiczna Analiza Sieciowa (ENA)** — najczęstszy wariant w literaturze (omawiany w ~24 artykułach). ENA modeluje współwystępowanie kodów lub konstruktów w segmentach dyskursu lub aktywności, tworząc sieci pokazujące, które idee, umiejętności lub działania epistemiczne mają tendencję do łączenia się w danym kontekście. Służy do porównywania, jak różne grupy (np. uczący się o wysokich vs. niskich kompetencjach, współpracownicy ludzcy vs. SI) strukturalizują swoje poznanie. ([[tracing-genai-literacy-interaction-patterns|Chen et al. (2026)]]) ([[hao-human-ai-collaborative-problem-solving-cognition|Hao et al., 2026]])
- **ENA mapuje także rozmowy [[teacher-role|edukatorów]] o kompetencjach.** Zastosowanie epistemicznej analizy sieciowej do wywiadów z 24 edukatorami szkolnictwa wyższego w Aotearoa New Zealand modelowało powiązania między siedmioma wymiarami HACC i wykazało, że sieci edukatorów pełniących funkcje kierownicze różnią się istotnie od sieci edukatorów starszych (U = 10.00, p = .04) i edukatorów na wczesnym etapie kariery (U = 7.00, p = .01) na pierwszej osi ([[dang-human-ai-collaboration-competency-2026|Dang et al. (2026)]]).
- **Społeczna Analiza Sieciowa (SNA)** — modeluje relacje między ludźmi (uczącymi się, nauczycielami, agentami), by ujawnić struktury współpracy, wpływ, centralność i społeczność. Przydatna w badaniu [[collaborative-learning|współpracy]] i uczenia się rówieśniczego. ([[misiejuk-cognitive-offloading-prompting-2026|Misiejuk et al., 2026]])
- **Analiza Sieci Przejść (TNA)** — modeluje czasowe sekwencje dyskretnych stanów (np. działań uczącego się w sesji korepetycyjnej) jako sieć skierowaną, kwantyfikując prawdopodobieństwo przejścia między stanami. TNA służy do ujawniania pętli behawioralnych, ścieżek i dynamiki podejmowania w interakcji uczącego się z SI. ([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]])

Różnią się one od **[[knowledge-graph|grafu wiedzy]]**, który jest strukturą danych do reprezentowania faktów i rozumowania na nich (ontologia/magazyn trójek), a nie metodą analityczną do badania procesu lub struktury relacji.

## Analiza sieciowa w badaniach nad SI w edukacji

Metody sieciowe są stosowane w całej bazie dowodowej do odpowiadania na pytania, których metryki zagregowane nie potrafią:

- **Otwórz „czarną skrzynkę” interakcji uczącego się z SI.** TNA ujawnia *proces* — pętle behawioralne i ścieżki, którymi podążają uczący się, korzystając z narzędzi SI (np. „pętla rewizji” vs. „pętla czatu” w [[writing-education|pisaniu]] wspieranym przez [[conversational-ai|chatbota]]) — a nie tylko wynik końcowy. ([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]])
- **Porównuj strukturyzowanie poznawcze między grupami.** ENA pokazuje, jak różne grupy odmiennie łączą konstrukty — np. jak [[metacognition|metapoznanie]] współwystępuje z delegowaniem vs. ludzkim rozumowaniem we współpracy człowiek–SI, ujawniając różne tryby współpracy. ([[hao-human-ai-collaborative-problem-solving-cognition|Hao et al., 2026]])
- **Śledź sygnatury kompetencji w zakresie SI i interakcji.** ENA na logach interakcji identyfikuje odrębne wzorce użycia [[llm|LLM]] (iteracyjne strategiczne dopracowywanie vs. liniowe polecenia), rozróżniając [[ai-literacy|biegłość]] i rozwój uczącego się. ([[tracing-genai-literacy-interaction-patterns|Chen et al. (2026)]])
- **Analizuj dyskurs i ramowanie.** ENA stosuje się do danych [[qualitative-research|jakościowych]] i [[multimodal|multimodalnych]] (np. ram YouTube o [[generative-ai|ChatGPT]] w edukacji), by ujawnić strukturę dyskursu publicznego lub dyscyplinarnego. ([[youtube-frames-chatgpt-education]])
- **Uzupełniaj metryki [[self-report-measures|samoopisu]] i produktu.** Ponieważ metody sieciowe korzystają z obserwowanych danych behawioralnych, mogą obnażyć rozbieżności między tym, co uczący się deklarują, a tym, co faktycznie robią — powracające odkrycie w literaturze o podejmowaniu informacji zwrotnej.

- **Struktura grafu jako wielkość walidacyjna, a nie opisowe podsumowanie.** [[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake (2026)]] śledzą β0 — liczbę spójnych składowych cotygodniowego grafu bliskości uczących się przy ustalonym progu euklidesowym — by sprawdzić, czy syntetyczne kohorty odtwarzają rzeczywiste; preferują ją, ponieważ jest wyznaczona wyłącznie przez graf, nie wymaga optymalizacji ani ziarna losowego, w przeciwieństwie do maksymalizacji modularności, i pozostaje zdefiniowana, gdy od jednej siódmej do jednej trzeciej uczących się jest samotnych w składowej.

## Rozważania metodologiczne

- **Kodowanie jest fundamentem.** Wszystkie warianty sieciowe zależą od rzetelnego zakodowania surowych danych (wypowiedzi, zdarzeń, relacji) w dyskretne węzły/kody; zautomatyzowane kodowanie oparte na LLM jest coraz częściej stosowane, ale wymaga walidacji ludzkiej (np. κ Fleissa 0.70–0.71 w badaniach TNA). ([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]])
- **Traktuj zgodność koderów jako bieżącą kontrolę, a nie jednorazową statystykę.** [[preservice-teachers-noticing-ai-simulations-2026|Galiç et al. (2026)]] zakodowali 304 wypowiedzi o spostrzeżeniach przy α Krippendorffa = .803 i monitorowali zgodność przez całe badanie, ponownie kodując sporne wypowiedzi, ilekroć łączone κ spadło poniżej ich progu rekalibracji .85 (przy Przypadkach 18 i 27), i nie potrzebując dalszej rekalibracji do Przypadków 36–51. Sekwencja jest tu sednem: rzetelność mierzona tylko na końcu pozostawiłaby wczesne modele przejść oparte na dryfie koderów, ponieważ te cotygodniowe wzorce przejść były odkryciem badania.
- **Metryki na poziomie sieci podsumowują strukturę.** Gęstość, wzajemność, centralizacja oraz siła dochodząca/wychodząca opisują, czy interakcja jest losowa, czy zorganizowana wokół „grawitacyjnych” hubów, i jak wzajemna jest wymiana.
- **Do różnic między grupami potrzebne jest porównanie statystyczne.** Testy chi-kwadrat lub testy permutacyjne służą do ustalenia, że obserwowane różnice sieci (np. według biegłości) nie wynikają z przypadku. [[caeai-response-length-ai-ethics-education-2026|Shao et al. (2026)]] pokazują, że hipotezę zerową trzeba zbudować tak, by pasowała do tekstu. W dyskusji przypadku z dwudziestoma [[higher-ed|studentami studiów magisterskich]] z różnych dyscyplin udział współdzielonych terminów o rozmiarze 3 wzrósł z 5.2% do 8.0%, podczas gdy tokeny treści spadły do około 0.65× ich poziomu po lekturze. Test permutacyjny całego worka uznałby ten wzrost za istotny; ich test permutacji tokenów warunkowany długością — nie (Q6 p = .62, Q7 p = .15).
- **Zwaliduj narzędzie, zanim odczytasz jego sieć.** [[alatoai-ai-learning-environments-self-regulation-2026|Alatoai & Alshahri (2026)]] zbudowali 45-pozycyjny AI-STEM-MLCS pełną ścieżką rozwoju skali — współczynniki trafności treści ekspertów, eksploracyjna, a następnie konfirmacyjna analiza czynnikowa (CFI = 0.983, RMSEA = 0.019), ω McDonalda 0.888–0.905 i dwutygodniowe ICC test-retest 0.751–0.900 — zanim zamodelowali cztery wymiary eksploracyjną analizą grafów. Wyprowadzanie struktury z sieci, której węzłami są niezwalidowane wyniki skali, jest tym, przed czym ta kolejność chroni, a autorzy wskazują walidację swoistą dla Arabii Saudyjskiej jako granicę przenoszenia struktury.
- **Interpretuj ostrożnie.** Granularność węzłów (np. zgrubny węzeł „czat”) może zacierać intencję; zautomatyzowana klasyfikacja niesie pewną niejednoznaczność; a przekrojowa struktura sieci nie ustala przyczynowości.
- **Sieci, które obnażają to, co ukrywa agregat.** [[genai-social-annotation-epistemic-network-analysis-2026|Pan et al. (2026)]] stwierdzili, że klasa dokonująca adnotacji z GenAI uzyskała wyższe wyniki i wyższe zaangażowanie niż klasa kontrolna, a następnie podzielili klasę eksperymentalną według mediany wyników i pokazali, że zysk nie był wspólny: grupy o wysokich osiągnięciach inicjowały 60.7 procent próśb o informację zwrotną w swoich adnotacjach wobec 34.0 procent w grupach o niskich osiągnięciach, które pozostawały w pętli autoreferencyjnej (separacja grup istotna na osi X ENA, U = 25.00, p = 0.01). Lekcja projektowa jest taka, że jeden efekt na poziomie grupy może podsumowywać dwie różne struktury interakcji — a obie grupy były całymi klasami, więc porównanie identyfikuje wzorzec, nie przypisując mu przyczynowości.
- **Klastry współwystępowania słów i współautorstwa odzwierciedlają praktykę publikacyjną równie mocno jak powinowactwo intelektualne.** [[bulut-technology-supported-formative-assessment-2026|Bulut (2026)]] ostrzega, że centralność i klastrowanie bibliometryczne odzwierciedlają to, które miejsca publikacji, języki i regiony są indeksowane, więc mapa dziedziny nie jest neutralnym jej pomiarem.

## Implikacje dla badań nad SI w edukacji

1. **Preferuj metody procesu nad metrykami wyłącznie produktu.** Aby ocenić, czy narzędzia SI wspierają uczenie się, modeluj, jak uczący się faktycznie się angażują (podejmowanie, dialog, rewizja), metodami sekwencji/sieci, zamiast polegać wyłącznie na wynikach końcowych.
2. **Używaj ENA do porównywania strukturyzowania poznawczego.** Gdy pytasz, jak różni uczący się lub tryby (człowiek vs. SI) strukturalizują rozumowanie, ENA daje bezpośrednie, wizualne porównanie sieci współwystępowania — technikę dobrze dopasowaną do [[student-modeling|modelowania uczącego się]] pod kątem tego, jak łączy idee.
3. **Waliduj zautomatyzowane kodowanie.** Przy dużych zbiorach logów klasyfikacja oparta na [[llm|LLM]] jest potężna, ale musi być sprawdzona wobec kodowania ludzkiego (raportuj zgodność między koderami), zanim zinterpretujesz strukturę sieci.
4. **Traktuj środowisko jako system.** [[learning-environments-as-systems|Środowiska uczenia się jako systemy]] wykorzystują metody sieciowe do operacjonalizacji obrazu części i interakcji na różnych poziomach.
5. **Projektuj z myślą o zróżnicowaniu.** Analiza sieciowa często ujawnia, że *to samo* narzędzie SI wytwarza różne wzorce interakcji w podgrupach uczących się — co informuje projektowanie adaptacyjne, a nie ocenę „jedno dla wszystkich”.

## Walidacja ENA symulowanego dialogu współpracy

- **ENA jako walidacja symulowanego dialogu.** Fang (2026) stosuje epistemiczną analizę sieciową do oceny, czy dostrojone agenty LLM odtwarzają strukturę rzeczywistego dialogu [[problem-solving|rozwiązywania problemów]]. Porównując symulowane wektory sąsiedztwa z siecią empiryczną, raportuje odległość ENA 0.17 — w ramach progu 95. percentyla rozkładu zerowego, z p-wartością permutacyjną 0.65 — wykazując moc ENA jako [[quantitative-research|ilościowej]] kontroli wierności generatywnych [[simulation|symulacji]] dyskursu, obok innych zastosowań ENA/SNA/TNA w badaniach edukacyjnych.

## Częste nieporozumienia

- **„Analiza sieciowa jest obiektywna, bo jest obliczeniowa.”** **Kodowanie jest fundamentem**: wszystkie warianty sieciowe zależą od rzetelnego zakodowania surowych danych (wypowiedzi, zdarzeń, relacji) w dyskretne węzły, a kodowanie zautomatyzowane dziedziczy definicje po tym, kto je ustalił. [[visualization|Wizualizacja]] wygląda jak struktura emergentna, a jej węzły są interpretacyjnymi wyborami.
- **„Zmiana struktury sieci jest sama w sobie automatycznie zyskiem w uczeniu się.”** W dyskusji przypadku z **dwudziestoma studentami studiów magisterskich z różnych dyscyplin**, **udział współdzielonych terminów o rozmiarze 3 wzrósł z 5.2% do 8.0%**, podczas gdy **tokeny treści spadły do około 0.65× ich poziomu po czytaniu**. Dwa mierniki strukturalne ruszyły w przeciwnych kierunkach, więc „sieć się zmieniła” nie jest odkryciem, dopóki nie powiesz, według którego miernika i dlaczego to ma znaczenie.
- **„Współdzielenie większej liczby terminów oznacza lepszą współpracę.”** Rosnący udział współdzielonych terminów wraz ze spadającą różnorodnością tokenów treści jest spójny z konwergencją ku mniejszemu słownikowi. Konsensus i zawężenie są strukturalnie podobne, dlatego miernik potrzebuje treści, z której został obliczony.
