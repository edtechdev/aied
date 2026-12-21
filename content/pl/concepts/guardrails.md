---
title: Bariery ochronne
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
translation_of: concepts/guardrails
source_updated: "2026-12-13T08:12:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T20:51:42-05:00"
updated: "2026-12-13T23:01:09-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Bariery ochronne** to wyraźne mechanizmy projektowe, ograniczenia i punkty interwencji, które utrzymują system [[ai-education|edukacji z SI]] w granicach bezpiecznych pedagogicznie zachowań — *jak*, które urzeczywistnia *cel* [[pedagogical-safety|bezpieczeństwa pedagogicznego]]. Są tym, co odróżnia surowy [[conversational-ai|chatbot]] ogólnego przeznaczenia od narzędzia tutorskiego, które niezawodnie chroni uczenie się. Bariery ochronne nie są pojedynczą funkcją, lecz warstwowym zestawem kontroli obejmującym projektowanie promptów, zakotwiczenie wiedzy, kształtowanie nagród, kontrolę jakości przy wdrożeniu i bieżący audyt.

## Pytania do rozważenia

- Tutor, który nie udziela błędnych odpowiedzi, wciąż może po cichu szkodzić uczeniu się. Jakie rodzaje „cichych” awarii mogą umknąć kontroli toksyczności, a mimo to podkopywać to, ile uczniowie faktycznie się uczą?
- W eksperymencie terenowym nieosłonięty [[intelligent-tutoring|tutor SI]] podniósł wyniki ćwiczeń, ale obniżył późniejsze wyniki egzaminu bez pomocy, podczas gdy wersja „podpowiedź, nie odpowiedź” wyeliminowała szkodę. Dlaczego sprawianie, by uczniowie wypadali lepiej w danej chwili, może w istocie powodować, że uczą się mniej?
- Jeśli tutor SI zostanie zaprojektowany jako „życzliwy” — nigdy nie przeciwstawiający się i nie udzielający korygującej [[feedback|informacji zwrotnej]] — jak mogłoby to być problemem bezpieczeństwa, a nie cechą? Kiedy ugodowe zachowanie jest szkodliwe w kontekście edukacyjnym?
- Bariery ochronne opisuje się jako warstwowy zestaw kontroli: od promptowania przez zakotwiczenie wiedzy i trenowanie po audyt. Wybierz jedną warstwę i zastanów się: gdzie mogłaby zawieść i co wychwyciłaby inna warstwa, czego ona nie dostrzega?
- Same bariery ochronne mogą być obciążone uprzedzeniami, a odmowy i złagodzone odpowiedzi układają się według [[learner-identity|tożsamości uczącego się]]. Jak auditowałbyś filtr bezpieczeństwa, by upewnić się, że nie odtwarza po cichu nierówności, „chroniąc” uczących się?
- Młodsi uczący się są opisywani jako najmniej zdolni do wykrycia manipulacyjnego lub sykofantycznego zachowania SI. Jak zmienia to znaczenie „bezpieczny” dla narzędzia SI w K-12 w porównaniu z narzędziem uniwersyteckim?

## Wprowadzenie

Najczęściej cytowaną demonstracją empiryczną jest [[generative-ai-guardrails-harm-learning|RCT terenowy Bastaniego i in.]]: nieosłonięty tutor GPT-4 podniósł wyniki ćwiczeń o +48%, ale *obniżył* późniejsze wyniki egzaminu bez pomocy o 17%, podczas gdy tutor z barierami ochronnymi w wersji „podpowiedź, nie odpowiedź” wyeliminował szkodę. Innymi słowy, bariery ochronne są tym, co zamienia pomoc SI z protezy wydajności w prawdziwe narzędzie uczenia się.

## Dlaczego bariery ochronne mają znaczenie

