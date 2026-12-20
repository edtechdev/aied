---
title: Poziomy edukacji (Levels of Education)
translation_of: concepts/education-levels
source_updated: "2026-12-11T21:48:23-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
type: concept
foundations: [ai-education, learner-identity]
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
technology: [adaptive-learning, personalized-learning]
assessment: [assessment, learning-gains]
methods: [meta-analysis-systematic-review]
audience: [learners, parents and families]
institutions: [educational-policy-ai, governance]
ethics: [differential-effects-across-learner-groups, equity-in-ai-education, privacy, pedagogical-safety]
discipline: [teacher education]
level: [preschool, primary education, middle school, secondary, k 12, higher ed, undergraduate, graduate, adult learning, special education]
confidence: medium
connected_concepts: [primary-education, secondary-education, undergraduate-education, graduate-education, k-12, early-childhood-elementary-ai-education, higher-ed, adult-learning, special-education, teacher-education, vocational-education, learners, parents-and-families, differential-effects-across-learner-groups]
connected_articles: [adaptive-intelligent-tutoring-primary-mathematics-2026, dai-chatbots-problem-posing-primary-2026, chatgpt-music-education-junior-high-2026, ai-lms-middle-school-longitudinal, stromberg-generative-ai-learning-penalty-secondary-2026, llm-reliance-types-undergrad, ai-assisted-seminar-learning-information-literacy-2026, ai-mediated-research-agency-formation-2026, data-privacy-ai-african-higher-education-2026, ai-adoption-readiness-ukraine-education-managers-2026, ai-ive-pbl-vocational-design-creativity-2026, preschool-teachers-ai-behavioral-intention-2026, vahedian-children-attitudes-ai-chatbot-2026, yim-ai-literacy-primary-schools-review-2025, perez-montesdeoca-genai-secondary-systematic-review-2026, torres-peralta-perceived-learning-engagement-homework-2026, kumar-chatgpt-academic-assignments-2025, zaripova-genai-self-regulation-neuroai-competence-2026, zhi-modeling-measuring-graduate-genai-literacy-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T19:35:16-05:00"
updated: "2026-12-12T19:55:00-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Poziomy edukacji** — pasma, które porządkują metadane `level`: **przedszkole**, **edukacja podstawowa**, **szkoła średnia I stopnia**, **szkoła średnia**, **K-12**, **szkolnictwo wyższe**, **studia licencjackie**, **studia magisterskie i doktoranckie**, **uczenie się dorosłych**, **edukacja specjalna** oraz **kształcenie [[teacher-role|nauczycieli]]**. To pojęcie zbiorcze obejmuje całe pole, a nie którekolwiek z pasm: wyjaśnia, co zmienia się przy przechodzeniu między pasmami, dlaczego granica między szkołą a uniwersytetem ma większe znaczenie niż nauczany przedmiot oraz gdzie dowody dotyczące SI są gęste, a gdzie ich brakuje.

## Kwestie do rozważenia

- Seminarium magisterskie i lekcja matematyki w drugiej klasie to jedno i drugie „edukacja”, a jednak narzędzie, które pomaga w jednym, może szkodzić w drugim. Co w samym paśmie — a nie w przedmiocie — zmienia to, jak wygląda dobre korzystanie z SI?
- Jedno badanie z 132 drugoklasistami wykazało, że adaptacyjny korepetytor matematyczny nie był lepszy od ustalonej sekwencji. Czy spodziewałbyś się tego samego wyniku zerowego u studenta uniwersytetu i jaką zdolność uczącego się adaptacja po cichu zakłada?
- „K-12” i „szkolnictwo wyższe” — każda z tych etykiet spłaszcza kilka odrębnych kontekstów do jednej nazwy. Jakie porównania te etykiety ukrywają?
- Jeśli baza dowodowa danego pasma jest cienka, czy uczciwą odpowiedzią jest milczenie, zapożyczenie z sąsiedniego pasma, czy zaprojektowanie badania?

## Wprowadzenie

Pole metadanych `level` nazywa pasmo edukacji, którego dotyczy źródło — pasma, nie wiek: **przedszkole**, **edukacja podstawowa**, **szkoła średnia I stopnia**, **szkoła średnia**, **K-12**, **szkolnictwo wyższe**, **studia licencjackie**, **studia magisterskie i doktoranckie**, **uczenie się dorosłych**, **edukacja specjalna**. Niektóre nazywają etap nauki szkolnej, dwa nazywają zupełnie różne połowy studiów uniwersyteckich, a dwa nazywają [[learners|populację uczących się]], a nie etap. Jedno źródło może obejmować kilka pasm naraz. Kształcenie nauczycieli nie jest pasmem: to pole zawodowe, oznaczone w [[discipline-specific-aied|dyscyplinie]], ponieważ biegnie przez studia licencjackie i magisterskie oraz doktoranckie (kształcenie przygotowujące do zawodu) i przez K-12 oraz uczenie się dorosłych (doskonalenie w trakcie pracy).

Strony pasm wykonują pogłębioną pracę i należą do każdej lektury tego pola. W obrębie lat szkolnych: [[early-childhood-elementary-ai-education|edukacja przedszkolna i wczesnoszkolna]] (przedszkole i pierwsze lata), [[primary-education|edukacja podstawowa]] (mniej więcej od 5. do 11. roku życia) i [[secondary-education|edukacja średnia]] (szkoła średnia I i II stopnia razem), przy czym [[k-12]] gromadzi ustalenia przekrojowe. W obrębie studiów uniwersyteckich: [[higher-ed|szkolnictwo wyższe]] jako pojęcie zbiorcze, [[undergraduate-education|studia licencjackie]] dla zajęć ocenianych z zewnątrz i [[graduate-education|studia magisterskie i doktoranckie]] dla opieki naukowej, szkolenia badawczego i [[professions-education|programów zawodowych]]. Poza obiema drabinami: [[adult-learning|uczenie się dorosłych]], [[vocational-education|kształcenie zawodowe]], [[special-education|edukacja specjalna]] i [[teacher-education|kształcenie nauczycieli]].

## Co odróżnia jedno pasmo od drugiego

Pasma różnią się jednocześnie wzdłuż kilku osi, a badania nad SI zwykle zmieniają tylko jedną z nich.

- **Zdolność do samoregulacji.** Dwie wersje tego samego korepetytora matematycznego dla drugiej klasy — identyczna treść, interfejs, informacja zwrotna i wskazówki głosowe, różniące się tylko tym, czy wybór zadania szedł za oszacowaniem opanowania metodą [[knowledge-tracing|bayesowskiego śledzenia wiedzy]] — nie dały żadnej różnicy w teście końcowym wśród 132 siedmiolatków (F(1, 124) = 0.32, p = .574). Pierwsze wyjaśnienie autorów jest rozwojowe: [[adaptive-learning|systemy adaptacyjne]] zakładają uczących się, którzy potrafią podjąć informację zwrotną, regulować wysiłek i utrzymać skupienie, a małe dzieci mają ograniczoną [[self-regulated-learning|samoregulację uczenia]] ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley i wsp., 2026]]).
- **Kto pośredniczy w interakcji.** W pasmach szkolnych dorosły stoi między uczącym się a narzędziem. Badanie ankietowe 270 nauczycieli przedszkoli wykazało, że intencję przyjęcia napędzały [[technology-acceptance-model|postrzegana użyteczność]], łatwość użycia, [[self-efficacy|poczucie własnej skuteczności]] w zakresie SI i [[anxiety-and-stress|lęk wobec SI]] — a badanie celowo wykluczyło SI skierowaną do dzieci ([[preschool-teachers-ai-behavioral-intention-2026|Duan i wsp., 2026]]).
- **Czemu służy ocenianie.** Ocena w szkole średniej zasila zewnętrzne stawki; ocena na uniwersytecie to prace zaliczeniowe i dyplomy; ocena na studiach magisterskich i doktoranckich to kształtowanie badacza.
- **[[prior-knowledge|Wiedza uprzednia]].** Wiedza uprzednia zdominowała wyniki testu końcowego w tym badaniu (F(1, 124) = 206.99, p < .001, η²p = .63), więc etykieta pasma koreluje z poziomem wiedzy, ale mu nie dorównuje.

