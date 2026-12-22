---
title: Analiza danych z czujników i śledzenia wzroku
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
translation_of: concepts/sensor-and-gaze-analytics
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
created: "2026-12-02T01:26:41-05:00"
updated: "2026-12-10T22:32:16-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Analiza danych z czujników i śledzenia wzroku** — wykorzystywanie eyetrackingu, elektroencefalografii, aktywności elektrodermalnej, zmienności rytmu serca i wyprowadzanej z kamery postawy ciała do wnioskowania o stanach uczącego się, takich jak uwaga, zaangażowanie, obciążenie poznawcze i afekt. W [[ai-education|edukacji z wykorzystaniem SI]] sygnały te obiecują ciągły, niewerbalny wgląd w uczenie się, którego nie są w stanie dostarczyć quizy ani samoocena. Leżą też w centrum najtrudniejszego problemu wnioskowania w tej dziedzinie: czujnik rejestruje ciało, a nie umysł, a każde twierdzenie o tym, co uczący się myśli lub czuje, jest interpretacją nałożoną na ten zapis ([[kim-ai-embodied-learning-review-2026|Kim i Han, 2026]]).

## Pytania do rozważenia

- Kamera internetowa może pokazać, że twoje oczy pozostawały w obrębie odtwarzacza wideo przez cały wykład. Czy to znaczy, że uważałeś?
- Gdyby tutor potrafił oszacować twoje obciążenie poznawcze w czasie rzeczywistym, czy powinien działać na podstawie tego szacunku, nie pytając cię najpierw?
- Wzrok ucznia może opuszczać ekran z powodu tiku, zaburzenia widzenia albo normy kulturowej. Co oznacza flaga „niska uwaga” dla takiego ucznia?
- Czy uniwersytetowi powinno wolno zbierać dane z mózgu i serca w celu doskonalenia kursu, i czego wymagałaby prawdziwa zgoda?
- Liczba „75% dokładności zaangażowania” brzmi precyzyjnie. Do której warstwy zaangażowania czujnik faktycznie dotarł, a którą pominął?
- Nadzór nad egzaminami odczytuje teraz postawę ciała i ruch głowy. Gdzie przebiega granica między wykrywaniem nieprawidłowości a ocenianiem ciała?

## Wprowadzenie

Analiza danych z czujników i śledzenia wzroku opisuje rodzinę metod, które zamieniają fizyczne pomiary uczącego się na wnioski edukacyjne. Pomiary obejmują to, gdzie zatrzymują się oczy i na jak długo, aktywność elektryczną skóry głowy, reakcje gruczołów potowych, zmienność uderzeń serca oraz położenie i ruch głowy i tułowia. Wnioski obejmują uwagę, zaangażowanie, obciążenie poznawcze, dezorientację, stres, a w warunkach egzaminacyjnych także podejrzliwość. Skupienie jest na samej warstwie pomiarowej: szerszy program i jego twierdzenia omówiono w [[affective-computing|informatyce afektywnej]]; o tym, jak tutor powinien działać na podstawie wniosku, gdy już go ma, mówi [[affective-tutoring|nauczanie afektywne]].

Atrakcyjność jest prosta. [[self-report-measures|Samooceny]] są retrospektywne i zgrubne, a quizy próbkują uczenie się w kilku momentach. Czujniki działają w sposób ciągły i kosztują uczącego się niewiele świadomego wysiłku. To połączenie uczyniło pomiar sensoryczny centralnym dla [[learning-analytics|analizy uczenia się]] i [[student-modeling|modelowania ucznia]], a także wytworzyło obszerną literaturę, w której strona techniczna pomiaru robi wrażenie, a interpretacja jest cienka.

