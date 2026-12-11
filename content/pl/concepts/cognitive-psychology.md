---
title: Psychologia poznawcza
type: concept
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]
translation_of: concepts/cognitive-psychology
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T18:33:38-05:00"
updated: "2026-12-10T21:12:23-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Psychologia poznawcza / kognitywizm** — rodzina teorii, które wyjaśniają uczenie się poprzez wewnętrzne procesy umysłowe — uwagę, percepcję, pamięć, rozumowanie i metapoznanie — a nie wyłącznie poprzez obserwowalne zachowanie. W [[ai-education|edukacji z AI]] założenia kognitywistyczne leżą u podstaw najbardziej charakterystycznych osiągnięć tej dziedziny: systemów [[intelligent-tutoring|inteligentnego tutorowania]], które modelują wiedzę uczącego się, [[knowledge-tracing|śledzenia wiedzy]] i [[cognitive-diagnosis|diagnozy poznawczej]], które śledzą, co uczący się wie, projektów [[feedback|informacji zwrotnej]] opartych na diagnozie błędów oraz całej rodziny [[student-modeling|modelowania uczącego się i nauczania adaptacyjnego]]. Kognitywizm jest stanowiskiem pośrednim między [[behaviorism|behawioryzmem]] (uczenie się jako zmiana zachowania) a [[constructivist|konstruktywizmem]] (uczenie się jako aktywne tworzenie znaczenia) i stanowi perspektywę teoretyczną najściślej związaną z metaforą komputerową umysłu, która ożywiała wczesną AIED.

## Pytania do rozważenia

- Kiedy myślisz o „uczeniu się", wyobrażasz sobie zmianę w tym, co ktoś robi, czy zmianę w tym, co wie i co potrafi przywołać? Jak ta różnica mogłaby zmienić to, jak oceniasz, czy narzędzie do tutorowania z AI faktycznie działa?
- Tutorowanie z AI opiera się na „metaforze komputerowej" — traktowaniu umysłu jako systemu przetwarzania informacji z ograniczeniami pamięci. Gdzie ta metafora wydaje się mocna, a gdzie może pomijać coś ważnego o tym, jak uczą się ludzie?
- Narzędzie AI sprawia, że zadanie wydaje się bezwysiłkowe: wyjaśnia następny krok, zmniejsza tarcie, a uczący się wypada świetnie, korzystając z niego. Czy to liczy się jako skuteczne [[teacher-role|nauczanie]]? Skąd wiedziałbyś, czy uczący się potrafi teraz wykonać to zadanie bez narzędzia?
- Teoria obciążenia poznawczego rozróżnia obciążenie wewnętrzne, zbędne i produktywne. Gdybyś projektował asystenta AI, jaki rodzaj obciążenia celowo starałbyś się zmniejszyć, a którego uważałbyś, żeby NIE usuwać?
- Jeśli uczący się wie, że może przenieść pamięć i rozumowanie na AI, to kiedy jest to sprytna strategia, a kiedy skrót, który po cichu uniemożliwia uczenie się? Co wyznacza tę różnicę?
- Kognitywizm zakłada, że wiedzę można rozłożyć na komponenty i śledzić w czasie. Co może zginąć, gdy redukujemy rozumienie uczącego się do zbioru identyfikowalnych komponentów wiedzy?

## Wprowadzenie

Psychologia poznawcza to tradycja teorii uczenia się, która traktuje uczenie się jako zmianę wewnętrznych reprezentacji umysłowych — pojęć, schematów i procedur przechowywanych w pamięci — a nie jako zmianę obserwowalnego zachowania. Jej słownik przetwarzania informacji (uwaga, kodowanie, wydobywanie, ograniczona pamięć robocza) dostarczył zarówno języka diagnostycznego dla trudności w uczeniu się, jak i architektury stojącej za [[intelligent-tutoring|inteligentnym tutorowaniem]] i [[knowledge-tracing|śledzeniem wiedzy]]: systemów, które wnioskują o stanie wewnętrznym uczącego się i dostosowują się do niego. Pozostaje ramą odniesienia dla [[metacognition|metapoznania]], [[desirable-difficulties|pożądanych trudności]] i [[self-regulated-learning|samoregulowanego uczenia się]].

