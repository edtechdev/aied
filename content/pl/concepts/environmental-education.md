---
title: Edukacja środowiskowa
type: concept
foundations: [ai-education]
pedagogy: [inquiry-based-learning, situated-learning, critical-pedagogy]
technology: [generative-ai, llm, open-source]
ethics: [sustainability, ethics, global-south]
institutions: [educational-policy-ai, governance]
discipline: [environmental education]
confidence: medium
connected_concepts: [sustainability, global-south, critical-pedagogy, inquiry-based-learning, science-education, engineering-education, teacher-education, curriculum-design, ethics, governance]
connected_articles: [daniel-ai-sustainability-scoping-review-2026, ai-assisted-inquiry-ssi-climate, aied-carbon-footprint-reporting, llm-environmental-impact-student-usage-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, beghi-teaching-environmental-science-communication-multimodal-2026]
translation_of: concepts/environmental-education
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T20:02:22-05:00"
updated: "2026-12-10T21:59:14-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Edukacja środowiskowa** — nauczanie o klimacie, zrównoważonym rozwoju i świecie przyrody, które w [[ai-education|SI w edukacji]] stało się dwiema rzeczami naraz: przedmiotem, który SI może wspierać przez [[inquiry-based-learning|dociekanie]] i uczenie się [[situated-learning|sytuowane]], oraz kosztem, który SI narzuca, ponieważ energochłonne [[llm|modele językowe]] działające na każdym studenckim laptopie mają własny ślad środowiskowy. Obie połowy rozpatruje się razem, ponieważ edukacja na rzecz [[sustainability|zrównoważonego rozwoju]] dostarczana przez narzędzie o wysokiej emisji dwutlenku węgla stawia pytanie, na które żadna pojedyncza rama sama nie odpowiada.

## Pytania do rozważenia

- „SI i edukacja środowiskowa" może znaczyć dwie bardzo różne rzeczy: używanie SI do nauczania *o* klimacie i zrównoważonym rozwoju oraz zmniejszanie środowiskowego kosztu *używania SI* w klasach. Które z nich słyszysz w swojej instytucji — i które ma przypisaną linię budżetową?
- Jeśli uniwersytet uczy nauki o klimacie z energochłonnym [[llm|dużym modelem językowym]] na każdym studenckim laptopie, czy rozwinął edukację środowiskową, czy ją podkopał? Co musiałoby być prawdą, by odpowiedź brzmiała „jedno i drugie"?
- [[ai-assisted-inquiry-ssi-climate|Jeden eksperyment]] wykazał, że dociekanie wspierane przez SI poprawiło podejmowanie decyzji klimatycznych w porównaniu z samym dociekaniem, przy czym zyski skupiły się na najsłabszych krokach. Czy zaufałbyś jednostce lekcyjnej o klimacie wspieranej przez SI w swojej klasie i co musiałbyś najpierw zobaczyć?
- Niemal żadne prace z zakresu [[ai-education|AIED]] nie raportują swojego zużycia obliczeń ani śladu węglowego. Czy niezaraportowany wpływ na [[sustainability|zrównoważony rozwój]] to problem badawczy, problem zamówień publicznych, problem dydaktyczny, czy żaden z nich?

## Wprowadzenie

**Edukacja środowiskowa** rozwija u uczących się rozumienie systemów ekologicznych, klimatu i współzależności człowieka ze środowiskiem, wraz z dyspozycjami i kompetencjami do działania. Instytucjonalnie bywa ujmowana jako Edukacja na rzecz Zrównoważonego Rozwoju (ESD) lub „zielona edukacja". W kontekście SI w edukacji termin ten niesie napięcie, które przenika dziedzinę, nie zawsze będąc nazwanym. Napięcie to stawia **SI jako narzędzie edukacji środowiskowej** (nauczanie treści o klimacie i zrównoważonym rozwoju za pomocą narzędzi generatywnych) przeciwko **środowiskowemu śladowi samej SI** (koszt węgla, wody i energii modeli wdrażanych przez instytucje). To różne pytania, z różnymi dowodami, aktorami i środkami zaradczymi; mieszanie ich — jak robi to kilka artykułów i większość dokumentów strategicznych — uniemożliwia stwierdzenie, kto za co odpowiada.([[daniel-ai-sustainability-scoping-review-2026|Daniel i wsp., 2026]])([[aied-carbon-footprint-reporting|Eimler i wsp., 2026]])

## Dwie rzeczy zwane „edukacją środowiskową z SI"