[[meta-analysis-systematic-review|Przegląd systematyczny]] 23 badań łączących SI z [[embodied-learning|uczeniem się ucieleśnionym]] czyni tę nierównowagę konkretną. Analiza i ocena odpowiadały za 40.0% zakodowanych ról SI, rozpoznawanie i detekcja za 22.5%, a informacja zwrotna i coaching za 15.0%. Role sensoryczne stanowiły 62.5% etykiet ról wobec 35.0% dla ról partycypacyjnych ([[kim-ai-embodied-learning-review-2026|Kim i Han, 2026]]). Ta dziedzina lepiej obserwuje uczących się, niż zmienia to, co dzieje się dalej.

## Co faktycznie mierzy każdy sygnał

**Wzrok i fiksacja.** Eyetrackery raportują, gdzie wskazuje oko, jak długo się zatrzymuje, kiedy wykonuje sakady i jak szeroko się rozprasza. Systemy ekranowe, takie jak WebGazer, szacują wzrok z kamery internetowej, a okulary śledzą oko bezpośrednio. TutorLoop zamienia wzrok na dwie wielkości: uwagę jako odsetek punktów wzrokowych wewnątrz obszaru treści oraz obciążenie jako entropię wzroku, przy założeniu, że rozproszony wzrok odzwierciedla obciążenie poznawcze ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ollie, asystent dla dzieci kierujący się wzrokiem, zamiast tego wyznacza obszary zainteresowania na obrazku i uruchamia narrację, gdy dziecko patrzy na jeden z nich ([[gaze-informed-ai-children|Wu i in., 2026]]).

**Elektroencefalografia.** EEG rejestruje wahania napięcia na skórze głowy w wysokiej rozdzielczości czasowej. To jedyny sygnał w tej rodzinie, który dociera bezpośrednio do aktywności korowej, dlatego przyciąga badania nad ocenianiem. Praktyczne systemy edukacyjne używają suchych elektrod i niewielu kanałów: E3Sense wykorzystał cztery suche kanały EEG przy 125 Hz i analizował dwa czołowe ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan i in., 2026]]). Zestawy badawcze przyjmują podejście odwrotne: Kosmyna i in. (2025) użyli 32-kanałowego EEG, aby porównać studentów piszących z [[llm|LLM]], wyszukiwarką lub bez żadnego narzędzia, i znaleźli najsłabszą łączność neuronalną w grupie z LLM ([[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna i in., 2025]]). To badanie jest zarazem najwyraźniejszym ostrzeżeniem przed dowodami z jednego kanału, ponieważ jego centralne twierdzenie opiera się na opcjonalnej sesji naprzemiennej, w której wzięło udział tylko 18 z 54 uczestników.

**Hyperscanning fNIRS.** Jednoczesny zapis dwóch uczących się mierzy synchronię między mózgami, a nie jeden mózg: [[ai-exemplar-attribution-creativity-education-2026|Xiaoyong i in. (2026)]] stwierdzili, że [[rubrics|przykłady]] przypisane człowiekowi podnosiły synchronię przedruchową i oryginalność pomysłów, przypisanie SI ją obniżało, a żaden zysków behawioralnych nie przetrwał wycofania bodźca.

**Aktywność elektrodermalna.** EDA mierzy przewodność gruczołów potowych, wskaźnik pobudzenia układu współczulnego. Reaguje na stres, wysiłek i intensywność emocjonalną i nie potrafi ich rozróżnić. Ten sam konstrukt pojawia się w opaskach na nadgarstek i w elektrodach czołowych umocowanych kilka centymetrów od siebie na ramie eyetrackera ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan i in., 2026]]).

**Rytm serca i zmienność rytmu serca.** Rytm serca odzwierciedla pobudzenie, a zmienność między uderzeniami indeksuje regenerację autonomiczną. W rocznym badaniu 458 studentów noszących pierścienie Oura język wyczerpania emocjonalnego współwystępował z niższą efektywnością snu i niższą zmiennością rytmu serca ([[affective-text-wearable-student-health|Affective Text and Wearable Sensing, 2026]]). Żaden z tych pomiarów nie wskazuje przyczyny.

