---
title: Uczenie oparte na przypadkach (Case-Based Learning)
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [problem-based-learning, productive-failure]
technology: [generative-ai, simulation, intelligent-tutoring]
audience: [instructors, learners, researchers]
level: [higher ed]
confidence: high
contributors: [editor]
connected_concepts: [problem-based-learning, productive-failure, inquiry-based-learning, pedagogical-patterns, simulation, professional-training, legal-education, business-education, medical-education, nursing-education, critical-thinking, ai-literacy, hallucination-risk, human-in-the-loop-ai, assessment, higher-ed]
connected_articles: [trewren-ai-perioperative-case-based-learning-2026, higashitsuji-chatgpt-case-creation-nursing-2025, wei-ai-pbl-cbl-medical-dental-meta-analysis-2025, scaffolding-critical-engagement-genai-minority-students, ai-standardized-patient-scaffolding-medical-2026, genai-medical-education-transformation-review-2026, hardie-genai-nursing-scoping-review-2026, lorteau-sarro-ai-legal-education-2025, csaszar-ai-management-education-2026, ethics-education-meta-analysis-moral-outcomes-2026]
translation_of: concepts/case-based-learning
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
created: "2026-12-01T18:09:33-05:00"
updated: "2026-12-10T22:15:25-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Synteza**: Uczenie oparte na przypadkach uczy przez konkretne przypadki: prezentację pacjenta, spór prawny, decyzję biznesową, epizod z lekcji albo parę kontrastujących przykładów. Przypadek dostarcza kontekstu, faktów i niejednoznaczności; wykładowca projektuje pytania i dyskusję, które zamieniają go w uczenie się. Podejście to jest znakomitą [[pedagogy|pedagogiką]] w edukacji prawniczej i [[business-education|edukacji menedżerskiej]], gdzie metoda przypadków i [[socratic-method|pytania sokratejskie]] od dawna organizują salę lekcyjną, oraz w [[medical-education|edukacji zawodów medycznych i zdrowotnych]], gdzie przypadki kliniczne i symulowani pacjenci zapewniają kontrolowaną praktykę. Jego mechanizm uczenia się pokrywa się z [[problem-based-learning|uczeniem opartym na problemach]] i [[productive-failure|produktywną porażką]], ale nie jest tym samym: przypadki to zwykle ograniczone narracje z zaprojektowaną przestrzenią problemową, podczas gdy uczenie oparte na problemach wychodzi od źle ustrukturyzowanego problemu, który studenci badają. Nowe dowody dotyczące SI są obiecujące, ale wąskie. Pięcioprzypadkowe studium wykonalności w okresie okołooperacyjnym wykazało, że ugruntowany [[llm|LLM]] odpowiedział właściwie na 99,3% (543/547) pytań stażystów i nie wygenerował żadnych zmyślonych treści. Studium wykonalności w pielęgniarstwie wykazało, że [[generative-ai|ChatGPT]] skrócił czas tworzenia przypadku ze 106 do 71 minut bez mierzalnej zmiany jakości dyskusji. [[meta-analysis-systematic-review|Metaanaliza]] sześciu randomizowanych badań wykazała, że wspierane przez SI uczenie oparte na problemach i przypadkach poprawiło wiedzę i satysfakcję, ale tylko dwa badania testowały uczenie oparte na przypadkach, a przegląd nigdy nie analizował tych formatów osobno. W literaturze wciąż brakuje badania, które w jednym projekcie izolowałoby jakość przypadku, facylitację dyskusji i wyniki uczenia się.

## Pytania do rozważenia

- Co czyni przypadek przypadkiem, a nie długim zadaniem tekstowym albo opowieścią z dołączonym quizem?
- Czym uczenie oparte na przypadkach różni się od uczenia opartego na problemach i dlaczego ta różnica ma znaczenie dla sposobu wykorzystania SI?
- Które części dyskusji przypadku należy zaplanować z góry, a które zostawić bieżącej ocenie wykładowcy?
- Co trzeba sprawdzić, zanim studenci zobaczą wygenerowany przez SI przypadek? Co trzeba chronić, gdy studenci omawiają przypadek z [[intelligent-tutoring|tutorem SI]]?
- Dlaczego przypadki są tak częste w edukacji prawniczej i menedżerskiej i co te dyscypliny by straciły, gdyby zastąpić je streszczeniami lub symulacjami?
- Jaki dowód pokazałby, że nauczanie oparte na przypadkach działa, a nie że studenci lubili przypadek albo wysoko ocenili dyskusję?

