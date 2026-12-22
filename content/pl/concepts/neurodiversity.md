---
title: Neuroróżnorodność (Neurodiversity)
type: concept
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-guidance-children-under-13, ai-disabled-neurodivergent-learners]
audience: [learners, instructors, instructional designers]
level: [special education, higher ed, k 12]
confidence: high
connected_concepts: [special-education, inclusive-learning, universal-design-for-learning, equity-in-ai-education, differential-effects-across-learner-groups, student-experience, personalized-learning, learning-analytics, generative-ai, cognitive-offloading, student-modeling, executive-function]
connected_articles: [adhd-video-segmentation-computing-education, ai-learning-tools-engineering-education-needs, angelier-ai-detection-pitfalls-inclusive-assessment-2026, assistive-tech-neurodivergent-higher-ed-review-2026, dabaghi-ai-dyslexia-education-review-2026, deep-adhd-ai-cognitive-emotional-ethical-2026, genai-minoritized-knowledges-disability, genai-reliance-executive-functioning-2026, gibson-neuro-inclusive-edtech-scoping-2026, neurodivergent-computing-students, seung-basham-cognitive-offloading-swld-2026, tactile-statistical-graphs-accessibility, tanji-genai-japanese-students-neurodevelopmental-2026, zhang-ai-students-disabilities-meta-analysis-2024, le-cunff-neurodivergent-students-genai-higher-ed-2027, jin-neurodivergent-teachers-llm-robot-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, syharat-supplement-not-substitute-relational-experiences-2026, zhu-metaplan-genai-metacognitive-adhd-2026]
translation_of: concepts/neurodiversity
source_updated: "2026-12-08T14:58:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T23:12:11-05:00"
updated: "2026-12-10T21:34:20-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Neuroróżnorodność** — ujęcie, według którego różnice neurologiczne, takie jak autyzm, ADHD, dysleksja i dyspraksja, są naturalnymi odmianami [[cognitive-psychology|ludzkiego poznania]], a nie deficytami, które należy korygować. W edukacji podejście afirmujące neuroróżnorodność projektuje środowiska uczenia się, które uwzględniają te różnice i wykorzystują je, zamiast wymuszać dostosowanie się do jednej normy poznawczej.

## Pytania do rozważenia

- Neuroróżnorodność to pogląd, że różnice neurologiczne są naturalnymi odmianami, a nie deficytami do naprawienia. Jak ta zmiana ujęcia zmienia to, jak powinno wyglądać „pomaganie” uczniowi z autyzmem, ADHD lub dysleksją w Twojej własnej placówce?
- Rozważ narzędzie generatywnej SI, które tworzy długie odpowiedzi oparte na tekście. Którym uczniom neuroróżnorodnym może ono pomóc, a którym może zaszkodzić — i czy potrafisz wskazać decyzje projektowe, które przechyliłyby szalę w jedną lub drugą stronę?
- SI, która zmniejsza [[cognitive-offloading|obciążenie poznawcze]], może wspierać uczniów zmagających się z funkcjami wykonawczymi lub oczekiwaniami społecznymi, ale SI zachęcająca do zależności może ich osłabiać. Gdzie wyznaczasz granicę między wsparciem a nadmiernym poleganiem w przypadku konkretnego ucznia?
- Narzędzia SI zakładające dominujący styl komunikacji mogą odtwarzać luki równościowe. Czy przypominasz sobie sytuację, w której narzędzie lub klasa „pasujące do wszystkich” zakładały, że wszyscy uczą się tak samo — i co wtedy przeoczono?
- Jak typ neurologiczny ucznia może zmieniać sposób interpretacji jego sygnałów behawioralnych w analityce uczenia się? Jakie ryzyko powstaje, gdy SI odczytuje [[student-engagement|zaangażowanie]] lub trudność, nie wiedząc, jak działa konkretny mózg?
- Najsilniejsze dowody dotyczą ogólnej zmiany projektowej, która pomogła wszystkim i zniwelowała lukę, a nie narzędzia zbudowanego pod jedną diagnozę. Dlaczego zmiany uniwersalne mogą wypadać lepiej niż te warunkowane diagnozą — i co to oznacza dla sposobu wydatkowania ograniczonego budżetu na dostępność?

## Wprowadzenie

