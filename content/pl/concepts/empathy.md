---
title: Empatia
type: concept
foundations: [ai-literacy]
pedagogy: [professional-training, experiential-learning, social-emotional-learning]
technology: [affective-computing, affective-tutoring, generative-ai, simulation, sensor-and-gaze-analytics]
ethics: [pedagogical-safety, privacy]
audience: [instructors, medical educators, curriculum designers, researchers]
level: [higher ed, k 12]
confidence: medium
translation_of: concepts/empathy
source_updated: "2026-11-28T17:05:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
connected_concepts: [affective-tutoring, affective-computing, social-emotional-learning, professional-training, simulation, medical-education, nursing-education, sensor-and-gaze-analytics, assessment-validity, self-report-measures, human-ai-collaboration, ai-sycophancy, pedagogical-safety, well-being, arts-and-media-education]
connected_articles: [zwolinski-teaching-empathy-real-virtual-ai-2026, nissan-nursing-empathy-computer-vision-2026, muller-role-prompted-gpt-empathetic-communication-2026, ismail-affective-domain-ai-healthcare-review-2026, lim-ai-wearables-environmental-empathy-2024, shastry-gray-empathy-offloading-2026, ai-empathy-scale-psychometric-evaluation-2026, empathy-coaching-chatbot, wang-teacher-student-centered-agents-physics-2026, akbaba-nursing-ai-experiences-tam-2026, wu-ai-empathetic-communication-learning-2026, carlo-complexities-gaps-risks-simulating-empathy-2026, borg-self-experienced-empathetic-behaviour-patterns-2026, spangenberger-chatting-llm-elicits-affective-cognitive-2026]
created: "2026-12-01T20:02:22-05:00"
updated: "2026-12-01T20:02:22-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Synteza:** Empatia wchodzi do edukacji z trzech kierunków naraz: jako wynik, którego nauczyciele próbują nauczyć, jako konstrukt, który próbują zmierzyć, i jako coś, co systemy SI coraz częściej rzekomo okazują. Dowody są nierówne we wszystkich trzech. Nauczanie empatii działa — odgrywanie ról, VR i dialog z LLM dają wymierne przyrosty przed–po — ale efekt maleje w miarę, jak doświadczenie staje się mniej ucieleśnione, a badania porównawcze mylą modalność z czasem na zadaniu. Pomiar empatii jest trudniejszy niż jej nauczanie: oceny obserwatorów trzymają się razem, podczas gdy [[sensor-and-gaze-analytics|wizyjne wskaźniki zastępcze]] zgadzają się co do kontaktu fizycznego, nie zgadzają się co do kontaktu wzrokowego, a odwracają się przy uśmiechu. SI potrafi ćwiczyć empatyczną rozmowę na skalę, ale najlepiej skontrolowane badanie pokazuje wzrost samoocenianej kompetencji bez sprawdzenia obserwowanego zachowania. A najnowsza obawa biegnie w drugą stronę: przekonanie, że SI może dostarczyć empatię, sprawia, że ludzie są mniej gotowi dostarczać ją sami ([[shastry-gray-empathy-offloading-2026|Shastry i Gray, 2026]]).

## Pytania do rozważenia

- Jeśli odgrywanie ról, VR i chatbot wszystkie podnoszą wyniki empatii, to różnica jest uczeniem się czy czasem na zadaniu?
- Studentka pielęgniarstwa uśmiecha się do pacjenta w bólu: obserwatorzy odczytują niezgodność, detektor uśmiechu odczytuje ciepło. Któremu powinno zaufać ocenianie?
- Większość badań nad treningiem empatii wspieranym przez SI mierzy pewność siebie, a nie obserwowane zachowanie. Jeśli pewność rośnie, a zachowanie nie, to trening zawiódł czy po prostu nie został sprawdzony?
- Kiedy chatbot odpowiada ciepło, studenci deklarują poczucie bycia zrozumianym. Czy to empatia, odgrywanie empatii, czy coś, co ma znaczenie niezależnie od tego, czym jest?
- Jeśli ludzie przerzucają odpowiedzialność empatyczną, gdy tylko uwierzą, że SI potrafi ją udźwignąć, co to oznacza dla programu nauczania, który uczy empatii częściowo przez praktykę z SI?
- Kto powinien decydować, czy empatia jest ocenianym wynikiem — i co dzieje się ze studentami, którzy są trafni, ale nie okazują ciepła?