- **SI dla edukacji środowiskowej** — używanie SI do nauczania treści środowiskowych, budowania świadomości zrównoważenia lub wspierania zielonych umiejętności. Ta połowa ma ramy, badanie ankietowe wśród [[teacher-role|nauczycieli]] i jeden eksperyment klasowy.
- **Ślad SI w edukacji** — emisje i zużycie zasobów przez modele i infrastrukturę używaną do nauczania, niezależnie od przedmiotu. Ta połowa ma jeden przegląd praktyki raportowania, jeden inżynierski [[benchmark|benchmark]] i jedno małe badanie interfejsu — i nic o śladzie SI używanej konkretnie do edukacji środowiskowej.

Trzeci, słabszy wątek traktuje „zrównoważone uczenie się" jako właściwość [[pedagogy|pedagogiczną]], a nie środowiskową: uczenie się, które trwa i przenosi się na nowe sytuacje, zamiast zostać zniweczone przez [[cognitive-offloading|odciążanie poznawcze]]. Dzieli słownik zrównoważenia, ale nie jest twierdzeniem środowiskowym.([[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu i wsp., 2026]])

## Nauczanie tematów środowiskowych i klimatycznych z SI

Najsilniejszym dowodem jest quasi-eksperyment z trzema grupami, wykorzystujący zmianę klimatu jako zagadnienie społeczno-naukowe. Studenci pracujący z partnerem SI w ramach ustrukturyzowanego zadania [[inquiry-based-learning|dociekania]] przewyższyli rówieśników pracujących tylko przez dociekanie (d = 0.69) i nauczanie tradycyjne (d = 1.88) na [[rubrics|rubryce]] oceniającej podejmowanie decyzji, przy największych zyskach na krokach, w których studenci wchodzili najsłabsi — monitorowaniu i zarządzaniu adaptacyjnym oraz generowaniu alternatyw. Warunek z SI był *dodatkiem do* dociekania, a nie jego zastąpieniem, a zbieranie i analiza danych w ogóle nie różnicowały grup, co sugeruje, że SI wspierała rozumowanie o kompromisach, a nie gromadzenie dowodów.([[ai-assisted-inquiry-ssi-climate|Gousopoulos, 2026]])

Na poziomie [[curriculum-design|programu nauczania]] rama AI-SEE integruje SI w [[engineering-education|programie studiów inżynierskich]] wokół czterech filarów (zorientowanie na inteligencję, wzmocnienie zielone, przewodzenie odpowiedzialności, integracja z praktyką), a nie jako doklejony moduł zrównoważenia; pilotaż z 144 studentami raportował przyrosty świadomości zrównoważenia i behawioralnego [[student-engagement|zaangażowania]] na poziomach osobistym, akademickim, zawodowym i społecznym. Autorzy ostrzegają, że to dowody z jednej instytucji, samoopisowe, z jednego punktu w czasie, zebrane w drodze wywiadów w jednym chińskim programie transportowym.([[liu-ai-sustainable-engineering-education-2026|Liu i wsp., 2026]])

Dwa mniejsze badania obejmują stronę projektową. Wspierane przez SI [[learning-design|projektowanie nauczania]] w ograniczeniach pedagogiki zrównoważonego rozwoju poprawiło plany lekcji przyszłych nauczycieli z nieprawdopodobnie dużym efektem (d = 2.80, 28 zespołów, brak grupy kontrolnej). Osobno badanie z modelowaniem równań strukturalnych na 122 pracujących nauczycielach wykazało, że *praktyczne* użycie SI w zadaniach z nauk przyrodniczych i zielonej energii oraz udział w tworzeniu materiałów zgodnych z ESD przewidywały zdolność do integracji SI, podczas gdy abstrakcyjna wiedza o SI i postawy — nie; choć dychotomiczny [[self-report-measures|kwestionariusz]] i słaby konstrukt wiedzy ograniczają, jak daleko to sięga.([[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]])([[riandi-teacher-ai-green-energy-education-2026|Riandi i wsp., 2026]])

Ustawienia plenerowe i terenowe to odrębny wątek, i najcieńszy. Wstępny przegląd zidentyfikował 60 rekordów, ocenił 24 pełne teksty i włączył 12 badań nad SI w edukacji plenerowej; zastosowania skupiały się na wspomaganej klasyfikacji, jakości danych, dokumentacji i generowaniu hipotez, niemal wszystkie w kontekstach ponadpodstawowych lub badawczych, a autorzy nie znaleźli solidnych dowodów na poprawę wyników uczenia się. Ich sześciofazowy cykl stawia [[inquiry-based-learning|dociekanie]] na pierwszym miejscu: SI pojawia się dopiero w czwartej fazie, po tym jak studenci zobowiązali się do hipotez bez niej, a każdy wynik jest sprawdzany wobec obserwacji, przewodników terenowych i edukatora ([[peluso-cassese-outdoor-education-ai-framework-2026|Peluso Cassese i wsp., 2026]]).

