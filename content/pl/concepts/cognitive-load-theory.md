---
title: "Teoria obciążenia poznawczego (Cognitive Load Theory)"
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
contributors: [editor]
translation_of: concepts/cognitive-load-theory
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
created: "2026-12-12T19:14:59-05:00"
updated: "2026-12-13T22:59:27-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Teoria obciążenia poznawczego** — koncepcja nauczania zbudowana na jednym ograniczeniu: pamięć robocza mieści tylko kilka nowych elementów naraz, podczas gdy pamięć długotrwała przechowuje schematy, które pozwalają ekspertowi traktować wiele elementów jako jeden. Nauczanie, które przeciąża pamięć roboczą, uniemożliwia budowę schematów, którą samo ma wywołać. Teoria ma znaczenie w edukacji z SI, bo rozdziela dwie rzeczy, które narzędzie może zrobić naraz: usunąć pracę, która stała na drodze, i usunąć pracę, o którą chodziło.

> **Zastrzeżenie co do bazy dowodowej.** Teorię obciążenia poznawczego krytykowano na gruncie pojęciowym i metodologicznym. Jej trzech typów obciążenia nie da się rozróżnić przed nauczaniem, co pozwala wyjaśnić po fakcie każdy wynik, a jej założenia o addytywności i pomiarze nie mają oparcia. Większość badań mierzy obciążenie jednym samoopisem. Zadania laboratoryjne stojące za teorią są krótkie, a kilka ich wyników kurczy się lub odwraca w klasie ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Pytania do rozważenia

- Gdy narzędzie obniża trudność zadania, którą część trudności usunęło — tę, która stała na drodze, czy tę, która była uczeniem się?
- Przykład rozwiązany pomaga nowicjuszowi i może zaszkodzić ekspertowi. Co w twoim kursie mówi ci, kim jest dany student w tej chwili przy tym zadaniu?
- Informacja zwrotna SI może podnieść wysiłek nad materiałem, zamiast go obniżyć. Czy twoja ewaluacja zauważyłaby różnicę, czy tylko ocenę satysfakcji?
- Jeśli obciążenie jest trzymane wspólnie przez osobę i narzędzie, co znaczy indywidualny wynik pamięci roboczej?
- Które z ocen obciążenia w ankietach twojej instytucji przetrwałyby pytanie „obciążenie czego, dla kogo”?

## Wprowadzenie

Ujęcie Swellera, rozwijane od lat osiemdziesiątych, traktuje uczenie się jako budowę schematów w [[cognitive-psychology|pamięci długotrwałej]] w warunkach wąskiego gardła. Pamięć robocza potrafi przetworzyć kilka oddziałujących elementów i nic więcej, ale schemat liczy się jako jeden element, gdy już istnieje. Wszystko, co teoria przewiduje o nauczaniu, wynika z tej asymetrii: to, co przytłacza nowicjusza, jest jednym krokiem dla eksperta, a projekt, który ignoruje różnicę, może być zarazem zbyt trudny i zbyt łatwy w tej samej sali.

W edukacji z SI teoria pełni dwie funkcje. Wyjaśnia, dlaczego pomoc może być naprawdę użyteczna — narzędzie może utrzymać te części problemu, których uczący się jeszcze nie utrzyma, zostawiając uwagę dla relacji, której się uczy. Wyjaśnia też, dlaczego pomoc może być bezczynna lub szkodliwa: jeśli narzędzie wykonuje przetwarzanie, które zbudowałoby schemat, uczący się kończy z produktem i bez struktury. To rozróżnienie nie jest retoryczne. Dwa niedawne badania zmierzyły oba obciążenia osobno w tym samym projekcie i stwierdziły, że narzędzie łagodzi jedno, a drugie zmienia w przeciwnym kierunku. To także nie to samo twierdzenie co [[cognitive-offloading|odciążenie]], które opisuje, co uczący się oddaje narzędziu, ani co [[cognitive-surrender|kapitulacja]], która pyta, czy uczący się zachowuje osąd.

## Architektura, którą teoria zakłada

