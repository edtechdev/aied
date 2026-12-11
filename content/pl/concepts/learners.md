---
title: Uczący się
type: concept
foundations: [agency, learner-identity, ai-literacy]
pedagogy: [self-regulated-learning, motivation, metacognition, student-engagement, help-seeking, prior-knowledge, desirable-difficulties]
technology: [student-modeling, knowledge-tracing, simulating-students, adaptive-learning, personalized-learning]
ethics: [equity-in-ai-education, inclusive-learning]
level: [higher ed, k 12, adult learning]
audience: [learners, instructors, researchers]
connected_faqs: [how-ai-impacts-students, does-ai-help-students-learn, reducing-over-reliance, study-with-ai]
confidence: high
connected_concepts: [differential-effects-across-learner-groups, student-experience, learner-identity, agency, student-ai-interaction, cognitive-offloading, self-regulated-learning, help-seeking, metacognition, motivation, self-efficacy, student-engagement, prior-knowledge, student-modeling, knowledge-tracing, simulating-students, ai-literacy, equity-in-ai-education, well-being, misconceptions, stakeholders, assessment]
connected_articles: [uneven-impact-generative-ai-student-learning-2026, student-perceptions-ai-study-productivity-2026, student-llm-interaction-taxonomy-review-2026, student-ai-conversations-cognitive-engagement-2026, layer-sensitive-cognitive-offloading-writing-2026, genai-performance-vs-learning, shaw-nave-cognitive-surrender-2026, metacognitively-discordant-completion-genai-2026, verification-quality-reliance-calibration-genai-2026, simulating-students-llm-review-2026, stanbkt-bayesian-knowledge-tracing, demographic-signals-llm-student-assessment-2026, ai-literacy-learning-engagement-psych-capital-2026, genai-student-experiences-uk-he-survey-2026, mulisa-students-genai-integrity-perspectives-2026, munoz-misconduct-allegation-evidence-2026, wright-transcription-not-generation-2026, sharma-judgment-visible-genai-assessment-2026, harerimana-remote-proctoring-nursing-scoping-2026]
translation_of: concepts/learners
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T21:47:15-05:00"
updated: "2026-12-10T21:58:00-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Synteza:** Uczący się to główni odbiorcy [[ai-education|SI w edukacji]] — uczniowie i studenci w [[k-12]], [[higher-ed|szkolnictwie wyższym]] i [[adult-learning|uczeniu się dorosłych]], których pracę, rozumienie i poczucie siebie kształtuje dziś SI. Koncepcje po stronie uczącego się tworzą jedną rodzinę: to, czego uczący się doświadczają ([[student-experience|doświadczenie studenta]]), kim się stają ([[learner-identity|tożsamość uczącego się]]), co wciąż wybierają ([[agency|sprawczość]]), jak faktycznie wchodzą w interakcję z narzędziem ([[student-ai-interaction|interakcja studenta z SI]]), czy ich wysiłek i [[self-regulated-learning|samoregulacja]] utrzymują się pod jego wpływem ([[cognitive-offloading|odciążanie poznawcze]]) oraz jak systemy SI ich modelują ([[student-modeling|modelowanie ucznia]]). Powracającym ustaleniem tych badań jest to, że to samo narzędzie pomaga i szkodzi różnym uczącym się odmiennie — korzyści skupiają się tam, gdzie [[prior-knowledge|wiedza uprzednia]], [[ai-literacy|kompetencje w zakresie SI]] i nawyki weryfikacji już istnieją, a odwrócenie efektu tam, gdzie SI zastępuje myślenie, które zadanie miało budować.

## Pytania do rozważania