## Lata szkolne i lata uniwersyteckie

Najistotniejsza różnica to rozłam między szkołą a uniwersytetem, a dwie najczęstsze etykiety albo go ukrywają, albo go przekraczają.

W obrębie lat szkolnych mierzony wynik zmienia się gwałtownie w zależności od pasma. W szkole podstawowej jest to uczenie się przedmiotu: 97 chińskich trzecioklasistów korzystających z [[conversational-ai|chatbotów GenAI]] w [[science-education|badaniu naukowym]] formułowało lepsze problemy niż grupa kontrolna z wyszukiwarką (t = 2.47, p = 0.015) ([[dai-chatbots-problem-posing-primary-2026|Dai i wsp., 2026]]). W szkole średniej często staje się raczej postawą niż osiągnięciem. Badanie ankietowe 508 tajwańskich uczniów niższej szkoły średniej wykazało, że atrakcyjność doświadczalna działała przez przyjemność, kształtując intencję korzystania z [[generative-ai|ChatGPT]] do nauki tekstów piosenek (XM → PEOU β = 0.630; PE → ATU β = 0.369), przy czym 81.5% korzystało z wersji darmowej — fakt dotyczący [[equity-in-ai-education|równości]] dostępu przebrany za ustalenie o akceptacji technologii ([[chatgpt-music-education-junior-high-2026|Weng i wsp., 2026]]). Szkoła średnia kryje też najpoważniejsze ostrzeżenie w literaturze: wśród 26,811 chińskich uczniów klas 7–12 oceny za prace domowe wzrosły o 18%, a czas ich wykonania spadł o 30%, podczas gdy wyniki [[summative-assessment|egzaminów zamkniętych]] spadły o około 20% w ciągu sześciu miesięcy, skupiając się wśród ~81%, których zachowanie wskazywało na zlecanie prac domowych na zewnątrz ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg i wsp. (2026)*]]).