## Wprowadzenie

Przypadek to ograniczony konkret. Daje uczącym się sytuację z aktorami, faktami, ograniczeniami i zwykle z decyzją lub diagnozą do osiągnięcia. Przypadek nie niesie własnej lekcji. Lekcja pochodzi z pytań, które zadaje wykładowca, z porównań, które robią studenci, i z rozumowania, które uzewnętrzniają w dyskusji. Dlatego nauczanie oparte na przypadkach jest praktyką projektową, a nie tylko gatunkiem materiału do czytania.

Termin obejmuje rodzinę technik. **Uczenie oparte na przypadkach** zwykle odnosi się do ustrukturyzowanych przypadków stosowanych po to, by zastosować wiedzę i rozwinąć rozumowanie kliniczne lub zawodowe. **Metoda przypadków** to tradycja prawnicza i menedżerska nauczania przez opinie apelacyjne lub sytuacje kierownicze, często z pytaniami sokratejskimi. **Studia przypadków** mogą oznaczać przypadki dydaktyczne, ale to samo wyrażenie nazywa też [[research-methods-aied|projekt badawczy]]; studium przypadku szkoły nie jest lekcją opartą na przypadkach. **Przypadki kontrastujące** wyostrzają percepcję, prosząc uczących się o porównanie dwóch lub więcej przykładów różniących się cechą, którą wykładowca chce, aby zauważyli. **Dyskusja przypadku** to warstwa facylitacji, która zamienia zapisany przypadek w zbiorowe rozumowanie.

Techniki te pokrywają się z [[problem-based-learning|uczeniem opartym na problemach]], [[inquiry-based-learning|uczeniem przez dociekanie]], [[simulation|symulacją]] i [[productive-failure|produktywną porażką]], a granice w praktyce nie zawsze są czyste. Rozróżnienie, które ma znaczenie, jest funkcjonalne: projekt oparty na przypadkach wychodzi od przypadku wybranego lub napisanego w celu dydaktycznym, a wykładowca używa go, by uczynić widocznym określony sposób rozumowania.

## Co liczy się jako uczenie oparte na przypadkach

Pierwsze rozróżnienie dotyczy uczenia opartego na problemach. PBL wychodzi od źle ustrukturyzowanego problemu i prosi studentów o zidentyfikowanie tego, czego muszą się nauczyć, o zbadanie tego i o powrót z rozwiązaniem. Problem może być przypadkiem, ale cechą definiującą jest dociekanie kierowane przez studenta. Uczenie oparte na przypadkach częściej zaczyna się od przygotowanego przypadku i zdefiniowanego zestawu celów uczenia się; wykładowca może prowadzić analizę, przydzielać role lub używać przypadku do zilustrowania decyzji. PBL i CBL dzielą facylitację i kontekst, ale inaczej rozdzielają kontrolę. Ma to znaczenie dla SI: SI, która generuje przypadek, wspiera projekt CBL, podczas gdy SI, która prowadzi studentów przez otwarty problem, jest bliższa PBL.

Drugie rozróżnienie dotyczy studium przypadku jako metody badawczej. [[qualitative-research|Jakościowe]] studium przypadku to metoda badania ograniczonego systemu. Przypadek dydaktyczny to zaprojektowany artefakt. To samo słowo występuje w obu znaczeniach, a wiele badań używa studium przypadku jako metody badawczej bez nauczania przez przypadki. Strona koncepcyjna musi utrzymywać sens dydaktyczny osobno, bo inaczej liczba dowodów się zawyża.

