---
title: Platforma edtech (Edtech Platform)
translation_of: concepts/edtech-platform
source_updated: "2026-12-04T14:25:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
type: concept
connected_resources: [lesson-md, liascript, onmicro-ai, teacher-dev]
connected_faqs: [designing-educational-ai-software]
foundations: [ai-education]
pedagogy: [online-teaching-and-learning]
technology: [adaptive-learning, generative-ai, llm, personalized-learning, edtech-platform]
ethics: [equity-in-ai-education]
level: [k 12, higher ed]
confidence: high
connected_concepts: [personalized-learning, adaptive-learning, intelligent-tutoring, learning-analytics, student-modeling, knowledge-tracing, automated-assessment, formative-assessment, generative-ai, llm, open-source, ai-literacy, student-experience, teacher-role, k-12, higher-ed, equity-in-ai-education, privacy, governance, culturally-relevant-pedagogy, stem-education, educational-technology-developers]
connected_articles: [typology-generative-ai-tools-education-2026, making-ai-tutoring-productive-mastery-math-2026, one-click-away-khanmigo-two-year-school-experiment-2026, access-not-enough-ai-tutoring-2026, oatutor-open-source-adaptive-tutor-2023, mooc-to-maic, ai-lms-middle-school-longitudinal, moreno-guaicha-ai-lms-systematic-review-2026, taklif-ai-interest-based-personalized-assignments, edusim-llm-robotic-simulation-education-2026, teachy-mini-generative-social-robot-higher-ed-2026, hypergamification-game-engine-lms, edtech-design-time-generative-ui, lata-ferpa-compliant-local-llm-autograder, vismatic-secure-sandbox-cs-education, learnmate2-llm-adaptive-learning, privacy-aware-classroom-incident-recognition-2026, raza-farooq-aied-review-2020-2025, credentials-carry-evidence-ai-agents-2026, breideband-community-builder-cobi-2026, xai-teachers-trust-edtech-recommendations-2026, edtech-privacy-deferral-2026, synthetic-educational-data-structural-fidelity-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T19:02:18-05:00"
updated: "2026-12-10T22:16:37-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Platforma edtech** — systemy cyfrowe, systemy zarządzania uczeniem się (LMS), systemy korepetytorskie i środowiska [[online-teaching-and-learning|uczenia się online]], za pośrednictwem których SI dociera do uczniów i edukatorów. W [[ai-education|SI w edukacji]] platforma jest *warstwą infrastruktury*, która rozstrzyga, czy jakaś zdolność SI w ogóle dotrze do uczniów, jak jest wdrażana (otwarta czy własnościowa, zintegrowana czy samodzielna) oraz kto może uzyskać do niej dostęp, dostosować ją i ocenić. Badania analizują platformy z wielu perspektyw: ich projektu, ograniczeń adopcji i zaangażowania, ładu instytucjonalnego oraz implikacji równościowych.([[access-not-enough-ai-tutoring-2026|Robinson i wsp., 2026]]) ([[oatutor-open-source-adaptive-tutor-2023|Pardos i wsp., 2023]])

## Pytania do rozważenia

- Pomyśl o ostatnim narzędziu do korepetycji lub informacji zwrotnej z SI, z którym się zetknąłeś. A teraz pomyśl, gdzie ono faktycznie „mieszkało" — w LMS, platformie lub aplikacji, która je pakowała. Czy ten pojemnik wydaje się neutralnym nośnikiem dostawy, czy raczej jego wybory projektowe (otwarty czy własnościowy, zintegrowany czy samodzielny, chmurowy czy lokalny) mogły zmienić to, co mogłeś z nim zrobić?
- Jedno z badań wykazało, że niemal połowa uczniów nigdy nie skorzystała z dobrze zaprojektowanej platformy korepetycji z SI, a intensywni użytkownicy skłaniali się ku uczniom osiągającym wyższe wyniki. Jeśli narzędzie jest skuteczne „w zasadzie", ale uczniowie z niego nie korzystają, czy prawdziwym problemem jest zdolność, czy platforma? Co to oznaczałoby dla sposobu, w jaki oceniasz edtech?
- Własnościowe platformy SI mogą zamykać badaczy w garści zamkniętych systemów, podczas gdy otwarte platformy, takie jak OATutor, pozwalają każdemu zrobić fork, eksperymentować i publikować. Co może zostać utracone — dla badań, równości i autonomii instytucji — gdy edukacja o SI jest dostarczana przez zamknięte, nieprzejrzyste platformy?
- Jak bardzo model biznesowy platformy — kto płaci, kto jest właścicielem danych, co jest optymalizowane — kształtuje uczenie się, które faktycznie na niej zachodzi? Gdzie szukałbyś dowodów tego wpływu?
- Niektóre nowe platformy „natywne dla SI" zastępują model MOOC z jednym wideo dla wielu studentów [[agentic-ai|wieloagentową]] klasą zbudowaną wokół każdego uczącego się. Zanim przeczytasz dalej: czego obawiałbyś się utracić, gdy nauczanie staje się jeden do jednego z agentami, a nie jeden do wielu z nauczycielami?

## Wprowadzenie

Platforma leży między modelem lub zdolnością SI a uczącym się. Jest pojemnikiem, który pakuje korepetycje, ocenianie, informację zwrotną i administrację w coś używalnego — i, co krytyczne, kształtuje wyniki uczenia się przez swoje wybory projektowe, dostępność i leżący u podstaw model biznesowy. Koncepcja obejmuje systemy zarządzania uczeniem się, takie jak Moodle, wielkoskalowe platformy online, takie jak MOOC-i, dedykowane systemy [[intelligent-tutoring|inteligentnego tutoringu]] oraz wyłaniające się agentowe lub natywne dla SI platformy kursów. Nazwanie pojemnika nie jest tym samym co nazwanie jego autorów: platforma to wdrożony system, podczas gdy interesariuszem decydującym o tym, co robi, są [[educational-technology-developers|twórcy technologii edukacyjnych]] — co ma tu znaczenie, ponieważ opisane niżej ustalenia dotyczące adopcji, skrzywienia równościowego i zamówień publicznych są zazwyczaj konsekwencjami wyborów projektowych podjętych, zanim platforma w ogóle trafiła do klasy.

## Co platforma robi w SI w edukacji

Platformy w SI w edukacji pełnią kilka odrębnych funkcji:

- **Dostarczają nauczanie i korepetycje** — są pojemnikiem dla [[intelligent-tutoring|tutoringu z SI]] i systemów [[intelligent-tutoring|inteligentnego tutoringu]], od korepetytorów osadzonych w LMS po samodzielne adaptacyjne platformy korepetycyjne.
- **Zarządzają środowiskiem uczenia się** — organizacja kursu, zapisy, śledzenie postępów i administracja, które zapewniają tradycyjne platformy LMS.
- **Hostują ocenianie i informację zwrotną** — miejsce, w którym działają [[automated-assessment|automatyczne ocenianie]], [[formative-assessment|ocenianie kształtujące]] i [[feedback|pętle informacji zwrotnej]].
- **Zbierają i analizują dane o uczeniu się** — substrat dla [[learning-analytics|analityki uczenia się]] i [[student-modeling|modelowania ucznia]].
- **Regulują dostęp i wdrożenie** — decyzje o [[open-source|otwartoźródłowości]] vs. własnościowości, lokalności vs. chmurze oraz o tym, które instytucje i uczniowie mogą z platformy korzystać.

## Kluczowe ustalenia z badań

### Przyjęcie, a nie zdolność, jest często wiążącym ograniczeniem

Platforma może być skuteczna w zasadzie, a jednak zawieść w praktyce, jeśli uczący się z niej nie korzystają. Dwa [[rct|RCT]] dotyczące platformy korepetycji w zakresie [[ai-literacy|kompetencji w zakresie SI]] (czytania) wykazały, że **niemal połowa uczniów z grupy kontrolnej nigdy nie użyła platformy**, a użytkownicy spędzali na niej średnio tylko 2–5 minut tygodniowo — znacznie poniżej dawki potrzebnej do przyrostu w czytaniu. Stacjonarny tutor zaangażowania istotnie podniósł użytkowanie i zaangażowanie, ale nadal nie przyniósł przyrostu osiągnięć, a użytkownicy platformy skłaniali się ku uczniom osiągającym wyższe wyniki, co rodzi obawy o równość.([[access-not-enough-ai-tutoring-2026|Robinson i wsp., 2026]])

Kolejność ma znaczenie tak samo jak zdolność: przegląd ponad 100 badań nad SI w edukacji (2020–2025) umieszcza platformy end-to-end na szczycie stosu adopcji, argumentując, że instytucje powinny najpierw rozstrzygnąć kwestie oceniania kształtującego, zdolności przywódczych i wspólnych norm, a dopiero potem kupować platformy, które je skalują ([[raza-farooq-aied-review-2020-2025|Raza i Farooq (2025)]]).

Luka jest na poziomie wiadomości, nie logowań: w dwuletnim klastrowym RCT 96% uczniów wypróbowało Khanmigo, ale mediana uczniów pisała do niego tylko w 17% sesji, w których popełnili błąd, a około 14.5% wiadomości zawierało prawdziwe pytanie matematyczne lub krok rozumowania — przy koszcie \$15 na ucznia rocznie ([[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos i Low, 2026]]).

Wiążącym ograniczeniem jest to, gdzie SI siedzi wewnątrz platformy: w próbie w gimnazjum z 6000 uczniów zmierzony efekt pochodził ze ustrukturyzowanych punktów styku w środowisku ćwiczeń — 2.0 użyć „pomóż mi zacząć", 2.3 przejść po błędzie i 3.2 wyjaśnień kroków na ucznia osiągającego mistrzostwo — podczas gdy sam dostęp do SI dodawał niewiele ([[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos i wsp. (2026)]]).

### Jakie narzędzia edukatorzy deklarują, że używają, i co bramkuje dostęp

Rzadki spis wyborów platform deklarowanych przez edukatorów pochodzi z typologii z 2026 r., zbudowanej na podstawie 211 edukatorów z dziewięciu krajów. Narzędzia, które docierają do klas, są w nieproporcjonalnym stopniu tymi z darmowym planem, ponieważ publicznie dostępna wersja bezpłatna była kryterium włączenia, a najczęściej nominowane pozycje to asystenci ogólnego przeznaczenia i generatory mediów, a nie platformy zbudowane celowo. Około połowa z pięćdziesięciu wymienionych narzędzi tworzy obrazy, dźwięk, wideo lub slajdy, podczas gdy asystenci ugruntowani w dokumentach (NotebookLM, Elicit, SciSpace, Humata, Research Rabbit) tworzą najbardziej spójny klaster w kategorii badawczej. Dedykowane systemy [[intelligent-tutoring|tutoringu]] pojawiają się jako mała, [[discipline-specific-aied|specyficzna dla przedmiotu]] grupa, a nie centrum deklarowanego użycia — co ramuje opisany wyżej problem adopcji w szerszym otoczeniu, w którym platforma konkuruje o uwagę z narzędziami ogólnego przeznaczenia, które uczniowie i wykładowcy już mają otwarte.([[typology-generative-ai-tools-education-2026|Bower i wsp., 2026]])

### Model platformy ma znaczenie: otwarta vs. własnościowa

- **Platformy własnościowe** tworzą bariery dla badań: badacze, którzy chcą replikować lub rozszerzać eksperymenty z zakresu [[adaptive-learning|uczenia adaptacyjnego]], są często zamknięci w niewielkiej liczbie zamkniętych platform.
- **Otwarte platformy** obniżają tę barierę. **OATutor** to pierwszy otwartoźródłowy adaptacyjny system korepetycyjny zbudowany na zasadach ITS — baza kodu na licencji MIT z biblioteką treści algebraicznych na licencji Creative Commons, estymacją mistrzostwa przez [[knowledge-tracing|śledzenie wiedzy]] i wbudowanym testowaniem A/B — pozwalając badaczom robić fork, eksperymentować i publikować pełny system end-to-end.([[oatutor-open-source-adaptive-tutor-2023|Pardos i wsp., 2023]])
- **Przejrzystość jest ulokowana na początku.** W tym samym audycie 48 polityk platformowych zbieranie danych i udostępnianie ich stronom trzecim były ujawniane stosunkowo dobrze, podczas gdy ujawnianie i rozliczalność specyficzne dla SI pozostawały w tyle, a 16 z 48 platform (33%) nie podało żadnego istotnego ujawnienia o SI mimo widocznych funkcji SI ([[edtech-privacy-deferral-2026|Nair i Greenstadt, 2026]]).

- **Otwartość objawia się jako adopcja, nie tylko jako wygoda badawcza.** W 43 badaniach nad SI w systemach zarządzania uczeniem się Moodle gościł 44,4% wdrożeń, co autorzy przypisują jego API REST i wsparciu LTI; Canvas i Blackboard wchodziły głównie przez korporacyjne API analityczne ([[moreno-guaicha-ai-lms-systematic-review-2026|Moreno-Guaicha i wsp., 2026]]).

- **API LMS ogranicza to, co może ocenić platforma zintegrowana z grą.** Pilotaż hipergrywalizacji, który generował grywalny świat z treści Blackboard, nie mógł renderować pytań wielokrotnego wyboru ani otwartych, ponieważ tokeny w zakresie ucznia nie zwracały treści pytań, a żaden endpoint nie istniał do publikowania odpowiedzi w czasie działania ([[hypergamification-game-engine-lms|Yusubov i wsp., 2026]]).

Platforma może regulować, kiedy i gdzie odbywa się oceniana praca, a nie tylko to, co ocenia: saval.app jest celowo wyłącznie klasowy, a wykładowca uruchamia kod quizu specyficzny dla sesji podczas zaplanowanego tutorialu. Dzięki zapobieganiu kopiowania i wklejania oraz ścieżkom audytu, które można odpytać po każdej sesji, kwestia uczciwości jest usuwana przez kopertę dostawy, a nie rozstrzygana przez detektor ([[durrani-gamified-pbl-unesco-assessment-2026|Durrani, 2026]]).

- **Izolacja i koszt są zmiennymi projektowymi platformy.** VISMATIC łączy bezrootowe kontenery — które, w odróżnieniu od JupyterHub, zapobiegają ruchowi bocznemu i kompromitacji hosta — z telemetrią procesów na poziomie API, obsługując 19 uczniów i 1880 zalogowanych zdarzeń na jednym węźle Raspberry Pi 5 o wydajności szacowanej na 10 do 20 ([[vismatic-secure-sandbox-cs-education|Arroyo i wsp. (2026)]]).

### Platformy natywne dla SI przekształcają edukację online

Sam paradygmat platformy ewoluuje. **MAIC** (Massive AI-empowered Course) zastępuje model MOOC „jedno wideo dla N studentów" klasą wieloagentową napędzaną przez [[llm|LLM]] — „N agentów dla 1 studenta" — wykorzystując wyspecjalizowanych agentów [[teacher-role|Nauczyciela]], Asystenta, Kolegi z klasy i Analityka do dostarczania spersonalizowanego, adaptacyjnego uczenia się na skalę. Redukuje to tworzenie kursu z około \$25K/60 godzin do poniżej \$2/30 minut.([[mooc-to-maic|Yu i wsp., 2024]]) Podobnie projekty LMS zintegrowanych z SI proponują wyjście poza platformy wyłącznie przepływowe w stronę wsparcia dydaktycznego w czasie rzeczywistym z SI ograniczoną przez polityki (bounded), kształtującymi podpowiedziami, powtórkami w odstępach i [[visualization|pulpitami]] dla nauczycieli.([[ai-lms-middle-school-longitudinal|Etchie i wsp., 2026]]) Na drugim końcu spektrum wdrożeń SI osadzona w klasie musi udowodnić wykonalność w żywych środowiskach fizycznych. Community Builder ([[breideband-community-builder-cobi-2026|CoBi]]) — platforma obejmująca całą klasę, która wykorzystuje [[speech-and-voice-technologies|rozpoznawanie mowy]] i rozumienie języka do wizualizacji dyskursu współpracy w małych grupach — została z powodzeniem wdrożona w hałaśliwych klasach gimnazjalnych przy użyciu powszechnie dostępnych mikrofonów i skalowalnego potoku chmurowego, pokazując, że infrastruktura mowy w czasie rzeczywistym może działać w autentycznych warunkach [[k-12]], nawet gdy niezgodności interfejsów (widoki nauczyciela i ucznia różniące się co do tego, czy informacja zwrotna dotyczyła grupy, czy całej klasy) tworzyły tarcia we wdrożeniu.

### Funkcje platform oparte na zainteresowaniach i świadome kontekstu

Platformy mogą personalizować poza danymi o wynikach. **Taklif.AI** to platforma napędzana LLM, która generuje zadania na studia na podstawie **pozaszkolnych zainteresowań i kontekstów kulturowych** studentów, zgodnie z [[culturally-relevant-pedagogy|pedagogiką uwzględniającą kontekst kulturowy]] i odchodząc od zadań „jeden rozmiar dla wszystkich" w stronę zaangażowania napędzanego zainteresowaniami.([[taklif-ai-interest-based-personalized-assignments|Kurdya i wsp., 2026]])

### Warstwy zbudowane celowo ponad modelami ogólnymi

Wkładem platformy jest często struktura, której brakuje modelowi ogólnemu. [[learnmate2-llm-adaptive-learning|LearnMate^2]] opakowuje LLM w planowanie nauki, pomoc w kontekście i działania reagujące na wyniki, a w porównaniu z 16 uczestnikami pokonał Khan Academy w parze z Gemini 2.5 Pro w obu quizach (M = 13.375 vs 10.875, p = .0126; 7.875 vs 5.875, p = .0012). [[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]] tłumaczy instrukcje w języku naturalnym na zachowanie robota CoppeliaSim dla początkujących, odnosząc sukces w 100% zadań prostych, ale 88.9% zadań złożonych w 108 przypadkach.

## Implikacje dla projektowania i badań

1. **Projektuj pod kątem przyjęcia, nie tylko zdolności.** Skuteczność platformy zależy od tego, czy uczący się faktycznie się w nią angażują; struktury wsparcia, onboarding i harmonogram mają znaczenie tak samo jak sama SI.([[access-not-enough-ai-tutoring-2026|Robinson i wsp., 2026]])
2. **Traktuj strukturę platformy jako dźwignię równości.** To, kto korzysta z platformy, zależy od dostępu, infrastruktury i ograniczeń zaangażowania — projekt platformy trzeba badać przez pryzmat [[equity-in-ai-education|równości]].([[access-not-enough-ai-tutoring-2026|Robinson i wsp., 2026]])
3. **Preferuj otwarte, replikowalne platformy w badaniach.** Otwartoźródłowe platformy, takie jak OATutor, umożliwiają powtarzalne badania nad uczeniem adaptacyjnym i wspólną bazę dowodową.([[oatutor-open-source-adaptive-tutor-2023|Pardos i wsp., 2023]])
4. **Projektuj platformy natywne dla SI z ładem i ograniczeniami.** Architektura stawiająca prywatność na pierwszym miejscu, minimalizacja danych, audytowalne logi i dostęp oparty na rolach są krytyczne, gdy platformy stają się zintegrowane z SI — co łączy się z kwestiami [[privacy|prywatności]] i [[governance|ładu]].([[ai-lms-middle-school-longitudinal|Etchie i wsp., 2026]])
Prywatność można wbudować w potok, a nie w politykę: detektor incydentów klasowych wytrenowany na anonimizowanych trajektoriach pozy trzyma sygnały twarzy i wyglądu nieletnich poza systemem, choć każda metoda traciła dokładność przy transferze zero-shot do realnych klas, gdzie najlepsza dokładność proponowanego modelu wynosiła 63.41% ([[privacy-aware-classroom-incident-recognition-2026|Parmar i wsp. (2026)]]).
5. **Wyjaśniaj rekomendacje językiem domeny nauczyciela.** Funkcje SI platformy zdobywają zaufanie i akceptację, gdy ich wyjaśnienia są zrozumiałe i pedagogicznie znaczące: w eksperymencie wewnątrzobiektowym z narzędziem do rekomendowania grupowania (GrouPer) [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor i wsp. (2025)]] stwierdzili, że wyjaśnienia napędzane domeną, sformułowane językiem programu nauczania, istotnie bardziej niż surowe wyjaśnienia ważności cech podnosiły zrozumiałość, zaufanie i akceptację nauczycieli — oraz że rzeczywiste użycie w klasie nadal miało znaczenie dla pełnej akceptacji.([[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor i wsp., 2025]])
6. **Oddziel system, który wytwarza dowody, od tego, który ocenia.** Gdy agenci mogą ukończyć kurs w imieniu uczącego się, [[credentials-carry-evidence-ai-agents-2026|Srivastava (2026)]] argumentuje, że platforma musi emitować współczesne, poddające się inspekcji dowody rozumowania uczącego się i nie może być jego jedynym oceniającym — środowisko, wystawca i weryfikator powinny być niezależne.([[credentials-carry-evidence-ai-agents-2026|Srivastava, 2026]])
7. **Generuj reprezentacje w czasie projektowania, a nie w czasie działania.** [[edtech-design-time-generative-ui|Neshaei i wsp. (2026)]] argumentują, że adaptacja w czasie działania nie poddaje się weryfikacji na skalę, i proponują kodowanie treści jako niezależnych od modalności kart semantycznych, z których warianty interaktywne, audio, uproszczone tekstowo i niskoprzepustowe są generowane i zatwierdzane przez wykładowcę przed publikacją — co eliminuje koszt wnioskowania na uczącego się, choć nie opisano żadnego prototypu.

