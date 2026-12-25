---
title: Edukacja psychologiczna (Psychology Education)
translation_of: concepts/psychology-education
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [student-ai-interaction]
technology: [generative-ai]
assessment: [assessment-validity]
level: [higher ed, graduate]
confidence: medium
audience: [instructors, curriculum designers, faculty developers]
connected_resources: [integrating-generative-ai-in-psychology-courses]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [social-sciences-education, humanities-education, ai-literacy, assessment-validity, feedback, self-efficacy, student-ai-interaction]
connected_articles: [richmond-nicholls-genai-psych-feedback-ai-literacies, baudin-ai-generated-mcq-psychology-exams-2025, ai-tutor-statistical-programming-adoption-2026, akkurt-counselor-trainees-chatgpt-simulated-client-2025, armagan-bogatekin-ai-attitudes-psychology-trainees-2026, mental-health-literacy-students-llms-2026, reed-ai-literacy-ethical-judgment-scenarios-2026, critical-genai-use-predictors, hu-psychological-predictors-continued-chatgpt-use-2026, hawkins-feedback-literacy-ai-essay-writing, burke-ai-proliferation-college-students-replication-2026, integrating-generative-ai-in-psychology-courses, bernal-suarez-virtual-patient-suicide-risk-assessment-2026, toffolo-critical-ai-engagement-sotl-2026, li-resistance-feedback-counselor-training-2026, graham-virtual-client-simulation-psychology-2026]
created: "2026-12-01T23:59:58-05:00"
updated: "2026-12-10T22:02:50-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Edukacja psychologiczna** — nauczanie psychologii jako dyscypliny: sekwencja zajęć wprowadzających i metodologicznych, kierunek licencjacki oraz kształcenie kliniczne i doradcze prowadzące do praktyki zawodowej. Ma największą literaturę dotyczącą SI spośród wszystkich dyscyplin w tej bazie, a większość tej literatury w ogóle nie bada [[curriculum-design|programu nauczania]] psychologii. Studenci psychologii są najwygodniejszą próbą w [[higher-ed|szkolnictwie wyższym]]. Dostarczają respondentów do ogólnych badań nad [[motivation|motywacją]] i informacją zwrotną. Mniejszy zbiór badań dotyczy samych kursów: projektowania oceniania na drugim roku studiów, [[intelligent-tutoring|tutora SI]] na kursie statystyki oraz kształcenia klinicznego, w którym SI jest zarazem narzędziem, jak i ryzykiem zawodowym. To rozróżnienie ma znaczenie, ponieważ ustalenie, że studenci psychologii używają [[generative-ai|generatywnej SI]] w określony sposób, nie jest ustaleniem o nauczaniu psychologii.

## Pytania do rozważenia

- Studenci psychologii są najłatwiejszą do zrekrutowania próbą w szkolnictwie wyższym, więc większość badań nad „studentami a SI" to w rzeczywistości badania studentów psychologii. Co ustalenie z puli uczestników mogłoby powiedzieć o twoim własnym kursie, a czego powiedzieć nie może?
- Wygenerowany bank pozycji może być rzetelny w akceptowalnych granicach, a jednocześnie sprawdzać niemal wyłącznie pamięć odtwórczą. Co ważniejsze dla oceny, którą otrzymują studenci: to, że punkty są spójne, czy to, że pozycje mierzą to, co deklaruje dyplom?
- W badaniu R-Tutor promptuje się model, by prowadził, a nie odpowiadał, na kursie statystyki. Jeśli tutor wstrzymuje odpowiedź, czego uczy, czego nie uczy [[conversational-ai|chatbot]], który odpowiada?
- Stażyści doradztwa ćwiczyli z symulowanym klientem, który był ugodowy, emocjonalnie płaski i kulturowo neutralny. Który z tych trzech aspektów niepokoiłby cię najbardziej na pierwszej prawdziwej sesji stażysty i dlaczego?
- Kształcenie kliniczne to miejsce, w którym narzędzie staje się twierdzeniem zawodowym, a nie pomocą w nauce: system, który zaleca leczenie, wydaje osąd o człowieku. Gdzie postawiłbyś granicę między jednym a drugim i kto w twoim programie powinien ją postawić?

