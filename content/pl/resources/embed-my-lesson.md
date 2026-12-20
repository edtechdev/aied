---
title: "EmbedMy Lesson"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-13T14:50:00-05:00"
type: resource
summary: "Aplikacja i konektor o otwartym kodzie źródłowym dla ChatGPT, Claude i Grok, które zamieniają opisany scenariusz lekcji w odtwarzalną aktywność H5P — dowolny z 55 typów treści — wewnątrz odpowiedzi czatu i zwracają plik .h5p dla Moodle lub WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**EmbedMy Lesson** przenosi tworzenie treści H5P do wnętrza czatu SI. Opisz quiz, film interaktywny albo scenariusz rozgałęziony, a odpowiedź zawiera działającą aktywność, która odtwarza się na miejscu, oraz plik `.h5p` do wrzucenia w Moodle, WordPressie lub dowolnym innym serwisie H5P. Działa jako konektor dla ChatGPT, Claude i Grok; adres dla czatu przyjmującego własne konektory to `https://mcp.embed-my.org/mcp`.

## Co można z nim zrobić

**Zbuduj [[formative-assessment|sprawdzenie wiedzy]] bez instalowania H5P.** Aktywność H5P zwykle wymaga serwisu H5P, w którym się ją tworzy. Tutaj aktywność pisze czat, a buduje przeglądarka, więc quiz z pięcioma pytaniami, zadanie „przeciągnij słowa”, zestaw kart dialogowych albo książka interaktywna przychodzi w odpowiedzi i nie ma czego hostować. Aplikacja zna 55 typów treści H5P, pyta o nie po nazwie albo wybiera jeden z opisu.

**Zamień własne materiały w aktywność.** Punktem wyjścia może być temat, wklejony tekst, PDF albo film z YouTube lub Vimeo. W przypadku filmu czat go nie ogląda: podajesz jego długość i treść, a czat umieszcza pytania w momentach, które potem sprawdzasz, odtwarzając aktywność od początku do końca.

**Zabierz wynik gdzie indziej.** Każda karta pobiera standardowy pakiet `.h5p`, więc artefakt powstały w czacie można dostarczyć przez własny [[learning-design|projekt kursu]] instytucji i jej LMS.

**Iteruj, pytając.** „Uprość drugie pytanie” daje nową kartę ze zmienioną aktywnością, a nie sesję w edytorze.

## Dla kogo

Dla wykładowców i projektantów dydaktyki, którzy chcą interaktywności w stylu H5P, ale nie serwera, instalacji wtyczki ani nauki edytora H5P. Sprawdzi się też u każdego, kto już używa [[generative-ai|generatywnej SI]] do materiałów lekcyjnych i chce wyniku w formacie przenośnym, a nie w postaci ściany tekstu. Jedynym warunkiem jest aplikacja czatowa przyjmująca konektory, a ta subskrypcja to rzeczywisty koszt.

## Uwagi i zastrzeżenia

Jest bezpłatna, na licencji MIT i nie wymaga konta; serwis podaje, że pliki pozostają na urządzeniu, a serwer niczego nie zachowuje, ze szczegółami na stronie prywatności. Twierdzenie o wydajności — że około 70% aktywności pisze kompilacja w przeglądarce, 1,730 tokena wobec 5,680 dla tej samej lekcji zadanej wprost — jest własnym pomiarem projektu dotyczącym danych wyjściowych [[llm|modelu]], przydatnym jako kierunek, nie jako punkt odniesienia. Wygenerowane pytania należą do czatu, więc każdą aktywność trzeba sprawdzić, zanim zobaczą ją uczniowie. Pakiety są budowane z bieżącymi bibliotekami H5P i wymagają Moodle 4.5.11, 5.0.7, 5.1.4 lub nowszego albo wtyczki H5P do WordPressa 1.17 lub nowszej. Serwis nie jest powiązany z H5P Group.

## Powiązane pojęcia

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
