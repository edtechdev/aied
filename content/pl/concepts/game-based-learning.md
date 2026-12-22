---
title: Uczenie oparte na grach (Game-Based Learning)
type: concept
pedagogy: [active-learning, game-based-learning, motivation, student-engagement]
technology: [educational-robotics]
confidence: high
connected_concepts: [educational-robotics, student-engagement, motivation, self-determination-theory, active-learning, simulation, project-based-learning, computational-thinking, cs-education, pedagogy, virtual-and-augmented-reality]
connected_articles: [karampa-students-game-designers-ai-literacy-2026, ai-game-based-learning-systematic-review-2026, game-based-gamified-robotics-education-review-2026, remind-robot-mediated-roleplay-antibullying-2026, motibo-digital-storytelling-robots-motivation-2026, bots-blocks-project-based-robotics-education-2026, white-wu-robotics-ai-education-2026, genai-motivation-engagement-2026, nasa-tlx-workload-gamified-ai-2026, arcs-motivational-ergonomics-gamified-ai-2026, xie-genai-mystery-game-legal-education-2026, hengsawat-ai-game-based-learning-computational-thinking-2026, kumar-picprompt-game-prompt-engineering-k12-2026, flor-unda-machine-learning-serious-games-review-2026, ashley-standards-to-simulation-genai-game-design-2026, du-conversational-ai-spoken-english-2026, yan-design-application-enhanced-serious-game-2026, huang-gamified-movement-assessment-feedback-university-2026, mcgiff-udgames-verifying-grammar-user-llm-2026]
translation_of: concepts/game-based-learning
source_updated: "2026-12-09T12:45:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T20:27:25-05:00"
updated: "2026-12-10T21:40:20-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Uczenie oparte na grach (GBL)** — wykorzystanie samych gier (cyfrowych lub fizycznych) jako medium i kontekstu uczenia się, gdzie mechanika, wyzwania i progresja gry niosą treść edukacyjną. Uczący się uczą się *poprzez* granie. Pokrewnie, **grywalizacja** stosuje elementy projektowania gier (punkty, odznaki, poziomy, tabele wyników) do aktywności edukacyjnych, które grami nie są, nie zamieniając ich w pełne gry. W edukacji z SI i [[educational-robotics|robotyką]] oba podejścia służą temu, by treści techniczne były angażujące i motywujące.

## Pytania do rozważenia

- Uczenie oparte na grach używa samej gry jako medium uczenia się — uczysz się *poprzez* granie. Grywalizacja tylko dokłada punkty, odznaki i poziomy do aktywności, która grą nie jest. Jak bardzo różnią się twoim zdaniem te dwa podejścia w efekcie na rzeczywiste uczenie się, w porównaniu z krótkoterminowym zaangażowaniem?
- Przegląd porównawczy wykazał, że uczenie oparte na grach jest częstsze w środowiskach nieformalnych, podczas gdy grywalizacja dominowała w formalnych klasach i sprzyjała uczeniu opartemu na projektach. Jak myślisz, dlaczego każde podejście znalazło inny dom — i co to mówi o tym, gdzie każde z nich działa najlepiej?
- Grywalizacja opiera się na teorii autodeterminacji — [[agency|autonomia]], kompetencja, więź. Jeśli motywacja polega na zaspokajaniu tych potrzeb, dlaczego system punktów i odznak może odnieść sukces lub ponieść porażkę w zależności od tego, jak kształtuje postrzegany wysiłek i uwagę?
- Często zakłada się, że grywalizacja sama z siebie podnosi motywację. Co [[research-methods-aied|badania]] musiałyby pokazać o postrzeganym wysiłku i uwadze, zanim przypisałbyś grze zasługę za poprawę uczenia się? Kiedy widziałeś grę lub odznaki, które podniosły zaangażowanie, nie poprawiając faktycznie uczenia się — albo odwrotnie?

## Wprowadzenie

