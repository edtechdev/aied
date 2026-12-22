---
title: Personalizowane uczenie się (Personalized Learning)
type: concept
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [adaptive-learning, intelligent-tutoring, student-modeling, knowledge-tracing, cognitive-diagnosis, scaffolding, student-experience, learning-analytics, formative-assessment, summative-assessment, generative-ai, edtech-platform, higher-ed, online-teaching-and-learning, recommender-systems-and-learning-paths]
connected_faqs: [ai-tutor-memory]
connected_articles: [aybar-bellido-genai-individualization-sustainable-higher-ed-2026, bespoke-industry-personalized-lecture-videos-2026, prompt-engineering-personalization-ai-teaching-assistant-2026, turano-ai-tutoring-not-a-monolith-2026, mishra-control-vs-agency-history-2025, khalifeh-redefining-personalized-learning-ai-2026, zhao-deeptutor-agentic-personalized-tutoring-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, ai-powered-personalized-learning-elementary-fractions-2026, ai-coaching-rl-skill-development, personalized-ai-generated-videos-preference-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, graph-its-adaptive-algorithms-2026, instructor-ai-roles-chatgpt-formative-assessment-2026, marked-pedagogies-linguistic-bias-writing-feedback, alsheikh-mapping-ai-integration-higher-education-2026, riedmann-reinforcement-learning-education-review-2026, student-reception-genai-analogies-computing-2026, personalization-paradox-adaptive-learning-emotions-2026, personapath-personalized-learning-paths-2026, govea-sotomayor-personalized-learning-meta-analysis-2026, nawarathne-genai-learning-styles-2026, beauchamp-teacher-ai-interaction-word-problems-2026, niyazova-gamified-ai-personalized-learning-meta-analysis-2026, mccarthy-blending-role-student-characteristics-blended-2026, qian-empirical-validation-generative-personalized-education-2026, nunez-one-size-not-fit-all-2026]
translation_of: concepts/personalized-learning
source_updated: "2026-11-30T08:26:04-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T23:36:27-05:00"
updated: "2026-12-01T23:36:27-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Personalizowane uczenie się** — dostosowywanie doświadczeń edukacyjnych do indywidualnych [[student-modeling|profili uczącego się]], obejmujących wcześniejszą wiedzę, tempo uczenia się, preferencje i stany [[affective-computing|afektywne]]. SI umożliwia personalizację na skalę, choć luka między *personalizacją systemową* a *personalizacją postrzeganą przez uczącego się* pozostaje otwartym wyzwaniem pomiarowym. Obok [[adaptive-learning|uczenia się adaptacyjnego]] i [[intelligent-tutoring|tutoringu inteligentnego]] jest jednym z członków po stronie zastosowań rodziny [[student-modeling|modelowania uczącego się i nauczania adaptacyjnego]] — konsumuje modele uczącego się, by dostosowywać nauczanie.

## Kwestie do rozważenia

- Kiedy myślisz o „personalizowanym uczeniu się", wyobrażasz sobie treść dostosowaną do tempa uczącego się, czy do jego wybranych celów? To głęboko różne rzeczy (jednolite wyniki przez zróżnicowane ścieżki vs. zróżnicowane wyniki). Co cenisz bardziej i dlaczego?
- Personalizowane uczenie się (cel) różni się od uczenia się adaptacyjnego (jeden z mechanizmów). Czy potrafisz pomyśleć o personalizacji, która nie wiąże się z adaptacją w czasie rzeczywistym — i czy nadal się liczy?
- System może się adaptować, a uczący się nigdy nie czuje się rozpoznany. Kiedy doświadczyłeś bycia „personalizowanym" bez poczucia, że naprawdę cię znają? Na czym polega różnica?
- Dostosowanie posunięte za daleko może trzymać uczących się w granicach niskich oczekiwań. Jak dobrze zamierzona personalizacja SI mogłaby przypadkiem obniżyć pułap dla uczącego się?
- Personalizacja wymaga szczegółowych danych o uczącym się; prywatność wymaga minimalizacji danych. Gdzie wyznaczasz granicę między „wystarczająco danych, by się adaptować" a „tak wiele, że uczący się jest odsłonięty"?
- Co SI musiałaby pamiętać o tobie między sesjami, by naprawdę personalizować twoje uczenie się — i jakie są ryzyka tego, że będzie to pamiętać?