Trzecie rozróżnienie dotyczy formatów przypadków. Pełny przypadek narracyjny może mieć wiele stron i wymagać istotnego przygotowania. Krótka winieta może zmieścić się w jednych zajęciach lub w ocenianiu. Zestaw przypadków kontrastujących celowo łączy przykłady różniące się docelową cechą. Przypadek symulowany może być interaktywny, z symulowanym pacjentem, [[conversational-ai|chatbotem]] lub [[virtual-and-augmented-reality|środowiskiem wirtualnym]] reagującym na uczącego się. Format zmienia pracę poznawczą: długie przypadki wymagają syntezy i ustalania priorytetów, winiety testują rozpoznawanie, przypadki kontrastujące wspierają rozróżnianie, a symulacje dodają podejmowanie decyzji w czasie rzeczywistym.

## Dlaczego przypadki działają

Przypadki są pomostem od wiedzy abstrakcyjnej do osądu w konkretnej sytuacji. Dają uczącym się kontekst, w którym koncepcje mają konsekwencje, i czynią [[prior-knowledge|wiedzę uprzednią]] widoczną: studenci muszą zauważyć, co przypadek oferuje, co pozostawia niejednoznacznym i które zasady mają zastosowanie. W edukacji zawodowej o to właśnie chodzi. [[legal-education|Edukacja prawnicza]] używa przypadków i dialogu sokratejskiego, by uczyć studentów czytania źródeł prawa, rozróżniania sentencji i rozumowania z precedensu. Edukacja menedżerska używa przypadków do ćwiczenia analizy w warunkach niepewności, często z decyzją, która nie ma jednej poprawnej odpowiedzi. [[professions-education|Edukacja zawodów medycznych]] używa przypadków klinicznych do ćwiczenia diagnozy, postępowania i komunikacji, zanim realni pacjenci są narażeni.

Mechanizm to nie po prostu „przykłady z życia”. Przypadek może być realistyczny i nadal uczyć bardzo niewiele, jeśli dyskusja nigdy nie prosi studentów o rozróżnianie, uzasadnianie lub porównywanie. Silniejsze projekty używają przypadków do stworzenia przestrzeni problemowej przed wyjaśnieniem, co jest łączem z [[productive-failure|produktywną porażką]]: studenci podejmują próbę rozwiązania przypadku, napotykają granice swojego obecnego modelu, a następnie otrzymują nauczanie adresujące lukę. Przypadki kontrastujące wyostrzają to dalej. Gdy dwa przypadki różnią się cechą, która ma znaczenie, uczący się widzą tę cechę, a nie powierzchniową historię. Istniejące badanie trzytygodniowego kursu GenAI dla 78 studentów przygotowawczych z mniejszości etnicznych wykorzystało modelowanie przez [[teacher-role|nauczyciela]] z przypadkami kontrastującymi, by przesunąć studentów od efektywnego kopiowania w stronę krytycznego współtworzenia ([[scaffolding-critical-engagement-genai-minority-students|Wang i in., 2026]]). To projekt porównania przypadków, a nie test uczenia opartego na przypadkach w prawie lub biznesie, ale pokazuje ten mechanizm w realnej klasie.

Przypadki niosą też wymiar społeczny. Dyskusja przypadku czyni rozumowanie publicznym: studenci proponują interpretacje, słyszą alternatywy i rewidują swoje stanowiska. Pytania wykładowcy wykonują pracę, której podręcznik nie potrafi wykonać. Dlatego zastąpienie przypadku streszczeniem lub wykładem może zachować treść, a utracić uczenie się. Dlatego też SI, która odpowiada na pytania przypadku za studenta, może zewrzeć dyskusję nawet wtedy, gdy jej odpowiedzi są trafne. Kontrast formatów ma oparcie poza przypadkami: metaanaliza nauczania etyki wykazała, że wyniki moralne poprawiały się, gdy przekaz opierał się na dyskusji, i nie zmieniały się, gdy był wyłącznie wykładowy ([[ethics-education-meta-analysis-moral-outcomes-2026|Basarkod i in., 2026]]).

## Co zmienia SI

Nowe dowody skupiają się wokół trzech zastosowań: generowania przypadków, dostarczania przypadków i syntezy dowodów.