- Którzy uczący się w twoim kontekście trafiliby jako pierwsi do nowego narzędzia SI, a których by ono pominęło — i co każe ci tak sądzić?
- Badania często donoszą, że studenci *wierzą*, iż SI im pomogła, podczas gdy miary bez wsparcia nie pokazują żadnego przyrostu albo pokazują stratę. Jeśli relacja samego uczącego się jest niewiarygodnym dowodem, co uznałbyś za dowód, że uczenie się nastąpiło?
- Uczący się są tu opisani zarówno jako osoby korzystające z SI, jak i jako obiekty, które SI modeluje ([[student-modeling|modele uczącego się]], [[knowledge-tracing|śledzenie wiedzy]], [[simulating-students|symulowani uczniowie]]). Gdzie model uczącego się powinien informować nauczanie, a gdzie nie należy mu już ufać?
- [[self-regulated-learning|Samoregulacja]] i [[prior-knowledge|wiedza uprzednia]] rozstrzygają, czy wsparcie SI staje się uczeniem, czy zastępowaniem. Czy to deficyt uczącego się do naprawienia, problem projektowy do rozwiązania, czy problem oceniania do poprawienia?
- Jeśli grupa uczących się radzi sobie źle z narzędziem SI, projektanci narzędzia zwykle dowiadują się o tym jako ostatni. Jak w twojej instytucji wyglądałby rutynowy mechanizm wysłuchiwania uczących się przed wdrożeniem i po nim?
- [[agency|Sprawczość uczącego się]] i [[learner-identity|tożsamość]] są zagrożone obok osiągnięć. Z których z nich odmówiłbyś rezygnacji na rzecz mierzalnych [[learning-gains|przyrostów wyników]] — i czy twój projekt oceniania uczyniłby tę odmowę widoczną?

## Wprowadzenie

Uczący się pojawiają się w badaniach pod dwiema bardzo różnymi postaciami, a ich mieszanie odpowiada za większość zamieszania w tej dziedzinie. W pierwszej uczący się to **osoby korzystające z SI**: zadają pytania, przyjmują odpowiedzi lub się im opierają, tracą grunt lub go utrzymują i relacjonują doświadczenia wsparcia, poczucia winy, lęku oraz zależności. W drugiej uczący się to **obiekty, które systemy SI modelują**: oszacowanie umiejętności w [[knowledge-tracing|śledzeniu wiedzy]], stan ukryty w [[cognitive-diagnosis|diagnozie poznawczej]] albo [[simulating-students|symulowany uczeń]] zastępujący prawdziwego. Dowody dotyczące pierwszej pochodzą z ankiet, wywiadów, analizy logów i eksperymentów; dowody dotyczące drugiej — z samej maszynerii pomiaru — a model uczącego się jest twierdzeniem, nie uczącym się.

Te dwie postacie wymagają osobnych dowodów, a koncepcje po stronie uczącego się przedstawione poniżej utrzymują je w rozdzieleniu, pokazują, jak się łączą, i wiążą z badaniami, które za nimi stoją. [[stakeholders]] obejmuje drugą stronę tego samego pola — [[teacher-role|nauczycieli]], [[administrator|administratorów]], projektantów i decydentów — i obie strony należy czytać razem.

## Kto liczy się jako uczący się

Badania ujmują uczących się w całym zakresie edukacji formalnej: uczniów [[k-12]], [[higher-ed|studentów uczelni]], uczących się w [[vocational-education|kształceniu zawodowym]] i [[professional-training|szkoleniach zawodowych]] oraz [[adult-learning|dorosłych]] i uczących się [[lifelong-learning|przez całe życie]], w tym [[special-education|uczących się z niepełnosprawnościami]], uczących się [[neurodiversity|neuroróżnorodnych]] i [[multilingual-learning|wielojęzycznych]]. Znaczenie mają dwie konwencje. Po pierwsze, „uczący się" i „studenci" nie są użytecznie wymienne: *studenci* nazywają rolę instytucjonalną, *uczący się* nazywa aktywność, a osoba może być jednym bez drugiego (pracownik w [[professional-training|szkoleniu w miejscu pracy]] jest uczącym się, ale nie studentem). Po drugie, uczący się nie są grupą jednorodną, a ta heterogeniczność jest dokładnie tym, co badania nieustannie ujawniają — [[prior-knowledge|wiedza uprzednia]], [[self-regulated-learning|samoregulacja]], język, dostęp i status niepełnosprawności zmieniają to, czy narzędzie SI pomaga.

## Czego doświadczają uczący się

