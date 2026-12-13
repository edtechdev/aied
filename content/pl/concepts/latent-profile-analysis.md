---
title: Analiza profili ukrytych (LPA)
type: concept
methods: [quantitative-research, research-methods-aied]
confidence: high
translation_of: concepts/latent-profile-analysis
source_updated: "2026-12-11T09:20:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [quantitative-research, mixed-methods-research, research-methods-aied, machine-learning, learning-analytics, student-modeling, educational-measurement, self-report-measures, differential-effects-across-learner-groups, technology-acceptance-model]
connected_articles: [ai-attitude-latent-profiles-career-development-2026, wu-psychological-adaptation-ai-japanese-learning-2026, liang-ai-learning-motivation-sdt-2026, trust-in-ai-psychological-profiles-ml-2026, teachers-ai-belief-profiles-talis-2024-2026]
contributors: [editor]
created: "2026-12-01T21:47:15-05:00"
updated: "2026-12-12T19:11:28-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Analiza profili ukrytych (LPA)** — metoda zorientowana na osobę, która dzieli próbę na nieobserwowalne podgrupy (profile), gdy każdy przypadek jest opisywany jednocześnie przez kilka zmiennych. To członek rodziny modelowania mieszanego oparty na wskaźnikach ciągłych; jej siostrzana **analiza klas ukrytych (LCA)** stosuje tę samą logikę do wskaźników kategorycznych. Obie zadają inne pytanie niż modele [[quantitative-research|zorientowane na zmienne]], które dominują w badaniach nad SI w edukacji. Zamiast pytać, ile średnio X przewiduje Y, pytają, ile różnych rodzajów uczącego się, [[teacher-role|nauczyciela]] czy menedżera kryje się wewnątrz tej średniej. Metoda pokazuje, że jedno narzędzie SI trafia bardzo różnie do różnych podgrup: pięć profili świadomości etycznej wśród ghańskich [[undergraduate-education|studentów studiów licencjackich]], sześć typologii gotowości wśród ukraińskich menedżerów edukacji, cztery profile akceptacji [[generative-ai|generatywnej SI]] wśród tajwańskich przyszłych nauczycieli.

## Pytania do rozważenia

- Badanie podaje, że średni komfort studentów z SI wynosi 3,8 na 5. Co ta średnia może ukrywać, jeśli jedna grupa jest entuzjastyczna, a inna po cichu oporna?
- LPA modeluje wyniki ciągłe; LCA modeluje kategorie. Jeśli kodujesz odpowiedzi z wywiadu jako „wzmianka o [[cognitive-offloading|nadmiernym poleganiu]]: tak/nie”, którego z nich potrzebujesz?
- Rozwiązanie pięcioprofilowe raportuje entropię 0.816; konkurencyjne czteroprofilowe osiąga 0.929, ale opisuje dane mniej bogato. Które byś opublikował?
- Profile są opisowe, a nie przyczynowe. Jeśli profil „Oporni sceptycy” wykazuje wysoką łatwość użycia, ale niską intencję przyjęcia, co to potwierdza, a czego nie?

## Wprowadzenie

Większość dowodów na SI w edukacji jest zorientowana na zmienne: szacuje średnie zależności, a średnie zakładają jednorodność. Metody zorientowane na osobę traktują natomiast osobę jako jednostkę analizy i pytają, ile odrębnych konfiguracji atrybutów istnieje w próbie. LPA należy do tej rodziny, a jej zysk tutaj polega na tym, że zamienia różnorodność uczących się z retorycznego twierdzenia w mierzalne ustalenie: gdy profile świadomości etycznej rozciągają się od 26,1 procent do 4,5 procent mimo wygodnej średniej w próbie, różnicowanie przestaje być preferencją projektową.

## Co robi ta metoda i kiedy jest właściwym narzędziem

