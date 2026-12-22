---
title: Stronniczość automatyzacji (Automation Bias)
type: concept
foundations: [cognitive-offloading, human-ai-collaboration, ai-literacy]
pedagogy: [metacognition]
ethics: [trust-calibration, automation-bias]
audience: [instructors, learners, administrators, software developers]
confidence: high
connected_faqs: [reducing-over-reliance, verify-ai-output]
contributors: [editor]
translation_of: concepts/automation-bias
source_updated: "2026-12-11T13:05:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [trust-calibration, bias-mitigation, cognitive-offloading, human-in-the-loop-ai, explainable-ai, learning-analytics, recommender-systems-and-learning-paths, automated-assessment, scaffolding, self-efficacy, ai-detection, remote-proctoring, ai-literacy]
connected_articles: [shi-human-ai-complementarity-safety-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, human-in-the-loop-ai-scoring-national-assessment-2026, in-the-loop-educational-ai-learning-sciences-2026, factria-responsible-institutional-analytics-2026, ludia-udl-ai-thought-partner-2026, extended-minds-coupling-flexibility-2026, ground-truth-reliability-aied, polished-artifacts-fragile-engagement-2026, page-cognitive-partnership-cycle-human-ai-2026, eight-mode-ai-engagement-typology-2026, assessing-student-drive-framework-2025, sun-llm-nursing-education-professional-identity-2026, geoscience-field-learning-genai-2026, ahmadfard-interactive-oer-review-2026, alshahrani-health-sciences-ai-use-2026, ai-literacy-legal-translation-2026, morales-cevallos-ai-forensic-science-education-2026, rana-genai-design-thinking-2025, kim-overtrust-ai-literacy-2026, haiml-human-centered-ai-metacognitive-model-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, academic-erasure-complexity-ai-writing-2026, llm-fallacy-misattribution, surdilovic-diagnostic-deference-ai-faculty-2026, liu-teachers-detect-ai-factual-errors-2026, automation-bias-human-ai-review-2025, mason-framing-substitution-proxy-confidence-medical-2026]
created: "2026-12-01T18:09:33-05:00"
updated: "2026-12-12T19:13:56-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Synteza:** Stronniczość automatyzacji to ludzki tryb błędu, który sprawia, że decyzja wspomagana przez SI jest błędna, nawet wtedy, gdy system ma rację. Ludzie przyjmują automatyczną rekomendację, którą zakwestionowaliby, gdyby sami doszli do tego samego wniosku, i przestają szukać dowodów, które by jej zaprzeczyły. W edukacji rozstrzygające osądy są już zautomatyzowane w kilku miejscach — oceny, flagi gotowości, werdykty nadzoru egzaminacyjnego, etykiety prawdy podstawowej, podpowiedzi — więc błąd przypisuje się temu, kto zatwierdza wynik. Jest to mniej cecha osobowości niż właściwość przepływu pracy: pojawia się tam, gdzie weryfikacja jest opcjonalna, gdzie wynik jest płynny i gdzie sprawdzający płaci cenę za wątpliwość.

## Pytania do rozważenia

- Kiedy nauczyciel unieważnia decyzję algorytmu, to unieważnienie jest zwykle kontrolą. Co dzieje się z tą kontrolą, gdy nauczyciel wierzy, że algorytm jest lepiej poinformowany niż on sam?
- Możliwe są dwa niepowodzenia: przyjęcie błędnej rekomendacji i odrzucenie prawidłowej. Które z nich wychwytuje proces w twojej instytucji, a które nagradza?
- Jeśli pulpit oznacza ucznia jako zagrożonego, co musiałbyś wiedzieć, żeby się z tym nie zgodzić — i skąd ta wiedza miała pochodzić?
- [[trust-calibration|Badania nad zaufaniem]] przewidują, że ludzie wątpiący w siebie najsilniej opierają się na maszynach. Co to znaczy, że wśród uczniów dowody wskazują na odwrotność?
- Czyj osąd zostaje wyparty, gdy SI pisze [[feedback|informację zwrotną]], ustala ocenę lub przygotowuje projekt interwencji — i czy [[human-in-the-loop-ai|człowiek w pętli]] ma realną możliwość interweniowania, czy tylko formalną?

## Wprowadzenie

