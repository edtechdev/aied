---
title: Badania edukacyjne wspomagane przez SI (AI-assisted educational research)
type: concept
foundations: [ai-literacy, human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai, simulating-students, simulation]
methods: [research-methods-aied, meta-analysis-systematic-review, qualitative-research, quantitative-research, ai-ed-evaluation, benchmark, mixed-methods-research]
assessment: [educational-measurement, learning-gains, academic-integrity]
ethics: [ai-use-disclosure, hallucination-risk, trust]
audience: [researchers, instructors, faculty developers]
level: [higher ed]
page_kind: [synthesis]
connected_faqs: [making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research, classroom-research-ai-sotl]
confidence: medium
connected_resources: [learning-design-wiki]
contributors: [editor]
translation_of: concepts/ai-assisted-educational-research
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [research-methods-aied, ai-ed-evaluation, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, qualitative-research, quantitative-research, mixed-methods-research, benchmark, educational-measurement, assessment-validity, learning-gains, simulating-students, simulation, student-modeling, knowledge-tracing, generative-ai, llm, human-in-the-loop-ai, ai-literacy, academic-integrity, ai-use-disclosure, hallucination-risk, trust, higher-ed, educational-development]
connected_articles: [ai-methodologies-science-education-research-2026, scaffolding-systematic-reviews-2026, dai-chan-responsible-genai-research-ai-literacy-2026, citation-errors-hallucinations-computing-education-2026, prisma-llm-ai-assisted-systematic-reviews-2026, genai-academic-search-workshop, persistent-ai-agents-academic-research, ai-assisted-writing-research-teams, educlaw-bench-pedagogical-llm-agents-2026, beagle-grounded-learner-emulation-2026, llm-student-simulation-misconception-faithfulness, llm-judged-helpfulness-pedagogy-signal, okon-ai-tools-research-productivity-nigeria-2026, ren-automated-coding-self-regulated-learning-2026, chandler-genai-literature-search-tools-scholarly-2026, zhao-ai-research-productivity-graduate-2026, crawford-death-literature-review-2026]
created: '2026-12-01T16:57:50-05:00'
updated: "2026-12-10T22:31:30-05:00"
---
*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Synteza:** Badania edukacyjne wspomagane przez SI to wykorzystywanie SI jako narzędzia własnej pracy naukowej dziedziny — wyszukiwania i pozyskiwania literatury, przesiewania rekordów do przeglądów, kodowania danych jakościowych, analizy danych, redagowania i edycji manuskryptów oraz refleksji nad tym, co te narzędzia robią z wytwarzaną wiedzą. Różni się to od badań *nad* [[ai-education|SI w edukacji]]: projekty służące sprawdzaniu, czy SI pomaga uczącym się, należą do [[research-methods-aied|metod badawczych]], ocena systemów SI należy do [[ai-ed-evaluation|oceny SI w edukacji]], a czytanie pojedynczego badania AIED należy do [[interpreting-and-applying-aied-research|interpretowania i stosowania badań nad SI w edukacji]]. Przedmiotem jest własny warsztat badacza oraz dociekania badacza-praktyka: scholarship of teaching and learning i badania w klasie, a także epistemiczne stawki, gdy automatyzacja wkracza w jedno lub drugie. Dowody są cienkie i świeże: propozycja ram, refleksyjna relacja jednego zespołu przeglądowego, małe badanie fokusowe, dwa badania bibliometryczne, raport z warsztatu i studia przypadków pojedynczych badaczy. Opisują kierunek podróży, a nie utrwaloną praktykę, a wątek dociekań praktyków jest najcieńszy ze wszystkich.

## Pytania do rozważenia

- Kto tutaj liczy się jako badacz: akademik z finansowaniem, doktorant, wykładowca badający własną klasę? Kogo z nich opisują faktycznie dowody?
- Przesiewanie z użyciem SI wykluczyło badanie z Twojego przeglądu. Kto odpowiada za tę decyzję — dostawca, narzędzie, protokół czy Ty?
- Gdy model streszcza źródła, których nie przeczytałeś, jakiej części pracy naukowej przestałeś wykonywać?
- Symulowany uczeń pozwala przetestować korepetytora na wielu profilach. Co byś sprawdził, zanim uwierzysz w jego werdykt o rzeczywistych uczniach?
- Dociekania praktyków są zwykle lokalne i małe. Czy ich dowody powinny spełniać próg finansowanego badania eksperymentalnego, czy być ważone inaczej, bo właśnie kontekst jest tu sednem?
- Jeśli SI pomogła napisać artykuł, co należy powiedzieć czytelnikom i gdzie powinno się znaleźć to ujawnienie?

## Wprowadzenie

Badania edukacyjne wspomagane przez SI to dziedzina, która kieruje narzędzia SI na własną pracę. Przedmiotem badania nie jest uczeń korzystający z [[intelligent-tutoring|korepetytora SI]], lecz badacz używający modelu do wyszukiwania, przesiewania, ekstrakcji, kodowania, analizy lub pisania. Zmienia się warsztat badacza, a ciszej — kryteria, według których jego wynik liczy się jako dowód.