**Postawa i ruch z kamery.** System nadzoru egzaminacyjnego może wyodrębnić siedemnaście punktów ciała na klatkę i wyprowadzić odchylenie postawy, trend ruchu głowy i ruch górnej części ciała ([[arif-automated-online-proctoring-yolov11-2026|Arif i in., 2026]]). To mierzy ruch. Nazwanie go podejrzanym zachowaniem jest osobnym, niepopartym krokiem.

Sygnały te różnią się częstotliwością próbkowania, szumem i obciążeniem instrumentacyjnym. E3Sense zestawił dwanaście okien EEG, sześć okien wzrokowych i trzy okna EDA we wspólną reprezentację 120-sekundową o 166 wymiarach ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan i in., 2026]]). EduGage uruchomił jednocześnie siedem typów urządzeń i doszedł do wniosku, że lekkie kombinacje niosły większość użytecznego sygnału ([[engagement-assessment-video|Leng i in., 2026]]).

## Do czego służą sygnały

**Wykrywanie zaangażowania w [[video-education|uczeniu się z wideo]].** E3Sense poprosił 30 studentów o ocenę pięciu segmentów na film, co dało 450 ocen. Model fuzyjny osiągnął 75.0% zbalansowanej dokładności w granicach jednego poziomu wobec bazowej wartości modalnej 63.0% na odseparowanych uczestnikach ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan i in., 2026]]). EduGage odnotował MAE 0.81 i 83.75% dokładności w granicach jednego poziomu wśród 16 uczestników i 715 okien próbnych ([[engagement-assessment-video|Leng i in., 2026]]). Oba traktują szacunek jako przybliżony.

**Szacowanie uwagi w klasach.** [[multimodal|Transformator multimodalny]] połączył obrazy twarzy z sygnałami z urządzeń noszonych na DIPSER, naturalistycznym zbiorze danych 57 osób, i osiągnął MAE 0.283. Jego przewaga nad bazą wyłącznie wizualną była umiarkowana, a autorzy wnioskują, że cechy twarzy były głównym źródłem informacji ([[student-attention-estimation-fairness-2026|Fragkiadakis i in., 2026]]).

**Obciążenie poznawcze i wybór czasu informacji zwrotnej.** TutorLoop użył wyprowadzonej ze wzroku uwagi i obciążenia, aby wybierać spośród czterech [[feedback|typów informacji zwrotnej]] za pomocą agenta [[reinforcement-learning|uczenia ze wzmocnieniem]]. Wśród 187 uczestników pełny system interweniował rzadziej niż bazy, a mimo to poprawiał uwagę i obniżał obciążenie ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**Nadzór egzaminacyjny i uczciwość akademicka.** Nadzór oparty na pozie raportuje wyniki bliskie sufitowi na własnym oznaczonym zbiorze scenariuszy: 99.56% dokładności i AUC 0.9957 ([[arif-automated-online-proctoring-yolov11-2026|Arif i in., 2026]]). SI noszona zmienia ten sam problem od drugiej strony. Inteligentne okulary usuwają spadek wzroku i zmianę postawy, na których opiera się nadzór, czyli warunek, który Corbin i współpracownicy nazywają podwójną przejrzystością ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin i in., 2026]]).

**Afekt i [[well-being|dobrostan]].** Sygnały fizjologiczne zbierane podczas egzaminów przewidywały kategorie ocen, a las losowy osiągnął średnią 0.96 w 30 powtórzeniach ([[physiological-signals-exam-outcomes-ml|Yamazaki i Rimal, 2026]]). Najsilniejszymi predyktorami były aktywność elektrodermalna, ruch z akcelerometru i temperatura skóry. To pobudzenie i ruch, a nie rozumienie.

**Badania nad ocenianiem.** EEG testowano jako bezpośredni pomiar znajomości i reprezentacji umysłowej. Obie linie są obiecujące i obie pozostają eksploracyjne, czym zajmuje się następna sekcja.

## Luka wnioskowania

