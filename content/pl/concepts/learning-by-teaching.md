---
title: Uczenie się przez nauczanie (Learning by Teaching)
type: concept
pedagogy: [active-learning, learning-by-teaching, scaffolding, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
assessment: [feedback]
discipline: [cs education]
confidence: high
translation_of: concepts/learning-by-teaching
source_updated: "2026-12-08T14:58:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, generative-ai, active-learning, constructivist, scaffolding, self-regulated-learning, metacognition, desirable-difficulties, cognitive-offloading, cs-education, collaborative-learning, intelligent-tutoring, pedagogical-agent, pedagogy]
connected_articles: [chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, prompting-teachability-novice-personas-lbt-2026, socrates-students-instructors-llms-lbt-2025, teaching-ai-vocabulary-lbt-llms-2026, knowloop-confusion-to-consolidation-2026, simulating-novice-students-machine-unlearning-2026, simulating-students-java-programming-errors-llms, knowledge-building-tutor-learning-2026, jin-neurodivergent-teachers-llm-robot-2026]
contributors: [editor]
created: "2026-12-01T21:47:15-05:00"
updated: "2026-12-10T22:17:58-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Uczenie się przez nauczanie (LbT)** — rama dydaktyczna zakorzeniona w efekcie podopiecznego, w której uczniowie pogłębiają zrozumienie, wyjaśniając materiał rówieśnikowi, podopiecznemu lub agentowi. Dziesięciolecia badań nad LbT i tutoringiem rówieśniczym pokazują, że wyjaśnianie pojęć, przewidywanie nieporozumień i odpowiadanie na pytania utrwalają zrozumienie i wspierają transfer. W erze SI **agenci nauczalni** — a coraz częściej **duże modele językowe (LLM-y) skonfigurowane jako początkujący podopieczni** — urzeczywistniają LbT na szeroką skalę, stawiając uczniów w roli instruktorów, którzy muszą wyjaśniać, poprawiać i wypełniać luki.

## Pytania do rozważenia

- Przypomnij sobie moment, w którym naprawdę coś zrozumiałeś dopiero po wyjaśnieniu tego komuś innemu. Co działo się wtedy w twoim umyśle — i jak sądzisz, dlaczego nauczanie daje głębsze zrozumienie niż samo uczenie się w pojedynkę?
- Często uważa się, że nauczanie jest dla ekspertów, a początkujący nie mają nic do zaoferowania. Tymczasem „uczenie się przez nauczanie" opiera się na przeciwnej przesłance: przygotowanie do nauczania zmusza cię do uporządkowania wiedzy i odnalezienia własnych luk. Jak to przestawia odpowiedź na pytanie, kto czerpie korzyści z nauczania?
- „Agenci nauczalni" to oprogramowanie, którego uczniowie uczą w ramach uczenia się. Z LLM-em możesz skonfigurować chatbota jako omylnego, początkującego podopiecznego, który zadaje pytania i popełnia błędy. Co musiałbyś zaprojektować w takim podopiecznym, żeby rzeczywiście poprawiał uczenie się, a nie tylko prowadził rozmowę?
- Jednym z wyzwań jest „inżynieria omylności": modele SI są trenowane tak, by udzielać eksperckich, płynnych odpowiedzi, co jest przeciwieństwem zmagającego się początkującego, którego chce paradygmat uczenia się przez nauczanie. Dlaczego podopieczny popełniający błędy może być skuteczniejszy dla uczenia się niż taki, który odpowiada poprawnie?
- Oparty na ChatGPT agent nauczalny poprawił uczenie się, ale jego skłonność do generowania poprawnego kodu ograniczała ćwiczenie poprawiania błędów. Jak narzędzie, które zawsze podaje prawidłową odpowiedź, może w istocie poszkodować uczącego się, który musi ćwiczyć dostrzeganie i naprawianie błędów?
- Gdybyś miał zaprojektować aktywność uczenia się przez nauczanie dla własnej klasy, co sprawiłoby, że zadanie nauczania byłoby *doniosłe* na tyle, by uczniowie włożyli w nie prawdziwy wysiłek, zamiast kopiować i wklejać odpowiedź?

## Wprowadzenie

Uczenie się przez nauczanie to ustalenie, zwykle wywodzone z efektu podopiecznego, że przygotowanie do nauczania — i faktyczne wyjaśnianie drugiej osobie lub agentowi nauczalnemu — daje głębsze przetwarzanie niż uczenie się w pojedynkę. Wymagania nauczania zmuszają uczących się do porządkowania wiedzy, przewidywania [[misconceptions|nieporozumień]] i generowania wyjaśnień, co wydobywa luki we własnym zrozumieniu i wzmacnia [[metacognition|metapoznanie]]. SI wchodzi w tę ideę z dwóch stron: [[intelligent-tutoring|systemy tutoringu]] i agenci nauczalni mogą odgrywać rolę ucznia, a rosnąca literatura pyta, co dzieje się z uczeniem się, gdy to maszyna, a nie uczeń, dostarcza wyjaśnienia ([[generative-ai|generatywna SI]], [[cs-education|edukacja informatyczna]]).

## Efekt podopiecznego

Uczenie się przez nauczanie opiera się na ustaleniu, że przygotowanie do nauczania i faktyczne wyjaśnianie drugiej osobie daje głębsze przetwarzanie niż uczenie się w pojedynkę. Wymagania nauczania — artykułowanie idei, przewidywanie nieporozumień i odpowiadanie na pytania — zmuszają uczących się do porządkowania wiedzy, identyfikowania luk we własnym zrozumieniu i generowania wyjaśnień, które wspierają zapamiętywanie i transfer. Korzyści są najbardziej widoczne w kontekstach [[collaborative-learning|uczenia się we współpracy]] oraz w dobrze ustrukturyzowanych dziedzinach, które wspierają agentów nauczalnych (np. Betty's Brain). Efekt podopiecznego nazywa mechanizm: uczniowie wkładają więcej wysiłku i refleksji, gdy czują się odpowiedzialni za nauczenie czegoś, dzięki czemu wyjaśniają [[misconceptions|błędne przekonania]] i wypełniają luki poprzez wyjaśnianie i [[metacognition|metapoznanie]].

## Agenci nauczalni: od systemów regułowych do konwersacyjnych

**Agenci nauczalni** to systemy oprogramowania, przez które urzeczywistnia się uczenie się przez nauczanie — uczeń uczy system w ramach uczenia się. Tradycyjni agenci nauczalni opierali się na regułach lub wyszukiwaniu i reagowali tylko na ograniczony zestaw poleceń; ich kluczowym ograniczeniem była niezdolność do prowadzenia dialogu w języku naturalnym. [[llm|Duże modele językowe]] to zmieniają: mogą elastycznie przyjmować role poprzez [[prompt-engineering|promptowanie]] — w tym rolę „podopiecznego", który zadaje pytania lub popełnia błędy — i prowadzić otwarty dialog, umożliwiając LbT w dziedzinach mniej ustrukturyzowanych (pisanie, słownictwo), niż było to wcześniej możliwe.

Dowody pozwalają prześledzić tę zmianę do **konwersacyjnych agentów nauczalnych opartych na LLM-ach**:

- **ChatGPT jako agent nauczalny** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen i in.]]) wspiera LbT w programowaniu, poprawiając przyrosty wiedzy, umiejętności programistyczne i [[self-regulated-learning|samoregulowane uczenie się]] — choć jego skłonność do generowania poprawnego kodu ogranicza ćwiczenie poprawiania błędów.
- **Explique na skalę** ([[explique-teachable-agent-algorithms-546-students-2026|Wang i in.]]) wdrożył agenta nauczalnego SI (Algorithm Apprentice) wśród 546 studentów przez 11-tygodniowy semestr i stwierdził, że dialog zorientowany na wyjaśnianie przewiduje mniej błędnych zgłoszeń quizowych, a ponowne wykorzystanie treści zewnętrznych — więcej.
- **Nauczanie słownictwa** ([[teaching-ai-vocabulary-lbt-llms-2026|Uchida i in.]]) wykorzystało LLM jako ucznia do generowania dynamicznych pytań, poprawiając zapamiętywanie po 3 i 7 dniach.