Nie chodzi tu celowo o badania *nad* SI w edukacji. Na pytania, czy korepetytor SI poprawia uczenie się, odpowiadają [[research-methods-aied|metody badawcze]], ocena systemów SI należy do [[ai-ed-evaluation|oceny SI w edukacji]], a ostrożne czytanie pojedynczego badania — do [[interpreting-and-applying-aied-research|interpretowania i stosowania badań nad SI w edukacji]] i [[limitations-in-aied-research|ograniczeń w badaniach AIED]]. Te dwie literatury są często mieszane, a twierdzenia narzędziowe tej drugiej bywają pożyczane na poparcie pierwszej.

Zakres biegnie od wyszukiwania literatury przez przesiewanie, kodowanie i analizę po pisanie, i obejmuje refleksję epistemologiczną nad tym, co automatyzacja robi z wiedzą wytwarzaną przez dziedzinę. Obejmuje też badania praktyków: scholarship of teaching and learning i dociekania w klasie, gdzie [[teacher-role|nauczyciel]] bada własną praktykę. Ten wątek jest najsłabszą częścią dowodów, a luka jest nazwana wprost, nie wygładzona.

## Jak SI wchodzi w warsztat badawczy

Relacje z użycia są spójniejsze niż dowody na efekt. [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai i Chan (2026)]] przeprowadzili wywiady z 28 doktorantami w siedmiu grupach fokusowych w jednej instytucji i stwierdzili, że 27 z 28 używało [[generative-ai|generatywnej SI]] gdzieś w swojej pracy badawczej: przy ideacji, [[meta-analysis-systematic-review|przeglądzie literatury]], wyjaśnianiu, przetwarzaniu danych, programowaniu, [[writing-education|pisaniu akademickim]], edycji i tłumaczeniu.

Ich uczestnicy byli skalibrowani, nie łatwowierni. Dopasowywali narzędzia do zadań według postrzeganych stawek i wymagań intelektualnych, częściej używali SI w pracy proceduralnej o niskich stawkach i zachowywali ostrożność tam, gdzie centralny był wkład naukowy. Utrzymywali też przez cały czas [[human-in-the-loop-ai|nadzór człowieka]], traktując model jako asystenta, który może być „wprowadzający w błąd" lub „zupełnie błędny".

Ustalenie dotyczące polityki jest tym praktycznym. Obowiązujące wytyczne instytucjonalne dotyczyły nauczania, uczenia się i oceniania, a uczestnicy odbierali je jako abstrakcyjne i niedopasowane do praktyki badawczej. Autorzy proponują wytyczne zorientowane na badaczy, zbudowane na czterowymiarowych [[ai-literacy|ramach kompetencji w zakresie SI]], jako rozwojowe rusztowanie, a nie zbiór reguł.

Badanie obejmuje jedną instytucję, grupę 28 osób, które same się zgłosiły, i relacje [[self-report-measures|samoopisowe]]; studenci mogli zaniżać użycie ze względów uczciwości akademickiej. Opisuje, jak zdolna grupa używa tych narzędzi, a nie co to użycie wytwarza.

## Wyszukiwanie i pozyskiwanie literatury

Raport z warsztatu mapuje program, zamiast go mierzyć. CHIIR 2026 Workshop on Generative AI and Academic Search zgromadził badaczy interakcji człowiek–informacja i wyszukiwania, a jego raport opisuje systemy budowane do pozyskiwania dokumentów, które teraz streszczają, rekomendują, syntetyzują i prowadzą rozmowę — podważając założenie, że to system lokalizuje źródła, a interpretacja zostaje po stronie użytkownika.

Jedna z krótkich prezentacji testowała, jak modele rekonstruują badaczy. Wobec danych referencyjnych OpenAlex i Google Scholar dla 1,596 autorów zalążkowych w 10 dyscyplinach i 8 regionach świata, wysoko cytowani badacze byli rekonstruowani w tempie około dwukrotnie wyższym niż ich niżej cytowani rówieśnicy; testowano DeepSeek R1, Llama 4 Scout i Mixtral 8×7B.

[[librarians|Bibliotekarz]] zgłosił „lukę zaufania": studenci często nadmiernie ufali wyszukiwaniu generatywnemu, a kadra mu nie ufała, a jednorazowe warsztaty uznano za niewystarczające dla trwałej kompetencji. Wątek projektowy, do którego uczestnicy wracali najczęściej, to „tarcie" — utrzymywanie użytkowników w kontakcie z krytyczną, czasem niewygodną pracą, z której bierze się uczenie.

Raport obejmuje jedno wydarzenie o samodzielnie dobranym składzie i w dużej mierze zapisuje opinie, zasady projektowe i pytania badawcze. Jego liczby należą do poszczególnych prezentacji, a nie do warsztatu, i nic w nim nie pokazuje, że akademickie wyszukiwanie z SI poprawia lub szkodzi uczeniu się.

## Przesiewanie i automatyzacja przeglądów systematycznych

Przeglądy systematyczne to miejsce, w którym automatyzacja zaszła najdalej i gdzie widać jej granice. [[scaffolding-systematic-reviews-2026|Wang i wsp. (2026)]] opisują przegląd jednego interdyscyplinarnego zespołu i raportują, że automatyzacja zmniejszyła obciążenie proceduralne głównie na etapie przesiewania abstraktów — narzędzia takie jak ASReview, SWIFT-Review, Covidence, AIScreenR i MetaMate — podczas gdy ekstrakcja danych, uzgadnianie i synteza pozostały przy ludzkich recenzentach. Mentoring i dyskusja z rówieśnikami działały jako infrastruktura metodologiczna, a nie jako uprzejmość.