[[seeing-cognitive-representations-eeg-reconstruction|Su i in. (2026)]] zrekonstruowali obrazy z EEG uczących się podczas filmów przyrodniczych i stwierdzili, że wierność reprezentacji szła w parze z wynikiem testu (współczynnik regresji 0.8481, R² = 0.79) — bezpośredni dowód, że miara reprezentacji wewnętrznej może indeksować kodowanie

## Główne idee

- **Uczenie się jest zmianą wewnętrznych reprezentacji umysłowych.** Kognitywizm utrzymuje, że uczenie się polega na przyswajaniu, przechowywaniu i reorganizacji wiedzy w pamięci — pojęć, schematów i procedur — a nie tylko na zmianie obserwowalnej odpowiedzi. Liczy się to, co uczący się *wie i potrafi przywołać*, a nie tylko to, co robi.
- **Metafora przetwarzania informacji (komputerowa).** Umysł jest traktowany jako system przetwarzania informacji z pojemnościami i wąskimi gardłami — [[item-response-theory|pomiar]] utajonej zdolności, ograniczenia pamięci roboczej, kodowanie i wydobywanie — co jest dokładnie tym modelem, który sprawił, że tutorowanie z AI (program komputerowy, który modeluje poznanie uczącego się i dostosowuje się do niego) stało się naturalnym rozwiązaniem.
- **Uwaga i pamięć są ograniczone.** Pamięć robocza ma ograniczoną pojemność; trwałe uczenie się wymaga kodowania do pamięci długotrwałej poprzez powtarzanie, elaborację i [[retrieval-spacing-interleaving|praktykę wydobywania]]. Wiąże to kognitywizm z [[research-methods-aied|badaniami]] nad [[cognitive-offloading|odciążaniem poznawczym]] (przenoszeniem pamięci i przetwarzania na narzędzia zewnętrzne) oraz z „luką między wykonaniem a uczeniem się", gdy AI omija wydobywanie i praktykę.
- **Metapoznanie reguluje poznanie.** [[metacognition]] — monitorowanie i kontrolowanie własnego myślenia — to konstrukt wyraźnie kognitywistyczny, który wyjaśnia, dlaczego kalibracja uczących się co do tego, kiedy polegać na AI, ma znaczenie dla uczenia się (zob. [[cognitive-offloading|odciążanie poznawcze]] i [[self-regulated-learning|samoregulowane uczenie się]]).
- **Wiedza jest rozkładalna i identyfikowalna.** Kognitywistyczna AIED zakłada, że wiedzę uczącego się można przedstawić jako komponenty i śledzić w czasie — to fundament [[knowledge-tracing|śledzenia wiedzy]], [[cognitive-diagnosis|diagnozy poznawczej]] i [[item-response-theory|teorii odpowiedzi na pozycję testową]]. Identyfikowalność jest także regułą punktowania. Cztery reguły aktualizacji [[knowledge-tracing|śledzenia wiedzy]] działają na tych samych sekwencjach zdarzeń ASSISTments: zaliczenie dowolnego ukończenia z pomocą ogłosiło opanowanie 93.9% par uczeń–umiejętność, wobec 72.8%, gdy wiersze z pomocą czytano jako nieudane pierwsze próby. Pary, które łagodna reguła ogłosiła wcześnie, osiągnęły następnie dokładność 0.709 bez pomocy, wobec 0.857 tam, gdzie reguły się zgadzały ([[crediting-assisted-work-inflates-mastery-2026|Srivastava, 2026]]). Model śledzi tylko to, co pozwala mu policzyć reguła dowodowa.

## Kognitywizm a AI w edukacji

### Kognitywistyczne korzenie AIED