Uczniowie i [[teacher-role|nauczyciele]] pracują już obok systemów, które wydają osądy: skanerów oceniających eseje, [[visualization|pulpitów]] zaangażowania, detektorów nadzoru egzaminacyjnego, modeli adnotacji, które wytwarzają etykiety, podpowiedzi w tutoringu. Każdy z tych wyników trafia do osoby, która musi zdecydować, czy go przyjąć, a stronniczość automatyzacji nazywa przewidywalne niepowodzenie tej osoby w sprawdzeniu. Stronniczość automatyzacji należy do ludzkiej strony problemu. Stronniczość wewnątrz modelu — skośne dane treningowe, nierówne wskaźniki błędów między grupami — jest udokumentowana w części poświęconej [[bias-mitigation|ograniczaniu stronniczości]]. Pytanie stawiane tutaj dotyczy tego, co dzieje się po tym, jak model się już wypowiedział.

Pojęcie ma znaczenie dla edukacji, ponieważ ludzie w pętli rzadko są specjalistami. Nauczyciel, który decyduje, czy zaufać algorytmicznej rekomendacji dotyczącej ucznia, jest ekspertem dziedzinowym z trzydziestoma innymi uczniami w sali i bez ścieżki audytu. Oceniający, któremu pokazano wynik maszynowy przed oceną eseju, zostaje poproszony o niezgadzanie się z liczbą, która nie ma widocznej historii. Stronniczość automatyzacji sprawia, że te pozycje są trudne, i dlatego „człowiek przegląda wynik” jest słabszą ochroną, niż to brzmi.

## Czym błąd jest, a czym nie jest

Literatura rozdziela dwa rodzaje błędów. **Zaniechanie** polega na tym, że nie zauważa się, iż system automatyczny nic nie zrobił, choć powinien był zadziałać, albo że przegapił przypadek, który miał wychwycić.

**Działanie** polega na przyjęciu czynności lub osądu, który system wytworzył błędnie. Wersja edukacyjna jest dobrze znana: esej, który dostał dobrą ocenę i nie został przeczytany ponownie, uczeń oznaczony flagą i nierozmawiany, podpowiedź wykonana bez sprawdzenia.

Trzy sąsiednie pojęcia łatwo pomylić z tym błędem, a literatura konsekwentnie je rozdziela:

- [[trust-calibration|Kalibracja zaufania]] to stan polegania danej osoby w stosunku do faktycznej niezawodności systemu. Stronniczość automatyzacji to konkretny błąd, na który taki stan pozwala, a oba zjawiska mierzy się inaczej.
- [[cognitive-offloading|Odciążanie poznawcze]] to przekazywanie pracy umysłowej narzędziu. Odciążanie może być uzasadnione; stronniczość automatyzacji to to, co dzieje się, gdy przekazanie wymyka się przeglądowi.
- Stronniczość po stronie modelu jest właściwością systemu. Stronniczość automatyzacji jest właściwością interakcji i pozostaje dostępna nawet wtedy, gdy model jest doskonale dokładny.

Niedopasowanie, które czyni to zjawisko wyrazistym, polega na tym, że stronniczość automatyzacji nie potrzebuje żadnego błędu maszyny. [[geoscience-field-learning-genai-2026|Przegląd zastosowań generatywnej SI w naukach o Ziemi]] w uczeniu terenowym buduje trzy mechanizmy na zakotwiczeniu, błędzie potwierdzenia i stronniczości automatyzacji — wstępne strukturyzowanie uwagi, zakotwiczenie interpretacyjne i przeniesienie autorytetu — i wprost stwierdza, że żaden z nich nie wymaga, by wynik był fałszywy.

## Dlaczego decyzje edukacyjne są narażone

Pięć miejsc skupia większość ryzyka, a w każdym z nich zatwierdza wynik inna osoba:

1. **Ocenianie i informacja zwrotna.** [[automated-assessment|Automatyczne ocenianie]] i analizatory tekstu wytwarzają liczbę lub komentarz, które człowiek może przyjąć bez ponownego przeczytania pracy.
2. **Analityka i wczesne ostrzeganie.** [[learning-analytics|Pulpity analityczne]] wnioskują o uczestnictwie i ryzyku na podstawie danych o kliknięciach i zgłoszeniach, a następnie przedstawiają wniosek jako flagę. [[recommender-systems-and-learning-paths|Systemy rekomendacyjne]] idą dalej i szeregują to, co uczeń powinien zrobić w następnej kolejności.
3. **Nadzór egzaminacyjny i wykrywanie nieprawidłowości.** [[remote-proctoring|Systemy nadzoru zdalnego]] i [[ai-detection|narzędzia wykrywające]] wysuwają podejrzenie, które rozstrzyga człowiek, często pod presją czasu.
4. **Sama prawda podstawowa.** Gdy modele opisują etykiety, które badania później traktują jako prawdę, błąd wchodzi do aparatu [[educational-measurement|pomiaru]].
5. **Wsparcie skierowane do uczącego się.** [[intelligent-tutoring|Podpowiedzi]], wyjaśnienia i szkice zachęcają uczniów, by przyjęli opis materiału zamiast zbudowali własny.