Lata uniwersyteckie dzielą się ponownie. Studia licencjackie to zajęcia oceniane z zewnątrz: wśród studentów piszących na uniwersytecie R1 obsługującym mniejszości [[ai-literacy|kompetencje w zakresie SI]] przewidywały *jaki typ* polegania na [[llm|LLM]] zajmuje student, a nie jak często z niego korzysta ([[llm-reliance-types-undergrad|Hossain, 2026]]). Studia magisterskie i doktoranckie to szkolenie badawcze, w którym wynik przesuwa się od wydajności do formacji. Wśród 420 astronomów na studiach doktoranckich i stażach podoktorskich zależność od SI była ujemnie związana z [[agency|autonomią]] badawczą (r = −.355) i [[self-efficacy|poczuciem własnej skuteczności]] (r = −.321), a ścieżka pośrednia do zachowań innowacyjnych biegła głównie przez autonomię (−.115), a nie przez poczucie własnej skuteczności (−.069); wsparcie opiekuna osłabiało negatywny związek z autonomią (B = .077, p = .020) ([[ai-mediated-research-agency-formation-2026|Han i wsp., 2026]]). Doktoranta ocenia się za osąd, który — jak się wydaje — zależność od SI eroduje; licencjata nie. Wrzucenie obu pod „szkolnictwo wyższe” to ukrywa.

## Kompetencje w zakresie SI jako sekwencja rozwojowa

Cztery komponenty kompetencji w zakresie SI w szkole podstawowej zawierają już to, co ramy dla studiów magisterskich i doktoranckich traktują jako zaawansowane. W 25 badaniach empirycznych [[yim-ai-literacy-primary-schools-review-2025|Yim i Su (2025)]] znaleźli kompetencje cyfrowe do interakcji z SI w 19, myślenie [[computational-thinking|komputacyjne]] w 10, [[ethics|etykę SI]] w 10 i krytyczną [[statistics-and-data-science-education|kompetencję danych]] w 5. Inteligentni agenci pojawili się w 15 badaniach, a aktywność bez komputera w 3, więc najwcześniejsze pasmo uczy SI przez tworzenie i oglądanie modelu, a nie przez jego używanie.

