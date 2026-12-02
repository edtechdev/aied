---
title: Rozwiązane przykłady (Worked Examples)
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
translation_of: concepts/worked-examples
source_updated: "2026-11-28T16:10:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026, oatutor-open-source-adaptive-tutor-2023]
contributors: [editor]
created: "2026-12-02T02:54:11-05:00"
updated: "2026-12-02T02:54:11-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Rozwiązane przykłady** — zadania rozwiązane w pełni lub częściowo, które uczący się studiuje przed samodzielnym zmierzeniem się z podobnymi. Twierdzenie dydaktyczne jest takie, że nowicjusze zużywają pamięć roboczą na przełożenie treści zadania na ścieżkę rozwiązania, a przykład pokazuje tę ścieżkę, dzięki czemu wysiłek idzie w zrozumienie jej, a nie w jej szukanie. Twierdzenie to utrzymuje się głównie dla uczących się bez odpowiedniej [[prior-knowledge|wiedzy uprzedniej]] i głównie dla umiejętności, a nie faktów, dlatego rozwiązane przykłady działają lepiej jako zaplanowane rusztowanie niż jako domyślne wyposażenie nauczania.

## Pytania do rozważenia

- Kiedy pokazujesz rozwiązanie na tablicy, co studenci mają w tym czasie robić? Jeśli nie potrafisz nazwać tej czynności, czego się uczą?
- Rozwiązane przykłady pomagają nowicjuszom i mogą szkodzić studentom, którzy już mają wiedzę uprzednią. Jak poznałbyś, do której grupy należy dany student, zanim dokonasz wyboru?
- Rozwiązany przykład usuwa poszukiwanie, które czyni [[problem-solving|rozwiązywanie problemów]] wysiłkowym. Kiedy to usunięcie pomaga, a kiedy odbiera uczenie się?
- Studenci często wolą przykład statyczny od wersji interaktywnej. Co ta preferencja mówi o tym, do czego go używają?
- Jeśli [[intelligent-tutoring|korepetytor AI]] potrafi wygenerować przykład na żądanie, co powstrzymuje go przed staniem się domyślną odpowiedzią na każdą trudność?

## Wprowadzenie

Rozwiązane przykłady leżą na granicy między pomocą a nauczaniem. W klasycznym ujęciu rozwiązanie zostaje rozłożone na kroki, a uczący się studiuje te kroki, dążąc do wyprowadzenia reguły, która je łączy. Alternatywą jest praktyka bez wskazówek, w której uczący się szuka metody — produktywna w niektórych zadaniach, frustrująca w innych.

To rozróżnienie ma większe znaczenie w nauczaniu wspieranym przez AI niż miało w podręcznikach, ponieważ korepetytor potrafi wygenerować przykład do dowolnego problemu w dowolnym momencie. Ta dostępność zamienia zaprojektowane rusztowanie w rusztowanie wszechobecne, a różnica między nimi rozstrzyga o efektach uczenia się.

## Dlaczego działają i dla kogo

Mechanizm dotyczy uwagi. Gdy uczący się nie ma odpowiedniej wiedzy uprzedniej, treść zadania plus pusta kartka zużywają uwagę na wybór procedury i niewiele zostaje na zrozumienie struktury. Przykład dostarcza strukturę, więc ta sama uwaga może trafić w to, dlaczego każdy krok wynika z poprzedniego.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Eksperymenty Yusufa ze wsparciem GenAI]] wyraźnie pokazują tę granicę. Wsparcie obniżyło obciążenie zbędne i najbardziej podniosło wyniki bez wsparcia u uczących się o niższej ekspertyzie, a szczegółowe wskazówki im pomogły. U uczących się o wyższej ekspertyzie te same intensywne wskazówki podniosły obciążenie zbędne i obniżyły wyniki, ponieważ wskazówki stały się materiałem do przetworzenia, a nie strukturą do pożyczenia. To efekt odwrócenia ekspertyzy i najważniejsze zastrzeżenie dla każdego, kto chciałby ujednolicić przykłady w całej kohorcie.

