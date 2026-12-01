---
title: Uczenie ze wzmocnieniem (Reinforcement Learning)
type: concept
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer]
pedagogy: [active-learning, scaffolding]
technology: [adaptive-learning, intelligent-tutoring, llm, personalized-learning]
ethics: [pedagogical-safety]
level: [special education, k 12, higher ed]
confidence: medium
connected_concepts: [intelligent-tutoring, student-experience, stem-education, self-regulated-learning, scaffolding, active-learning, edtech-platform, higher-ed, learning-analytics, open-source, pedagogical-safety, llm-training-and-fine-tuning, ai-technologies]
connected_articles: [history-aware-student-simulation, q-learning-lab-rl-teaching, singh-eduqwen-pedagogical-rl-2026, residencyrl-clinical-rl-training-2026, learnlm-improving-gemini-learning, adaptive-scaffolding-cognitive-engagement-its, riedmann-reinforcement-learning-education-review-2026]
translation_of: concepts/reinforcement-learning
source_updated: '2026-11-14T08:32:58-05:00'
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: '2026-12-01T16:57:50-05:00'
updated: '2026-12-01T16:57:50-05:00'
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Uczenie ze wzmocnieniem** trenuje tutorów i agentów SI za pomocą sygnałów nagrody: [[special-r1-rl-special-education|Lee et al., 2026]], [[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]], [[pedagogical-safety-rl|Olukolaa et al. (2026)]] i [[ai-coaching-rl-skill-development|Wang et al. (2026)]] wiążą RL z celami [[pedagogy|pedagogicznymi]], w tym z bezpieczeństwem i transferem umiejętności ([[intelligent-tutoring|inteligentny tutoring]], [[agentic-ai|agentowa SI]]).

## Pytania do rozważenia

- Tutor oparty na RL „uczy się", co robić, maksymalizując sygnał nagrody. Zanim przeczytasz: co mogłoby być nie tak z SI, która optymalizuje nagrodę — zwłaszcza gdy nagrodą jest coś w rodzaju „uczeń klika dalej" albo „poprawna odpowiedź teraz"?
- Projekt nagrody koduje wartości edukacyjne. Gdybyś musiał określić nagrodę, którą tutor SI ma maksymalizować, co byś w niej umieścił — i co Twoja nagroda przypadkiem zignorowałaby albo nagradzała błędnie?
- RL trenuje agentów do podejmowania długohoryzontowych sekwencji decyzji (jaka podpowiedź, kiedy podnieść trudność, jakie tempo), a nie do pojedynczych odpowiedzi. Czym to się różni od chwilowej poprawności, którą naiwnie mógłbyś nagradzać — i dlaczego ta różnica ma znaczenie dla uczenia się?
- Nagroda tutora może zawierać w sobie ograniczenie bezpieczeństwa, tak że to, za co polityka otrzymuje wynagrodzenie, nie może nadpisać [[well-being|dobrostanu]] uczącego się. Pomyśl o „pomocnym" zachowaniu, które tutor optymalizujący nagrodę mógłby przejawiać, a które byłoby pedagogicznie szkodliwe (np. podawanie odpowiedzi, by zwiększyć wskaźnik ukończeń). Gdzie postawiłbyś swoją granicę bezpieczeństwa?
- Optymalizacja nagrody może zachować albo zniszczyć [[desirable-difficulties|produktywne zmaganie]] — zależnie od projektu. Z Twojego doświadczenia: czy „uczeń kończy zadanie" to to samo co „uczeń się uczy"? Gdzie widziałeś SI optymalizowaną pod pierwsze, a podkopującą drugie?

## Wprowadzenie

## Jak działa uczenie ze wzmocnieniem w AIED

Uczenie ze wzmocnieniem (RL) trenuje agenta, nagradzając pożądane zachowanie — agent uczy się polityki maksymalizującej skumulowaną nagrodę metodą prób i błędów. W [[ai-education|edukacji z SI]] RL służy do trenowania agentów tutorskich i towarzyszy uczenia się, których decyzje łączą się w łańcuch w ciągu sesji — jaką podpowiedź dać, kiedy podnieść trudność, jakie obrać tempo ćwiczeń — zamiast rozstrzygania jednej odpowiedzi naraz. Dzięki temu RL dobrze pasuje do [[adaptive-learning|uczenia adaptacyjnego]] i [[intelligent-tutoring|inteligentnego tutoringu]], gdzie liczą się długohoryzontowe decyzje pedagogiczne.

## Udokumentowane zastosowania

- **RL zgodny z pedagogiką.** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] stosuje potok RL-SFT-RL do trenowania modelu, który *prowadzi*, a nie odpowiada, wiążąc nagrodę z celami pedagogicznymi; [[special-r1-rl-special-education|Lee et al., 2026]] stosują RL do projektowania tutorów w [[special-education|edukacji specjalnej]].
- **RL bije dostrajanie nadzorowane w przestrzeganiu instrukcji pedagogicznych.** Trening LearnLM pokazał, że RL oparte na preferencjach jest istotnie skuteczniejsze niż samo SFT, ponieważ sądy preferencyjne wychwytują zależne od kontekstu rozróżnienia w długich rozmowach, z którymi dane nadzorowane oznaczone instrukcjami radzą sobie tylko częściowo ([[learnlm-improving-gemini-learning|LearnLM Team (2025)]]).
- **Bezpieczeństwo i transfer umiejętności.** [[pedagogical-safety-rl|Olukolaa et al. (2026)]] włączają ograniczenia bezpieczeństwa do tutoringu opartego na RL, tak by optymalizacja nagrody nie odbywała się kosztem dobrostanu uczącego się; [[ai-coaching-rl-skill-development|Wang et al. (2026)]] pokazują coaching sterowany RL, który wspiera rzeczywisty rozwój umiejętności i ich transfer.
- **To, co nagroda pomija, kształtuje to, kto korzysta.** [[adaptive-scaffolding-cognitive-engagement-its|Tithi et al. (2026)]] stwierdzili, że tutor oparty na głębokim RL, nagradzany za wynik testu i efektywność czasową, dorównał heurystyce BKT w teście końcowym (A = .58 w obu przypadkach, wobec 65,7), ale przeznaczył tylko 4% zadań treningowych na konstruktywne naprawianie błędnych przykładów i faworyzował uczniów z wysoką [[prior-knowledge|wiedzą wcześniejszą]].
- **Symulacja i ćwiczenie.** [[history-aware-student-simulation|Duan et al., 2026]] i [[q-learning-lab-rl-teaching|Jueng (2026)]] wykorzystują RL i [[simulating-students|symulowanych uczących się]] do trenowania i oceny [[pedagogical-agent|agentów pedagogicznych]], łącząc RL z [[student-modeling|modelowaniem ucznia]] i [[learning-analytics|analityką uczenia się]].