## Wprowadzenie

Dostosowywanie doświadczeń edukacyjnych do indywidualnych profili uczącego się, w tym [[prior-knowledge|wcześniejszej wiedzy]], tempa uczenia się, preferencji i stanów afektywnych. SI umożliwia personalizację na skalę, choć luka między *personalizacją systemową* a *personalizacją postrzeganą przez uczącego się* pozostaje otwartym wyzwaniem pomiarowym.

- **[[mishra-control-vs-agency-history-2025|Mishra i in.]]** wyróżniają dwie formy personalizacji o głębokich korzeniach historycznych — jednolite wyniki osiągane przez zróżnicowane ścieżki (maszyny [[teacher-role|nauczające]] Skinnera po tutoring opanowania w stylu Khan Academy) vs. zróżnicowane, wybrane przez uczącego się wyniki — co odpowiada napięciu między kontrolą a sprawczością w tej dziedzinie.
- **Personalizację można zrealizować przez generowanie materiału, a nie jego wyszukiwanie.** DagFlow-AI generuje syntetyczne zbiory danych statystycznych dopasowane do zadeklarowanego zainteresowania studenta, celów uczenia się kursu i zamierzonego poziomu umiejętności — trójstronne dopasowanie, które, jak argumentują autorzy, prawdziwe zbiory danych rzadko spełniają ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur i in., 2026]]). Ograniczenie jest wbudowane: dane syntetyczne nie mogą nauczyć zbierania danych, pomiaru ani projektowania badań, więc narzędzie uzupełnia prawdziwe dane, a nie je zastępuje.

## Architektury personalizacji napędzanej przez SI

### Pamięć podłużna (PersonaVLM → edukacja)

Nie i in. (2026) opracowali [[multimodal|multimodalną]] architekturę pamięci długoterminowej (PersonaVLM), która utrzymuje spójność persony między interakcjami. Przeniesiona do edukacji, umożliwia systemom tutoringu pamiętanie [[misconceptions|błędnych przekonań]] uczącego się, preferowanych wyjaśnień i historii postępów między sesjami — odpowiadając na krytyczny deficyt bezstanowych tutorów-[[conversational-ai|chatbotów]].

### Podłoże personalizacji natywne dla agentów (DeepTutor)

Zhao i in. (2026) projektują każdą funkcję [[zhao-deeptutor-agentic-personalized-tutoring-2026|DeepTutor]] tak, by dzieliły wspólne podłoże personalizacji, zamiast dokręcać personalizację do reaktywnych narzędzi. Ta architektura zapewnia spójność między modalnościami: ten sam profil uczącego się napędza [[problem-solving|rozwiązywanie problemów]], [[automated-question-generation|generowanie pytań]] i wspólne pisanie.

### Wieloagentowa personalizacja społeczna (MAIC)

Yu i in. (2024) personalizują nie tylko treść, ale i *kontekst społeczny*. Archetypy kolegów z klasy (Klasowy Błazen, Głęboki Myśliciel, Notujący, Dociekliwy Umysł) tworzą zróżnicowaną dynamikę uczenia się rówieśniczego dopasowaną do indywidualnych potrzeb uczących się.

### AutoML dla portretów uczących się

Personalizacja jest centralnym celem poprawy jakości edukacji, ale przetwarzanie wieloźródłowych, heterogenicznych danych o zachowaniach uczenia się pozostaje wyzwaniem. Framework przeszukiwania spersonalizowanej architektury neuronowej, napędzany automatycznym [[machine-learning|uczeniem maszynowym]], buduje portrety uczących się i generuje modele diagnostyczne dla heterogenicznych profili, integrując dane multimodalne, by wyjść poza statyczne wyniki egzaminów.

Statyczna baza wiedzy nie może personalizować: ontologie ewoluują powoli i słabo radzą sobie z niepewnością, więc architektura dopasowuje reprezentację do typu wiedzy — deklaratywną do ontologii, proceduralną do reguł, niepewną do ontologii rozmytych lub probabilistycznych, ukrytą do [[learning-analytics|analityki]] i uczenia maszynowego — i preferuje system małych, powiązanych ontologii zamiast jednego monolitycznego modelu ([[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova, 2026]]).

## Relacja do uczenia się adaptacyjnego i tutoringu inteligentnego

