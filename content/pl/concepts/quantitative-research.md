---
title: Badania ilościowe (Quantitative Research)
translation_of: concepts/quantitative-research
source_updated: "2026-12-02T19:05:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
type: concept
assessment: [educational-measurement]
research_method: [survey, experiment]
confidence: high
methods: [quantitative-research, research-methods-aied]
connected_concepts: [longitudinal-research, research-methods-aied, qualitative-research, mixed-methods-research, educational-measurement, item-response-theory, rct, learning-gains, student-engagement, self-efficacy, technology-acceptance-model, self-report-measures]
connected_articles: [access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, acceptance-ai-english-tools-2026, tian-genai-learning-adoption-pathways-2026, teacher-education-ai-literacy-sdt-2026, jin-glat-genai-literacy-assessment, ai-lms-middle-school-longitudinal, adaptive-pretesting-retention, synthetic-educational-data-structural-fidelity-2026, liu-course-integrated-ai-tutoring-rct-2026, sriram-ethical-ai-medical-education-bibliometric-2026, li-nursing-genai-interaction-self-regulated-learning-2026, wang-ai-disruption-design-innovation-competence-2026, callejon-gil-explainable-ai-entrepreneurial-intention-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-02T00:23:42-05:00"
updated: "2026-12-10T22:32:17-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Badania ilościowe** — rodzina metod empirycznych, które zbierają i analizują dane *liczbowe*, aby opisywać wzorce, testować związki i szacować efekty przyczynowe. W [[ai-education|SI w edukacji]] metody ilościowe kwantyfikują, czy i jak narzędzia SI wpływają na [[learning-gains|przyrosty uczenia się]], [[student-engagement|zaangażowanie]], [[motivation|motywację]] i [[self-efficacy|poczucie własnej skuteczności]], oraz modelują psychologiczne i behawioralne mechanizmy korzystania z SI. Zapewniają szerokość, precyzję i moc wnioskowania przyczynowego, które [[qualitative-research|metody jakościowe]] oddają w zamian za głębię i kontekst.

## Pytania do rozważenia

- „Uczniowie, którzy korzystają z [[intelligent-tutoring|korepetytora SI]], osiągają wyższe wyniki” — zanim przeczytasz dalej, czy to twierdzenie o przyczynowości, czy o korelacji, i jaki pojedynczy dowód zamieniłby jedno w drugie?
- Ankieta przekrojowa może testować złożony model mediacyjny, a mimo to nigdy nie ustalić przyczynowości. Dlaczego dwie zmienne mogą być skorelowane w badaniu ankietowym, nawet gdy żadna nie powoduje drugiej? Czy potrafisz wskazać sposób, w jaki taka korelacja mogłaby w edukacji naprawdę cię wprowadzić w błąd?
- Narzędzia ilościowe są tak dobre, jak to, co mierzą, a narzędzia mogą mierzyć niewłaściwy konstrukt. Kiedy wypełniasz ankietę samoopisową o „pewności siebie” lub „zaangażowaniu”, co właściwie mogłaby ona wychwytywać zamiast tego i jak byś to sprawdził?
- RCT losowo przydziela uczących się do warunków, aby oszacować efekt przyczynowy. Co czyni losowy przydział tak mocnym, i jakie problemy praktyczne oraz etyczne pojawiają się, gdy „interwencją” jest potencjalnie pomocne narzędzie SI, którego części uczniów się odmawia?
- Plany podłużne śledzą tych samych uczących się w czasie — co jest niezbędne, by odróżnić wyniki zawyżone przez SI od trwałego uczenia się. Dlaczego pojedynczy pomiar wysokich wyników nie ujawni, czy uczenie się faktycznie nastąpiło?
- Prace ilościowe dają szerokość i moc przyczynową; prace jakościowe dają głębię i znaczenie. Zanim przeczytasz to zestawienie, gdzie twoim zdaniem same liczby najprawdopodobniej wprowadziły cię w błąd w kwestii uczenia się, i jaką metodę byś dodał, aby to sprawdzić?

## Wprowadzenie

Badania ilościowe obejmują plany opisowe (pomiar rozpowszechnienia i wzorców), plany korelacyjne/obserwacyjne (testowanie związków między zmiennymi) oraz plany eksperymentalne i quasi-eksperymentalne (szacowanie efektów przyczynowych). Łączy je systematyczne sprowadzanie obserwacji do liczb, analizowanych za pomocą statystyki, oraz priorytet nadawany **rzetelności, trafności i uogólnialności** — głównym troskom [[educational-measurement|pomiaru edukacyjnego]].

## Główne podejścia ilościowe

### Plany podłużne i panelowe

Powtarzany pomiar tych samych uczących się zamienia korelację w trajektorię: modele panelowe oddzielają stałą cechę od zmiany specyficznej dla okazji, a modele wzrostu szacują kształt i tempo zmian w kolejnych falach. Rodziny planów badawczych, zagrożenia, które gryzą w badaniach SI (utrata uczestników, dryf narzędzia, wspomagane wyniki) oraz mocniejsze przykłady omówiono na stronie [[longitudinal-research|badań podłużnych]].

### Badania ankietowe i korelacyjne
Ankiety przekrojowe mierzą samoopisowe postawy, spostrzeżenia, motywację, [[self-efficacy|poczucie własnej skuteczności]] i akceptację technologii, często modelowane regresją lub modelowaniem równań strukturalnych (SEM/PLS-SEM) w celu testowania hipotetycznych związków i mediatorów. Dominują w literaturze, zwłaszcza w kwestiach akceptacji, motywacji i mechanizmów psychologicznych. [[acceptance-ai-english-tools-2026|Akceptacja narzędzi SI do nauki angielskiego]] opiera się na [[technology-acceptance-model|TAM]] z SEM; [[tian-genai-learning-adoption-pathways-2026|ścieżki adopcji generatywnej SI]] wykorzystuje PLS-SEM, fsQCA i mapowanie ważności i wyników; [[teacher-education-ai-literacy-sdt-2026|kompetencje nauczycieli w zakresie SI]] wykorzystuje ankiety z walidacją czynnikową oparte na [[self-determination-theory|teorii autodeterminacji]].

- **Mocne strony:** duże próby; szeroki, tani zasięg; testowanie złożonych modeli mediacyjnych; wykonalność w przypadku postaw, które trudno zaobserwować.
- **Ograniczenia:** dane przekrojowe nie pozwalają ustalić przyczynowości; obciążenie samoopisu; dobór wygodny ogranicza uogólnialność; mediatory wnioskowane z kowariancji, a nie z manipulacji. Zobacz [[self-report-measures|miary samoopisowe]], aby poznać omówienie tych ograniczeń od strony narzędzia.
- **Nasycony model mediacji nie może testować własnego uporządkowania.** Jednofalowa ankieta wśród 1020 studentów pielęgniarstwa rozdzieliła efekt całkowity 1.36 na bezpośredni 0.92 i pośredni 0.44 przez [[self-regulated-learning|samoregulowane uczenie się]], czyli 32.35% całości, w modelu, który ma tyle wolnych parametrów, ile zaobserwowanych kowariancji, a więc odtwarza dane z definicji ([[li-nursing-genai-interaction-self-regulated-learning-2026|Li i in. (2026)]]).
- **Etykieta „częściowy” może opierać się na przedziale, który niemal sięga zera.** Wśród 438 chińskich studentów ścieżka bezpośrednia od korzystania z SI do wyników wyniosła β = 0.18, 95% CI (0.02, 0.34) ([[yuan-ai-assisted-learning-engagement-performance-2026|Yuan i in. (2026)]]).
**Bliski zeru całkowity efekt pośredni może ukrywać dwie żywe ścieżki.** W jednej fali samoopisowej wśród 568 studentów wzornictwa związek pośredni wyniósł 0.0929 przez koncentrację na promocji i -0.0884 przez koncentrację na zapobieganiu, sumując się do 0.0045, podczas gdy ścieżka bezpośrednia niosła 98.7% całości ([[wang-ai-disruption-design-innovation-competence-2026|Wang i in. (2026)]]).

### Badania eksperymentalne i quasi-eksperymentalne
Eksperymenty losowo przydzielają uczących się do warunków (np. korepetytor SI vs. korepetytor człowiek, albo SI ze wsparciem vs. bez wsparcia), aby oszacować efekty przyczynowe na wyniki. **Randomizowane badania kontrolowane ([[rct|RCT]])** są złotym standardem trafności wewnętrznej. [[access-not-enough-ai-tutoring-2026|Randomizowane badanie terenowe wsparcia ludzkiego plus tutoringu SI]] i [[genai-can-harm-teaching-rct-2026|RCT dotyczące generatywnej SI w nauczaniu]] wykorzystują przydział, aby wyizolować efekty przyczynowe. Plany **quasi-eksperymentalne** (pretest/posttest, grupy dopasowane bez randomizacji) są bardziej wykonalne w istniejących klasach, ale słabsze w twierdzeniach przyczynowych.

[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin i in. (2025)]] przyjmują natomiast plan naprzemienny w obrębie podmiotu: każdy student dwukrotnie spotyka tę samą treść z fizyki, raz na zajęciach z [[active-learning|aktywnego uczenia się]], a raz przez własnego korepetytora SI kursu, z pretestami i posttestami wokół każdego z nich, dzięki czemu każdy uczący się jest własną grupą kontrolną, a różnice między osobami się znoszą.