LPA zakłada, że próba pochodzi z mieszanki podgrup, z których każda ma własne średnie i wariancje na wskaźnikach. Badacz dostarcza wskaźniki i liczbę grup; algorytm szacuje prawdopodobieństwo przynależności każdego przypadku i przypisuje według najwyższego prawdopodobieństwa, zwracając średni profil dla grupy, liczebność każdego profilu oraz podsumowanie tego, jak czysto przypadki się rozdzielają. To, którego członka rodziny użyjesz, wynika ze wskaźników, a nie z pytania badawczego:

- **LCA — wskaźniki kategoryczne.** Becker i współpracownicy przekształcili zakodowane kategorie odpowiedzi z otwartych odpowiedzi 1 189 studentów fizyki w zmienne wskaźnikowe i zachowali dwie klasy: Pragmatyczni Użytkownicy (70 procent) i Sceptyczni Nie-Użytkownicy (30 procent); ponieważ nieporuszony temat liczy się jako „brak poparcia”, autorzy sygnalizują nadmiar zer w ramce danych analizy.
- **LPA — wskaźniki ciągłe**, takie jak wyniki skal i średnie konstruktów. Chen i współpracownicy sprofilowali 128 tajwańskich przyszłych nauczycieli na pięciu konstruktach [[technology-acceptance-model|TAM]]/UTAUT2; Acquah i współpracownicy sprofilowali 509 ghańskich studentów na trzech wymiarach świadomości etycznej; Schweder i współpracownicy sprofilowali 2 464 studentów pod kątem zaspokojenia potrzeb [[motivation|motywacyjnych]].
- **Analiza przejść ukrytych (profili)** rozciąga rodzinę w czasie, szacując profile w każdej fali i prawdopodobieństwo przejścia między nimi. Liang i współpracownicy śledzili motywację do nauki z SI u 2 086 studentów przez rok; [[wu-psychological-adaptation-ai-japanese-learning-2026|Wu (2026)]] śledził 457 uczących się japońskiego przez trzy fale, przy czym profil nieadaptacyjny skurczył się z 26,48 do 17,74 procent.

Zwykłe grupowanie ([[machine-learning|k-średnich]] i hierarchiczne) dąży do tego samego celu zorientowanego na osobę, ale dzieli przypadki według odległości geometrycznej, a nie szacuje modelu probabilistycznego. Sięgaj po LPA lub LCA, gdy pytanie dotyczy podgrup — czy „uczący się” jest fikcją na poziomie agregacji twojej próby i czy podgrupy różnią się kształtem, a nie tylko poziomem. Nie sięgaj po nie, gdy potrzebujesz średniego efektu interwencji: rozwiązanie pięcioprofilowe wewnątrz [[rct|randomizowanego badania]] [[intelligent-tutoring|adaptacyjnego tutora]] przewidywało różnice w teście końcowym (częściowa η² = .27), ale nie wykazało interakcji warunku × profil (ps ≥ .198).

## Jak badania wykorzystują tę metodę

Powtarzają się trzy zastosowania.

- **Ustalanie heterogeniczności przed projektowaniem dla niej.** Badanie ankietowe Kremena i współpracowników wśród 395 ukraińskich menedżerów edukacji wykorzystało zorientowaną na osobę LCA, by pokazać, że „menedżer” jest fikcją: sześć typologii rozciąga się od Ograniczonych kompetencyjnie (25,6 procent, chętnych, ale bez umiejętności) do Sceptyków bez barier (najwyższa gotowość, ale 74 procent nieufności do SI), a autorzy odczytują je jako mandat do zróżnicowanego szkolenia.