**Generowanie przypadków.** [[higashitsuji-chatgpt-case-creation-nursing-2025|Higashitsuji, Otsuka i Watanabe (2025)]] porównali ręczne i wspierane przez ChatGPT tworzenie przypadków przez ośmiu wykładowców pielęgniarstwa. Mediana czasu tworzenia spadła ze 106,0 do 71,0 minuty, co jest różnicą istotną statystycznie, podczas gdy postrzegane obciążenie i jakość dyskusji nie wykazały istotnej zmiany. Badanie jest próbą wykonalności z dziewięcioma studentami i zaślepionym nierandomizowanym projektem naprzemiennym, więc wspiera prawdopodobną oszczędność czasu, a nie równoważność. Ważne pytanie projektowe nie brzmi, czy model potrafi wygenerować przypadek. Brzmi, czy wygenerowany przypadek zachowuje rozumowanie kliniczne, które wykładowca zamierzył, i czy ktokolwiek go sprawdza, zanim studenci go użyją.

**Dostarczanie przypadków.** [[trewren-ai-perioperative-case-based-learning-2026|Trewren i współpracownicy (2026)]] zbudowali pięć przypadków okołooperacyjnych, załadowali je do niestandardowej platformy LLM i polecili czterem stażystom anestezjologii przesłuchiwać przypadki tak, jak ocenia się pacjenta. Wśród 547 par pytań i odpowiedzi 99,3% (543/547) uznano za właściwe, a żadnej nie zmyślono; cztery porażki to odmowy podania informacji, które przypadek zawierał. To dowód, że ugruntowany model potrafi utrzymać przypadek w spójności pod naporem pytań. To nie dowód, że stażyści nauczyli się więcej, niż nauczyliby się z konwencjonalnej dyskusji przypadku, a badanie nie porównywało obu warunków.

**Synteza dowodów.** [[wei-ai-pbl-cbl-medical-dental-meta-analysis-2025|Wei i współpracownicy (2025)]] przejrzeli sześć randomizowanych badań kontrolowanych nad wspieranym przez SI PBL i CBL w edukacji medycznej i stomatologicznej. Cztery badania weszły do metaanalizy wiedzy, która wykazała 46% poprawę przy niskiej heterogeniczności; trzy dały zbiorczy wynik satysfakcji 0,7. Rozumowania klinicznego nie można było zsumować, ponieważ badania używały różnych narzędzi. Tylko dwa z sześciu badań testowały CBL, a przegląd nie analizował PBL i CBL osobno. Wynik jest zachęcający dla wspieranych przez SI projektów opartych na przypadkach i problemach, ale nie mówi nam, które cechy przypadku dały zysk.

Otaczające przeglądy dodają kontekst, nie dodając czystego oszacowania CBL. [[hardie-genai-nursing-scoping-review-2026|Hardie i współpracownicy (2026)]] znaleźli uczenie oparte na przypadkach wewnątrz wątku symulacji w przeglądzie zakresu obejmującym 103 badania pielęgniarskie, a nie jako jedną z czterech nazwanych kategorii. [[lorteau-sarro-ai-legal-education-2025|Lorteau i Sarro (2025)]] opisują SI jako uzupełnienie nauczania sokratejskiego i interaktywnych symulacji prawniczych, ale ich przegląd 82 prac nie analizuje metody przypadków jako interwencji. [[csaszar-ai-management-education-2026|Csaszar i współpracownicy (2026)]] wyraźnie nie omawiają nauczania opartego na przypadkach; ich jedyne odniesienia do przypadków są marginalne i zauważają, że niektóre studia przypadków zastąpiono symulacjami biznesowymi. Edukacja menedżerska i prawnicza dostarcza zatem instytucjonalnego uzasadnienia dla przypadków, a nie dowodów wynikowych. Pokrewne projekty przypominające przypadki obejmują [[ai-standardized-patient-scaffolding-medical-2026|symulowanych pacjentów wspieranych przez LLM]] oraz [[genai-medical-education-transformation-review-2026|przegląd edukacji medycznej]], który zalicza uczenie oparte na przypadkach do swoich kategorii zastosowań.

## Projektowanie i facylitacja przypadków z SI