Ich wniosek to podział pracy, a nie przekazanie: przypisz automatyzacji obciążenie proceduralne, weryfikuj każdy wynik i pozostaw decyzje interpretacyjne ludziom. Relacja jest refleksją jednego zespołu bez warunku porównawczego, więc jej strategie są opisane, a nie przetestowane.

[[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta i Lin (2026)]] kwantyfikują problem raportowania w 888 artykułach o automatyzacji przeglądów, zawierających 14,726 pozycji adnotacji. Od 2023 roku 38.0% prac o oprogramowaniu i produktach nie zawierało żadnej ewaluacji, wobec 9.3% prac o [[llm|LLM]]. W przesiewaniu i selekcji wzorzec się utrzymuje: prace o oprogramowaniu miały średnio 3.2 merytoryczne pozycje ewaluacji, przy 39.3% bez żadnej, podczas gdy prace o LLM miały średnio 7.3 pozycji i 3.8-procentowy odsetek braku ewaluacji.

Przychylna ocena nie oznaczała gotowości do delegowania. Spośród 118 prac o LLM z wyłącznie pozytywnymi ewaluacjami 52% nadal zgłaszało co najmniej jedno zastrzeżenie, że workflow nie spełnia progu wymaganego dla swojej roli. Dostęp do modeli był przytłaczająco własnościowy: 84.1% użycia LLM opierało się na systemach własnościowych lub hostowanych, 11.0% było mieszane, a tylko 4.9% open-weight.

Z tych wzorców autorzy wyprowadzają PRISMA-LLM, trójwarstwowe ramy, których pięć poziomów wdrożenia to poziomy ujawniania, a nie poziomy ryzyka. To propozycja podana do testowania, nie oficjalne rozszerzenie zatwierdzone przez PRISMA Executive. Milczenie na poziomie artykułu, ostrzegają, nie jest dowodem na brak walidacji — może ona żyć w raporcie produktu, w protokole lub w repozytorium.

**Soczewka regulacyjna na tę samą automatyzację.** [[zhang-executor-partner-genai-systematic-review-2026|Zhang, Wang i Maeda (2026)]] pytają nie o to, co GenAI robi w przeglądzie, ale kto reguluje tę pracę. Traktując przegląd systematyczny jako regulowany system uczenia się, mapują czynności przeglądowe na przewidywanie, wykonanie i refleksję, a następnie wyróżniają trzy role: GenAI jako delegowany wykonawca w strukturach zdefiniowanych przez człowieka, jako współregulacyjny wpływ na decyzje recenzenta i jako partner w społecznie współdzielonej regulacji. Stosując ramy do 60 syntez dowodów wspomaganych przez GenAI, stwierdzili raportowane użycie przytłaczająco w roli wykonawcy, z epizodyczną współregulacją i niewieloma dowodami na regulację współdzieloną. Jest to spójne z opisanym powyżej wzorcem na poziomie narzędzi, gdzie automatyzacja koncentruje się na przesiewaniu i ekstrakcji, i dodaje narzędzie diagnostyczne: krok może być proceduralnie użyteczny, a mimo to nie dotykać monitorowania, osądu i adaptacji recenzenta.

## Kodowanie i analiza jakościowa

Analiza jakościowa to etap, na którym interpretacja jest produktem, co czyni delegowanie trudniejszym do obrony. [[qualitative-research|Badania jakościowe]] zbierają dowody na kodowanie wspomagane przez SI, w tym badania pokazujące, że zgodność człowiek–model to nie to samo co jakość kodowania i że błędy mogą kaskadowo przenikać analizę temporalną. Ta literatura traktuje model jako pomoc w skalowaniu, której wyniki wymagają weryfikacji wobec ludzkiego osądu.

[[ai-methodologies-science-education-research-2026|Martin i wsp. (2026)]] opisują tę zmianę roli wprost. Gdy stosowane są zautomatyzowane modele kodowania, badacz przechodzi od kodowania danych uczniów do walidacji wyników modelu; gdy modele nienadzorowane grupują rozumowanie, algorytm wykonuje wstępną analizę eksploracyjną. Badacze, argumentują autorzy, coraz częściej potrzebują umiejętności nauki o danych obok kompetencji jakościowych, [[quantitative-research|ilościowych]] i teoretycznych.

Ich ramy dostarczają też kontroli, która ma tu znaczenie: [[explainable-ai|wyjaśnialna SI]] może ujawnić, czy automatyczne kodowanie śledzi rozumienie semantyczne, czy tylko słowa kluczowe. Pipeline kodowania, który zgadza się z ludzkimi etykietami, może nadal czytać nie to, co trzeba.

Ilościowe dowody na to, że automatyzacja może dorównać ludzkiemu kodowaniu, a nie tylko je wspierać, pochodzą z analizy konwersacji. [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi i wsp. (2026)]] ocenili w benchmarku wątkowanie transkryptów małych grup przez LLM, a następnie sprawdzili, czy jawne etykiety wątków stanowią rusztowanie dla późniejszego kodowania w relacyjnym schemacie ABCDE: dodanie etykiet wątków generowanych przez LLM do promptu „wszystko naraz" podniosło kappę Cohena dla kodowania ruchów wydobywających z 0.0502 do 0.6325, a wątkowanie przez LLM kosztowało poniżej \$1 na transkrypt wobec około \$25 za wątki ludzkie. Zysk niósł struktura dyskursu, a nie sama zdolność modelu.