GBL opiera się na teoriach [[motivation|motywacji]], [[student-engagement|zaangażowania studentów]] i [[active-learning|aktywnego uczenia się]]: gry zapewniają motywację wewnętrzną, natychmiastową informację zwrotną i autentyczne konteksty problemowe. Pokrywa się z [[simulation|symulacją]], [[project-based-learning|uczeniem opartym na projektach]] i [[educational-robotics|edukacją robotyczną]]. GBL jest szczególnie istotne dla [[educational-robotics|edukacji robotycznej]], [[computational-thinking|myślenia obliczeniowego]] i [[cs-education|edukacji informatycznej]], gdzie gry mogą uczynić abstrakcyjne koncepcje techniczne konkretnymi i zabawnymi.

## Jak GBL pojawia się w badaniach

- **Edukacja robotyczna:** [[game-based-gamified-robotics-education-review-2026|porównawczy przegląd systematyczny]] uczenia opartego na grach i grywalizacji w edukacji robotycznej wykazał, że GBL jest częstsze w środowiskach nieformalnych, podczas gdy grywalizacja dominowała w formalnych klasach i sprzyjała [[project-based-learning|uczeniu opartemu na projektach]].
- **Gry zapośredniczone przez roboty:** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]] to gra fabularna zapośredniczona przez robota w ramach interwencji antyprzemocowej, a [[motibo-digital-storytelling-robots-motivation-2026|MotiBo]] wykorzystuje interaktywne [[storytelling-in-education|cyfrowe opowiadanie historii]], by podnieść motywację.
- **[[conversational-ai|Agenci konwersacyjni]] SI w grach symulacyjnych:** Wenzel, Geiger i Liening (2026) wyprowadzają framework CAIS-GBL — cztery zasady projektowania i piętnaście cech projektowych dla konwersacyjnych agentów SI w cyfrowym uczeniu się opartym na grach — z teoretycznie uzasadnionych metawymagań obejmujących zaangażowanie poznawcze, motywacyjne, [[affective-computing|afektywne]] i [[sociocultural-learning|socjokulturowe]], z postawą [[equity-in-ai-education|równości przez projektowanie]]. Ich urzeczywistniony agent (Lara) w biznesowej grze symulacyjnej został pozytywnie przyjęty za wsparcie zaangażowania poznawczego i [[community-of-inquiry|obecności społecznej]] oraz [[self-regulated-learning|samoregulowanego uczenia się]], odpowiadając na powszechną lukę ograniczonej [[formative-assessment|informacji zwrotnej kształtującej]] i ustrukturyzowanej refleksji w grach symulacyjnych.

- **Skuteczność AI-GBL:** [[meta-analysis-systematic-review|metaanaliza]] obejmująca 55 badań nad wspieranym przez SI uczeniem opartym na grach raportuje zyski w wiedzy, motywacji wewnętrznej i zaangażowaniu afektywnym, choć zaledwie 4 badania (7%) przekroczyły jej próg wysokiej jakości i tylko 4 (7%) były [[rct|RCT]] ([[ai-game-based-learning-systematic-review-2026|Kaşarcı i Yurt, 2026]]). Skuteczność zależała od dopasowania mechanizmu SI do wyartykułowanej [[learning-theories|teorii uczenia się]].

- **Nauczone modele rzadko domykają pętlę, a czysty eksperyment dał wynik zerowy.** Przegląd PRISMA 49 badań nad ML w grach wykazał, że większość modeli tylko przewiduje grę — pięć z 31 zwalidowano na poziomie uczącego się, dwa użyły nauczonej polityki — a jego największy eksperyment randomizowany podniósł postęp w grze (5.60 vs 4.49 poziomu), nie podnosząc zysków w uczeniu się (6.60 vs 6.87 punktu, p = 0.67) ([[flor-unda-machine-learning-serious-games-review-2026|Flor-Unda i in., 2026]]).

