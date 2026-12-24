---
title: Uczenie się oparte na projektach (Project-Based Learning)
type: concept
pedagogy: [active-learning, collaborative-learning, project-based-learning]
technology: [educational-robotics]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/project-based-learning
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [problem-based-learning, active-learning, experiential-learning, collaborative-learning, educational-robotics, game-based-learning, computational-thinking, higher-ed, pedagogy, arts-and-media-education]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, genai-counter-learner-groupthink-2025, bots-blocks-project-based-robotics-education-2026, game-based-gamified-robotics-education-review-2026, genai-literacy-training-teacher-education-dbr-2026, roboblockly-conversational-block-robotics-ct-2026, white-wu-robotics-ai-education-2026, educational-robotics-pathways-2026, tsingidou-ct-robotics-kindergarten-2026, creative-project-approach-ai-early-childhood-2025, spec-driven-development-ai-agents-sdpbl-2026, ai-ive-pbl-vocational-design-creativity-2026, alvarado-mendoza-project-learning-pathway-writing-autonomy-2026, li-genai-project-based-learning-ai-literacy-scoping-review-2027]
connected_faqs: [ai-help-hurt-collaborative-learning]
contributors: [editor]
created: "2026-12-01T23:59:58-05:00"
updated: "2026-12-10T22:32:12-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Uczenie się oparte na projektach (PBL)** — aktywne, skoncentrowane na uczniu podejście [[pedagogy|pedagogiczne]], w którym uczniowie uczą się, realizując rozciągnięte w czasie projekty z rzeczywistego świata, wymagające dociekania, rozwiązywania problemów i zastosowania wiedzy do wytworzenia namacalnych rezultatów. PBL kładzie nacisk na [[agency|autonomię]] ucznia, współpracę i [[authentic-assessment|autentyczne zadania]] i jest szeroko stosowane z technologią — w tym z [[educational-robotics|robotyką edukacyjną]] i SI — aby dawać uczącym się praktyczne, znaczące projekty. Przeciwstawia się czysto teoretycznemu nauczaniu lub nauczaniu opartemu na wykładzie.

## Pytania do rozważenia

- Przypomnij sobie ostatni raz, kiedy naprawdę „uczyłeś się przez działanie" — budując, projektując lub tworząc coś realnego. Co sprawiło, że to doświadczenie zostało w pamięci w porównaniu z wykładem, w którym siedziałeś w tym samym tygodniu? Jak ta różnica mogłaby się przenieść na sposób, w jaki uczniowie uczą się SI lub robotyki?
- PBL i uczenie się oparte na problemach są często mylone, choć się różnią: jedno koncentruje się na wytworzeniu namacalnego projektu, drugie na rozwiązaniu źle ustrukturyzowanego problemu. Zanim przeczytasz dalej, jak byś je rozróżnił — i czy twoja odpowiedź ma znaczenie dla tego, jak powinien być zaprojektowany kurs?
- Jedno z badań nad robotyką zmierzyło się z „luką między teorią a praktyką" za pomocą zwinnego projektu rozłożonego na cały semestr. Gdy myślisz o własnej dziedzinie, gdzie zwykle otwiera się luka między tym, czego uczy się uczniów, a tym, co naprawdę potrafią zrobić — i czego potrzebowałoby podejście oparte na projektach, żeby ją zamknąć?
- PBL kładzie nacisk na autonomię ucznia, współpracę i autentyczne zadania. Ale uczący się różnią się gotowością do kierowania sobą. Co mogłoby pójść nie tak, gdybyś wrzucił rozciągnięte projekty do klasy bez wsparcia samodzielności — i kogo dotknęłoby to najmocniej?
- W badaniach PBL jest często łączone z grywalizacją i robotyką edukacyjną. Z twojego doświadczenia: czy zabawa/[[student-engagement|zaangażowanie]] zawsze jest wiarygodnym wskaźnikiem głębokiego uczenia się, czy dobrze oceniona „gra" może maskować płytkie rozumienie?
- Zanim przejdziesz dalej, zapytaj siebie: jakie konkretne dowody przekonałyby cię, że uczenie się oparte na projektach rzeczywiście bije nauczanie oparte na wykładzie w przypadku konkretnego efektu uczenia się — i jak trudno takie dowody zebrać w realnym kursie?

## Wprowadzenie