## Wprowadzenie

Empatia jest zwykle rozkładana na co najmniej dwa komponenty: komponent poznawczy, przyjmowanie perspektywy, oraz komponent afektywny, współodczuwanie czyjegoś uczucia, przy czym niektóre ujęcia dodają komponent motywacyjny, impuls do pomocy. Dystres osobisty — awersyjna reakcja na cudze cierpienie — jest często mierzony obok i zachowuje się inaczej niż reszta. Ma to znaczenie dla edukacji, ponieważ komponenty są nauczalne na różne sposoby i mierzalne z różnym powodzeniem.

SI wchodzi w trzy odrębne punkty, a mieszanie ich to główne źródło zamieszania w literaturze.

1. **SI jako metoda nauczania ludzkiej empatii.** [[simulation|Symulacje]], ucieleśnienie w VR, odgrywanie ról z personami generowanymi przez LLM oraz generatywne obrazy używane po to, by doświadczenie drugiej osoby stało się żywe.
2. **SI jako narzędzie pomiaru.** Widzenie komputerowe oceniające mowę ciała w nagranych symulacjach albo skale, które traktują empatię jako dyspozycję wyrażaną w interakcji z SI.
3. **SI jako empatyczny aktor.** [[conversational-ai|Chatboty]], które odgrywają pacjentów, coachów lub towarzyszy i są projektowane tak, by wydawały się rozumiejące, co rodzi pytanie, czy empatia jest prawdziwa, odegrana, czy jest substytutem kontaktu z człowiekiem.

Pierwsze dwa dotyczą uczących się; trzeci dotyczy systemów. Strona, która je miesza, wytworzy twierdzenia typu „SI poprawia empatię", znaczące trzy różne rzeczy.

[[deskilling|Utrata umiejętności]] sięga także domeny afektywnej, gdy sama empatia zostaje delegowana maszynie.

## Czy empatii można nauczyć?

Bezpośrednie porównanie jest nietypowo czyste w projekcie i nietypowo obciążone w realizacji. [[zwolinski-teaching-empathy-real-virtual-ai-2026|Zwoliński i wsp. (2026)]] losowo przydzielili 64 studentów studiów magisterskich na kursie o dostępności do odgrywania ról w świecie rzeczywistym z wózkami inwalidzkimi, kombinezonami symulującymi starość i symulatorami ciąży; do tego samego sprzętu w laboratorium VR; albo do dialogu budującego personę z ChatGPT-4.0. Wszystkie trzy grupy poprawiły się istotnie na Indeksie Reaktywności Interpersonalnej Davisa. Odgrywanie ról dało przyrost 13,2%, VR 11,6%, a warunek z SI 8,8%. Istotnie między grupami różnił się jedynie Dystres Osobisty.

Kolejność jest intuicyjna, a interpretacja już nie. Trzy warunki trwały około 125, 87 i 42 minut, więc badanie porównuje modalność i dawkę łącznie. Uczciwie jest powiedzieć, że 42-minutowy dialog z [[llm|LLM]] dał mniejszy przyrost niż dwugodzinne ćwiczenie ucieleśnione; nieuczciwie jest powiedzieć, że ucieleśnienie jest warte trzy razy więcej na minutę. Autorzy wprost mówią o tym obciążeniu, a rekomendacja ich własnych studentów — połączyć powtarzalność VR, sensoryczne bogactwo świata rzeczywistego i adaptacyjność LLM — jest rozsądnym odczytaniem dowodów.

Literatura [[medical-education|zawodów zdrowotnych]] dodaje skalę, ale niewiele jasności przyczynowej. [[ismail-affective-domain-ai-healthcare-review-2026|Ismail i Zafira (2026)]] przejrzeli 17 badań nad SI w rozwoju domeny afektywnej i stwierdzili, że interwencje koncentrowały się na treningu komunikacji, wirtualnych pacjentach, refleksyjnej informacji zwrotnej, symulacji przekazywania złych wiadomości i ocenianiu w stylu OSCE. Większość raportowała przyrosty pewności siebie, poczucia własnej skuteczności, refleksyjnego zaangażowania lub postrzeganej umiejętności komunikacji. Dowody na samą empatię, responsywność emocjonalną, autentyczność relacyjną i komunikację niewerbalną pozostały ograniczone. To jest kluczowe ustalenie: dziedzina, która zamierza uczyć empatii, mierzy w większości komfort.