## Ślad środowiskowy SI w edukacji

Ta połowa to miejsce, gdzie dowody są najcieńsze. Przegląd wszystkich 396 artykułów z materiałów konferencji AIED 2025 wykazał „adopcję LLM-ów bez ujawniania": większość projektów używa [[llm|LLM-ów]], 85 artykułów raportowało jakikolwiek koszt obliczeniowy, a tylko 57 wspomniało o wpływie środowiskowym — używając niekompatybilnych metryk, więc dziedzina nie potrafi zagregować własnych dowodów. Autorzy argumentują, że samo niezaraportowanie kosztu środowiskowego jest kwestią [[ethics|etyczną]], i proponują metodę [[open-source|open source]] (CodeCarbon plus dwuparametrowe oszacowanie FLOPs dla modeli własnościowych).([[aied-carbon-footprint-reporting|Eimler i wsp., 2026]])

Po stronie uczącego się zbadano interfejs eko-informacji zwrotnej ujawniający kompromis opóźnienie–węgiel podczas bieżącego użycia LLM z 89 studentami informatyki [[undergraduate-education|na studiach licencjackich]] na kursie etyki obliczeniowej: studenci wybierali tryb o niższej emisji w około 45% interakcji o niskim opóźnieniu, ale poniżej 5% przy wysokim opóźnieniu, a świadomość zrównoważenia istotnie zwiększała ten wybór. Próba jest mała i nietypowo biegła technicznie, ale to jedyny bezpośredni dowód, że informacja o śladzie w ogóle porusza uczących się — i sugeruje, że wiążącym ograniczeniem jest cierpliwość, a nie wartości.([[llm-environmental-impact-student-usage-2026|Kim i wsp., 2026]])

Dowody na ograniczanie szkód pochodzą z lokalnego asystenta bazy wiedzy dla [[cs-education|informatyki]] działającego na jednej konsumenckiej karcie graficznej (12 GB VRAM) z treściami na otwartych licencjach: 1.8 mWh na zapytanie w najlepszym razie — około 0.54 Wh dla klasy 30 studentów wysyłających po dziesięć zapytań — przy [[llm-training-and-fine-tuning|dostrajaniu]] świadomym kwantyzacji, które powstrzymywało zarówno utratę trafności, jak i wzrost [[hallucination-risk|halucynacji]] wywołany samą kompresją. To benchmark inżynierski, a nie badanie uczenia się, ale pokazuje, że pytanie o ślad ma dźwignie projektowe (ugruntowanie, kwantyzacja, miejsce wdrożenia), a nie tylko dźwignie dyscypliny użycia.([[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen i wsp. (2026)]])

## Zielone umiejętności, świadomość zrównoważenia i potencjał nauczycieli

Razem te badania opisują agendę zielonych umiejętności realizowaną nierówno: świadomość zrównoważenia jako wynik programowy, tworzenie materiałów zgodnych z ESD jako mechanizm budowania zdolności nauczycieli i podejmowanie decyzji klimatycznych jako mierzalną umiejętność rozumowania. Wątek krytyczny wobec wartości dostarcza zastrzeżenia: analiza koncepcyjna argumentuje, że wkład SI w edukację zrównoważoną jest **warunkowy i zapośredniczony przez zarządzanie**, wspierając zrównoważenie tylko wtedy, gdy adopcja jest podporządkowana jawnym wartościom edukacyjnym i celom skoncentrowanym na człowieku — co umieszcza [[governance|zarządzanie]] i [[critical-pedagogy|pedagogikę krytyczną]] wewnątrz edukacji środowiskowej, a nie obok niej.([[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami i wsp., 2026]])

[[meta-analysis-systematic-review|Przegląd zakresu]] porządkujący tę literaturę dostarcza własnego werdyktu dziedziny o skali: zastosowania skupiają się wokół zarządzania energią, monitorowania klimatu i programów zielonego kampusu, ale są ograniczone skalowo, często brakuje im wytycznych etycznych lub środowiskowych, a znaczna część badań pozostaje koncepcyjna lub oparta na małych pilotażach. Zasięg jest przechylony ku Ameryce Północnej i Europie, z niemal niczym z [[global-south|Globalnego Południa]] poza kilkoma badaniami południowoafrykańskimi.([[daniel-ai-sustainability-scoping-review-2026|Daniel i wsp., 2026]])

