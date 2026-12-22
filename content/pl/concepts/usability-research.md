---
title: Badania użyteczności (Usability Research)
type: concept
connected_faqs: [designing-educational-ai-software]
research_method: [system development, user study, interviews]
page_kind: [evaluation]
confidence: high
methods: [usability-research]
connected_concepts: [research-methods-aied, qualitative-research, human-ai-collaboration, student-experience, ai-ed-evaluation, learning-design, design-thinking, intelligent-tutoring]
connected_articles: [icub-humanoid-storytelling-llm-hri-2025, rhaimi-productivemath-2025, supplynet-visual-exploratory-learning, anvil-ai-educational-animations, code-anchor-multi-view-visualization, learn-framework-responsible-genai-pbl-2026, feedback-futures-genai, llm-chatbots-cs-multiple-choice, conversational-ai-agents-umbrella-review-2026, aref-designed-to-fail-agent-usability-typology-2026, woollaston-tammy-usability-effectiveness-translation-practice-2026]
translation_of: concepts/usability-research
source_updated: "2026-12-05T05:43:16-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-02T02:54:11-05:00"
updated: "2026-12-10T22:31:30-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Badania użyteczności** — empiryczne badanie tego, jak użytkownicy wchodzą w interakcję z systemem oprogramowania, oraz jego użyteczności, przydatności i doświadczenia użytkownika (UX). Wywodzące się z interakcji człowiek–komputer (HCI) badania użyteczności oceniają, czy narzędzie edukacyjne oparte na AI jest używalne, łatwe do nauczenia się, wydajne i satysfakcjonujące — cechy, które decydują o tym, czy uczniowie faktycznie je przyjmą i skorzystają z niego. Różnią się od, ale uzupełniają się z [[qualitative-research|badaniem jakościowym]] zjawisk uczenia się i [[quantitative-research|ilościową oceną skuteczności]]: badania użyteczności koncentrują się na *interakcji między osobą a systemem*, a nie na efektach uczenia się jako takich.

## Pytania do rozważenia

- Czy przypominasz sobie narzędzie programowe — edukacyjne lub inne — które było pedagogicznie poprawne lub naprawdę potężne, a jednak przestałeś go używać, bo było mylące lub frustrujące? Ta porażka to dokładnie to, co badania użyteczności próbują wyjaśnić, zanim kosztuje ona uczenie się.
- Częste założenie głosi, że o skuteczności edukacyjnej narzędzia można sądzić po tym, czy poprawiają się wyniki uczenia się. Ale narzędzie może być nieużywalne i wciąż wydawać się „działać" w badaniu, albo używalne, a mimo to nie uczyć. Dlaczego badanie pokazujące przyrosty uczenia się może wciąż przeoczyć, że w praktyce trudno się nim posługiwać?
- Zanim przeczytasz o metodach, jak sam byś sprawdził, czy [[intelligent-tutoring|korepetytor AI]] jest mylący, frustrujący lub podatny na błędy dla uczniów? Co byś faktycznie zrobił lub zaobserwował — i co pomijałby własny raport zadowolenia użytkownika, a wychwyciłaby staranna obserwacja?
- „Myślenie na głos" to metoda podstawowa: użytkownicy mówią swoje myśli podczas pracy, ujawniając w czasie rzeczywistym dezorientację i modele mentalne. Gdybyś był uczniem korzystającym z narzędzia AI, co potrafiłbyś wyrazić o swojej dezorientacji, czego prosta ankieta „czy ci się podobało?" nigdy by nie uchwyciła?
- [[self-report-measures|Samodzielnie raportowane]] zadowolenie może się rozchodzić z obiektywnymi wynikami — ludzie mogą twierdzić, że uwielbiają narzędzie, które potajemnie ich spowalnia, albo nie doceniać takiego, które naprawdę pomaga. Gdzie zaobserwowałeś tę lukę między tym, co ludzie mówią, a tym, co pokazuje ich zachowanie?
- Badania użyteczności mówią, czy narzędzie jest używalne, a nie czy uczy. Jeśli oceniasz narzędzie do uczenia się z AI, jak połączyłbyś dowody użyteczności z dowodami uczenia się — i czego narzędzie, które przechodzi oba testy, wciąż mogłoby nie osiągnąć?

## Wprowadzenie

Badania użyteczności i UX odpowiadają na pytania typu: czy studenci potrafią rozgryźć, jak używać tego korepetytora AI? Czy narzędzie AI jest mylące, frustrujące lub podatne na błędy? Czy pasuje do przepływu pracy nauczycieli lub uczniów? Te pytania są warunkiem wstępnym — a czasem ukrytą przyczyną — [[learning-gains|przyrostów uczenia się]] (lub ich braku) mierzonych w badaniach skuteczności. Narzędzie AI, które jest pedagogicznie poprawne, ale nieużywalne, zawiedzie w praktyce; dowody użyteczności wyjaśniają dlaczego.