- **Mocne strony:** najsilniejsze wnioskowanie przyczynowe; czysty pomiar wyników; umożliwia szacowanie wielkości efektu i twierdzenia o skuteczności.
- **Ograniczenia:** kosztowne i wolne; sztuczne warunki obniżają trafność ekologiczną; narzędzia SI zmieniają się szybciej, niż trwają eksperymenty; małe próby mają zbyt małą moc, by wykryć efekty; ograniczenia etyczne w odmawianiu pomocnych narzędzi.
- **Grupowe badanie dostępu wymaga sprawdzenia faktycznego korzystania.** Przy około 15% uczniów w klasach objętych interwencją, którzy kiedykolwiek skorzystali z korepetytora, oszacowanie intent-to-treat odzwierciedla efekt wprowadzenia narzędzia — wraz z towarzyszącym mu pozwoleniem i substytucją — a nie izolowany efekt pojedynczych sesji ([[liu-course-integrated-ai-tutoring-rct-2026|Liu i in. (2026)]]).

### Badania podłużne
Plany podłużne śledzą tych samych uczących się w czasie, uchwytując zmianę, wzrost i trwałe uczenie się, które pomiar w jednym punkcie czasu pomija. [[ai-lms-middle-school-longitudinal|Badanie podłużne w LMS]] śledzi uczniów przez cały rok szkolny. Plany podłużne są niezbędne do odróżnienia wyników zawyżonych przez SI od [[genai-performance-vs-learning|trwałego uczenia się]].

