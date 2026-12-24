---
title: "Teorie i ramy"
created: "2026-09-19T05:40:00-04:00"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
updated: "2026-12-12T19:12:58-05:00"
translation_of: "concepts/theories-and-frameworks"
source_updated: "2026-12-11T16:40:00-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-08"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Teorie i ramy** — roboczy inwentarz struktur wyjaśniających i organizacyjnych, których ta baza wiedzy faktycznie używa. Teorie wyjaśniają, dlaczego uczenie się zachodzi ([[learning-theories|teorie uczenia się]], [[self-determination-theory|teoria autodeterminacji]], [[sociocultural-learning|uczenie się społeczno-kulturowe]], [[activity-theory-aied|teoria aktywności]]); ramy organizują decyzje projektowe, dydaktyczne i adopcyjne ([[tpack|wiedza technologiczno-pedagogiczno-przedmiotowa]], [[samr-model|SAMR]], [[technology-acceptance-model|modele adopcji technologii]], [[icap-framework|ICAP]], [[universal-design-for-learning|uniwersalne projektowanie uczenia się]]); modele czynią twierdzenia o uczeniu się testowalnymi i obliczalnymi ([[item-response-theory|teoria odpowiedzi na pozycję testową]], [[assessment-validity|trafność oceniania]], [[knowledge-tracing|śledzenie wiedzy]]). Użyj tej strony, by znaleźć soczewkę, na której opiera się badanie, lub by wybrać ją do własnej pracy.

## Pytania do rozważenia

- Teoria przewiduje, co się stanie, gdy coś się zmieni; rama mówi, na co zwracać uwagę. Gdy badanie raportuje zysk pod szyldem ramy, ale nie formułuje przewidywania, które mogłoby się nie potwierdzić, czego właściwie się dowiedzieliśmy?
- [[tpack|TPACK]], [[samr-model|SAMR]], [[universal-design-for-learning|UDL]], [[technology-acceptance-model|modele adopcji]] i [[icap-framework|ICAP]] powstały przed [[llm|dużymi modelami językowymi]]. Które ich części wciąż się utrzymują, gdy narzędzie potrafi pisać, wyjaśniać i adaptować samodzielnie, i jak byś to stwierdził?
- Kilka teorii skatalogowanych poniżej ukuto dla SI w ciągu ostatnich kilku lat. Co musiałoby się stać, by jedna z nich okazała się błędna, i czy ktoś próbował to wykazać?
- Adopcję często raportuje się jako ruch przez etapy. Jeśli kolega twierdzi, że jego kurs przesunął się w tym roku „od podstawienia do redefinicji", jakich niezależnych dowodów byś zażądał, zanim byś w to uwierzył?
- Znaczna część tej dziedziny stosuje zapożyczoną teorię, zamiast ją testować. Wybierz ustalenie, na którym polegasz: czy można by je przeformułować jako test [[self-determination-theory|teorii]], i jakiego pomiaru by to wymagało?

## Wprowadzenie

Każdy tutor SI, system informacji zwrotnej i pulpit osadzają założenia o tym, jak ludzie się uczą — niezależnie od tego, czy projektanci je artykułują. Ta strona zbiera teorie, ramy i modele, z których te założenia pochodzą, uporządkowane luźno według tego, jak mocno opiera się na nich obecna literatura badawcza, i krótko mówi, do czego każde z nich się nadaje. Rozróżnienia między trzema etykietami są realne, ale drobne, i podsumowano je pod koniec, zamiast traktować jako temat. Praktycznie liczy się to, na której soczewce opiera się twierdzenie i czy ta soczewka może to twierdzenie utrzymać.

## Teorie uczenia się stosowane w literaturze

Te wyjaśniają mechanizmy: nazywają części, które wykonują pracę, i przewidują, co nastąpi, gdy te części się zmienią. W literaturze o SI są w większości zapożyczone z psychologii i [[learning-sciences|nauk o uczeniu się]] i używane jako ramy interpretacyjne wokół nowego narzędzia.