Kognitywizm jest prawdopodobnie teorią, której AI w edukacji zawdzięcza samo swoje istnienie. Wczesne tutorzy poznawczy (np. tutorzy Andersona oparci na ACT-R) [[embodied-learning|ucieleśniali]] założenie, że uczenie się można modelować jako reguły produkcji, a system może śledzić, które reguły uczący się opanował. Dało to kanoniczną architekturę, która wciąż definiuje tę dziedzinę: model dziedziny, [[student-modeling|model ucznia]] śledzący stan wiedzy uczącego się oraz model [[pedagogy|pedagogiczny]], który dostosowuje nauczanie — wszystko kognitywistyczne u źródła. Współczesne [[knowledge-tracing|śledzenie wiedzy]] (bayesowskie, głębokiego uczenia i oparte na IRT) oraz [[cognitive-diagnosis|diagnoza poznawcza]] kontynuują tę tradycję. To samo założenie leży u podstaw [[intelligent-tutoring|inteligentnego tutorowania]], [[adaptive-learning|uczenia się adaptacyjnego]] i [[personalized-learning|personalizacji uczenia się]], które grupuje się pod parasolem [[student-modeling|modelowania uczącego się i nauczania adaptacyjnego]].

### Obciążenie poznawcze a projektowanie nauczania

Teoria obciążenia poznawczego (CLT) to najszerzej stosowane ramy kognitywistyczne w [[learning-design|projektowaniu nauczania]]: rozróżnia obciążenie wewnętrzne (złożoność zadania), zbędne (tarcie w prezentacji) i produktywne (wysiłek budowania schematów). Dobrze zaprojektowana AI powinna zmniejszać obciążenie zbędne, zachowując przetwarzanie produktywne; słabo zintegrowana AI zmniejsza wszystkie trzy, pozostawiając ukończone zadania z pustym uczeniem się. Ujęcie pamięci roboczej w CLT ma też kluczowe znaczenie w debatach o [[cognitive-offloading|odciążaniu poznawczym]] — czy AI zmniejsza szkodliwe obciążenie zbędne, czy zamyka obwód przetwarzania produktywnego, które wytwarza uczenie się.

Obciążenie odzwierciedlało raczej organizację wysiłku niż jego ilość: wśród 67 przyszłych nauczycieli projektujących konspekty lekcji z generatywną AI grupa o wyższej jakości nie różniła się w deklarowanym wysiłku (2.85 wobec 3.26), ale zgłaszała niższe wymagania umysłowe (3.09 wobec 4.03) i frustrację (2.12 wobec 3.82) ([[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang i in. (2026)]]).

Kognitywna teoria uczenia się multimedialnego Mayera (CTML) stosuje te same założenia o pamięci roboczej do samych materiałów, a jej zalecenia są niezwykle konkretne: uczący się osiągają lepsze wyniki, gdy słowa i obrazy występują razem niż gdy są tylko słowa, gdy materiał zbędny jest wyłączony, gdy lekcja jest podzielona na segmenty i tempo dyktuje użytkownik, a nie prezentowana jako jeden ciągły blok, gdy odpowiadające sobie słowa i obrazy pojawiają się blisko i w tym samym czasie, oraz gdy narracja jest konwersacyjna i w przyjaznym ludzkim głosie, a nie formalna lub generowana maszynowo.

### Uwaga: mierzona stale, rzadko definiowana

Kognitywizm umieścił uwagę wśród swoich procesów rdzeniowych, a potem pozostawił ten termin luźny, a literatura o AI w edukacji przeniosła tę luźność dalej. W przywoływanych tu badaniach nazywa on trzy różne rzeczy: gdzie pada spojrzenie, czy umysł pozostaje przy zadaniu i ile wysiłku kontrolnego rekrutuje zadanie. Każda ma własną miarę, a mieszanie ich jest przyczyną, dla której liczby dotyczące dokładności źle podróżują między artykułami.

Wykrywanie błądzenia myśli pokazuje koszt tej luźności. Bodonhelyi i współpracownicy przejrzeli 60 badań, a następnie ponownie uruchomili 14 zbiorów danych w jednym protokole niezależnym od osoby: średnie AUC spadło z 87.6% raportowanych do 59.1%, gdy model testowano na niewidzianych uczących się ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi i in., 2027]]). Każda modalność pozostała powyżej losowej i żadna nie przekroczyła jej znacznie — i to jest uczciwy stan wiedzy dla [[sensor-and-gaze-analytics|wykrywania uwagi za pomocą czujników]] w klasach.