W szkole średniej konstrukt zamienia się w osąd pod presją czasu. W 33 badaniach każde testowane narzędzie spadło poniżej 20% na [[biology-education|zadaniach biologycznych]] wyższego rzędu, podczas gdy BingChat i Bard osiągnęły 92.11% na zadaniach podstawowych ([[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca i wsp. (2026)]]). Zyski pojawiały się tam, gdzie uczniowie porównywali i odrzucali wyniki, a zanikały tam, gdzie narzędzie wykonywało pracę. To, czego uczniowie mówią, że się uczą, ledwie nadąża za tym, co robią z wynikiem: w badaniu 1477 respondentów postrzegane uczenie się i wskaźnik zaangażowania korelowały na poziomie 0.052 ([[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta i wsp. (2026)]]).

Na poziomie licencjackim zawiasem są kompetencje, a nie etyka. Wśród 304 studentów studiów licencjackich i magisterskich kompetencje cyfrowe przewidywały samoopisywane wyniki zadań (β = 0.393), podczas gdy świadomość etyczna nie (β = −0.006) ([[kumar-chatgpt-academic-assignments-2025|Kumar i wsp. (2025)]]). Na studiach magisterskich i doktoranckich luka dotyczy osądu: studenci tych studiów uzyskali o d = 1.47 punktu więcej od licencjatów w zakresie etyki i autonomii akademickiej, a częstość korzystania przewidywała kompetencję na poziomie β = 0.030, gdy do modelu weszły etyka i samoregulacja ([[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova i wsp. (2026)]]). Rama dla studiów magisterskich i doktoranckich dodaje [[metacognition|refleksję metapoznawczą]] — wymiar, którego brakuje czterem komponentom podstawowym ([[zhi-modeling-measuring-graduate-genai-literacy-2026|Zhi i wsp. (2026)]]).

Czytane jako sekwencja, kontinuum zmienia to, co każde pasmo powinno oceniać, a nie to, czego powinno nauczać. Praca w szkole podstawowej wymaga artefaktu, który dziecko potrafi wyjaśnić, praca w szkole średniej — porównania, którego uczeń potrafi bronić, a praca na studiach magisterskich i doktoranckich — rozliczenia z tego, które twierdzenia są własne kandydata ([[academic-integrity|rzetelność akademicka]]). Narzędzie wystarczające na jednym końcu nie jest dowodem na drugim.

## Gdzie dowody są skupione, a gdzie ich brakuje

Dowody są rozmieszczone nierówno, a pole `level` czyni tę dysproporcję widoczną.

