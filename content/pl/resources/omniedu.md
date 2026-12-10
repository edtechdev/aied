---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Otwarte modele bazowe dla K–12 o rozmiarach 4B, 9B i 27B, udostępnione razem z mieszaniną instrukcji, potokiem przetwarzania danych, konfiguracją dostrajania i zestawem narzędzi ewaluacyjnych."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**OmniEdu** to udostępniona przez autorów część [[omniedu-open-educational-foundation-models-2026|pracy o OmniEdu]]: trzy modele K–12 o rozmiarach 4B, 9B i 27B na bazach Qwen, opublikowane razem z mieszaniną instrukcji liczącą 69 999 przykładów, sześcioetapowym potokiem, który ją wytworzył, konfiguracją dostrajania i zestawem narzędzi ewaluacyjnych. Praca opisuje, jakie wyniki osiągają modele; repozytorium pozwala laboratorium lub okręgowi oświatowemu hostować je u siebie i dostrajać je ponownie.

## Co można z tym zrobić

Możesz samodzielnie uruchomić każdą z trzech skal. Wagi BF16 w formacie safetensors ważą łącznie 8,46, 17,53 i 50,96 GiB, a wersje FP8 zmniejszają pobieranie o 37–44% (5,14, 11,09 i 28,30 GiB); wydanie Pro z listopada 2026 dodaje wersje GGUF do wnioskowania lokalnego. Repozytorium zawiera przepis vLLM dla punktu końcowego zgodnego z OpenAI, z kontekstem 32 768 tokenów i wyłączonym myśleniem, ponieważ trening korzystał z szablonu bez myślenia. Pakiet Pythona `omniedu` obejmuje czat, wejście obrazowe, instrukcje dydaktyczne dopasowane do zadania, uruchamianie wsadowe JSONL oraz zestaw ewaluacyjny obejmujący dwanaście benchmarków edukacyjnych i ogólnych, z punktowaniem odpowiedzi otwartych. Mieszanina instrukcji ładuje się z Hugging Face jako `core_v6_full_system_prompted`, a `data_preparation/` i `training/` zawierają potok oraz konfigurację LLaMA-Factory stojące za [[llm-training-and-fine-tuning|dostrajaniem]] wszystkich parametrów.

## Dla kogo jest przeznaczone

Dla prowadzących i badaczy, którzy chcą mieć odtwarzalny punkt odniesienia dla K–12, który mogą sami przejrzeć, zamiast wywołania API; dla programistów budujących warstwę [[intelligent-tutoring|inteligentnych korepetycji]] lub [[scaffolding|rusztowania]] na wagach hostowanych u siebie; oraz dla zespołów badających projekt nadzoru, bo każdy przykład w mieszaninie jest oznaczony według umiejętności, a nie według przedmiotu czy źródła.

## Uwagi i zastrzeżenia

Kod ma licencję Apache-2.0; wagi oraz każdy zewnętrzny zbiór danych i benchmark zachowują własne licencje, więc wdrożenie komercyjne wymaga osobnego przeglądu. Mniejsze pobranie FP8 nie gwarantuje mniejszego zużycia pamięci przy serwowaniu — Transformers może rozpakować blokowe wagi FP8 przy wczytywaniu, dlatego repozytorium wskazuje dla tego formatu vLLM, a wieża wizyjna pozostaje niekwantyzowana. Autorzy stwierdzają, że wyniki [[benchmark|benchmarku]] nie dowodzą [[learning-gains|przyrostu uczenia się]] w klasie i że wyniki wymagają przeglądu przez edukatora przed użyciem o poważnych skutkach. Ich własne wyniki są nierówne: model własnościowy nadal prowadzi w odsetku wygranych w wariancie z rusztowaniem, a diagnoza stanu wiedzy sięga najwyżej około 54%.