[[student-experience|Doświadczenie studenta]] to jeden z najczęściej badanych wymiarów SI w edukacji, a jego główna lekcja jest taka, że efekty są mieszane, a nie jednolite. [[student-perceptions-ai-study-productivity-2026|Badania ankietowe nad produktywnością nauki]] pokazują, że uczący się relacjonują rzeczywiste zyski wydajności — 92.3% stwierdziło, że SI poprawiła ich rozumienie — obok luki, którą nagłówkowe liczby ukrywają: tylko 38.5% stwierdziło, że skróciła ich całkowity czas nauki, a połowa podawała, że czasami polega na SI zamiast próbować uczyć się samodzielnie. [[uneven-impact-generative-ai-student-learning-2026|Analizy wzorców polegania]] idą dalej: studenci o różnym poziomie [[ai-literacy|kompetencji w zakresie SI]] i umiejętności oceny trafiają w jakościowo różne relacje z narzędziem, więc ta sama polityka kursu daje różne wyniki różnym uczącym się — wsparcie dla jednych, zastępowanie dla innych. [[genai-student-experiences-uk-he-survey-2026|Studenci opisują własnymi słowami przyciąganie najmniejszego wysiłku]], które strony o [[academic-integrity|uczciwości akademickiej]] i [[misconceptions|błędnych wyobrażeniach]] traktują jako problem projektowania i polityki, a nie moralny.

Afekt biegnie równolegle do historii poznawczej: [[anxiety-and-stress|lęk i stres]] oraz [[well-being|dobrostan]] dokumentują lęk przed pozostaniem w tyle, przed oskarżeniem o nieuczciwość i przed wartością zdobywanego dyplomu. Modele mentalne SI u uczących się — co ich zdaniem to jest i do czego ich zdaniem służy — leżą wcześniej niż to, czy używają jej dobrze, dlatego [[misconceptions|błędne wyobrażenia]] i [[framing-ai-use-for-students|to, jak korzystanie z SI jest ramowane dla uczniów]] pojawiają się w całych badaniach po stronie uczącego się.

Relacje zdawane przez uczących się komplikują także historię uczciwości, która ramuje tak dużą część polityki po stronie uczącego się. [[mulisa-students-genai-integrity-perspectives-2026|Wywiady z 27 studentami studiów licencjackich na etiopskim uniwersytecie]] pokazują niemal powszechne korzystanie z generatywnej SI (GenAI) obok naprawdę podzielonego odczytu [[ethics|etycznego]] — większość przypisuje narzędziom wzrost własnych osiągnięć, mniejszość nazywa korzystanie w ramach zajęć nieuczciwością, a niemal wszyscy donoszą o nierównym polu gry, na którym użytkownicy SI uzyskują lepsze wyniki niż sumienni samodzielni pracownicy; jedna osoba opisuje ten efekt jako zabijanie jej poczucia sumienności. Strona studencka procedury nieuczciwości jest w literaturze cieńsza niż strona studencka korzystania, ale [[munoz-misconduct-allegation-evidence-2026|analiza akt 1162 oskarżeń o GenAI]] pokazuje, z czym mierzą się uczący się, gdy nadchodzi reakcja instytucji: najczęściej cytowane dowody to te najniżej oceniane, żaden minimalny próg dowodowy nie reguluje tego, czy sprawa posuwa się dalej, a studenci, których sprawy opierają się na wątłych dowodach, są popychani ku odwołaniom.

## Tożsamość, sprawczość i autorstwo