Każde z powyższych zastosowań zależy od łańcucha: zdarzenie fizjologiczne lub behawioralne, cecha z niego obliczona, model wytrenowany na etykietach i twierdzenie o stanie umysłu. Każde ogniwo przecieka.

Etykieta jest często najsłabszym ogniwem. E3Sense przewidywał własne oceny segmentów przez uczących się, a 63% tych ocen mieściło się na dwóch poziomach zaangażowania. Model może uzyskać dobry wynik, ucząc się rozkładu, a nie stanu. Gdy badacze dodali własne definicje zaangażowania podane przez uczących się, dokładność wzrosła z 64.6% do 71.5%, co sugeruje, że etykiety i sygnały mierzyły częściowo różne rzeczy ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan i in., 2026]]).

[[assessment-validity|Walidacja]] może zawyżać model. Test porównawczy piętnastu modeli do przewidywania znajomości na podstawie EEG osiągnął 0.9853 F1 w warstwowej walidacji krzyżowej. Grupowa walidacja K-Fold niezależna od prób, która respektuje strukturę czasową, obniżyła szczyt do 0.6038 F1 wobec poziomu losowego 25% ([[eeg-familiarity-automated-assessment-2026|Nanayakkara i Halloluwa, 2026]]). Pierwsza liczba opisuje wyciek informacji; druga opisuje uczenie się.

**Zawyżenie jest systematyczne, a nie błędem jednego laboratorium.** Ponowne uruchomienie 14 zbiorów danych w jednym protokole niezależnym od osoby ścięło raportowaną w dziedzinie dokładność w stronę poziomu losowego. Na chińskim zbiorze EEG AUC 87.6% z oryginalnej oceny zależnej od użytkownika spadło do 59.1%, gdy uczący się w teście byli niewidziani, a żadna modalność — EEG, wideo twarzy, eye tracking czy sygnały fizjologiczne — nie przekroczyła poziomu losowego o wiele ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi i in., 2027]]). Prostsze klasyfikatory dorównywały modelom głębokim i sfederowanym albo je biły, co jest tym, jak wygląda cienki sygnał. Błądzenie myśli jest przypadkiem testowym; protokół jest argumentem, bo każde twierdzenie, że czujnik odczytuje stan umysłu, jest twierdzeniem o generalizacji do uczącego się, którego model nigdy nie widział.

Korelat neuronalny nie jest wynikiem punktowym. Zrekonstruowane obrazy z EEG korelowały z wynikami testu przy R² = 0.79 w 55 obserwacjach uczestnik–film. Pozycje z poprawną odpowiedzią wykazywały też wyższe podobieństwo semantyczne niż pozycje z błędną. Jednak jeden uczestnik uzyskał wysokiej jakości rekonstrukcje i odpowiedział błędnie, więc jakości rekonstrukcji nie można odczytywać jako poprawności ([[seeing-cognitive-representations-eeg-reconstruction|Su i in., 2026]]).

Uwaga nie jest uczeniem się. W TutorLoop uwaga korelowała z uczeniem się na poziomie r = 0.017, a obciążenie korelowało negatywnie na poziomie r = -0.168 ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). System, który maksymalizowałby sygnał uwagi, optymalizowałby coś bliskiego szumowi.

Sygnał może też odwracać konstrukt. W 37 nagranych [[simulation|symulacjach]] pielęgniarskich detektor uśmiechu korelował negatywnie z ocenianą przez obserwatorów [[empathy|empatią]] (r = −0.322), podczas gdy detekcja kontaktu fizycznego zgadzała się z czterema miarami obserwatorów na poziomie 0.46 do 0.54; obserwatorzy odczytywali uśmiech do pacjenta w bólu jako nieadekwatność, a model odczytywał aktywność mięśni twarzy ([[nissan-nursing-empathy-computer-vision-2026|Nissan i in., 2026]]).