- **[[learning-theories|Teorie uczenia się (parasol)]]** — cała rodzina, w tym klasyczne bieguny [[behaviorism|behawioryzmu]] i [[constructivist|konstruktywizmu]] oraz luka „konstruktywizm z nazwy, behawioryzm w praktyce", która powraca w wdrożeniach SI. Konektywizm i teoria obciążenia poznawczego też są tu omówione.
- **[[constructivist|Konstruktywizm]]** — uczenie się jako aktywne konstruowanie wiedzy. Uzasadnia pracę [[project-based-learning|projektową]], dialogowy [[intelligent-tutoring|tutoring SI]] i krytykę, że systemy ćwiczeń z informacją zwrotną naruszają własną deklarowaną pedagogikę.
- **[[sociocultural-learning|Teoria społeczno-kulturowa]]** — uczenie się zapośredniczone przez narzędzia i interakcję społeczną, dlatego SI teoretyzuje się jako artefakt pośredniczący, a nie zwykłą pomoc.
- **[[mindset|Nastawienie na rozwój]] i [[belonging|przynależność]]** — dwa przekonania o sobie, które wyjaśniają wytrwałość: czy zdolność jest uważana za rozwijalną i czy student liczy się jako członek grupy, której wiedza jest oferowana. Żadne z nich nie jest właściwością narzędzia, więc oba obowiązują niezależnie od używanej technologii.
- **[[activity-theory-aied|Teoria aktywności]]** — przyjmuje cały system aktywności, wraz ze sprzecznościami, jako jednostkę analizy. Częsta w badaniach SI skierowanych do nauczycieli, gdzie ciekawym ustaleniem jest zwykle napięcie między narzędziami, regułami a społecznością.
- **[[situated-learning|Uczenie się sytuowane]]** i **[[embodied-learning|uczenie się ucieleśnione]]** — uczenie się związane z kontekstem i ciałem, przeciwwaga dla traktowania SI jako czysto językowego medium.
- **[[distributed-cognition|Poznanie rozproszone]]** — myślenie rozłożone między ludzi i artefakty, co ujmuje wsparcie SI jako redystrybucję pracy poznawczej, a nie jej zastąpienie.
- **[[community-of-inquiry|Wspólnota dociekania]]** — obecność społeczna, poznawcza i dydaktyczna, które czynią doświadczenie online skutecznym; teoria doświadczenia i rama projektowa zarazem.
- **[[self-determination-theory|Teoria autodeterminacji]]** — autonomia, kompetencja i więź jako motywacyjne warunki wstępne. Często wyjaśnienie oferowane, gdy użycie SI podnosi zaangażowanie bez podnoszenia uczenia się.
- **[[cognitive-psychology|Kognitywizm]]** — przetwarzanie informacji, pamięć robocza i rozbieżność między poczuciem uczenia się a faktycznym uczeniem się.
- **Teoria percepcji społecznej (ciepło i kompetencja)** — zaimportowana z poznania społecznego i badań nad robotami usługowymi, ujmuje, jak użytkownicy oceniają wiarygodność [[agentic-ai|agenta SI]]: postrzegana kompetencja przewidywała wiarygodność informacji zwrotnej ChatGPT bezpośrednio, a ciepło działało tylko przez [[empathy|empatię]] podobną do ludzkiej (SEM, 230 studentów; [[chatgpt-feedback-credibility-perceived-learning|Pérez-López i wsp. (2026)]]).
- **Czwartą kategorię afordancji zaproponowano, ale nie przetestowano.** Kodując 24 badania wobec trójdzielnego schematu afordancji, recenzenci stwierdzili, że zaangażowanie, bezpieczeństwo i poczucie własnej skuteczności nie pasowały do kategorii technologicznej, [[pedagogy|pedagogicznej]] ani społecznej, i zaproponowali afordancje emocjonalne ugruntowane w determinizmie wzajemnym Bandury ([[genai-chatbots-language-learning-affordances-review-2026|Lopez i Arabadzhy (2026)]]).

## Modele uczącego się i procesu uczenia się

- **[[self-regulated-learning|Uczenie się samoregulowane]]** — planowanie, monitorowanie i ocenianie własnego uczenia się. Konstrukt roboczy do pytania, czy wsparcie SI sięga faz, które mają znaczenie, czy tylko wykonania.
- **[[metacognition|Metapoznanie]]** — myślenie o własnym myśleniu i konstrukt najczęściej wskazywany, gdy SI oskarża się o myślenie za studentów.
- **[[motivation|Motywacja]]** — dlaczego uczący się angażują się, i konstrukt, który oddziela zaangażowanie od uczenia się w badaniach nad SI.
- **[[self-efficacy|Poczucie własnej skuteczności]]** — przekonanie o własnej zdolności, odrębne od kompetencji, i częsty mediator między użyciem SI a wynikami.
- **[[agency|Sprawczość]]** — kto kieruje pracą: konstrukt stojący za napięciem kontrola–autonomia w dziedzinie i za mechanizmem delegowanej sprawczości w najnowszej teorii.
- **[[desirable-difficulties|Pożądane trudności]]**, **[[retrieval-spacing-interleaving|przypominanie, rozłożenie i przeplatanie]]** i **[[refutation-text|tekst obalający]]** — ustalenia, które czynią tarcie pedagogicznie cennym, stosowane do decyzji o tym, jak dużo powinna robić SI.
- **[[transfer-of-learning|Transfer uczenia się]]** — czy zdolność się utrzymuje, gdy wsparcie zostaje wycofane; najnowsza teoria traktuje to jako kryterium oddzielające uczenie się od pomocy, a nie jeden z kilku wyników.

