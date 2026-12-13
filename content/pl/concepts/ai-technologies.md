---
title: Technologie SI
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
translation_of: concepts/ai-technologies
source_updated: "2026-12-11T21:48:23-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: '2026-12-01T17:08:46-05:00'
updated: "2026-12-12T19:13:47-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Technologie** — modele, architektury i metody napędzające systemy SI w edukacji oraz pojęcie parasolowe dla warstwy technicznej. Tam gdzie [[pedagogy|pedagogika]] i [[learning-theories|teorie uczenia się]] dotyczą *tego, jak przebiega nauczanie i uczenie się*, a [[ai-ed-evaluation|ewaluacja SI w edukacji]] dotyczy *tego, czy SI działa*, wątek *techniczny* obejmuje systemy SI ([[llm|duże modele językowe]], [[generative-ai|generatywną SI]], [[multimodal|modele multimodalne]], [[educational-robotics|roboty]]) oraz techniki używane do ich budowy, kontroli i wdrażania ([[prompt-engineering|inżynieria promptów]], [[rag|generowanie wspomagane wyszukiwaniem]], [[reinforcement-learning|uczenie ze wzmocnieniem]], [[educational-nlp|edukacyjne NLP]], [[knowledge-graph|grafy wiedzy]], [[agentic-ai|orkiestracja agentowa]]).

## Pytania do rozważenia

- Dobre nauczanie nie wymaga budowania LLM-a, ale wybory modelu i wyszukiwania leżące pod narzędziem SI nadal decydują o tym, co potrafi ono zrobić w Twojej klasie. Jaki jest jeden sposób, w jaki technologia leżąca u podstaw narzędzia SI mogłaby po cichu zmienić to, jak uczą się Twoi uczniowie, nawet jeśli nigdy nie zobaczysz kodu?
- Powszechne założenie mówi, że model to cała historia — ale techniki takie jak generowanie wspomagane wyszukiwaniem (RAG) i inżynieria promptów istnieją właśnie po to, by kontrolować i ugruntowywać wynik LLM-a. Zanim przejdziesz dalej: gdy prosisz SI, by „była trafniejsza” albo „użyła tego źródła”, co Twoim zdaniem dzieje się pod maską?
- RAG jest opisywane jako rdzeniowa technika ograniczania halucynacji i poprawy bezpieczeństwa. Jak myślisz, dlaczego pobieranie odpowiedniej wiedzy, by „ugruntować” odpowiedź SI, miałoby mieć większe znaczenie w edukacji niż, powiedzmy, w swobodnym czacie — i co mogłoby pójść źle, gdyby to ugruntowanie zawiodło?
- Wybory techniczne ucieleśniają założenia pedagogiczne: tutor zbudowany na promptowaniu sokratejskim rozumuje razem z uczącymi się, podczas gdy model generujący odpowiedzi może po prostu wręczać rozwiązania. Czy przypominasz sobie narzędzie SI, które zdawało się „zakładać” określoną filozofię nauczania — i czy zgadzało się to z tym, jak naprawdę chciałeś uczyć lub się uczyć?
- Poza samą trafnością systemy SI powinny być oceniane pod kątem niezawodności, pedagogiki i równości. Jaki nagłówkowy wskaźnik podejrzewasz, że większość ludzi (w tym wielu edukatorów) domyślnie przyjmuje, oceniając, czy narzędzie SI „działa” — i dlaczego ten wskaźnik może ukrywać więcej, niż ujawnia?
- SI agentowa jest opisywana jako przesunięcie SI „z narzędzia odpowiadającego na prompt w proaktywnego współpracownika”. Jak system, który sam inicjuje i orkiestruje wieloetapowe przepływy pracy, może zmienić to, za co Ty, jako instruktor lub uczący się, odpowiadasz — i kto go rozlicza?

## Wprowadzenie