Czwarty nurt ujawnia tę niejednoznaczność wprost: noszone czujniki pobudzenia i obrazy generowane przez SI potrafią uczynić czyjąś sytuację żywą, ale wzrost przewodności skóry jest dowodem pobudzenia, a nie empatii, a badania w tym nurcie często na tym poprzestają ([[lim-ai-wearables-environmental-empathy-2024|Lim i wsp., 2024]]).

## Czy empatię można zmierzyć?

Oceny obserwatorów są najbliższe standardowi odniesienia i zachowują się rozsądnie. U [[nissan-nursing-empathy-computer-vision-2026|Nissana i wsp. (2026)]] dwoje wykładowców oceniło 37 studentów pielęgniarstwa w nagranej symulacji za pomocą 12-pozycyjnego inwentarza (α = 0,91) i skali sześciu gestów (α = 0,93), a oceny gestów korelowały z inwentarzem na poziomie od 0,41 do 0,63.

Algorytmy opowiedziały ciekawszą historię. Detekcja kontaktu fizycznego zgadzała się z czterema miarami obserwatorskimi na poziomie od 0,46 do 0,54. Detekcja kontaktu wzrokowego i map cieplnych nie wykazała istotnego związku z ocenami obserwatorów. A detektor uśmiechu korelował *ujemnie* z trzema miarami obserwatorskimi i z empatią ogólną na poziomie r = −0.322, ponieważ obserwatorzy widzieli studentkę uśmiechającą się do pacjenta w bólu i odczytywali to jako nerwowość lub niezgodność. Sygnał był prawdziwy; interpretacja była odwrócona. To ta sama luka inferencyjna udokumentowana w [[sensor-and-gaze-analytics|analityce czujników i spojrzenia]], w otoczeniu, w którym stawką jest ocena kliniczna.

[[self-report-measures|Skale samoopisowe]] zajmują drugi koniec. Skala Empatii SI do Interakcji z Generatywną SI traktuje empatię jako ludzką dyspozycję wyrażaną podczas korzystania z SI i pyta respondentów o ich własne reakcje poznawcze, afektywne i motywacyjne; jej wstępna struktura czynnikowa nie odtworzyła zamierzonych sześciu wymiarów ([[ai-empathy-scale-psychometric-evaluation-2026|Kang i wsp., 2026]]). Kwestionariusz dyspozycji i obserwacja behawioralna nie są wymienne, a żadne z nich nie zastępuje oceny pacjenta, czy spotkanie wydało się troskliwe.

## Czy SI może ćwiczyć empatię?

Tak, przynajmniej w części dotyczącej ćwiczenia. [[muller-role-prompted-gpt-empathetic-communication-2026|Müller i wsp. (2026)]] dali 162 studentom medycyny jedną rozmowę z GPT-4o spromptowanym do roli w jednym z czterech scenariuszy — wspólne podejmowanie decyzji, wywiad motywujący, konsultacja w sprawie chorób przenoszonych drogą płciową, przekazywanie złych wiadomości — i samoocena kompetencji komunikacyjnych wzrosła z 5,89 do 6,83 na skali 0–10 (d = 0,58) po średnio 13 wymianach. Studenci ocenili [[ai-feedback-quality|informację zwrotną SI]] jako użyteczną na 7,92 z 10, ale adekwatność informacji zwrotnej nie przewidywała przyrostu (r = 0,08). Grupy kontrolnej nie było.

Wzorzec się powtarza: krótkie ćwiczenie o niskiej stawce daje duży przyrost poczucia własnej skuteczności, a mechanizmem jest raczej samo ćwiczenie niż krytyka modelu. To nie powód, by odrzucać narzędzie. Pacjenci standaryzowani są drodzy, rzadcy i trudni do zaplanowania; chatbot nie jest żadnym z tych trzech, a student, który raz przeszedł rozmowę o przekazywaniu złych wiadomości, inaczej wykorzysta sesję z pacjentem standaryzowanym. To powód, by przestać nazywać ten przyrost dowodem kompetencji.

