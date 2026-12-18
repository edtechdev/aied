---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "Otwarta infrastruktura AI dla produktów edukacyjnych: graf wiedzy o standardach i programach nauczania, ewaluatory do oceniania danych wyjściowych LLM, niezależne od modelu umiejętności agentowe dla przepływów pracy nauczyciela oraz Curriculum Sync do wczytywania programów nauczania do systemu zarządzania uczeniem się."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**Learning Commons** publikuje trzy otwarte narzędzia do nakładania funkcji AI na rzeczywiste treści programowe — **[[knowledge-graph|Knowledge Graph]]** obejmujący standardy akademickie, programy nauczania i badania nad nauką o uczeniu się, bibliotekę **Evaluators** do oceny generowanego tekstu oraz niezależne od modelu **[[agentic-ai|Agent Skills]]** dla typowych przepływów pracy nauczyciela — i prowadzi platformę, która dodaje Curriculum Sync do wczytywania programów nauczania do [[edtech-platform|systemu zarządzania uczeniem się]].

## Co możesz z nim zrobić

**Dopasuj wygenerowane treści do standardu.** Knowledge Graph modeluje standardy, [[curriculum-design|programy nauczania]] i badania jako encje i relacje w ramach jednego wspólnego schematu. Produkt może wyszukać standard, na który powinien wskazywać element, przejść relacje warunków wstępnych albo osadzić treści korepetytora w programie, którego ma uczyć — bez budowania i utrzymywania własnego potoku danych.

**Oceń wygenerowane dane wyjściowe, zanim zobaczą je uczniowie.** **Evaluators** mierzą atrybuty [[llm|danych wyjściowych LLM]] — złożoność tekstu, [[feedback]], zgodność ze standardami i trwałe umiejętności — i są dostarczane jako zestawy SDK dla Pythona i TypeScriptu w npm i PyPI. W praktyce działają jako kontrola regresji przy zmianie promptu lub modelu, jako porównanie kandydujących modeli albo jako filtr generowanych elementów i wyjaśnień.

**Spakuj przepływ pracy nauczyciela za pomocą Agent Skills.** Learning Commons publikuje [Agent Skills](https://github.com/learning-commons-org/agent-skills) — otwarte, niezależne od modelu umiejętności, które pomagają asystentom SI tworzyć zgodne ze standardami materiały dydaktyczne dla klas K-12, łącząc instrukcje, odniesienia i [[guardrails|zabezpieczenia]] dla konkretnego przepływu pracy nauczyciela. Obecny zestaw obejmuje pięć zadań: generowanie krótkiego sprawdzianu z matematyki sprawdzającego zrozumienie, audyt i poprawę istniejącego planu lekcji pod kątem standardów, na które się powołuje, różnicowanie lekcji na poziomy biegłości poniżej/wymaganym/powyżej, tworzenie planu lekcji zgodnego ze standardami oraz przygotowanie nauczyciela do przewidzenia trudności uczniów w istniejącej lekcji. Umiejętności korzystają z otwartego formatu Agent Skills — można je zainstalować przez `npx skills add learning-commons-org/agent-skills` i używać w Claude Code, Cursor albo Codex — i mogą czerpać z Knowledge Graph przez opcjonalny serwer MCP. Repozytorium zawiera rubryki oceny w `evals/`, a [dokumentacja](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) objaśnia umiejętności i przypadki użycia; początkowe umiejętności i rubryki zostały opracowane wspólnie z Anthropic.

**Przenieś program nauczania do systemu zarządzania uczeniem się.** Curriculum Sync to krok platformowy, który zamienia mapę standardów w coś, z czego kurs może faktycznie korzystać w LMS.

## Dla kogo

Deweloperzy budujący funkcje AI w produktach do programów nauczania i [[assessment|oceniania]] oraz zespoły programowe lub standardów, które dostarczają dane, do których te produkty są dopasowywane. [[teacher-role|Nauczyciele]] mogą używać Agent Skills samodzielnie, ale rama samego repozytorium to infrastruktura dla osób dostarczających narzędzia.

## Uwagi i zastrzeżenia

Otwartość w [[open-source|kodzie źródłowym]] nie czyni danych otwartymi. Kod Knowledge Graph i Evaluators jest na licencji MIT, a Agent Skills na Apache-2.0, podczas gdy każdy zbiór danych ma własną etykietę dostępu — Open, Open + Gated lub Gated — a treści Gated nie są objęte otwartymi licencjami, na które powołuje się repozytorium, więc sprawdź katalog zbiorów danych, zanim założysz prawa do ponownego użycia. Treść promptów Evaluators jest na CC BY 4.0, ale wykorzystywane przez nie anotowane korpusy CLEAR i PERSUADE 2.0 są na CC BY-NC-SA 4.0. Platforma i stojące za nią zbiory danych wymagają konta.