Porównania między zbiorami danych wymagają ustalonego punktu odniesienia: strukturalna weryfikacja syntetycznych danych edukacyjnych wykazała, że analiza każdego zbioru przy własnym progu odwróciła kontrast, który utrzymywał się przy wspólnym punkcie, a porównanie zastępcze wymagało jedynie danych syntetycznych i permutacji ich samych — permutacyjnej hipotezy zerowej, a nie bezwzględnego progu ([[synthetic-educational-data-structural-fidelity-2026|Inoue i Yasutake (2026)]]).

### Obliczeniowa i psychometryczna kwantyfikacja
Metody ilościowe obejmują także bezpośredni pomiar konstruktów za pomocą narzędzi — dziedzinę [[educational-measurement|pomiaru edukacyjnego]] i [[item-response-theory|teorii odpowiedzi na pozycję testową]]. [[jin-glat-genai-literacy-assessment|GLAT]] to 20-pozycyjne narzędzie ilościowe zwalidowane za pomocą IRT; [[educational-measurement|narzędzia pomiarowe]] w zakresie [[ai-literacy|kompetencji w zakresie SI]], akceptacji i poczucia własnej skuteczności dostarczają zwalidowanych skal, na których opierają się badania ankietowe i eksperymentalne.

Analiza bibliometryczna to kolejna rodzina metod ilościowych: [[sriram-ethical-ai-medical-education-bibliometric-2026|Sriram i in. (2026)]] mapują 1403 publikacje z [[medical-education|edukacji medycznej]] poprzez sieci współwystępowania krajów, instytucji i słów kluczowych, odczytując kształt literatury, a nie oceniając poszczególne badania — co sprawia, że ich wniosek, iż nauka o [[governance|zarządzaniu]] nie nadążyła za testowaniem możliwości, jest twierdzeniem o dziedzinie, a nie o uczeniu się.

## Jak badania ilościowe pojawiają się w SI w edukacji

- **Twierdzenia o skuteczności i przyczynowości.** RCT i quasi-eksperymenty testują, czy narzędzia SI poprawiają uczenie się ([[access-not-enough-ai-tutoring-2026|Robinson i in., 2026]], [[genai-can-harm-teaching-rct-2026]], [[adaptive-pretesting-retention|Akgun i in. (2026)]]).

