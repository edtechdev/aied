---
title: "Knowledge Spaces"
type: resource
summary: "Bezpłatny, objęty licencją MIT zestaw dziesięciu Claude Code Agent Skills, który zamienia materiały kursu w graf wiedzy zgodny z teorią przestrzeni wiedzy, ocenianie adaptacyjne i spersonalizowane plany nauczania."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**Knowledge Spaces** to zestaw dziesięciu Claude Code Agent Skills z Vanderbilt Data Science Institute, który realizuje pełny potok teorii przestrzeni wiedzy (Knowledge Space Theory) na materiałach własnych kursu. Po podaniu sylabusa, podręcznika lub dokumentu ze standardami wyodrębniają atomowe elementy wiedzy, proponują relacje poprzedzania, konstruują dopuszczalne stany wiedzy, a następnie wykorzystują tę strukturę do adaptacyjnego oceniania i planowania nauczania. Wynikiem jest [[knowledge-graph|graf wiedzy]] w formacie JSON.

## Co można z nim zrobić

Cztery fazy porządkują umiejętności. Analiza dziedziny wyodrębnia elementy i rozkłada cele uczenia się; budowa struktury tworzy relację poprzedzania i wylicza dopuszczalne stany, obrzeża i ścieżki uczenia się; zastosowanie obejmuje adaptacyjne ocenianie z BLIM lub PoLIM, generowanie spersonalizowanych materiałów i planowanie wykładów w trybie just-in-time; utrzymanie aktualizuje strukturę, gdy [[curriculum-design|program nauczania]] się zmienia. Umiejętność walidacji sprawdza właściwości matematyczne i edukacyjne, zanim struktura zostanie użyta. Projekt osadza potok w teorii przestrzeni wiedzy, KST opartej na kompetencjach, formalnej analizie pojęć (Formal Concept Analysis) i projektowaniu zorientowanym na dowody (Evidence-Centered Design), z bibliografią ponad 60 pozycji.

## Dla kogo

Wykładowcy, którzy chcą zobaczyć strukturę poprzedzania stojącą za kursem, [[learning-design|projektanci nauczania]] budujący [[adaptive-learning|adaptacyjne]] ścieżki oraz deweloperzy, którzy potrzebują ugruntowanego modelu, a nie doraźnego tagowania. Badacze mogą używać potoku do generowania struktur na potrzeby badań, ale powinni traktować powstałe grafy jako hipotezy, a nie zwalidowane modele dziedziny.

## Uwagi i zastrzeżenia

Repozytorium jest objęte licencją MIT i można je swobodnie klonować, ale nie jest samodzielnym narzędziem: wymaga Claude Code CLI i Pythona 3.9 lub nowszego, a korzystanie z umiejętności zużywa limit modeli Anthropic, więc oprogramowanie jest darmowe, ale wnioskowanie już nie. Claude występuje w roli eksperta dziedzinowego, gdy proponuje relacje poprzedzania, a umiejętność walidacji sprawdza wewnętrzne właściwości matematyczne i edukacyjne, a nie to, czy te relacje są poprawne dla konkretnego programu nauczania; wykładowca nadal musi przejrzeć graf. Projekt jest młody — trzy commity, brak wydań oraz 35 gwiazdek i 5 forkowań według stanu na 27 listopada 2026 r. — a własne notatki o współtworzeniu wymieniają walidację empiryczną na rzeczywistych danych studenckich i integrację z LMS jako prace wciąż do wykonania.

## Powiązane pojęcia

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|projektowanie programu nauczania]], [[intelligent-tutoring]]