PBL jest blisko związane z [[active-learning|aktywnym uczeniem się]], [[experiential-learning|uczeniem się przez doświadczenie]], [[collaborative-learning|uczeniem się we współpracy]] i pedagogiką [[constructivist|konstruktywistyczną]]. Jest szczególnie cenne w edukacji w zakresie SI i robotyki, ponieważ te dziedziny są z natury stosowane: uczący się najlepiej rozumieją roboty, algorytmy i systemy, budując je i testując w kontekstach projektowych. PBL wspiera też [[computational-thinking|myślenie obliczeniowe]], rozwiązywanie problemów oraz [[self-regulated-learning|samodzielne kierowanie uczeniem się]].

Uczenie się oparte na projektach jest blisko związane z — ale odmienne od — [[problem-based-learning|uczeniem się opartym na problemach]]: oba są skoncentrowane na uczniu i napędzane kontekstem, ale uczenie się oparte na problemach koncentruje się na źle ustrukturyzowanym *problemie*, którego rozwiązanie wymaga dociekania i konstruowania wiedzy, podczas gdy uczenie się oparte na projektach koncentruje się na wytworzeniu namacalnego *projektu* lub artefaktu. Te dwa podejścia są często mylone, a wiele ram SI w edukacji czerpie z obu (omówienie w erze SI znajdziesz na stronie [[problem-based-learning|uczenia się opartego na problemach]]).

### Jak PBL pojawia się w badaniach

- **Projekty robotyczne:** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]] przedstawia zwinne, rozłożone na cały semestr podejście projektowe do nauczania robotyki w stosowanym programie [[cs-education|informatyki]], adresując lukę między teorią a praktyką.
- **Podejście projektowe we wczesnym dzieciństwie z agentami SI:** [[creative-project-approach-ai-early-childhood-2025|Yang, Li i Lee (2025)]] rozszerzają podstawową formę PBL — Podejście projektowe (Project Approach, Katz i Chard), czyli rozciągnięte w czasie wspólne badanie tematu z rzeczywistego świata — na [[early-childhood-elementary-ai-education|wczesne dzieciństwo]], proponując pięcioetapowe **Twórcze podejście projektowe**, które włącza [[agentic-ai|agentów SI]] i [[educational-robotics|roboty]] (roboty do kodowania i generatywne roboty społeczne) do projektów, aby wspierać [[creativity|twórcze uczenie się]] małych dzieci. Pięć etapów — rozpoznanie potrzeb uczenia się, ułatwianie przez [[teacher-role|nauczyciela]] interakcji dziecko–robot, osadzenie SI w kontekstach, skalibrowanie równowagi automatyzacji i kreatywności oraz ocena wyników — utrzymuje nauczyciela w roli facylitatora prowadzącego dociekanie, pozycjonując PBL jako naturalny nośnik rozwojowo odpowiedniego korzystania z SI w przypadku najmłodszych uczących się.
- **Sprzężenie z grywalizacją:** [[game-based-gamified-robotics-education-review-2026|Przegląd systematyczny]] wykazał, że [[game-based-learning|grywalizacja]] w edukacji robotycznej silnie sprzyjała uczeniu się opartemu na projektach (p = .009).