Czujnik może zarejestrować współobecność tam, gdzie badanie twierdzi, że zachodzi interakcja: [[hur-computational-analysis-teacher-group-interactions-2026|Hur i in. (2026)]] stwierdzili, że detektor oparty na pozie osiągnął jedynie 55% czułości, wychwytując 11 z 20 zdarzeń, które ludzcy koderzy zidentyfikowali w interakcjach grupowych [[teacher-role|nauczyciela]] z uczniami. Nauczyciel znajdował się wewnątrz granicy grupy w 49.2% zakodowanych segmentów, podczas gdy uczniowie patrzyli na nauczyciela tylko w 25.4%, i żadna cecha dźwiękowa nie zmieniła się w żadnym z porównań, więc pipeline rejestrował przestrzenną współobecność, a nie podtrzymywaną interakcję.

Profil fizjologiczny nie jest diagnozą. Modele stresu egzaminacyjnego przewidują kategorię oceny na podstawie pobudzenia i ruchu, a autorzy nalegają, by wynik traktować obok osobistych okoliczności i kontekstu zdrowia psychicznego, a nie jako podstawę decyzji o wysokich stawkach ([[physiological-signals-exam-outcomes-ml|Yamazaki i Rimal, 2026]]).

Wreszcie, zbieranie danych nie jest ich integracją. Kim i Han stwierdzili, że większość badań multimodalnych gromadziła strumienie równolegle, jedno po fakcie dopasowało afekt twarzy, wzrok i detekcję twarzy, a żadne nie łączyło swoich wejść na żywo, gdy uczący się korzystał z systemu ([[kim-ai-embodied-learning-review-2026|Kim i Han, 2026]]). Strona zsynchronizowanych kanałów może wyglądać jak model uczącego się, gdy jest tylko zapisem.

## Etyka pomiaru uczących się

**Zgodę osłabia władza instytucjonalna.** Student, który musi chodzić na zajęcia lub przystąpić do egzaminu, nie może swobodnie odmówić kamery ani urządzenia noszonego. Atrybuty demograficzne mogą nawet nie być podane dobrowolnie: etykiety płci, wieku i pochodzenia etnicznego w DIPSER zostały wywnioskowane z obrazu przez modele widzenia komputerowego, a nie dostarczone przez uczestników ([[student-attention-estimation-fairness-2026|Fragkiadakis i in., 2026]]). Wnioskowanie, kim ktoś jest, aby sprawdzić, czy model traktuje go sprawiedliwie, samo w sobie jest aktem profilowania.

**Dane biometryczne nie są zwykłymi danymi analitycznymi.** EEG, EDA i zmienność rytmu serca są bliskie danym zdrowotnym, a w wielu jurysdykcjach stanowią dane szczególnej kategorii. Mogą ujawnić sen, stres i schorzenia wykraczające poza wszystko, czego potrzebuje kurs. System kierujący się wzrokiem dla dzieci wywołał zastrzeżenie dotyczące [[privacy|prywatności]] ze strony rodzica nawet w małym pilocie ([[gaze-informed-ai-children|Wu i in., 2026]]).

**Rozszerzanie funkcji jest normalną ścieżką.** Monitorowanie dobrostanu staje się oznaczaniem ryzyka, a oznaczanie ryzyka staje się dowodem do oceny. Corbin i współpracownicy pokazują egzaminacyjną wersję tego dryfu: gdy wykluczenie fizyczne zawodzi, inspekcja przenosi się z wytworów na ciała, a studenci muszą udowodnić, że ich okulary są korekcyjne, a urządzenia terapeutyczne ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin i in., 2026]]).