Badania po stronie uczącego się nie dotyczą tylko wyników. [[learner-identity|Tożsamość uczącego się]] pyta, kim uczący się staje się w relacji do dyscypliny i do SI, a dowody biegną w obu kierunkach: dobrze zaprojektowane korzystanie może rusztować przynależność dyscyplinarną, podczas gdy zlecanie pracy na zewnątrz może erodować poczucie, że jest ona własna. [[agency|Sprawczość]] pyta, co uczący się wciąż kontroluje. Dziedzina traktuje oba jako naprawdę zagrożone, a nie jako miękkie dodatki do osiągnięć: uczący się, który wytwarza poprawny wynik z SI i nie rozpoznaje już rozumowania, które za nim stoi, stracił coś, czego ocena nie rejestruje. Pytanie o autorstwo jest tym, z którym sami uczący się zmagają się najbardziej. [[mulisa-students-genai-integrity-perspectives-2026|Studenci pytani o GenAI i uczciwość]] twierdzili oryginalność, ponieważ nie istniał żaden inny autor — „Jeśli to nie jest mój oryginalny pomysł, to czyj?" — podczas gdy inni dochodzili do wniosku, że praca ich nie reprezentuje. Jedna osoba rozumowała w kierunku uznania narzędzia za współautora, którym nie mogło być, zważywszy, że SI nie jest osobą.

## Interakcja z SI: co uczący się faktycznie robią

Strona [[student-ai-interaction|interakcji studenta z SI]] zbiera to, o co uczący się proszą SI, jak ewoluują ich prompty i dialogi oraz dlaczego jakość interakcji lepiej przewiduje [[learning-gains|wyniki uczenia się]] niż sam dostęp. [[student-llm-interaction-taxonomy-review-2026|Szybki przegląd zakresowy 46 kategoryzacji zaczerpniętych z 33 badań]] pokazuje, że ta baza dowodowa jest pojęciowo rozdrobniona — badania różnią się źródłem danych, schematem kategorii i jednostką analizy, więc „jakość interakcji" nie jest jeszcze porównywalną konstrukcją między nimi, a postulat przeglądu dotyczy zbieżnej taksonomii zorientowanego na uczenie się użycia [[llm|dużych modeli językowych (LLM)]], a nie twierdzenia, że taka taksonomia istnieje. [[student-ai-conversations-cognitive-engagement-2026|Badania treści czatów]] pokazują, że studenci dyscyplinują się w charakterystyczny sposób, a zaangażowanie waha się od sondowania i testowania twierdzeń po akceptowanie pierwszej prawdopodobnej odpowiedzi. [[help-seeking|Poszukiwanie pomocy]] dostarcza starszej ramy: proszenie o pomoc to umiejętność, a proszenie niewłaściwego pomocnika w niewłaściwy sposób to znany wzorzec porażki, którego SI nie usuwa.

## Wysiłek, samoregulacja i luka między wykonaniem a uczeniem się

To tutaj dowody po stronie uczącego się są najbardziej doniosłe, ponieważ oddzielają to, co uczący się *potrafią z SI*, od tego, co *potrafią bez niej*.