## Podstawowe metody

- **Protokoły myślenia na głos.** Użytkownicy werbalizują swoje myśli podczas wykonywania zadań, ujawniając w czasie rzeczywistym rozumienie, dezorientację i modele mentalne. [[code-anchor-multi-view-visualization|Badanie wieloekranowych wizualizacji kodu]] i [[learn-framework-responsible-genai-pbl-2026|rama LEARN]] wykorzystują myślenie na głos, by zrozumieć, jak uczniowie nadają sens narzędziom wspomaganym przez AI; [[feedback-futures-genai|przyszłość sprzężenia zwrotnego]] bada, jak uczniowie przetwarzają informację zwrotną generowaną przez AI.
- **Badania użytkowników.** Ustrukturyzowane, zadaniowe oceny mierzą wydajność, wskaźniki błędów, zadowolenie i ukończenie. [[rhaimi-productivemath-2025|ProductiveMath]] ocenia użyteczność aplikacji [[generative-ai|generatywnej AI]] we wspieraniu nauczania przez [[productive-failure|produktywną porażkę]]; [[supplynet-visual-exploratory-learning|SupplyNet]] przeprowadza badanie użytkowników wizualnego narzędzia do eksploracyjnego uczenia się; [[llm-chatbots-cs-multiple-choice|chatboty LLM w pytaniach testowych z informatyki]] oceniają jakość interakcji.
- **Wywiady i obserwacja.** Jakościowe wywiady o użyteczności i obserwacja uchwytują doświadczenie użytkownika, preferencje i punkty bólu. [[icub-humanoid-storytelling-llm-hri-2025|Badanie użyteczności humanoida opowiadającego historie]] wykorzystuje ustrukturyzowaną ocenę, by zapytać, czy [[parents-and-families|rodzice]] pozwoliliby robotowi na interakcję z dzieckiem; [[genai-architectural-design-studios|AI w pracowniach projektowych]] obserwuje i przeprowadza wywiady ze studentami używającymi AI w autentycznej pracy projektowej.
- **Systematyczna ocena użyteczności.** Ocena heurystyczna, przegląd kognitywny i kwestionariuszowe miary UX (np. SUS) systematycznie oceniają użyteczność według ustalonych kryteriów.

## Jak badania użyteczności pojawiają się w literaturze

- **Ocena narzędzi AI do uczenia się.** [[rhaimi-productivemath-2025|ProductiveMath]], [[supplynet-visual-exploratory-learning|SupplyNet]] i [[anvil-ai-educational-animations|animacje edukacyjne]] są oceniane pod kątem użyteczności i UX.
- **Interakcja człowiek–robot i [[conversational-ai|AI konwersacyjnej]].** [[icub-humanoid-storytelling-llm-hri-2025|Badanie humanoida opowiadającego historie]] jest wyraźnym badaniem użyteczności interakcji napędzanej przez [[llm|LLM]]; [[conversational-ai-agents-umbrella-review-2026|przegląd parasolowy agentów AI konwersacyjnej]] wskazuje użyteczność i jakość interakcji jako powracający temat.
- **Projektowanie i doskonalenie.** Ustalenia o użyteczności zasilają iteracyjne projektowanie (zob. [[design-thinking|myślenie projektowe]] i [[learning-design|projektowanie uczenia się]]), ulepszając narzędzia przed testami skuteczności lub równolegle z nimi.
- **Atrybuty użyteczności jako diagnoza porażki projektowej.** [[aref-designed-to-fail-agent-usability-typology-2026|Aref (2026)]] przekierowuje pięć atrybutów Nielsena — łatwość nauczenia się, wydajność, zapamiętywalność, błędy i satysfakcję — na edukacyjne agenty SI. Jej argument jest taki, że luka w którymkolwiek z nich to porażka uczenia się wpisana w artefakt, a nie niewłaściwe użycie go przez studenta. Typologia jest pojęciowa i nie proponuje żadnych miar.
- **Jedno narzędzie w różnych kontekstach i sufit, który je ogranicza.** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça et al. (2026)]] utrzymali stały obszar, zadanie i narzędzie, zmieniając poziom edukacyjny, więc oceny 144 studentów dotyczące 893 odpowiedzi zwrotnych i 237 raportów porównują konteksty, a nie dyscypliny — i tylko postrzegana trafność różniła się między poziomami. Badanie nazywa też granicę tego typu oceny użytkowników: 72.2 do 86.4 procent studentów miało średnią co najmniej 4 z 5, a autorzy stwierdzają, że ich nieistotne różnice nie ustanawiają równoważności, ponieważ z góry nie ustalono marginesu.
- **Projekt oceniających raportowany jako część wyniku.** [[bespoke-industry-personalized-lecture-videos-2026|Puech et al. (2026)]] zlecili 25 ekspertom dopasowanym dziedzinowo ocenę 92 zregenerowanych wykładów według [[rubrics|rubryki]] zakotwiczonej na „jakości standardowego wykładu [[online-teaching-and-learning|MOOC]]", przypisując każde wideo jednemu recenzentowi (k = 1), aby rozłożyć panel na większą część zbioru wykładów, zamiast zbierać powtórne oceny. Kompromis jest modelowany, a nie ukrywany: model z losowym wyrazem wolnym przypisuje około 35 procent wariancji resztowej recenzentowi (ICC = 0.35), a przedziały są klastrowane po recenzencie, co pozwala panelowi ekspertów zaraportować „87 procent na poziomie progu lub powyżej" z uczciwym zakresem.