## Ramy nauczania, integracji i adopcji

- **[[tpack|TPACK]]** — wiedza nauczyciela łącząca technologię, pedagogikę i treść; domyślna rama badań nad SI skierowanych do nauczycieli.
- **[[bloom-taxonomy|Taksonomia Blooma]]** — wspólny słownik zapotrzebowania poznawczego zadań, używany zarówno do kodowania pozycji, jak i do ich sekwencjonowania; w edukacji z SI stała się w równym stopniu problemem pomiaru, co projektowania.
- **[[technology-acceptance-model|Modele adopcji]]** — intencja jako funkcja postrzeganej użyteczności i łatwości użycia. Używane tak szeroko, że poleganie dziedziny na intencji, a nie zachowaniu, jest stałą krytyką. [[theory-of-planned-behavior|Teoria planowanego zachowania]] to druga połowa tej rodziny: zachowuje oczekiwanie społeczne, które modele adopcji porzucają, i wyjaśnia luki między intencją a zachowaniem, których sama postrzegana użyteczność wyjaśnić nie potrafi.
- **Model potwierdzenia oczekiwań (ECM)** — satysfakcja jako potwierdzenie wcześniejszych oczekiwań, z kontynuacją, a nie pierwotną adopcją jako wynikiem. W jednosemestralnym pilocie z metodologii socjologii na 24 [[undergraduate-education|studentach studiów licencjackich]] 87% oceniło Copilota jako dobrego lub doskonałego, a 91% poleciłoby go, ale tylko 57% zamierzało nadal z niego korzystać ([[wells-genai-research-assistant-sociology-2026|Wells, 2026]]). Lupa jest tu sednem modelu: zadowolony użytkownik może mimo to zrezygnować z powrotu, więc satysfakcję i kontynuację trzeba mierzyć osobno.
- **[[icap-framework|ICAP]]** — szereguje zaangażowanie jako pasywne, aktywne, konstruktywne, interaktywne; przydatny do pytania, jaki tryb faktycznie umożliwia [[student-ai-interaction|interakcja z SI]].
- **[[samr-model|SAMR]]** — od podstawienia do redefinicji. Popularny jako opowieść o dojrzałości, słaby jako instrument pomiarowy.
- **[[universal-design-for-learning|Uniwersalne projektowanie uczenia się]]**, **[[inclusive-learning|uczenie się inkluzywne]]** i **[[accessibility|dostępność]]** — ramy projektowe mówiące, kto jest obsługiwany, i te najczęściej przywoływane w pracy nad niepełnosprawnością i [[equity-in-ai-education|równością]].
- **[[learning-design|Projektowanie uczenia się]]**, **[[curriculum-design|projektowanie programu nauczania]]** i **[[design-thinking|myślenie projektowe]]** — jak strukturyzuje się zadania, sekwencje i programy, zanim wybierze się jakiekolwiek narzędzie.
- **[[change-management|Zarządzanie zmianą]]** — czy system zostanie w ogóle przyjęty, co jest zwykle pytaniem instytucjonalnym, a nie pedagogicznym.

## Modele pomiarowe i obliczeniowe

- **[[item-response-theory|Teoria odpowiedzi na pozycję testową]]** — szacowanie pozycji i zdolności oraz model, który czyni liczby testu interpretowalnymi.
- **[[educational-measurement|Pomiar edukacyjny]]** — krajobraz instrumentów, w tym miar zbudowanych specjalnie dla [[ai-literacy|kompetencji w zakresie SI]].
- **[[assessment-validity|Trafność]]** — czy instrument mierzy konstrukt, który deklaruje, co rozstrzyga, czy raportowany wynik wspiera przypisane mu twierdzenie teoretyczne.
- **[[self-report-measures|Miary samoopisowe]]** — dominujące i najbardziej kruche źródło dowodów w tej literaturze; kilka powyższych konstruktów rozbiega się ostro między samoopisem a wykonaniem.
- **[[knowledge-tracing|Śledzenie wiedzy]]** i **[[student-modeling|modelowanie uczącego się]]** — szacowanie stanu uczącego się w czasie na podstawie danych z interakcji.
- **[[cognitive-diagnosis|Diagnoza poznawcza]]** — przypisywanie wykonania do konkretnych składników umiejętności, modelowy odpowiednik nauczania diagnostycznego.
- **[[benchmark|Benchmarki]]**, **[[ai-ed-evaluation|ewaluacja edukacji ze SI]]** i **[[psychometrically-aware-ai|świadomość psychometryczna w projektowaniu SI]]** — jak systemy i interwencje są punktowane, porównywane i audytowane.
- **[[design-based-research|Badania oparte na projektowaniu]]** — metoda, która generuje teorię z zaprojektowanych interwencji, zamiast testować ją z góry.

