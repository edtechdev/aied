---
title: "Pisanie techniczne i zawodowe (Technical and Professional Writing)"
type: concept
foundations: [ai-literacy]
pedagogy: [scaffolding]
assessment: [ai-feedback-quality, academic-integrity]
discipline: [engineering education, writing education]
level: [higher ed]
audience: [instructors, curriculum designers]
connected_concepts: [writing-education, engineering-education, assessment, feedback, academic-integrity, ai-literacy, scaffolding, prompt-engineering, generative-ai]
connected_articles: [student-chatgpt-engineering-report-2024, uses-misuses-ai-writing-engineering-reports-2024, chatgpt-technical-writing-chemeng-lab-2025, student-adoption-genai-technical-communication-2025, adoption-genai-engineering-education-2025, ai-resilient-communication-udl-2026, genai-writing-framework-technical-comm-2025, dialogic-science-communication-llm-2026, chatgpt-software-documentation-audience-2025]
confidence: high
contributors: [editor]
translation_of: concepts/technical-and-professional-writing
source_updated: "2026-12-12T04:07:28-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
created: "2026-12-12T19:14:11-05:00"
updated: "2026-12-12T19:14:11-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Pisanie techniczne i zawodowe** — pisanie, które praktyk wykonuje w pracy: raporty laboratoryjne, notatki służbowe, wnioski, instrukcje i specyfikacje, oceniane za trafność opisu systemu i [[usability-research|użyteczność]] dla nazwanego odbiorcy. [[generative-ai|Generatywna SI]] pokrywa tę część pracy, która nie potrzebuje żadnego zewnętrznego obiektu — prozę łączącą, strukturę i rejestr — i żadnej tej, która wymaga zweryfikowania zmierzonej wartości albo odczytania przyrządu.

## Pytania do rozważenia

- Gdy raport laboratoryjny czyta się dobrze, ale jego odnośniki są błędne, które części oceny powinny się zmienić?
- Jeśli student potrafi wytworzyć czystą notatkę, ale nie umie wyjaśnić opisanego w niej procesu, co poświadczył kurs?
- Które konwencje gatunkowe w twoim kursie model mógłby spełnić, nie wiedząc niczego, a które wymagają znajomości systemu?
- Czy dopuszczenie SI na kursie technicznym zmienia to, ile studenci piszą, czy tylko to, jak wypolerowane wygląda pisanie?
- Co pracodawca założyłby o absolwencie, którego raporty przez cztery lata były polerowane przez SI?

## Wprowadzenie

Pisanie techniczne i zawodowe to pisanie, które praktyk wykonuje w pracy: raporty laboratoryjne, dokumenty projektowe, notatki służbowe, wnioski, instrukcje, specyfikacje oraz komunikacja naukowa, która przenosi ustalenia do niespecjalistów. Różni się od eseju tym, co czytelnik ma prawo założyć. Esej ocenia się za argument i wyraz; dokument techniczny ocenia się za to, czy jest trafny w opisie systemu, użyteczny dla nazwanego odbiorcy i zgodny z konwencjami, które ten czytelnik już zna.

Ta różnica ma znaczenie dla [[generative-ai|generatywnej SI]], bo model jest mocny dokładnie w tej części pisania technicznego, która nie potrzebuje zewnętrznego obiektu, a słaby w tej, która go potrzebuje. Potrafi wygenerować z promptu prozę łączącą, strukturę sekcji, rejestr i konwencje gatunkowe. Nie potrafi zweryfikować zmierzonej wartości, wymyślić odsyłacza, który się rozwiązuje, ani odczytać przyrządu. Lukę między tymi dwiema zdolnościami mierzą poniższe badania, a jest ona węższa, niż sugeruje entuzjazm, i szersza, niż sugeruje panika.

Dowody z inżynierii i komunikacji zawodowej są tutaj; ogólny przypadek tego, co SI robi z nauczaniem pisania, leży na stronie [[writing-education|edukacji pisania]]; kontekst dyscyplinowy na stronie [[engineering-education|edukacji inżynierskiej]]; pytania o ocenianie, które podnosi, należą do [[assessment|oceniania]] i [[academic-integrity|uczciwości akademickiej]].

## Co pokazują dowody