Jedyna trójpoziomowa [[meta-analysis-systematic-review|meta-analiza]] tego zestawienia łączy 22 badania kontrolowane (66 wielkości efektów, od stycznia 2023 do kwietnia 2026) i szacuje duży efekt dla PBL/PjBL wspieranego przez GenAI: g = 0.819, 95% CI [0.655, 0.983]. Analiza wrażliwości PET-PEESE autorów obniża jednak oszacowanie do g = 0.378, więc liczbę z nagłówka należy czytać jako potencjalnie zawyżoną ([[chen-pbl-pjbl-genai-meta-analysis-2026|Chen i in. 2026]]). Typ narzędzia istotnie moderował efekt (QM = 14.301, p < .001): bezpośrednie użycie ogólnego chatbota dało g = 0.970 wobec g = 0.455 dla systemów wbudowanych w platformy kursowe, wirtualnych pacjentów lub agentów — co sugeruje, że sposób osadzenia narzędzia ma większe znaczenie niż wybór modelu.
- **Kompetencje w zakresie SI i współprojektowanie:** PBL leży u podstaw wielu interwencji w zakresie [[ai-literacy|kompetencji w zakresie SI]] i [[teacher-education|kształcenia nauczycieli]], w których uczący się współtworzą narzędzia lub zasoby SI.
- **Uczniowie jako projektanci agentów na dużą skalę:** [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari i in. (2026)]] zlecili 345 [[undergraduate-education|studentom studiów licencjackich]] na liczącym 700 osób kursie projektowania oprogramowania zbudowanie [[conversational-ai|rozmownego agenta]], który wyjaśnia rówieśnikowi trzy wzorce projektowe — część A to wsparty rusztowaniem samouczek Dialogflow CX, część B to otwarte zadanie projektowe. Otwartość była najczęstszym motywem pozytywnym (22.3%), a niejasne instrukcje przodowały wśród negatywnych (23.7%), a postrzegane uczenie się korelowało z wynikami quizów tylko umiarkowanie (r = 0.161–0.315). Lekcja projektowa dla PBL: artefakty tworzone przez studentów mogą przenosić korzyści właścicielskie odwróconych klas do kontekstów narzędzi SI, ale eksploracyjne dowody bez grupy kontrolnej wspierają twierdzenia o zaangażowaniu, a nie o przyczynowej wyższości.
- **PBL programistyczne wspierane przez agentów SI:** [[spec-driven-development-ai-agents-sdpbl-2026|Tanaka i in. (2026)]] wbudowali Spec-Driven Development z [[agentic-ai|agentami SI]] w zespołowy licencjacki kurs PBL z zakresu oprogramowania, strukturyzując projekty w fazy rozpoznania, planowania, implementacji i przeglądu, połączone z prowadzonymi przez wykładowcę kontrolami zrozumienia.
- **Immersyjne studia VR z wbudowanym agentem nauczającym:** [[ai-ive-pbl-vocational-design-creativity-2026|Jin i in. (2026)]] określają model **AI-IVE-PBL** dla zawodowej [[design-education|edukacji projektowej]], łącząc PBL z wspieranym przez SI immersyjnym środowiskiem wirtualnym (gogle [[virtual-and-augmented-reality|VR]] plus asystent nauczania oparty na [[llm|LLM]]). Zwykłe ograniczenia PBL dla uczących się zawodowo — ograniczony sprzęt, trudne do odtworzenia scenariusze, opóźnione [[scaffolding|rusztowanie]] ze strony nauczyciela — zostają wchłonięte przez immersję i agenta działającego w sesji, a model jest opisany jako pięciofazowa pętla (odkrywanie, wyobrażanie, modelowanie, komunikacja, dopracowanie) z nazwanym aktorem i artefaktem w każdej fazie, napędzana podtrzymywanym dyskursem rozwijającym idee. W 12-tygodniowym quasi-eksperymencie (n = 63) warunek podniósł zdolność projektową i twórczą oraz zwiększył poznawcze i behawioralne [[student-engagement|zaangażowanie]], pozostawiając bez zmian nowość ideacyjną (myślenie innowacyjne) i zaangażowanie afektywne — przypomnienie, że specyficznie projektowa i ideacyjna część wartości projektu nie poruszają się razem.
- **Zaburz plan, aby sprawdzić zrozumienie.** Na 96-godzinnym kursie zarządzania rozwojem oprogramowania kadra wprowadza nieogłoszone wymaganie przy każdym pokazie sprintu, wychodząc z założenia, że zespół, który nie potrafi wchłonąć zwrotu w pozostałych sprintach, nie zrozumiał architektury zbudowanej przez swojego [[agentic-ai|agenta]]. Autorzy nazywają prośbę o zmianę jednym z najskuteczniejszych narzędzi: wygenerowanie działającego systemu jest łatwe, refaktoryzacja wokół nagłej zmiany zakresu już nie. Kontrolę niesie sam rytm sprintów, a nie dodatek po ukończeniu artefaktu, więc zespół spotyka się z nią siedem razy przed obroną końcową ([[fontela-schenone-ai-tools-software-development-management-2026|Fontela i Schenone, 2026]]).

PBL łączy się z [[active-learning|aktywnym uczeniem się]], [[experiential-learning|uczeniem się przez doświadczenie]], [[collaborative-learning|uczeniem się we współpracy]], [[educational-robotics|robotyką edukacyjną]], [[game-based-learning|uczeniem się opartym na grach]], [[computational-thinking|myśleniem obliczeniowym]] i pedagogiką [[higher-ed|szkolnictwa wyższego]]/[[k-12]].

- **PBL wspiera naukę robotyki z SI.** [[educational-robotics-pathways-2026|Badania Pathways]] pokazują, że projektowe programy robotyki+SI pozwalają uczniom szkół średnich uczyć się poprzez zaangażowanie w praktykę z rzeczywistego świata, projektowanie i zabawową ekspresję twórczą.

## PBL na kursach kompetencji w zakresie SI