- **[[generative-ai|GenAI]] jako autor gry, a nie jej gracz:** [[xie-genai-mystery-game-legal-education-2026|Xie i in. (2026)]] zlecili modelowi napisanie szkicu siedmiu postaci i materiału narracyjnego do offline'owej gry fabularnej typu mystery, a gra następnie pokonała wykład tego samego instruktora w randomizowanym badaniu po 42 osoby w grupie (częściowa *η*² = 0.566). Studenci nigdy nie używali SI, więc efekt należy do formatu.

- **Studenci jako projektanci gier, a nie gracze:** [[karampa-students-game-designers-ai-literacy-2026|Karampa i in. (2026)]] poprosili 22 uczniów szkoły podstawowej w wieku 8-12 lat o zaprojektowanie rozszerzonej gry planszowej typu escape o dezinformacji, łącząc [[project-based-learning|uczenie oparte na projektach]] z [[design-thinking|myśleniem projektowym]] i frameworkiem escape roomów Room2Educ8. Złożona [[ai-literacy|alfabetyzacja SI]] w 20-elementowym kwestionariuszu DigComp 3.0 wzrosła z 3.684 do 4.309 w skali 5-punktowej, t(21) = −21.086, p < .001, przy poprawie we wszystkich pięciu obszarach kompetencji. Klasa wygenerowała 11 propozycji z promptami SI i połączyła je w jedną grę możliwą do zbudowania. [[self-report-measures|Samoocena]], jedna klasa i brak grupy kontrolnej.

- **Rozdziel SI na coacha dialogu i silnik trudności.** Wspierane przez SI środowisko Roblox dla myślenia obliczeniowego w starszych klasach szkoły średniej połączyło postać niezależną GPT-4, ograniczoną do dwóch–trzech zdań i pozbawioną prawa udzielania odpowiedzi, z silnikiem opartym na regułach, który ustalał trudność na podstawie czasu do rozwiązania i wskaźnika błędów ([[hengsawat-ai-game-based-learning-computational-thinking-2026|Hengsawat, Junruang i Kanjug, 2026]]).

- **Escape roomy z chatbotem w grze.** Dwumiesięczne budowanie zaowocowało przeglądarkowym escape roomem 3D do cyberbezpieczeństwa dla K-12, z panelem GPT-4o osadzonym jako robot, którego uczniowie mogą pytać; nauczyciele dołączyli w drugiej iteracji i zamknęli skrót w łańcuchu zagadek ([[na-yang-escape-room-cybersecurity-2026|Na i Yang (2026)]]).

- **Standard, a nie gra, może być jednostką generatywną.** Ashley (2026) proponuje framework Standards-to-Simulation: Perplexity AI wchłania państwowy podręcznik przygotowania do certyfikacji i emituje szkice pozycji otagowane kompetencjami i poziomami głębokości wiedzy, Gemini Notebook przebudowuje zwalidowany zestaw w notatki do nauki, podcasty dwugłosowe i skrypty wideo, a zasoby są eksportowane do Kahoot, Genially lub scenariusza mieszanej rzeczywistości ([[ashley-standards-to-simulation-genai-game-design-2026|Ashley, 2026]]). Teza dotyczy produkcji, a nie gry — czas kadry przesuwa się z tworzenia pozycji na ich walidację, a każda pozycja pozostaje identyfikowalna względem wzorca licencyjnego. To framework koncepcyjny bez kohorty i bez miary wyników, więc nie mówi nic o tym, czy powstałe gry uczą lepiej niż statyczny podręcznik do powtórek.