- **Dopasowanie międzysystemowe jako kontrola stabilności.** [[teachers-ai-belief-profiles-talis-2024-2026|Fang i Jin (2026)]] zachowali cztery profile przekonań z 40 680 nauczycieli w 49 systemach edukacji (od Obojętnych 6,13% do Wyważonego Poparcia 56,29%), a zmiana odniesienia dopasowania pozostawiła zgodność klasyfikacji na poziomie 99,62% — przy czym użyteczność porządkowała profile identycznie we wszystkich 49 systemach, a ryzyko nie.
- **Odzyskiwanie podgrup, które ukrywa agregat.** Acquah i współpracownicy zachowali pięć profili świadomości etycznej od Wszechstronnej Bardzo Wysokiej (26,1 procent) do Niskiej Świadomości Etycznej (4,5 procent, dobroczynność 2,06), rozrzut od nieco ponad ćwierci próby do mniej niż jednej dwudziestej. Chen i współpracownicy stwierdzili, że Oporni Sceptycy raportowali wysoką postrzeganą łatwość użycia, ale bardzo niską intencję behawioralną — najczystsza demonstracja, że paradoks łatwości użycia i intencji jest niewidoczny dla modelu na poziomie średnich.
- **Profilowanie kalibracji, a nie poziomu.** Badanie kompetencji nauczycieli w zakresie SI zastosowało LPA do zgodności między [[self-report-measures|samooceną]] a miarami obiektywnymi, uzyskując sześć profili: przeszacowanie, niedoszacowanie, zgodność oraz grupę niskie/niskie skupioną wśród nauczycieli bez wcześniejszego doświadczenia z [[ai-literacy|kompetencjami w zakresie SI]]. Tutaj profile opisują wzorzec między instrumentami, a nie przedział wyników.

Profile służą następnie jako zmienna niezależna: dyscyplina kształtowała przynależność wśród przyszłych nauczycieli (V Craméra = 0.532, studenci STEM skupieni w profilu Pionierów Technologii), a przynależność przewidywała późniejsze [[self-efficacy|poczucie własnej skuteczności]], wypalenie i [[anxiety-and-stress|lęk przed SI]] w innych miejscach literatury.

## Wybór liczby profili

Żadna pojedyncza statystyka nie wybiera rozwiązania; zatrzymanie jest osądem podejmowanym na podstawie kilku kryteriów łącznie.

- **Kryteria informacyjne (BIC, AIC).** Niższa wartość zwykle oznacza lepszy model, ale monotoniczny spadek sygnalizuje problem, a nie zwycięzcę. W badaniu ukraińskich menedżerów BIC spadał monotonicznie w zakresie od dwóch do sześciu klas, bez wyraźnego minimum, a autorzy na tej podstawie nazywają swoje rozwiązanie sześcioklasowe eksploracyjnym.
- **Entropia.** Podsumowanie pewności klasyfikacji, bliższe 1 oznacza czystsze przypisanie. Chen i współpracownicy raportują 0.985 dla czterech profili; Acquah i współpracownicy raportują 0.816 dla pięciu profili wobec 0.929 dla czterech i sami sugerują konsolidację dla stabilniejszego grupowania.
- **[[explainable-ai|Interpretowalność]] i liczebność profili.** Badanie profilowania zaufania do SI zachowało trzy skupienia, choć indeks Calinski–Harabasz preferował dwa, ponieważ trzy były interpretowalne, i odnotowuje, że współczynnik sylwetki 0.288 wskazuje na słabe lub graniczne rozdzielenie. Chen i współpracownicy ostrzegają, że ich najmniejszy profil (14,06 procent ze 128 przypadków) może być niestabilny, a najmniejszy profil w badaniu ghańskim obejmuje tylko 23 studentów, co jego autorzy proponują scalić.
- **Stabilność przy ponownym próbkowaniu.** Stabilność bootstrap jest uczciwą kontrolą tego, czy profile powtórzyłyby się w nowej próbie: średni skorygowany indeks Randa wynosił 0.385 dla ukraińskiego rozwiązania sześcioklasowego, ale 0.989 w 100 losowych inicjalizacjach w badaniu zaufania do SI — ten sam nominalny projekt, bardzo różna waga dowodowa.
- **Testy ilorazu wiarygodności bootstrap (BLRT)** oraz test Lo–Mendella–Rubina to standardowi towarzysze BIC i entropii w szerszej literaturze modelowania mieszanego, ale badane tu opracowania profili rzadko je raportują. Tam, gdzie strona podaje tylko BIC i entropię, traktuj liczbę klas jako wstępną.
- Entropia mierzy, jak czysto rozwiązanie porządkuje przypadki, a nie ile wyjaśnia. Analiza profili ukrytych zaangażowania 412 studentów uniwersytetu z [[generative-ai|generatywną SI]] klasyfikowała czyściej na poziomie aspektów niż na poziomie cechy — entropia .983 wobec .891 — i zwróciła te same trzy profile z różnymi udziałami, a jednak autorzy nie raportują wyraźnej przyrostowej trafności predykcyjnej dla żadnego wyniku zaangażowania. Wartość drobniejszego rozwiązania lokują w różnicowaniu i opisie profili, a nie w predykcji. Wyostrzenie przypisania i poprawa predykcji to odrębne osiągnięcia i tylko drugie uzasadnia preferowanie bogatszego modelu, gdy wynik jest celem analizy ([[xia-personality-profiles-ai-engagement-2026|Xia i wsp., 2026]]).