Trzy założenia robią najwięcej pracy. Pamięć robocza jest ograniczona liczbą nowych, oddziałujących elementów, które może utrzymać, a nie ilością spędzonego czasu. Pamięć długotrwała jest praktycznie nieograniczona i przechowuje schematy, które łączą te elementy w całości. Ekspertyza jest więc zmianą w tym, co liczy się jako element, co czyni zalecenia dydaktyczne zależnymi od [[prior-knowledge|wiedzy uprzedniej]], a nie absolutnymi.

Centralną wielkością teorii jest *interaktywność elementów*: ile części zadania trzeba utrzymać razem, by je zrozumieć. Lista słówek ma niską interaktywność, bo pozycji można uczyć się po jednej. Równanie ma wysoką, bo jego wyrazy mają sens tylko razem. Trudności, która pochodzi z interaktywności, nie da się usunąć bez usunięcia treści, dlatego teoria odróżnia ją od trudności pochodzącej z prezentacji.

Na tym rozróżnieniu spotykają się [[worked-examples|przykłady rozwiązane]], [[scaffolding]], [[desirable-difficulties]] i [[retrieval-spacing-interleaving|praktyka wydobywania]]. Każde jest inną odpowiedzią na to samo pytanie: które przetwarzanie ma wykonać [[learning-design|projekt]], a które uczący się?

## Trzy obciążenia i jedna rewizja

Znana taksonomia rozdziela obciążenie wewnętrzne, wyznaczone przez interaktywność elementów względem uczącego się; obciążenie zewnętrzne, narzucone przez sposób prezentacji i obsługi materiału; oraz obciążenie istotne, czyli wysiłek budowania i automatyzowania schematów. Reguła projektowa brzmi: ogranicz zewnętrzne, zarządzaj wewnętrznym, chroń istotne.

Ta taksonomia została zrewidowana. Przeformułowanie Swellera i współpracowników z 2019 roku usunęło obciążenie istotne jako niezależne źródło i potraktowało je jako zasoby pamięci roboczej, które uczący się przeznacza na przetwarzanie wewnętrzne. Wiele prac empirycznych, w tym dwie poniższe, nadal raportuje trzy osobne miary, a różnica ma znaczenie przy ich czytaniu: wzrost „obciążenia istotnego” może znaczyć, że uczący się ciężej pracuje nad materiałem, a nie że pojawił się trzeci rodzaj obciążenia.

Najostrzejszym przewidywaniem teorii jest efekt odwrócenia ekspertyzy: wskazówki, które pomagają nowicjuszowi, mogą przeszkadzać komuś, kto ma już schemat, bo wskazówka staje się zbędna, a i tak trzeba ją przetworzyć. To przewidywanie o nauczaniu, a nie o uczących się, i da się je sprawdzić z narzędziem w pętli.

## Co generatywna SI robi z każdym obciążeniem

[[wu-genai-use-patterns-knowledge-organization-2026|Wu i współpracownicy (2026)]] zapytali 1,157 chińskich studentów uniwersytetu o jedno niedawne zadanie kursowe i rozdzielili podział pracy na dwa sposoby. Użycie zastępcze oddawało narzędziu rdzeń analizy, rozumowania lub generowania treści; użycie wzmacniające czerpało z wyjaśnień, podpowiedzi i informacji zwrotnej, podczas gdy student kontynuował zadanie. Oba obniżyły postrzegane przeciążenie (β = −0.159 i −0.252) oraz obciążenie zewnętrzne (β = −0.223 i −0.227). Poza tym punktem rozeszły się ostro.