[[ai-education|SI w edukacji]] działa na określonym stosie technicznym, a jego zrozumienie ma znaczenie dla [[teacher-role|edukatorów]] i badaczy, nawet gdy sami nie budują systemów — ponieważ wybory techniczne kształtują, co SI może, a czego nie może zrobić w klasie, jakie niesie ryzyka i jak ją oceniać. Warstwa techniczna obejmuje systemy SI, techniki, które je adaptują i kontrolują, oraz sposób, w jaki łączy się ona z pedagogiką, ocenianiem i ewaluacją.

**Co obejmuje ten termin.** Sztuczna inteligencja nazywa zarówno dziedzinę, jak i klasę systemów: oprogramowanie wykonujące zadania kojarzone z ludzkim poznaniem — klasyfikowanie, przewidywanie, generowanie, decydowanie — przez uczenie się wzorców statystycznych z danych, a nie przez stosowanie reguł napisanych dla każdego przypadku. Słowa zagnieżdżają się w sobie, a to zagnieżdżenie jest tym, czego praktyk potrzebuje. Sztuczna inteligencja to parasol; [[machine-learning|uczenie maszynowe]] to podzbiór, który poprawia się na danych; uczenie głębokie to uczenie maszynowe zbudowane na wielowarstwowych sieciach neuronowych; [[generative-ai|generatywna SI]] to podzbiór produkujący tekst, obrazy, dźwięk lub kod; a [[llm|duże modele językowe]] to produkujący tekst członkowie tego podzbioru. Twierdzenie o „SI” w klasie niemal zawsze oznacza narzędzie oparte na LLM-ie, podczas gdy ogólna sztuczna inteligencja — systemy, które dorównywałyby ludzkim wynikom lub je przewyższały w różnych dziedzinach — opisuje hipotezę, której obecne badania nad edukacją nie testują.

## Systemy SI w edukacji

- **Duże modele językowe (LLM-y).** Komputacyjny kręgosłup większości nowoczesnej [[ai-education|AIED]] — [[llm|LLM-y]] generują tekst podobny do ludzkiego do tutoringu, oceniania i generowania treści i są najczęściej przywoływaną technologią w dziedzinie. [[llm-training-and-fine-tuning|Trenowanie i dostrajanie]] adaptuje ogólne LLM-y do użytku edukacyjnego.
- **Generatywna SI.** Szersza kategoria systemów produkujących tekst, kod, obrazy i inne treści — [[generative-ai|generatywna SI]] (napędzana głównie przez LLM-y) jest technologią stojącą za obecną falą badań [[ai-education|AIED]]. Zobacz też [[multimodal|modele multimodalne]] (tekst, obraz, dźwięk) i [[simulation|symulację]].
- **Roboty i systemy [[embodied-learning|ucieleśnione]].** [[educational-robotics|Roboty w edukacji]] dodają wymiar ucieleśniony i często [[community-of-inquiry|społeczną obecność]] — programowalne zestawy do [[computational-thinking|myślenia obliczeniowego]] oraz roboty humanoidalne i społeczne do tutoringu, [[storytelling-in-education|opowiadania historii]] i odgrywania ról. Robotyka to odrębny wątek techniczny, który pokrywa się z [[agentic-ai|SI agentową]] i projektowaniem [[human-in-the-loop-ai|z człowiekiem w pętli]].
- **Symulowane środowiska i laboratoria zdalne.** [[simulation|Symulacje]] i [[virtual-and-augmented-reality|środowiska immersyjne]] dostarczają praktyki, która w przeciwnym razie byłaby kosztowna, niebezpieczna lub niedostępna; [[virtual-labs|laboratoria wirtualne i zdalne]] to przypadek laboratoryjny, w którym oprogramowanie musi odtworzyć zarówno aparaturę, jak i rozumowanie, którego ta aparatura ma nauczyć.
- **Systemy oparte na wiedzy.** [[knowledge-graph|Grafy wiedzy]] i [[educational-nlp|edukacyjne NLP]] reprezentują i przetwarzają wiedzę dziedzinową, coraz częściej łączone z LLM-ami na potrzeby ugruntowanego, wyjaśnialnego tutoringu.