- **Kontrola ilorazu wiarygodności, którą pomija większość badań profili.** [[ai-attitude-latent-profiles-career-development-2026|Song i wsp. (2026)]] zachowali cztery profile (entropia 0.824) z 379 studentów biznesu i podali decyzję Lo–Mendella–Rubina: istotna przy czterech (p = 0.035) i nieistotna przy pięciu (p = 0.376).
- **Zatrzymanie liczby klas bronione rozwiązaniem konkurencyjnym i testem ilorazu wiarygodności.** [[suria-martinez-academic-self-efficacy-motor-disabilities-2026|Suriá-Martínez i wsp. (2026)]] raportują, że rozwiązanie czteroprofilowe pasowało nieco lepiej do danych 102 studentów, ale nie poprawiało dopasowania istotnie i pozostawiało najmniejszą klasę na poziomie 12,7 procent, więc zachowują trzy profile (entropia .89), a nie lepiej dopasowany numerycznie model. Raportowanie przegranego rozwiązania i tego, co je zdyskwalifikowało, czyni zachowaną liczbę klas osądem, który czytelnicy mogą sprawdzić, a celowa, 12-pozycyjna miara użycia SI w tym badaniu — zwalidowana na odrębnej próbie 85 osób, którą autorzy nazywają wstępną — wyznacza drugą granicę jego dowodów.

- **Ograniczony model można obronić, dopasowując go ponownie w wersji swobodniejszej.** López-Costa i współpracownicy raportowali wartości p testu BLRT przypięte do tej samej dolnej granicy dla sąsiednich rozwiązań, więc test nie potrafił rozdzielić pięciu profili od sześciu ([[lopez-costa-teacher-ai-data-literacy-profiles-2026|López-Costa, Donate-Beby i Amo-Filvà, 2026]]). Ich rozwiązanie pięcioprofilowe pochodzi z porównania specyfikacji bez kowariancji (entropia 0.914) z wersją swobodniejszą, która pasowała lepiej (BIC −1409.15 wobec −1305.93), ale pozostawiała ośmioro nauczycieli w najmniejszej klasie. Przypisania modalne zgadzały się w 83,06% (skorygowany indeks Randa 0.554), dlatego dwa peryferyjne profile pozostały wstępne, zamiast ustalić się jako stabilne typy.

Raportuj porównania, a nie tylko zwycięzcę: strona, która mówi „zachowaliśmy pięć profili” bez rozwiązania konkurencyjnego, wartości entropii i liczebności najmniejszego profilu, nie daje czytelnikom sposobu oceny tego wyboru.

## Odczytywanie i raportowanie wyników oraz gdzie się one mylą

Czytaj profil po jego kształcie, a nie tylko po poziomie. W badaniu ghańskim profile różnią się konfiguracją autonomii, dobroczynności i sprawiedliwości — największy łączy silną autonomię z niższą dobroczynnością — więc dwa profile mogą plasować się na podobnych ogólnych poziomach i wciąż wymagać innego nauczania.