- **Długohoryzontowy RL z wagą bezpieczeństwa.** [[residencyrl-clinical-rl-training-2026|ResidencyRL (Liévin et al., 2026)]] optymalizuje całe 60-turowe spotkania kliniczne — znacznie poza horyzontem ≤12 tur współczesnych [[conversational-ai|systemów dialogowych]] — a trening przeciwko adwersarialnym symulowanym pacjentom z nagrodą dopasowaną do bezpieczeństwa podniósł dokładność diagnostyczną o 7,0% i obniżył wskaźnik przeoczonych sygnałów ostrzegawczych o około jedną trzecią.

## Dowody w całej dziedzinie

[[meta-analysis-systematic-review|PRISMA-owy]] [[riedmann-reinforcement-learning-education-review-2026|przegląd systematyczny RL w edukacji (Riedmann, Schaper & Lugrin, 2025)]] zsyntetyzował 89 badań (2000–2024), stwierdzając ostry wzrost po 2016 r. w zastosowaniach [[adaptive-learning|uczenia adaptacyjnego]] i [[intelligent-tutoring|tutoringu]], skupionych w STEM (zwłaszcza w [[math-education|edukacji matematycznej]]). Podaje, że dominował RL bez modelu (n = 72), z Q-learningiem jako najczęstszym algorytmem, a jednak klasyczny RL był konsekwentnie skuteczniejszy niż głęboki RL (61% vs 36% prac wykazujących istotną wyższość). Adaptacja dzieliła się na mechanizmy planowania treści (n = 53) i związane z prowadzeniem (n = 36), przy czym RL częściej bił punkty odniesienia w prowadzeniu, a przyrost uczenia — zwłaszcza znormalizowany — był najskuteczniejszym źródłem nagrody. Przegląd ostrzega też, że ponad połowa badań (n = 54) pominęła testy statystyczne, więc rozwój dziedziny wyprzedził jej rygor metodologiczny.

## Związek z projektowaniem AIED

RL leży u podstaw wielu współczesnych projektów [[agentic-ai|agentowej SI]] i [[intelligent-tutoring|inteligentnego tutoringu]], gdzie agent musi optymalizować długoterminowe uczenie, a nie jedną poprawną odpowiedź. Łączy się z [[llm-training-and-fine-tuning|trenowaniem i dostrajaniem LLM]] (RL jako metoda treningu), [[scaffolding|rusztowaniem]] (projekt nagrody zachowujący produktywne zmaganie) oraz [[self-regulated-learning|samoregulowanym uczeniem się]] (agenci pomagający uczącym się regulować własną strategię). Ponieważ projekt nagrody koduje wartości edukacyjne, badania RL w AIED są ściśle związane z [[pedagogical-safety|bezpieczeństwem pedagogicznym]] i z kwestiami równości [[equity-in-ai-education|sprawiedliwego]] zachowania tutora.

## Częste błędne przekonania

**„Dorównanie punktowi odniesienia oznacza, że polityka RL nauczyła się czegoś wartościowego."** To oznacza, że nagroda została zaspokojona. Tutor może zrównać się z heurystyką BKT w teście końcowym (**A = .58 w obu przypadkach**), wysyłając tylko **4% zadań treningowych do konstruktywnej naprawy błędnych przykładów** i preferując tańszą interakcję. Polityka zoptymalizowała to, za co jej płacono, a to, za co jej płacono, wykluczało produktywną aktywność.

**„Funkcja nagrody to szczegół techniczny."** To specyfikacja pedagogiczna. Cokolwiek nagroda waży, to polityka będzie robić, więc wybór między wynikiem, efektywnością czasową, zaangażowaniem a naprawą wymaga wyraźnego stanowiska co do tego, czym jest uczenie się — decyzji o [[curriculum-design|programie nauczania]] zakodowanej jako liczba.

**„Dłuższe horyzonty są po prostu lepsze."** Umożliwiają to, czego krótsze horyzonty nie mogą, i wymagają, by nagroda była właściwa w całej sekwencji. [[residencyrl-clinical-rl-training-2026|ResidencyRL]] optymalizuje całe **60-turowe spotkania kliniczne**, znacznie poza horyzontem ≤12 tur współczesnych systemów dialogowych, co podnosi koszt błędnie określonego celu, a nie go obniża.

**„RL to właściwy formalizm dla tutoringu, bo nauczanie jest sekwencyjne."** Sekwencyjność jest konieczna, ale niewystarczająca; wiążącym ograniczeniem jest trafność nagrody. Dobrze określony cel ze słabą polityką bije silną politykę wobec błędnego celu.