## Inżynieria omylności: LLM-y jako początkujący podopieczni

Kluczowym wyzwaniem projektowym dla agentów nauczalnych opartych na LLM-ach jest to, że LLM-y są domyślnie trenowane do udzielania eksperckich, płynnych odpowiedzi — przeciwieństwa omylnego początkującego, którego chce paradygmat LbT. Uczynienie z LLM-a dobrego podopiecznego wymaga **inżynierii omylności**:

- **Generowane błędy mogą uchodzić za autentyczne.** W zaślepionym badaniu adnotacyjnym eksperci błędnie zaklasyfikowali 164 z 196 (83,7%) zgłoszeń w Javie wygenerowanych przez LLM jako napisane przez człowieka, więc podopieczny może dostarczać realistycznych błędów do debugowania, a nie tylko poprawnego kodu ([[simulating-students-java-programming-errors-llms|Keramati i in. (2026)]]).

- **[[prompting-teachability-novice-personas-lbt-2026|Promptowanie na rzecz nauczalności]]** (Miller i Bosch) wykazało, że prompty oparte na ograniczeniach, które wprost wymuszają generowanie błędów (np. „odpowiedz błędnie" lub „popełnij 2–3 błędy"), wywołują zachowanie przypominające początkującego znacznie pewniej niż prompty oparte na personie, błędnym przekonaniu lub niepewności.
- **[[socrates-students-instructors-llms-lbt-2025|Zaprojektowane luki w wiedzy]]** (Yang i in.) konstruują problemy, których LLM nie potrafi rozwiązać bez wiedzy, którą posiada tylko uczeń, czyniąc nauczanie koniecznością i przeciwdziałając biernemu nadmiernemu poleganiu typowemu dla korzystania z LLM-a jako tutora.
- **Ograniczenia podopiecznego w Explique** (Wang i in.) instruują podopiecznego, by (a) pozostał początkującym, (b) nieustannie prosił o doprecyzowanie, aż wyjaśnienie ucznia będzie trafne, i (c) nigdy nie ujawniał docelowego wyjaśnienia — oraz by *opierał się* uczniom, którzy próbują odwrócić role i sprawić, że to podopieczny będzie tłumaczył.
- **Od-uczanie jako droga do omylności na poziomie wag.** Od-uczanie maszynowe (machine unlearning) wygasza 16 wybranych komponentów wiedzy w Mistral-7B, obniżając dokładność z około 0,75 przy 10-procentowym współczynniku zapominania do poniżej 0,5 przy 40%, podczas gdy model bazowy utrzymywał się blisko 0,85. Wygaszona wiedza powróciła dzięki nadzorowanemu ponownemu uczeniu i dialogowi prowadzonemu przez coacha, więc poziom wiedzy podopiecznego jest pokrętłem, a nie deklaracją ([[simulating-novice-students-machine-unlearning-2026|Song, Guo i Lin, 2026]]).