[[naim-bypass-offload-scaffold-llm-learning-2026|Badanie ścieżek obejścia, odciążenia i rusztowania z LLM]] lokalizuje tę samą moderację w wiedzy uprzedniej: to samo wsparcie, które jednemu studentowi [[scaffolding|rusztuje]], innemu umożliwia obejście. [[llm-adaptive-programming-error-explanations-2026|Prace nad adaptacyjnymi wyjaśnieniami błędów w programowaniu]] czynią konsekwencję projektową wyraźną, traktując odwrócenie ekspertyzy jako powód, by adaptować ilość wskazówek, a nie wybierać poziom z góry.

## Zastrzeżenia, które decydują, czy przykład pomaga

**To, czym jest wiedza, decyduje o proporcji.** [[rachatasumrit-example-problem-ratio-2026|Eksperyment manipulujący mieszanką przykładów i zadań]] wykazał, że optimum zależy od treści: studiowanie przykładów wspierało uczenie się umiejętności uogólnialnych, a testowanie praktyką wspierało dosłowne uczenie się faktów, przy braku jednej proporcji przykładów do zadań, która pasowałaby do obu. Kurs, który ustala jeden harmonogram, optymalizuje pod jeden rodzaj wiedzy i zaniedbuje drugi.

**Format dostarczania kupuje [[usability-research|użyteczność]], a nie uczenie się.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Porównanie statycznego rozwiązania przykładu, przykładu rozwiązania skryptowanego przez AI i konwersacyjnego przykładu inteligentnego]] wykazało poprawę w każdym warunku, bez wiarygodnej różnicy między nimi w uczeniu się. W czterotygodniowym badaniu follow-up warunek statyczny wypadł lepiej niż warunek skryptowy, a studenci z wolnym wyborem w przeważającej mierze korzystali z materiału statycznego. Wersja konwersacyjna uzyskała wyższe wyniki w użyteczności. Otoczka AI musi się więc uzasadniać zaangażowaniem lub dostępnością, a nie uczeniem się.

**Przykłady mogą wypierać wysiłek, który wytwarza zrozumienie.** Rozwiązane przykłady należą do tej samej rodziny co [[desirable-difficulties|pożądane trudności]], ale wskazują w przeciwną stronę: celowo usuwają trudność. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Prace nad rusztowaniem percepcyjnym w matematyce]] pokazują to napięcie w praktyce, gdzie wsparcie, które czyni zadanie czytelnym, może zarazem uczynić je zbyt łatwym do przemyślenia. Pytanie nie brzmi, czy rusztować, ale które przetwarzanie rusztowanie pozostawia studentowi.

**Harmonogram adaptacyjny przewyższa stałą dietę.** [[adaptive-scaffolding-cognitive-engagement-its|Badanie tutoringu inteligentnego porównujące polityki adaptacyjne]] wykazało, że obie polityki adaptacyjne pobiły nauczanie nie[[adaptive-learning|adaptacyjne]], a polityka [[reinforcement-learning]] wybierała przykłady z prowadzeniem dla większości swoich przypisań, wciąż przewyższając stałą sekwencję. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] dochodzi do tego samego wniosku od strony [[help-seeking|poszukiwania pomocy]]: adaptacyjne wyczucie czasu, które uruchamia się tylko przy niejasnych pytaniach, pozwala uniknąć problemu odwrócenia ekspertyzy. [[oatutor-open-source-adaptive-tutor-2023|OATutor]] pokazuje tę samą zasadę w [[open-source|otwartoźródłowym]] korepetytorze, gdzie praktyka prowadzona przykładami jest sekwencjonowana, a nie oferowana wszędzie.

**Rozwiązany przykład nie zastępuje informacji zwrotnej o własnej próbie uczącego się.** Literatura o przykładach dotyczy wstępnego przyswajania. Gdy student już wytwarza pracę, pytanie przesuwa się na to, co [[feedback|informacja zwrotna]] mówi o jego próbie, a przykład poprawnego rozwiązania odpowiada na inne pytanie.

## Używanie przykładów z AI bez nadmiernego rusztowania

