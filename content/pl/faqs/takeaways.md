---
title: "Jakie są najważniejsze wnioski z badań nad SI w edukacji i co powinniśmy robić inaczej?"
created: "2026-12-11T20:33:00-05:00"
updated: "2026-12-12T20:30:00-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
contributors: [editor]
confidence: high
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
ai_assist:
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-11"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

## Jeśli masz tylko minutę

Prawdopodobnie najważniejszy wniosek z [[ai-education|badań nad SI w edukacji]] jest taki, że **SI może pomóc Ci lepiej wypaść na zadaniu, a jednocześnie uczynić Cię mniej zdolnym do wykonania podobnej pracy samodzielnie.**

Może też pomóc Ci nauczyć się rzeczy, których wcześniej nie potrafiłeś robić.

Załóżmy na przykład, że dałeś prawie 1 000 [[secondary-education|uczniów szkół średnich]] kilka zadań matematycznych do przećwiczenia. Część uczniów mogła korzystać z podręczników i notatek, część mogła dodatkowo używać ogólnego [[conversational-ai|chatbota]] SI, a trzecia grupa miała dostęp do [[intelligent-tutoring|tutora SI]] zaprojektowanego z pomocą ich nauczycieli.

**Która grupa, Twoim zdaniem, wypadłaby najlepiej na późniejszym egzaminie, na którym nikt nie mógłby korzystać z SI?**

Oto, co stwierdzili [[generative-ai-guardrails-harm-learning|Bastani i współpracownicy (2025)]].

| Uczniowie, którzy korzystali z… | Wynik na zadaniach ćwiczeniowych | Wynik na późniejszym egzaminie bez SI |
| --- | --- | --- |
| Brak SI | Grupa porównawcza | Grupa porównawcza |
| Ogólnego chatbota SI | o 48% wyższy | o 17% niższy |
| Tutora SI zaprojektowanego do wspierania uczenia się | o 127% wyższy | Brak istotnej różnicy |

Oba narzędzia SI działały na tym samym modelu bazowym (GPT-4). Nauczyciele pomogli zaprojektować jedno z nich tak, by dawało podpowiedzi, przewidywało typowe błędy i prowadziło uczniów przez zadania. Drugie było podobne do tego, z czym uczniowie mogą się spotkać, korzystając z ogólnego chatbota. Wartości procentowe to różnice względem grupy, która ćwiczyła bez SI.

Przy okazji zauważ, że nawet uczniowie, którzy wypadli **o 127% lepiej** na zadaniach ćwiczeniowych, nie wypadli istotnie lepiej na egzaminie.

W innym jednak [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|eksperymencie ze studentami fizyki]], studenci korzystający ze specjalnie zaprojektowanego tutora SI osiągnęli ponad dwukrotnie wyższy medianowy [[learning-gains|przyrost uczenia się]] niż studenci uczestniczący w zajęciach z [[active-learning|aktywnym uczeniem się]], i to w krótszym czasie. Dotyczyło to dwóch konkretnych lekcji, a uczenie się mierzono krótko po nich.

Czy więc SI pomaga w uczeniu się, czy szkodzi?

Cóż, czy pomoc drugiej osoby w pracy domowej pomaga w uczeniu się, czy szkodzi?

To zapewne w sporej mierze zależy od tego, co robisz Ty i co robi ta druga osoba.

Gdybym miał sprowadzić wnioski z tysięcy artykułów badawczych do kilku zaleceń, byłyby one następujące.

- **Zwracaj uwagę na to, czego osoba korzystająca z SI się uczy.** Pomyślne ukończenie zadania edukacyjnego i nauczenie się czegoś z tego zadania to dwie różne rzeczy.
- **Używaj SI do tworzenia dodatkowych okazji do ćwiczenia, otrzymywania [[feedback|informacji zwrotnej]], zgłębiania pomysłów i stosowania tego, czego się uczysz.** Uważaj zwłaszcza na używanie jej do eliminowania takich okazji.
- **Nie zakładaj, że rozpoznasz, kiedy SI się myli albo kiedy stajesz się od niej nadmiernie zależny.** W obu tych rzeczach nie jesteśmy szczególnie dobrzy (zob. [[automation-bias|stronniczość automatyzacji]] i [[metacognition|metapoznanie]]).
- **Przemyśl na nowo niektóre z naszych dotychczasowych praktyk edukacyjnych.** SI obnaża problemy w tym, jak tradycyjnie uczyliśmy, ocenialiśmy, motywowaliśmy i wspieraliśmy studentów.
- **Dowiedz się więcej o tym, jak ludzie się uczą.** Rozumienie uczenia się, motywacji, ludzkich zachowań i skutecznego nauczania prawdopodobnie posłuży Ci dłużej niż znajomość obsługi dowolnego konkretnego narzędzia SI.

## Kim jesteś?