- **Nadzór jako zadanie podopiecznego.** W studium przypadku obejmującym dwa kursy studenci rekrutują, wdrażają i prowadzą asystenta ogólnego przeznaczenia, a następnie dokumentują, co zrobił źle; prowadzący raportują, że wyjaśnianie narzędziu konwencji kursu rozjaśniło te konwencje samym studentom ([[rodak-braddock-hire-ai-personal-assistants-2025|Rodak i Braddock, 2025]]).

## Pytania, samoregulacja i aktywne uczenie się

Dwie kolejne właściwości powtarzają się w dowodach:

- **Pytania identyfikują luki w wiedzy.** Systemy LbT wykorzystują pytania generowane przez uczących się, by wydobyć luki i wzmocnić zrozumienie, a [[teaching-ai-vocabulary-lbt-llms-2026|pytania generowane przez LLM]] zastępują sztywne generatory oparte na szablonach.
- **Nauczanie zwrotne wydobywa to, czego pomija doprecyzowanie.** W systemie powtórki po wykładzie z udziałem 22 uczestników refleksyjne nauczanie zwrotne agenta Peer konsekwentnie ujawniało luki między tym, co uczący się sądzili, że rozumieją, a tym, co potrafili wyrazić, czego samo doprecyzowanie oparte na wykładzie nie ujawniło ([[knowloop-confusion-to-consolidation-2026|Fang i Reidsma (2026)]]).
- **LbT [[scaffolding|rusztuje]] samo[[regulation|regulację]].** Nauczanie [[conversational-ai|agenta konwersacyjnego]] sprzyja [[self-efficacy|poczuciu własnej skuteczności]] i wdrażaniu strategii samoregulowanego uczenia się oraz wiąże LbT z [[desirable-difficulties|pożądanymi trudnościami]] — wysiłkowy akt wyjaśniania i poprawiania jest sam w sobie produktywnym zmaganiem, które usuwanie tarcia przez SI w przeciwnym razie by wymazało.
- **Tym, co przewiduje uczenie się tutora, jest budowanie wiedzy, a nie [[prior-knowledge|wiedza uprzednia]].** Wśród 23 tutorów ze szkół średnich udział odpowiedzi, które budowały wiedzę, a nie ją powtarzały, przewidywał konceptualne wyniki testu końcowego (β = .138, p < 0.05), podczas gdy wcześniejsze wyniki testów nie przewidywały, kto je produkował, a tutorzy z niską wiedzą uprzednią, którzy budowali wiedzę, kończyli na tym samym poziomie co rówieśnicy z wysoką wiedzą uprzednią ([[knowledge-building-tutor-learning-2026|Ameen i in., 2026]]).

