---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Otwartoźródłowy, samodzielnie hostowany kreator kursów, który zamienia temat lub wgrane dokumenty w lekcje, ćwiczenia, tutora opartego na źródłach i interfejsy generowane na bieżąco za pomocą OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**SkillNet** to [[open-source|otwartoźródłowy]] adaptacyjny system kursów z projektu ANFAIA, wydany na licencji Apache 2.0 i uruchamiany na własnej infrastrukturze za pomocą Dockera. Podaje się mu temat albo wgrywa materiały PDF, DOCX, Markdown lub TXT; system buduje kurs z lekcjami i ćwiczeniami, obsadza go tutorem, który wyszukuje zapisane źródła i zwraca ich pochodzenie, oraz rejestruje zapisy, próby i opanowanie materiału. Strona oznacza wydanie jako będące w rozwoju.

## Co można z nim zrobić

Wyróżniającą częścią jest interfejs. SkillNet komponuje każde doświadczenie uczenia się za pomocą [OpenUI](https://github.com/thesysdev/openui), frameworku generatywnego UI, którego OpenUI Lang jest zwięzłym, strumieniowym formatem znaczników interfejsu emitowanych przez model; biblioteka komponentów zamieniana jest na instrukcje promptu, a renderer rysuje wynik w miarę napływania tokenów. SkillNet przypina rzeczywiste pakiety, `@openuidev/react-lang@0.2.9` i `@openuidev/lang-core@0.2.10`, do dokładnych wersji, generuje prompt z własnego katalogu komponentów frontendowych w kroku budowania i renderuje zwrócony dialekt na komponentach, które sam rejestruje. Dokument adaptacji utrzymuje warstwę reaktywną wyłączoną: brak dostawcy narzędzi, brak akcji, brak aktualizacji stanu wracających do modelu, więc interfejsy różnią się między uczącymi się, ale nie rozmawiają ze sobą. Komponenty uczenia się pochodzą z przypiętego podzbioru Didact, biblioteki komponentów React zbudowanej do nauczania. Po skonfigurowaniu dostawców generuje także podcasty, infografiki, pokazy slajdów i narracyjne wideo, a REST API oraz opcjonalne adaptery A2A i MCP pozwalają sterować nim innym narzędziom.

## Dla kogo

Zespoły [[adaptive-learning|uczenia adaptacyjnego]], które chcą przejrzeć i hostować cały stos, zamiast wywoływać API; nauczyciele i projektanci kursów, którzy wolą wgrać własne materiały niż zaczynać od pustego modelu; oraz deweloperzy zainteresowani [[generative-ai|generatywnym UI]] jako działającym wzorcem, ponieważ to wydany produkt edukacyjny, który renderuje interfejsy generowane przez model, a nie tekst generowany przez model. Pasuje też do onboardingu w organizacjach, który strona wymienia obok sal lekcyjnych i indywidualnej nauki.

## Uwagi i zastrzeżenia

Samodzielny hosting to model dostępu: oprogramowanie jest darmowe, ale za wnioskowanie modelu płaci się samemu, przez dostawcę zgodnego z OpenAI albo model lokalny. OpenUI jest na API 0.2.x, o którym jego własni integratorzy oczekują, że się złamie, dlatego SkillNet przypina dokładne wersje i utrzymuje test dryfu. Wyłączona warstwa reaktywna to realne ograniczenie [[personalized-learning|personalizacji]]: system może zmienić, który interfejs widzi uczący się, ale nie pozwala mu działać przez ten interfejs i przekazywać tego z powrotem. Własne ujęcie strony jest takie, że dobre generowanie interaktywnych doświadczeń wciąż jest drogie i powolne, a najwcześniejsze przykłady to demonstracje, a nie ogólna zdolność.

## Powiązane pojęcia

- [[generative-ai|Generatywna SI]]
- [[adaptive-learning|Uczenie adaptacyjne]]
- [[personalized-learning|Personalizacja]]
- [[open-source|Otwartoźródłowe]]
