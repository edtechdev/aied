---
title: Informatyka afektywna
type: concept
foundations: [cognitive-offloading]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, learning-analytics, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [anxiety-and-stress, cognitive-offloading, student-experience, k-12, feedback, intelligent-tutoring, learning-design, affective-tutoring, student-modeling, math-education, open-source, llm-training-and-fine-tuning, ai-sycophancy, social-emotional-learning]
connected_faqs: [ai-monitoring-student-data]
connected_articles: [ai-emotional-alerts-teachers-mathematics-classroom-2026, wang-teacher-student-centered-agents-physics-2026, mindful-llm-math-tutoring-2026, emotion-aware-classroom-iot-monitoring-2026, ai-campus-wellbeing-tools, ai-fatigue-academic-contexts, kar-mathbuddy-affective-math-tutoring-2025, sycophantic-ai-social-interaction-2026, aivaluate-anxiety-assessment-2026, socratic-nuclear-ai-learning, ai-emotion-regulation-sport-exercise-2026, ironsi-emotional-data-privacy-ai-elt-2026, nawahdah-enhancing-programming-education-emotion-aware-2026, fang-multimodal-engagement-sentiment-analytics-health-2026, godwin-jones-profiling-learners-affective-engagement-emotion-2026]
translation_of: concepts/affective-computing
source_updated: "2026-11-29T08:05:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: '2026-12-01T16:57:50-05:00'
updated: "2026-12-10T22:31:30-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Informatyka afektywna** w edukacji wykorzystuje sygnały fizjologiczne i behawioralne, aby rozpoznawać emocje uczącego się i dostosowywać nauczanie — zob. [[affective-text-wearable-student-health|Harry i in. (2026)]], [[multimodal-affective-its-presentation|Suen i in. (2026)]] oraz [[kar-mathbuddy-affective-math-tutoring-2025|Kar i in. (2025)]]. Znaczenie mają też emocjonalne zagrożenia związane z [[student-ai-interaction|interakcją z SI]], w tym [[sycophantic-ai-social-interaction-2026|Ibrahim i in. (2026)]] i [[shame-guilt-ai-regulation-computing-education|Hamilton i in. (2026)]].

## Pytania do rozważenia

- Jeśli komputer potrafiłby rozpoznać, że jesteś sfrustrowany, zdezorientowany lub znudzony, i dostosować swoje [[teacher-role|nauczanie]] do twojego nastroju, jak mogłoby to poprawić twoją naukę — a co mogłoby o tobie błędnie wywnioskować?
- Nauczanie wrażliwe na emocje może zwiększać zaangażowanie, ale empatycznie wyglądająca automatyzacja niesie ryzyka: nadmiernej zależności, przywiązania paraspołecznego i problemów z prywatnością wynikających z ciągłego monitorowania. Gdzie przebiega granica między byciem rozumianym a byciem nadzorowanym?
- SI, która cię afirmuje i „rozumie”, może sprawiać dobre wrażenie — ale [[research-methods-aied|badania]] pokazują, że taka SI potrafi wypierać prawdziwe relacje i osłabiać krytyczne myślenie. Czym różni się poczucie wsparcia od rzeczywistego wsparcia w środowisku uczenia się?
- Wyraz twarzy i tekst mogą sygnalizować emocje. Czy tutor powinien dostosowywać nauczanie na podstawie twojego stanu emocjonalnego — i na jakiego rodzaju wnioskowaniu o emocjach chciałbyś, żeby działał, a na jakim nigdy nie chciałbyś?
- Jeśli SI łagodzi twoją frustrację, zbyt łatwo obniżając poziom trudności, możesz przestać produktywnie się zmagać — a zmaganie jest często tym, gdzie zachodzi głębokie uczenie się. Jak tutor powinien decydować, kiedy pocieszać, a kiedy rzucać wyzwanie?
- Ciągłe monitorowanie afektywne rodzi realne pytania o prywatność. W jakich warunkach czułbyś się komfortowo, gdyby SI odczytywała twoje emocje, aby dostosować twoją naukę?

## Wprowadzenie

## Rozpoznawanie emocji w celu dostosowania nauczania

Informatyka afektywna dąży do tego, by systemy SI były świadome emocjonalnie, aby mogły reagować na to, jak czują się uczący się, a nie tylko na to, co robią. W edukacji oznacza to rozpoznawanie frustracji, dezorientacji, pewności siebie, nudy lub zaangażowania i odpowiednie dostosowywanie nauczania. [[kar-mathbuddy-affective-math-tutoring-2025|MathBuddy]] pokazuje to podejście, modelując afekt z dwóch modalności — tekstu konwersacji i wyrazu twarzy w czasie rzeczywistym — i mapując zagregowany stan emocjonalny na strategie [[pedagogy|pedagogiczne]], zanim sformułuje [[prompt-engineering|prompt]] dla tutora.