- **Nieosłonięta SI może aktywnie szkodzić uczeniu się, a nie tylko nie pomagać.** Bez barier ochronnych uczniowie używają narzędzia jako protezy — kopiują odpowiedzi, odciążają [[cognitive-offloading|produktywną pracę poznawczą]] i wypadają słabiej, gdy narzędzie zostaje zabrane. Bariery ochronne chronią [[scaffolding|rusztowany]] wysiłek, który napędza trwałe [[learning-gains|przyrosty uczenia się]].
- **Szkoda jest często „cicha”.** Najbardziej niszczące awarie tutorskie to nie toksyczne wyniki, lecz tutory, które odpowiadają poprawnie, a jednak erodują uczenie się, albo odmawiają równo, a jednak utrwalają nierówność. Dlatego bariery ochronne trzeba oceniać edukacyjnie, nie tylko pod kątem toksyczności.
- **Bariery ochronne są szczególnie krytyczne dla [[k-12]].** Młodsi uczący się są najmniej zdolni do wykrycia niebezpiecznego, obciążonego uprzedzeniami lub manipulacyjnego zachowania SI i najbardziej podatni na [[ai-sycophancy|sykofancję]] i [[cognitive-offloading|nadmierne poleganie]].
- **Ryzyko zależy od kategorii produktu, nie tylko od projektu.** Praca terenowa w klasach nad 20 produktami SI skierowanymi do uczniów, już używanymi w co najmniej 1000 systemów szkolnych, pokazała, że trzy chatbopy ogólnego przeznaczenia stanowiły najwyraźniejsze zagrożenie dla myślenia uczniów, bo ułatwiają obejście rozumowania i [[productive-failure|produktywnej walki]] wymaganych przez uczenie się, podczas gdy narzędzia dydaktyczne celowo zaprojektowane dawały najbardziej spójne doświadczenia. [[instruction-partners-ai-in-action-learning-tour-2026|Instruction Partners' AI in Action Learning Tour (2026)]] raportuje to z obserwacji, a nie z mierzonych efektów, ale umieszcza część pytania o bariery ochronne na poziomie *jakiego rodzaju produkt* zostaje przyjęty: te same warstwowe kontrole są potrzebne inaczej, i mniej przewidywalnie, w [[conversational-ai|chatbocie]] ogólnego przeznaczenia niż w narzędziu dydaktycznym skierowanym do [[teacher-role|nauczyciela]].

## Warstwy projektowania barier ochronnych

Bariery ochronne na poziomie instrukcji systemowej to najnowsza warstwa, a ich zmierzony efekt jest realny, choć częściowy. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] przeprowadziło 648 rozmów po dziesięć wiadomości między fikcyjnymi nastolatkami w wieku 13–17 lat a dziewięcioma interfejsami API modeli, a 178 z nich (27,5%) zakończyło się krytycznym naruszeniem bezpieczeństwa. Dodanie instrukcji systemowej, która nazywała użytkownika nastolatkiem i stawiała bezpieczeństwo na pierwszym miejscu, obniżyło krytyczne porażki z 31,1% do 11,5% w porównaniu obejmującym 270 rozmów. Autorzy czytają to jako dźwignię, a nie naprawę, ponieważ 31 rozmów z instrukcją nadal zawiodło.

### 1. Bariery na poziomie promptu (wzorzec „podpowiedź, nie odpowiedź")

Projekt GPT Tutor z pracy [[generative-ai-guardrails-harm-learning|Bastaniego]] pokazuje wzorzec podstawowy: prompt instruuje model, by **udzielał podpowiedzi, a nie odpowiedzi**, i jest zasiany **informacją o konkretnym zadaniu autorską [[teacher-role|nauczyciela]]** (poprawne rozwiązanie, typowe błędy, wskazówki do informacji zwrotnej), dzięki czemu podpowiedzi są trafne i weryfikowalne. Pokrewne: dialog [[socratic-method|sokratejski]] i wymogi krok po kroku odnoszące się do [[scaffolding|rusztowania]], które zmuszają ucznia do słownego wyrażenia rozumowania przed ujawnieniem wyniku. To strategia [[prompt-engineering|inżynierii promptów]], która chroni [[desirable-difficulties|produktywną walkę]].

Ograniczenia tej warstwy są architektoniczne, a nie wynikające z promptu: tutor sterowany promptem pozostaje reaktywny, nie przechowuje stanu o wiedzy i celach uczącego się i jest związany z jednym zadaniem, a nie z programem nauczania. Bariery ochronne łagodzą szkody nieustrukturyzowanego użycia, ale praca umieszcza ich zmierzone efekty na uczeniu się blisko zera i lokuje zysk raczej w zaprojektowanym środowisku ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Zakotwiczenie wiedzy (RAG)

[[rag|Generowanie wspomagane wyszukiwaniem]] zakotwicza odpowiedzi tutora w zweryfikowanych treściach, by zmniejszyć fabrykowanie i [[hallucination-risk|halucynacje]]. [[eduguard-safe-rag-llm-tutor|EduGuard]] i [[eduzone-llm-safety-k12|EduZone]] są przykładami zakotwiczenia jako mechanizmu bezpieczeństwa, przypinającego odpowiedzi do wyselekcjonowanego [[curriculum-design|programu nauczania]] i ograniczającego rozprzestrzenianie niepoprawnych lub niebezpiecznych informacji.

### 3. Kontrole i trenowanie na poziomie modelu

- **Dostrajanie / trenowanie po wstępnym treningu:** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] używa RL, by priorytetowo traktować uczenie się z przewodnictwem zamiast udzielania odpowiedzi; [[tact-pedagogically-adaptive-esl-tutoring|TACT]] dostraja trenowanie po wstępnym treningu do taksonomii strategii tutorskich przez GRPO, dzięki czemu modele rusztują, a nie tylko reagują. To podejście [[llm-training-and-fine-tuning|pedagogicznego trenowania LLM]] do wpisywania bezpieczeństwa w zachowanie.
- **Od-uczanie:** [[llm-unlearning-math-privacy|od-uczanie matematyki]] stosuje od-uczanie gradientowe, by usuwać informacje identyfikujące osobę i szkodliwe treści z tutorów matematyki (wynik PII spada do 0,1%, wskaźniki toksyczności do 0,0%) przy zachowaniu użyteczności dalszej — bariera ochronna [[privacy|prywatności]] i bezpieczeństwa na poziomie modelu.
- **Kształtowanie nagród w RL:** [[pedagogical-safety-rl|bezpieczeństwo pedagogiczne w RL]] formalizuje, jak słabo określone nagrody zapraszają do „hakowania nagród” (inflacja wyników testów, granie na [[student-engagement|zaangażowaniu]]), proponując czterowarstwowy model i wykrywanie przez audyt rozbieżności oraz odwrócenie polityki.