## Częste błędne wyobrażenia

**„Jeśli platforma jest skuteczna w zasadzie, uczniowie będą z niej korzystać."** Zdolność i przyjęcie to odrębne problemy, a przyjęcie jest często tym wiążącym. W dwuletnim klastrowym RCT **96% uczniów wypróbowało Khanmigo** — niemal powszechna adopcja — a jednak mediana uczniów pisała do niego tylko w **17% sesji, w których popełnili błąd**, czyli w dokładnie tym momencie, dla którego narzędzie zostało zbudowane. Platforma, która loguje klasę, jeszcze jej nie zmieniła.

**„Adopcję mierzy się logowaniami."** Informacyjna luka jest na poziomie wiadomości, a nie konta. W tym samym badaniu tylko **około 14.5% wiadomości zawierało prawdziwe pytanie matematyczne**. Dziewięćdziesiąt sześć procent uczniów wytworzyło zdarzenie dostępu; mniej więcej jedna na siedem ich interakcji wykonała pracę intelektualną. Podanie tu liczby logowań opisywałoby sukces, którego nie było.

**„Otwartość versus własnościowość to szczegół licencyjny, który nie wpływa na wyniki."** Model platformy kształtuje to, co instytucje mogą zrobić z systemem: [[open-source|otwarte]] platformy, takie jak OATutor — adaptacyjny korepetytor na licencji MIT z biblioteką treści algebraicznych Creative Commons, estymacją mistrzostwa przez [[knowledge-tracing|śledzenie wiedzy]] i wbudowanym testowaniem A/B — pozwalają wydziałowi oprzyrządować i zmodyfikować własną [[pedagogy|pedagogikę]], czego zamknięta platforma nie potrafi. Licencja rozstrzyga, kto może przeprowadzić eksperyment.

**„Platforma, która działa w jednej instytucji, będzie działać w takiej postaci, w jakiej ją przyjęto."** Efekty platformy przechodzą przez lokalny ład: architektura stawiająca prywatność na pierwszym miejscu, minimalizacja danych, audytowalne logi i dostęp oparty na rolach są tym, co w ogóle czyni platformę zintegrowaną z SI wdrażalną, i są to decyzje instytucjonalne, a nie cechy, które można wywnioskować z demonstracji dostawcy.