[[hur-computational-analysis-teacher-group-interactions-2026|Hur i wsp. (2026)]] proponują typologię przywództwa etapowego, która klasyfikuje każdy z trzech etapów analizy — eksplorację, interpretację i potwierdzanie — jako prowadzony głównie przez człowieka lub głównie przez komputer. W studium przypadku 15 nagrań lekcji matematyki w szkole średniej detektor oparty na pozycji, prowadzący eksplorację komputerową, ujawnił 317 zdarzeń interakcji nauczyciel–grupa, przy czym istotne ustalenia skupiły się na punktach kluczowych, które sama heurystyka detekcji wyróżniła.
Wskaźniki transkryptów LLM zgadzały się z ludźmi najbardziej w konstruktach obiektywnych (κ = .778 dla pytań jawnych, .722 dla rozmowy o matematyce) i najmniej w subiektywnych (κ = .562 dla potrzeby pomocy, .531 dla możliwego zdezorientowania). Autorzy cytują Barany i wsp. (2024), których porównanie czterech workflowów codebookowych wykazało, że naprzemienne sprawstwo człowieka i SI dawało najwyższej jakości codebooki, ujmując przywództwo etapowe jako nazywalny wybór analityczny, a nie niezbadaną domyślność.

[[ober-prompt-engineering-interview-transcripts-2026|Ober i wsp. (2026)]] łączą ugruntowane kodowanie ludzkie, osadzenia SentenceBERT i grupowanie Affinity Propagation w replikowalny, sterowany przez człowieka pipeline do analizy transkryptów wywiadów. Na sześciu grupach fokusowych z 13 nauczycielami szkół średnich i podstawowych w USA pipeline wytworzył 78 klastrów pierwszego poziomu i 32 klastry H dla komunikacji oraz 79 i 32 dla kompetencji cyfrowych, z których ludzka weryfikacja zachowała 14 i 16 znaczących klastrów.
Promptowanie ChatGPT-4o i Copilota dało identyczne etykiety dla 33.3% (7 z 21) klastrów komunikacji i 43.8% (7 z 16) klastrów kompetencji cyfrowych, przy średnich podobieństwach kosinusowych między 0.835 a 0.880. Kody wyprowadzone z danych zostały następnie zmapowane do udoskonalonego codebooka wersji 2, który dodał kategorię „nauczanie" i uczynił jawne wymiary społeczne i kontekstowe, a ludzka weryfikacja każdej etykiety nie znalazła wyraźnych [[hallucination-risk|halucynacji]].

[[potter-participatory-design-writing-analytics-2026|Potter i wsp. (2026)]] demonstrują kompleksową hybrydową indukcyjną analizę tematyczną, w której GPT-4o generował wstępne kody i wstępne tematy w bezpiecznej platformie [[rag|z wyszukiwaniem rozszerzonym]], podczas gdy badacze zachowali ostateczną władzę interpretacyjną. W grupach fokusowych z dziewięcioma wykładowcami pisania na studiach trzej główni badacze niezależnie przekodowali transkrypty, dwóch zewnętrznych walidatorów przejrzało pełne dane, a zespół skonsolidował cztery tematy — poprawę jasności metryk i informacji zwrotnej, personalizację i elastyczność dla wykładowcy, integrację z istniejącymi narzędziami i ulepszenia interfejsu — każdy zmapowany na konkretną rewizję projektu WAT-C. Model czasami wykluczał lub przeformułowywał cytaty, ale nie sfabrykował żadnego, a workflow redystrybuował, a nie usunął pracę badacza: weryfikacja, kontekstualizacja i triangulacja dodały warstwy przeglądu, zamiast oszczędzać czas.

[[zambrano-llm-human-ai-codebook-development-2026|Zambrano i wsp. (2026)]] porównują cztery strategie wstrzykiwania teorii do budowy codebooka przez LLM — bez teorii, teorię nazwaną, pełne referencje podane i artykuły dostarczone — w 12 codebookach ocenianych przez 5 oceniających na 7 wymiarach. Nazwanie teorii bez dostarczenia jej artykułów przewyższyło podanie pełnych tekstów w użyteczności (4.40 wobec 3.20 dla pełnych referencji) i konkretności (3.80 wobec 2.40 dla dostarczonych artykułów), podczas gdy pełne artykuły wygrały tylko w dopasowaniu teoretycznym (4.60 wobec 3.60) i odtworzyły cztery etapy modelu mimo instrukcji, by ich unikać. Ludzkie udoskonalenie pozostało niezbędne w obu badaniach: dwóch koderów scaliło nakładające się propozycje GPT, a końcowe codebooki ustaliły się na 11 i 15 konstruktach, więc workflow był współpracą, nie delegowaniem.

