---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Otwartoźródłowa klasa działająca w przeglądarce dla laboratoriów zdalnych: studenci dołączają linkiem, dzielą prawdziwą aparaturę na stanowisku i pracują razem w pokojach, a lokalny serwer deweloperski pozwala agentowi AI zbudować laboratorium i agentowi korepetytora odpowiadać studentom w jego trakcie."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**edrys-Lite** to klasa dla laboratoriów zdalnych, która działa całkowicie w przeglądarce. [[teacher-role|Nauczyciel]] zapisuje zajęcia jako plik `lab.yml`, nazywając w nim pokoje, stanowiska i moduły; studenci otwierają link, a ten, kto ma stanowisko, udostępnia prawdziwy sprzęt — Arduino, robota, przyrząd z portem szeregowym — wszystkim w pokoju przez połączenie peer-to-peer. Nie ma nic do zainstalowania na serwerze, nie ma bazy danych ani konta: tożsamość to para kluczy wygenerowana w przeglądarce, a stan zajęć jest synchronizowany przez CRDT, więc dwóch studentów edytujących ten sam kod nie nadpisuje siebie nawzajem.

Gdy sieć blokuje WebRTC, klasa może zamiast tego skorzystać z przekaźnika WebSocket, który jest jedynym elementem infrastruktury, jaki instytucja może musieć utrzymywać samodzielnie.

## Co można z nim zrobić

**Stanowisko** to karta przeglądarki podłączona do sprzętu. **Pokój** grupuje studentów i można go przenosić, dzielić na pokoje grupowe albo zablokować, tak by tylko nauczyciel przenosił ludzi między nimi. **Moduł** to panel — edytor, terminal, ploter portu szeregowego, powierzchnia wideo, quiz — a moduły rozmawiają ze sobą przez małe API czasu rzeczywistego, więc pomiary ze stanowiska mogą pojawić się na wykresie studenta, a kod studenta może działać na płytce stanowiska. Projekt dostarcza bibliotekę modułów i szablonów laboratoriów: systemy wbudowane na kurs TU Bergakademie Freiberg, robotykę ROS2, starter web-serial i szablon Arduino Alvik.

To czyni go [[virtual-labs|laboratorium zdalnym]] dla zajęć, które naprawdę mają sprzęt, ale mają go zbyt mało, a nie [[simulation|symulatorem]]. Aparatura pozostaje prawdziwa; do sieci przenoszą się ławka, kolejka i pokój.

### Dwaj agenci

Projekt dodał warstwę AI pod koniec 2026 roku, a dwaj agenci są celowo asymetryczni.

**Agent nauczyciela** działa na lokalnym serwerze deweloperskim (`edrys-dev`) i jest twoim własnym agentem kodującym — Claude Code lub Copilot — podłączonym przez MCP. Edytuje `lab.yml` i twoje moduły z panelu czatu zadokowanego obok żywej klasy i potrafi czytać działającą klasę: pokoje, użytkowników, który moduł wysłał jaką wiadomość i błędy z twojego własnego kodu. Przycisk „Execute”, donikąd niepodłączony, staje się widoczny jako wiadomość, która nigdy nie dotarła, a nie jako domysł z konfiguracji.

**[[pedagogical-agent|Agent korepetytora]]** jest oferowany studentom przyciskiem na pasku klasy. Odpowiada na pytania o laboratorium w języku studenta, dając podpowiedzi zamiast rozwiązań, czytając bieżący `lab.yml` i to, co udostępniają moduły w pokoju tego studenta. Plik `tutor.md` obok pliku laboratorium nim kieruje — „zadanie 2 dotyczy wartości opóźnienia, nie podawaj liczb” — a studenci nigdy nie otrzymują tego pliku.

Każde pytanie uruchamia osobny proces bez narzędzi, bez serwerów MCP i bez żadnych twoich ustawień, w pustym folderze, więc student nie może przez korepetytora dotrzeć do twoich plików ani powłoki. W przypadku agentów bez jednego przełącznika „bez narzędzi” serwer wyłącza każde narzędzie i odrzuca każdą odpowiedź, która mimo to go użyła. Limity obowiązują na studenta na godzinę i na klasę, czat jest szyfrowany między przeglądarką a kartą nauczyciela, a studentom mówi się, że odpowiada AI i że nauczyciel może przeczytać rozmowę.

## Dla kogo

Kursy, które już mają aparaturę i nie mogą posadzić przy niej wszystkich: systemy wbudowane, robotyka, automatyka i pomiary oraz szkolna wersja tego samego problemu, w której jeden Arduino obsługuje całą klasę. Jest też dla deweloperów, którzy chcą budować moduły laboratoryjne, a nie platformę — moduły są zwykłymi komponentami webowymi, a plik zajęć to krótki dokument YAML.

## Uwagi i zastrzeżenia

Oprogramowanie jest darmowe na licencji Mozilla Public License 2.0. **Agenci nie są darmowi w tym samym sensie**: każde pytanie wydaje środki z tego konta, na którym agent jest zalogowany, a odpowiadanie klasie na osobistym planie Claude lub [[generative-ai|ChatGPT]] może naruszać jego warunki, więc klasa potrzebuje klucza API. Korepetytor potrzebuje Node.js 20 lub nowszego i lokalnego agenta kodującego, co oznacza, że maszyna nauczyciela jest częścią klasy — karta musi pozostać otwarta, gdy studenci pracują.

Ograniczenia są uczciwe. Korepetytor nie widzi ekranu ani terminala studenta, więc prosi o wklejenie danych wyjściowych. `tutor.md` nie jest magazynem sekretów, bo zdeterminowany student może nakłonić korepetytora do powtórzenia go. Obaj agenci popełniają błędy i projekt to przyznaje: najpierw wypróbuj laboratorium jako student w drugiej przeglądarce, przeczytaj każdy kod napisany przez agenta, zanim uruchomi się na stanowisku, i obserwuj pytania podczas pierwszych zajęć.

Platforma jest opisana w rozdziale konferencyjnym — Dietrich, Zug, Aubel i Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, w: Auer i in. (red.), Smart Technologies for an All-Electric Society (STE 2025), Springer, s. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Rozdział nie jest otwarty, więc wszystko powyższe pochodzi z dokumentacji projektu, jego repozytoriów i bloga; jego abstrakt opisuje tę samą architekturę — WebRTC jako transport, Yjs jako stan rozproszony, projekt bezserwerowy argumentowany skalowalnością i odpornością oraz udostępnianie modułów jako OER.

## Dlaczego ma swoje miejsce obok laboratoriów wirtualnych i zdalnych

Jest konkretną implementacją układu, który literatura wciąż opisuje, a rzadko buduje: prawdziwa aparatura, dostęp zdalny, kilku studentów na jednym stanowisku, brak serwera do utrzymania. Niesie też [[pedagogy|pedagogikę]] tak samo jak ławka laboratoryjna — praca projektowa jest w pliku zajęć i w zadaniach, nie w platformie — i to jest luka, którą nazywa [[meta-analysis-systematic-review|przegląd zakresowy]] dotyczący laboratoriów zdalnych. I umieszcza wsparcie [[llm|LLM]] tam, gdzie ta literatura jest najcieńsza, wewnątrz sesji laboratoryjnej, a nie obok niej, z wyraźnym podziałem między agentem, który buduje, a agentem, który pomaga.