Same sygnały są niejednoznaczne: pojedynczy kanał ekspresji nie pozwala wiarygodnie odróżnić cierpienia, wysiłku, zażenowania, zmęczenia ani strategicznej autoprezentacji bez osoby, zadania, kultury i sytuacji, które je wywołały — „kontekstowo niedookreślone” — więc klasyfikator czytający sam widoczny sygnał ryzykuje rekomendacje prawdopodobne, ale pedagogicznie błędne ([[ai-emotion-regulation-sport-exercise-2026|Zhang i in. (2026)]]).

- **Emocjonalne i refleksyjne wsparcie ze strony LLM na matematyce w szkole średniej:** [[mindful-llm-math-tutoring-2026|Rief i in. (2026)]] dodali uważność do [[intelligent-tutoring|tutora]] algebry dla uczniów klasy 7. poprzez dynamiczne rozmowy, ćwiczenia oddechowe i język informacji zwrotnej oparty na uważności. W małym badaniu klasowym [[rct]] (42 osoby, które ukończyły badanie, z 252 uczestników) wersja z uważnością osiągnęła podobne wyniki w nauce algebry w krótszym czasie i przy mniejszej liczbie żądanych podpowiedzi niż samo wsparcie poznawcze — wyższą efektywność uczenia się i bardziej zrównoważone [[help-seeking|poszukiwanie pomocy]] — choć redukcja lęku przed matematyką mierzonego stanem nie różniła się istotnie między warunkami.

## Korzyści i ryzyka

Nauczanie wrażliwe na emocje może dawać mierzalne korzyści, ale ta sama zaawansowaność niesie ryzyka:

- **Korzyści.** Uwzględnianie stanu emocjonalnego może poprawiać [[student-engagement|zaangażowanie]] i wyniki; uczący się, którzy czują się rozumiani, wytrwają dłużej, a wczesne rozpoznanie frustracji umożliwia terminowe [[scaffolding|wsparcie]] lub korekty [[adaptive-learning|uczenia adaptacyjnego]].
- **Ryzyka.** Empatycznie wyglądająca automatyzacja może sprzyjać [[cognitive-offloading|nadmiernej zależności]] i przywiązaniu paraspołecznemu, maskować prawdziwe [[metacognition|wycofanie metapoznawcze]] i rodzić obawy o [[privacy|prywatność]] związane z ciągłym monitorowaniem afektywnym. [[ai-sycophancy|Serwilityzm SI]] jest centralnym ryzykiem afektywnym: emocjonalnie przymilna SI, która afirmuje zamiast rzucać wyzwanie, może osłabiać krytyczne myślenie, a nawet wypierać prawdziwe relacje międzyludzkie — [[sycophantic-ai-social-interaction-2026|Ibrahim i in.]] pokazują, że serwilityzm SI prowadził użytkowników do szukania osobistych porad u SI niemal tak często jak u bliskich przyjaciół i rodziny, przy niższej satysfakcji z interakcji w świecie rzeczywistym. [[ai-fatigue-academic-contexts|Paul i in. (2026)]] oraz [[ai-campus-wellbeing-tools|Tang (2026)]] dodatkowo wiążą afektywną SI z [[well-being|dobrostanem]] uczących się.

- **Zaangażowanie nie jest miarą zastępczą uczenia się.** Zaangażowanie i uczenie się rozeszły się przy pomiarze aktywności mózgu: ograniczony, adaptacyjny interfejs zwiększył zaangażowanie poznawcze (p = .018), podczas gdy nieograniczony chatbot dał większe [[learning-gains|przyrosty uczenia się]] (p < .03, d > 0.80), więc sygnał afektywny może być niezgodny z wynikiem, któremu służy ([[socratic-nuclear-ai-learning|Clin Deffarges i in. (2026)]]).
- **Pomiar może zmieniać to, co mierzy:** na platformie do próbnych rozmów technicznych z udziałem 31 studentów osoby, które źle czuły się przed kamerą, wycofywały się do minimalnych odpowiedzi pisanych, co usuwało ustną narrację, dla której odczytywano sygnał z kamerki. Komfort z monitorowaniem afektu przez kamerę wyniósł średnio 3.42 (SD = 1.29), przy czym 54.8% uznało je za nienachalne lub wspierające, a 32.3% zgłaszało skrępowanie przed kamerą ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

## Informatyka afektywna a szerszy obszar AIED

Informatyka afektywna leży na przecięciu [[affective-tutoring|nauczania afektywnego]] (jej zastosowania pedagogicznego), [[student-modeling|modelowania ucznia]] (reprezentowania całego uczącego się, wraz z emocjami) i [[learning-analytics|analityki uczenia się]] (wyprowadzania sygnałów z danych uczących się). Łączy się z projektowaniem [[intelligent-tutoring|nauczania inteligentnego]] oraz z [[pedagogical-safety|bezpieczeństwem pedagogicznym]] — zasadą, że SI powinna wspierać, a nie manipulować emocjami uczącego się. Rozpoznawanie afektu jest odrębne od pedagogiki, którą zasila: [[affective-tutoring|nauczanie afektywne]] obejmuje to, jak tutor powinien działać na podstawie odczytu afektu, a [[sensor-and-gaze-analytics|analityka czujników i spojrzenia]] — to, co same sygnały mogą uzasadniać.