## Teorie ukute dla ery SI

Cztery propozycje w bazie wiedzy budują teorię, zamiast ją zapożyczać. Są to strony artykułów, a nie węzły koncepcji, ponieważ każda z nich jest pojedynczym argumentem:

- **[[generativism-learning-theory|Generatywizm]]** — nowa teoria uczenia się twierdząca, że klasyczne cztery wykazują istotne ograniczenia pojęciowe w miarę upowszechniania się [[generative-ai|generatywnej SI]].
- **[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|Epistemiczna współsprawczość]]** — model tego, jak uczący się i systemy SI wspólnie wytwarzają wiedzę i rozumienie.
- **[[absent-cognitive-baseline-2026|Nieobecna linia bazowa poznawcza]]** — teoretyzuje, dlaczego studenci wychowani z SI przeceniają własne uczenie się, gdy SI zawyża ich wykonanie.
- **[[yan-agentivism-learning-theory-ai-2026|Agentivizm]]** — teoria średniego zasięgu nazywająca cztery mechanizmy (delegowana sprawczość, monitorowanie i weryfikacja epistemiczna, rekonstrukcyjna internalizacja i transfer przy ograniczonym wsparciu) i formułująca sześć testowalnych propozycji.

## Rozróżnianie trzech etykiet

Słowa są w literaturze używane luźno, a różnica zasługuje na jeden akapit, a nie całą stronę:

- **Teoria wyjaśnia mechanizm** i przewiduje, co się stanie, gdy jego części się zmienią. Może zawieść — dlatego badania, które ją testują, mogą raportować wielkości efektu.
- **Rama organizuje lub zaleca.** Nazywa komponenty, na które warto uważać, zwykle nie przewidując wielkości, i nie da się jej sfalsyfikować.
- **Model to formalna reprezentacja**, najczęściej pomiaru lub stanu uczącego się. Można go dopasować, porównać i wykazać jego błędność w sposób, w jaki rama nie pozwala.
- **Etykiety się nakładają.** [[community-of-inquiry|Wspólnota dociekania]] jest teorią i ramą projektową zarazem; [[activity-theory-aied|teoria aktywności]] jest wyjaśniająca i analityczna. Traktuj etykietę jako wskazówkę, co źródło twierdzi, a nie jako kategorię segregatora.

## Powiązane warstwy

Dwie sąsiednie strony celowo dotyczą czegoś innego. [[philosophy-of-ai-in-education|Filozofia SI w edukacji]] stawia pytania normatywne i pojęciowe — *po co* jest edukacja, czy maszyna może nauczać — i nie przewiduje wielkości efektów; badanie może być filozoficznie naiwne i teoretycznie solidne albo odwrotnie. [[theory-development-aied|Rozwój teorii]] to metaaktywność budowania, zapożyczania i rewidowania teorii, w tym stała krytyka, że znaczna część pracy nad [[ai-education|AIED]] stosuje istniejącą teorię, zamiast ją testować. Ta strona jest inwentarzem; rozwój teorii dotyczy wytwarzania i rewidowania inwentarza. [[learning-environments-as-systems|Środowiska uczenia się jako systemy]] są trzecim sąsiadem. To nie teoria uczenia się i nie przewiduje wielkości efektów, lecz stanowisko wobec jednostki analizy: środowisko uczenia się jest systemem wielopoziomowym, którego części wchodzą ze sobą w interakcje, więc poziom, na którym mierzy badanie, jest decyzją teoretyczną, a nie wygodą próbkowania.

## Wybór soczewki, gdy pytanie jest praktyczne