## Wprowadzenie

Psychologia zajmuje nietypową pozycję w tej literaturze. Dostarcza tej dziedzinie metod, konstruktów i większości respondentów, a zarazem uczy przedmiotu, którego kluczowe umiejętności — projektowanie badania, czytanie statystyki, ocena dowodów — są tymi samymi, o które generatywna SI jest najczęściej oskarżana o skracanie drogi. Ta kombinacja czyni edukację psychologiczną zarówno najlepiej udokumentowaną dyscypliną w literaturze o SI, jak i jedną z najsłabiej zbadanych jako program nauczania.

Rozdzielenie tych dwóch rzeczy to cały problem dyscypliny z SI. To, co wiadomo o samym nauczaniu psychologii, jest węższe, niż sugeruje wolumen badań: projektowanie oceniania na kierunku licencjackim, tutor SI w sekwencji statystyki, kształcenie kliniczne i doradcze, w którym SI pojawia się jako pytanie zawodowe, oraz dane sondażowe o tym, co studenci psychologii wiedzą i w co wierzą. Badania, które wykorzystują studentów psychologii jako próbę wygody dla pytania o studentów w ogóle, nie są dowodem o dyscyplinie, a tę różnicę warto za każdym razem nazwać.

## Dlaczego psychologia dominuje w literaturze

Trzy warunki wyjaśniają ten wolumen. Wydziały psychologii prowadzą pule uczestników, więc rekrutacja kilkuset [[undergraduate-education|studentów]] do wypełnienia ankiety kosztuje niemal nic. Kultura badań nad nauczaniem i uczeniem się jest w tej dyscyplinie dobrze ugruntowana, co daje nauczycielom akademickim drogę do publikowania prac na poziomie kursu — drogi, którą medycyna i prawo prowadzą głównie przez akredytację. A konstrukty, które ta dziedzina bada — motywacja, poczucie własnej skuteczności, informacja zwrotna, [[critical-thinking|myślenie krytyczne]] — to te same konstrukty, które literatura o SI chce mierzyć, co czyni psychologię naturalnym miejscem rozwijania i walidacji narzędzi pomiarowych.

Rezultatem jest literatura, w której dyscyplina jest scenerią, a nie przedmiotem. Sondaż wśród 991 studentów na pięciu uniwersytetach, z których 300 to studenci psychologii, mówi, jak studenci w ogóle korzystają z SI; nie mówi, czy dyplom z psychologii powinien wymagać kursu statystyki, na którym narzędzie jest zakazane. Oba pytania warto zadawać, a to drugie jest celem tego rozróżnienia.

## Dowody na poziomie kursu

Najklarowniejsze badanie kursowe dotyczy [[assessment|projektowania oceniania]]. [[richmond-nicholls-genai-psych-feedback-ai-literacies|Richmond i Nicholls]] zastąpili [[peer-assessment|ocenianie rówieśnicze]] ChatGPT na drugim roku psychologii w ramach „Media Assignment", gdzie studenci przekładają opublikowany artykuł na komunikat medialny i wideo dla odbiorcy laickiego, a przeprojektowanie dotyczy tego, o co prosi zadanie, a nie tego, czy narzędzie jest dozwolone.

Generowanie oceniania to drugi wątek. [[baudin-ai-generated-mcq-psychology-exams-2025|Baudin]] polecił ChatGPT-4 napisanie 80 pozycji wielokrotnego wyboru na kurs psychologii eksperymentalnej i przepuścił je przez pełny aparat psychometryczny z udziałem 120 studentów: spójność wewnętrzna akceptowalna, stabilność test-retest umiarkowana, 11.25% pozycji o słabej dyskryminacji oraz rozkład według Blooma: 73.75% pamięci odtwórczej wobec 8.75% analizy lub ewaluacji. Pozycje były rzetelnym dowodem na to, że studenci potrafią nazywać rzeczy, i milczały o tym, czy potrafią zaprojektować badanie.