**Dozwolone narzędzie dało krótsze i czystsze raporty.** [[student-chatgpt-engineering-report-2024|Manteufel i Karimi (2024)]] porównali raporty z termodynamiki z wiosny 2022, zanim ChatGPT istniał, z wiosną 2024, gdy ujawnianie było wymagane, a używanie dozwolone. Późniejszy rocznik oddał 31 raportów na 140 stronach wobec 28 raportów na 169 stronach i 88,389 słów, z mniejszą liczbą spóźnionych oddanych prac, mniejszą liczbą niekompletnych raportów i mniejszą liczbą problemów gramatycznych. Sekcje, które nie potrzebowały zewnętrznego źródła, zostały ocenione na 3.96 lub wyżej w pięciopunktowej skali. Sekcja odnośników dostała 2.65, jedyna poniżej neutralnej, a słownictwo przechyliło się ku „comprehensive”, którego liczba użyć wzrosła z 2 do 76, oraz „crucial”, którego wzrosła z 18 do 93.

**Wykładowcy widzieli styl, a nie widzieli autorstwa.** [[uses-misuses-ai-writing-engineering-reports-2024|Manteufel, Hood, Crom i Karimi (2024)]] opisują wiosenną edycję tego samego kursu z 2023 roku, gdy ChatGPT był dozwolony przy raporcie o energii odnawialnej. Wydział ocenił prozę lepiej niż w semestrach bez SI, z dłuższymi zdaniami i ciaśniejszymi akapitami. Jedynym ich narzędziem diagnostycznym była leksyka: frazy, których żaden student nie powiedziałby na głos. Praca nie podaje liczby zapisanych, liczby raportów ani protokołu oceniania, a jej wynik 3% podobieństwa należy do pracy oddanej wiosną 2022, przed powstaniem narzędzia.

**Opcjonalne użycie podzieliło klasę według jakości promptu, a nie według modelu.** [[chatgpt-technical-writing-chemeng-lab-2025|Das (2025)]] uczynił ChatGPT opcjonalnym przy dwóch raportach laboratoryjnych na 24-osobowym kursie inżynierii chemicznej na ostatnim roku. Trzecia część klasy użyła go przy pierwszym raporcie, a większa część przy drugim, który zawierał model farmakokinetyczny; 8% nie zadeklarowało użycia. Trzy czwarte ocen A trafiło do studentów, którzy pisali bez pomocy, i żaden samodzielny autor nie spadł poniżej B. Różnice szły za konkretnością promptu i rozumieniem dziedziny przez studenta, a nie za modelem: 70% używało darmowego ChatGPT, 15% płatnego planu, a 15% Gemini.

**Przyjęcie wyprzedziło zaufanie.** [[adoption-genai-engineering-education-2025|Ovi, Fierro i Smith (2025)]] dwukrotnie ankietowali całą społeczność studencką Colorado School of Mines: 601 studentów w maju 2023 i 862 we wrześniu 2024. Nigdy-nie-używam spadło z 30.8% do 17.9%, a 45.1% używało narzędzia co tydzień lub codziennie w drugiej fali. Dominujące zastosowania były interpretacyjne, a nie generatywne: wyjaśnianie tematu — 62.3%, zastępowanie wyszukiwania — 55.7%, debugowanie — 48.4%, wobec pisania kodu — 26.5% i tworzenia pierwszej wersji — 20%. Poparcie dla włączenia SI do programu nauczania osiągnęło 91.9%, a 73% wskazało dezinformację jako obawę.

**Wykład zmienił to, jak studenci używali narzędzia, a nie to, czy go używali.** [[student-adoption-genai-technical-communication-2025|Lai i Karrobi (2025)]] śledzili 88 studentów kursu pomiarów laboratoryjnych na Boston University, z lustrzanymi ankietami przed kursem i po nim wokół jednego wykładu i warsztatu o [[prompt-engineering|promptowaniu]]. Jedna piąta nigdy wcześniej nie próbowała narzędzia. Pod koniec blisko 40% deklarowało brak użycia do pisania, ale częste użycie też wzrosło, więc rozkład się spolaryzował. Przetrwały zastosowania powierzchniowe — edycja, 28 wzmianek, i burza mózgów, 27 — podczas gdy używanie wyszukiwarki załamało się z 15 do 3.