- **Rejestracja wstępna i replikacja.** [[chatbot-outreach-course-performance-2026|Meyer i in. (2026)]] formułują hipotezy i plan analizy przed eksperymentem i łączą randomizowane porównanie z dwóch semestrów oraz dwóch dużych kursów asynchronicznych, dzięki czemu oszacowanie opiera się na ustalonym planie i replikacji, a nie na jednej próbie.
- **Modelowanie mechanizmów.** SEM/PLS-SEM testuje mediatorów i moderatorów adopcji SI oraz uczenia się ([[tian-genai-learning-adoption-pathways-2026|Tian i in. (2026)]], [[acceptance-ai-english-tools-2026|Wu i in. (2026)]], [[teacher-education-ai-literacy-sdt-2026|Chiu i in. (2026)]]).

- **Modele panelowe oddzielające efekty wewnątrzosobowe od międzyosobowych.** [[genai-reliance-human-agency-collaborative-learning-2026|Wu i Lu (2026)]] szacują model panelowy z losowym wyrazem wolnym i opóźnieniami krzyżowymi na trzech falach danych o pisaniu we współpracy, co oddziela stałe różnice między studentami od czasowego porządku wewnątrz osoby — rozróżnienie, które pozwala czytać wzmożone poleganie jako poprzedzające spadek postrzeganej sprawczości, a nie tylko mu towarzyszące.
- **Pomiar i opracowywanie skal.** Opracowywanie i walidacja narzędzi ilościowych są dobrze udokumentowane ([[jin-glat-genai-literacy-assessment|GLAT]], [[educational-measurement|pomiar edukacyjny]]).

- **Wyniki a trwałe uczenie się.** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]] losowo przydziela 120 studentów do nauki wspomaganej SI lub tradycyjnej i mierzy retencję niezapowiedzianym testem z 20 pytań 45 dni po interwencji, więc wynikiem jest to, co przetrwało opóźnienie, a nie to, co pojawiło się na końcu sesji.

## Mocne strony i ograniczenia

- **Mocne strony:** precyzja i moc statystyczna; uogólnialność na zdefiniowane populacje; wnioskowanie przyczynowe (przy planach eksperymentalnych); efektywne pokrycie dużych prób; kumulatywność i porównywalność między badaniami.
- **Ograniczenia:** uchwytuje to, co mierzalne, często pomijając proces, znaczenie i kontekst (zobacz [[qualitative-research|badania jakościowe]]); obciążenie samoopisu; narzędzia mogą mierzyć niewłaściwy konstrukt (zobacz [[educational-measurement|kwestie pomiaru]]); korelacja bez przyczynowości; mogą być sztuczne i wolne wobec tempa zmian SI.
- **Łączenie może zawieść w skali przeglądu.** Przegląd PRISMA obejmujący 103 badania nad generatywną SI w szkolnictwie wyższym nie przeprowadził metaanalizy, ponieważ plany, komparatory i miary były zbyt niejednorodne, i zamiast tego podał zgodność typologii wyników na poziomie κ = 0.781 ([[hawi-genai-higher-ed-uses-outcomes-risks-2026|Hawi i Samaha (2026)]]).

Metody ilościowe i [[qualitative-research|jakościowe]] się uzupełniają — prace ilościowe dają szerokość i moc przyczynową, prace jakościowe dają głębię i znaczenie. [[mixed-methods-research|Plany metod mieszanych]] łączą je. Zobacz [[research-methods-aied|metody badań]], aby poznać pełne porównanie metod oraz kontrasty między planami eksperymentalnymi, ankietowymi, jakościowymi i innymi.

## Częste nieporozumienia

- **„Oszacowanie intent-to-treat opisuje, co robi narzędzie.”** W grupowym randomizowanym badaniu dostępu, w którym **około 15% uczniów w klasach objętych interwencją kiedykolwiek skorzystało z korepetytora**, oszacowanie ITT odzwierciedla **efekt wprowadzenia** narzędzia, a nie efekt jego używania. Niskie wykorzystanie czyni z liczby ITT twierdzenie o wdrożeniu, a przedstawianie jej jako efektu narzędzia zawyża to, co zmierzono.
- **„Wynik na zadaniu to wynik badania.”** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]] losowo przydziela **120 studentów** do nauki wspomaganej SI lub tradycyjnej i mierzy **retencję** — plan, który oddziela natychmiastowy wynik od trwałego uczenia się. Badanie, które zatrzymuje się na zadaniu, zmierzyło łatwiejszą wielkość.
- **„Porównania między zbiorami danych są proste.”** Strukturalna weryfikacja syntetycznych danych edukacyjnych wykazała, że **analiza każdego zbioru przy własnym progu odwróciła kontrast, który utrzymywał się przy wspólnym punkcie odniesienia**. Znak porównania zależał od wyboru analitycznego, czyli od kruchości, której istnieniu zapobiega wstępnie zarejestrowany punkt odniesienia.