Cztery ostrzeżenia, każde sformułowane na stronach źródłowych:

1. **Profile są opisowe.** Mówią, kto jest w próbie, a nie dlaczego, a projekty przekrojowe nie mogą pokazać stabilności ani ruchu (badanie przyszłych nauczycieli, ghańskie i fizyczne). Tylko analizy podłużne — roczne badanie przejść i trzy fale Wu — wspierają twierdzenia o ruchu, i nawet tam ruch jest współwystępowaniem, a nie efektem interwencji.
2. **Przynależność jest szacowana, a nie obserwowana.** Przypadki są przypisywane według najwyższego prawdopodobieństwa a posteriori, więc jednostki blisko granicy klasyfikuje się z realną niepewnością; niska entropia i słabe wartości sylwetki oznaczają, że granice należy czytać jako miękkie.
3. **Wybór wskaźników definiuje odpowiedź.** Profile zależą całkowicie od tego, które zmienne wchodzą do modelu, więc heterogeniczność, której badanie nie mierzy, jest heterogenicznością, której nie może znaleźć — badanie ghańskie zebrało wśród danych tła tylko płeć i dlatego nie może powiedzieć, co przewiduje przynależność.
4. **Wykryta heterogeniczność to nie wykryta przyczynowość.** Brak interakcji profil × warunek w badaniu tutora jest przypomnieniem: profilowanie wyniku wewnątrz badania nie jest testem moderacji efektu interwencji.

## Implikacje dla SI w edukacji

1. **Mierz heterogeniczność, zanim zarekomendujesz interwencję.** Profile wielokrotnie umieszczają ćwierć lub więcej próby poniżej nagłówkowej średniej; projektuj dla profili, które istnieją, a nie dla średniej.
2. **Preferuj metody zorientowane na osobę, gdy rezultatem ma być różnicowanie.** Badanie przyszłych nauczycieli i badanie menedżerów przedstawiają tę zmianę jako swój wkład metodologiczny, ponieważ przeciętni predyktory nie mogą ujawnić konfiguracji, które uzasadniają zróżnicowane wsparcie.
3. **Raportuj dowody zatrzymania w pełni.** Publikuj porównania BIC/AIC, entropię, liczebności profili i kontrolę stabilności oraz mów wprost, gdy liczba klas jest eksploracyjna.
4. **Traktuj profile jako diagnostykę, a nie etykiety.** Profil to konstrukt badawczy z szacowaną granicą, więc narzędzie przypisujące jednostki do nazwanych kategorii niesie ostrożność właściwą każdemu instrumentowi [[educational-measurement|pomiaru]] — a [[differential-effects-across-learner-groups|zróżnicowane efekty między grupami uczących się]] zasługują na taką samą wnikliwość jak każda analiza podgrup.

## Częste nieporozumienia

- **„Analiza profili ukrytych odkrywa grupy, które istnieją.”** LPA zamienia różnorodność uczących się z retorycznego twierdzenia w mierzalne ustalenie, a profile są **modelem kontinuum podzielonego w wybranych granicach**, a nie naturalnymi rodzajami. Liczba profili jest decyzją analityczną.
- **„Każdy członek rodziny zmiennych ukrytych jest w porządku.”** To, którego użyjesz, **wynika ze wskaźników**: **LCA dla wskaźników kategorycznych**, LPA dla ciągłych. Wybór metody najpierw, a wskaźników potem, czyni wynik artefaktem tego wyboru.
- **„Profile są porównywalne między badaniami.”** Chen i współpracownicy sprofilowali **128 tajwańskich przyszłych nauczycieli** na pięciu konstruktach [[technology-acceptance-model|TAM]]/UTAUT2, a Acquah i współpracownicy sprofilowali **509 ghańskich studentów**. Różne wskaźniki w różnych populacjach nie dają współmiernych etykiet profili.