**Zadanie, a nie polityka, decydowało o tym, co można delegować.** [[ai-resilient-communication-udl-2026|Cavanaugh (2026)]] zbudowała kurs komunikacji technicznej i zawodowej wokół trzech kroków: ludzkiej wersji przed jakimkolwiek kontaktem z SI, nieedytowanej wersji tego samego zadania napisanej przez SI, a następnie ustrukturyzowanego porównania. Przy zewnętrznym komunikacie prasowym 20% wolało wersję SI, 48% własną, a 32% hybrydę. Przy wewnętrznej notatce do własnego zespołu studenta nikt nie wolał wersji SI, 68% wolało własną, a 32% hybrydę. To samo narzędzie, ten sam kurs i inny werdykt, gdy odbiorca stał się relacyjny.

**Praktycy wyznaczają granicę automatyzacji na osądzie, a nie na typie zadania.** [[genai-writing-framework-technical-comm-2025|Getto, Kelley i Vance (2026)]] zamieniają pytanie w procedurę: zinwentaryzuj zadanie dokumentacyjne, przepuść je przez cztery pytania diagnostyczne, a potem umieść je na granicy między pracą rutynową, którą model może przejąć, a osądem specjalisty, którego nie może. Ich tabele dopasowania dają dokumentacji cztery na sześciopunktowej skali, badaniom pięć, a nauczaniu sześć, co jest osądem praktyków, a nie pomiarem. Wartość ram polega na tym, że czynią granicę jawną, zanim powstanie prompt, a ich ograniczeniem jest to, że nic w pracy nie sprawdza, czy granica się utrzymuje.

**Trenowanie dialogu, a nie monologu, to miejsce, w którym siedzi mierzalny zysk.** [[dialogic-science-communication-llm-2026|Yacobson, Baram-Tsabari i Amir (2026)]] zbudowali kurs komunikacji naukowej wokół modelu odgrywającego rozmówcę, z 37 uczestnikami ćwiczącymi wymiany pytań i odpowiedzi. Oceniany przez ekspertów wynik wzrósł z 0.20 do 0.30 w trzystopniowej skali; relacja interpersonalna wzrosła z 0.18 do 0.33, przyjmowanie perspektywy i słuchanie z 0.09 do 0.25, a treść z 0.42 do 0.49. Integralność i pokora nie drgnęły: z 0.11 do 0.13. To wzorzec, który przewiduje współpracujący partner: wymiary, które chętny rozmówca może nagradzać, poprawiają się, a ten, który wymaga bycia zakwestionowanym, nie.

**Dostosowanie dokumentu do nazwanego czytelnika to rzecz, którą model robi dobrze, a uproszczenie jest ceną.** [[chatgpt-software-documentation-audience-2025|Bala, Sahling, Haase i Mendling (2025)]] przepisali trzy zestawy dokumentacji [[open-source|otwartoźródłowej]] za pomocą ChatGPT-4, raz dla menedżerów, a raz dla programistów, po czym 25 praktyków oceniło wszystkie trzy wersje. Tekst dostosowany do menedżerów oceniono znacznie lepiej dla menedżerów — 4.75 wobec 2.75 dla oryginału Amazona w pięciopunktowym pytaniu — i wyraźnie gorzej dla czytelników technicznych, czego wymagał prompt. Wersje dostosowane do programistów oceniono na poziomie oryginału lub wyżej dla czytelników technicznych w dwóch z trzech dokumentów, więc własne twierdzenie pracy, że dostosowanie dla programistów częściowo się nie udało, nie jest tym, co pokazuje jej tabela. Wskaźniki czytelności w ogóle nie rozróżniają obu dostosowań, a pytań ankiety o błędy rzeczowe nigdy nie zaraportowano.

## Dlaczego gatunek decyduje o tym, co narzędzie może unieść

Czytane razem, te badania umieszczają kompetencję modelu precyzyjnie. Trzyma on konwencje gatunku i tkankę łączącą między twierdzeniami. Nie trzyma obiektu, o którym jest dokument. Dlatego raport z termodynamiki staje się czystszy w sekcjach opisujących metodę, a gorszy w sekcji, która cytuje źródła, i dlatego efekt pojawia się w prozie, której rubryka nadaje największą wagę.