**Awarie sprawiedliwości skupiają się na ciałach, które się różnią.** Szacowanie uwagi na podstawie twarzy zależy od odcienia skóry, okularów i oświetlenia. Uwaga oparta na wzroku karze uczących się, którzy unikają kontaktu wzrokowego, w tym niektórych uczniów autystycznych i [[neurodiversity|neuroróżnorodnych]]. Nadzór oparty na pozie oznacza tiki, stimming i kulturowe normy ruchu. Badanie nadzoru nie sprawdza, czy oznaczona postawa odpowiada nieprawidłowości, ani czy detektor traktuje sprawiedliwie [[inclusive-learning|uczniów z niepełnosprawnościami]] lub różnice kulturowe we wzroku ([[arif-automated-online-proctoring-yolov11-2026|Arif i in., 2026]]). Regulacja nie jest tu rozwiązaniem; jest sposobem prania błędu w regułę.

**Twierdzenia o sprawiedliwości wymagają dowodów na poziomie osób.** Regularyzator ukierunkowany na płeć obniżył lukę MAE w walidacji z 0.02 do 0.005, a następnie zwiększył zarówno lukę, jak i błąd najgorszej grupy na odseparowanych osobach ([[student-attention-estimation-fairness-2026|Fragkiadakis i in., 2026]]). Raportowanie jednego podziału jako dowodu sprawiedliwości to błąd projektowy z kosztem dla [[equity-in-ai-education|równości]].

**Prywatność można zaprojektować.** TutorLoop uruchamiał WebGazer po stronie klienta, dzięki czemu surowy wzrok nigdy nie opuszczał przeglądarki ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ten wybór pokazuje, że część kosztu jest architektoniczna, a nie nieodłączna. Trudniejsze pytanie brzmi, czy samo wnioskowanie powinno w ogóle istnieć.

## Częste nieporozumienia

**„Eyetracking mówi ci, gdzie jest uwaga”.** Mówi ci, gdzie wskazują oczy. Wzrok może spoczywać na slajdzie, gdy uczący się myśli o czymś innym, i może opuszczać ekran z powodów niezwiązanych z uwagą. Miara uwagi w TutorLoop korelowała z uczeniem się na poziomie r = 0.017, co jest bliskie brakowi jakiegokolwiek związku ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**„Sygnał fizjologiczny jest bezpośrednim odczytem stanu umysłu”.** EDA indeksuje pobudzenie współczulne, a zmienność rytmu serca indeksuje regenerację autonomiczną. Żaden z nich nie odróżnia stresu od wysiłku ani od ekscytacji. Model, który przewiduje oceny egzaminacyjne z EDA, ruchu i temperatury skóry, nauczył się sygnatury pobudzenia ciała, a nie rozumienia studenta ([[physiological-signals-exam-outcomes-ml|Yamazaki i Rimal, 2026]]).

**„Wysoka dokładność klasyfikacji oznacza, że system wykrywa stan”.** Dokładność zależy od etykiet, podziału i częstości bazowej. Przewidywanie znajomości na podstawie EEG spadło z 0.9853 do 0.6038 F1, gdy walidacja respektowała granice prób ([[eeg-familiarity-automated-assessment-2026|Nanayakkara i Halloluwa, 2026]]). 99.56% w nadzorze opisuje dedykowany oznaczony zbiór scenariuszy, a nie egzaminy na żywo ([[arif-automated-online-proctoring-yolov11-2026|Arif i in., 2026]]).

**„Zaangażowanie to jedna rzecz, więc jeden wynik może je reprezentować”.** Konstrukt ma trzy nitki, a czujnik dociera głównie do pierwszej. E3Sense stwierdził, że uczący się definiowali je przez wskaźniki poznawcze, behawioralne i emocjonalne w różnych proporcjach, a te definicje zmieniały predykcję ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan i in., 2026]]). Pojedyncza liczba ukrywa, którą warstwę zmierzono.

**„Jeśli model jest sprawiedliwy na podziale walidacyjnym, jest sprawiedliwy w klasie”.** Regularyzator, który wyrównał błąd walidacji między grupami płci, pogorszył lukę na odseparowanych danych ([[student-attention-estimation-fairness-2026|Fragkiadakis i in., 2026]]). Sprawiedliwość jest właściwością wdrożenia, a nie punktu kontrolnego.