Paradygmat neuroróżnorodności przesuwa cel [[special-education|kształcenia specjalnego]] i pracy nad [[accessibility|dostępnością]] z „naprawiania ucznia” na „dostosowanie środowiska”. Pokrywa się z [[universal-design-for-learning|uniwersalnym projektowaniem uczenia się]] i [[inclusive-learning|uczeniem włączającym]], ale kładzie nacisk na afirmowanie tożsamości i projektowanie oparte na mocnych stronach, a nie na dostosowanie rozumiane jako kompensacja.

W erze SI to ujęcie staje się testem projektowym, a nie hasłem. [[generative-ai|Generatywna SI]] oferuje realną obietnicę dla uczniów neuroróżnorodnych — alternatywne sposoby zaangażowania, reprezentacji i ekspresji, wsparcie funkcji wykonawczych oraz mniejsze obciążenie zbędne — i realne ryzyko, ponieważ narzędzia, które zakładają dominujący styl komunikacji, uzależniają wsparcie od formalnej diagnozy lub zachęcają do zależności, mogą szkodzić dokładnie tym uczniom, którym deklarują służyć. Dowody są zmapowane kategoria po kategorii, wraz z miejscami, w których się kończą.

## Co obejmują badania

Dwa przeglądy wyznaczają kształt tej dziedziny i oba opisują rozdrobnienie, a nie konsolidację.

[[assistive-tech-neurodivergent-higher-ed-review-2026|Przegląd zakresu PRISMA-ScR (Rempel et al., 2026)]] objął pięć baz danych i dekadę publikacji (2015–2025), przesiewając 766 rekordów do 40 badań empirycznych nad cyfrowymi technologiami wspomagającymi dla studentów neuroróżnorodnych w [[higher-ed|szkolnictwie wyższym]]. Dziedzina przegrupowała się wokół [[generative-ai|generatywnej SI]] — 15 z 40 badań — a formaty immersyjne są drugie, z 11 badaniami. Jej główna krytyka jest krytyką projektową: indywidualne dostosowania i narzędzia wyspecjalizowane pod typ neurologiczny, zorganizowane wokół formalnej diagnozy, nie obejmują różnic funkcjonalnych przecinających typy neurologiczne, dlatego autorzy zalecają uniwersalne projektowanie i rozwój partycypacyjny. Zauważają też, że najbardziej immersyjne narzędzia są najmniej skalowalne.
- **Klasy wczesnoszkolne pokazują tę samą koncentrację.** Przegląd zakresu technologii edukacyjnych dla neuroinkluzywnych klas wczesnoszkolnych (przesiew 3,340 rekordów, 93 badania) wykazał koncentrację dowodów na uczniach autystycznych oraz na zindywidualizowanym wsparciu akademickim i poznawczym, przy pominiętych wynikach społecznych, komunikacyjnych i związanych z interakcjami z rówieśnikami; wartość edukacyjną walidowali głównie badacze, a nie użytkownicy w klasie ([[gibson-neuro-inclusive-edtech-scoping-2026|Gibson, Tervola i Goodacre (2026)]]).