Mechanizmem jest rubryka. [[rubrics|Rubryki]] raportów technicznych nagradzają organizację, klarowność, kompletność i format — cztery rzeczy, które model dostarcza najtaniej. Nagradzają trafność i oparcie na dowodach, których model nie dostarczy i które trudniej ocenić na skalę. Gdy wykładowcy oceniają widoczną warstwę, lepsza widoczna proza czyta się jako lepsza praca, a ocena przestaje poświadczać inżynierię, która za nią stoi. Wynik 2.65 za odnośniki u Manteufela to to, co się dzieje, gdy rubryka faktycznie sięga warstwy, której model nie dotyka.

Wynik Cavanaugh dodaje drugą połowę: delegowalność jest właściwością kryterium sukcesu, a nie narzędzia. Komunikat prasowy ocenia się według konwencji, które model widział tysiące razy, więc wersja SI jest konkurencyjna. Notatkę do własnego zespołu ocenia się za relację i osąd osadzony w sytuacji, więc ta sama wersja już nie jest. Ruch dydaktyczny, który z tego wynika, to pisanie kryteriów relacyjnych albo dowodowych, a nie tylko formalnych, a potem sprawdzanie, czy studenci potrafią rozpoznać, które z ich kryteriów przetrwało delegowanie.

Niepewność leży w konstrukcji dowodów. Sześć z tych dziewięciu badań to przypadki jednego kursu lub jednej organizacji bez grupy kontrolnej, jedno to powtarzany przekrój w jednej instytucji, jedno to ramy bez żadnej ewaluacji, a jedno to eksperyment dokumentacyjny oceniony przez 25 praktyków. Żadne nie podaje zaślepionej oceny jakości raportu między warunkami. Najmocniejsze twierdzenie, które literatura wspiera, dotyczy tego, gdzie lądują zyski i straty, a nie jak wielkie są.

## Implikacje dla praktyki

- **Wykładowcy laboratoriów.** W rubryce raportu ceńcie odnośniki, niepewność i interpretację danych wyżej niż format. To sekcje, których SI nie wypełni, a podniesienie ich wagi przywraca ocenie rolę dowodu.
- **Koordynatorzy kursów.** Wymagajcie ludzkiej wersji przed kontaktem z SI, jak Cavanaugh, i zbierajcie porównanie. Refleksja to miejsce, w którym studenci pokazują, czy potrafią rozpoznać, które decyzje były ich.
- **Kierownicy programów.** Przeaudytujcie, które gatunki wasz program wysyła do przemysłu. Notatki, instrukcje i specyfikacje to te, które czytają pracodawcy, i te, w których wersje SI są najmniej adekwatne.
- **Pracownicy centrów pisania i [[feedback|zespołów informacji zwrotnej]].** Proście o prompt przed wersją roboczą. Konkretność promptu oddzielała silnych od słabych użytkowników w klasie Dasa bardziej niż wybór modelu.

## Gdzie dowody są cienkie

Żadne badanie tutaj nie oceniło jakości raportu w ciemno i żadne nie śledziło studentów w praktyce zawodowej. Ankiety o przyjęciu mierzą to, co studenci mówią, że robią, a nie to, co pokazują ich dokumenty. Literatura o komunikacji zawodowej, która niosłaby stronę retoryczną — teorię odbiorcy, redakcję techniczną, projektowanie instrukcji — jest cytowana w czasopismach dziedziny, ale nie została tu wprowadzona.

## Częste nieporozumienia

**„Jeśli raport czyta się dobrze, student opanował materiał.”** Dowody rozdzielają te dwie rzeczy. Czysta proza w sekcji, która nie potrzebuje dowodów, to najtańsza rzecz, jaką produkuje model.

**„SI nie pomaga w pisaniu technicznym, bo myli fakty.”** Pomaga istotnie w warstwie, która nie niesie faktów, czyli w większości objętości raportu. To jest problem, a nie pocieszenie.

**„Zakazanie narzędzia przywraca dawne dowody.”** Studenci przychodzą, używając go gdzie indziej. Wykonalnym ruchem jest projektowanie kryteriów, których narzędzie nie spełni, i sprawdzanie ich.

**„[[ai-detection|Wykrywanie]] to rozstrzygnie.”** Żadne z tych badań nie znalazło wiarygodnego sygnału poza słownictwem, a jedno odkryło, że nawet ten sygnał potrzebuje punktu odniesienia w postaci własnej mowy studenta.