## Czego dowody jeszcze nie ustalają

- **Brak dowodów dotyczących śladu konkretnie dla edukacji środowiskowej.** Liczby dotyczące węgla i energii pochodzą z ogólnych badań nad LLM-ami i benchmarku w kontekście informatyki; nic nie mierzy środowiskowego kosztu programu nauczania o klimacie lub ESD wspieranego przez SI.
- **Brak dowodów na przyrosty uczenia się z interwencji dotyczących śladu.** Eko-informacja zwrotna zmieniła wybory w badaniu przypominającym laboratoryjne; nic nie pokazuje, że zmienia nawyki, wyniki oceniania lub zamówienia publiczne.
- **Brak dowodów przyczynowych dla ram programowych.** AI-SEE to jednoośrodkowy przypadek oparty na samoopisie, a E3-HOT — plan projektowy bez zrealizowanego badania; wynik dotyczący projektowania lekcji w SDP nie ma grupy kontrolnej.
- **Brak dowodów w dużej skali lub między kontekstami.** Każdy wynik empiryczny tutaj pochodzi z jednego ośrodka, a badania nauczycieli opierają się na małych celowych próbach ze słabymi narzędziami.
- **Obie połowy są rzadko badane razem**, choć obie dotyczą tej samej klasy.

## Implikacje dla SI w edukacji

1. **Nazwij, na które pytanie odpowiadasz.** Strategie używające „zrównoważenia" zarówno dla SI do nauczania o klimacie, jak i dla śladu samej SI ukrywają lukę odpowiedzialności, którą identyfikują [[daniel-ai-sustainability-scoping-review-2026|Daniel i wsp. (2026)]]; utrzymuj agendy osobno, z osobnymi właścicielami.
2. **Traktuj ujawnianie śladu jako infrastrukturę dziedziny.** Raportowanie obliczeń i węgla obok trafności — z oświadczeniem o zrównoważeniu, nawet gdy pomiar jest niedoskonały — to jedyna droga wyjścia z problemu niekompatybilnych metryk.
3. **Projektuj dla niecierpliwego uczącego się.** Jeśli opcja o niższej emisji kosztuje postrzegane opóźnienie, większość studentów jej nie wybierze: utrzymuj niskie opóźnienie, udostępniaj kontrolki i opisuj wpływ w konkretnych kategoriach wyników, a nie w abstrakcyjnych jednostkach węgla.
4. **Preferuj lżejsze wdrożenia, gdy pozwala na to pedagogika.** Ugruntowanie modelu w licencjonowanym lokalnym zbiorze danych i kwantyzacja połączona z dostrajaniem dały użyteczną trafność przy ułamku energii — wykorzystaj ten wzorzec, zanim skalowanie wnioskowania w chmurze.
5. **Buduj zdolność nauczycieli przez tworzenie materiałów, a nie kampanie uświadamiające,** i zapełnij lukę [[global-south|Globalnego Południa]], zamiast importować dowody z kontekstów północnoamerykańskich i europejskich.

## Częste błędne wyobrażenia

- **„SI w edukacji środowiskowej głównie dostarcza informacji."** Zmierzone zyski dotyczą **podejmowania decyzji**: studenci pracujący z partnerem SI w ustrukturyzowanym zadaniu [[inquiry-based-learning|dociekania]] przewyższyli rówieśników pracujących tylko przez dociekanie (**d = 0.69**) i nauczanie tradycyjne (**d = 1.88**) na mierze podejmowania decyzji, przy zyskach **skupionych na najsłabszych krokach**. Efekt tkwi w jakości rozumowania, w punktach, w których studenci byli najsłabsi.
- **„Samo dociekanie jest składnikiem aktywnym."** Dociekanie wspierane przez SI **poprawiło podejmowanie decyzji klimatycznych w porównaniu z samym dociekaniem**, więc wkład SI był dodatkiem do struktury pedagogicznej, a nie czymś wymiennym z nią.
- **„Duże efekty z małych prób to nadal duże efekty."** Wspierane przez SI [[learning-design|projektowanie nauczania]] w ograniczeniach pedagogiki zrównoważonego rozwoju **poprawiło plany lekcji przyszłych nauczycieli o d = 2.80 wśród 28** uczestników — własne słowo recenzentów to *nieprawdopodobnie duże*, a efekt tej wielkości z takiej próby należy traktować jako sygnał, a nie oszacowanie.