[[dabaghi-ai-dyslexia-education-review-2026|Interdyscyplinarny przegląd SI w dysleksji (Dabaghi, D'Urso i Sciarrone, 2026)]] obejmuje lata 2018–2024 i 72 badania; autorzy stwierdzają, że SI wykorzystuje się do wykrywania, wsparcia asystującego i [[personalized-learning|personalizacji]], przy czym te nurty rozwijają się równolegle, a nie we wzajemnej integracji, a dziedziną kieruje raczej możliwość technologiczna niż skonsolidowana teoria edukacyjna. Badania nad wykrywaniem ([[sensor-and-gaze-analytics|EEG]], okulografia, modele [[machine-learning|uczenia maszynowego]]) wykazują obiecujący potencjał diagnostyczny dla wczesnej interwencji, ale często wymagają specjalistycznego sprzętu i kontrolowanych warunków, co ogranicza ich użycie w zwykłych klasach. To jest ów praktyczny test, którego cały ten nurt wciąż nie zdaje: wsparcie musi być wbudowane w kurs, na który uczeń faktycznie uczęszcza.

Jedno badanie pierwotne przygląda się samemu użytkowaniu, a nie ankietuje je po fakcie. [[le-cunff-neurodivergent-students-genai-higher-ed-2027|Le Cunff, Dommett i Compton (2027)]] poprosili 24 studentów, 12 neuroróżnorodnych i 12 neurotypowych, o streszczenie źródeł w Microsoft Copilot i opowiedzenie na głos odtworzenia własnej sesji. Obie grupy streszczały, podawały źródła, parafrazowały i sprawdzały; różniły się powody. Uczestnicy neuroróżnorodni nazywali swoje potrzeby przetwarzania, używali narzędzia, by oszczędzać energię i zarządzać wymaganiami funkcji wykonawczych, opisywali je jako rusztowanie pracy akademickiej, a niektórzy uczłowieczali interakcję, podczas gdy relacje neurotypowe opierały się na szybkości i wygodzie.

## Autyzm i ADHD w klasie

[[neurodivergent-computing-students|Badanie ankietowe 24 studentów informatyki neuroróżnorodnych (autystycznych i/lub z ADHD) oraz 20 rówieśników neurotypowych]], uzupełnione czterema pogłębionymi wywiadami, wykazało znaczący dyskomfort związany z zadaniami pozbawionymi jasnej struktury lub niosącymi niejednoznaczne oczekiwania — a te same struktury, które odpowiadają neurotypowym uczniom w kooperacyjnym [[active-learning|uczeniu się aktywnym]], mogą wykluczać rówieśników neuroróżnorodnych. Autorzy przedstawiają wynik jako wstępny i jako jedno z pierwszych badań, które stawiają głosy osób neuroróżnorodnych w centrum [[cs-education|edukacji informatycznej]], co jest zarazem miarą tego, jak mało jest dowodów.

[[adhd-video-segmentation-computing-education|Badanie nad segmentacją wideo (Pimenova, Begel i współpracownicy, 2026)]] to najsilniejszy pojedynczy wynik w tych dowodach. Potraktowanie [[video-education|filmów instruktażowych]] jako problemu przetwarzania post hoc — podział na fragmenty z pojedynczą instrukcją i stałymi pauzami, by zmniejszyć obciążenie zbędne — poprawiło wyniki wszystkich uczestników w schemacie wewnątrzosobowym (17 osób z ADHD, 10 bez ADHD), a błędy i wahania uczestników z ADHD spadły do poziomu ich rówieśników bez ADHD. Zmiana wyrównująca, która nie wymaga diagnozy, ujawnienia ani odrębnego narzędzia, jest najczystszym dostępnym dowodem na [[universal-design-for-learning|uniwersalne projektowanie uczenia się]] poprzez automatyczną transformację treści.

## Specyficzne trudności w uczeniu się, dysleksja i odciążanie poznawcze

[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]] połączyli 29 (quasi)eksperymentalnych badań nad interwencjami opartymi na SI dla uczniów z niepełnosprawnościami i stwierdzili średni dodatni efekt ogólny (g Hedgesa = 0.588, 95% CI [0.349, 0.826]) na podstawie 239 wielkości efektów z 41 niezależnych prób. Dwa szczegóły znaczą więcej niż nagłówek. Pierwszy: efekt różni się w zależności od kategorii niepełnosprawności — uczniowie ze specyficznymi trudnościami w uczeniu się, niepełnosprawnością intelektualną i rozwojową lub osoby głuche wykazali większy efekt (g = 0.952) niż uczniowie z zaburzeniami ze spektrum autyzmu (g = 0.368), choć autorzy podają tę różnicę jako nieistotną statystycznie. Drugi: obciążenie publikacyjne — test Eggera był istotny (β = 2.837, p < .001), a procedura trim-and-fill obniżyła połączone oszacowanie do g = 0.2694, wciąż dodatnie. „Uczniowie neuroróżnorodni” to nie jedna populacja, a połączony efekt w kategoriach nie jest obietnicą dla żadnej z nich.

Strona ryzyka ma własną literaturę. [[seung-basham-cognitive-offloading-swld-2026|Seung i Basham (2026)]] przekonują, że generatywna SI zmieniła odciążanie poznawcze z peryferyjnej pomocy w nauce w delegowanie wyższych procesów poznawczych, co ma szczególnie doniosłe konsekwencje dla uczniów z trudnościami w uczeniu się — uczniów najczęściej otrzymujących skrót i najmniej przez niego obsłużonych, jeśli delegowany proces był celem zadania.

## Funkcje wykonawcze i poleganie

[[genai-reliance-executive-functioning-2026|Klarin, Hoff i Daukantaitė (2026)]] definiują poleganie wąsko — preferowanie generatywnej SI ponad własny wysiłek lub wsparcie [[teacher-role|nauczyciela]], plus trudność z rozpoczęciem nauki bez niej — i testują je w dwóch szwedzkich próbach środowiskowych nastolatków (849 uczniów szkoły podstawowej, n analityczne = 735, oraz 898 uczniów szkoły ponadpodstawowej, n analityczne = 839). Trudności w funkcjach wykonawczych wiodły przez [[technology-acceptance-model|postrzeganą użyteczność]] i nawykowe używanie do polegania w obu próbach, z małymi efektami pośrednimi (β = .10, 95% CI [.06, .14] w próbie szkoły podstawowej; β = .08, 95% CI [.04, .12] w próbie szkoły ponadpodstawowej). Praktyczny odczyt: uczniowie, którzy najbardziej potrzebują wsparcia w inicjowaniu pracy, to ci, dla których wygodne narzędzie najłatwiej staje się domyślną trasą, a nie jedną z opcji — a wielkości efektów są tu wystarczająco małe, by była to kwestia projektowa, nie diagnoza.

## Ostrzeżenia projektowe

- **Wsparcie warunkowane diagnozą wyklucza uczniów, których nie nazywa.** Krytyka z [[meta-analysis-systematic-review|przeglądu zakresu]] stosuje się wprost do sposobu wdrażania funkcji SI: jeśli funkcję odblokowuje pismo o dostosowaniu, uczniowie z różnicami funkcjonalnymi, ale bez diagnozy, nigdy jej nie zobaczą.
- **Procesy oparte na detektorach mogą zniechęcać do legalnego korzystania z dostosowań.** Tam, gdzie technologia językowa działa jako skuteczne dostosowanie dla ucznia neuroróżnorodnego, całkowity zakaz albo proces oparty na detektorach, który zniechęca do jej legalnego użycia, rodzi wątpliwości równościowe — unieważniona sprawa o naruszenie zasad, którą dokumentuje literatura o [[ai-detection|wykrywaniu]], dotyczyła studenta w programie wsparcia dla osób w spektrum autyzmu ([[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier (2026)]]).
- **Narzędzia mogą wykluczać epistemicznie, nie tylko słabo działać.** [[genai-minoritized-knowledges-disability|Tali-Otmani (2026)]] przekonuje, że anglocentryczne, zachodniocentryczne dane treningowe marginalizują niehegemoniczne sposoby poznania, i stawia sytuację uczniów z niepełnosprawnościami w centrum tej krytyki — to ostrzeżenie, że „włączająca” SI wciąż może kodować to, czyja wiedza się liczy.
- **Sygnały behawioralne odczytują systemy, które nie znają ucznia.** Interpretacja [[student-engagement|zaangażowania]], trudności lub uwagi w [[learning-analytics|analityce uczenia się]] i [[student-modeling|modelowaniu ucznia]] zakłada normatywny wzorzec reakcji; dowody dotyczące rzetelności tego założenia omawia strona [[differential-effects-across-learner-groups|Zróżnicowane efekty w grupach uczniów]].
- **Zależność jest wynikiem projektu, nie porażką ucznia.** Biorąc pod uwagę opisany wyżej mechanizm polegania, pytaniem, które trzeba zadać każdej funkcji SI, jest to, czy zastępuje ona wyższy proces, dla którego zadanie istnieje — co Seung i Basham podnoszą w kontekście trudności w uczeniu się.

## Gdzie dowody są cienkie

- **Niemal wszystko tutaj opiera się na jednej grupie.** Metaanaliza niepełnosprawności nie ma grupy porównawczej neurotypowej, więc ustala, że interwencje pomogły, a nie że pomogły tej grupie inaczej.
- **Próby są małe.** Dwudziestu czterech studentów i cztery wywiady w badaniu informatycznym; 17 i 10 w badaniu wideo nad ADHD; 72 badania w przeglądzie dysleksji, w którym nurty wciąż pozostają niesprzężone.
- **Granice kategorii różnią się między badaniami,** więc porównywanie „tego samego” typu neurologicznego między badaniami jest ograniczone — a różnice międzykategoryjne w metaanalizie podano jako nieistotne.
- **Sami recenzenci dziedziny opisują ją jako napędzaną technologią,** co znaczy, że dowody interwencyjne są cienkie dokładnie tam, gdzie wskazówki projektowe są najmocniejsze.

- **Istnieje już badanie porównawcze dotyczące korzystania z generatywnej SI.** [[tanji-genai-japanese-students-neurodevelopmental-2026|Tanji et al. (2026)]] przebadali 477 japońskich studentów uniwersytetów i studiów magisterskich z zaburzeniami neurorozwojowymi i bez nich i nie stwierdzili istotnej różnicy między grupami w tygodniowym użyciu, samoocenie umiejętności, postrzeganych korzyściach ani potrzebach wsparcia. Jedynie interakcje głosowe i obrazowe wypadły nieco wyżej w grupie z zaburzeniami neurorozwojowymi, więc opisana wyżej luka jednej grupy ma teraz jedno bezpośrednie porównanie.

**Postawa nauczycielska może być celem projektu.** Niewielkie badanie użytkowników z 21 młodymi dorosłymi, w tym 10 z niepełnosprawnością intelektualną i rozwojową, wykazało, że uczestnicy neuroróżnorodni traktowali robota napędzanego LLM jako partnera, którego można uczyć, dając mu więcej informacji zwrotnej i więcej wskazówek środowiskowych niż uczestnicy neurotypowi ([[jin-neurodivergent-teachers-llm-robot-2026|Jin i in., 2026]]). Badanie odbywało się w makiecie domu, a nie w klasie, ale sugeruje, że sprawczość, a nie tylko wsparcie zadaniowe, należy do briefu projektowego dla uczniów neuroróżnorodnych.

## Powiązania

Neuroróżnorodność łączy się z [[special-education|kształceniem specjalnym]], [[inclusive-learning|uczeniem włączającym]], [[universal-design-for-learning|uniwersalnym projektowaniem uczenia się]] i [[equity-in-ai-education|równością]]. Wpływa zarówno na to, jak SI jest wdrażana w [[student-experience|doświadczeniu studenta]], jak i na to, jak projektuje się ocenianie i programy alfabetyzacji, by były sprawiedliwe wobec zmienności poznawczej. O tym, jak te ustalenia plasują się obok innych grup uczniów — językowych, płciowych, społeczno-ekonomicznych i geograficznych — mówi strona [[differential-effects-across-learner-groups|Zróżnicowane efekty w grupach uczniów]].

Przegląd 28 badań nad SI dla studentów z ADHD [[deep-adhd-ai-cognitive-emotional-ethical-2026|Deep, Ghosh i Natoli]] porządkuje dowody na wsparcie, predykcję i etykę. Predykcja jest tu najcieńsza: model pupilometryczny osiągnął AUROC 0.856, a klasyfikator SVM osiągnął dokładność od 66.1 do 68.8 procent, poniżej użyteczności klinicznej. Kompromis w funkcjach wykonawczych jest etycznym rdzeniem — narzędzie, które kompensuje wymaganie, może zarazem wchłonąć praktykę, która zbudowałaby tę zdolność ([[executive-function|funkcje wykonawcze]]).

## Częste nieporozumienia

- **„Badania nad neuroróżnorodnością to niszowy zakątek [[ai-education|AIED]].”** Dziedzina **przegrupowała się wokół [[generative-ai|generatywnej SI]] — 15 z 40 badań** — a formaty immersyjne są drugie, z 11. Literatura podążała za technologią, zamiast kumulować się wokół stabilnych pytań.
- **„Więcej SI w dysleksji oznacza lepsze wsparcie.”** [[dabaghi-ai-dyslexia-education-review-2026|Interdyscyplinarny przegląd SI w dysleksji (Dabaghi, D'Urso i Sciarrone, 2026)]] obejmuje **72 badania z lat 2018-2024** i stwierdza, że SI stosuje się do bardzo szerokiego wachlarza celów. Szerokość zastosowań nie jest dowodem skuteczności żadnego z nich.
- **„Dostosowania to właściwa rama dla uczniów neuroróżnorodnych.”** [[neurodivergent-computing-students|Badanie 24 studentów informatyki neuroróżnorodnych i 20 rówieśników neurotypowych]] z czterema pogłębionymi wywiadami wykazało potrzeby, które są **ogólnymi wymaganiami projektowymi** — uporządkowane zadania, małe, stałe zespoły, wyraźne role — a nie indywidualnymi korektami przyznawanymi po diagnozie.