Zastąpienie przewidywało *mniejszy* wysiłek na rozumienie i integrowanie materiału (β = −0.228); wzmocnienie przewidywało większy (β = 0.303). Ten wysiłek był najsilniejszym predyktorem tego, jak uporządkowaną wiedzę studenci mieli potem (β = 0.533, przy 38.9% wyjaśnionej wariancji), a ścieżki pośrednie podążały za tym samym podziałem: −0.121 przez zaangażowanie dla zastąpienia wobec 0.162 dla wzmocnienia. Ulżenie obciążeniu i wykonanie pracy poznawczej to dwa różne wyniki i narzędzie może dostarczyć pierwszy, usuwając drugi.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger i Liening (2026)]] rozdzielili dostęp od użycia w pięciotygodniowej symulacji biznesowej z 234 studentami i 1,147 cotygodniowymi obserwacjami. Samo udostępnienie konwersacyjnej informacji zwrotnej SI nie poruszyło ani obciążenia zewnętrznego (β = .071, p = .481), ani istotnego (β = .019, p = .807). Studenci, którzy używali jej regularnie, raportowali wyższe obciążenie istotne niż nieużytkownicy (β = −.468, p < .001) i grupa kontrolna (β = −.253, p = .028), podczas gdy obciążenie zewnętrzne nie zostało nigdy obniżone ani przez dostęp, ani przez użycie.

Wzorzec wewnątrz tego badania jest teoretycznie najciekawszy. Obciążenie wewnętrzne napędzało zewnętrzne (β = .647), [[metacognition|samoregulacja metapoznawcza]] napędzała istotne (β = .363), a obciążenie zewnętrzne było ujemnie związane z istotnym (β = −.178), co teoria przewiduje. Oba obciążenia spadały też przez pięć tygodni (zewnętrzne β = −.388), co jest efektem nowości widocznym na miarze poznawczej, a nie zaangażowania.

## Kiedy pomoc staje się obciążeniem

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf i współpracownicy (2026)]] przeprowadzili cztery ośmiotygodniowe eksperymenty ze studentami trzeciego roku [[cs-education|informatyki]] w Arabii Saudyjskiej (88, 158, 172 i 165 studentów), mierząc obciążenie co tydzień i testując wyniki po wycofaniu wsparcia. Drugi eksperyment dał skrzyżowanie, które teoria przewiduje: szczegółowe wskazówki obniżyły obciążenie zewnętrzne i podniosły wyniki bez wsparcia u uczących się z niższą ekspertyzą, ale podniosły obciążenie zewnętrzne i obniżyły wyniki u uczących się z wyższą.

Pozostałe eksperymenty ograniczają ten efekt. Trudniejsze zadania podniosły obciążenie wewnętrzne i zaszkodziły nowicjuszom około dwa razy mocniej, nie odwracając przy tym samej wartości wsparcia. Personalizowany dostęp do konta pomógł słabszym uczącym się i nie zaszkodził mocniejszym. Malejąca korzyść wraz ze wzrostem ekspertyzy to nie to samo co odwrócenie, i tylko warunek ze wskazówkami osiągnął drugi przypadek.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn i współpracownicy (2026)]] sprawdzili pytanie o sposób dostarczania bezpośrednio. Osiemdziesięciu sześciu studentów studiów licencjackich w dziewięciu grupach ćwiczeniowych rozwiązywało zadanie z prawa Gaussa z inteligentnym przykładem rozwiązanym dostarczonym przez chatbota, z dobranym statycznym przykładem rozwiązanym albo ze skryptem wykładu. Wszystkie trzy poprawiły wyniki i warunki się nie rozdzieliły. Cztery tygodnie później, w zmniejszonej i selektywnie samowybranej próbie, statyczny przykład przewyższył skrypt, a dwa warunki z przykładem rozwiązanym nadal się nie różniły. W zadaniu domowym z wolnym wyborem 62–71% studentów użyło tylko statycznego przykładu, a najwyżej 8% tylko chatbota.

Quasi-eksperyment z 86 uczniami starszych klas [[secondary-education|szkoły średniej]] w Ghanie pasuje do tego samego wzorca: generatywne rusztowanie zbudowane tak, by podpowiadać i pytać, a nie rozwiązywać, podniosło wyniki dowodzenia geometrycznego wobec grupy kontrolnej, a zysk utrzymał się po dostosowaniu do wyniku wyjściowego ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et al., 2026]]). Sama [[visualization|wizualizacja]] nie zbudowała umiejętności dowodzenia, więc rusztowanie dostarczyło wskazówek, a nie obrazu.