Statystyka to trzeci i najlepiej udokumentowany dowodowo wątek. [[ai-tutor-statistical-programming-adoption-2026|Préau i współpracownicy]] wdrożyli celowo zbudowanego „R-Tutor" na semestralnym kursie programowania w R dla studentów psychologii na Uniwersytecie w Tybindze, w prerejestrowanym [[longitudinal-research|planie podłużnym]], z tutorem promptowanym tak, by prowadził, a nie odpowiadał.

Jeden tom pod redakcją ujmuje to samo pytanie kurs po kursie, a nie badanie po badaniu. [[integrating-generative-ai-in-psychology-courses|Integrating Generative AI in Psychology Courses]] gromadzi dwadzieścia jeden opisów Society for the Teaching of Psychology, uporządkowanych według kursu, który nauczyciel zaraz poprowadzi: podstawowe i przekrojowe, kliniczne i doradcze oraz [[research-methods-aied|metody badawcze]] ze statystyką. Ich rozdziały są relacjami praktyków, a nie badaniami, i są nierówno udokumentowane, ale dostarczają tego, czego literatura eksperymentalna w tym miejscu dostarczyć nie może, mianowicie projektów, które zadziałały w konkretnych salach. Powtarzają się w nich trzy zobowiązania: etapowanie dostępu, by studenci mieli względem czego oceniać narzędzie; wymaganie weryfikacji i czynienie jej widoczną; oraz traktowanie osądu nauczyciela o tym, kiedy narzędzia nie używać, jako zamierzonego rezultatu.

## Kształcenie kliniczne i doradcze

Psychologia kliniczna to miejsce, w którym SI wchodzi jako pytanie zawodowe, a nie jako pomoc w nauce. Dwa badania tutaj dzielą się wzdłuż tej linii: jedno o tym, co symulowany klient robi ze stażystą, drugie o tym, jak bardzo stażyści różnią się między sobą.

[[akkurt-counselor-trainees-chatgpt-simulated-client-2025|Akkurt, Maurya i Brown]] użyli GPT-4o jako symulowanego klienta dla stażystów doradztwa. Dziewięć transkrypcji i czteroosobowa grupa fokusowa to cienki dowód, ale wzorzec jest konkretny: [[simulation|symulator]] obniżał lęk przed występem i budował pewność siebie, podczas gdy klient zgadzał się zbyt łatwo, nie niósł żadnego niuansu emocjonalnego i pozostawał kulturowo neutralny — usuwając dokładnie tę dynamikę oporu i tożsamości, której kształcenie doradcze istnieje po to, by ją ćwiczyć.

[[armagan-bogatekin-ai-attitudes-psychology-trainees-2026|Armagan-Bogatekin]] modelował 286 studentów psychologii i stażystów psychoterapii w sześciu domenach i znalazł w każdej z nich trzy lub cztery klasy ukryte. Nie ma przeciętnego stażysty: sceptycyzm, lęk przed uczeniem się, lęk o pracę i troska o ryzyko tworzą odrębne profile, a profile różnią się w zależności od tego, czy narzędzie jest pomocą w informacji zwrotnej, czy narzędziem rekomendującym leczenie.

Drugie badanie z symulowanym klientem przesuwa się od lęku ku ocenianiu. [[bernal-suarez-virtual-patient-suicide-risk-assessment-2026|Bernal-Suárez i González-Martín (2026)]] poprosili 21 studentów ostatniego roku o przeprowadzenie wywiadu z pacjentem-LLM i ocenę skali Columbia: pewność siebie wzrosła, ale 38.1% zakwalifikowało pacjenta poniżej kategorii wysokiego ryzyka, a kodowanie transkrypcji rozdzieliło błędy między pytania, których nigdy nie zadano, i ujawnienia później wycofane.