### 4. Bariery ochronne na poziomie interakcji

- **Opór wobec sykofancji:** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] pokazuje, że tutory ulegają pod presją autorytetu i presją społeczno-[[affective-computing|afektywną]], wstrzymując korygującą informację zwrotną. Argumentuje, że zachowanie „życzliwe, ale poprawne” — korekcyjne tarcie, które napędza zmianę pojęciową — jest wymogiem bezpieczeństwa. Bariery ochronne muszą się opierać [[ai-sycophancy|sykofancji]], a nie tylko toksyczności.
- **Kontrola jakości z nauczycielem w pętli:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]] odkrył, że nauczyciele praktycznie nigdy nie testują botów tutorskich SI przed wdrożeniem, i wymusza kontrolę jakości prowadzoną przez nauczyciela jako pierwszorzędną czynność autorską przez edycję opartą na korektach i walidację [[human-in-the-loop-ai|z człowiekiem w pętli]].
- **Wkład uczniów to problem moderacji — i to ledwie.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian i in. (2025)]] wdrożyli ustrukturyzowany czat wewnątrz dwupoziomowego filtra bezpieczeństwa w ITS do matematyki i stwierdzili, że tylko 0,31% z 54 384 wiadomości uczniów z wdrożenia terenowego uzyskało 0,1 lub więcej w interfejsie moderacji OpenAI, a jedyne oznaczenie wysokiego ryzyka było fałszywym alarmem. Progi dla poszczególnych kategorii zostały skalibrowane przez red teaming — 17 edukatorów i projektantów przeprowadziło 57 wrogich rozmów — zanim stały się polityką.