Projektowanie pod obciążenie, innymi słowy, nie wymaga najnowszego mechanizmu dostarczania. Statyczny przykład rozwiązany już realizuje zalecenie teorii, a wersja konwersacyjna nie dodała mierzalnego uczenia się.

## Projektowanie pod obciążenie z SI

Najczystszy pozytywny przypadek to narzędzie zbudowane tak, by podpowiadać, a nie rozwiązywać. W quasi-eksperymencie z 86 ghańskimi uczniami starszych klas średniej generatywne rusztowanie SI, które tworzyło reprezentacje i zadawało pytania uzasadniające, podniosło wyniki rozumowania i dowodzenia geometrycznego z 12.37 do 21.74, wobec znacznie mniejszego zysku grupy kontrolnej, a przewaga utrzymała się w ANCOVA. Narzędzie niosło obciążenie reprezentacyjne, zostawiając argument studentowi.

Reguła projektowa, która z tego wynika, jest wąska i sprawdzalna. Usuń obciążenie zewnętrzne — niejasne instrukcje, rozproszoną uwagę, zbędne wyjaśnienia, szukanie zgubionego pliku. Chroń przetwarzanie, które buduje schemat, nawet gdy narzędzie mogłoby je zrobić szybciej. Kalibruj do ekspertyzy, bo ta sama wskazówka jest rusztowaniem dla jednego studenta, a podatkiem dla drugiego.

[[englmeier-ai-scaffolding-self-paced-learning-2025|Ujęcie Englmeiera (2025)]] środowisk SI we własnym tempie dodaje regulacyjną wersję tego samego punktu: uczący się, którzy mają trudności w formatach własnego tempa, różnią się w [[self-regulated-learning|planowaniu i monitorowaniu]], a nie tylko w motywacji, więc rusztowanie musi celować w regulację, a nie w dostarczanie treści.

## Gdzie teoria jest sporna

**Pomiar.** Obciążenie jest zwykle samoopisowe, a trzy kategorie trudno w praktyce rozdzielić. Autorzy Yusufa przekonują o mierzeniu ich osobno właśnie dlatego, że zachowywały się różnie: obciążenie zewnętrzne śledziło, czy wsparcie stało się zbędne, a wewnętrzne śledziło wymagania zadania. Jedna ocena „trudności” zlałaby oba.

**Status konstruktu.** Degradacja obciążenia istotnego w 2019 roku usunęła jedną z trzech głównych kategorii teorii z architektury. Badania, które nadal je raportują, nie muszą być błędne, ale czytelnik powinien sprawdzić, której wersji teorii używa praca, zanim porówna współczynniki.

**Falsyfikowalność.** Wyjaśnienia obciążeniem często podaje się po wyniku: o zadaniu, które zadziałało, mówi się, że zarządzało obciążeniem, a o tym, które zawiodło, że je przeciążyło. Teoria jest sprawdzalna, gdy z góry stawia przewidywanie kierunkowe, jak w odwróceniu ekspertyzy, i słabsza, gdy służy do opisania wyniku na nowo.

**Jednostka analizy.** [[distributed-cognition|Poznanie rozproszone]] i [[sidorkin-extended-executive-cognition-2025|rozszerzone poznanie wykonawcze Sidorkina (2025)]] przekonują, że w pracy bogatej w narzędzia obciążenie jest trzymane wspólnie przez osobę i system. Teoria obciążenia poznawczego modeluje jedną pamięć roboczą; uczący się plus agent to nie jedna pamięć robocza, a teoria nie ma ustalonego ujęcia tej pary.

**Czas.** [[critical-thinking-paradox-genai-learning-2026|Lin i Al-Hada (2026)]] nazywają *długiem poznawczym* możliwe kumulatywne obniżenie wyników bez pomocy, które przeżywa epizod wspomagany. Jednorazowe miary obciążenia tego nie widzą, i to jest główny powód, by komfortową sesję traktować jako słaby dowód uczenia się.