## Co pokazują dowody

### Nauczyciele ustępujący ocenom i rekomendacjom

Najjaśniejsze ujęcie mechanizmu znajduje się w pracach skierowanych do nauczycieli. [[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe i in. (2026)]] opisują systemy diagnostyczne, które widzą wyniki i czas ukończenia, podczas gdy [[motivation|motywacja]], historia uczenia się i dynamika klasy pozostają dla nich niewidoczne, i ostrzegają, że stronniczość automatyzacji może popychać nauczycieli do ustępowania rekomendacjom zbudowanym na tak wycinkowym obrazie. Ich remedium nie jest lepszy wynik, lecz inna postawa: tam, gdzie wyjaśnienie jest słabe, nauczyciele muszą mocniej opierać się na własnej obserwacji tego, jak uczniowie zachowują się podczas korzystania z SI.

Najostrzejsza luka pojawia się w punkcie osądu. [[human-in-the-loop-ai-scoring-national-assessment-2026|Badanie oceniania w egzaminie krajowym (2026)]] polega na tym, że oceniający przeglądają wyniki maszynowe, a jego autorzy wprost nazywają niezbadany mechanizm: to, czy oceniający, którym pokazano wyniki SI przed oceną, są przez nie zakotwiczeni, czy im ustępują, pozostaje niezmierzone, i proponują jako następny krok eksperymenty z oceniającymi w warunkach zaślepionych i niezaślepionych. Twierdzenie o człowieku w pętli jest więc w tym projekcie założeniem, a nie ustaleniem — i to w dobrej wersji tego projektu.

Eksperyment dotyczący nadzoru bezpieczeństwa dostarcza teraz pomiaru w pokrewnym otoczeniu. Wśród 416 oceniających i 3957 pozycji pokazanie kandydatów modelu przed odpowiedzią człowieka obniżyło dokładność oceniających na pozycjach, w których model się mylił, z 36.7% do 20.6%, podczas gdy dokładność wzrosła o 7.3 punktu na pozycjach, w których model miał rację ([[shi-human-ai-complementarity-safety-2026|Shi i in., 2026]]). Oceniający stali się ogólnie dokładniejsi i mniej zdolni do wychwytywania błędów, po to by je wychwytywać, co jest działaniem błędu dokładnie tak, jak podejrzewali autorzy badania egzaminu krajowego: odpowiedź maszyny ustawia ramę, a człowiek dostosowuje się w jej obrębie.

Wersja skierowana do nauczycieli została już przeprowadzona na treści, a nie na ocenach. [[liu-teachers-detect-ai-factual-errors-2026|Liu i in. (2026)]] poprosili 303 nauczycieli edukacji wczesnoszkolnej o przegląd dwunastu odpowiedzi SI zawierających podłożone błędy; 49.2% nie zgłosiło żadnej flagi, a d′ = 0.287 wobec c = 1.105 opisuje raczej zaniechanie niż ślepotę.


### Pulpity analityczne i twierdzenie o człowieku w pętli

[[in-the-loop-educational-ai-learning-sciences-2026|Przegląd nauk o uczeniu się poświęcony edukacyjnej SI w pętli (2026)]] nadaje temu wzorcowi ogólną postać: pulpity wnioskują o uczestnictwie na podstawie kliknięć, automatyczna [[writing-education|informacja zwrotna w pisaniu]] przedkłada cechy powierzchniowe nad argumentację, a światła wczesnego ostrzegania z góry interpretują trajektorie. Stronniczość automatyzacji pogłębia każdy z tych efektów, a przegląd traktuje [[trust|zaufanie]] jako wynik socjotechniczny kształtowany przez przejrzystość, postrzeganą kompetencję i realne prawo do unieważnienia, a nie jako stałą postawę.