Runda zgadywania może nauczyć czegoś, czego samo napisanie promptu nie uczy. [[kumar-picprompt-game-prompt-engineering-k12-2026|Kumar, Lim, Sotelo i Driscoll (2026)]] zbudowali PicPrompt, w którym jeden gracz pisze prompt, który renderuje model tekst-na-obraz, a reszta stołu zgaduje oryginalny prompt, zanim zagłosuje na najbliższą próbę; przeprowadzili to z 22 uczniami z klas 2 do 9 w nieformalnym miejscu uczenia się. Napisanie promptu i zobaczenie obrazu uczy związku przyczynowo-skutkowego, ale zgadywanie cudzego promptu z obrazu to moment, w którym lektura odbiorcy okazuje się nie być intencją autora — i to właśnie sprawia, że dobór słów i precyzja zaczynają mieć znaczenie. Samoocena wiedzy o pisaniu promptów przesunęła się z 2.23 do 2.73 w czteropunktowej skali (p = .118, d = 0.35), a odsetek tych, którzy nigdy nie napisali promptu, spadł z 8 z 22 do 1.

## Grywalizacja

**Grywalizacja** to zastosowanie elementów projektowania gier (punktów, odznak, poziomów, tabel wyników, wyzwań, pasków postępu) do kontekstów, które grami nie są, w celu motywowania i angażowania użytkowników. W odróżnieniu od uczenia opartego na grach — gdzie uczenie się zachodzi *poprzez* grę — grywalizacja dokłada mechanikę gry do istniejącej aktywności edukacyjnej, nie zamieniając jej w pełną grę. Stosuje się ją w edukacji, by podnieść motywację, [[student-engagement|zaangażowanie studentów]] i wytrwałość, i jest szeroko stosowana w formalnych warunkach klasowych.

Grywalizacja opiera się na teorii motywacji, zwłaszcza [[self-determination-theory|teorii autodeterminacji]] (wspierającej autonomię, kompetencję i więź) oraz frameworkach zmiany zachowania. Wykazała szczególną synergię z [[project-based-learning|uczeniem opartym na projektach]] w dziedzinach stosowanych, takich jak robotyka. Badania pokazują:

- **Edukacja robotyczna:** przegląd porównawczy wykazał, że grywalizacja dominowała w formalnych klasach w edukacji robotycznej (p < .001) i silnie sprzyjała [[project-based-learning|uczeniu opartemu na projektach]] (p = .009), podczas gdy uczenie oparte na grach było częstsze w środowiskach nieformalnych.
- **Zaangażowanie i motywacja:** grywalizacja jest szeroko stosowana do zwiększania zaangażowania i motywacji uczących się w kontekstach uczenia się SI, [[cs-education|programowania]] i [[stem-education|STEM]]. Badania [[genai-motivation-engagement-2026|Generatywna SI, motywacja i zaangażowanie]] analizują, jak elementy przypominające grę łączą się z SI, by podtrzymać zainteresowanie uczącego się. Dwa badania z 2026 roku rozszerzają to, porównując warunki zgrywalizowane i wspierane przez SI z tradycyjnym nauczaniem: [[nasa-tlx-workload-gamified-ai-2026|badanie NASA-TLX]] mierzyło postrzegane obciążenie pracą w warunkach tradycyjnych, zgrywalizowanych i wspieranych przez SI, a [[arcs-motivational-ergonomics-gamified-ai-2026|badanie ARCS]] analizowało motywacyjną „ergonomię” w uczeniu się zgrywalizowanym i wspieranym przez SI, z implikacjami dla [[professional-training|szkolenia w miejscu pracy]]. Razem wyjaśniają one, że motywacyjna korzyść projektów przypominających gry i wspieranych przez SI zależy od tego, jak kształtują one [[motivation|postrzegany wysiłek]], obciążenie pracą i uwagę (np. wymiary uwagi i trafności ARCS), a nie od samej grywalizacji.

GBL i grywalizacja razem wiążą się z [[educational-robotics|edukacją robotyczną]], [[student-engagement|zaangażowaniem studentów]], [[motivation|motywacją]], [[self-determination-theory|teorią autodeterminacji]], [[active-learning|aktywnym uczeniem się]], [[simulation|symulacją]], [[project-based-learning|uczeniem opartym na projektach]] i [[computational-thinking|myśleniem obliczeniowym]].