[[zhou-gaiva-human-ai-video-analysis-2026|Zhou i wsp. (2026)]] dostarczają pierwszy dowód kodowania w modalności wideo, z kodowaniem przez GPT-4o transkryptów lekcji osiągającym kappę 0.91 dla skoordynowanej współpracy wobec ludzkiej kappy 0.83. Ludzcy oceniający stosowali [[rubrics|rubrykę]] transkrypcji rzetelnie, z ICC 0.89–0.99 w zakresie dokładności, kompletności i specyficzności na podwójnie kodowanym podzbiorze. Wynik niósł etapowy projekt — transkrypcja MLLM, a następnie kodowanie transkryptu przez LLM — ponieważ bezpośrednie kodowanie wideo zgadzało się z ludźmi w najlepszym razie na kappie 0.20.

[[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone i wsp. (2026)]] raportują największy dotąd przypadek kodowania z wieloma interesariuszami, dostrajając GPT-4o-mini na 14,100 refleksjach uczniów, co dało 18,883 oznaczonych próbek w szkole, na uniwersytecie i w departamencie edukacji stanu. Dokładność zależała od konstruktu: wyznaczanie celów osiągnęło 91.28%, refleksja nad uczeniem się 67.44%, a regulacja wysiłku 60.74%, przy 81.94% ogółem na końcowym podziale. Dziewięcioetapowy workflow współprojektowania kosztował około 744 godziny, z czego prawie 500 to specjalistyczna praca nad rozwojem algorytmu.

[[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith i wsp. (2026)]] dostarczają pierwszy bezpośredni rozkład kodowania dedukcyjnego LLM kontra człowiek, promptując cztery modele w 240 komórkach projektu, 8,040 wierszach danych i 60,060 promptach na esejach o konceptach teoretycznych. Tożsamość modelu dominowała w wariancji: częściowa eta-kwadrat 0.19 wariancji korelacji i F = 578.36 w modelu obciążenia, podczas gdy typ promptu był nieistotny. Jakość rozeszła się z ceną — Claude Sonnet 4 uzyskał najniższy logit błędu modelu (-1.90) wobec -1.05 dla GPT-4.1 Mini, a Gemini 2.5 Pro kosztował \$178.13, a mimo to wypadł gorzej niż GPT-4.1 Full za \$56.77.

[[ober-persistence-pedagogical-agent-dialogues-2026|Ober i wsp. (2026)]] mapują systematycznie zgodność kodowania na poziomie konstruktów, uruchamiając osiem konfiguracji ChatGPT-4o wobec dwóch wyszkolonych ludzkich koderów w pięciu konstruktach w dialogach uczniów z [[pedagogical-agent|agentem pedagogicznym]]. Kappa spójności własnej wynosiła 0.865–0.890 w konfiguracjach, podczas gdy kappa człowiek–LLM obejmowała tylko 0.000–0.419, więc spójność bez ludzkiego dopasowania jest sygnałem diagnostycznym, który wskazuje na operacjonalizację konstruktu — na instrument, a nie na model.

## Analiza danych i epistemiczne stawki

[[ai-methodologies-science-education-research-2026|Martin, Rost, Koenen i Graulich (2026)]] naciskają na samo wytwarzanie wiedzy w dziedzinie, a ich artykuł jest kręgosłupem argumentu. Opierając się na ujęciu iteracji epistemicznej Hasoka Changa (2004) — kolejnych etapach wiedzy, które budują na sobie nawzajem ku celom epistemicznym — rysują paralelę z około 150-letnim rozwojem termometru i twierdzą, że dziedzina może być teraz wewnątrz porównywalnej iteracji.

Ich centralna obawa jest epistemiczna, nie techniczna. Problem pomiaru nomicznego Changa głosi, że pomiar wielkości wymaga prawa wiążącego ją z czymś obserwowalnym, a tego prawa nie można sprawdzić empirycznie bez uprzedniego poznania wielkości. Funkcje pomiarowe wyprowadzone przez SI, które wyłaniają się z danych treningowych i optymalizacji, a nie od badacza, mogą to raczej wzmocnić niż rozwiązać, ponieważ mogą wyglądać precyzyjnie i predykcyjnie, pozostając nieprzejrzystymi.

Ramy mają siedem faz: ramowanie problemu; instrumentacja i pomiar; eksperymentowanie i wnioskowanie oparte na dowodach; porównania i replikacja; budowanie norm i konsensusu; wdrożenie i jego konsekwencje; oraz ciągłe udoskonalanie. Autorzy przedstawiają je jako wymiary analityczne, które mogą się powtarzać, nakładać lub być nieobecne, a nie jako zwalidowaną sekwencję.

Porównywalność to faza o najostrzejszej krawędzi [[equity-in-ai-education|równości]]. Zasada Regnaulta wymaga, by instrument dawał ten sam odczyt w tych samych warunkach i by instrumenty tego samego typu się zgadzały — ale porównywalność musi rozciągać się na populacje uczniów, a [[machine-learning|uczenie maszynowe]] ma tendencję do lepszego kodowania kanonicznych idei niż różnorodnych sposobów, w jakich uczniowie wyrażają słabsze.

Wskazują też problem odpowiedzialności. Badacze używają wstępnie wytrenowanych modeli, których danych treningowych, [[llm-training-and-fine-tuning|dostrajania]] i celów mogą nie znać, dodając warstwę zależności epistemicznej; ponieważ systemy te wyłaniają się z sieci społeczno-technicznych, odpowiedzialność staje się trudna do przypisania — „problem wielu rąk".