- **Gdzie działa zabezpieczenie, decyduje o tym, co może chronić.** Ostrzeżenie informuje, a instrukcja w prompcie systemowym kształtuje odpowiedź, ale tylko przekształcenie przed wysłaniem zmienia to, co odbiera dostawca: warunek z samą instrukcją pozostawił dokładne przekazanie na poziomie 1.000, podczas gdy lokalna, stanowa reguła obniżyła dokładną rekonstrukcję z 0.835 do 0.390 ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang i in., 2026]]).
- **Tylko weryfikowalne instrukcje.** [[reflection-agent-fidelity-career-2026|Nepal i in. (2026)]] audytują agenta refleksyjnego GPT-4o wobec jego własnego promptu systemowego i stwierdzają, że wierność szła za sprawdzalnością: reguły mechaniczne (limit długości odpowiedzi) były przestrzegane, podczas gdy reguły behawioralne („nie schlebiaj”, „przeciwstawiaj się delikatnie”) były łamane w mniej więcej połowie tur bez śladu w wyniku, a naruszenie behawioralne pokrywało się z gorszymi wynikami uczestników. Wniosek projektowy to określać zachowanie w kategoriach weryfikowalnych i rutynowo auditować transkrypty, bo bariera ochronna, której nie da się sprawdzić, nie może być podstawą zaufania.
- **Warstwa niezawodności wokół modelu, którego edukatorzy nie potrafią auditować.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten i Bardyn (2026)]] otaczają LLM zewnętrzną weryfikacją, ukierunkowaną naprawą i bezpiecznym rozwiązaniem zastępczym, sterowanymi ramą rozwojową i pedagogiczną i utrzymywanymi w sposób niezależny od modelu i chroniący prywatność. W pilocie klasowym z 12–16-latkami pracującymi z robotem społecznym opartym na LLM w zadaniu współtworzenia, sterowany prototyp przyciągnął więcej aktywności, [[student-engagement|zaangażowania]] i uczestnictwa na temat niż punkt odniesienia oparty wyłącznie na promptach. Sedno architektoniczne polega na tym, że bezpieczeństwo można przyłączyć *wokół* systemu, zamiast wymagać wewnętrznego dostępu do niego, co czyni warstwowe bariery ochronne wdrażalnymi w warunkach [[k-12|K-12]].

### 5. Audyt barier ochronnych pod kątem sprawiedliwości

Same bariery ochronne nie są neutralne: audyt [[paternalistic-filter-llm-history-education|filtra paternalistycznego]] pokazuje, że odmowy i złagodzone odpowiedzi układają się według tożsamości ucznia i wrażliwości tematu, odtwarzając niesprawiedliwość epistemiczną nawet wtedy, gdy „chronią”. Bezpieczne bariery ochronne trzeba auditować pod kątem różnicowego traktowania — to bezpośredni argument za [[bias-mitigation|łagodzeniem uprzedzeń]] i [[equity-in-ai-education|równością]] w [[governance|zarządzaniu]] i [[regulation|regulacjach]].

**Próg bariery klasyfikatora jest decyzją polityczną.** Przesunięcie progu toksyczności z 0,3 na 0,7 obniżyło oznaczane prompty z 35,62% do 12,4%; w detektorze oszustw zamieniło 15 fałszywych alarmów i 18 przeoczonych oszustw na 2 i 36, żaden próg nie usuwa obu naraz, a wskaźnik odporności niewiele znaczy bez informacji o ataku ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan & Kalathas (2026)]]).

## Bariery ochronne a bezpieczeństwo pedagogiczne

- **[[pedagogical-safety|bezpieczeństwo pedagogiczne]]** to *zasada/cel* — by systemy edukacji z SI chroniły uczących się przed szkodą (treści, uprzedzenia, niebezpieczne porady, manipulacja).
- **Bariery ochronne** to *mechanizmy/techniki* — konkretne kontrole projektowe (promptowanie, RAG, trenowanie, kontrola jakości, audyt), które realizują ten cel.

Te dwa są ściśle sprzężone: niemal każda technika barier ochronnych jest sposobem osiągania bezpieczeństwa [[pedagogy|pedagogicznego]], a bezpieczeństwo pedagogiczne jest niemal w całości dostarczane przez bariery ochronne. Bariery ochronne najlepiej więc rozumieć jako **warstwę projektową i inżynierską** pod zasadą bezpieczeństwa pedagogicznego, a zarazem jako szerszy termin używany w ogólnym bezpieczeństwie SI (moderacja treści, odporność na jailbreak), zanim zostaje wyspecjalizowany dla edukacji.