Praktyczne ryzyko w kursie wspieranym przez AI polega na tym, że przykład staje się pierwszą odpowiedzią na każdą trudność. [[ai-particle-physics-education-redesign-2026|Przeprojektowanie kursu fizyki cząstek]] wbudowało przykłady w sekwencję przygotowania wstępnego, rozwiązanych przykładów, informacji zwrotnej i utrwalenia — czyli wzorzec, który dowody wspierają: przykłady umieszczone przed praktyką, wycofywane w miarę wzrostu kompetencji.

Z powyższych badań wynikają dwie zasady projektowe. Po pierwsze, wiąż przykład z wiedzą, której się uczysz — przykłady dla umiejętności, praktyka i wydobywanie dla faktów. Po drugie, uczyń wycofanie widoczną regułą, a nie uznaniową decyzją, tak by student, który przykładu już nie potrzebuje, nie otrzymywał go nadal.

Trudniejsza zasada dotyczy wyczucia czasu. Student, który jeszcze nie próbował, nie wie, czego w przykładzie szukać, a ten, kto zmagał się produktywnie, jest gotów zobaczyć strukturę. Umieszczenie przykładu po próbie — nawet nieudanej — zachowuje [[productive-failure|produktywne zmaganie]], które przykład ma oświetlić.

Dostęp do generatywnego solvera to inny problem projektowy niż prezentowanie statycznego przykładu. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González i Dans Álvarez de Sotomayor (2026)]] proponują *produktywne opóźnienie poznawcze*: regulowany interwał, w którym wartościowa formatywnie operacja musi jeszcze zostać wykonana przez uczącego się, zanim system ją rozstrzygnie. Paradoks, który nazywają, to ta sama asymetria, która rządzi używaniem przykładów: uczący się z większą wiedzą lepiej oceniają pomoc, więc nieregulowany dostęp poszerza lukę, którą ma zasypywać. Ich zasada mówi, że interwał się projektuje, a nie pozostawia stałemu opóźnieniu.

## Praktyczne wskazówki

- **Umieszczaj przykłady przed praktyką, a nie w jej miejsce.** Studiuj rozwiązany przypadek, potem zmierz się z podobnym samodzielnie, potem porównaj. Porównanie jest miejscem, w którym uczenie się się konsoliduje.
- **Dopasuj przykład do wiedzy uprzedniej.** Studenci z odpowiednim tłem zyskują mniej i mogą tracić; pozwól im najpierw spróbować, a przykład traktować jako odniesienie.
- **Używaj przykładów do procedur, praktyki do faktów.** Jedna proporcja przykładów do zadań w całym kursie będzie błędna dla połowy jego treści.
- **Nie oczekuj, że przykład dostarczony przez AI nauczy więcej.** Może być bardziej użyteczny i bardziej dostępny; dowody o uczeniu się nie pokazują, by przewyższał dobrze zrobiony przykład statyczny.
- **Zachowaj zmaganie przed demonstracją.** Przykład podany przed jakąkolwiek próbą usuwa poszukiwanie, które czyni następujące wyjaśnienie znaczącym.

## Częste nieporozumienia

- **„Więcej rozwiązanych przykładów oznacza więcej wsparcia."** Poza punktem, w którym uczący się ma już strukturę, przykład dodaje materiał do przetworzenia, a nie strukturę do pożyczenia, i studenci o wyższej ekspertyzie wypadają z nim gorzej.
- **„Konwersacyjny przykład musi nauczyć więcej niż drukowany."** W porównaniu ruszyły użyteczność i preferencja; uczenie się nie, a studenci wybierali wersję statyczną, gdy mieli wybór.
- **„Rozwiązane przykłady i produktywne zmaganie są przeciwieństwami, więc wybierz jedno."** Są sekwencjonowane: zmaganie czyni przykład czytelnym, a przykład czyni następne zmaganie produktywnym.
- **„Przykłady są bezpiecznym domyślnym rozwiązaniem, bo nikomu nie mogą zaszkodzić."** Mogą — uczącym się, którzy już mają wiedzę, i mogą po cichu zastąpić [[retrieval-spacing-interleaving|praktykę wydobywania]], której potrzebują fakty.