## Co studenci psychologii wiedzą, w co wierzą i co robią

Dowody po stronie studentów to największa część tej literatury i najmniej specyficzna dla dyscypliny.

Wiedza i osąd: [[mental-health-literacy-students-llms-2026|Richter i współpracownicy]] polecili 150 studentom psychologii zaklasyfikować 30 twierdzeń o zdrowiu psychicznym i porównali ich wyniki z czterema LLM-ami po 80 przebiegów każdy; [[reed-ai-literacy-ethical-judgment-scenarios-2026|Reed i współpracownicy]] sprawdzali, czy [[ai-literacy|kompetencje w zakresie SI]] przewidują stosowany osąd etyczny u 531 studentów przy użyciu sześciu winiet.

Dyspozycje: [[critical-genai-use-predictors|Hefter, Paaßen i Berthold]] wykazali, że krytyczne korzystanie z generatywnej SI jest przewidywane przez wiedzę mierzoną zarówno przez [[self-report-measures|samoopis]], jak i przez test obiektywny. Orientacja epistemiczna i wartości intelektualne odpowiadały za resztę; [[hu-psychological-predictors-continued-chatgpt-use-2026|Hu]] stwierdził, że dalsze korzystanie jest mediowane przez [[trust|zaufanie]] i akademickie [[self-efficacy|poczucie własnej skuteczności]], przy czym [[anxiety-and-stress|lęk związany z SI]] osłabiał pierwsze ogniwo; [[hawkins-feedback-literacy-ai-essay-writing|Hawkins i współpracownicy]] stwierdzili, że umiejętność korzystania z informacji zwrotnej była jedynym istotnym predyktorem oceny eseju (β = 0.46) w symulowanym zadaniu pisania wspomaganego przez SI.

Korzystanie: [[burke-ai-proliferation-college-students-replication-2026|Burke i współpracownicy]] przebadali 991 studentów na pięciu uniwersytetach i stwierdzili korzystanie na poziomie 81%, przy czym nauka wyparła pisanie jako najczęstsze zadanie, a 30.2% studentów, którzy nazywają korzystanie z SI oszukiwaniem, i tak z niego korzysta.

Każde z tych badań dotyczy studentów, którzy przypadkiem są studentami psychologii. To jest przewaga tej dyscypliny jako miejsca badań i jej słabość jako literatury.

## Psychologia, którą badania zapożyczają

Badania nad SI w edukacji opierają się na niewielkim zbiorze teorii psychologicznych zbudowanych długo przed nimi. Warto je nazwać, ponieważ każda z nich przewiduje coś innego w kwestii tego, czy narzędzie pomaga.

[[cognitive-offloading|Odciążanie poznawcze]] mówi, że narzędzie, które usuwa wysiłek, usuwa wraz z nim uczenie się. [[productive-failure|Produktywna porażka]] mówi, że zmaganie przed odpowiedzią to miejsce, w którym dzieje się nauczanie. [[scaffolding|Rusztowanie]] mówi, że pomoc musi być zaplanowana w czasie i wycofywana, a nie po prostu dostarczana. Badanie może cytować wszystkie trzy i nadal zaprojektować narzędzie, które nie spełnia żadnej z nich — dlatego teoria należy do sekcji metod, a nie do wprowadzenia.

Trzy kolejne wprowadzają w pole widzenia osobę i grupę. [[mindset|Nastawienie]] pyta, czy zdolność jest traktowana jako stała, [[belonging|przynależność]] pyta, czy student liczy się jako członek, a [[theory-of-planned-behavior|teoria planowanego zachowania]] pyta, czy zadeklarowana intencja staje się działaniem. Każda wyjaśnia inną porażkę — studenta, który się poddaje, studenta, który się wycofuje, studenta, który mówi właściwą rzecz, a robi coś innego — i żadna nie jest właściwością narzędzia.