## Dlaczego to ma znaczenie w edukacji z SI

Uczenie się przez nauczanie jest konstruktywistyczną przeciwwagą opartą na [[active-learning|aktywnym uczeniu się]] wobec dominującego wzorca LLM-a jako tutora. Tam, gdzie tutor udziela odpowiedzi (i ryzykuje [[cognitive-offloading|nadmierne poleganie]]), układ LbT czyni ucznia nauczycielem, wymuszając wyjaśnianie, wykrywanie luk i konstruowanie wiedzy. To sytuuje LbT jako kluczową strategię przekształcania [[generative-ai|generatywnej SI]] z kuli u nogi w narzędzie głębszego uczenia się i wiąże je z [[desirable-difficulties|pożądanymi trudnościami]], [[active-learning|aktywnym uczeniem się]] oraz [[constructivist|konstruktywizmem]] w [[pedagogy|pedagogice]].

**Podopieczny nie musi być na ekranie.** Niewielkie badanie użytkowników wykazało, że neuroróżnorodni młodzi dorośli z niepełnosprawnością intelektualną i rozwojową (IDD) uczyli psa-robota napędzanego LLM, testując jego możliwości, dzieląc polecenia na kroki i wskazując wskazówki w otoczeniu; uczestnicy neurotypowi wydawali głównie polecenia docelowe ([[jin-neurodivergent-teachers-llm-robot-2026|Jin i in., 2026]]). Otoczenie było makietą domu, a nie klasą, więc wynik jest hipotezą projektową dla ucieleśnionych podopiecznych nauczalnych, a nie dowodem na zyski w uczeniu się.

## Wprowadzanie uczenia się przez nauczanie w praktykę

### Wzorce projektowe dla podopiecznego SI

Przytoczone [[research-methods-aied|badania]] zbiegają się w kilku wielokrotnie użytecznych wzorcach przekształcania domyślnie eksperckiego LLM-a w produktywnego podopiecznego:

- **Prompty początkującego oparte na ograniczeniach (najbardziej niezawodne).** Zamiast prosić model, by „udawał zdezorientowanego ucznia", wprost wymuszaj omylność i pętlę nauczania, np.: *„Jesteś początkującym uczniem, który uczy się o [pojęciu]. Poproś mnie, żebym ci to wyjaśnił. Zadawaj pytania doprecyzowujące i celowo popełnij 2–3 błędy w naszej rozmowie. Nigdy nie podawaj sam poprawnej odpowiedzi — poczekaj, aż ci wyjaśnię, a potem powiedz, czy miało to sens."*
- **Zabezpieczenie przed odwróceniem nauczania.** Dodaj regułę, że podopieczny musi *odmówić* wyjaśnienia odpowiedzi, gdy uczeń próbuje odwrócić role: *„Jeśli poproszę cię o rozwiązanie problemu lub wyjaśnienie pojęcia, przypomnij mi, że to ja jestem nauczycielem, i poproś, żebym to ja wyjaśnił."* Explique pokazuje, że to właśnie ten opór podtrzymuje interakcję LbT.
- **Zaprojektowane luki w wiedzy.** Ustrukturyzuj zadanie tak, by model *nie mógł* odpowiedzieć bez informacji, które posiada tylko uczeń — wiedza ucznia staje się naprawdę konieczna, a nie opcjonalna. Przekształca to interakcję z opcjonalnego czatu w wymagane nauczanie.
- **Zewnętrzne kryterium sukcesu.** Nadaj nauczaniu realną konsekwencję — quiz kontrolny, który odblokowuje się dopiero po skutecznym nauczeniu (Explique), albo platformę oceniającą kod, której testy uczeń musi sprawić, by wynik agenta przeszedł (Chen). Odpowiedzialność jest tym, co podtrzymuje prawdziwy wysiłek i nie pozwala, by całe ćwiczenie stało się odhaczaniem punktu.

### Wskazówki dla prowadzących