Uwaga jest też wynikiem, o którego degradację oskarża się korzystanie z AI, a dowody rozdzielają się ze względu na mechanizm. Wśród 530 studentów strategiami współwystępującymi z mniejszym rozproszeniem cyfrowym były strategie samoregulacji — wyznaczanie celów, porządkowanie środowiska, zarządzanie czasem — a nie siła woli ([[decreasing-digital-distraction-college-online-learning-2026|Shi i in., 2026]]). Trzynaścioro dzieci w wieku od sześciu do siedmiu lat i szesnastu dorosłych odbyło w skanerze tę samą pięciominutową rozmowę z ChatGPT; dorośli pokazali silniejszą łączność wewnątrz sieci w sieciach czołowo-ciemieniowej (F(1,27) = 8.77, P = 0.006) i istotności (F(1,27) = 5.65, P = 0.025), a dzieci nie ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus i in., 2026]]). To mała różnica rozwojowa w jednym zadaniu, a nie wyrok o zdolności koncentracji.

Dla praktyki rozróżnienie ma znaczenie: narzędzie, które raportuje „uwagę", zwykle raportuje spojrzenie albo klasyfikator odejścia od zadania, a żadne z nich nie upoważnia do twierdzenia, że uczący się jest zaangażowany albo się uczy. Stronę wynikową omawia [[student-engagement|zaangażowanie studentów]].

### Kognitywizm a behawioryzm i konstruktywizm

- **A [[behaviorism]]:** Behawioryzm wyjaśnia uczenie się jako obserwowalną zmianę zachowania poprzez wzmocnienie i ćwiczenie; kognitywizm obstaje przy reprezentacjach wewnętrznych i śledzi stany umysłowe. Praktyka AI często pokazuje lukę „konstruktywizm z nazwy, behawioryzm w praktyce", ale projekty kognitywistyczne (modelowanie ucznia, śledzenie wiedzy) różnią się od czystego behawiorystycznego ćwiczenia z informacją zwrotną, ponieważ *reprezentują wnioskowaną wiedzę uczącego się i dostosowują się do niej*, a nie tylko wzmacniają odpowiedzi.
- **A [[constructivist|konstruktywizmem]]:** Konstruktywizm utrzymuje, że [[learners|uczący się]] aktywnie tworzą znaczenie poprzez doświadczenie; kognitywizm kładzie nacisk na trafne kodowanie (często wstępnie ustrukturyzowanej) wiedzy i umiejętności. Kognitywistyczne korzenie AIED (ustrukturyzowane dziedziny, jawne komponenty wiedzy) bywają krytykowane przez konstruktywistów jako zbyt behawiorystyczne lub zbyt transmisyjne, podczas gdy kognitywizm odpowiada, że to reprezentowanie i śledzenie wiedzy umożliwia prawdziwie adaptacyjne nauczanie.
- **A [[learning-sciences|naukami o uczeniu się]]:** Kognitywizm dostarcza mechanizmów, z którymi projektuje ta dziedzina — pamięć robocza, kodowanie, wydobywanie, rozkładalne komponenty wiedzy — ale sam nie jest nastawiony projektowo. Wyjaśnia, jak przebiega uczenie się; nauki o uczeniu się pytają, jak budować środowiska, w których ono zachodzi, i poddają te projekty testom empirycznym.

### Napięcie ery AI: granica kognitywizmu pod presją

[[generative-ai|Generatywna AI]] zarówno rozszerza, jak i podważa kognitywizm. Rozszerza go, czyniąc reprezentacje wiedzy potężniejszymi (LLM-y jako silniki wiedzy, które można śledzić przez [[knowledge-tracing|śledzenie wiedzy]] i dostosowywać przez [[student-modeling|modelowanie ucznia]]). Podważa go, komplikując to, gdzie „jest" poznanie: gdy AI realizuje rozumowanie, pamięć, a nawet funkcje metapoznawcze, kognitywistyczne założenie, że uczenie się to wewnętrzne przetwarzanie w indywidualnym umyśle, zostaje zachwiane — jak argumentują [[distributed-cognition|poznanie rozproszone]], [[ai-cognitive-partner-co-regulation-learning|współregulacja]] i ujęcia posthumanistyczne, poznanie może być rozproszone między systemami ludzkimi i sztucznymi. A jednak kognitywistyczne pytanie pozostaje centralnym pytaniem dziedziny: *czy uczący się internalizuje wiedzę, czy przechowuje ją narzędzie?* To pytanie o odciążanie poznawcze i lukę między wykonaniem a uczeniem się w najczystszej postaci.