## Implikacje dla praktyki

**Dla instruktorów**

- Zapytaj, co gra każe studentom powtarzać, a nie czy studentom się podoba. Powtarzanie właściwej operacji jest mechanizmem; przyjemność jest tym, co czyni powtarzanie znośnym.
- Traktuj wyniki motywacyjne i wyniki wiedzy jako odrębne twierdzenia i nie pozwalaj, by wzrost motywacji wewnętrznej był raportowany jako dowód uczenia się.
- Sprawdź jakość według własnego progu przeglądu, zanim przyjmiesz tytuł na podstawie pozytywnej syntezy: tylko 7% badań go spełniło.

**Dla twórców**

- Mierz wyniki uczenia się osobno od zaangażowania i afektu, i publikuj oba.
- Zbuduj najpierw produktywną praktykę, a warstwę gry drugą; warstwa gry nad słabą praktyką zautomatyzowała tę część, której nigdy nie brakowało.

**Dla badaczy**

- Podnoś jakość projektowania w dziedzinie, a nie jej wolumen; 7-procentowy odsetek wysokiej jakości jest wiążącym ograniczeniem tego, co można wnioskować.

- **Konwersacyjna informacja zwrotna w symulacji podnosi obciążenie twórcze bez obniżania obciążenia zbędnego.** W pięciotygodniowej biznesowej grze symulacyjnej z **234 studentami** regularni użytkownicy chatbota informacji zwrotnej opartego na GPT-4o raportowali **istotnie wyższe obciążenie poznawcze twórcze** niż użytkownicy mający dostęp, którzy się nie angażowali (β = −.468, p < .001) i niż kontrola ze statyczną informacją zwrotną (β = −.253, p = .028). **Obciążenie zbędne nie wykazało efektu** w żadnej specyfikacji (F(1, 219) = 0.499, p = .481). Oba obciążenia **spadły w ciągu pięciu tygodni** (zbędne β = −.388, p < .001), co jest efektem nowości mierzonym na obciążeniu poznawczym, a nie na zaangażowaniu ([[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger i Liening, 2026]]). Punkt projektowy polega na tym, że informacja zwrotna niosła [[personalized-learning|personalizację]], sygnalizowanie, segmentowanie i strukturę feed-forward w 19 konkretnych wskaźnikach — sama powierzchnia chatbota nie jest interwencją.

## Częste błędne wyobrażenia

**„Wspierane przez SI uczenie oparte na grach ma solidną bazę dowodową.”** Synteza stojąca za tym twierdzeniem jest zarazem duża i cienka. **Przegląd systematyczny 55 badań** stwierdza pozytywne efekty w wiedzy, motywacji wewnętrznej i zaangażowaniu afektywnym — ale tylko **4 badania (7%) spełniły jego próg wysokiej jakości**. Zagregowany pozytywny efekt zaczerpnięty z literatury, w której 93% badań leży poniżej własnego progu jakości przeglądu, jest hipotezą z dołączoną literaturą, a nie ustaleniem, na którym można projektować.

**„Pozytywne efekty w motywacji i wiedzy wzajemnie się wzmacniają.”** Są mierzone osobno i, w szerszej literaturze, planowane osobno: [[student-engagement|zaangażowanie i osiągnięcia]] poruszają się w różnych harmonogramach, więc gra, która podnosi motywację wewnętrzną, wykazała jeden wynik. Traktowanie wyniku motywacyjnego jako potwierdzenia wyniku wiedzy rozdyma dwuczęściowe ustalenie w silniejsze, niż wspiera to projekt badania.

**„Jeśli gra angażuje studentów, uczenie się wynika z zabawy.”** Zabawa jest mechanizmem dostarczania powtarzania, które gra czyni znośnym, a nie mechanizmem uczenia się. Gra, która dodaje zaangażowanie bez dodawania produktywnej praktyki, dodała część, której nigdy nie brakowało.