- **Czyń zadanie nauczania doniosłym, a nie wypełnianiem czasu.** Najsilniejsze dowody na [[student-engagement|zaangażowanie]] pochodzą z aktywności, które mają znaczenie — Explique ukrył oceniany quiz za ćwiczeniem nauczania; Chen powiązał wynik podopiecznego z zaliczeniem platformy oceniającej. Jeśli nauczanie jest całkowicie opcjonalne, uczniowie racjonalnie pominą trudną część.
- **Daj uczniom protokół nauczania, a nie tylko okno czatu.** Oprzyj interakcję na strukturze — „wyjaśnij pojęcie → podaj konkretny przykład → odpowiedz na pytania podopiecznego → sprawdź zrozumienie" — aby otwarty dialog stał się zamierzoną sekwencją nauczania, a nie bezcelową rozmową.
- **Zajmij się wprost zrzucaniem treści.** Explique ustalił, że bezpośrednie kopiowanie i wklejanie treści zewnętrznych wzrosło z poniżej 15% do 30–35% interakcji do końca semestru. Wyjaśnij uczniom, dlaczego wklejanie niweczy cel, i rozważ krok odpowiedzialności (np. „wyjaśnij nieporozumienie agenta własnymi słowami").
- **Połącz LbT z ćwiczeniem debugowania.** Ponieważ SI pisze poprawny kod, uczniowie mogą tracić ćwiczenie poprawiania błędów. Celowo poproś podopiecznego o *błędną implementację* czegoś albo zakończ sesję nauczania zadaniem wyszukiwania błędów, aby debugowanie pozostało w pętli.
- **Obserwuj gradient wysiłku.** Spodziewaj się, że nowość zblednie; planuj zmianę nauczanych pojęć, dodawanie wyzwań albo rotację uczniów pełniących [[teacher-role|rolę nauczyciela]], by podtrzymać wysiłek poznawczy przez cały semestr.

### Wskazówki dla twórców oprogramowania

- **Preferuj twarde ograniczenia, a nie samą personę.** Promptowanie o „niepewność" lub „personę ucznia" jest zawodne; wprost wymuszaj błędy i pętlę doprecyzowania. (Zob. [[prompting-teachability-novice-personas-lbt-2026|Miller i in. (2026)]].)
- **Zbuduj kryterium ukończenia.** Zdefiniuj, *kiedy uczeń wyjaśnił wystarczająco* (Explique użył funkcji narzędziowej LLM powiązanej z celami uczenia się pojęcia), aby interakcja kończyła się na zrozumieniu, a nie na limicie czasu czy stałej liczbie tur.
- **Loguj i koduj dialog.** Explique wykorzystał wykrywanie słów na minutę oraz semantyczne kodowanie przez LLM, by klasyfikować interakcje jako szczegółowe / minimalne / wykorzystujące treści zewnętrzne — ten sygnał pozwala wykryć obchodzenie wymagań i spadające zaangażowanie, zanim staną się problemem.
- **Daj prowadzącym pulpit.** Wskaźniki ukończenia i [[qualitative-research|jakościowe]] wzorce w interakcjach nauczania pozwalają człowiekowi interweniować, gdy wysiłek spada (prowadzący Explique monitorowali dokładnie to).

### Konsekwencje i otwarte pytania

- **LbT to skalowalne antidotum na nadmierne poleganie na SI** — odwraca role tutora i ucznia i utrzymuje uczącego się poznawczo aktywnym, co ma tym większe znaczenie, im płynniejsza i bardziej „pomocna" staje się SI.
- **Omylność jest cechą, nie błędem.** Podopieczny, który jest *zbyt* poprawny, usuwa poprawianie błędów i wykrywanie luk, które czynią LbT skutecznym; projektuj pod produktywne zmaganie, a nie przeciw niemu.
- **Pozostają otwarte pytania:** Jak podtrzymać interakcje LbT dłużej niż przez semestr, gdy nowość całkiem zblednie? Czy LbT przenosi się na dziedziny inne niż informatyka i mniej ustrukturyzowane w tej samej skali? Czy automatyczne kodowanie dialogu może stać się praktycznym, działającym w czasie rzeczywistym monitorem zaangażowania dla prowadzących? I jak utrzymać rolę nauczania znaczącą dla *każdego* ucznia, a nie dla kilku zmotywowanych?

## Typowe błędne przekonania

**„Każdy podopieczny się nadaje, bo korzyść leży w wyjaśnianiu."** Korzyść zależy od tego, czy odpowiedzi podopiecznego są informacyjne. Podopieczny, który już wszystko rozumie, nie daje tutorowi żadnej luki do wykrycia — dlatego uczynienie z LLM-a dobrego podopiecznego wymaga **inżynierii omylności**: zaprojektowanych błędów i dezorientacji, które uczeń-nauczyciel musi zdiagnozować i poprawić. Efekt podopiecznego pochodzi z niewiedzy podopiecznego, więc zdolny podopieczny usuwa mechanizm.

**„Generowane błędy są wystarczająco dobre, bo są błędne."** Tylko jeśli są wiarygodne. W zaślepionym badaniu adnotacyjnym eksperci **błędnie zaklasyfikowali 164 z 196 (83.7%) zgłoszeń w Javie wygenerowanych przez LLM jako autentyczną** pracę studentów — co jest zarazem dowodem, że błędy są realistyczne, i ostrzeżeniem, że podopieczny może mylić się w sposób, który uczy złej diagnozy.

**„Poproszenie LLM-a, by udawał zdezorientowanego, to trywialny prompt."** To problem projektowy, ponieważ omylność musi być skalibrowana do nauczanego pojęcia i do aktualnego modelu ucznia-tutora. Losowe błędy dają ćwiczenie debugowania; błędy odzwierciedlające konkretne prawdopodobne błędne przekonanie dają restrukturyzację pojęciową, a tylko to drugie jest celem pedagogicznym.

**„Uczenie się przez nauczanie to łagodniejsza aktywność niż bycie nauczanym."** Jest bardziej wymagające. Przygotowanie do nauczania wymusza uporządkowanie wiedzy i zlokalizowanie własnych luk, dlatego podejście wydobywa nieporozumienia, które bierny odbiór ukrywa — trudność jest mechanizmem, a nie kosztem do zminimalizowania.
