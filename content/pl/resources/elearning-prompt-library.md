---
title: "Biblioteka promptów do eLearningu i ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Dwa repozytoria Sunila Iyera dotyczące projektowania nauczania: biblioteka 22 gotowych do skopiowania promptów SI, z których każdy oznaczono teorią uczenia się, którą stosuje, oraz ActionMap Prompt Studio — działające wyłącznie w przeglądarce narzędzie, które zamienia cel wydajnościowy i SOP w prompt JSON i renderuje odpowiedź modelu w stałej, dostępnej powłoce."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**Biblioteka promptów do eLearningu** to repozytorium GitHub autorstwa Sunila Iyera, które zbiera [[prompt-engineering|prompty SI]] pisane dla projektantów nauczania, twórców eLearningu i kierowników projektów L&D. Dwadzieścia dwa pliki promptów leżą w siedmiu folderach kategorii — [[learning-design|projektowanie nauczania]], tworzenie treści, Articulate Storyline i Rise, ocena, zarządzanie projektem, kontrola jakości i przegląd oraz media generowane przez SI. Każdy plik to blok do skopiowania i wklejenia z placeholderami w nawiasach kwadratowych, a każdy podaje [[learning-theories|teorię uczenia się]], którą stosuje; towarzyszący dokument referencyjny wymienia sześćdziesiąt teorii w sześciu rodzinach. Autor twierdzi, że ogólne prompty dają treści, które wyglądają na dydaktyczne, nie będąc zakorzenionymi w tym, jak ludzie się uczą, i że oznaczanie każdego promptu nazwaną teorią jest tym, co czyni zbiór użytecznym.

**ActionMap Prompt Studio** to towarzyszące narzędzie tego samego autora działające wyłącznie w przeglądarce, pod adresem [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Przyjmuje cel wydajnościowy i procedurę źródłową, wybiera teorię główną i drugorzędną z tego samego zbioru sześćdziesięciu teorii i składa prompt główny, którego wynik jest ograniczony do JSON. Prompt kopiuje się ręcznie do Gemini, Claude'a lub [[generative-ai|ChatGPT]]; odpowiedź wkleja się z powrotem; a stała powłoka kursu renderuje ją do jednego samodzielnego pliku `.html`. Nic nie działa na serwerze i nie bierze w tym udziału żaden klucz API.

## Co można z nim zrobić

Biblioteka jest uporządkowana według zadania produkcyjnego, a nie według narzędzia. Jej prompty do projektowania nauczania obejmują analizę luki względem [[bloom-taxonomy|taksonomii Blooma]], audyt obciążenia poznawczego, zamianę notatek eksperta w plan lekcji, wybór teorii, planowanie modułu dziewięciu zdarzeń Gagnégo, mapowanie działań i audyt dostępności UDL. Prompty dotyczące treści budują szkielety storyboardów, scenariusze narracji i przegląd motywacji ARCS. Prompty dla Storyline'a i Rise dotyczą logiki wyzwalaczy, kolejności bloków Rise i specyfikacji interakcji HTML5; prompty oceny obejmują scenariusze rozgałęzione, banki pytań i planowanie oceny Kirkpatricka; a dwa prompty zarządzania projektem i dwa prompty kontroli jakości dopełniają zbiór.

Prompty są niezależne od narzędzia — README mówi, że działają w Claude, ChatGPT lub Gemini — a przewodnik dla współtwórców prosi każdego autora o trzy do pięciu krótkich „Uwag” ze wskazówkami dotyczącymi iteracji.

Studio zamienia ten sam zbiór teorii w ścieżkę produkcyjną o trzech krokach. Wprowadzasz cel i SOP; silnik decyzyjny wybiera teorie i wbudowuje w prompt reguły czasowników zrewidowanej taksonomii Blooma oraz pułap czytelności na poziomie ósmej klasy; kopiujesz ten prompt do modelu i wklejasz JSON z powrotem. Powłoka zapewnia wtedy układ, więc model, który pisze kiepski znacznik, nie może zepsuć strony.

Jego repozytorium zawiera dwa eksporty wykonane z jednego dokumentu źródłowego, SOP reakcji na phishing: pasywną stronę do nauki z kartami odwracanymi i oceną Poprawnie/Niepoprawnie oraz symulację zmapowaną na działania, która otwiera się sfałszowanym e-mailem od członka zarządu i raportuje konsekwencje na osi czasu. Ta para jest najwyraźniejszym dowodem twierdzenia autora i jest to porównanie samego autora, a nie niezależny test.

Wynikiem jest jeden plik HTML, który według README nadaje się do hostingu w sieci, osadzenia w Rise 360 lub opakowania w SCORM.

## Dla kogo

Dla projektantów nauczania i twórców technologii edukacyjnych, którzy chcą punktu wyjścia oznaczonego teorią zamiast pustego pola na prompt, oraz dla zespołów L&D budujących kursy w Articulate Rise lub Storyline. Nadaje się dla kogoś, kto już wie, która teoria pasuje do projektu, i chce szkieletu promptu. To zbiór do profesjonalnej produkcji, adresowany do nauczania dorosłych i [[professional-training|uczenia się w miejscu pracy]], a nie narzędzie klasowe dla uczniów.

Studio pasuje do tej samej osoby na późniejszym etapie, gdy produktem końcowym jest scenariusz, a nie dokument. Wymaga procedury źródłowej, więc jest narzędziem do pracy i zgodności, zanim staje się narzędziem dydaktycznym.

## Uwagi i zastrzeżenia

- **Liczby się nie zgadzają.** Odznaka w README biblioteki i jej tabela kategorii mówią obie o 23 promptach; repozytorium zawiera 22 pliki promptów w formacie Markdown, a jego własna tabela indeksu kończy się na 22.
- **Oznaczanie teorii to własne przypisanie autora.** Nic nie potwierdza, że prompt stosuje teorię, którą podaje. „Oparte na dowodach” i „gotowe do produkcji” to twierdzenia autora, a każdy wynik wymaga jeszcze sprawdzenia merytorycznego, zanim trafi do kursu. Biblioteka sześćdziesięciu teorii w studiu to to samo niezweryfikowane przypisanie.
- **Dostępność to twierdzenie, nie audyt.** Powłoka studia jest opisana jako zablokowana i zgodna z WCAG 2.1 AA, a nie zgłoszono żadnej kontroli zewnętrznej. Traktuj ją jako lepszy punkt wyjścia niż strona napisana przez model, a nie jako dokument zgodności.
- **Porównanie w demie jest autora.** Dwa eksporty z jednego SOP pokazują pasywną stronę obok symulacji zmapowanej na działania; czy druga uczy więcej, nie jest zmierzone.
- **Licencje się różnią.** Biblioteka promptów ma licencję MIT — wolno kopiować i dostosowywać z podaniem autorstwa. Repozytorium studia nie podaje żadnej licencji, więc jego kod można czytać, ale nie jest licencjonowany do ponownego użycia.
- **Bardzo młode i niesprawdzone.** Biblioteka ma jednego współtwórcę i dwie gwiazdki i powstała 15 listopada 2026 roku; studio powstało 26 listopada 2026 roku z ośmioma commitami i dwiema gwiazdkami. Dla żadnego z nich nie opublikowano wydań. Liczby adopcji odczytano 28 listopada 2026 roku.
- **Zależne od modelu.** Jakość wyników studia opiera się na JSON-ie zwracanym przez model; zniekształcona odpowiedź i nieodpowiedni wybór teorii trafiają do powłoki bez zmian.