**Gęste.** Szkolnictwo wyższe to najlepiej pokryte pasmo: uwzględnione tu strony obejmują ośmiotygodniowe badanie platformy z 60 studentami inżynierii ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]), ankietę 395 menedżerów edukacji ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen i wsp., 2026]]), metasyntezę 18 afrykańskich badań szkolnictwa wyższego ([[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]) oraz badanie 420 naukowców nad kształceniem doktorantów ([[ai-mediated-research-agency-formation-2026|Han i wsp., 2026]]). Szkoła podstawowa i średnia również mają dowody wynikowe.

**Cienkie, a miejscami nieobecne.** Uwzględnione tu strony nie podają żadnego badania wyników dzieci w paśmie przedszkolnym; najbliższy dowód to ankieta intencji nauczycieli, która wykluczyła narzędzia skierowane do dzieci ([[preschool-teachers-ai-behavioral-intention-2026|Duan i wsp., 2026]]). Szkoła średnia I stopnia pojawia się głównie jako *proponowany* projekt i [[longitudinal-research|badanie podłużne]], a nie jako raportowane wyniki ([[ai-lms-middle-school-longitudinal|Etchie i wsp., 2026]]). Najmocniejszym dowodem w paśmie zawodowym jest 63 odpowiedzi [[self-report-measures|samoopisowych]] z jednego kursu, które — jak twierdzą autorzy — wymagają replikacji ([[ai-ive-pbl-vocational-design-creativity-2026|Jin i wsp., 2027]]). Dowody dla studiów magisterskich i doktoranckich są przekrojowe, a model odwrotnej ścieżki pasuje nieco lepiej niż model rozwojowy, więc kierunek od zależności do obniżonej autonomii jest wywnioskowany, a nie potwierdzony ([[ai-mediated-research-agency-formation-2026|Han i wsp., 2026]]). Nic z uwzględnionego tu materiału nie podaje dowodów wynikowych dotyczących SI dla **uczenia się dorosłych** ani **edukacji specjalnej** jako pasm; mają one własne omówienie na stronach [[adult-learning|uczenie się dorosłych]] i [[special-education|edukacja specjalna]], a ustaleń dla wieku szkolnego nie uogólnia się, by wypełnić lukę.

Wyniki dla szkoły średniej I stopnia już istnieją: wśród 178 indonezyjskich uczniów niższej szkoły średniej zadania diagnostyczne osadzone w kulturze przewidywały wyniki symboliczne (β = 0.42) i zaangażowanie (β = 0.37), a profile diagnostyczne SI zgadzały się z ocenami ekspertów (ICC = 0.81) ([[culturally-embedded-ai-diagnostic-assessment-2026|Anggara i wsp. (2026)]]).

Jeden wzorzec utrzymuje się na każdym badanym poziomie: warstwa ludzka przejmuje najtrudniejsze przypadki. Człowiek-ekspert pozostał w punkcie decyzji o wiarygodności dla studentów inżynierii, nawet gdy rekomendacja algorytmu osiągnęła F1 = 0.64 ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]); wsparcie opiekuna było jedynym warunkiem, który osłabił negatywne związki zależności od SI w kształceniu doktorantów ([[ai-mediated-research-agency-formation-2026|Han i wsp., 2026]]); a osobami przyjmującymi narzędzia są nauczyciele przedszkoli, nie dzieci ([[preschool-teachers-ai-behavioral-intention-2026|Duan i wsp., 2026]]).

## Co naprawdę zmienia projektowanie dopasowane do poziomu

- **Autonomia i wsparcie.** W przypadku młodych uczących się dostosowuj *poziom wsparcia* — więcej [[scaffolding|rusztowania]], wskazówek czy podpowiedzi — a nie trudność zadania; adaptacja trudności nic nie dała we wczesnej szkole podstawowej, a bramkowanie opanowania mogło hamować uczniów w warunkach adaptacyjnych ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley i wsp., 2026]]).
- **Poziom czytania.** Chatbot dostosowany do wieku używał zmiennych promptu dla grup wieku 7–9, 9–11 i 12–14 lat, a 63 dzieci od pierwszej do ósmej klasy traktowało go jako wiarygodne źródło informacji ([[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed i wsp., 2025]]).
- **Zapośredniczenie.** W latach szkolnych pośredniczą [[parents-and-families|rodzice]] i nauczyciele, w latach uniwersyteckich — [[librarians|bibliotekarze]] i opiekunowie — a uniwersyteckim odpowiednikiem jest fachowość, a nie opieka wychowawcza: platforma inżynierska trzymała człowieka tam, gdzie algorytm był najmniej pewny ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]).
- **Stawka oceniania.** Projekt LMS dla szkoły średniej I stopnia bramkuje SI według aktywności, utrzymując ograniczone podpowiedzi w trybie ćwiczeń i wyłączając SI w zadaniach ocenianych ([[ai-lms-middle-school-longitudinal|Etchie i wsp., 2026]]) — środek ostrożności, który dowody o karze za uczenie się w szkole średniej czynią konkretnym ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg i wsp. (2026)*]]).
- **Obowiązki ochrony danych wobec nieletnich.** Obowiązki rosną z wiekiem: wobec nieletnich propozycje są strukturalne — minimalizacja danych, ograniczenia odpowiedzi dostosowane do wieku, kontrola dostępu oparta na rolach, audytowalne logi ([[ai-lms-middle-school-longitudinal|Etchie i wsp., 2026]]) — a świadomości bezpieczeństwa cyfrowego dzieci nie można zakładać, bo niektóre były gotowe powierzyć sekrety chatbotowi ([[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed i wsp., 2025]]). Wobec dorosłych obowiązki przesuwają się ku zgodzie, kontroli i transgranicznemu przepływowi danych ([[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]).
- **Zarządzanie dopasowane do pasma.** Gotowość jest swoista dla warstwy: 395 ukraińskich menedżerów oceniło gotowość osobistą o 0.68 punktu wyżej niż gotowość systemu (d = 0.73), najczęściej wskazywało brak regulacji (58.5%) i oceniło [[personalized-learning|personalizację]] — korzyść, którą dostawcy obiecują najczęściej — najniżej ze wszystkich zastosowań (29.4%) ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen i wsp., 2026]]).