Tam, gdzie empatia jest cechą rozmowy, a nie umiejętnością, dowody dotyczą percepcji. [[wang-teacher-student-centered-agents-physics-2026|Wang i wsp. (2026)]] utrzymali model, platformę i temperaturę na stałym poziomie i zmienili wyłącznie rolę oraz posunięcia konwersacyjne w prompcie, uzyskując dużą różnicę w postrzeganej empatii (21,27 wobec 18,24; r = 0,53). Empatię w tym sensie, w jakim doświadczają jej studenci, można zaprogramować skryptem. Czy skryptowe odgrywanie jej jest dobre edukacyjnie, to osobne pytanie.

## Problem substytucji

Najnowszy nurt pracy pyta, co empatia SI robi z empatią ludzką. W czterech badaniach z 249, 494, 743 i 737 uczestnikami [[shastry-gray-empathy-offloading-2026|Shastry i Gray (2026)]] stwierdzili, że im zdolniejsze ludzie uważają SI w udzielaniu wsparcia emocjonalnego, tym mniej gotowi są udzielać go sami — odciążanie empatii — przy kontroli empatii jako cechy i wcześniejszego korzystania z SI. Gdy źródło wsparcia odbiorcy zostało nazwane, uczestnicy deklarowali, że odciążyliby mniej na SI niż na przyjaciół lub terapeutów, ponieważ niżej oceniali zdolność empatyczną SI. W pomiarze behawioralnym ci sami uczestnicy, którzy deklarowali, że nie odciążą, wybierali mniej słów empatii i więcej słów obojętności.

Dla edukacji to tnie w dwie strony. [[curriculum-design|Program nauczania]], który używa SI do ćwiczenia empatii, może budować umiejętność; kultura kampusu, która kieruje wsparcie emocjonalne do chatbotów, może erodować motywację do jej używania. Oba efekty są zgodne ze sobą, a nic w obecnej literaturze nie mierzy ich razem.

## Konsekwencje dla praktyki
- **Rozdziel trzy pytania.** Gdy ktoś twierdzi, że SI poprawia empatię, zapytaj, czy chodzi o nauczanie ludzi, mierzenie ludzi, czy symulowanie empatii. Dowody są różne dla każdego z nich.
- **Nie przyjmuj [[self-efficacy|poczucia własnej skuteczności]] jako wyniku empatii.** Pewność siebie jest tania i rośnie po niemal każdym ćwiczeniu; obserwacja, pacjenci standaryzowani albo oceny pacjentów to miary, które się liczą.
- **Traktuj oceny wizyjne jako drugiego czytelnika.** Detekcja kontaktu fizycznego jest użyteczna do [[formative-assessment|informacji zwrotnej kształtującej]]; detekcja uśmiechu i kontaktu wzrokowego nie jest — bez kontekstu scenariusza, którego model nie ma.
- **Budżetuj czas, nie tylko modalność.** Badania porównawcze mylą jedno z drugim, a tańsza metoda, która zajmuje ćwierć czasu, może wciąż być lepszym wyborem — tylko nie równoważnym.
- **Uważaj na odciążanie.** Jeśli SI staje się domyślnym kanałem wsparcia emocjonalnego, empatia, której próbujesz nauczyć, może po cichu zostać zlecona na zewnątrz.

## Typowe nieporozumienia

- **„SI potrafi nauczyć empatii."** SI może wspierać ćwiczenie i [[reflection|refleksję]]; najsolidniejszy przegląd znajduje ograniczone dowody na empatię jako wynik, a najlepiej skontrolowane badanie treningowe mierzy samoocenę.
- **„Empatia to ciepły język."** Postrzeganą empatię można wytworzyć samym [[prompt-engineering|projektem promptu]], co jest dowodem o percepcji, a nie o rozumieniu.
- **„Uśmiech znaczy ciepło."** W obciążającym spotkaniu klinicznym obserwatorzy czytają uśmiech jako niezgodność, a detektor akcji mimicznych jako afekt pozytywny. Brakującą zmienną jest kontekst.
- **„Skale samoopisowe mierzą empatię."** Mierzą dyspozycję albo samowiedzę o sobie; nie mierzą zachowania w spotkaniu.
- **„Im bardziej immersyjnie, tym zawsze lepiej."** Metody immersyjne dają większe przyrosty, ale przy kilkukrotnie wyższym koszcie i czasie trwania, a porównania nie wyrównują ekspozycji.