- [Jestem studentem](#jeśli-jesteś-studentem)
- [Jestem wykładowcą lub nauczycielem](#jeśli-jesteś-wykładowcą-lub-nauczycielem)
- [Jestem rodzicem lub opiekunem](#jeśli-jesteś-rodzicem-lub-opiekunem)
- [Projektuję materiały dydaktyczne](#jeśli-projektujesz-materiały-dydaktyczne)
- [Prowadzę rozwój kadry lub szkolenia zawodowe](#jeśli-prowadzisz-rozwój-kadry-lub-szkolenia-zawodowe)
- [Tworzę oprogramowanie edukacyjne lub narzędzia SI](#jeśli-tworzysz-oprogramowanie-edukacyjne-lub-narzędzia-si)
- [Jestem administratorem edukacyjnym lub decydentem](#jeśli-jesteś-administratorem-edukacyjnym-lub-decydentem)
- [Prowadzę badania edukacyjne](#jeśli-prowadzisz-badania-edukacyjne)

Sugestie dla pozostałych grup też mogą się okazać przydatne.

## Jeśli jesteś studentem

**W skrócie.** Część z najbardziej kuszących sposobów wykorzystania SI, by ułatwić sobie szkołę, może również utrudnić Ci sukces na kolejnych kursach i w karierze. Na szczęście istnieją dość proste sposoby korzystania z SI, które rzeczywiście mogą pomóc Ci nauczyć się więcej i lepiej wykorzystać czas nauki.

### Ile tak naprawdę się uczysz?

Pomyśl o ostatnim zadaniu, które ukończyłeś z pomocą SI.

- Gdybyś musiał jutro wykonać podobne zadanie bez SI, jak dobrze by Ci poszło?
- Czy potrafiłbyś wyjaśnić swoje odpowiedzi komuś innemu? Czy potrafiłbyś wyjaśnić, dlaczego niektóre odpowiedzi alternatywne byłyby błędne?
- Gdyby SI udzieliła Ci błędnej odpowiedzi, jak prawdopodobne jest, że byś to zauważył?
- Czy zdarzyło Ci się dobrze wypaść na pracy domowej, a potem być zaskoczonym słabym wynikiem egzaminu z tego samego materiału?

Zanim przeczytasz dalej, możesz spróbować odpowiedzieć na jedno z pytań z tego zadania, nie zaglądając do wcześniejszych odpowiedzi.

Jak Ci poszło?

### „Ale ja rozumiałem wszystko, co SI mi wyjaśniła.”

Prawdopodobnie tak było. Niestety, rozumienie czegoś w trakcie czyjegoś wyjaśnienia nie oznacza jeszcze, że potrafisz to później przywołać lub zastosować.

Czy zdarzyło Ci się patrzeć, jak ktoś gra na instrumencie, uprawia sport, rysuje albo rozwiązuje zadanie matematyczne, i pomyśleć, że wygląda to dość łatwo, dopóki sam nie spróbowałeś?

Coś podobnego dzieje się podczas nauki. Ponowne czytanie notatek, oglądanie filmów i czytanie wyjaśnień generowanych przez SI mogą dawać mylące *poczucie wiedzy*.

Psychologowie badają to w ramach [[metacognition|metapoznania]] (zdolności do monitorowania i regulowania własnego myślenia i uczenia się).

W jednym z [[kreijkes-llm-note-taking-reading-comprehension-2026|badań z udziałem uczniów z siedmiu szkół średnich]] uczniowie uczyli się o wydarzeniach historycznych, robiąc notatki, rozmawiając z chatbotem SI albo robiąc jedno i drugie.

Uczniowie uznali korzystanie z chatbota za łatwiejsze, przyjemniejsze i bardziej pomocne niż robienie notatek.

Trzy dni później uczniowie osiągnęli wyższe wyniki po robieniu notatek niż po samym korzystaniu z chatbota **we wszystkich trzech miarach uczenia się**, w tym w [[reading-education|rozumieniu czytanego tekstu]].

Niestety, to, jak bardzo *czujesz*, że się uczysz, niekoniecznie dobrze wskazuje, jak wiele się faktycznie uczysz.

### „Po co mam się tego uczyć, skoro SI może to zrobić za mnie?”

To naprawdę dobre pytanie i Twoi wykładowcy powinni być przygotowani na odpowiedź.

Z pewnością są rzeczy, których nauce prawdopodobnie nie będziesz musiał poświęcać tyle czasu w przyszłości.

Załóżmy jednak, że zatrudniasz kogoś do przygotowania rozliczenia podatkowego, zaprojektowania mostu, zdiagnozowania schorzenia albo stworzenia oprogramowania dla Twojej firmy.

Czy czułbyś się dobrze, zatrudniając kogoś, kto potrafi poprosić SI o wykonanie tych rzeczy, ale nie potrafi Ci powiedzieć, czy wyniki są poprawne?

Jedna z trudności w stawaniu się [[reducing-over-reliance|nadmiernie zależnym od SI]], gdy dopiero uczysz się czegoś nowego, polega na tym, że możesz pomijać niektóre z tych doświadczeń, które z czasem pozwoliłyby Ci skutecznie korzystać z SI i rozpoznawać jej błędy.

Im więcej wiesz o danym przedmiocie, tym bardziej użyteczna może być dla Ciebie SI.

### Kilka sugestii dotyczących nauki z SI

**1. Najpierw spróbuj sam odpowiedzieć na pytanie.**

Nawet jeśli jesteś dość pewien, że odpowiesz źle.

Próba odpowiedzi na pytanie może pomóc Ci dostrzec luki w rozumieniu i dać coś konkretnego, czego szukać, gdy dostaniesz informację zwrotną.

Jeśli zupełnie nie wiesz, od czego zacząć, poproś o [[worked-examples|przepracowany przykład]] rozwiązania podobnego zadania.

**2. Niech SI Cię przepytuje, zamiast tylko Ci wyjaśniać.**

Jedną z najskuteczniejszych strategii nauki jest [[retrieval-spacing-interleaving|praktyka przywoływania]] (sprawdzanie się).

Możesz na przykład wypróbować następujące polecenie na materiale, którym wolno Ci się dzielić.

> Uczę się do egzaminu wprowadzającego z psychologii. Zadawaj mi po jednym pytaniu na podstawie tych celów uczenia się. Uwzględnij sytuacje, w których muszę zastosować to, czego się nauczyłem. Poczekaj na moją odpowiedź, zanim udzielisz informacji zwrotnej. Jeśli coś pomyliłem, pomóż mi zrozumieć dlaczego. Od czasu do czasu zadaj mi inne pytanie o coś, co wcześniej pominąłem.

Prawdopodobnie uznasz to za trudniejsze niż polecenie SI wygenerowania przewodnika do nauki.

To częściowo powód, by to robić.

**3. Wykorzystaj SI, by ustalić, dlaczego popełniasz błąd.**

> Oto jak próbowałem rozwiązać to zadanie. W którym momencie zacząłem błądzić? Nie rozwiązuj na razie reszty zadania za mnie.

**4. Rozłóż naukę na kilka dni.**

Poproś SI o pomoc w zaplanowaniu kilku krótszych sesji nauki. Od czasu do czasu wracaj do materiału z wcześniejszej części semestru.

Umiejętność odpowiedzi na pytanie pięć minut po nauce jest znacznie łatwiejszym osiągnięciem niż umiejętność odpowiedzi na nie dwa tygodnie później.

**5. Zasięgnij drugiej opinii (zwłaszcza gdy SI się z Tobą zgadza).**

Narzędzia SI czasami zgadzają się z użytkownikami, nawet gdy ci się mylą (zob. [[ai-sycophancy|sykofancja SI]]).

Sprawdzaj ważne informacje w podręczniku, materiałach kursowych, źródłach pierwotnych, u wykładowców, tutorów itd.

**6. Ustal, jakie użycie SI jest dozwolone przy każdym zadaniu.**

Coś, co jest zachęcane na jednym kursie, może być uznane za oszustwo na innym. Nawet w ramach tego samego kursu właściwe użycie SI może się różnić w zależności od zadania.

A jeśli korzystasz z SI, bo jesteś przytłoczony, zdezorientowany, masz zaległości albo boisz się oblania, rozważ poinformowanie wykładowcy, że masz trudności. Możesz mieć znacznie więcej opcji [[help-seeking|uzyskania pomocy]], niż Ci się wydaje.

### Coś do wypróbowania w tym tygodniu

Przed następnym egzaminem przewidź, jaką ocenę otrzymasz. Następnie rozwiąż egzamin próbny bez zaglądania do notatek i bez pomocy SI.

Porównaj przewidywany i rzeczywisty wynik.

Możesz dowiedzieć się czegoś znacznie bardziej przydatnego o przygotowaniu do egzaminu, niż dałoby Ci spędzenie tego samego czasu na ponownym czytaniu notatek.

**Zobacz też**

- [[study-with-ai|Jak wykorzystywać SI do skutecznej nauki?]]
- [[prepare-students-ai-careers|Jak przygotować się do kariery związanej z SI?]]
- [[verify-ai-output|Jak weryfikować informacje generowane przez SI?]]
- [[cognitive-offloading|Odciążanie poznawcze]]
- [[help-seeking|Szukanie pomocy]]
## Jeśli jesteś wykładowcą lub nauczycielem

**W skrócie.** Gdybym miał wskazać jedną rzecz, którą zalecałbym zrobić w odpowiedzi na SI, byłoby to przemyślenie na nowo, co studenci faktycznie muszą zrobić, by zdać Twój kurs. Jak blisko odpowiada to temu, czego chcesz ich nauczyć?

### Mały eksperyment myślowy

Wyobraź sobie studenta, który robi następujące rzeczy.

- Nie chodzi na Twoje wykłady i nie ogląda Twoich [[video-education|filmów instruktażowych]].
- Nie czyta zadanych lektur.
- Używa SI do wykonania większości prac domowych, esejów i wpisów w dyskusjach.
- Wkuwa dość informacji, by zdać pozostałe kartkówki i egzaminy.
- Kończy semestr z relatywnie niewielką dodatkową wiedzą lub umiejętnościami.

Jaką ocenę ten student mógłby potencjalnie otrzymać w Twoim kursie?

Piątkę? Czwórkę? Trójkę?

Wyobraź sobie teraz innego studenta, który czyta wszystkie lektury, chodzi na zajęcia, zmaga się z zadaniami, popełnia błędy, otrzymuje informację zwrotną i w ciągu semestru istotnie poprawia swoje rozumienie i umiejętności.

Czy ten student mógłby potencjalnie otrzymać niższą ocenę niż pierwszy?

Jeśli tak, warto przemyśleć niektóre aspekty projektowania kursu i praktyk oceniania.

Przy okazji, pewna wersja tego problemu istniała na długo przed ChatGPT.

### „Moim największym problemem z SI jest to, że studenci jej używają, żeby oszukiwać.”

To z pewnością uzasadniona obawa.

Wyobraź sobie jednak, że jutro ktoś wynajduje całkowicie dokładny [[ai-detection|detektor SI]], który działa z każdym obecnym i przyszłym narzędziem SI.

Jaki odsetek Twoich studentów zrobiłby teraz następujące rzeczy?

- Przeczytał zadane lektury?
- Zaczął wcześniej pracować nad zadaniami?
- Uczył się skuteczniej?
- Szukał pomocy, gdy napotyka trudności?
- Zastosował informację zwrotną, którą mu dajesz?
- Zapamiętał i wykorzystał to, czego się nauczył, pół roku po ukończeniu kursu?

Wyeliminowanie jednego sposobu unikania nauki niekoniecznie sprawia, że studenci podejmują działania, które pomogłyby im się uczyć.

I oczywiście nie mamy obecnie niczego, co przypominałoby całkowicie dokładny detektor SI. Istniejące detektory mogą błędnie rozpoznawać tekst pisany przez człowieka, nie rozpoznawać tekstu wygenerowanego przez SI i nieproporcjonalnie dotykać niektórych grup studentów. Zalecałbym, by nie używać wyników detektorów do ustalania, że student oszukiwał.

Zob. [[should-we-use-ai-detectors|Czy powinniśmy używać detektorów SI?]].

### Przemyśl na nowo, co oceniają Twoje zadania

Załóżmy, że jednym z Twoich celów uczenia się jest to, by studenci potrafili ocenić wiarygodność informacji.

Wymagasz, by studenci napisali pracę badawczą wykorzystującą pięć źródeł naukowych.

Wcześniej, wykonując to zadanie, studenci musieli prawdopodobnie zrobić wszystko z poniższych.

1. Zidentyfikować pytanie badawcze.
2. Wyszukać istotne informacje.
3. Przeczytać i porównać wiele źródeł.
4. Ocenić wiarygodność tych źródeł.
5. Pogodzić sprzeczne ustalenia.
6. Rozwinąć i przekazać argument oparty na dowodach.

SI może teraz potencjalnie wykonać wszystkie sześć tych kroków.

Nawet jeśli powstała praca jest znakomita, ile możesz wywnioskować o umiejętności studenta wykonania którejkolwiek z tych czynności?

To kwestia [[assessment-validity|trafności oceniania]].

Możesz rozważyć włączenie niektórych z poniższych działań do zadania.

| Zamiast opierać się wyłącznie na… | Możesz też poprosić studentów, by… |
| --- | --- |
| Bibliografii | Wyjaśnili, dlaczego włączyli jedno źródło, a odrzucili inne. |
| [[meta-analysis-systematic-review|Przeglądzie literatury]] | Pogodzili dwa pozornie sprzeczne ustalenia badawcze. |
| Rozwiązanym zadaniu matematycznym | Zdiagnozowali błąd w rozwiązaniu kogoś innego. |
| Sprawozdaniu laboratoryjnym | Wyjaśnili nieoczekiwany wynik i zaproponowali kolejny eksperyment. |
| Programie komputerowym | Zmodyfikowali program w odpowiedzi na nowe wymaganie. |
| Wpisie w dyskusji | Odpowiedzieli na konkretny zarzut kolegi i przemyśleli swoje pierwotne stanowisko. |
| Pracy końcowej | Wyjaśnili dwie istotne poprawki, które wprowadzili, i dlaczego. |

Oczywiście SI może potencjalnie pomóc studentom także w wykonaniu tych dodatkowych działań.

To jeden z powodów, dla których nie poświęcałbym zbyt wiele czasu na wymyślanie zadań całkowicie odpornych na SI. Zamiast tego staraj się zbierać kilka różnych rodzajów dowodów uczenia się studentów, w tym okazje do pokazania rozumienia w warunkach odpowiednich dla ocenianej umiejętności.

W [[asynchronous-online-courses-ai|asynchronicznym kursie online]] może to obejmować krótkie indywidualne konsultacje, dostępne nagrane wyjaśnienia, interaktywne przypadki albo okresowe okazje do zastosowania wcześniej poznanego materiału w nieznanych sytuacjach.

Zob. [[redesign-assessment-ai-era|Przeprojektowanie oceniania w erze SI]].

### Przemyśl na nowo, dlaczego Twoi studenci używają SI

Jeśli student używa SI, żeby wykonać za niego Twoje zadania, co powoduje to zachowanie?

Być może student…

- Widzi niewielki związek zadania z czymś istotnym.
- Uważa, że wszyscy inni używają SI.
- Czekał do ostatniej chwili.
- Nie wierzy, że potrafi pomyślnie wykonać zadanie.
- Pracuje na dwóch etatach i opiekuje się członkami rodziny.
- Nie wie, jak się uczyć ani jak zacząć.
- Bardziej boi się utraty punktów niż tego, że się nie nauczy.
- Odkrył, że może dostać lepszą ocenę, jeśli SI wykona zadanie.

Czy ta sama interwencja zadziałałaby równie dobrze dla wszystkich tych ośmiu studentów?

Prawdopodobnie nie.

Kilka dobrze ugruntowanych teorii psychologicznych może pomóc przemyśleć te kwestie.

| Teoria lub rama | Pytania, które możesz zadać o swój kurs |
| --- | --- |
| [[self-determination-theory|Teoria autodeterminacji]] | Czy studenci mają istotne wybory? Okazje do doświadczenia sukcesu? Więzi z innymi ludźmi? |
| [[theory-of-planned-behavior|Teoria planowanego zachowania]] | Co studenci sądzą o używaniu SI? Co myślą, że robią ich koledzy? Jak zdolni czują się do samodzielnego wykonania pracy? |
| [[self-efficacy|Poczucie własnej skuteczności]] | Czy studenci mają wystarczające dowody, że mogą odnieść sukces własnym wysiłkiem? |
| [[self-regulated-learning|Samoregulowane uczenie się]] | Czy studenci nauczyli się planować, monitorować swoje rozumienie, szukać pomocy i korygować strategie nauki? |
| [[belonging|Przynależność społeczna]] | Czy studenci czują się komfortowo, przyznając, że mają trudności? |

Sugerują one znacznie więcej możliwości przeciwdziałania [[ai-misuse-learning-harm|niewłaściwemu użyciu SI]] niż samo dodanie kolejnego akapitu do sylabusa.

Jeśli na przykład do niewłaściwego użycia SI przyczynia się prokrastynacja, możesz poprosić studentów o wykonanie pierwszych pięciu minut dużego zadania na zajęciach albo w ramach wcześniejszej aktywności online.

Jeśli studenci wątpią w swoją zdolność do sukcesu, pokaż przykłady zmagań i poprawy wcześniejszych studentów, stwórz okazje do ćwiczeń o niskich stawkach i informację zwrotną, której naprawdę mogą użyć, zanim otrzymają ocenę końcową.

### „Ale studenci będą używać SI w swojej karierze. Czy nie powinniśmy pozwolić im używać jej już teraz?”

Często tak.

Rozważ jednak różnicę między tym, czego doświadczony księgowy, a czego początkujący student rachunkowości może się nauczyć, używając SI do przygotowania sprawozdania finansowego.

Księgowy może zaoszczędzić czas na wykonaniu czegoś, czego już się nauczył robić. Student może zaoszczędzić czas, unikając czynności, przez którą nauczyłby się to robić.

Możesz rozróżnić trzy różne cele dydaktyczne.

- **Nauka samodzielnego wykonywania umiejętności.** Studenci ćwiczą i demonstrują umiejętność sami, z odpowiednim wsparciem dydaktycznym.
- **Nauka wykonywania umiejętności z SI.** Uczysz studentów skutecznego korzystania z SI oraz rozpoznawania i poprawiania jej błędów.
- **Nauka tego, kiedy i czy używać SI.** Studenci porównują alternatywy i uzasadniają swoje decyzje.

Wszystkie trzy mogą potencjalnie być celami uczenia się na tym samym kursie.

### Uczyń swoje polityki dotyczące SI bardziej konkretnymi

Zamiast tylko informować studentów, że SI jest dozwolona albo zabroniona, podaj przykłady związane z konkretnym zadaniem.

Na przykład przy pracy badawczej możesz dać studentom takie wytyczne.

- **Zachęcane.** Poproś SI o zaproponowanie możliwych kontrargumentów wobec własnej tezy.
- **Dozwolone z ujawnieniem.** Uzyskaj informację zwrotną o strukturze swojej wersji roboczej i wyjaśnij, które sugestie wykorzystałeś.
- **Niedozwolone.** Oddanie wygenerowanej przez SI analizy źródeł, których nie przeczytałeś.

Wyjaśnij, dlaczego wprowadziłeś te rozróżnienia, odnosząc się do tego, czego studenci się uczą. Zob. [[course-ai-policy|Tworzenie polityki kursu dotyczącej SI]].

### A co z używaniem SI przez Ciebie samego?

Także tu są pewne obiecujące ustalenia.

W [[roy-chatgpt-lesson-preparation-nfer-2024|randomizowanym badaniu obejmującym 68 szkół średnich w Anglii]] nauczyciele przedmiotów ścisłych korzystający z ChatGPT spędzali około 56 minut tygodniowo na przygotowaniu lekcji i materiałów do badanych klas, w porównaniu z 82 minutami w grupie porównawczej. Niezależni recenzenci nie stwierdzili istotnej różnicy w jakości materiałów.

Oto niektóre rzeczy, których wypróbowanie z SI możesz rozważyć.

- Generowanie przykładów i kontrprzykładów trudnego pojęcia.
- Identyfikowanie możliwych błędnych wyobrażeń lub mylących aspektów zadania.
- Opracowywanie dodatkowych zadań ćwiczeniowych z informacją zwrotną.
- Tworzenie przypadków i scenariuszy związanych z zainteresowaniami i celami zawodowymi studentów.
- Proponowanie alternatywnych sposobów wyjaśnienia czegoś, z czym studenci mają trudności.
- Identyfikowanie możliwych niezgodności między Twoimi celami uczenia się, działaniami i ocenianiem.

Byłbym znacznie ostrożniejszy w delegowaniu do SI [[ai-grading-fairness-reliability|oceniania]], [[ai-feedback-at-scale|informacji zwrotnej o istotnych skutkach]] i decyzji o poszczególnych studentach. Sam przeglądaj wygenerowane materiały i chroń [[privacy|prywatność studentów]].

Możesz też przemyśleć, co zrobić z zaoszczędzonym czasem. Czy mógłbyś na przykład poświęcić nieco więcej tego czasu na kontakt ze studentami, którzy inaczej otrzymaliby relatywnie niewiele indywidualnej uwagi?

### Coś do wypróbowania przed następnym semestrem

Wybierz jedno ważne zadanie ze swojego kursu. Wykonaj je samodzielnie z użyciem SI, w warunkach podobnych do tych, jakie mają Twoi studenci.

Następnie zadaj sobie następujące pytania.

1. Co musiałem wiedzieć, by wykonać to zadanie?
2. Z czym mogłem sobie poradzić, nie wiedząc absolutnie nic?
3. Które z tych rzeczy naprawdę chcę, żeby moi studenci się nauczyli?
4. Jakie zmiany mógłbym wprowadzić, by dać studentom więcej ćwiczeń i uzyskać lepsze dowody ich uczenia się?

**Zobacz też**

- [[reducing-over-reliance|Jak powstrzymać studentów przed nadmiernym poleganiem na SI?]]
- [[reduce-ai-cheating|Jak ograniczyć oszukiwanie związane z SI?]]
- [[incorporating-ai-literacy|Jak włączyć kompetencje w zakresie SI do moich kursów?]]
- [[asynchronous-online-courses-ai|SI w asynchronicznych kursach online]]
- [[what-not-to-do-ai-education|Czego edukatorzy powinni unikać w pracy z SI?]]

## Jeśli jesteś rodzicem lub opiekunem

**W skrócie.** Zwracaj co najmniej tyle samo uwagi na to, czego Twoje dziecko staje się zdolne do zrobienia, ile na jego oceny i to, czy odrobiło pracę domową.

### Kiedy powinieneś się zaniepokoić?

Załóżmy, że Twoje dziecko spędzało godzinę na odrabianiu pracy domowej z matematyki, często utykało i czasem prosiło Cię o pomoc.

Teraz odrabia pracę domową w 15 minut, prawie wszystko poprawnie, i rzadko prosi o pomoc.

Czy uznałbyś to za dobrą wiadomość?

Z pewnością mogłaby być. Dziecko mogło rozwinąć znacznie lepsze rozumienie materiału.

Może to jednak też oznaczać, że ktoś albo coś innego wykonuje za nie coraz więcej pracy.

W [[generative-ai-guardrails-harm-learning|dużym eksperymencie z uczniami szkół średnich na lekcjach matematyki]] uczniowie mający dostęp do ogólnego chatbota SI wypadli o 48% lepiej na zadaniach ćwiczeniowych, ale następnie o 17% gorzej na egzaminie bez SI niż uczniowie, którzy ćwiczyli bez niego.

### „Moje dziecko nie powinno potrzebować pomocy z pracą domową.”

Właściwie nauka [[help-seeking|tego, jak i kiedy szukać pomocy]] sama w sobie jest ważną umiejętnością.

Pomyśl o kilku różnych sposobach, w jakie możesz pomóc dziecku nauczyć się jeździć na rowerze.

Możesz trzymać rower, gdy dziecko uczy się równowagi, pokazać, jak używać hamulców, albo pomóc mu wstać po upadku.

Możesz też wsadzić je do przyczepki rowerowej i wozić po okolicy.

Z tą drugą metodą prawdopodobnie zajdziesz znacznie dalej.

Ten sam problem dotyczy pomocy z pracą domową ze strony rodziców, korepetytorów, rodzeństwa i SI.

### Kilka rzeczy, które możesz wypróbować

- Od czasu do czasu poproś dziecko, by nauczyło Cię czegoś, czego niedawno się nauczyło.
- Zapytaj, co początkowo wydawało mu się trudne i co pomogło mu to zrozumieć.
- Poproś, by pokazało Ci przykład czegoś, co SI zrobiła źle.
- Zachęcaj je, by spróbowało rozwiązać zadanie, zanim poprosi o pomoc, gdy jest to właściwe.
- Jeśli dziecko ma trudności, pomóż mu sformułować konkretne pytanie do nauczyciela.
- Zapytaj nauczyciela, jakie użycie SI jest właściwe przy zadaniach, które dziecko wykonuje.
- Ustal, jakie informacje zbiera narzędzie SI, dla jakiego wieku jest przeznaczone i jaki nadzór lub zgoda są wymagane.

Nie musisz znać odpowiedzi, by być pomocny.

Na przykład przy narzędziu odpowiednim dla wieku i zatwierdzonym możesz zadać następujące pytanie.

> Moje dziecko ma trudność ze zrozumieniem, dlaczego 1/4 jest mniejsza niż 1/3. Zaproponuj aktywność, którą możemy wykonać razem, używając rzeczy, które mamy w domu. Uwzględnij kilka pytań, które mogę zadać, by ustalić, co dziecko myśli.

Możecie skończyć na złożeniu dwóch identycznych kartek papieru: jednej na trzy, drugiej na cztery części. Poproś dziecko, by przewidziało, która część będzie większa, zanim położysz jedną na drugiej.

Przy okazji, poproszenie dziecka o wyjaśnienie, co myśli, może być znacznie bardziej pouczające niż samo ustalenie, czy odpowiedziało poprawnie.

### Co jeśli moje dziecko jest oskarżone o używanie SI do oszukiwania?

Zapytaj, jakie dowody są dostępne, co mówiły instrukcje do zadania i czy Twoje dziecko ma okazję wyjaśnić swoją pracę.

Sam [[should-we-use-ai-detectors|wynik detektora SI]] nie może ustalić, że student oszukiwał.

A jeśli Twoje dziecko staje się nadmiernie zależne od SI, spróbuj ustalić dlaczego. [[anxiety-and-stress|Lęk]], trudności z materiałem, brak pewności siebie, presja czasu i niepewność co do oczekiwań mogą wymagać różnych rodzajów wsparcia.

**Zobacz też**

- [[parents-and-families|Rodzice i rodziny]]
- [[ai-guidance-children-under-13|Wytyczne dotyczące korzystania z SI przez dzieci poniżej 13 lat]]
- [[ai-anxiety-wellbeing|Lęk związany z SI a dobrostan]]
## Jeśli projektujesz materiały dydaktyczne

**W skrócie.** Włączając SI do aktywności dydaktycznej, ustal dokładnie, które czynności intelektualne przenosisz na SI, a które zostawiasz uczącemu się.

### Kto się uczy?

Załóżmy, że opracowałeś lekcję online, w której studenci musieli wcześniej zrobić następujące rzeczy.

- Przeczytać kilka artykułów.
- Zidentyfikować najważniejsze idee.
- Porównać różne wyjaśnienia.
- Zorganizować te idee w mapę pojęć.
- Wyjaśnić relacje między pojęciami.

Decydujesz się uczynić lekcję bardziej angażującą i dostępną, włączając narzędzie SI, które streszcza artykuły, identyfikuje główne idee, generuje mapę pojęć i wyjaśnia relacje między pojęciami.

Studenci są zachwyceni. Wykonują aktywność w połowie czasu.

Co stało się z celami uczenia się?

Być może właśnie skutecznie zautomatyzowałeś większość aktywności dydaktycznej.

### „Ale przecież zmniejszamy obciążenie poznawcze.”

Zmniejszanie [[cognitive-load-theory|obciążenia poznawczego]] może z pewnością pomóc, zwłaszcza studentom, którzy nie znają danego przedmiotu.

Skutki dydaktyczne zależą jednak w sporej mierze od tego, *które* czynności poznawcze eliminujesz.

Rozważ na przykład dwa zastosowania SI na kursie historii.

- SI pomaga studentowi poruszać się po słabo uporządkowanym zbiorze dokumentów historycznych.
- SI identyfikuje sprzeczne perspektywy w tych dokumentach i opracowuje interpretację, dlaczego się różnią.

Jeśli cel uczenia się obejmuje interpretowanie sprzecznych relacji historycznych, między tymi dwoma zastosowaniami zachodzi dość istotna różnica.

To samo streszczenie wygenerowane przez SI może być niezwykle pomocne przy jednym celu uczenia się i szkodliwe przy innym.

Zob. [[cognitive-offloading|Odciążanie poznawcze]] i [[worked-examples|Przepracowane przykłady]].

### Przemyśl na nowo, co stanowi interaktywną aktywność dydaktyczną

Jedną z ram, które szczególnie cenię w myśleniu o aktywnościach dydaktycznych wspieranych przez SI, jest [[icap-framework|rama ICAP]] Michelene Chi.

Rozważ cztery różne sposoby włączenia wyjaśnienia wygenerowanego przez SI do lekcji.

| Rodzaj zaangażowania | Przykład |
| --- | --- |
| Pasywne | Przeczytanie wyjaśnienia wygenerowanego przez SI. |
| Aktywne | Zaznaczenie ważnych części wyjaśnienia. |
| Konstruktywne | Opracowanie alternatywnego wyjaśnienia albo wskazanie nieujawnionego założenia. |
| Interaktywne | Wspólna praca z innym studentem nad rozstrzygnięciem sporu o wyjaśnienie, przy rozwijaniu nawzajem swojego rozumowania. |

Sama interakcja z chatbotem niekoniecznie stanowi interaktywne zaangażowanie w rozumieniu tej ramy. Student może prowadzić obszerną rozmowę z narzędziem SI, wnosząc bardzo niewiele własnego, oryginalnego myślenia.

### Projektuj tak, by zależność od wsparcia dydaktycznego malała

Istnieje długa tradycja badań nad [[scaffolding|rusztowaniami]], [[worked-examples|przepracowanymi przykładami]], praktyką poznawczą pod okiem mistrza i ćwiczeniami z przewodnikiem, szczególnie istotna przy projektowaniu aktywności dydaktycznych wspieranych przez SI.

Możesz na przykład zaprojektować sekwencję, w której studenci robią następujące rzeczy.

1. Studiują przykład, jak ktoś rozwiązuje zadanie i wyjaśnia swoje decyzje.
2. Kończą częściowo rozwiązane zadanie.
3. Rozwiązują zadanie z dostępnymi podpowiedziami.
4. Samodzielnie rozwiązują podobne zadanie.
5. Stosują to, czego się nauczyli, w nieznanej sytuacji.
6. Oceniają rozwiązanie wygenerowane przez SI, które zawiera wiarygodny błąd.

SI mogłaby być użyteczna w opracowaniu i wspieraniu każdej z tych aktywności.

Ilość i rodzaj pomocy, której studenci potrzebują, będą się znacznie różnić w zależności od ich [[prior-knowledge|wcześniejszej wiedzy]]. Zmuszanie kompletnego nowicjusza do niekończącego się zmagania, zanim otrzyma jakiekolwiek wyjaśnienie, może być równie szkodliwe jak natychmiastowe udzielenie wszystkich odpowiedzi.

### Przemyśl na nowo, co rozumiesz przez dostępność

SI może zapewnić bardzo użyteczną pomoc w transkrypcji, tłumaczeniu, reprezentacjach alternatywnych, organizacji, czytaniu i komunikacji.

Uważaj z założeniem, że udogodnienie przeszkadza w uczeniu się tylko dlatego, że coś ułatwia.

Jeśli na przykład student używa [[speech-and-voice-technologies|syntezy mowy]] do korzystania z podręcznika do [[biology-education|biologii]], a Twoim celem jest rozumienie oddychania komórkowego, jaki cel edukacyjny spełniałoby utrudnianie temu studentowi dostępu do tekstu?

Odpowiedź może być inna w aktywności zaprojektowanej specjalnie do oceny samodzielnej płynności czytania.

Zob. [[ai-disabled-neurodivergent-learners|Jak SI może wspierać studentów z niepełnosprawnościami i neuroróżnorodnych?]].

### Coś do wypróbowania w następnym projekcie

Dodaj dwie kolumny do istniejącego dokumentu zgodności kursu albo storyboardu.

| Cel uczenia się | Co faktycznie robi uczący się? | Co robi SI? |
| --- | --- | --- |
| Ocenić konkurencyjne wyjaśnienia | Zidentyfikować założenia i zważyć dowody | Dostarczyć alternatywne wyjaśnienia do oceny |
| Zdiagnozować błąd | Zlokalizować i wyjaśnić błąd | Wygenerować przykłady zawierające typowe błędy |
| Komunikować się z klientem | Zadawać pytania i odpowiadać na obawy | Symulować klienta o określonych potrzebach |
| Rozwinąć argument | Wybrać dowody i obronić stanowisko | Podnieść zarzuty i wskazać możliwe słabości |

Jeśli większość czasowników z Twoich celów uczenia się przeniosła się do kolumny SI, warto wrócić do projektu.

**Zobacz też**

- [[designing-ai-into-learning|Projektowanie SI w uczeniu się]]
- [[learning-design|Projektowanie uczenia się]]
- [[transfer-of-learning|Transfer uczenia się]]
- [[universal-design-for-learning|Uniwersalne projektowanie w uczeniu się]]

## Jeśli prowadzisz rozwój kadry lub szkolenia zawodowe

**W skrócie.** Rozważ poświęcenie mniejszej części czasu szkoleń na pokazywanie, co potrafi SI, a większej na pomoc edukatorom w przemyśleniu na nowo, czego wymagają od studentów.

### Jak skuteczne było Twoje ostatnie szkolenie o SI?

Jaki odsetek uczestników zrobił następnie którąś z poniższych rzeczy?

- Zmodyfikował zadanie albo ocenianie.
- Zmienił sposób udzielania informacji zwrotnej.
- Włączył aktywność z zakresu [[ai-literacy|kompetencji w zakresie SI]] do kursu.
- Zmienił sposób reagowania na podejrzenie nieuczciwości akademickiej.
- Zebrał lepsze dowody uczenia się studentów.

Skąd byś to wiedział?

Czasami przyjmujemy takie same założenia o uczeniu się kadry, jakie zachęcamy kadrę do przemyślenia na nowo w odniesieniu do uczenia się studentów.

Robimy prezentację, pokazujemy kilka ciekawych narzędzi, udostępniamy listę zasobów i pytamy uczestników, jak przydatne było dla nich to doświadczenie.

Potem mamy nadzieję, że zastosują to, czego się nauczyli.

### „Kadra musi poczuć się pewniej w korzystaniu z SI.”

Niektórzy z pewnością tak.

Inni mogą potrzebować poczuć się nieco mniej pewnie w odniesieniu do niektórych sposobów, w jakie już z niej korzystają.

W [[ai-literacy-assessment-misalignment|badaniu z udziałem 288 nauczycieli]] badacze porównali samoocenę kompetencji w zakresie SI z wynikami nauczycieli w teście kompetencji w zakresie SI.

Wśród uczestników 43 konsekwentnie oceniało się relatywnie wysoko, wypadając słabiej w teście. Kolejnych 59 wykazywało odwrotny wzorzec. Ogólnie związki między postrzeganą a wykazaną kompetencją były słabe. Badanie było dostępne jako preprint i obejmowało nauczycieli K–12, więc byłbym ostrożny z uogólnianiem dokładnych liczb na kadrę [[higher-ed|uczelni]].

Zwiększanie pewności w korzystaniu z SI i zwiększanie kompetencji w korzystaniu z SI to różne cele rozwoju zawodowego.

### Kilka alternatyw dla tradycyjnego szkolenia z narzędzi SI

**1. Poproś uczestników, by spróbowali wykonać własne zadania z użyciem SI.**

Poproś ich, by ustalili, czego studenci mogliby uniknąć nauczenia się, wciąż pomyślnie wykonując zadanie.

Następnie daj im czas na przeprojektowanie zadania.

**2. Poproś uczestników, by ocenili kilka rzeczywistych przykładów.**

Oto kilka możliwości, w razie potrzeby z użyciem przykładów fikcyjnych albo odpowiednio zanonimizowanych.

- Trzy prace studentów, z których część napisano z pomocą SI.
- Kilka wygenerowanych przez SI pytań wielokrotnego wyboru zawierających różne rodzaje problemów.
- Wygenerowana przez SI informacja zwrotna o celowo wadliwej odpowiedzi studenta.
- Przypadek [[academic-integrity|nieuczciwości akademickiej]] studenta z niejednoznacznymi dowodami.
- Wygenerowany przez SI plan lekcji, który wygląda imponująco, ale daje studentom niewiele okazji do ćwiczeń.

Poproś uczestników, by podejmowali decyzje indywidualnie, zanim omówią je z kolegami.

**3. Włącz przewidywanie i informację zwrotną do swoich szkoleń.**

Przed przedstawieniem ustaleń badawczych poproś uczestników, by je przewidzieli.

Na przykład w [[generative-ai-guardrails-harm-learning|eksperymencie z matematyki w szkole średniej]] uczniowie ćwiczyli z ogólnym chatbotem, specjalnie zaprojektowanym tutorem SI albo bez SI. Która grupa, zdaniem uczestników, wypadłaby najlepiej na egzaminie bez SI? Jak pewni są, że potrafią rozpoznać tekst wygenerowany przez SI?

Ludzie mogą być bardziej skłonni do przemyślenia przekonania, gdy najpierw mają okazję zauważyć, że je mają.

Zob. [[refutation-text|Tekst refutacyjny]] i [[misconceptions|Błędne przekonania]].

**4. Rozwijaj społeczności uczące się [[discipline-specific-aied|specyficzne dla dyscyplin]].**

Nauczyciel języka angielskiego, nauczyciel spawalnictwa, nauczyciel pielęgniarstwa i nauczyciel analizy matematycznej mogą mieć znacznie różne obawy dotyczące SI.

Daj uczestnikom okazje do pracy z kolegami nad konkretnymi problemami związanymi z nauczaniem ich dyscyplin.

**5. Zadbaj o kontynuację po szkoleniu.**

Możesz na przykład zorganizować program trzech sesji.

| Sesja | Działanie |
| --- | --- |
| Przed semestrem | Przeprojektowanie istniejącego zadania z kolegami. |
| W trakcie semestru | Analiza prac studentów, ich pytań i nieoczekiwanych trudności. |
| Po semestrze | Ocena wyników, korekta zadania i udostępnienie przykładów. |

### Coś do przemyślenia

Załóżmy, że każde narzędzie SI, które pokazywałeś na szkoleniach w zeszłym roku, zniknęło jutro.

Jak wiele z tego, czego nauczyli się uczestnicy, byłoby im nadal przydatne?

Wiedza o [[assessment|projektowaniu oceniania]], [[motivation|motywacji studentów]], [[feedback|informacji zwrotnej]], [[learning-theories|nauce o uczeniu się]], [[accessibility|dostępności]], [[verify-ai-output|weryfikacji]] i [[ethics|podejmowaniu decyzji etycznych]] prawdopodobnie przetrwałaby sporo zmian technologicznych.

Uczyniłbym z nich powracające tematy całego programu rozwoju zawodowego dotyczącego SI.

**Zobacz też**

- [[faculty-development-ai|Jak zaprojektować rozwój kadry w zakresie SI, który naprawdę zmienia praktykę?]]
- [[faculty-ai-competencies|Kompetencje kadry w zakresie SI]]
- [[educational-development|Rozwój dydaktyczny]]
## Jeśli tworzysz oprogramowanie edukacyjne lub narzędzia SI

**W skrócie.** Jedną z najważniejszych cech narzędzia SI w edukacji może być to, czego uczący się staje się dzięki niemu zdolny do zrobienia bez tego narzędzia.

### Czy Twój produkt przeszedłby ten test?

Załóżmy, że studenci korzystają z Twojej aplikacji edukacyjnej przez cały semestr.

Ich wyniki w aplikacji się poprawiają. Wykonują więcej aktywności. Mówią, że jest pomocna. Nauczyciele mówią, że oszczędza im czas.

Potem ktoś niezależnie ocenia zdolność studentów do zastosowania tego, czego się nauczyli, do nieznanych problemów.

Nie ma różnicy między studentami, którzy korzystali z Twojej aplikacji, a tymi, którzy nie korzystali.

Czy nadal uznawałbyś swój produkt za udany?

Być może, w zależności od jego celu i kosztów. Ale jeśli twierdzisz, że poprawia uczenie się, masz problem.

### „Gdy leżąca u podstaw SI stanie się wystarczająco inteligentna, będziemy mieli doskonałego tutora.”

Wyobraź sobie, że zatrudniasz tutora analizy matematycznej, który potrafi następujące rzeczy.

- Poprawnie rozwiązać każde zadanie z Twojego podręcznika.
- Natychmiast wygenerować wyjaśnienie każdego rozwiązania.
- Udzielić studentom pełnych odpowiedzi, ilekroć o nie poproszą.

Tutor rzadko dowiaduje się, co myślą studenci, nie zauważa, kiedy stają się coraz bardziej zależni od pomocy, i nie ma pojęcia, co studenci pamiętają z jednej sesji do następnej.

Czy uznałbyś taką osobę za doskonałego tutora?

Wiedza o przedmiocie i wiedza o tym, jak pomóc komuś innemu nauczyć się tego przedmiotu, to różne kompetencje.

To rozróżnienie ma długą historię w badaniach edukacyjnych (zob. [[tpack|wiedza pedagogiczna o treści nauczania i TPACK]]).

### Każda decyzja o interfejsie jest potencjalnie decyzją dydaktyczną

Rozważ kilka alternatyw dostępnych, gdy student napotyka trudne zadanie.

| Funkcja | Alternatywa warta zbadania |
| --- | --- |
| Pokaż odpowiedź | Pokaż powiązany przepracowany przykład |
| Wygeneruj wyjaśnienie | Najpierw zapytaj studenta, co jego zdaniem się dzieje |
| Przepisz mój esej | Wskaż jeden obszar wymagający doprecyzowania |
| Daj mi kolejną podpowiedź | Poproś studenta, by zastosował poprzednią podpowiedź |
| Gratulacje! | Wyjaśnij, która część rozumowania była skuteczna |
| Przejdź do następnej lekcji | Zaplanuj późniejszą okazję do przywołania i zastosowania pojęcia |
| Pokaż wynik opanowania | Pokaż, co student potrafi samodzielnie, a co z pomocą |

To hipotezy projektowe warte przetestowania. Część studentów będzie potrzebować bardziej bezpośredniego nauczania, a uczynienie z każdej interakcji niekończącej się serii [[socratic-method|pytań sokratejskich]] może być frustrujące i nieskuteczne.

### Rozważ tworzenie narzędzi SI dla osób pomagających studentom się uczyć

Jednym z ciekawszych przykładów jest [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Zamiast zastępować ludzkich tutorów SI, badacze opracowali narzędzie SI, które podsuwało ludzkim tutorom sugestie podczas sesji tutoringowych.

W randomizowanym eksperymencie studenci, których tutorzy mieli dostęp do narzędzia, **o 4 punkty procentowe częściej wykazywali opanowanie** tematu na wyjściówce. Wśród studentów pracujących z niżej ocenianymi tutorami różnica wynosiła 9 punktów procentowych.

Sugeruje to kilka ciekawych alternatyw dla tworzenia kolejnego ogólnego chatbota dla studentów.

Co na przykład, gdyby SI pomagała wykładowcy albo tutorowi robić którąś z poniższych rzeczy?

- Zidentyfikować leżące u podstaw błędne wyobrażenie studenta.
- Wymyślić użyteczne pytanie pogłębiające.
- Rozpoznać, że kilku studentów ma tę samą trudność.
- Opracować inną reprezentację trudnego pojęcia.
- Zauważyć, którzy studenci nie dostają okazji do udziału.

### Przemyśl na nowo, co oznacza personalizacja

Dawanie każdemu studentowi nieco innego wyjaśnienia tego samego materiału to jedna relatywnie ograniczona forma [[personalized-learning|personalizacji]].

Załóżmy, że dwóch studentów odpowiada niepoprawnie na to samo pytanie matematyczne.

Jeden nie rozumie ułamków. Drugi rozumie ułamki doskonale, ale błędnie zinterpretował treść pytania.

Prawdopodobnie potrzebują różnych interwencji dydaktycznych.

Naprawdę użyteczny [[adaptive-learning|system adaptacyjny]] powinien pomagać identyfikować takie różnice, przyznawać niepewność co do własnej diagnozy i dawać studentom oraz wykładowcom okazje do korygowania jego założeń.

### Co powinieneś mierzyć?

Oprócz [[usability-research|użyteczności]], zaangażowania, ukończeń i satysfakcji rozważ mierzenie następujących rzeczy.

- Wyników w niezależnie opracowanych testach.
- Pamięci kilka tygodni albo miesięcy później.
- [[transfer-of-learning|Transferu na nieznane problemy i sytuacje]].
- Zmian w ilości pomocy, której studenci potrzebują.
- Zdolności studentów do rozpoznawania własnych błędów.
- Różnic w wynikach między studentami o różnym poziomie wcześniejszej wiedzy, biegłości językowej i potrzeb [[accessibility|dostępności]].
- Dodatkowej pracy, którą system tworzy wykładowcom.
- Tego, co się dzieje, gdy system udziela niepoprawnych albo nieodpowiednich wskazówek.

Daj też kadrze i studentom realną kontrolę nad tym, jak system działa i co dzieje się z ich danymi.

**Zobacz też**

- [[designing-educational-ai-software|Najlepsze praktyki projektowania oprogramowania SI w edukacji]]
- [[developing-ai-tutor|Tworzenie tutora SI]]
- [[what-personalized-learning-means|Co oznacza spersonalizowane uczenie się?]]
- [[checking-whether-educational-ai-works|Sprawdzanie, czy SI w edukacji działa]]
- [[pedagogical-safety|Bezpieczeństwo pedagogiczne]]

## Jeśli jesteś administratorem edukacyjnym lub decydentem

**W skrócie.** Zanim wydasz znaczną sumę na SI, ustal problem edukacyjny, który próbujesz rozwiązać, i to, jak stwierdzisz, czy go rozwiązałeś. Uwzględnij możliwość, że lepszą inwestycją byłoby coś innego niż SI.

### Załóżmy, że masz dodatkowe 100 000 dolarów na poprawę wyników studentów.

W co z poniższych zainwestowałbyś?

- Asystenta SI dla całego kampusu.
- Dodatkowych ludzkich tutorów.
- Asystenta SI dla istniejących tutorów.
- Usługę wykrywania SI.
- Ulgi w pensum dla kadry na przeprojektowanie kursów o dużej liczbie studentów.
- Dodatkowe doradztwo akademickie.
- Program rozwoju kadry.
- Doraźną pomoc finansową dla studentów.

Jakich informacji potrzebowałbyś, by podjąć tę decyzję?

Pomyśl teraz, jak Twoja instytucja obecnie podejmuje decyzje o zakupie produktów SI.

Czy alternatywy są ze sobą porównywane?

### „Potrzebujemy strategii dotyczącej SI.”

Prawdopodobnie tak.

Warto też rozważyć, czy Twoje istniejące strategie poprawy uczenia się studentów, retencji, dostępności, przygotowania do pracy i skuteczności kadry odpowiednio uwzględniają szanse i problemy związane z SI.

Jeśli na przykład studenci nie korzystają z istniejących usług tutoringowych, udostępnienie tutora SI przez całą dobę może pomóc w trudnościach z harmonogramem.

Znacznie mniej może zdziałać dla studentów, którzy nie dostrzegają, że mają trudności, wstydzą się prosić o pomoc albo nie potrafią sformułować użytecznego pytania.

Zapewnienie dostępu do zasobu edukacyjnego i doprowadzenie do tego, by studenci z niego korzystali, to dwa różne problemy.

Zob. [[help-seeking|Szukanie pomocy]] i [[student-support-and-success|Wsparcie i sukces studentów]].

### Przemyśl na nowo, jak tworzysz polityki dotyczące SI

Oto relatywnie prosty sposób oceny [[educational-policy-ai|polityki instytucji dotyczącej SI]].

Daj grupie studentów, członków kadry, doradców i administratorów te same scenariusze.

Wyobraź sobie na przykład, że student robi każdą z następujących rzeczy.

- Używa SI do przetłumaczenia instrukcji do zadania.
- Używa SI do wygenerowania planu eseju.
- Używa SI do zidentyfikowania błędów gramatycznych.
- Używa SI do przepisania kilku akapitów.
- Używa SI do wyjaśnienia, dlaczego jego program komputerowy nie działa.
- Używa SI do wygenerowania pytań ćwiczeniowych ze swoich notatek.
- Używa narzędzia dostępności, które zawiera [[generative-ai|generatywną SI]].

Poproś uczestników, by wskazali, czy każde działanie jest dozwolone, zabronione, wymaga ujawnienia, czy zależy od konkretnego zadania.

Następnie porównaj ich odpowiedzi.

Jeśli osoby odpowiedzialne za tworzenie i egzekwowanie polityki nie potrafią się zgodzić, jak stosuje się ją do typowych sytuacji, warto przemyśleć, jak rozsądne jest oczekiwanie, że zrozumieją ją studenci.

### Zachowaj szczególną ostrożność wobec automatycznych decyzji dotyczących studentów

Narzędzia SI mogą potencjalnie pomagać w ocenianiu, doradztwie, identyfikowaniu studentów w trudnej sytuacji i rozdzielaniu usług wsparcia.

Mogą też systematycznie stawiać w gorszej sytuacji określone grupy studentów.

Na przykład w [[ai-scoring-language-bias-physics|badaniu 116 pisemnych wyjaśnień pojęć fizycznych]] badacze ocenili 11 różnych podejść do [[automated-assessment|automatycznego oceniania]]. Wszystkie miały tendencję do zaniżania rozumienia pojęć w wyjaśnieniach o niższej jakości językowej.

Co ciekawe, podobne problemy zidentyfikowano także u ludzkich oceniających.

Ogólny wskaźnik trafności albo zgodności może ukryć bardzo istotne różnice w tym, kto otrzymuje niedokładną ocenę.

Przy każdym użyciu SI o istotnych skutkach chciałbym znać odpowiedzi na kilka pytań.

- Kto odpowiada za przegląd decyzji?
- Jak student może zakwestionować decyzję albo się od niej odwołać?
- Jak często system się myli i wobec kogo?
- Jakie informacje są zbierane i przechowywane?
- Co się dzieje, jeśli studenci nie mogą albo wolą nie korzystać z systemu?
- Co się dzieje, jeśli dostawca zmieni warunki, modele albo ceny?

### Kilka pytań do zadania dostawcom SI

1. Czego studenci faktycznie się nauczyli dzięki korzystaniu z Waszego produktu?
2. Jak mierzono to uczenie się?
3. Co robili studenci w grupie porównawczej?
4. Jak dobrze wypadli studenci, gdy nie korzystali z Waszego produktu?
5. Ile pamiętali kilka tygodni albo miesięcy później?
6. Którzy studenci skorzystali najmniej?
7. Czy ktoś niezależny od Waszej firmy powtórzył te ustalenia?
8. Jakiego dodatkowego czasu kadry, szkoleń, wsparcia i infrastruktury będziemy potrzebować?
9. Czy uzyskalibyśmy podobne wyniki, używając czegoś znacznie tańszego?
10. Jaki dowód przekonałby Was, że Wasz produkt nie jest odpowiedni dla naszej instytucji?

To ostatnie pytanie może być szczególnie ciekawe.

### Coś, w co warto zainwestować niezależnie od tego, jakie narzędzia SI kupisz

Daj kadrze czas, pomoc i okazje do pracy z kolegami i projektantami materiałów dydaktycznych nad poprawą ich kursów i oceniania.

Inwestycja w zdolność kadry do projektowania skutecznych doświadczeń uczenia się, oceny dowodów i korzystania z osądu zawodowego może przynosić studentom korzyści długo po wygaśnięciu obecnej subskrypcji SI.

**Zobacz też**

- [[institutional-ai-policy|Jak napisać i wdrożyć instytucjonalną politykę dotyczącą SI?]]
- [[adopting-ai-options-and-issues|Opcje i problemy przy wdrażaniu SI]]
- [[governance|Zarządzanie SI]]
- [[equity-in-ai-education|Równość w edukacji z SI]]
- [[should-we-use-ai-detectors|Czy powinniśmy używać detektorów SI?]]
## Jeśli prowadzisz badania edukacyjne

**W skrócie.** Przydałoby się nam znacznie więcej badań nad tym, jak ludzie się uczą, rozwijają ekspertyzę, zmieniają swoje zachowanie i wchodzą ze sobą w interakcje w środowiskach z udziałem SI. Mamy już całkiem sporo badań pokazujących, że SI potrafi coś wygenerować.

### Co ktoś byłby uprawniony wywnioskować z Twojego badania?

Załóżmy, że stwierdziłeś, iż studenci korzystający z SI robili wszystkie z następujących rzeczy.

- Szybciej kończyli zadanie.
- Tworzyli prace wyższej jakości.
- Zgłaszali większą satysfakcję.
- Zgłaszali, że nauczyli się więcej.
- Otrzymywali wyższe oceny z kursu.

Czy byłbyś uprawniony do wniosku, że SI poprawiła uczenie się studentów?

Być może. Ale wszystkie pięć tych wyników możesz też uzyskać w sytuacji, w której studenci nauczyli się mniej.

To jeden z bardziej istotnych problemów metodologicznych w [[research-methods-aied|badaniach nad SI w edukacji]].

### Przemyśl na nowo zmienną zależną

Rozważ następujące rozróżnienia.

| Jeśli interesuje Cię… | Uważaj z poleganiem wyłącznie na… | Rozważ też mierzenie… |
| --- | --- | --- |
| Uczenie się | Jakości pracy z pomocą SI | Samodzielnego wykonania i odroczonego pamiętania |
| [[critical-thinking|Myślenie krytyczne]] | Skali samooceny myślenia krytycznego | Oceny nieznanych twierdzeń i dowodów |
| Kompetencje w zakresie SI | Pewności w korzystaniu z SI | Wykrywania i poprawiania wiarygodnych błędów SI |
| Metapoznanie | Postrzeganej poprawy | Trafności przewidywań o własnym wyniku |
| Zaangażowanie | Kliknięć, wiadomości i czasu na zadaniu | Wyjaśnień, poprawek, pytań i rozumowania |
| [[ai-feedback-quality|Skuteczności informacji zwrotnej]] | Jakości wygenerowanej informacji zwrotnej | Tego, jak uczący się wykorzystują informację zwrotną i jakie wyniki osiągają później |
| [[creativity|Kreatywności]] | Jakości wygenerowanego produktu | Samodzielnego generowania pomysłów i różnorodności późniejszych rozwiązań |
| Rozwoju kadry | Frekwencji i satysfakcji | Zmian w [[pedagogy|praktykach nauczania]] i [[student-experience|doświadczeniach studentów]] |
| Równości | Przeciętnego wyniku | Różnic w korzyściach, błędach i dostępie między grupami |

Zob. [[self-report-measures|Mierniki samoopisowe]] i [[assessment-validity|Trafność oceniania]].

### „Czy SI poprawia uczenie się?”

Czy korzystanie z książek poprawia uczenie się?

Czy praca z drugą osobą poprawia uczenie się?

Czy korzystanie z internetu poprawia uczenie się?

Wszystkie te pytania można potencjalnie badać, choć możesz mieć trudność z ustaleniem, co zrobić z odpowiedziami.

System SI może funkcjonować jako podręcznik, klucz odpowiedzi, tutor, symulowany pacjent, redaktor, współpracownik, kalkulator, wyszukiwarka, coach albo ktoś, kto odrabia za Ciebie pracę domową.

Czasem w ramach tej samej rozmowy.

Potrzebujemy znacznie więcej precyzji co do tego, co ludzie robią z SI, co w przeciwnym razie by robili i co się w rezultacie zmienia.

### Zwracaj więcej uwagi na warunek porównawczy

Załóżmy, że tutor SI zapewnia studentom indywidualne ćwiczenia, natychmiastową informację zwrotną, przepracowane przykłady, podpowiedzi i okazje do poprawiania błędów.

Studenci w grupie porównawczej słuchają wykładu.

Jeśli grupa z SI wypada lepiej, jaką część różnicy można przypisać SI?

Co by się stało, gdybyś zapewnił grupie porównawczej takie same okazje do ćwiczeń, informację zwrotną, przykłady i podpowiedzi, używając konwencjonalnych materiałów dydaktycznych?

To wariant dyskusji toczącej się od dziesięcioleci w badaniach nad technologią edukacyjną, o względny wkład mediów i metod dydaktycznych.

SI znacząco komplikuje tę dyskusję, ponieważ może dynamicznie uczestniczyć w samej metodzie dydaktycznej i ją modyfikować.

### Rozważ kilka alternatywnych perspektyw teoretycznych

Wiele dyskusji o SI zawiera ukryte założenie, że wiedza jest czymś, co można przenieść z jednego systemu przetwarzania informacji do drugiego.

Gdyby uczenie się polegało głównie na otrzymywaniu dokładnych, odpowiednio sformatowanych informacji, problem edukacyjny byłby znacznie prostszy, niż jest.

Kilka innych perspektyw sugeruje inne pytania badawcze.

| Perspektywa teoretyczna | Przykładowe pytanie badawcze |
| --- | --- |
| [[constructivist|Konstruktywizm]] | Jak pomoc SI wpływa na konstruowanie i korygowanie przez uczących się własnych wyjaśnień? |
| [[sociocultural-learning|Uczenie się socjokulturowe]] | Jak SI zmienia uczestnictwo, praktykę pod okiem mistrza, dialog i relacje w społeczności uczącej się? |
| [[distributed-cognition|Poznanie rozproszone]] | Jakie zdolności wyłaniają się ze wspólnej aktywności ludzi, systemów SI i innych zasobów? |
| [[embodied-learning|Uczenie się ucieleśnione]] | Co się dzieje, gdy manipulację fizyczną, percepcję, eksperymentowanie i działanie zastępuje się wyjaśnieniami językowymi? |
| [[situated-learning|Uczenie się sytuowane]] | Czy uczący się potrafią zastosować to, czego nauczyli się w aktywnościach wspieranych przez SI, w sytuacjach, w których wiedza jest faktycznie potrzebna? |
| [[self-determination-theory|Teoria autodeterminacji]] | W jakich warunkach SI wspiera albo podważa [[self-determination-theory|autonomię, kompetencję i relacje]]? |
| [[activity-theory-aied|Teoria aktywności]] | Jak wprowadzenie SI zmienia cele, role, reguły i podział pracy w aktywności edukacyjnej? |

Wyobraź sobie na przykład, że próbujesz nauczyć kogoś jeździć na rowerze wyłącznie przez rozmowę z niezwykle wiedzącym tutorem SI.

Pomyśl teraz, jak wiele z naszego rozumienia bardziej abstrakcyjnych pojęć (siła, równowaga, przyspieszenie, granice, szybkości zmian itd.) może również obejmować doświadczenia działania na świecie i interakcji z nim.

Jak mógłby wyglądać tutor SI zaprojektowany z perspektywy ucieleśnionej albo enaktywistycznej?

Być może spędzałby znacznie mniej czasu na generowaniu wyjaśnień, a znacznie więcej na skłanianiu studentów do manipulowania przedmiotami, przewidywania, obserwowania zjawisk, testowania pomysłów i przemyślania swoich interpretacji.

To teoretyczne i projektowe możliwości, które szczególnie chciałbym zobaczyć zbadane.

### Kilka pytań badawczych, którym chciałbym poświęcić więcej uwagi

- Co się dzieje, gdy studenci mają dostęp do SI przez cały program studiów?
- Czym różnią się studenci, którzy początkowo rozwijają ekspertyzę bez SI, od tych, którzy rozwijają ją z rozległą pomocą SI?
- Jakiego rodzaju wiedza i doświadczenie są konieczne, by rozpoznawać błędy wygenerowane przez SI?
- Kiedy [[cognitive-offloading|odciążanie poznawcze]] uwalnia zasoby na bardziej wyrafinowane myślenie, a kiedy przeszkadza w rozwoju ekspertyzy?
- Jak SI wpływa na gotowość studentów do wytrwania, szukania pomocy, znoszenia niepewności i korygowania przekonań?
- Jak rozległa interakcja z SI wpływa na relacje studentów z wykładowcami i innymi studentami?
- Czy SI może pomóc wykładowcom stać się skuteczniejszymi nauczycielami, nawet gdy SI przestanie być dostępna?
- Jakie relatywnie tanie, nieoparte na SI interwencje dają porównywalne albo lepsze wyniki edukacyjne?
- Jak zaprojektować edukacyjną SI, która pomaga ludziom stawać się stopniowo coraz mniej zależnymi od jej pomocy?
- Jakie zdolności edukacyjne stają się możliwe dzięki trwałej [[human-ai-collaboration|współpracy człowieka z SI]], której żadna ze stron nie osiągnęłaby samodzielnie?

To ostatnie pytanie jest szczególnie ważne. Mierzenie samodzielnego wykonania jest niezbędne, gdy interesuje nas rozwój samodzielnych zdolności. Nie obejmuje jednak wszystkiego, czego moglibyśmy zasadnie chcieć nauczyć studentów o pracy z innymi ludźmi i technologiami.

Potrzebujemy dobrych miar obu tych rzeczy.

**Zobacz też**

- [[limitations-in-aied-research|Ograniczenia badań nad SI w edukacji]]
- [[research-gaps-aied|Istotne luki w literaturze badawczej]]
- [[evaluating-ai-interventions-methods|Ocenianie interwencji z SI]]
- [[reporting-interpreting-aied-research|Najlepsze praktyki raportowania i interpretowania badań nad SI w edukacji]]
- [[theories-and-frameworks|Teorie i ramy]]

## Kilka rzeczy o badaniach nad SI w edukacji, o których warto pamiętać

Posiadanie tysięcy artykułów badawczych na dany temat niekoniecznie oznacza, że mamy tyle samo niezależnych, równie wiarygodnych dowodów potwierdzających konkretny wniosek.

Część z tych artykułów to eksperymenty, część to badania ankietowe, część to przeglądy literatury, część opisuje rozwój nowych technologii, część to prace teoretyczne, a część to preprinty, które nie przeszły jeszcze recenzji.

Poza tym znaczna część [[history-of-aied|badań nad SI w edukacji powstała przed udostępnieniem ChatGPT]].

Istnieje kilka powodów, by ostrożnie interpretować pojedyncze ustalenia.

- Wiele badań obejmuje relatywnie niewielkie liczby uczestników na konkretnych kursach albo w konkretnych instytucjach.
- Wiele mierzy relatywnie krótkoterminowe wyniki.
- Część opiera się w dużej mierze na wyobrażeniach uczestników o własnym uczeniu się.
- Część porównuje istotnie różne podejścia dydaktyczne.
- Narzędzia SI mogą się znacznie zmienić między przeprowadzeniem badania a jego publikacją.
- Studenci, którzy decydują się na korzystanie z danej technologii, mogą już różnić się od tych, którzy tego nie robią.
- Przeciętna poprawa może ukrywać istotne różnice w tym, kto korzysta, a kto ma trudności.

Więcej informacji znajdziesz w [[limitations-in-aied-research|Ograniczeniach badań nad SI w edukacji]].

Byłbym szczególnie ostrożny z uogólnianiem nagłówka mówiącego, że SI poprawia albo szkodzi uczeniu się o jakiś konkretny odsetek.

Nie musimy jednak czekać kolejnych dziesięciu lat, by podejmować świadome decyzje edukacyjne.

Mamy już dziesięciolecia badań nad uczeniem się, pamięcią, motywacją, informacją zwrotną, ćwiczeniem, projektowaniem dydaktycznym, interakcją człowiek–komputer i rozwojem ekspertyzy, które mogą pomóc w tych decyzjach.

SI daje nam kilka ciekawych nowych sposobów stosowania, badania i od czasu do czasu przemyślenia na nowo tych badań.

## Jedna ostatnia myśl

Wyobraź sobie, że możesz nabyć wszystkie wytwory czyjejś edukacji.

Mógłbyś mieć wszystkie jego ukończone zadania, notatki, prace badawcze, programy komputerowe, [[technical-and-professional-writing|sprawozdania laboratoryjne]], poprawne odpowiedzi na pytania egzaminacyjne itd.

Czy miałbyś wtedy jego edukację?

Oczywiście brakuje w tym kilku dość istotnych rzeczy.

Wyobraź sobie teraz, że masz dostęp do kogoś, kto może dostarczyć Ci dodatkowych wyjaśnień, ilekroć ich potrzebujesz, pomóc Ci ćwiczyć rzeczy, z którymi się zmagasz, zakwestionować Twoje założenia, przedstawić Ci alternatywne perspektywy, symulować sytuacje, które możesz napotkać w karierze, i dać Ci informację zwrotną, ilekroć próbujesz czegoś nowego.

Czego mógłbyś się nauczyć, czego wcześniej nie potrafiłeś?

SI potencjalnie udostępnia oba te scenariusze znacznie większej liczbie ludzi.

**Które z tych doświadczeń nasze systemy edukacyjne projektują tak, by zachęcać do nich, nagradzać je i czynić możliwymi?**

## Dokąd dalej

Jeśli chcesz zgłębić część badań stojących za tymi zaleceniami, możesz zacząć od następujących.

- [[top-10-findings-ai-education-instructors|10 najważniejszych wniosków z badań nad SI w edukacji]]
- [[addressing-common-misconceptions-ai-education|Powszechne błędne przekonania o SI w edukacji]]
- [[does-ai-help-students-learn|Czy SI pomaga studentom się uczyć?]]
- [[what-not-to-do-ai-education|Czego edukatorzy powinni unikać w pracy z SI?]]
- [[making-ai-better-at-supporting-learning|Jak uczynić SI lepszą we wspieraniu uczenia się?]]
- [[interpreting-and-applying-aied-research|Jak interpretować i stosować badania nad SI w edukacji]]