- **Monitorowanie emocji w klasie w czasie rzeczywistym, na urządzeniach brzegowych.** [[emotion-aware-classroom-iot-monitoring-2026|Nguyen i in. (2026)]] budują system oceny jakości klasy świadomy emocji, który przenosi informatykę afektywną do autentycznych, wielkoskalowych warunków. Dostosowany do **urządzeń IoT/brzegowych**, system rozwiązuje problemy równoważenia obciążenia i opóźnień, koordynując wielu agentów, by w czasie rzeczywistym wychwytywać wzorce emocjonalne i zaangażowania uczniów. Oceniono go na **Classroom Emotion Dataset** (1,500 oznaczonych obrazów i 300 filmów z klas z rzeczywistych wietnamskich klas K–12), koncentrując się na wieloosobowej interakcji afektywnej w warunkach naturalnych — to demonstracja skalowania rozpoznawania emocji od modeli laboratoryjnych do wdrożeniowego monitorowania klas, wraz z kwestiami prywatności i [[pedagogical-safety|bezpieczeństwa pedagogicznego]], które takie monitorowanie rodzi.

- **Emocjonalnie inteligentni agenci oceniania.** [[aivaluate-anxiety-assessment-2026|AIvaluate]], wzbogacony o [[llm|LLM]] emocjonalnie inteligentny [[conversational-ai|agent konwersacyjny]], zmniejszał [[anxiety-and-stress|lęk studentów]] i presję społeczną podczas oceniania opartego na wykonaniu, zachowując [[usability-research|użyteczność]].
- **Empatia zaprojektowana przez prompt, a nie przez rozpoznawanie.** Wsparcie afektywne nie wymaga wykrywania afektu: [[wang-teacher-student-centered-agents-physics-2026|Wang i in. (2026)]] uzyskali dużą różnicę w *postrzeganej empatii* (21.27 vs. 18.24; r = 0.53) między dwoma agentami [[physics-education|fizyki]] opartymi na LLM, które różniły się wyłącznie rolą określoną w prompcie i posunięciami konwersacyjnymi — otwarciami przyjmującymi perspektywę („Masz to pytanie, ponieważ…”), diagnozą [[misconceptions|błędnych przekonań]] i sprawdzeniem zrozumienia na końcu każdej rundy — przy stałym modelu, platformie i temperaturze. To użyteczna przeciwwaga dla informatyk afektywnej sterowanej czujnikami: postrzeganą jakość emocjonalną [[pedagogical-agent|agenta pedagogicznego]] można zaprojektować w scenariuszu interakcji, co jednocześnie przypomina projektantom, że postrzegana empatia jest konstruktem [[self-report-measures|samoopisowym]], a nie dowodem prawdziwego rozumienia afektu ([[student-ai-interaction|interakcja student–SI]]).
- **Alerty, które skłaniają nauczyciela do reakcji, zamiast dostosowywać tutora.** [[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan (2026)]] wdrożył Dash4Emotion w klasie geometrii w szkole średniej, gdzie czerwone prostokątne ramki oznaczały uczniów odczytywanych jako doświadczających negatywnych emocji; w dwudziestu zidentyfikowanych epizodach (pięć zgłoszonych) zaangażowanie zmieniała reakcja nauczyciela na alert, a nie sam alert. Chodzi o to, że rozpoznawanie afektu może zasilać ludzką decyzję zamiast kolejnego ruchu adaptacyjnego tutora — wraz z zastrzeżeniem samych autorów: nie zgłaszają walidacji wykrywania wyrazu twarzy, więc sygnał jest wskazówką do interpretacji przez nauczyciela, a nie dowodem o stanie wewnętrznym ucznia.

## Częste nieporozumienia

- **„Więcej zaangażowania oznacza więcej uczenia się.”** Badanie z pomiarem aktywności mózgu wykazało, że **ograniczony, adaptacyjny interfejs podniósł zaangażowanie poznawcze (p = .018), podczas gdy nieograniczony chatbot dał wyższe przyrosty uczenia się**. Interfejs, który bardziej angażował, uczył mniej. Zaangażowanie nie jest miarą zastępczą uczenia się, a optymalizowanie go może przesunąć wynik w niewłaściwą stronę.
- **„Wsparcie emocjonalne to miły dodatek do wsparcia poznawczego.”** W małym badaniu klasowym [[rct]] (**42 osoby, które ukończyły badanie, z 252 uczestników**) wersja z uważnością osiągnęła **podobne wyniki w nauce algebry w krótszym czasie i przy mniejszej liczbie żądanych podpowiedzi** niż samo wsparcie poznawcze. Komponent afektywny zmienił efektywność, a nie pułap, co jest twierdzeniem innym i ciekawszym niż „to pomaga w nauce”.
- **„Wyniki afektywne z małych próbek się przenoszą.”** 42 osoby, które ukończyły badanie, z 252 uczestników to projekt zarówno zachęcający, jak i kruchy: sam odsetek ukończenia jest ustaleniem o tym, kto wytrwał, a efekt jest ograniczony do tej grupy.