Dwa projekty biorą ten punkt poważnie. [[factria-responsible-institutional-analytics-2026|FACTRIA (2026)]] utrzymuje człowieka w pętli, odmawiając rekomendowania: w badaniu metodą głośnego myślenia z jedenastoma [[stakeholders|interesariuszami]] czytającymi cztery rzeczywiste przypadki analityczne, zakodowanym przy k Cohena 0.76, [[conversational-ai|chatbot]] wspierał interpretację i wyraźnie odmawiał podejmowania decyzji, a jego autorzy wskazują stronniczość automatyzacji i bezkrytyczną akceptację jako ryzyka szczątkowe. [[ludia-udl-ai-thought-partner-2026|LUDIA (2026)]] kieruje każdy wynik przez edukatora, a potem przyznaje, że ta ochrona jest słabsza, niż wygląda, ponieważ edukatorem najbardziej skłonnym do przyjęcia słabej sugestii jest ten, kto wierzy, że LUDIA rozumie [[universal-design-for-learning|uniwersalne projektowanie dla uczenia się]].

Punkt pojęciowy, który wiąże te obserwacje, pochodzi z [[extended-minds-coupling-flexibility-2026|ujęcia umysłów rozszerzonych przez sprzężenie i elastyczność (2026)]]: sama formalna możliwość przyjęcia lub odrzucenia nie umieszcza człowieka wewnątrz wytwarzania osądu, jeśli stronniczość automatyzacji ją pokonuje. Nadzór wymaga rzeczowej możliwości interwencji, a przycisk odrzucenia, którego nikt nie naciska, nie jest nadzorem.

### Prawda podstawowa i adnotacja przez LLM

Pojęcie dociera do potoku badawczego przez adnotację. [[ground-truth-reliability-aied|Analiza niezawodności prawdy podstawowej (2026)]] wymienia ryzyka korzystania z LLM-ów jako adnotatorów: nadmierne zaufanie do wyniku bez weryfikacji, walidację okrężną, w której model ocenia własny wynik, oraz ciche pogorszenie, w którym etykiety pozostają zwodniczo spójne, a jednocześnie dryfują w stronę błędu. Stronniczość automatyzacji zanieczyszcza tu wzorzec odniesienia, względem którego ocenia się każdy późniejszy pomiar.

### Uczący się i autorytet epistemiczny

Dla uczniów mechanizm dotyczy tego, komu przypisuje się myślenie. [[polished-artifacts-fragile-engagement-2026|Analiza wypolerowanych artefaktów z perspektywy CSCL (2026)]] ugruntowuje swój wątek społeczno-poznawczy w stronniczości automatyzacji — przypisywaniu SI większej kompetencji epistemicznej, niż uzasadnia sytuacja — i łączy go z drugim wątkiem, w którym wypolerowane produkty zewnętrzne wywołują domknięcie. [[page-cognitive-partnership-cycle-human-ai-2026|Cykl partnerstwa poznawczego (2026)]] wymienia stronniczość automatyzacji wśród czterech trybów błędu, które pozwalają iteracji zastąpić myślenie, obok [[cognitive-offloading|odciążania]], iluzji rozumienia i rekurencyjnego wzmacniania błędu. [[eight-mode-ai-engagement-typology-2026|Typologia zaangażowania (2026)]] traktuje ją jako jeden z ośmiu trybów: pytanie modelu, co mówi literatura, jest ruchem wyroczni, którego charakterystycznym ryzykiem jest przyjęcie odpowiedzi.

Dwa artykuły twierdzą, że przeciwwagą jest dyspozycja, a nie reguła. [[assessing-student-drive-framework-2025|Ramy Drive (2025)]] proponują aktywną [[agency|sprawczość człowieka]] jako poznawczą ochronę przed stronniczością automatyzacji i [[deskilling|utratą umiejętności]], która następuje po odciążaniu. [[sun-llm-nursing-education-professional-identity-2026|Przegląd pielęgniarski (2026)]], czytający 489 badań z 47 krajów przez pryzmat nabywania umiejętności Benner, teorii obciążenia poznawczego, stronniczości automatyzacji i kształtowania tożsamości Wengera, dochodzi do wniosku, że to samo narzędzie pomaga lub szkodzi w zależności od tego, czy wypiera pracę zbędną dla kompetencji, czy pracę, która ją konstytuuje.

