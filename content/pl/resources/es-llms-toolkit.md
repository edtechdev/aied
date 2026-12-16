---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Objęty licencją MIT zestaw narzędzi do odtwarzalności architektury tutoringu ES-LLMs: reguły pedagogiczne, test bezpieczeństwa 24 scenariuszy, symulator syntetycznych studentów, rubryki oceny i sędzia wielomodelowy."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**ES-LLMs Research Toolkit** to oficjalne repozytorium odtwarzalności architektury [[intelligent-tutoring|tutoringu]] opisanej w [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], która oddziela [[pedagogy|decyzje pedagogiczne]] od sformułowania odpowiedzi. Kod jest objęty licencją MIT i zorganizowany jako zestaw narzędzi badawczych, a nie gotowy do wdrożenia korepetytor: zawiera oparty na regułach orkiestrator i wyspecjalizowanych agentów, [[pedagogical-safety|test bezpieczeństwa pedagogicznego]] z 24 scenariuszami, [[simulation|symulator Monte Carlo]] z czterema archetypami syntetycznych studentów, sędziego wielomodelowego z siedmiowymiarową rubryką oraz materiały do oceny przez ludzi wykorzystane w artykule.

## Co można z nim zrobić

Folder `benchmark` zawiera zestaw 24 scenariuszy bezpieczeństwa, w tym przypadki nadużywania podpowiedzi i odciągania od tematu, w formacie JSON. `simulator` uruchamia duże partie sesji syntetycznych studentów na podstawie parametrów BKT. `evaluator` zawiera prompty sędziego i skrypt do punktowania logów dialogów za pomocą sześciu modeli czołowych, a `metrics` oblicza efektywność podpowiedzi i przestrzeganie ograniczeń. Folder `evaluation` zawiera rubrykę dla ludzi, a folder `examples` — zanonimizowane oceny ekspertów i wyniki symulacji. Notatnik Colab demonstruje potok, a publiczna piaskownica jest podlinkowana z repozytorium.

## Dla kogo

Badacze, którzy chcą odtworzyć lub zakwestionować porównania z artykułu, oraz deweloperzy budujący korepetytora na [[llm|LLM]], mocno opartego na ograniczeniach, którzy chcą zobaczyć działający przykład deterministycznego orkiestratora z jednym krokiem renderowania. Projektanci nauczania mogą przeczytać reguły i [[rubrics|rubryki]], by zobaczyć, jak wygląda audytowalna [[agentic-ai|wieloagentowa]] polityka tutoringu, ale repozytorium nie jest aplikacją gotową do prowadzenia kursu.

## Uwagi i zastrzeżenia

Zestaw narzędzi jest prototypem badawczym, a nie integracją z LMS ani hostowaną usługą tutoringu. Uruchomienie wymaga Pythona, a w przypadku sędziego LLM i renderera — kluczy API dostawców; licencja MIT obejmuje kod, a nie użycie modeli. Piaskownica i dane ewaluacyjne to własne wydanie autorów, a repozytorium nie miało oznaczonych wydań i miało dwie gwiazdki według stanu na 27 listopada 2026 r., więc należy je traktować jako wczesny pakiet odtwarzalności, a nie utrzymywany produkt. Test i rubryki kodują reguły pedagogiczne tego artykułu; używanie ich do oceny innego korepetytora zakłada, że te reguły są właściwym standardem, co jest dokładnie tym pytaniem, które powinna sprawdzić odrębna ewaluacja.

## Powiązane pojęcia

[[intelligent-tutoring]], [[llm]], [[agentic-ai|SI agentowa]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