- **Wykładowcy** wychodzący od problemu mogą pracować wstecz: jeśli uczący się nie angażują się, [[icap-framework|ICAP]] i [[self-determination-theory|SDT]] wskazują różne przyczyny i sugerują różne rozwiązania; jeśli pytanie brzmi, czy w ogóle przyjąć narzędzie, [[technology-acceptance-model|modele adopcji]] i [[samr-model|SAMR]] pytają o niego w różny sposób.
- **Projektanci uczenia się** najwięcej zyskują z ram projektowych — [[universal-design-for-learning|UDL]], [[learning-design|projektowania uczenia się]] i [[scaffolding|rusztowania]] — w parze z teorią, która przewiduje, co się stanie, gdy rusztowanie zostanie usunięte.
- **Badacze** powinni deklarować, do którego węzła rości sobie prawo badanie i czy jego projekt faktycznie może to przetestować; modele pomiarowe ([[item-response-theory|IRT]], [[assessment-validity|trafność]], [[self-report-measures|miary samoopisowe]]) rozstrzygają, czy raportowany wynik wspiera to twierdzenie.
- **Administratorzy** spotykają te ramy jako pytania o adopcję i zmianę, gdzie model etapowy jest często używany jako opowieść o dojrzałości, a nie instrument.

## Czego ramy nie potrafią

Ramy nie są dowodem. Są zwykle zapożyczone z kontekstów sprzed LLM-ów i lokalizowane przez tego, kto je stosuje, mogą funkcjonować jako branding, a modele etapowe zapraszają do adopcji na zasadzie odhaczania, która raportuje ruch przez poziomy, a nie uczenie się. Twierdzenia oparte na ramie należy czytać razem z [[limitations-in-aied-research|przekrojowymi ograniczeniami dziedziny]], [[assessment-validity|trafnością]] tego, co zmierzyło wynik, i znanymi ograniczeniami [[self-report-measures|samoopisu]].

Dopasowanie mechanizmu do teorii może jednak być rozstrzygające: synteza tematyczna 55 badań nad [[game-based-learning|uczeniem się opartym na grach]] wspieranym SI wykazała, że skuteczność zależała od tego, czy mechanizm SI urzeczywistniał pedagogikę, której miał służyć, a nie od wyrafinowania algorytmicznego ([[ai-game-based-learning-systematic-review-2026|Kaşarcı i Yurt (2026)]]).

Krytyczny przegląd integracyjny porządkuje sposoby, w jakie ramy edukacyjne wchłaniają SI, w pięć trybów: zastosowanie, uszczegółowienie kontekstowe, rozszerzenie konstruktu, rekonfigurację relacyjną i syntezę swoistą dla SI [[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas i Kotsis]]. Wsparcie maleje w miarę, jak rośnie twierdzenie. Dwa pierwsze opierają się na demonstracjach i przedefiniowaniach, rozszerzenie na tworzeniu skal i konsensusie ekspertów, a dwa ostatnie wyłącznie na argumencie.

## Częste błędne wyobrażenia

**„Stosowanie zapożyczonej teorii do narzędzia SI to używanie teorii".** Znaczna część tej dziedziny stosuje zapożyczoną teorię, zamiast ją testować, a różnica polega na tym, czy rama sformułowała przewidywanie, które mogło się nie potwierdzić. Gdy badanie raportuje zysk pod szyldem ramy, nie zobowiązując się do żadnego falsyfikowalnego przewidywania, o ramie nie dowiedzieliśmy się niczego — wynik zgodny z każdą teorią w katalogu jest dowodem dla żadnej z nich.

**„Wartość ramy polega na tym, jak dobrze opisuje system, który już zbudowałeś".** To etykietowanie post hoc. Taksonomia, która mieści każdy projekt, nie ma mocy rozróżniającej — dlatego ramy opisowe należy oceniać po tym, co wykluczają. Pytanie ewaluacyjne brzmi nie „czy mój system pasuje do tego?", lecz „jaki rodzaj systemu ta rama uznałaby za błędny?"

**„Teorie uczenia się, modele uczącego się i ramy adopcji to wymienne soczewki".** Odpowiadają na różne pytania — jak zachodzi uczenie się, jaki jest stan uczącego się i dlaczego praktyka się rozprzestrzenia — a ich typy dowodów różnią się odpowiednio. Wybór niewłaściwej warstwy daje badanie, które mierzy właściwą zmienną wobec niewłaściwego przewidywania, co czyta się jako wynik zerowy, gdy w istocie jest błędem kategorii.

**„Więcej ram oznacza dojrzalszą dziedzinę".** Ramy ukute dla ery SI kumulują się szybciej, niż są testowane, a akumulacja bez falsyfikacji jest objawem, a nie postępem. Dojrzałość ujawnia się w rozstrzyganiu konkurencyjnych przewidywań, a nie we wzroście słownika.