Taksonomia oparta na funkcjach dociera dalej w [[educational-development|rozwój zawodowy]] nauczycieli niż lista architektur modeli. [[jaksic-engaging-high-school-teachers-ai-2025|Jaksic, Ansaf i Massey (2025)]] zorganizowali jednodniowe warsztaty dla dziewięciu nauczycieli szkół średnich wokół sześciu rodzin zastosowań SI — klasyfikacja, rozpoznawanie, pamięć, podejmowanie decyzji, optymalizacja i przewidywanie — z których każda była połączona z zastosowaniem, którego nauczyciele już używali, od filtrowania spamu po ocenę kredytową. Nauczyciele przyszli podzieleni co do tego, czy SI jest zagrożeniem, przy czym 40% tak twierdziło, a 40% było niezdecydowanych, i każdy uczestnik zgłosił, że nauczył się czegoś nowego. Jednostką organizującą jest to, co system robi, co nauczyciel potrafi rozpoznać w narzędziu klasowym, nie wiedząc, jak je wytrenowano.

## Techniki i metody

- **Inżynieria promptów.** [[prompt-engineering|Inżynieria promptów]] to sposób, w jaki edukatorzy i deweloperzy kształtują wyniki LLM-ów — główny mechanizm, przez który odciążanie i kontrola są realizowane w interakcjach z LLM-ami.
- **Generowanie wspomagane wyszukiwaniem (RAG).** [[rag|RAG]] ugruntowuje wyniki LLM-ów w pobranej wiedzy, ograniczając halucynacje i poprawiając trafność — rdzeniowa technika [[pedagogical-safety|bezpiecznego]] wdrażania w edukacji.
- **Uczenie ze wzmocnieniem.** [[reinforcement-learning|Uczenie ze wzmocnieniem]] trenuje agentów do optymalizowania zachowania w czasie, stosowane w [[adaptive-learning|systemach adaptacyjnych]] i [[game-based-learning|uczeniu opartym na grach]].
- **Orkiestracja agentowa.** Systemy [[agentic-ai|SI agentowej]] planują i wykonują wieloetapowe przepływy pracy — często orkiestrując wielu wyspecjalizowanych agentów (zob. [[agentic-ai|systemy wieloagentowe]]) — i przekształcają SI z narzędzia odpowiadającego na prompt w proaktywnego współpracownika.
- **Edukacyjny stos agentowy pozostaje w tyle za czołówką.** [[agentic-ai-education-scoping-review|Wang i in. (2026)]] zmapowali 474 badania i stwierdzili dominację modeli serii GPT i LangChain, podczas gdy zarządzana orkiestracja narzędzi, trwała pamięć i planowanie długiego horyzontu były w dużej mierze nieobecne — a tylko 138 z 474 (29%) czerpało z teorii edukacyjnej.
- **Trenowanie i adaptacja modeli.** [[llm-training-and-fine-tuning|Trenowanie i dostrajanie LLM-ów]], [[educational-llm-alignment|dostrajanie edukacyjne]] i [[cstutorbench-slm-tutors|adaptacja małych modeli językowych]] czynią ogólne modele specyficznymi dla edukacji — choć dowody stawiają [[rag|wyszukiwanie]] i [[prompt-engineering|promptowanie]] przed trenowaniem w kolejności decyzji, ponieważ dobrze ugruntowany prompt jest tańszy niż dostrojony model.

## Jak warstwa techniczna łączy się z dziedziną

Wątek techniczny jest nierozłączny od pozostałych tematów dziedziny:

- **Pedagogika:** wybory techniczne ucieleśniają założenia pedagogiczne — [[intelligent-tutoring|tutor]] zbudowany na [[socratic-method|promptowaniu sokratejskim]] rozumuje razem z uczącymi się, podczas gdy model generujący odpowiedzi może domyślnie dostarczać je wprost (zob. [[pedagogy|pedagogiki i strategie nauczania]]).
- **Ocenianie i ewaluacja:** [[ai-ed-evaluation|ewaluacja SI w edukacji]] i [[benchmark|benchmarki]] rozstrzygają, czy systemy SI rzeczywiście działają; [[assessment|ocenianie]] i [[automated-assessment|automatyczne ocenianie]] używają stosu technicznego do oceniania i generowania.
- **Odpowiedzialne korzystanie:** techniki techniczne są centralne dla [[reducing-ai-misuse|ograniczania niewłaściwego korzystania z SI]] — ugruntowanie [[rag|RAG]], [[guardrails|bariery ochronne]], [[scaffolding|rusztowanie]] [[prompt-engineering|inżynierii promptów]] i [[human-in-the-loop-ai|nadzór człowieka]] kształtują, czy SI wspiera, czy podkopuje uczenie się ([[cognitive-offloading|odciążanie poznawcze]], [[hallucination-risk|ryzyko halucynacji]]).

**Uwaga badawcza koncentruje się na wąskim wycinku ekosystemu narzędzi.** Mapując 85 narzędzi SI wobec literatury STEM i inżynierskiej, [[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky i in. (2026)]] stwierdzili, że tylko 36 było w ogóle widocznych w badaniach, a [[conversational-ai|SI konwersacyjna]]/LLM-y odpowiadały za 73,7% z 927 powiązań artykuł–narzędzie, przy 23 publikacjach w utrwalonym kontekście laboratoryjnym.

## Implikacje dla SI w edukacji

- **Kompetencje techniczne wspierają krytyczne korzystanie:** rozumienie leżących u podstaw modeli i technik pomaga edukatorom i uczącym się dobrze używać SI i krytycznie ją oceniać (zob. [[ai-literacy|kompetencje w zakresie SI]]).
- **Wybieraj technologię według intencji pedagogicznej:** system SI i technika powinny podążać za [[pedagogy|strategią nauczania]], a nie odwrotnie.
- **Oceniaj warstwę techniczną:** [[ai-ed-evaluation|ewaluacja SI w edukacji]] i badania [[benchmark|benchmarkowe]] oceniają systemy SI pod kątem niezawodności, pedagogiki i [[equity-in-ai-education|równości]], a nie tylko nagłówkowej trafności.
- **Roboty i agenci są częścią stosu:** systemy [[educational-robotics|ucieleśnione]] i [[agentic-ai|agentowe]] rozszerzają repertuar techniczny poza tekst — i wnoszą własne względy projektowe i bezpieczeństwa.

## Częste błędne wyobrażenia

**„Model to cała historia.”** Techniki takie jak generowanie wspomagane wyszukiwaniem i inżynieria promptów istnieją właśnie po to, by kontrolować i ugruntowywać wynik LLM-a, a architektura wokół modelu często rozstrzyga, czy jest on użyteczny w klasie. Dwa systemy na tym samym modelu mogą różnić się całkowicie pod względem niezawodności z powodu tego, co je otacza.

**„Dojrzałość techniczna dziedziny jest ustalona.”** Mapa jest cienka tam, gdzie to ważne: w **474 badaniach** modele serii GPT i LangChain dominowały, podczas gdy **zarządzana orkiestracja narzędzi, trwała pamięć i planowanie długiego horyzontu były w dużej mierze nieobecne**, a tylko **138 z 474 (29%)** czerpało z teorii edukacyjnej. Stos, którego się używa, jest znacznie węższy niż stos, którego dziedzina potrzebuje.

**„Wybory techniczne to sprawa technologa, nie edukatora.”** Możesz być znakomitym edukatorem, nie umiejąc zbudować LLM-a, a Twoje wybory techniczne nadal kształtują, co SI może, a czego nie może zrobić w Twojej klasie. To, czy system ugruntowuje swoje odpowiedzi w materiale kursu, jest decyzją o konsekwencjach pedagogicznych, którą ktoś musi podjąć.

**„Zdolniejszy model rozwiąże luki dziedziny.”** Orkiestracja, pamięć i planowanie długiego horyzontu to problemy architektoniczne, a nie problemy zdolności — udokumentowaną nieobecnością są systemy, które zarządzają własnym użyciem narzędzi w czasie, czego lepszy model sam nie dostarcza.