Eksperyment z 2026 r. nadaje tej granicy od strony pamięci konkretny tryb awarii. Tylko 44.8% z 328 dorosłych, którzy przeczytali wprowadzające w błąd podsumowanie AI, poprawnie zidentyfikowało później szczegół filmu, wobec 83.6% tych, którzy przeczytali podsumowanie spójne. Etykieta „AI" czy „człowiek" nie miała znaczenia, podobnie jak deklarowane zaufanie do AI ([[sim-ai-summary-memory-distortion-2026|Sim, Eiger & Kohno, 2026]]). To pamięć źródła, a nie uczenie się w klasie, ale płynne podsumowanie może nadpisać zapis źródła u uczącego się, co ma znaczenie dla nauki i oceniania.

## Implikacje dla projektowania i badań

1. **Projektuj pod kątem internalizacji, nie tylko wykonania.** Kognitywistyczną AIED należy oceniać po tym, czy uczący się potrafi przywołać i zastosować wiedzę *bez* narzędzia — a nie po wykonaniu z pomocą. To [[ai-misuse-learning-harm|luka między wykonaniem a uczeniem się]] i uzasadnienie pomiaru [[transfer-of-learning|transferu]] bez pomocy.
2. **Reprezentuj uczącego się, nie tylko reaguj.** Przypnij ustrukturyzowane [[student-modeling|modelowanie ucznia]] i [[knowledge-tracing|śledzenie wiedzy]] do dialogu z AI, aby system dostosowywał się do wnioskowanej wiedzy, a nie odpowiadał płynnie, ale na ślepo.([[educlaw-bench-pedagogical-llm-agents-2026|Lee i in., 2026]])
3. **Szanuj ograniczenia pamięci roboczej.** Stosuj teorię obciążenia poznawczego do UX AI: zmniejszaj obciążenie zbędne (tarcie, przeciążone interfejsy), zachowując przetwarzanie produktywne ([[desirable-difficulties|produktywny wysiłek]], praktyka wydobywania), zamiast minimalizować cały popyt poznawczy.
4. **Kalibruj metapoznanie.** Ponieważ [[metacognition|metapoznanie]] rządzi tym, kiedy uczący się decydują się odciążyć poznanie, nauczanie kalibracji (wiedza o tym, co faktycznie potrafi się zrobić bez pomocy) jest kognitywistyczną odpowiedzią na nadmierne poleganie (zob. [[cognitive-offloading|odciążanie poznawcze]]).

Rozwój to osobne zagadnienie: te mechanizmy są traktowane jako stabilne, podczas gdy [[developmental-psychology|psychologia rozwojowa]] pyta, jak zmieniają się z wiekiem i co to oznacza dla używania AI w grupach wiekowych.

## Typowe błędne przekonania

- **„Reprezentacje umysłowe są nieobserwowalne, więc kognitywne twierdzenia o uczeniu się to założenia."** Rekonstrukcja obrazów z **EEG** uczących się podczas filmów przyrodniczych wykazała, że **wierność reprezentacji szła w parze z wynikiem testu** (współczynnik regresji **0.8481, R² = 0.79**). Kognitywistyczna przesłanka o reprezentacji wewnętrznej jest mierzalna, a pomiar przewidywał wynik.
- **„Wysokie R² oznacza, że reprezentacja wyjaśnia uczenie się."** R² = 0.79 to silny związek między wiernością a wykonaniem na tym samym materiale. Nie dowodzi, że podniesienie wierności podnosi wykonanie — a to jest twierdzenie interwencyjne.
- **„Komponenty wiedzy to wygodna fikcja modelowa."** To rozkładalność umożliwia [[knowledge-tracing|śledzenie wiedzy]] i [[cognitive-diagnosis|diagnozę poznawczą]], a metody działają w takim stopniu, w jakim założenie się utrzymuje. Traktowanie go jako fikcji odrzuca powód, dla którego metody dają użyteczne oszacowania — a traktowanie go jako faktu przecenia to, co dopasowany model mówi o umyśle.