Personalizowane uczenie się jest często mylone z [[adaptive-learning|uczeniem się adaptacyjnym]], ale to nie to samo. **Uczenie się adaptacyjne** odnosi się do *mechanizmu* — system dostosowuje treść, tempo i trudność w czasie rzeczywistym na podstawie modelu uczącego się. **Personalizowane uczenie się** to *szerszy cel* — dostosowanie całego doświadczenia uczenia się (treści, ścieżek, tempa, preferencji, celów) do jednostki, którego adaptacja w czasie rzeczywistym jest jedną z implementacji. Systemy adaptacyjne są *środkiem* do personalizacji, ale personalizację można też osiągnąć przez statyczne profile uczących się, ścieżki oparte na wyborze lub dostosowanie przez ludzkiego tutora, które nie adaptuje się w czasie rzeczywistym.

Przegląd PRISMA 2020 obejmujący 22 interwencje w szkolnictwie wyższym umieszcza wsparcie personalizowanego uczenia się i ścieżki adaptacyjne wśród dominujących zastosowań SI, ale większość wdrożeń ulepszała istniejącą praktykę, a nie ją przekształcała ([[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh i in. (2026)]]).

[[intelligent-tutoring|Tutoring inteligentny]] plasuje się pośrodku: ITS to kanoniczne platformy *adaptacyjne*, które dostarczają spersonalizowane nauczanie przez ustrukturyzowane modelowanie studenta, podczas gdy tutorzy oparci na [[llm|LLM]] personalizują konwersacyjnie. Wszystkie trzy są członkami po stronie zastosowań rodziny [[student-modeling|modelowania uczącego się i nauczania adaptacyjnego]] — konsumują reprezentacje uczącego się wytwarzane przez [[student-modeling|modelowanie studenta]], [[knowledge-tracing|śledzenie wiedzy]] i [[cognitive-diagnosis|diagnozę poznawczą]], by zdecydować, czego nauczać dalej. Rozróżnienie ma znaczenie dla ewaluacji: badania, które nazywają system „adaptacyjnym", „personalizowanym" lub „indywidualizowanym" zamiennie (zob. niżej), mogą zacierać, czy zgłaszana korzyść pochodzi z adaptacji w czasie rzeczywistym, wyboru uczącego się czy dostosowania treści.

Przegląd systematyczny 61 badań dotyczących szkolnictwa wyższego z 2026 roku nadaje temu rozróżnieniu empiryczną wyrazistość. Kontrola kierowana przez uczącego się, czyli to, że studenci decydowali, kiedy, o co i jak pytać, została zakodowana w 46 badaniach (75.4%). Systemy celowe lub dostosowane do kursu pojawiły się w 10 (16.4%), a udokumentowaną adaptację sterowaną przez system w pięciu (8.2%); analiza wrażliwości przeglądu pozostawiła jedno ([[aybar-bellido-genai-individualization-sustainable-higher-ed-2026|Aybar-Bellido i in., 2026]]). Większość tego, co literatura nazywa personalizowanym uczeniem się, to elastyczny dostęp do ogólnego asystenta, a nie model uczącego się.

## Wyzwania pomiarowe

- **Personalizacja systemowa vs. postrzegana** — system może się adaptować, a uczący się nie czuje się rozpoznany
- **Trafność podłużna** — korzyści z personalizacji mogą zanikać, jeśli profile stają się nieaktualne lub nadmiernie dopasowane
- **Ryzyka dla [[equity-in-ai-education|równości]]** — nadmierna personalizacja może zamknąć uczących się w ścieżkach niskich oczekiwań

- **Ryzyka stronniczości** — warunkowanie na atrybutach studenta może zakodować stereotyp: przy stałych esejach informacja zwrotna dla studentów oznaczonych rasą, językiem lub niepełnosprawnością stawała się bardziej pochwalna i mniej krytyczna ([[marked-pedagogies-linguistic-bias-writing-feedback|Tan, Phalen i Demszky (2026)]]).

## Personalizacja a ocenianie