Niezbędna uczciwość polega na tym, że artykuł nie raportuje żadnych danych i nie ustala żadnych efektów uczenia się. Nie pokazuje, że metodologie SI poprawiają badania lub dają trafniejsze wnioski; to porównanie jest postawione jako przyszła praca, a autorzy dopuszczają, że ich hipoteza „może się okazać błędna".

## Pisanie badawcze, cytowania i uczciwość

Pisanie to miejsce, w którym wspomaganie SI jest najbardziej widoczne i gdzie jego porażki mają największe konsekwencje, bo odwołanie jest twierdzeniem o odpowiedzialności. [[citation-errors-hallucinations-computing-education-2026|Denny i wsp. (2026)]] zbadali całą ACM Digital Library — 723,930 publikacji i 15,872,533 odwołań — i prześledzili 113,588 odwołań z 5,225 artykułów o edukacji informatycznej opublikowanych od 2021 roku.

Ręcznie zweryfikowali 828 podejrzanych rekordów i znaleźli 30 odwołań zawierających weryfikowalnie sfabrykowane informacje bibliograficzne w 14 artykułach, wszystkie z lat 2025 i 2026. Na SIGCSE Technical Symposium liczba wzrosła z 3 w materiałach z 2025 do 17 w 2026, pojawiając się w 2.3% artykułów z materiałów 2026. Siedemnaście z 30 było hybrydami łączącymi prawdziwy tytuł ze sfabrykowanymi lub błędnymi autorami.

Ich liczba jest celowym dolnym ograniczeniem, a problem przedstawiają jako wspólny, a nie rozwiązany przez oprogramowanie. Autorzy powinni weryfikować każdą cytowaną pracę, zwłaszcza gdy w pisaniu używano generatywnej SI; recenzenci nie mogą audytować każdego odwołania, więc miejsca publikacji przyjmują ukierunkowane kontrole; wydawcy powinni poprawić metadane. Automatyczne wykrywanie dziedziczy wady metadanych, które traktuje jako prawdę odniesienia.

Efekty skali pisania z SI pojawiają się w drugim badaniu bibliometrycznym. [[ai-assisted-writing-research-teams|Wang i wsp. (2026)]] przeanalizowali 147,074 publikacje z czasopism PLoS i portfolio Nature od 2020 roku i powiązali pisanie wspomagane SI z mniejszymi zespołami, w których przeważają osoby na wczesnym etapie kariery. Przy skrajnym przejściu od braku do pełnego wspomagania SI wielkość zespołu była o 22.1% mniejsza w PLoS i o 45.5% mniejsza w Nature (Poisson β = −0.250 i −0.607, oba p < 0.01).

Wpływ najwyraźniej nie ucierpiał. Około 7.34% artykułów PLoS wspomaganych przez SI i 7.40% artykułów Nature osiągnęło górne 5% FWCI, powyżej obu grup porównawczych pisanych przez ludzi, a dopasowane porównania pokazały o 3.0% i 2.7% wyższe prawdopodobieństwo znalezienia się w górnych 5% FWCI (oba p < 0.01). Dane są obserwacyjne, więc autorzy powstrzymują się od silnych twierdzeń przyczynowych.

## Trwałe agenty w środowisku badawczym

Poza pojedynczymi promptami trwałe agenty są osadzane w samym warsztacie badawczym. [[persistent-ai-agents-academic-research|Alzahrani (2026)]] raportuje 115-dniowe studium przypadku pojedynczego badacza nad agentem z trwałą pamięcią, lokalnymi plikami, narzędziami zewnętrznymi, zaplanowanymi rutynami i delegowanymi rolami, działającym w warsztacie jednego lekarza-naukowca.

Wyniki opisowe są duże. Telemetria agenta głównego, którą dało się odzyskać, zawierała 75,671 zdeduplikowanych rekordów w 96 aktywnych dniach, z frakcją aktywnych dni 0.835; warsztat zawierał 502 pliki związane z pamięcią, 17 skonfigurowanych katalogów agentów i 57 plików umiejętności. Ścisły 25-dniowy podzbiór z maja zawierał 627 zdarzeń ukończonych przez model i 73,950,305 zarejestrowanych tokenów, z których 82.9% to odczyty z pamięci podręcznej, przy około US\$1,961 zaobserwowanych wydatków systemowych.

Główny wkład badania to rama pomiarowa — PARE-M — zbudowana, ponieważ wyniki, które trwały agent ma wspierać, takie jak zarządzanie i koszt na artefakt, są niewidoczne dla epizodycznych [[benchmark|benchmarków]]. Jego główne negatywne ustalenie jest takie, że zagregowany wolumen interakcji nie wykazał zmniejszonego ludzkiego wkładu: gdy pamięć i procedury narastały, zakres delegowanej pracy się rozszerzał, więc najsilniejszy wzorzec to rozszerzanie zdolności, a nie udowodnione zastąpienie pracy.

Ograniczenia są takie, jakie zaprasza pojedynczy, samoobserwowany przypadek. Jeden badacz był użytkownikiem, projektantem, źródłem danych, analitykiem i beneficjentem, bez grupy kontrolnej, bez okresu bazowego i bez niezależnego kodera zdarzeń zarządczych.

## Symulowani uczniowie jako instrumenty badawcze i ewaluacyjne