**Badanie randomizowane odnajduje spadek obciążenia, gdy pomoc jest opcjonalna i zakotwiczona w zadanym tekście.** [[cognitive-load-genai-reading-rct-2027|Veng i Rutherford (2026)]] dali 92 uczącym się angielskiego opcjonalny dostęp do czatbota podczas czytania tekstów ze statystyki, wobec aktywnej grupy kontrolnej, która odpowiadała na te same wyskakujące ankiety obciążenia, i grupy kontynuującej zwykłą naukę. Rozumienie wzrosło ponad obie, a istotny efekt pośredni niosło wyłącznie obciążenie zewnętrzne: obciążenie zewnętrzne spadło, obciążenie istotne wzrosło, a obciążenie wewnętrzne się nie zmieniło. Różnicą jest projekt: dostęp był opcjonalny i zakotwiczony w zadanym tekście, więc pomoc docierała tam, gdzie czytanie się zatrzymywało, zamiast zastępować samo czytanie.

## Implikacje dla praktyki

- **Napiszcie budżet obciążenia, zanim wybierzecie narzędzie.** Nazwijcie, które przetwarzanie zadanie ma zbudować, a potem zdecydujcie, co może zrobić narzędzie. Jeśli zadanie polega na zbudowaniu argumentu, narzędzie, które go produkuje, usunęło zadanie.
- **Najpierw ograniczcie obciążenie zewnętrzne i sprawdźcie, czy spadło.** Oba badania, które je mierzyły, stwierdziły, że narzędzie samo nie obniżyło obciążenia zewnętrznego. Dostęp to nie leczenie: efekt pojawił się tylko u studentów, którzy regularnie korzystali z informacji zwrotnej.
- **Kalibrujcie wskazówki do ekspertyzy i oczekujcie skrzyżowania.** Wysokie wskazówki pomogły nowicjuszom i podniosły obciążenie zewnętrzne u studentów z większą wiedzą w tym samym eksperymencie. Jedno domyślne ustawienie będzie złe dla jednej z tych grup.
- **Preferujcie prostszy sposób dostarczania, który realizuje projekt.** Statyczny przykład rozwiązany dorównał temu dostarczonemu przez chatbota, a studenci wybierali go, gdy mieli wybór.
- **Mierzcie wyniki bez pomocy, a nie komfort sesji.** Obciążenie, które się liczy, to to, które zostaje po wycofaniu wsparcia.
- **Nie traktujcie niższej trudności jako sukcesu.** Użycie zastępcze obniżyło obie miary obciążenia i przewidywało mniejsze zaangażowanie; użycie wzmacniające obniżyło je i przewidywało większe.

## Częste nieporozumienia

- **„Teoria obciążenia poznawczego mówi, żeby ułatwiać uczenie się.”** Mówi, żeby usunąć obciążenie, które nie służy uczeniu, i chronić to, które służy. [[desirable-difficulties|Pożądane trudności]] są świadomym złamaniem łatwej wersji, a teoria je wspiera.
- **„Jeśli SI obniża obciążenie, poprawia uczenie się.”** Użycie zastępcze obniżyło przeciążenie i obciążenie zewnętrzne oraz przewidywało mniejszy wysiłek nad materiałem, co z kolei przewidywało mniej uporządkowaną wiedzę.
- **„Więcej wskazówek jest zawsze bezpieczniejsze.”** Wskazówki zbędne dla eksperta stają się nowym obciążeniem, i to jest skrzyżowanie, które Yusuf i współpracownicy zaobserwowali z tutorem GenAI.
- **„Obciążenie można odczytać z ankiety satysfakcji.”** To dwie rozdzielne rzeczy: w badaniu symulacyjnym obciążenia spadały przez pięć tygodni, podczas gdy historia zaangażowania interwencji się nie zmieniła, a sam dostęp nie poruszył żadnej miary obciążenia.
- **„Teoria obciążenia poznawczego dotyczy indywidualnej pamięci roboczej, więc nie opisze użycia SI.”** Dobrze opisuje ludzką połowę; para jest otwartym problemem teoretycznym, o czym spierają się ujęcia poznania rozproszonego i rozszerzonego.