## Implikacje dla SI w edukacji

- **Czytaj pole `level` przed polem tematu.** Ustalenie z jednego pasma jest hipotezą dla innego, a nie wynikiem przenośnym.
- **W najmłodszych pasmach dostosowuj wsparcie, a nie trudność zadania** ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley i wsp., 2026]]).
- **Nie przenoś narzędzia przez granicę szkoła/uniwersytet bez ponownego określenia, kto ma władzę epistemiczną.** Zależność, która obniża autonomię w kształceniu doktorantów, jest ryzykiem dla formacji badawczej ([[ai-mediated-research-agency-formation-2026|Han i wsp., 2026]]).
- **Bramkuj SI według aktywności, a nie według entuzjazmu** i skaluj obowiązki prywatności z wiekiem ([[ai-lms-middle-school-longitudinal|Etchie i wsp., 2026]], [[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]).
- **Projektuj dla pośredniczącego dorosłego w danym paśmie** — rodzica, nauczyciela, bibliotekarza czy opiekuna — i mierz jego gotowość osobno od gotowości instytucji ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen i wsp., 2026]], [[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]).
- **Mów wprost, gdy dane pasmo nie ma dowodów** i **nie myl intencji z osiągnięciem**: kilka badań swoistych dla poziomu raportuje postawy lub wyniki [[self-report-measures|samoopisowe]], a nie uczenie się.

## Częste błędne przekonania

**„Etykieta pasma mówi, co uczący się potrafi.”** Pasmo i poziom wiedzy korelują, ale nie są równe. W badaniu korepetytora dla drugiej klasy [[prior-knowledge|wiedza uprzednia]] zdominowała wyniki testu końcowego (**F(1, 124) = 206.99, p < .001, η²p = .63**) — efekt duży, który czyni etykietę poziomu klasy słabym predyktorem wobec rzeczywistej wiedzy uprzedniej uczącego się. Projektowanie pod pasmo i ignorowanie rozproszenia wewnątrz pasma to projektowanie pod średnią szerokiego rozkładu.

**„Nauczany przedmiot ma większe znaczenie niż poziom edukacji.”** Granica szkoła/uniwersytet ma większe znaczenie. To, co zmienia się po tej granicy, to nie treść, lecz zdolność do samoregulacji, charakter umowy oceniania i to, kto odpowiada za uczenie się — dlatego narzędzie, które pomaga na seminarium magisterskim, może szkodzić lekcji w drugiej klasie nawet przy porównywalnej treści.

**„[[intelligent-tutoring|Korepetytor adaptacyjny]] pomaga każdemu poziomowi tak samo.”** Porównanie, które izoluje zmienną, jest pouczające: dwie wersje tego samego korepetytora matematycznego dla drugiej klasy — identyczna treść, interfejs, informacja zwrotna i wskazówki głosowe — różniące się **tylko tym, czy wybór zadania szedł za bayesowskim modelem [[knowledge-tracing|śledzenia wiedzy]]**. Adaptacyjny wybór zadań to interwencja wrażliwa na poziom, a jej korzyść zależy od tego, czy uczący się na tym poziomie potrafią wykorzystać adaptację.

**„Dowody skupione w szkolnictwie wyższym uogólniają się w dół.”** Nie uogólniają się, a rozkład literatury jest ostrzeżeniem, nie udogodnieniem. To, gdzie dowody są gęste, a gdzie cienkie, jest właściwością gospodarki badawczej, a nie tego, gdzie SI jest najczęściej używana, więc twierdzenie o K-12 wysnute z prób uniwersyteckich jest ekstrapolacją przez granicę, która ma największe znaczenie.