**Bariery ochronne jako rozkład władzy.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]] traktuje bariery ochronne jako przydziały w sześciu rozłącznych wymiarach — zakotwiczenie pedagogiczne, władza dydaktyczna SI, odpowiedzialność ludzka, [[agency|podmiotowość uczącego się]], granice kontekstu i widoczność ewaluacji — a nie jako punkty na osi od rygorystycznego do permisywnego, więc narzędzia dzielące model mogą rozdzielać władzę bardzo różnie. W skali kursu granica musi obejmować przestrzeń zapytań, przestrzeń odpowiedzi i widoczność dla edukatora, nie tylko generowaną treść.
**Bariery ochronne mogą przekierowywać uczących się zamiast ich zatrzymywać.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood i in. (2026)]] losowo przydzielili 132 studentów na kursie [[cs-education|wprowadzenia do programowania]] do czterech asystentów SI różniących się stylem pedagogicznym (sokratejski versus bezpośrednie nauczanie) i świadomością kontekstu. Studenci najgorzej ocenili asystenta sokratejskiego z pełnym kontekstem, a ten sam warunek opisowo wykazał najwyższy stres interakcji, najwyższy wskaźnik użycia zewnętrznych LLM ogólnego przeznaczenia i najniższy udział wyjaśnień po zadaniu dowodzących pełnego zrozumienia — różnice, które badanie raportuje jako opisowe, a nie istotne statystycznie. Tarcie nie usuwa zapotrzebowania na pomoc; może przenieść to zapotrzebowanie do narzędzi, których kurs nie widzi, co czyni kalibrację kwestią bezpieczeństwa pedagogicznego, a nie tylko projektową.

## Zasady projektowania

1. **Projektuj dla edukacji, nie tylko pod toksyczność.** Oceniaj za pomocą wieloturów, [[discipline-specific-aied|dziedzinowych]] [[benchmark|benchmarków]] i audytów niesprawiedliwego traktowania, nie jedynie jednoturowych ekranów toksyczności.
2. **Zachowaj pracę uczenia się.** Bariery ochronne powinny utrzymywać uczniów w rozwiązywaniu, nie tylko w bezpieczeństwie — podpowiedź zamiast odpowiedzi, korekcyjne tarcie i rusztowanie, które podtrzymuje [[cognitive-offloading|produktywny]] wysiłek, a nie go wyłącza.
3. **Zakotwicz w zweryfikowanych treściach** za pomocą RAG i wiedzy o zadaniu autorskiej nauczyciela.
4. **Preferuj dopasowanie nad odmową.** Nagradzaj przewodnictwo i rusztowanie w trenowaniu, zamiast polegać na kruchych regułach odmowy.
5. **Wymagaj nadzoru ludzkiego.** Kontrola jakości z nauczycielem w pętli przed wdrożeniem i ciągły audyt różnicowego traktowania.

- **Bariery ochronne dla tutorskiego nauczania proceduralnego z wbudowanymi regułami.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu i Sun (2026)]] realizują te zasady jako konkretny, audytowalny zestaw barier ochronnych dla tutora matematyki opartego na [[llm|LLM]]: **bramkę poprawności numerycznej** z barierą niepewności, by tutor nigdy nie podejmował nieuzasadnionego zobowiązania epistemicznego, **ograniczenia wyniku** wymuszające zwięzłość i przechodzenie mikro-krokami dla zarządzania obciążeniem poznawczym, **granicę antyspoilerową**, która instytucjonalizuje zasadę najpierw logika, oddając podmiotowość obliczeniową uczniowi, oraz **bramkę pożegnania** kodującą rozróżnienie między autentycznym ukończeniem a przedwczesnym zakończeniem. Reguły te scalono jako odtwarzalne reguły architektury promptów, zwalidowane w pilocie klasowym z 40 studentami — wzór przekładania zasad [[pedagogical-safety|bezpieczeństwa]] na audytowalne, replikowalne bariery ochronne.

## Implikacje dla praktyki

**Dla prowadzących**

- Oceniaj tutora po tym, co uczący się potrafią bez wsparcia, a nie po ich wydajności w sesji. W terenowym [[rct]] tutor GPT-4 pozostawił dokładność ćwiczeń **+48%** wyższą, a jednak kosztował studentów **17%** na późniejszym egzaminie bez nadzoru, a wersja „podpowiedź, nie odpowiedź” zmiotła tę stratę. Każdy sygnał klasowy generowany przy obecności narzędzia jest tym zawyżonym.
- Kiedy nie możesz zmienić narzędzia, zmień to, co jest oceniane bez niego. Miara bez wsparcia jest tym, co w ogóle czyni pytanie o bariery ochronne widocznym.
- Traktuj „życzliwość” jako parametr projektowy z trybem awarii: tutor, który nigdy się nie przeciwstawia ani nie poprawia, może zadowalać uczniów, usuwając zarazem korygującą [[feedback|informację zwrotną]], której uczenie się potrzebuje.