### Gdy błąd jest nazwany ryzykiem, a nie zmierzony

Znaczna część literatury wymienia stronniczość automatyzacji w modelu zagrożeń bez jej testowania, a to rozróżnienie ma znaczenie dla tego, jak dużą wagę można przypisać pojęciu. [[ahmadfard-interactive-oer-review-2026|Przegląd interaktywnych otwartych zasobów edukacyjnych (2026)]] umieszcza ją wśród powracających ryzyk, które osłabiają sprawczość uczących się i nauczycieli, wymienionych, a nie zmierzonych. [[alshahrani-health-sciences-ai-use-2026|Badanie ankietowe w naukach o zdrowiu (2026)]] odczytuje [[ethics|etyczne]] obawy 310 studentów jako argument za [[professional-training|szkoleniem zawodowym]], które obejmuje stronniczość automatyzacji wprost. [[ai-literacy-legal-translation-2026|Badanie tłumaczeń prawniczych (2026)]] postuluje nauczanie postedycji i weryfikacji jako ocenianych umiejętności, wskazując presje stronniczości automatyzacji i iluzji jakości, które sprawiają, że błędne tłumaczenia łatwo przeoczyć. [[morales-cevallos-ai-forensic-science-education-2026|Przegląd dotyczący nauk sądowych (2026)]] stwierdza, że stronniczość automatyzacji jest udokumentowana w uwzględnionych badaniach, i proponuje ćwiczenia oparte na przypadkach zbudowane z opisanych niepowodzeń. [[rana-genai-design-thinking-2025|Badanie myślenia projektowego (2025)]] zamienia ją w wymóg projektowy: [[scaffolding|rusztowania]], które utrzymują ludzki osąd w centrum, przeciwdziałając zarówno odciążaniu, jak i stronniczości automatyzacji.

Inny błąd tkwi w wyniku, a nie w użytkowniku. W Esmeraldas w Ekwadorze 90 osób z edukacji i społeczności lokalnych opisało narzędzia do obrazów zmieniające odcień skóry, fakturę włosów i rysy twarzy uczestników pochodzenia afroekwadorskiego, przy czym jedna z nich nazwała to „formą rasizmu, nawet jeśli cyfrową” — szkoda reprezentacyjna, której nie rejestruje żadna metryka dokładności ([[medranda-morales-ethnoeducation-ai-literacy-ecuador-2026|Medranda Morales i García Iturralde, 2026]]).

Eksperyment w edukacji stomatologicznej manipulował wyłącznie etykietą źródła przy identycznych rekomendacjach i stwierdził zbliżone wskaźniki ustępowania i korygowania przy przypisaniu SI i wykładowcy, z oszacowaniami zbyt nieprecyzyjnymi, by ustalić równoważność [[surdilovic-diagnostic-deference-ai-faculty-2026|Surdilovic i in. (2026)]].

[[automation-bias-human-ai-review-2025|Romeo i Conti (2025)]] argumentują, że konstrukt był traktowany jako jeden błąd, gdy jest ich dwa. Błędy komisji polegają na przyjęciu błędnej rady; błędy pominięcia na braku działania, gdy system milczy. W przeglądzie 35 badań ekspertyza obniżała błędy komisji, pozostawiając błędy pominięcia bez zmian — w jednym badaniu z 27 radiologami akceptacja fałszywych alarmów spadła z 79,7% do 19,8% — a użytkownicy wykrywali przeoczenia SI trudniej niż fałszywe alarmy, dlatego wyjaśnienie potrafi naprawić pierwsze i nie sięga drugiego.

## Gdzie dowody są ubogie, mieszane lub odwrócone

**Przewidywanie, które zawiodło.** Literatura o stronniczości automatyzacji przewiduje, że ludzie wątpiący we własny osąd najsilniej opierają się na maszynach, więc niskie [[self-efficacy|poczucie własnej skuteczności]] powinno dawać wysokie nadmierne zaufanie. [[kim-overtrust-ai-literacy-2026|Badanie nadmiernego zaufania (2026)]] znalazło przeciwny znak: pewni siebie studenci przyjmowali [[generative-ai|generatywną SI]] wcześniej, gromadzili pozytywne doświadczenia i ufali narzędziu bardziej. Projekt jest przekrojowy i nie może ustalić żadnej sekwencji, co autorzy mówią więcej niż raz, więc ustalenie nie obala mechanizmu — pokazuje jednak, że wersja klasowa może nie działać w kierunku przewidywanym przez wersję laboratoryjną.