- **Pisz przypadek wokół decyzji lub rozróżnienia.** Przypadek bez wyboru niosącego konsekwencje staje się lekturą. Określ, co studenci powinni zauważyć, zdecydować lub uzasadnić, a następnie zbuduj wokół tego celu fakty i niejednoznaczności.
- **Sprawdzaj wygenerowane przypadki pod kątem zamierzonego rozumowania.** SI potrafi wygenerować płynny szczegół kliniczny lub prawniczy, który jest strukturalnie błędny. Poproś eksperta przedmiotowego o przejrzenie faktów, pominięć i ścieżki rozumowania, zanim przypadek trafi do studentów.
- **Zachowaj niejednoznaczność przypadku.** Wygenerowany przypadek, który rozwiązuje każde napięcie, uczy rozpoznawania, a nie osądu. Utrzymaj niepełną informację i konkurencyjne interpretacje, które czynią dyskusję konieczną.
- **Używaj przypadków kontrastujących, gdy celem jest rozróżnianie.** Zestawiaj przypadki różniące się cechą, którą studenci muszą zauważyć, i proś ich o wyjaśnienie różnicy, a nie tylko o zaklasyfikowanie każdego z osobna.
- **Chroń dyskusję przed podawaniem gotowych odpowiedzi.** Jeśli tutor SI jest dostępny podczas pracy z przypadkiem, ogranicz go do pytań, podpowiedzi lub odgrywania ról. SI, która podaje diagnozę lub wniosek prawny, usuwa pracę poznawczą, którą przypadek ma wywołać.
- **Oceniaj rozumowanie, a nie odtwarzanie treści przypadku.** Proś o uzasadnienie, diagnozę różnicową, porównanie lub notatkę decyzyjną. Quiz z faktów z przypadku można zdać, podczas gdy samo rozumowanie pozostaje nieobecne.
- **Traktuj facylitację prowadzoną przez wykładowcę jako część projektu.** Sekwencja pytań, moment wyjaśnienia i sposób poradzenia sobie z błędnym tropem nie są ozdobnikiem. Decydują o tym, czy przypadek staje się produktywną porażką, czy porażką mylącą.

## Granice i luki w dowodach

Dowody są cienkie w specyficzny sposób. Badanie okołooperacyjne sprawdza, czy ugruntowany model potrafi odpowiadać na pytania dotyczące pięciu przypadków, a nie czy nauczanie oparte na przypadkach poprawia uczenie się. Badanie pielęgniarskie sprawdza czas tworzenia przypadku i jakość dyskusji z dziewięcioma studentami. Metaanaliza zbiera sześć badań, z których tylko dwa testowały CBL, a jej wynik dotyczący wiedzy miesza PBL i CBL. Przeglądy prawnicze i menedżerskie opisują zastosowania i konteksty instytucjonalne; nie izolują efektów metody przypadków. Badanie przypadków kontrastujących jest oceną kursu, a nie kontrolowanym porównaniem formatów przypadków.

Jest też ryzyko koncepcyjne. Przypadek może być zapadający w pamięć, bo jest żywy, a nie dlatego, że wytworzył zrozumienie. Dyskusja może wydawać się produktywna, bo studenci mówili, a nie dlatego, że rozumowali. Dziedzina potrzebuje projektów, które oddzielają przypadek od facylitacji, format od treści przedmiotu, a bezpośrednie zaangażowanie od odroczonego transferu. Do tego czasu uczciwa teza brzmi, że przypadki są ugruntowaną pedagogiką zawodową z prawdopodobnym wsparciem SI, a nie że przypadki wspierane przez SI mają wykazany zysk w uczeniu się.

## Częste nieporozumienia

- **„Uczenie oparte na przypadkach to po prostu uczenie oparte na problemach z opowieścią.”** PBL to dociekanie kierowane przez studenta, wychodzące od źle ustrukturyzowanego problemu. CBL zwykle zaczyna się od przygotowanego przypadku i lepiej zdefiniowanego celu dydaktycznego.
- **„Realistyczny przypadek uczy sam z siebie.”** Realizm dostarcza kontekstu. Uczenie się dostarczają pytania, porównania i zadania uzasadnieniowe.
- **„Przypadki generowane przez SI są gotowe do użycia.”** Wygenerowane przypadki mogą być płynne, prawdopodobne i błędne. Wymagają przeglądu eksperta i sprawdzenia rozumowania, do którego zapraszają.
- **„Jeśli studenci dobrze się bawili na dyskusji, przypadek zadziałał.”** Zaangażowanie to nie transfer. Wynik trzeba mierzyć na zadaniu, którego studenci wcześniej nie potrafili wykonać.