[[cognitive-offloading|Odciążanie poznawcze]] zbiera dowody nadmiernego polegania; [[genai-performance-vs-learning|Yan i wsp. (2025)]] formułuje centralny punkt metodologiczny, że wykonanie wspomagane i zdolność bez wsparcia muszą być mierzone osobno; [[layer-sensitive-cognitive-offloading-writing-2026|badania pisania wrażliwe na warstwy]] rozdzielają odciążanie powierzchniowe, strukturalne, ideowe i rozumowania i znajdują najwyższe wspierane wykonanie w warunku najmniej ograniczonym obok najniższego samodzielnego wykonania osiem tygodni później; a [[shaw-nave-cognitive-surrender-2026|ujęcie kapitulacji poznawczej Shawa i Nave'a]] nazywa dyspozycję, która czyni delegowanie nawykowym, a nie strategicznym. [[metacognitively-discordant-completion-genai-2026|Dysonans metapoznawczy]] dokumentuje niewygodny przypadek pośredni — uczących się, którzy zauważają, że nie rozumieją, i mimo to oddają pracę — a [[verification-quality-reliance-calibration-genai-2026|badania nad weryfikacją]] pokazują, że „sprawdzanie" samo jest umiejętnością stopniowalną, a nie binarnym nawykiem. Po stronie projektowania [[desirable-difficulties|produktywne zmaganie]] i [[reducing-ai-misuse|ograniczanie nadużywania SI]] zbierają interwencje, które przywracają wysiłek, którego zadanie miało wymagać.

## Uczący się jako modele

Koncepcje po stronie uczącego się o najdłuższym rodowodzie technicznym to te, które reprezentują uczącego się przed systemem. [[student-modeling|Modelowanie ucznia]] obejmuje rodzinę: [[knowledge-tracing|śledzenie wiedzy]] szacujące nabywanie umiejętności w czasie, [[cognitive-diagnosis|diagnozę poznawczą]] lokalizującą konkretne błędne wyobrażenia oraz systemy adaptacyjne i [[personalized-learning|personalizowane]], które konsumują te oszacowania. [[simulating-students|Symulowanie uczniów]] i [[simulating-students-llm-review-2026|jego przegląd]] traktują [[simulation|symulację]] jako sposób testowania [[intelligent-tutoring|tutorów]] i generowania danych, gdy prawdziwi uczący się są niedostępni — jawnie tymczasowy zastępnik, a nie substytut. Przez tę literaturę biegną dwa ostrzeżenia: oszacowania modeli są wnioskami z zachowania, wrażliwymi na to, jak zbudowane są pozycje i interfejsy, a [[demographic-signals-llm-student-assessment-2026|badania sygnałów demograficznych]] pokazują, że systemy oceniania mogą wychwytywać zastępniki tożsamości uczącego się (język, pochodzenie), których nigdy nie zamierzano włączać do konstruktu. [[self-report-measures|Miary samoopisowe]] obejmują problem lustrzany po stronie badań: to, co uczący się mówią o własnym uczeniu się, często rozmija się z tym, co potrafią.

## Równość między uczącymi się

Ponieważ korzyści podążają za wcześniejszą przewagą, praca po stronie uczącego się jest nierozłączna z [[equity-in-ai-education|równością]]. [[digital-divide|Podział cyfrowy]] i dostęp do płatnych poziomów modeli kształtują, kto dostaje najsilniejsze narzędzia; względy [[bias-mitigation|sprawiedliwości]] regulują, jak wyuczone modele traktują różne grupy; [[inclusive-learning|uczenie inkluzywne]], [[accessibility|dostępność]], [[special-education|edukacja specjalna]] i [[neurodiversity|neuroróżnorodność]] obejmują uczących się, których potrzeby domyślne projektowanie ignoruje. Praktyczna lekcja z tych badań jest taka, że „SI pomaga studentom" nie jest ustaleniem — ustalenie zawsze dotyczy tego, *którym* studentom, w *jakich* warunkach, z *jaką* wiedzą uprzednią i dostępem. Dwie grupy niosą szczególną część tego ryzyka. [[wright-transcription-not-generation-2026|Wright (2026)]] argumentuje, że zakazy pisane wokół „[[generative-ai|generatywnej SI]]", a nie wokół funkcji, obejmują narzędzia transkrypcji, które konwertują format pracy, którą uczący się już autorował, więc wynikające z tego fałszywe alarmy spadają najdotkliwiej na uczących się z niepełnosprawnościami, którzy polegają na mowie na tekst i optycznym rozpoznawaniu znaków (OCR), w tym tam, gdzie OCR oparty na SI zastąpił wycofane oprogramowanie wspomagające; [[harerimana-remote-proctoring-nursing-scoping-2026|przegląd zakresowy zdalnego nadzorowania]] stawia równoległy punkt o warunkach oceniania, stwierdzając, że łączność, koszt danych i awaria urządzenia rozstrzygają, kto w ogóle może być oceniany — ustalenie równościowe, a nie techniczne, skoncentrowane w środowiskach o niskich i średnich dochodach.

## Jak wpisuje się wątek uczącego się

Wątek uczącego się czyta się razem z [[stakeholders|interesariuszami]] dla ludzi wokół uczącego się oraz z [[pedagogy|pedagogiką]] i [[learning-design|projektowaniem uczenia się]] dla tego, co nauczyciele robią z tymi ustaleniami. [[assessment]] rozstrzyga, które zdolności uczącego się kiedykolwiek stają się widoczne; [[limitations-in-aied-research|ograniczenia badań nad SI w edukacji]] wyjaśniają, dlaczego tak duża część dowodów po stronie uczącego się jest krótkoterminowa, samoopisowa i prowadzona na próbach wygodnych; a [[misconceptions|błędne wyobrażenia]] to zwykły punkt wejścia dla samych uczących się.

## Implikacje dla praktyki

**Dla nauczycieli**

- Pytaj, co uczący się *robią*, a nie tylko, co deklarują, że czują. Odczuwane zrozumienie (92.3%) i odzyskany czas (38.5%) rozchodzą się na tyle, że działanie na jednym przy założeniu drugiego wprowadzi projekt kursu w błąd.
- Projektuj strukturalnie tak, by przeciwstawić się przyciąganiu najmniejszego wysiłku, zamiast polegać na cnocie uczącego się, skoro to przyciąganie jest udokumentowane jako normalna reakcja na projekt zadania.
- Przygotuj uczących się na procedurę, z którą się zetkną, jeśli zostaną oskarżeni, ponieważ dowody proceduralne pokazują, że to reakcja instytucji jest miejscem, w którym często ląduje szkoda.

**Dla twórców**

- Nie reklamuj oszczędności czasu, których sami uczący się nie raportują. Publikuj metryki zarówno dla rozumienia, jak i dla czasu, i oznaczaj je osobno.
- Projektuj dla uczącego się, który nie jest studentem: użytkownicy w miejscu pracy i samokierowani nie mają kontekstu zapisu, który mogą zakładać twoje ustawienia domyślne.

**Dla badaczy**

- Utrzymuj rozróżnienie uczący się/student jawnie w doborze próby i raportuj, kto jest przez nie wykluczony.
- Badaj oskarżonych równie dobrze jak użytkowników; strona proceduralna to cienka połowa tej literatury.

## Częste błędne wyobrażenia

**„Uczący się i studenci to ta sama populacja."** Nie są użytecznie wymienne: *studenci* nazywają rolę instytucjonalną, *uczący się* nazywa aktywność, a osoba może być jednym bez drugiego — ktoś w [[professional-training|szkoleniu w miejscu pracy]] wykonuje tę aktywność, nie piastując tej roli. Mieszanie ich zawęża bazę dowodową do osób z aktami zapisu i po cichu usuwa dokładnie tych dorosłych, profesjonalistów i [[self-directed-learning|samokierowanych]] uczących się, o których jest badanie nad [[lifelong-learning|uczeniem się przez całe życie]].

**„Uczący się deklarują, że SI poprawia ich rozumienie, więc oszczędza im czas."** Te dwa twierdzenia rozdzielają się w danych ankietowych. W badaniach nad produktywnością nauki **92.3%** stwierdziło, że SI poprawiła ich rozumienie, podczas gdy tylko **38.5%** stwierdziło, że skróciła ich całkowity czas nauki. Nagłówkowa liczba opisuje odczuwane zrozumienie; luka pod nią pokazuje, że poprawione rozumienie i odzyskany czas to różne wyniki, a szeroko powtarzane twierdzenie „SI oszczędza czas" niesie mniejsza liczba.

**„Korzystanie przez studentów z SI, żeby iść na skróty, to wada moralna."** Przyciąganie najmniejszego wysiłku to problem projektowania i polityki, a nie charakteru — studenci opisują je własnymi słowami, a literatura o [[reducing-ai-misuse|nadużyciu]] i [[academic-integrity|uczciwości]] lokuje dźwignię w projekcie zadania i środowiska. Ramowanie tego moralnie nie wyjaśnia niczego o tym, dlaczego ten sam student zachowuje się inaczej na dwóch kursach.

**„Gdy pojawia się oskarżenie o nieuczciwość, dowody są."** Akta pokazują słabszą podstawę: cytuje się dowody najniżej oceniane, żaden minimalny próg dowodowy nie decyduje, czy sprawa rusza naprzód, a wątłe sprawy kończą się odwołaniami. Dokumentowanie wyłącznie korzystania przez uczących się, a nie ich wystawienia na oskarżenie, obejmowałoby połowę doświadczenia.
