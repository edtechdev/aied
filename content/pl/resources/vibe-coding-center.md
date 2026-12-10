---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Przewodnik terenowy dla edukatora po budowaniu statycznej strony edukacyjnej z asystentem kodującym AI: cztery pliki instrukcji Markdown o projekcie, bezpieczeństwie, prywatności studentów i naprawie, a do tego biblioteka umiejętności gotowych dla agenta i pakiet do pobrania."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**The Vibe-Coding Center** to bezpłatny przewodnik terenowy Miguela Guhlina dla [[teacher-role|nauczyciela]], który chce zbudować w trybie [[vibe-coding|vibe codingu]] małą statyczną stronę edukacyjną z asystentem kodującym AI — bilet wyjściowy, quiz, portfolio klasy — bez wysyłania razem z nią odsłoniętego klucza API ani danych studentów.

## Co można z tym zrobić

Cztery pliki instrukcji niosą wskazówki: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` oraz nowszy czwarty przewodnik, Vibe-Code Rescue, do stabilizowania projektu, który wciąż się psuje. Pobierz je do katalogu głównego projektu razem z wypełnionym `PROJECT_BRIEF.md`, który zapisuje, co budujesz i komu to służy, a potem poproś asystenta o odczytanie i zastosowanie wszystkich czterech; przewodnik mówi wprost, że obecność nie jest aktywacją, więc pliki trzeba wymienić w żądaniu. Czytelne przewodniki objaśniają każdy z nich, w tym przejście „Cztery kontrole przed udostępnieniem”: zbieraj mniej danych studentów, sprawdź odsłonięty klucz API, dopasuj projekt narzędzia do jego zadania uczenia się oraz odtwórz i napraw błąd, zanim zaufasz poprawce.

Obok przewodników znajduje się biblioteka 25 umiejętności wielokrotnego użytku obejmujących przepływy pracy nad uczeniem się, pisaniem, dowodami i tworzeniem aplikacji; każda z nich jest dostarczona jako Markdown z promptem konfiguracyjnym i promptem użycia, a do tego szkice koncepcyjne i ilustracje tytułowe, które podpowiadają, a nie dostarczają gotowych aplikacji. Każdą umiejętność można też utworzyć w projekcie jako umiejętność agenta. Kompletny pakiet zawiera cztery wyróżnione przewodniki, 29 plików umiejętności gotowych dla agenta, licząc same przewodniki, pliki referencyjne i proweniencyjne SecureVCC, przykładowe pliki wskaźnikowe dla `AGENTS.md` i `CLAUDE.md`, grafikę tytułową i oba objaśnienia wizualne oraz źródło strony ze skryptami przeglądu zasobów i przebudowy. Obok pobrania znajduje się manifest SHA-256, a czytanie nie wymaga konta.

Towarzysząca strona [przykładów EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) pokazuje wyniki jako działające narzędzia statyczne, a nie zrzuty ekranu: generator biletów wyjściowych, który pisze pytanie na wybranym poziomie taksonomii SOLO, portfolio studenta będące pojedynczym plikiem HTML na GitHub Pages oraz przeszukiwalna biblioteka zasobów rozwoju zawodowego — wszystko działa po stronie klienta, bez logowania do LMS.

## Dla kogo jest przeznaczone

Nauczyciele i [[learning-design|projektanci nauczania]] w [[k-12|K-12]] i [[higher-ed|szkolnictwie wyższym]], którzy potrafią opisać narzędzie, jakiego chcą, i są gotowi sprawdzić, co wyprodukował asystent. Pasuje też wydziałowi, który chce jednej wspólnej listy kontrolnej, zanim ktokolwiek opublikuje narzędzie dla studentów, oraz prowadzącym uczącym [[ai-literacy|kompetencji w zakresie AI]] przez budowanie, a nie przez krytykę.

## Uwagi i zastrzeżenia

Centrum jest wskazówką, a nie produktem zgodności: przewodnik edukacyjny oddziela zabezpieczenia inżynierskie od przeglądu prawnego i autoryzacji szkoły, więc przegląd inżynierski nie zastępuje żadnego z nich. Przewodnik bezpieczeństwa prosi o dowody ze źródeł i bezpieczne testy syntetyczne, zamiast traktować ukryty przycisk, działające logowanie albo czysty raport skanera jako dowód, że prywatne informacje są chronione. Przebudowa opublikowanych stron HTML wymaga Pythona i zależności wymienionej w `requirements.txt`, co jest zależnością budowania, a nie zależnością odwiedzającego. Repozytorium ma licencję MIT, natomiast grafiki osób trzecich i linkowane projekty zachowują własne warunki, opisane w `CREDITS.md`; strona przypisuje dopracowanie projektu unslop autorstwa Damira Sokolovsky'ego na licencji CC BY 4.0.