**Brakuje rozstrzygającego eksperymentu.** Nikt nie przeprowadził porównania oceniania zaślepionego i niezaślepionego, które wyizolowałoby zakotwiczenie przez wyniki maszynowe, więc ochrona w postaci człowieka w pętli w ocenianiu opiera się na prawdopodobieństwie. To samo dotyczy pulpitów: badania opisują, co nauczycielom pokazano, rzadko to, co robią inaczej z tego powodu.

**Twierdzenia pojęciowe przewyższają liczbę pomiarów.** [[haiml-human-centered-ai-metacognitive-model-2026|Model HAIML (2026)]] buduje swoje ramy na badaniach nad stronniczością automatyzacji i oferuje ramy dydaktyczne, a nie ich test. Cykl partnerstwa poznawczego oferuje sześć twierdzeń i program badawczy. Oba są użyteczne w projektowaniu i żaden nie jest dowodem na skalę zjawiska w edukacji.

**Argument o stawce jest najsilniejszą częścią.** Eseje wiążą mechanizm z konsekwencjami instytucjonalnymi: [[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz i Castro Samayoa (2026)]] nazywają stronniczość automatyzacji jednym z trzech mechanizmów erodujących praktykę krytycznego obywatelstwa, a [[academic-erasure-complexity-ai-writing-2026|analiza instytucjonalnego nadzorowania korzystania z SI (2026)]] łączy ją z pracą afektywną polegającą na egzekwowaniu [[educational-policy-ai|polityki dotyczącej SI]]. [[llm-fallacy-misattribution|Analiza błędu LLM]] dostarcza najczystszego rozróżnienia w pobliżu: stronniczość automatyzacji dotyczy nadmiernego polegania na systemie podczas decyzji, podczas gdy jej przedmiotem jest postrzeganie przez użytkownika, że wynik był jego własną kompetencją.

## Implikacje dla praktyki

- **Uczyń sprawdzenie tanim i zaślepionym.** Zapisz ludzki osąd przed pokazaniem osądu maszyny albo wstrzymaj ocenę do momentu oddania oceny przez człowieka. Zaślepienie to interwencja, którą dziedzina wciąż proponuje i której nie przetestowała.
- **Publikuj to, co system mógł zobaczyć.** Rekomendacja zbudowana wyłącznie na czasie ukończenia powinna to mówić; nauczyciele mogą zdyskontować ubogi sygnał wejściowy, jeśli wiedzą, że jest ubogi.
- **Nie licz przycisku odrzucenia jako nadzoru.** Zapytaj, co musiałoby być prawdą, żeby ktoś go nacisnął, i co proces nagradza.
- **Ucz weryfikacji jako ocenianej umiejętności.** Postedycja, przeliczanie i sprawdzanie źródeł należą do [[curriculum-design|programu nauczania]], a nie do akapitu polityki.
- **Chroń pracę konstytutywną.** Dowody z pielęgniarstwa sugerują, że granicą wartą obrony nie są „zadania bez SI”, lecz zadania, przez które kształtuje się ekspertyza.

## Częste nieporozumienia

- **„To ma znaczenie tylko wtedy, gdy SI się myli.”** Błąd działa najczyściej wtedy, gdy SI ma rację, a człowiek przestaje sprawdzać; mechanizmy z badań terenowych nie potrzebują fałszywego wyniku.
- **„To to samo, co niskie zaufanie albo wysokie zaufanie.”** Kalibracja jest stanem; stronniczość automatyzacji jest błędem, na który pozwala źle skalibrowany przepływ pracy. Zbyt niskie zaufanie wytwarza własne niepowodzenie — odrzucanie dobrych rekomendacji.
- **„Człowiek w pętli to naprawia.”** Pętla jest tylko tak dobra, jak możliwość interwencji, a badania nad ocenianiem nie zmierzyły zakotwiczenia.
- **„To problem uczniów.”** Nauczyciele, oceniający, adnotatorzy i administratorzy są zatwierdzającymi w każdym projekcie, który literatura opisuje.
- **„To wada charakteru, którą usuwa lepsze szkolenie.”** Szkolenie pomaga, ale ta sama osoba zachowuje się inaczej w zależności od tego, czy weryfikacja jest tania, czy wynik jest płynny i czy niezgoda wiąże się z kosztem.