Personalizacja i [[assessment|ocenianie]] są w uczeniu się napędzanym przez SI ściśle sprzężone. Personalizacja adaptacyjna zależy od bieżącego pomiaru [[formative-assessment|formacyjnego]] tego, co uczący się wie (przez [[knowledge-tracing|śledzenie wiedzy]], [[student-modeling|modelowanie studenta]] i [[cognitive-diagnosis|diagnozę poznawczą]]), by zdecydować, co dostosować dalej — więc rzetelność sygnału [[assessment|oceniania]] bezpośrednio ogranicza jakość personalizacji. Odwrotnie, gdy [[summative-assessment|ocenianie sumujące]] jest personalizowane dla każdego uczącego się, [[bias-mitigation|sprawiedliwość]] i porównywalność stają się trudniejsze do ustalenia. [[research-methods-aied|Badania]] ostrzegają przed nadmiernym dostosowywaniem się do płytkich lub zaszumionych sygnałów: systemy [[adaptive-learning|adaptacyjne]], które błędnie mierzą uczącego się, mogą personalizować w sposób, który zmniejsza uczenie się, zamiast je wspierać, a studenci natywni dla SI, których [[self-assessment|samoocena]] jest niewiarygodna („nieobecna podstawa poznawcza"), są trudniejsi do dokładnego modelowania.

## Personalizacja w erze SI

Najsilniejszy dowód, że ta obawa nie jest hipotetyczna, pochodzi z [[personalization-paradox-adaptive-learning-emotions-2026|trzyfalowego badania podłużnego 486 chińskich studentów (Li, Lin i Qiu, 2026)]]. Wykazało ono, że im bardziej spersonalizowane studenci postrzegali swoje adaptacyjne środowisko SI, tym *niższe* było ich [[self-regulated-learning|samoregulowane uczenie się]]. Badanie nazywa to „paradoksem personalizacji". Zmiany emocji akademickich niosły większość efektu: napotkanie środowiska adaptacyjnego przewidywało mniej radości oraz więcej [[anxiety-and-stress|lęku]] i nudy, a te zmiany emocjonalne razem odpowiadały za około połowę związku między personalizacją a obniżoną samoregulacją. [[ai-literacy|Umiejętność korzystania z SI]] buforowała szkodę, osłabiając negatywny związek emocjonalny do nieistotności przy wysokiej umiejętności. Personalizacja wydaje się więc kupować dopasowanie adaptacyjne kosztem własnej aktywności [[regulation|regulacyjnej]] uczącego się, a badanie wskazuje na doświadczenie emocjonalne — nie tylko obciążenie poznawcze — jako kanał, przez który ten koszt jest ponoszony.

Tam, gdzie diagnoza stojąca za ścieżką jest zwalidowana, personalizacja się opłaca przez obniżanie obciążenia, a nie przez pokrycie większego zakresu: remediacja najkrótszą ścieżką wynosiła średnio 3.82 kroku i skróciła czas nauki o 22.0% (57.6 wobec 73.8 minuty), przy czym obciążenie poznawcze niosło 53.7% efektu po teście ([[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng i Huang, 2026]]).

Dowody na rzecz samego narzędzia mogą być negatywne już w małej skali: w pięciodniowym próbnym badaniu ułamków w szkole podstawowej (ostateczne n = 22) grupa kontynuująca zwykłą praktykę wykazała istotnie większe przyrosty rozumienia niż grupa z adaptacyjnym SI Mathbot, a autorzy wskazują na zakłócenia na poziomie klasy, zgadywanie i koszt licencji jako ograniczenia — etykieta „adaptacyjny" nie niesie ze sobą efektu ([[ai-powered-personalized-learning-elementary-fractions-2026|Holman (2024)]]).

[[reinforcement-learning|Uczenie ze wzmocnieniem]] jest odrębnym mechanizmem personalizacji, a [[riedmann-reinforcement-learning-education-review-2026|Riedmann, Schaper i Lugrin (2025)]] mapują jego dorobek empiryczny: ich przegląd [[meta-analysis-systematic-review|PRISMA]] 89 badań nad RL w edukacji wskazuje, że personalizacja RL koncentruje się w [[higher-ed|szkolnictwie wyższym]] i [[math-education|edukacji matematycznej]], a adaptacja jest realizowana głównie jako harmonogramowanie treści (n = 53) lub personalizacja związana ze wskazówkami, takimi jak podpowiedzi i informacja zwrotna (n = 36). Raportują, że polityki RL pokonywały nieadaptacyjne punkty odniesienia najczęściej w adaptacji związanej ze wskazówkami i w zmiennych [[affective-computing|afektywnych]] (63% testowanych badań), a przyrost uczenia się — zwłaszcza znormalizowany przyrost uczenia się — był najskuteczniejszym źródłem nagrody: praktyczna wskazówka przy projektowaniu sygnałów nagrody, które personalizują w kierunku rzeczywistego uczenia się, a nie [[student-engagement|zaangażowania]].

[[ai-coaching-rl-skill-development|Wang i in. (2026)]] pokazują, że sam cel nagrody jest wyborem personalizacyjnym: trener RL wytrenowany na niezależnych kompetencjach uczącego się skrócił czas okrążenia o 27.9% (p = 0.005), podczas gdy oparte na regułach wygaszanie nie przyniosło wiarygodnej zmiany, a autorzy argumentują, że agenci kodujący optymalizowani pod kątem wykonania zadania nie mają zachęty do tego, co człowiek zachowuje.

Bernstein i Sibia (2026) zaostrzają rozróżnienie między personalizacją zainteresowań a personalizacją ekspertyzy: analogie [[generative-ai|GenAI]] dopasowane do zainteresowań były opisywane jako bardziej angażujące i zapadające w pamięć, ale nie jednolicie bardziej wiarygodne, a niektórzy studenci woleli ogólne wyjaśnienie techniczne, nawet gdy analogia pasowała do zadeklarowanego zainteresowania, ze względu na samowystarczalność i kompletność ([[student-reception-genai-analogies-computing-2026|Bernstein i in., 2026]]). Ich zalecenie projektowe to personalizacja przez strukturę dziedziny źródłowej i pytanie studentów, co już wiedzą, a nie tylko, co ich interesuje, ponieważ to znajomość dziedziny źródłowej pozwala uczącemu się zbadać analogię. Zalecają też danie uczącym się kontroli nad personalizacją przez menu analogii, opcję włączenia lub oferowanie wersji ogólnej i spersonalizowanej razem. Sidorkin (2026) dokumentuje kolejne zestawienie na poziomie materiałów kursu, a nie pojedynczych wyjaśnień: tygodniowe lektury generowane na żądanie dla podyplomowego kursu przywództwa edukacyjnego były dostosowywane jednocześnie pod względem zainteresowań (sektor, rola zawodowa, lokalne przykłady) i poziomu rozumienia (tempo, definicje, głębokość). Powstałe dzienniki dzieliły wspólny szkielet (podobieństwo kosinusowe TF-IDF od 0.50 do 0.61), co odczytuje jako szablon z regulowanymi pokrętłami, a nie całościowe przepisanie dla każdego uczącego się. Wygenerowane lektury pokazują, że dostosowanie było strukturalne, ale nierówne w intensywności: znaczniki dostosowania na poziomie artefaktu wynosiły średnio 52.24 na 10 000 słów i wahały się od 38.74 do 74.29 między dziennikami, podczas gdy prompty zorientowane na rozumienie dawały od 3.4 do 8.7 razy więcej definicyjnego [[scaffolding|wsparcia strukturalnego]] niż bazowy tekst objaśniający.

Trzecią osią personalizacji jest *cel*, i to jest wejście, z którym planery SI radzą sobie najgorzej. [[personapath-personalized-learning-paths-2026|Liu i in. (2026)]] zestawili 2000 syntetycznych person uczących się z grafem wymagań wstępnych obejmującym 347 podręczników i 4092 pojęcia i poprosili dziesięć LLM-ów o zaplanowanie, krok po kroku, jaką wiedzę uczący się powinien przyswoić, by dotrzeć do wskazanej jednostki docelowej. Modele tworzyły strukturalnie poprawne programy — DeepSeek-V3.1 osiągnął 90.9% w zakresie trafności wymagań wstępnych i [[hallucination-risk|halucynacji]] — ale nie potrafiły ich dostosować do uczącego się. Adaptatywność sięgała maksymalnie 44.7%, wskaźnik zaliczeń DeepSeek-V3.1 wynosił 29.5% w edukacji podstawowej i 14.6% w szkolnictwie wyższym, a usunięcie pola opanowania z persony kosztowało do 26.1 punktu procentowego adaptacyjności, pozostawiając trafność prawie niezmienioną. Wygenerowanie całej ścieżki w jednym przebiegu zamiast interaktywnie podniosło trafność o nawet 30.8 punktu, obniżając adaptacyjność o 28.8. Twierdzenie „spersonalizowane" jest twierdzeniem o odpowiadaniu na stan uczącego się, a zmienna stanu jest tą częścią, bez której te planery mogą najłatwiej się obejść — obliczeniowy odpowiednik obawy pomiarowej opisanej wyżej.

Czwartą osią jest *odbiorca*, a nie indywidualny uczący się: [[bespoke-industry-personalized-lecture-videos-2026|Bespoke]] regeneruje istniejący wykład dla nazwanej grupy zawodowej (ochrona zdrowia, finanse lub energetyka), a jego eksperccy oceniający punktowali wersje ujęte branżowo o 0.32 punktu wyżej w głębi personalizacji (3.97 vs. 3.65), podczas gdy kalibracja odbiorcy pozostawała w tyle (3.52). Dostosowanie do kohorty, a nie do uczącego się, jest tańszą i łatwiejszą w obsłudze formą personalizacji, ale [[rubrics|rubryka]], która je mierzyła, oceniała postrzegane dopasowanie, a nie wyniki uczniów.

Personalizacja może przewyższyć ludzkiego prezentera: w dużym kursie online (493 respondentów) studenci uszeregowali wygenerowane przez SI spersonalizowane filmy wyżej niż niespersonalizowane nagrania ludzkie (średnia ranga 2.26 wobec 2.69), a 88.4% umieściło jakiś spersonalizowany film na pierwszym miejscu, wobec 73.8% dla nagrań ludzkich ([[personalized-ai-generated-videos-preference-2026|Tomlinson i in. (2026)]]).

Personalizacja może też złożyć wszystkie trzy zmienne uczącego się w jeden potok na rzeczywistej platformie drugiego języka: [[gharahighehi-personalized-second-language-learner-preferences-2026|Gharahighehi i in. (2026)]] łączą modele preferencji, biegłości i zaangażowania na dziennikach NedBox od 7346 uczących się. Materiały są szeregowane przez lekki system rekomendacji EASE (AUROC 0.955), pierwsza 10 jest ponownie szeregowana według szacunków biegłości DeepIRT (najlepszy MCC 0.34), a pozycje oznaczane przez las przeżycia jako wysokie ryzyko porzucenia są filtrowane (C-index 0.662). Poziom wejściowy każdego uczącego się jest ustawiany na poziom, którego przewidywane prawdopodobieństwo poprawnej odpowiedzi jest najbliższe 0.75.

Preferencja, którą czyta system personalizacji, może być tą, którą sam wytworzył. W dwóch eksperymentach laboratoryjnych z 61 studentami inżynierii preferencja dla podobnych rekomendacji podążała za tym, co uczestnicy otrzymali: mediana 4.5 w kohorcie bez dokładności wobec 6.0 w obu kohortach z dokładnym szeregowaniem. Zadanie pytania o preferencję przed zadaniem, a nie po nim, również ją przesunęło: 3.0 wobec 6.0 w kohortach 15 i 16 osób. [[recommender-systems-and-learning-paths|System rekomendacji]], który dostosowuje się do zadeklarowanej preferencji, częściowo dopasowuje się do ekspozycji, którą sam stworzył ([[songer-choice-diversity-educational-recommender-systems-2024|Songer i Yamamoto, 2024]]).

**Generatywna SI otwiera na nowo kwestię stylów uczenia się, nie rozstrzygając jej.** [[nawarathne-genai-learning-styles-2026|Nawarathne, Haddela i Kodagoda (2026)]] przejrzeli 41 badań mapujących generatywną SI na VARK, Kolba, Feldera-Silvermana oraz Honeya i Mumforda i stwierdzili, że wartość leży w multimodalnej elastyczności — ta sama treść w kilku formatach naraz — a nie w dopasowaniu do stałej preferencji stylu. Przegląd odnotowuje też wieloletnią krytykę, że teorie stylów uczenia się nie mają solidnych podstaw empirycznych.

## Jak mocne są dowody

Jedyne dostępne tu oszacowanie łączne pochodzi z [[meta-analysis-systematic-review|metaanalizy]] czterech badań kontrolowanych obejmujących 420 studentów, wszystkich w szkolnictwie wyższym w dziedzinie informatyki i inżynierii ([[govea-sotomayor-personalized-learning-meta-analysis-2026|Govea Sotomayor i García Ortiz, 2026]]). Połączony efekt w modelu losowym jest duży, *g* = 1.01 (95% CI 0.33–1.68), i liczbę tę należy czytać jako ostrzeżenie, a nie nagłówek. Przy czterech badaniach korekta Hartunga-Knappa poszerza przedział do od −0.10 do 2.11 (*p* = .063), co obejmuje brak efektu.

Heterogeniczność jest poważna: *Q*(3) = 25.20, I² = 88.8%, τ² = 0.41. Przedział predykcji na poziomie 95%, od −0.42 do 2.43, oznacza, że nowe wdrożenie mogłoby prawdopodobnie dać wynik zerowy lub negatywny. Dwa z czterech badań były obarczone poważnym ryzykiem błędu i niosły 53% wagi. Nie można było ocenić błędu publikacji, ponieważ zwykłe testy wymagają co najmniej dziesięciu badań.

Pewność w skali GRADE oceniono jako bardzo niską. Uczciwe odczytanie jest takie, że oszacowanie punktowe jest duże, a przedział zbyt niepewny, by na nim działać. Połączonym wynikiem były osiągnięcia akademickie na kursach informatyki i inżynierii, a nie uczenie się w szerokim sensie. Twierdzenia, że personalizacja SI działa, powinny nieść ten kwalifikator, ponieważ jest to najcieńsza podstawa, na której opierają się dowody.

## Mikropersonalizacja warunkowana promptem

[[prompt-engineering-personalization-ai-teaching-assistant-2026|Basu, Kakar i Goel (2026)]] pokazują, że lukę między personalizacją systemową a postrzeganą można zaadresować na poziomie odpowiedzi. Ich framework dla tutora Jill Watson [[llm|LLM]]/[[rag|RAG]] łączy preferencje wybrane przez uczącego się (abstrakcja, szczegółowość, percepcja, przetwarzanie, rozumienie) z zapotrzebowaniem poznawczym wnioskowanym przez system ([[cognitive-diagnosis|taksonomia Blooma]]), by wytworzyć 96 mikroprofili dostosowywanych przy każdej interakcji przez [[prompt-engineering|ustrukturyzowane warunkowanie promptu]] — bez ponownego trenowania i bez autorskiego opracowania [[discipline-specific-aied|specyficznego dla dziedziny]]. To hybryda [[adaptive-learning|adaptowalności]] (wybór preferencji przez uczącego się) i adaptacyjności (ocena poznawcza sterowana przez system), pokazująca, że personalizacja *sposobu* prezentacji treści może być jednocześnie skalowalna i postrzegalna dla uczących się.

## Niejednoznaczność terminologiczna

Powracającym problemem jest to, że „personalizowane uczenie się" to szeroki, luźno zdefiniowany termin parasolowy. Przeglądy systematyczne ([[khalifeh-redefining-personalized-learning-ai-2026|Khalifeh i in., 2026]]) stwierdzają, że [[adaptive-learning|uczenie się adaptacyjne]], nauczanie indywidualne, uczenie się dostosowane i personalizowane uczenie się są używane zamiennie, bez powszechnie przyjętej definicji — źródło niejednoznaczności pojęciowej, która komplikuje syntezę badań i praktykę opartą na dowodach. Dziedzina coraz częściej domaga się jednolitego frameworku i definicji, by „spersonalizowane" oznaczało precyzyjne, poparte dowodami twierdzenie, a nie mglistą etykietę (punkt wzmocniony przez [[limitations-in-aied-research|krytykę słabego użycia konstruktów]]).

## Implikacje dla praktyki

**Dla nauczycieli**

- Pytaj, co jest dostosowywane, zanim uwierzysz słowu „spersonalizowane": treść, sekwencja, tempo, afekt czy prezentacja. Różne adaptacje niosą różne dowody, a tylko niektóre mają przypisane wyniki uczenia się.
- Preferuj systemy, które skracają ścieżkę, nad systemami, które dodają treść. Zmierzona korzyść w badaniu remediacji to 22% mniej czasu nauki, a nie większy zakres materiału.
- Zachowaj te części dyscypliny, których wygenerowany zbiór danych nie może dostarczyć — zbieranie danych, pomiar, projektowanie badań — jako rzeczywistą pracę, i pozwól personalizacji działać na praktyce wokół nich.

**Dla twórców**

- Raportuj wyniki uczenia się, a nie tylko zaangażowanie i afekt. Odkrycie z ankiety, że przyrost uczenia się jest najrzadziej raportowaną miarą, opisuje to, co dziedzina obecnie dostarcza, a nie szablon do kopiowania.
- W swojej ewaluacji odróżniaj jakość generowania od jakości adaptacji, najlepiej raportując obie osobno, ponieważ silna trafność wymagań wstępnych może współistnieć z adaptacyjnością poniżej 50%.
- Traktuj cel nagrody jako samodzielny wybór personalizacyjny: trener RL wytrenowany na niezależnych kompetencjach uczącego się skrócił czas okrążenia o 27.9% (p = 0.005), podczas gdy oparte na regułach wygaszanie nie przyniosło wiarygodnej zmiany.

**Dla badaczy**

- Przestańcie mylić personalizację z adaptacją w konstruktach, które mierzycie, i mówcie wprost, który mechanizm wywołał efekt.
- Raportujcie znormalizowany przyrost uczenia się jako wynik pierwszorzędowy; jego rzadkość w literaturze to luka do zamknięcia, a nie konwencja do odziedziczenia.

## Częste błędne przekonania

**„Personalizowane uczenie się i uczenie się adaptacyjne to to samo."** Systemy adaptacyjne to jeden ze *środków* do personalizacji, a nie jej definicja. Personalizację można równie dobrze osiągnąć przez statyczne profile uczących się, ścieżki oparte na wyborze lub dostosowanie przez ludzkiego tutora, które nigdy nie adaptuje się w czasie rzeczywistym. Traktowanie tych dwóch pojęć jako synonimów sprawia, że szkoła oferująca bogaty wybór uczącym się, ale bez silnika adaptacyjnego, wygląda na niepersonalizowaną, a mocno adaptacyjny dryl wygląda na bardziej zorientowany na uczącego się, niż jest.

**„Personalizacja się opłaca, bo pokrywa więcej materiału."** Tam, gdzie diagnoza stojąca za ścieżką jest rzeczywiście zwalidowana, opłaca się przez *obniżenie obciążenia, a nie przez pokrycie*: remediacja najkrótszą ścieżką wynosiła średnio 3.82 kroku i skróciła czas nauki o 22.0% (57.6 wobec 73.8 minuty), a efekt niosło obciążenie poznawcze. Korzyścią jest mniej zbędnych kroków, a nie więcej treści na godzinę.

**„Model, który potrafi wygenerować spójny [[curriculum-design|program nauczania]], potrafi go spersonalizować."** Generowanie i adaptacja to różne zdolności, a luka między nimi jest duża. Generatory programów były mocne w trafności wymagań wstępnych i halucynacji — DeepSeek-V3.1 uzyskał 90.9% — ale słabe w dostosowaniu do uczącego się: adaptacyjność sięgnęła szczytu 44.7%, a wskaźnik zaliczeń DeepSeek-V3.1 spadł do 29.5% w warunku podstawowym. Trafność wymagań wstępnych to nie personalizacja.

**„Generowanie materiału usuwa ograniczenie, które narzuca prawdziwa treść."** Generowanie rozluźnia jedno ograniczenie i nie może rozluźnić innych. [[arthur-dagflow-agentic-synthetic-data-statistics-2026|DagFlow-AI]] generuje syntetyczne zbiory danych statystycznych dopasowane do zadeklarowanego zainteresowania studenta, celów kursu i zamierzonego poziomu umiejętności — trójstronne dopasowanie, które prawdziwe zbiory danych rzadko spełniają — ale jego autorzy jasno określają granicę: dane syntetyczne nie mogą nauczyć zbierania danych, pomiaru ani projektowania badań, więc narzędzie uzupełnia prawdziwe dane, a nie je zastępuje.

**„Raportowane [[learning-gains|przyrosty uczenia się]] są tym, co waliduje te systemy."** W przeglądanych tu badaniach RL i personalizacji polityki pokonywały nieadaptacyjne punkty odniesienia najczęściej w adaptacji związanej ze wskazówkami i w zmiennych afektywnych (63% testowanych badań), podczas gdy przyrost uczenia się — zwłaszcza znormalizowany przyrost uczenia się — był *najrzadziej* raportowanym wynikiem. Literatura, która raportuje zaangażowanie i afekt znacznie częściej niż uczenie się, nie jest dowodem, że uczenie się dominuje.