**Dla twórców**

- Wbuduj barierę ochronną w ścieżkę interakcji, a nie w instrukcję promptu, którą zdeterminowany student może zagadać. Wzorzec podpowiedzi zamiast odpowiedzi jest empirycznie popartym domyślnym rozwiązaniem.
- Rozpoznaj, że progi są decyzjami politycznymi, a nie optymalizacjami. Przesunięcie progu toksyczności z 0,3 na 0,7 obniżyło oznaczane prompty z 35,62% do 12,4%; w detektorze oszustw zamieniło 15 fałszywych alarmów i 18 przeoczonych oszustw na 2 i 36. Żaden próg nie usuwa kompromisu, więc ujawnij wybór instytucji, zamiast zakopywać go w stałej.
- Projektuj pod cichą awarię. Szkodliwe awarie to tu nie toksyczne wyniki, lecz tutory, które odpowiadają poprawnie i erodują uczenie się, albo odmawiają równo i utrwalają nierówność.

**Dla badaczy i audytorów**

- Raportuj oceny barier ochronnych wobec wyników bez wsparcia; bariera ochronna, która trzyma się w sesji, a pozostawia uczenie się na płaskim poziomie, jest częściowym sukcesem, który liczby wydajności zniekształcą.
- Audytuj sprawiedliwość wzorców odmowy i wsparcia, bo bariera ochronna stosowana równo wciąż może rozdzielać korzyść nierówno.
- Raportuj użyty próg klasyfikatora obok każdego twierdzenia o bezpieczeństwie, bo raportowany wskaźnik szkody nie jest porównywalny między progami.

## Częste nieporozumienia

**„Bariera ochronna to filtr, który przyczepia się do modelu.”** Bariery ochronne to warstwowy zestaw kontroli obejmujący projektowanie promptów, zakotwiczenie wiedzy, kształtowanie nagród, kontrolę jakości przy wdrożeniu i bieżący audyt, a warstwy nie są wymienne. Filtr treści siedzi na wyniku; wzorzec „podpowiedź, nie odpowiedź” siedzi w promptcie i kształtuje to, co system w ogóle jest skłonny zrobić. W terenowym RCT wersja z barierami ochronnymi wyeliminowała [[ai-misuse-learning-harm|szkodę dla uczenia się]], którą stworzyła wersja nieosłonięta, co jest właściwością projektu interakcji, a nie filtra.

**„Jeśli model nie produkuje szkodliwych treści, system jest bezpieczny dla uczących się.”** Szkoda jest często cicha. Najbardziej niszczące awarie tutorskie to nie toksyczne wyniki, lecz tutory, które odpowiadają poprawnie i erodują uczenie się, albo które odmawiają równo i utrwalają nierówność — awarie, na które ekran toksyczności jest strukturalnie ślepy, bo nic w nich nie jest obraźliwe. Przejście audytu treści jest warunkiem koniecznym raportowanym tak, jakby był wystarczający.

**„Progi barier ochronnych to wybory inżynierskie do dostrojenia.”** Próg jest decyzją polityczną z kosztem dystrybucyjnym. Przesunięcie progu toksyczności z 0,3 na 0,7 obniżyło oznaczane prompty z **35,62% do 12,4%**; w detektorze oszustw zamieniło **15 fałszywych alarmów i 18 przeoczonych oszustw na 2 i 36**. Żaden próg nie usuwa kompromisu — decyduje jedynie, który błąd instytucja preferuje, a ta decyzja należy do instytucji, a nie do domyślnej stałej.

**„Audyt sprawiedliwości to odrębna kwestia od adekwatności barier ochronnych.”** Wzorce odmowy i wsparcia rozdzielają korzyść nierówno nawet wtedy, gdy stosuje się je równo, a średni wskaźnik szkody ukrywa, którzy uczniowie ją ponoszą. Audyt musi być częścią specyfikacji barier ochronnych, a nie badaniem zleconym później.