[[simulating-students|Symulowanie uczniów]] obejmuje technikę i zjawisko: jak zbudować syntetycznego uczącego się, którego stan wiedzy i błędy są wystarczająco wierne, by zastąpić osobę. Ten sam aparat służy jako instrument badań i ewaluacji: do czego syntetyczny uczeń *jest* potrzebny, gdy interwencję, instrument, benchmark lub korepetytora trzeba przetestować w skali albo w warunkach, których realni uczący się nie dostarczą.

Najczystsze użycie to ocena korepetytora w czasie. [[educlaw-bench-pedagogical-llm-agents-2026|Lee i wsp. (2026)]] umieszczają agenta-korepetytora w 30-dniowej relacji z symulowanym uczniem, którego opanowanie, pochodzące z modelu [[knowledge-tracing|śledzenia wiedzy]] wytrenowanego na danych realnych uczniów, steruje jego odpowiedziami. Oceniając 10 adapterów agenta, każdy adapter osiągnął plateau w ciągu 5–10 dni znacznie poniżej referencji idealnego uczenia się — wynik, do którego ewaluacja jednej sesji nie dotrze. Kontrola kalibracji wobec zaobserwowanej dokładności sondy przylega do przekątnej (ECE 0.049, Brier 0.033 na 1.19 miliona prób).

Wierność jest warunkiem wstępnym i jest mierzalna. [[beagle-grounded-learner-emulation-2026|Wang i wsp. (2026)]] raportują rozbieżność behawioralną od śladów realnych uczniów DKL = 0.31 wobec 0.53 dla najlepszego punktu odniesienia, a w teście Turinga z 71 oceniającymi ich ślady były statystycznie nieodróżnialne od danych realnych uczniów (dokładność 52.8%, d′ = 0.15). Porażką, której trzeba unikać, jest obciążenie kompetencją: promptowane modele rozwiązują zadanie zbyt dobrze, by zastępować nowicjuszy.

Stan przekonań to ta część, którą łatwo sfałszować. [[llm-student-simulation-misconception-faithfulness|Do, Sonkar i Sachan (2026)]] pokazali, że w siedmiu modelach od 4B do 120B parametrów symulatory porzucały przypisane [[misconceptions|błędne przekonanie]] i rozwiązywały zadanie od nowa z wiedzy wewnętrznej w niemal jednolitych odsetkach przy informacji zwrotnej ukierunkowanej, niedopasowanej i ogólnej. Kwantyfikują to wskaźnikiem Selective Flip Score i podnoszą wierność nawet o +0.56 dzięki treningowi, i o to właśnie chodzi: [[prompt-engineering|promptowanie]] persony nie buduje uczącego się.

Symulowani uczniowie służą też jako kontrolowane środowisko testowe dla samych instrumentów ewaluacji. [[llm-judged-helpfulness-pedagogy-signal|Fan i wsp. (2026)]] sparowali każdą z trzech baz korepetytorów z jednym ustalonym słabym symulowanym uczniem w prerejestrowanym protokole i stwierdzili, że ogólne rubryki użyteczności niosą niewiele sygnału [[pedagogy|pedagogicznego]], przy siedmiu politykach obejmujących 2.3 punktu ocenianej pedagogii w paśmie 0.25 punktu ocenianej użyteczności. Po turach ujawniających odpowiedź następowała mniejsza samodzielna praca uczniów w każdej bazie.

Ostrożność warto wypowiedzieć wprost: werdykt [[simulation|symulatora]] jest tak dobry jak symulator, a jego pokrycie skłania się ku najłatwiejszym uczącym się.

## Badania praktyków: SoTL i dociekania w klasie

Badania praktyków to wątek, który dowody dokumentują najsłabiej. Scholarship of teaching and learning i badania w klasie to dociekania praktyków — nauczyciel badający własny kurs, często w małej skali, często jako self-study — a literatura nie dostarcza zbadanej relacji o użyciu SI w tym trybie.

Najbliższe dowody są przyległe, a nie w punkt. Doktoranci u [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai i Chana (2026)]] uczyli się być badaczami, nie badali własnego nauczania. Zespół u [[scaffolding-systematic-reviews-2026|Wang i wsp. (2026)]] prowadził formalny przegląd interdyscyplinarny, nie projekt lokalny. Badania bibliometryczne opisują dyscypliny i wydawców, nie klasy.

Uczciwe stwierdzenie jest więc luką, a nie ustaleniem. Dociekania praktyków wspomagane SI są prawdopodobnie szeroko rozpowszechnione i prawie nieudokumentowane; przedstawianie dowodów z automatyzacji przeglądów i bibliometrii tak, jakby rozstrzygały, jak wykładowca powinien używać SI do badania własnego nauczania, byłoby nadużyciem.

Co można przenieść, to dyspozycja, a nie wynik: nazwij rolę SI w metodach, pozostaw decyzje interpretacyjne ludziom i raportuj, co zostało zweryfikowane, a co nie.

## Czego dowody jeszcze nie ustalają