- **Pomiar PBL na kursach kompetencji w zakresie SI.** Zhu i Kong (2026) opracowali i zwalidowali skalę uczenia się opartego na projektach z SI (AI-PBLS), zakorzenioną w doświadczeniach uczniów szkół średnich i studentów z Hongkongu, i użyli jej, aby pokazać, że postrzegane PBL sprzyja satysfakcji z kursu kompetencji w zakresie SI poprzez pośredniczące mechanizmy wzmocnienia w [[problem-solving|rozwiązywaniu problemów]] z SI i [[ethics|etycznej]] świadomości SI. Skala daje [[research-methods-aied|badaczom]] zwalidowane narzędzie, a ustalenie dotyczące mediacji wzmacnia argument, że PBL jest nośnikiem budującym pewność siebie i rozumowanie etyczne — nie tylko treść — w [[ai-education|edukacji z zakresu SI]].

### PBL z cyfrowym opowiadaniem historii w erze SI

- Uczenie się oparte na projektach w połączeniu z [[storytelling-in-education|cyfrowym opowiadaniem historii]] oferuje pedagogiczną odpowiedź na [[generative-ai|generatywną SI]] w edukacji plastycznej i projektowej. 15-tygodniowe osadzone studium przypadku z 426 studentami wdrożyło ramy PBL-DS, w których cyfrowe opowiadanie historii służyło jako główna metodologia przekładania lokalnego dziedzictwa kulturowego na rezonujące emocjonalnie, [[multimodal|multimodalne]] narracje, rozwijając zdolności twórcze, których SI nie posiada.

## Implikacje dla praktyki
**Dla prowadzących**

- Napisz ramy zadania przed wyborem narzędzia. Otwartość była najczęstszym motywem pozytywnym (22.3%), a niejasne instrukcje najczęstszym negatywnym (23.7%), więc to niejednoznaczność jest miejscem, w którym PBL z SI naprawdę zawodzi.
- Oceniaj uczenie się osobno od satysfakcji. Postrzegane uczenie się korelowało z wynikami quizów tylko na poziomie r = 0.161-0.315, więc zadowolona grupa nie jest zmierzonym wynikiem.
- Rozważ ogólnego chatbota przed dedykowaną platformą. Ogólny chatbot używany bezpośrednio dał wyższy wynik łączny (g = 0.970) niż systemy dostosowane do platform kursowych, wirtualnych pacjentów lub agentów (g = 0.455).
- Traktuj g = 0.819 jako górną granicę. Korekta PET-PEESE je obniża, a 22 badania z 66 wielkościami efektów to wąska podstawa dla twierdzenia projektowego.

**Dla twórców oprogramowania**

- Ustalenie o moderacji jest ostrzeżeniem produktowym: wbudowanie chatbota w dedykowane środowisko zbiegło się z *mniejszym* efektem łącznym. Sprawdź, czy dostosowanie dodaje wartość edukacyjną, a nie tylko zakładaną wygodę.
- Jeśli dostarczasz moduł PBL, to warstwa instrukcji jest funkcją, która zarabia na wynik, a nie model.

## Częste nieporozumienia

- **„Efekt PBL jest duży, więc PBL z SI jest niezawodnie duży."** Jedyna trójpoziomowa meta-analiza tego zestawienia łączy **22 badania kontrolowane (66 wielkości efektów)** i szacuje duży efekt, **g = 0.819, 95% CI [0.655, 0.983]** — ale korekta PET-PEESE go obniża, a oszacowanie opisuje połączone badania, a nie projekt w ogólności.
- **„Dostosowanie narzędzia poprawia wynik."** Typ narzędzia istotnie moderował efekt (**QM = 14.301, p < .001**), a kierunek jest kontrintuicyjny: **ogólny chatbot używany bezpośrednio dał wyższy wynik łączny (g = 0.970)** niż systemy **dostosowane do platform kursowych, wirtualnych pacjentów lub agentów (g = 0.455)**. Samo narzędzie przebiło narzędzie inżynieryjnie dopracowane, co przemawia przeciwko zakładaniu, że celowo budowane produkty są lepszym zakupem.
- **„Uczniowie uznają otwartość za najtrudniejszą część."** W danych o postrzeganiu przez uczniów **otwartość była najczęstszym motywem pozytywnym (22.3%)**, podczas gdy **niejasne instrukcje przodowały wśród negatywnych (23.7%)**. Uczniowie przyjęli wolność z zadowoleniem, a sprzeciwiali się niejednoznaczności — rozróżnienie istotne, bo poprawka jest inna: jaśniejsze ramy zadania, a nie mniej otwarta praca.
- **„Uczniowie, którym się podobało, nauczyli się więcej."** Postrzegane uczenie się korelowało z wynikami quizów tylko **umiarkowanie (r = 0.161-0.315)**. Satysfakcja i zmierzone uczenie się są tu słabo powiązane, więc pozytywna ocena PBL sama w sobie nie jest dowodem, że cele uczenia się zostały osiągnięte.
