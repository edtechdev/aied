---
title: Bibliotekarze (Librarians)
type: concept
foundations: [ai-literacy, critical-thinking, human-ai-collaboration]
pedagogy: [scaffolding, inquiry-based-learning, collaborative-learning, metacognition]
technology: [generative-ai, llm, knowledge-graph, recommender-systems-and-learning-paths, human-in-the-loop-ai, educational-nlp]
ethics: [trust, trust-calibration, ethics]
institutions: [governance, educational-policy-ai]
assessment: [academic-integrity]
audience: [librarians, learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [ai-literacy, information-and-media-literacy, libraries, evaluative-judgment, critical-thinking, academic-integrity, human-in-the-loop-ai, human-ai-collaboration, recommender-systems-and-learning-paths, knowledge-graph, scaffolding, inquiry-based-learning, research-methods-aied, higher-ed, learners]
connected_articles: [ai-assisted-seminar-learning-information-literacy-2026, genai-academic-search-workshop, maybee-disruptive-partnerships-sap-2025, aarc-ai-research-competency-2026, pearls-epistemic-verification-2026, hingle-collaborative-ai-literacy-2025, ithaka-sr-ai-skills-college-graduates-2026, bird-multimodal-educational-literature-2026, cognitive-offloading-llm-synthesis-writing, citation-errors-hallucinations-computing-education-2026]
translation_of: concepts/librarians
source_updated: "2026-12-04T12:16:56-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T22:20:52-05:00"
updated: "2026-12-10T21:41:58-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Bibliotekarze (Librarians)** — bibliotekarze i specjaliści informacji, którzy uczą kompetencji informacyjnych, prowadzą konsultacje badawcze, budują kolekcje i systemy odkrywania oraz coraz częściej stoją jako ludzki odpowiednik narzędzi SI do wyszukiwania i rekomendacji. W badaniach pojawiają się jako osoby, które zajmują się pytaniem o wiarygodność, którego model nie potrafi rozstrzygnąć — czy patent, norma techniczna albo raport branżowy zasługuje na zaufanie — oraz jako partnerzy we współprojektowaniu kursów i polityk. Ich miejsce w [[ai-education|SI w edukacji]] jest więc podwójne: jako edukatorzy uczący oceny źródeł i strategii wyszukiwania oraz jako [[human-in-the-loop-ai|warstwa ludzka]] wewnątrz systemów zbudowanych wokół wyszukiwania opartego na SI.

Dobór tekstu to ta część pracy, w której narzędzie już istnieje. Interfejs Birda działający bez kodowania łączy dostrojony transformer z cechami lingwistyki obliczeniowej, by dla wklejonego tekstu zwracać etap kształcenia (Key Stage), wiek czytelniczy i uszeregowane słownictwo, osiągając F1 = 0.996, podczas gdy żadna pojedyncza rodzina modeli nie była blisko ([[bird-multimodal-educational-literature-2026|Bird, 2026]]).

## Pytania do rozważenia

- SI potrafi dziś odpowiedzieć w sekundy na pytanie faktograficzne, którym kiedyś zajmował się bibliotekarz. Która część tej pracy kiedykolwiek była *odpowiedzią* — a która osądem o tym, czy źródło zasługuje na wiarę?
- W badaniu z osadzonym bibliotekarzem pytania o ocenę źródeł dominowały w konsultacjach (38.5%) właśnie w tych przypadkach, w których SI była najmniej pewna. Czy to błąd projektowy do naprawienia, czy dowód, że osąd wiarygodności opiera się automatyzacji?
- [[genai-academic-search-workshop|Warsztat CHIIR 2026]] zaraportował lukę zaufania — studenci [[trust-calibration|nadmiernie ufają]] generatywnej SI, a kadra jej nie ufa. Kto zamyka taką lukę: bibliotekarz, prowadzący czy interfejs, który pokazuje swoje źródła i swoją pewność?
- [[ithaka-sr-ai-skills-college-graduates-2026|Ithaka S+R]] stwierdziła, że instytucjom brakuje zarówno konsensusu co do tego, czym są umiejętności SI, jak i ram ich oceniania. Czy nauczanie kompetencji informacyjnych jest naturalnym domem dla tej pracy — i czy mówienie tego nie oznacza proszenia bibliotek o ciężar, którego ich kadra nie udźwignie?

## Wprowadzenie

Bibliotekarze to specjaliści, którzy stoją między pytaniem uczącego się a zapisem naukowym: bibliotekarze referencyjni i łącznikowi, specjaliści dziedzinowi, bibliotekarze dydaktyczni prowadzący nauczanie kompetencji informacyjnych oraz personel zarządzający kolekcjami i repozytoriami. W [[ai-education|SI w edukacji]] wymienia się ich znacznie rzadziej niż [[teacher-role|nauczycieli]] i [[administrator|administratorów]], a jednak mają rolę konkretną i poddającą się badaniu. Jako ludzka odpowiedź na problem wiarygodności, który tworzy [[generative-ai|generatywna SI]], uczą [[information-and-media-literacy|kompetencji informacyjnych]] i [[evaluative-judgment|osądu wartościującego]], zamiast tylko dostarczać źródeł, a ich nauczanie od nich zależy i w najlepszym przypadku stanowi zaprojektowany komponent systemu SI, a nie usługę obok niego.

Rola różni się od sąsiednich. [[educational-technology-developers|Twórcy technologii edukacyjnych]] budują systemy wyszukiwania i rekomendacji; bibliotekarze decydują, czego tym systemom nie należy powierzać jako wniosku. [[academic-integrity|Uczciwość akademicka]] ujmuje korzystanie z SI jako autorstwo i ujawnianie; ujęcie bibliotekarza — atrybucja, proweniencja, dostęp — jest pokrewne, ale bardziej konkretne.

## Kompetencje informacyjne jako nauczanie, nie tylko pomoc

Najbardziej szczegółowe dowody na tę rolę pochodzą z [[ai-assisted-seminar-learning-information-literacy-2026|platformy seminaryjnej z osadzonym bibliotekarzem autorstwa Huanga]], zbudowanej dla zespołów badawczych inżynierii w quasi-eksperymencie z 60 studentami w trzech programach przez osiem tygodni (30 na zintegrowanej platformie, 30 w konwencjonalnym nauczaniu bibliotecznym). Grupa zintegrowana zyskała 0.78 punktu na pięciopunktowym instrumencie kompetencji informacyjnych opartym na ACRL wobec 0.25 w grupie kontrolnej, przy największych przyrostach wewnątrzgrupowych w umiejętnościach wyszukiwania (+0.87) i ocenie źródeł (+0.83), a następnie w syntezie informacji (+0.73) i świadomości etycznego wykorzystania (+0.70). Co istotne, same pozycje oparte na wykonaniu nadal dawały duże efekty, więc przyrosty nie są wyłącznie kwestią pewności siebie. To, czego nauczano, pokrywa się z pracą biblioteczną: formułowanie strategii wyszukiwania, ocena źródeł, cytowanie i nawigacja po repozytorium — cztery kategorie, które później zdominowały logi konsultacji.

Szersza literatura dodaje pytanie o kadry i sposób dostarczania. [[genai-academic-search-workshop|Raport z warsztatu CHIIR 2026]] opisuje 15-tygodniowy [[curriculum-design|program nauczania]] kompetencji cyfrowych jednego bibliotekarza, zbudowany na ankiecie wśród 2 076 studentów i 101 bibliotekarzy, i odnotowuje ocenę prelegentów, że jednorazowe warsztaty zostawiają studentów z błędnie rozumianym fundamentem; ten sam raport szacuje zasięg nauczania jednego bibliotekarza na około 1 700 studentów pierwszego roku.

## Tam, gdzie SI była najsłabsza, ciężar dźwigał bibliotekarz

Platforma seminaryjna dzieliła pracę celowo: algorytmy zajmowały się wyszukiwaniem na skalę, ludzie — oceną w warunkach niepewności. Logi pokazują, że praca koncentrowała się tam, gdzie potrzebny był osąd: ocena i wsparcie wyszukiwania stanowiły większość obciążenia, a 73.4% próśb zostało obsłużonych w ciągu sześciu godzin. Autorzy wiążą to bezpośrednio z wynikami modelu: [[recommender-systems-and-learning-paths|silnik rekomendacji]] osiągnął precyzję 0.68 i czułość 0.61, w górę od bazowej linii słów kluczowych Boole'a (0.52 i 0.48), ale wciąż niewystarczająco do osądów wiarygodności patentów i norm, a obsługa zapytań w języku naturalnym poprawnie odpowiedziała na 72.8% zapytań specyficznych dla inżynierii. Zadowolenie szło tym samym porządkiem — pomoc bibliotekarza najwyżej, 4.3 na 5.0, przed rekomendacjami (4.1), zapytaniami (3.9), seminariami (3.8), ścieżkami uczenia się (3.6) i [[knowledge-graph|grafem wiedzy]] (3.4) — a w wywiadach 21 z 30 studentów wskazało zaufanie do obecności bibliotekarzy. Korzystanie było niejednorodne — 11 z 30 opierało się na SI, 8 na bibliotekarzach, a 11 korzystało z obu.

Napięcie tnie w obie strony. Przypadki, z którymi SI radziła sobie najgorzej, były pytaniami o wiarygodność, a sami autorzy platformy dochodzą do wniosku, że utrzymanie ludzkiego eksperta w punkcie decyzji o wiarygodności jest praktyczną lekcją. Ale badanie jest jednoośrodkowe i nierandomizowane, jego trzy komponenty nigdy nie zostały wyizolowane, a autorzy nazywają wyniki „jedynie wstępnymi", zauważając, że trwałość po wycofaniu wsparcia bibliotekarza nigdy nie została przetestowana. Czy warstwa ludzka była przyczyną przyrostów, czy siatką bezpieczeństwa wokół rekomendera o precyzji 0.68, pozostaje otwarte.

## Współprojektowanie, partnerstwo i kto płaci za weryfikację

Bibliotekarze pojawiają się też jako współprojektanci, a nie usługodawcy. [[maybee-disruptive-partnerships-sap-2025|Maybee, LeGrand i Fundator]] dokumentują Partners for Algorithmic Literacy na Purdue — sześciotygodniową społeczność uczącą się studentów i kadry, prowadzoną przez bibliotekarzy akademickich, w której [[undergraduate-education|studenci pierwszego stopnia]] i kadra wspólnie tworzą kursowe [[educational-policy-ai|polityki]] dotyczące SI oraz [[group-work|projekty grupowe]] zintegrowane z SI. Autorzy ujmują to jako alternatywę dla deficytowych narracji o [[ai-misuse-learning-harm|nadużywaniu SI przez studentów]], a refleksje studentów z programu SPIRaL pokazują kompetencje informacyjne uczone się na nowo: uczestnicy początkowo utożsamiali je z oceną źródeł, a potem przesuwali się ku czytaniu ich jako wielowarstwowej praktyki naukowej związanej z [[agency|sprawczością]]. To przesunięcie — od sprawdzania źródeł do osądzania produkcji wiedzy — jest tym, które bibliotekarz jest usytuowany wytwarzać.

Dwa dalsze wątki wyznaczają granice roli. [[pearls-epistemic-verification-2026|Rama PEARLS]] wymienia dostęp, prawowitość i źródło wśród sześciu wymiarów weryfikacji i zauważa, że weryfikacja pochłania dostęp do baz danych, język dyscypliny, a czasem płatne narzędzia — więc uczący się z mniejszymi zasobami ponoszą większy ciężar udowodnienia odpowiedzialnego użycia, a bibliotekarze są wymieniani wśród stron, których wymaga współprojektowanie. [[aarc-ai-research-competency-2026|Rama AARC]] czyni cel dydaktyczny wyraźnym: weryfikuj, cytuj i reflektuj jako powracające zobowiązania, oceniane przez proces badawczy — w tym wykrywanie fabrykacji i stronniczości — a nie przez produkt. [[hingle-collaborative-ai-literacy-2025|Przegląd Hingle i Johri]] pokazuje, że te same projekty, których biblioteki już używają, przenoszą się dalej: korzyści pracy grupowej dla kompetencji informacyjnych uogólniają się na uczenie [[ai-literacy|kompetencji w zakresie SI]], także z [[agentic-ai|agentami SI]] jako partnerami.

Rola ma też stronę kadrową, której powyższe badania nie mierzą. Murph argumentuje, że odpowiedź zawodu na generatywną SI biegła niemal wyłącznie ku studentom — jednorazowe sesje promptowania, slajdy o etyce dla studentów pierwszego roku pisania — podczas gdy pytanie, co narzędzia robią z własnymi zadaniami bibliotekarza, pozostało niezadane. Ta ekspozycja koncentruje się poniżej linii zawodowej: personel wsparcia, któremu kazano wypróbować Copilota, oraz studenci-zatrudnieni, na których godzinach biblioteka polega. Te części pracy, które budują osąd, są też najłatwiejsze do oddania — ryzyko [[deskilling|utraty umiejętności]], które poprzedza każdą decyzję kadrową. Bibliotekarstwo to w 82.5% kobiety, co czyni warstwę, której zawód nie przeszkolił, kwestią dystrybucyjną, a nie kwestią grafiku ([[murph-ai-labor-academic-libraries-2025|Murph, 2025]]).

## Implikacje dla SI w edukacji

- **Utrzymuj człowieka w punkcie decyzji o wiarygodności.** Precyzja około 0.68 zostawiła około jednej trzeciej ujawnionego materiału bez dopasowania, a ocena źródeł była najczęściej zamawianym typem konsultacji — wskazówka projektowa dla każdej warstwy wyszukiwania lub rekomendacji opartej na SI.
- **Traktuj kompetencje informacyjne jako nauczanie.** Przyrosty, które utrzymały się na pozycjach opartych na wykonaniu, dotyczyły strategii wyszukiwania i oceny źródeł, których bibliotekarze dydaktyczni już uczą i których wymaga także atrybuowanie oraz weryfikowanie wyników SI ([[academic-integrity|uczciwość akademicka]], [[critical-thinking|myślenie krytyczne]]).
- **Projektuj dla niejednorodnych ścieżek.** Gdy grupy preferujące SI, bibliotekarzy lub jedno i drugie były w przybliżeniu równe, kierowanie konsultacji według tematu i obciążenia wchłonęło 312 z nich, po 10.4 na uczestnika; jedna narzucona ścieżka obsłuży część uczących się poniżej ich potrzeb.
- **Czyń pewność i źródła widocznymi.** Wątek wyszukiwania jako uczenia się z warsztatu pyta, które procesy poznawcze nie powinny być odciążane, i wzywa do interfejsów zachowujących punkty decyzyjne — [[scaffolding|rusztowań]], które bibliotekarze potrafią określić na podstawie swojego zwykłego standardu pracy, jakim jest widoczność źródeł.
- **Budżetuj warstwę ludzką, nie tylko model.** Konsultacje obsłużono w godzinach, na skalę, ponieważ personel kierowano celowo; założenie, że uczący się sami poradzą sobie z osądem wiarygodności, przenosi ten koszt na osoby najmniej wyposażone, by go ponieść.

## Częste błędne wyobrażenia

**„Bibliotekarze są marginalni dla SI w edukacji."** Mają rolę konkretną i poddającą się badaniu, a dowody ją mierzą. W **312 konsultacjach (10.4 na uczestnika)** ocena i jakość źródeł stanowiły **38.5%**, formułowanie strategii wyszukiwania **29.2%**, zarządzanie cytowaniem **18.6%**, a nawigacja po repozytorium **13.7%** — i **73.4% obsłużono w ciągu sześciu godzin**. To nie usługa peryferyjna; to funkcja kompetencji informacyjnych dźwigająca ciężar, którego SI nie mogła udźwignąć.

**„Wyszukiwanie SI odpowiada na pytania, z którymi studenci przychodzili do bibliotekarza."** W badaniu z osadzonym bibliotekarzem **pytania o ocenę źródeł dominowały w konsultacjach (38.5%) dokładnie w tych przypadkach, w których SI była najmniej pewna**. Niepewność narzędzia kierowała pracę do ludzkiej zdolności, która mogła ją rozstrzygnąć, co czyni zaobserwowany wzorzec podziałem pracy, a nie przestarzałością.

**„Kompetencje informacyjne to jednorazowa sesja wprowadzająca."** To nauczanie, nie pomoc: pytania, z którymi studenci przychodzą, są problemami oceny i strategii — czy to źródło jest wiarygodne, jak mam tego szukać — które są umiejętnościami dającymi się nauczyć, a nie transakcjami do zrealizowania. Traktowanie usługi jako pomocy zamienia program nauczania w helpdesk i traci trwałą zdolność.

**„Kto płaci za weryfikację, to problem kogoś innego."** Obciążenie konsultacjami spada na kadry biblioteczne, a pytanie samego artykułu brzmi, czy proszenie bibliotek o dźwiganie go nie przerasta ich stanu zatrudnienia. Współprojektowanie i partnerstwo są odpowiedziami zalecanymi przez literaturę właśnie dlatego, że koszt weryfikacji jest realny i spada na jednostkę, która go nie zabudżetowała.