## Związek z innymi rodzinami badań

Badania użyteczności dzielą metody zbierania danych z [[qualitative-research|badaniami jakościowymi]] (wywiady, obserwacja, myślenie na głos), ale różnią się *celem*: badania jakościowe interpretują znaczenie i doświadczenie, by budować zrozumienie i teorię, podczas gdy badania użyteczności oceniają artefakt według kryteriów użyteczności/UX. Pokrywają się też z [[ai-ed-evaluation|oceną edukacyjną AI]] (ocena, czy system działa) i z [[educational-measurement|pomiarami edukacyjnymi]] (kwantyfikacją konstruktów użyteczności). Użyteczność jest traktowana jako odrębny, ale powiązany nurt metodologiczny — istotny dla [[human-ai-collaboration|współpracy człowiek–AI]], [[student-experience|doświadczenia studentów]] i projektowania skutecznych narzędzi AI do uczenia się. Zob. [[research-methods-aied|metody badawcze]], by zobaczyć, jak wpisuje się w szerszy krajobraz metod.

## Mocne strony i ograniczenia

- **Mocne strony:** bezpośrednio identyfikują bariery użyteczności, które blokują przyjęcie i uczenie się; dają wykonalne wskazówki projektowe; uzupełniają badania skuteczności i badania jakościowe, wyjaśniając *dlaczego* narzędzie działa lub zawodzi w użyciu; są stosunkowo szybkie i tanie w porównaniu z dużymi eksperymentami.
- **Ograniczenia:** ustalenia o użyteczności nie ustanawiają efektów uczenia się (używalne narzędzie wciąż może nie uczyć); małe próby i specyficzne zadaniowo warunki ograniczają uogólnialność; samodzielnie raportowane zadowolenie może się rozchodzić z obiektywnymi wynikami; zależność od badacza i projektu zadania.

## Częste nieporozumienia

**„Używalny system to dobry system edukacyjny."** Badania użyteczności dotyczą interakcji między osobą a systemem, a nie efektów uczenia się, i te dwie rzeczy rozchodzą się w obu kierunkach: pedagogicznie potężne narzędzie może zostać porzucone z powodu frustracji, a beztarciowe narzędzie może nie nauczyć niczego. Łatwość jest warunkiem użycia, a nie dowodem, że użycie było wartościowe.

**„Użyteczność to czynność wygładzająca na końcu rozwoju."** To rodzina metod z podstawowymi technikami — obserwacja, analiza zadań, myślenie na głos, przegląd heurystyczny — które kształtują projekt, a nie go kończą. Odkrycie tarcia po ustaleniu [[pedagogy|pedagogiki]] zwykle prowadzi albo do przeprojektowania interfejsu wokół problemu, albo do porzucenia narzędzia.

**„Studentom, którzy porzucają narzędzie, brakowało motywacji."** Porzucenie jest często poprawnym odczytem przez użytkownika kosztu interakcji, którego projektant nigdy nie zmierzył. Ponieważ narzędzie, którego nikt nie używa, nie może mieć efektu, wskaźnik porzuceń jest sam w sobie wynikiem edukacyjnym.

**„Testowanie użyteczności to to samo co mierzenie uczenia się."** Odpowiadają na różne pytania i żadne nie zastępuje drugiego; trybem porażki jest traktowanie któregokolwiek z nich jako wystarczającego dla przyjęcia.