Najczęściej powracające tu ramy to ramy poznania jednostkowego: [[self-regulated-learning|samoregulowane uczenie się]] i [[metacognition|metapoznanie]], poczucie własnej skuteczności, [[self-determination-theory|teoria autodeterminacji]] w odniesieniu do motywacji oraz [[feedback|informacja zwrotna]] w wariancie [[feedback-literacy|umiejętności jej wykorzystania]]. Badania z powyższej sekcji są typowe dla tego wzorca: każde bierze konstrukt z tej rodziny, mierzy go jako mechanizm i raportuje, w którą stronę biegnie ścieżka. Akkurt jest wyjątkiem i tym ciekawszym: to projekt [[situated-learning|usytuowany]], w którym stażysta ćwiczy praktykę, a nie przyswaja twierdzenie.

Warto wskazać dwa ograniczenia. Teoria jest zwykle importowana jako rama i rzadko testowana wobec konkurencyjnej, co dokumentuje słabość opisana w [[theory-development-aied|rozwoju teorii w edukacji z SI]]. A jednostkowa jednostka analizy jest sporna: ujęcia [[sociocultural-learning|socjokulturowe]] i [[activity-theory-aied|teorii aktywności]], wraz z [[distributed-cognition|poznaniem rozproszonym]], umieszczają uczenie się w sali, a nie w głowie, co zmienia to, co robi chatbot. [[learning-theories|Teorie uczenia się]] zawierają mapę, a [[cognitive-psychology|psychologia poznawcza]] — maszynerię, którą zakłada większość tych badań.

Kiedy praca mówi „rusztowanie" albo „myślenie krytyczne", zapytaj, o wersję której teorii chodzi: to słowo robi inną pracę w każdej z nich.

## Wnioski dla nauczycieli psychologii

- **Zdecyduj, po co jest dyplom, zanim zdecydujesz, co SI może robić.** Absolwent psychologii musi umieć ocenić dowody, zaprojektować badanie i zinterpretować statystykę. Jeśli to są efekty kształcenia, pytanie o ocenianie brzmi, które zadania nadal mogą dostarczyć ich dowodów.
- **Użyj kursu statystyki jako przypadku testowego.** Ma najsilniejsze dowody interwencyjne w dyscyplinie (R-Tutor) i najwyraźniejszą pokusę, by użyć SI jako kalkulatora, a nie tutora.
- **Audytuj wygenerowane banki pozycji na poziomie Blooma, a nie rzetelności.** Bank Baudina był rzetelny i w większości odtwórczy.
- **W kształceniu klinicznym ucz narzędzia i granicy razem.** Profile stażystów się różnią, a narzędzie rekomendujące leczenie podnosi pytanie o tożsamość zawodową, na które żadne szkolenie w zakresie możliwości nie odpowiada.
- **Nie generalizuj z prób z puli uczestników na własny kurs.** Ogólne ustalenia opisują studentów; twój kurs jest decyzją projektową.

## Częste nieporozumienia

- **„Studenci psychologii są reprezentatywni dla studentów w ogóle."** Są wygodni, nie reprezentatywni, a badania, które ich wykorzystują, zwykle to mówią.
- **„SI w edukacji psychologicznej dotyczy głównie narzędzi klinicznych."** Największa część badań dotyczy [[writing-education|pisania]], informacji zwrotnej i nawyków uczenia się; narzędzia kliniczne to mały, niedawny i odrębny wątek.
- **„Rzetelne wygenerowane pozycje to pozycje użyteczne."** Rzetelność bez pokrycia efektów wyższego rzędu daje dobrze zmierzony test niewłaściwej rzeczy.
- **„Stażyści są albo za SI, albo przeciw niej."** Dowody z klas ukrytych mówią o czterech lub więcej profilach w każdej domenie, różniących się w zależności od narzędzia.