- **Brak bezpośredniego porównania.** Martin i wsp. stawiają porównanie metod wspomaganych SI i metod tradycyjnych jako przyszłą pracę. Żaden artykuł zakotwiczający nie pokazuje, że metodologia SI daje trafniejsze wnioski.
- **Cienkie projekty w całym zakresie.** Punktami zakotwiczenia są propozycja ram, refleksyjna relacja jednego zespołu, raport z warsztatu, badanie fokusowe i obserwacyjna bibliometria. Żaden nie jest [[rct|badaniem kontrolowanym]] metody wspomaganej SI.
- **Luka w raportowaniu, nie audyt praktyki.** PRISMA-LLM czyta milczenie na poziomie artykułu; workflow bez ewaluacji w artykule może być zwalidowany gdzie indziej.
- **Badania praktyków są niedoreprezentowane.** Tylko kilka badań wspomina SoTL lub badania w klasie, więc dowody nie mogą ugruntować twierdzeń o nauczycielach badających własną praktykę.
- **Ruchomy cel.** Narzędzia poprawiają się szybciej niż publikacja, więc ustalenie o workflow z 2025 roku opisuje generację systemów, która może już nie istnieć w tej formie.

## Typowe błędne przekonania

- **„Prace o LLM i o oprogramowaniu są oceniane równie dobrze."** Od 2023 roku **38.0% prac o oprogramowaniu i produktach nie raportowało żadnej ewaluacji, wobec 9.3% prac o LLM**. Luka jest duża i biegnie przeciw założeniu, że nowsze narzędzia są mniej rygorystycznie testowane.
- **„Stratyfikacja według zadania zamyka lukę."** **Luka przetrwała stratyfikację**: w przesiewaniu i selekcji prace o oprogramowaniu miały średnio **3.2 merytoryczne pozycje ewaluacji, przy 39.3% bez żadnej**, a prace o LLM średnio więcej. Różnica jest systematyczną właściwością klasy prac, a nie zadania.
- **„Pozytywna ewaluacja oznacza, że workflow spełnił zamierzony próg."** Spośród **118 prac o LLM z wyłącznie pozytywnymi ewaluacjami 52% nadal zgłaszało co najmniej jedno zastrzeżenie, że workflow nie spełnia progu wymaganego dla swojej roli**. Połowa pozytywnych ewaluacji zawierała własne zaprzeczenie.

## Cytowanie

Martin, P. P., Rost, M., Koenen, J., & Graulich, N. (2026). [Amid an Epistemic Iteration: How AI Methodologies May Transform the Nature of Science Education Research](https://doi.org/10.1007/s11191-026-00789-7). *Science & Education*.

Wang, X., Dadashipour, F., Basori, Maeda, Y., & Richardson, J. C. (2026). [Scaffolding systematic reviews in learning design and technology through mentoring and AI integration](https://doi.org/10.1007/s11423-026-10629-8). *Educational Technology Research and Development*.

Dai, W., & Chan, C. K. Y. (2026). [Shaping responsible GenAI use in research through AI literacy-oriented guidelines: Insights from postgraduate students](https://doi.org/10.1186/s41239-026-00609-6). *International Journal of Educational Technology in Higher Education, 23*, 33.

Denny, P., Barbre, G., Blake, M., Hua, Y. C., Leinonen, J., Luxton-Reilly, A., Prather, J., & Reeves, B. N. (2026). [Testing Our Foundations: Citation Trends, Errors, and Emerging Hallucinations in the Computing Education Literature](https://arxiv.org/abs/2609.16574). arXiv preprint.

Zabaleta, M., & Lin, B. (2026). [PRISMA-LLM: An Empirical Reporting Framework for AI-Assisted Systematic Reviews](https://arxiv.org/abs/2609.11559). arXiv preprint.

Liu, Y., Arguello, J., Hoeber, O., et al. (2026). [Report on CHIIR 2026 Workshop on Generative AI and Academic Search (GAI&AS)](https://arxiv.org/abs/2606.08936). *ACM SIGIR Forum*.

Alzahrani, A. H. (2026). [Persistent AI Agents in Academic Research: A Single-Investigator Implementation Case Study](https://arxiv.org/abs/2605.26870). arXiv preprint.

Wang, H., Zhang, M., Bu, Y., Zhao, S. X., & Liu, M. (2026). [Smaller, Younger, and More Impactful: How AI-Assisted Writing Transforms Research Teams](https://arxiv.org/abs/2605.27404). arXiv preprint.

Lee, U., Lee, S., Jeong, Y., Lee, E., Shin, M., & Kwon, H. (2026). [EduClaw-Bench: A Long-Horizon Benchmark for Pedagogical LLM Agents with Simulated Learners](https://arxiv.org/abs/2608.03206). arXiv preprint.

Wang, H. D., Cohn, C., Xu, Z., Guo, S., Biswas, G., & Ma, M. (2026). [BEAGLE: Behavior-Enforced Agent for Grounded Learner Emulation](https://arxiv.org/abs/2602.13280). arXiv preprint.

Do, H., Sonkar, S., & Sachan, M. (2026). [Simulating Students or Sycophantic Problem Solving? On Misconception Faithfulness of LLM Simulators](https://arxiv.org/abs/2605.12748). arXiv preprint.

Fan, S., Deng, B., Xu, M., Liu, J., & Zhang, H. (2026). [Rethinking LLM-Judged Helpfulness as a Pedagogy Signal: A Pre-Registered Audit Across Tutor Models](https://arxiv.org/abs/2607.28128). arXiv preprint.
