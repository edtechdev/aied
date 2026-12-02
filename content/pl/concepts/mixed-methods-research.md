---
title: Badania metodami mieszanymi (Mixed-Methods Research)
type: concept
research_method: [survey]
confidence: high
methods: [mixed-methods-research, qualitative-research, quantitative-research, research-methods-aied]
connected_concepts: [research-methods-aied, qualitative-research, quantitative-research, educational-measurement, learning-gains, theory-development-aied, ai-ed-evaluation, student-experience]
connected_articles: [genai-over-reliance-learning-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, same-ai-different-pathways, genai-feedback-design-multisite-experiment, hazra-safetutors-pedagogical-safety-2026, becker-chatgpt-typology-physics-2026, edtech-privacy-deferral-2026, bluesky-aied-discourse-social-media-analysis-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
translation_of: concepts/mixed-methods-research
source_updated: "2026-11-30T08:22:50-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
contributors: [editor]
created: "2026-12-01T22:48:40-05:00"
updated: "2026-12-01T22:48:40-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Badania metodami mieszanymi** — projektowanie i praktyka świadomego łączenia wątków [[quantitative-research|ilościowych]] i [[qualitative-research|jakościowych]] w ramach jednego badania tak, aby ich mocne strony się uzupełniały, a słabe wzajemnie równoważyły. W [[ai-education|edukacji o SI]] projekty metodami mieszanymi są szeroko stosowane, ponieważ efekty SI są jednocześnie mierzalne ([[learning-gains|przyrosty uczenia się]], [[student-engagement|zaangażowanie]]) i nasycone znaczeniem (zaufanie, [[agency|sprawczość]], tożsamość) — a ani ankieta, ani wywiad samodzielnie nie uchwyci obu tych aspektów.

## Pytania do rozważenia

- Załóżmy, że ankieta pokazuje, iż studenci deklarują wysoką satysfakcję z narzędzia SI, ale wyniki testów się nie poprawiają. Która liczba jest „właściwa”? Łączenie wątków ilościowych i jakościowych pozwala każdemu z nich wyjaśnić drugi. Jak wywiad mógłby wyjaśnić to, czego same liczby nie potrafią?
- Częsty pogląd mówi, że liczby są obiektywne, a wywiady anegdotyczne, więc dowody ilościowe są lepsze. Oba należy raczej traktować jako komplementarne: szerokość i precyzję dają liczby, głębię i znaczenie — słowa. Kiedy liczba bez kontekstu wprowadza w błąd bardziej niż wywiad?
- Jeden wzorzec projektowy (sekwencyjny wyjaśniający) najpierw zbiera dane ilościowe, a potem używa wywiadów do wyjaśnienia zaskakujących wyników. Czy potrafisz wskazać wynik edukacyjny, który był zagadkowy liczbowo, dopóki relacje jakościowe nie ujawniły mechanizmu?
- Triangulacja to podstawowa wartość: gdy niezależne wątki zbiegają się, pewność rośnie, a gdy się rozchodzą, sama rozbieżność jest informacyjna. Czy zdarzyło ci się, że dwa źródła dowodów w tej samej sprawie przeczyły sobie — i czego się z tego konfliktu dowiedziałeś?
- Metody mieszane mogą jednocześnie uchwycić efekty (jak duży przyrost uczenia się) i znaczenie (zaufanie, tożsamość, sprawczość) — rzeczy, których żadna pojedyncza ankieta ani wywiad nie uchwyci samodzielnie. Gdybyś badał, czy narzędzie SI pomaga studentom, jakie pytania ilościowe i jakościowe byś połączył i w jakiej kolejności?

## Wprowadzenie

Projekty metodami mieszanymi integrują szerokość, precyzję i siłę przyczynową metod ilościowych z głębią, kontekstem i znaczeniem metod jakościowych. Propozycja wartości to **triangulacja**: gdy niezależne wątki zbiegają się w tym samym wniosku, pewność rośnie; gdy się rozchodzą, sama rozbieżność jest informacyjna.

Spośród 394 badań nad [[generative-ai|generatywną SI]] w szkolnictwie wyższym 213 (54%) wykorzystywało metody mieszane, 109 (28%) projekty ilościowe, a 72 (18%) jakościowe — to najczęstszy wybór w tej dziedzinie ([[mapping-genai-higher-ed-scoping-review|Lin i in. (2026)]]).

## Typowe wzorce projektowe

- **Sekwencyjny wyjaśniający (QUAN → qual).** Najpierw zbiera się dane ilościowe, a potem dane jakościowe wyjaśniają lub kontekstualizują zaskakujące albo istotne ustalenia ilościowe. [[genai-over-reliance-learning-2026|Badanie metodami mieszanymi nad generatywną SI i trwałym uczeniem się]] łączy ankiety w trzech falach z wywiadami z edukatorami, aby wyjaśnić ilościowy wzorzec przejścia od wspomagania do nadmiernego polegania.
- **Sekwencyjny eksploracyjny (QUAL → quan).** Praca jakościowa buduje teorię, generuje hipotezy lub informuje o projekcie narzędzia, które następnie testuje się ilościowo. [[becker-chatgpt-typology-physics-2026|Jakościowa typologia adaptacji ChatGPT]] daje kategorie, które mogą informować późniejszy projekt ankiety.
- **Eksploracyjny sekwencyjny z niezmiennością pomiaru.** [[trust-calibration-genai-collaborative-regulation-2026|Bu i Li (2026)]] kodują wywiady, aby zidentyfikować cztery wymiary modelu, budują z nich narzędzie złożone z 22 pozycji, a następnie testują niezmienność konfiguracyjną, metryczną i skalarną ze względu na płeć i obszar dyscyplinarny na próbie analitycznej liczącej 642 osoby. Projekt pokazuje wątek jakościowy zasilający [[self-report-measures|narzędzie ankietowe]] oraz test niezmienności potwierdzający, że konstrukty zachowują się tak samo w różnych grupach.
- **Zbieżny/równoległy.** Wątki ilościowe i jakościowe biegną jednocześnie i są integrowane na etapie analizy. [[t2i-competence-paradox-2026|Badanie paradoksu kompetencji]] wykorzystuje równolegle grupy fokusowe z instruktorami, ankietę studencką i wywiady uzupełniające; [[fouad-bentley-trust-utility-gap-physics-2026|badanie luki między zaufaniem a użytecznością]] łączy dowody ankietowe i wywiadowe na temat adaptacji SI przez studentów fizyki.
- **Wygenerowany maszynowo wątek ilościowy.** [[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang i in. (2026)]] wygenerowali ilościowy wątek BREQ z transkrypcji wywiadów uczestników w projekcie zbieżnym — ścieżka integracji, która nie opiera się wyłącznie na pracy ludzkiej. Korelacje LLM–człowiek wahały się od średnich do wysokich (ρ = .5 do .73), RMSE na poziomie pozycji, osoby i testu kwantyfikowały odległość od odpowiedzi ludzkich, a pozycje sformułowane negatywnie 6, 7 i 11 wyznaczyły najwyraźniejszą korzyść z triangulacji, wskazując, gdzie dowody z wywiadu i ankiety się rozchodzą.

## Jak metody mieszane pojawiają się w badaniach

- **Wyjaśnianie mechanizmów.** [[same-ai-different-pathways|Shen (2026)]] łączy wątki, aby rozłożyć mechanizmy uczenia się zapośredniczonego przez SI w kontekstach różnych dyscyplin i instytucji, gdzie same różnice ilościowe byłyby nieprzejrzyste.
- **Uzupełnianie danych o wynikach danymi o doświadczeniu.** [[hazra-safetutors-pedagogical-safety-2026|Bezpieczeństwo korepetytorów SI]] łączy ilościowe wskaźniki szkody z jakościowymi relacjami o szkodzie [[pedagogy|pedagogicznej]]; [[t2i-competence-paradox-2026|Liu i in., 2026]] łączy ilościowe wyniki ankiety z jakościowymi relacjami o negocjowaniu tożsamości.
- **Integracja bez łączenia prób.** [[wang-reflective-ai-use-engagement-programming-2026|Wang i Zhao (2026)]] koordynują ankietę (N = 131), ręczne kodowanie 66 tekstów krytycznego zaangażowania oraz logi programistyczne (N = 1 423), które pochodzą z różnych prób i nigdy nie są łączone; gałęzi śladów niezależnych od SI przypisują rolę testu granicznego, a nie potwierdzającego — każdy wątek dostaje odrębne zadanie inferencyjne, zamiast być raportowanym obok siebie.
- **Projektowanie i ewaluacja.** [[genai-feedback-design-multisite-experiment|Wieloośrodkowy eksperyment nad projektowaniem informacji zwrotnej generowanej przez SI]] łączy eksperymentalny pomiar wyników z jakościową informacją zwrotną od uczących się, integrując ilościowe szacowanie efektu ze wskazówkami projektowymi.
- **Dowody procesu wewnątrz dużego eksperymentu.** [[mata-sustaining-ai-enabled-student-support-2026|Mata i in. (2026)]] łączą obserwację systemu i rozmowy z administracją z czteroletnią randomizowaną ewaluacją obejmującą 8 708 studentów w ośmiu semestrach, wystarczająco mocną, by wykryć efekty rzędu 0.05 odchylenia standardowego, dzięki czemu to samo badanie wyjaśnia warunki organizacyjne, które utrzymały program [[conversational-ai|chatbota]], i raportuje wyniki zerowe o wąskich granicach dla GPA i utrzymania się na studiach.
- Wątek może też stracić porównanie, dla którego go zebrano. W dopasowanej ankiecie na trzech kampusach 34 pracowników i 234 lub 235 studentów odpowiedziało na dziesięć równoległych pozycji, a tekst swobodny od 33 pracowników i 121 studentów połączono następnie w jedną analizę tematyczną. Oceny można było porównać według roli; relacji nie. Rozbieżność między nimi — pracownicy oceniali detektory wyżej niż studenci, a tekst swobodny żadnej z ról ich nie popierał — pozostała nieinterpretowalna. Integracja wymaga, aby [[qualitative-research|wątek jakościowy]] niósł zmienną grupującą, którą porównuje wątek ilościowy ([[roe-genai-future-feedback-student-staff-perspectives-2024|Roe i in., 2024]]).

- **Triangulacja zjawiska politycznego.** Badanie odraczania prywatności studentów w EdTech łączy dwanaście wywiadów częściowo ustrukturyzowanych z audytem dokumentów 48 platform, ocenionym przez dwóch koderów pod kątem zgodności między oceniającymi (średnie κ Cohena = 0.781), wykorzystując wywiady do wyjaśnienia, dlaczego prywatność jest odkładana, a audyt do pokazania wzorca ujawnień, który odroczenie wytwarza — projekt zbieżny, w którym żaden wątek sam nie mógłby uzasadnić twierdzenia ([[edtech-privacy-deferral-2026|Nair i Greenstadt, 2026]]).

## Mocne strony i ograniczenia

- **Mocne strony:** triangulacja zwiększa pewność; ilościowa szerokość plus jakościowa głębia; możliwość wyjaśnienia nieoczekiwanych wyników i połączenia mechanizmu z wielkością efektu; dają jednocześnie efekty i znaczenie; dobrze pasują do złożonych, kontekstowych zjawisk SI w edukacji.
- **Ograniczenia:** metody mieszane są złożone, kosztowne czasowo i wymagające metodologicznie; integracja może być powierzchowna, jeśli wątki są tylko raportowane obok siebie, a nie rzeczywiście łączone; dziedziczą słabości każdego z wątków (np. stronniczość samoopisu w ankietach, zależność od badacza w wywiadach); wymagają biegłości w obu tradycjach metodologicznych.
- **Ograniczenie klastrowania, które ogranicza wnioskowanie.** [[human-ai-collaboration-academic-writing-2026|Alshehri i in. (2026)]] przydzielają dwie całe klasy (n = 31, n = 22), więc przy zaledwie dwóch klastrach raportowane testy t ignorują zagnieżdżenie wewnątrzklasowe, a modele wielopoziomowe nie są estymowalne, co czyni testy istotności optymistycznymi względem tego, co projekt może uzasadnić.
- **Wybór narzędzia może odwrócić wątek obliczeniowy.** VADER i dostrojony RoBERTa przypisały przeciwną walencję temu samemu postowi (0.9413 silnie pozytywna według VADER, −0.9209 według RoBERTa), więc ilościowy odczyt korpusu może zależeć od tego, który klasyfikator zostanie użyty ([[bluesky-aied-discourse-social-media-analysis-2026|Geraili Meykola i in., 2026]]).

## Relacja do szerszego krajobrazu metodologicznego

Metody mieszane lokują się między tradycją [[quantitative-research|ilościową]] a [[qualitative-research|jakościową]], czerpiąc z mocnych stron każdej z nich i dodając dyscyplinę projektową świadomej integracji. To metodologiczna odpowiedź na rozpoznanie, że zjawiska SI w edukacji są jednocześnie efektywne i nasycone znaczeniem — oraz że dziedzina rozwija się najszybciej, gdy szerokość i głębia są łączone (zob. [[research-methods-aied|metody badań]]). Wiąże się z [[educational-measurement|pomiarem edukacyjnym]] (narzędzia ilościowe), [[theory-development-aied|rozwijaniem teorii]] (jakościowe budowanie teorii) oraz [[ai-ed-evaluation|ewaluacją SI w edukacji]] (integracja dowodów o wynikach i doświadczeniu).

## Częste błędne wyobrażenia

- **„Metody mieszane to niszowy wybór w badaniach nad SI w edukacji.”** Wśród **394 badań nad generatywną SI w szkolnictwie wyższym** metody mieszane były **najczęstszym projektem badawczym (213 badań, 54%)**, przed ilościowymi (109, 28%) i jakościowymi (72, 18%). Dominujący projekt w tej dziedzinie nie jest tym, który zakładają jej debaty metodologiczne.
- **„Dowody obserwacyjne i wywiadowe mogą uzasadnić twierdzenie o systemie.”** Połączenie obserwacji systemu i rozmów z [[administrator|administratorami]] z **czteroletnią randomizowaną ewaluacją obejmującą 8 708 studentów w ośmiu semestrach**, wystarczająco mocną, by wykryć efekty rzędu **0.05 odchylenia standardowego**, pokazuje, czego wątek jakościowy nie potrafi sam: niezawodnie wykryć mały efekt. Mieszanie metod nie jest sposobem na przenoszenie mocy między wątkami.
- **„Triangulacja oznacza, że dwie słabe metody dają mocne twierdzenie.”** Wartość połączenia polega na tym, że każdy wątek odpowiada na inne pytanie. Projekt, który prowadzi oba i raportuje ustalenie jakościowe jako potwierdzenie ilościowego, nie przeprowadził triangulacji — powtórzył to samo.
- **Zbieżność może być regułą dopuszczania, a nie narracją.** [[liu-auditable-assessment-preservice-2026|Liu (2026)]] zaliczała priorytet przeprojektowania tylko wtedy, gdy pojawił się w co najmniej dwóch z pięciu niezależnych źródeł i w jednym źródle dotyczącym wdrożenia, więc sama percepcja nie mogła go promować.
