---
title: Uczenie się oparte na dociekaniu (Inquiry-Based Learning)
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, inquiry-based-learning, metacognition, problem-based-learning, scaffolding, self-regulated-learning]
technology: [generative-ai]
discipline: [stem education]
confidence: high
connected_concepts: [problem-based-learning, project-based-learning, active-learning, critical-thinking, metacognition, self-regulated-learning, scaffolding, cognitive-offloading, generative-ai, llm, stem-education, collaborative-learning, higher-ed, k-12, productive-failure]
connected_articles: [jiang-chatgpt-inquiry-steam-review-2026, dai-chatbots-problem-posing-primary-2026, luo-ibl-patterns-llm-bloom-2026, mujib-ai-ibl-creative-math-2026, zhao-genai-higher-order-thinking-meta-2026, niri-steam-ai-literacy-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, ai-supported-inquiry-photosynthesis-respiration-2026, ai-information-extraction-undergraduate-thesis-2026, ai-assisted-inquiry-ssi-climate, geoscience-field-learning-genai-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026, yahya-generative-ai-inquiry-based-learning-review-2026, chang-harnessing-generative-facilitate-epistemic-understanding-2026]
translation_of: concepts/inquiry-based-learning
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T21:17:13-05:00"
updated: "2026-12-10T22:00:20-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Uczenie się oparte na dociekaniu (IBL)** — [[pedagogy|pedagogika]] skoncentrowana na uczniu, w której uczniowie rozwijają rozumienie, formułując pytania, samodzielnie eksplorując i konstruując wiedzę w cyklu dociekania, refleksji i rewizji, przy czym nauczyciel raczej [[scaffolding|rusztuje]], niż wykłada. W erze SI ta oparta na pytaniach i skoncentrowana na eksploracji struktura IBL znalazła się w centrum uwagi: [[generative-ai|generatywna SI]] i narzędzia [[llm|LLM]] mogą służyć jako interaktywni „współdociekający", którzy wspierają stawianie pytań i badanie — ale tylko wtedy, gdy zaprojektowano je tak, by chronić pracę poznawczą dociekania, a nie ją omijać.

## Pytania do rozważenia

- Uczenie się oparte na dociekaniu koncentruje się na pytaniach stawianych przez uczniów i na samym procesie dociekania. Czym różni się uczenie się napędzane własnym pytaniem od uczenia się napędzanego pytaniem kogoś innego?
- Pytanie brzmi, czy SI służy jako „współdociekający" wspierający twoje badanie, czy jako substytut, który omija pracę poznawczą. Kiedy używasz SI do zgłębiania pytania, kto właściwie prowadzi dociekanie?
- Dowody na dociekanie wspierane przez SI są mieszane: w jednym badaniu poprawiło ono twórcze wyniki i postawy, ale nie krytyczne [[problem-solving|rozwiązywanie problemów]], a w innym pogłębiło rozumienie pojęciowe bez wzmacniania [[ai-literacy|kompetencji w zakresie SI]]. Co to mówi o tym, co SI sama może rozwinąć, a czego nie?
- Jeśli traktowanie wyników SI jako autorytatywnych grozi nadmiernym poleganiem i powierzchownymi wnioskami, jak nauczyć uczniów oceniać odpowiedzi generowane przez SI w ramach cyklu dociekania?
- Dociekanie łączy się z produktywnym niepowodzeniem: uczniowie eksplorują przed nauczaniem, więc sam wysiłek przygotowuje uczenie się. Jak SI, która wstrzymuje odpowiedzi i wywołuje wiele prób, mogłaby wspierać ten wysiłek, zamiast go usuwać?
- Jaka jest rola facylitatora, gdy SI obniża próg zadawania pytań? Jeśli uczniowie mogą natychmiast otrzymać odpowiedź, co nauczyciel musi teraz rusztować, czego wcześniej nie musiał?

## Wprowadzenie

Uczenie się oparte na dociekaniu koncentruje się na pytaniach stawianych przez uczniów i na samym procesie dociekania, przechodząc zazwyczaj przez fazy (orientacja → konceptualizacja → badanie → dyskusja → wniosek). Jest to szersza rodzina, w której często zagnieżdżają się [[problem-based-learning|uczenie się oparte na problemach]] i [[project-based-learning|uczenie się oparte na projektach]]: IBL kładzie nacisk na *proces stawiania pytań i odkrywania*, PBL na źle ustrukturyzowany *problem*, a uczenie się oparte na projektach na namacalny *artefakt*.

## Jak uczenie się oparte na dociekaniu pojawia się w badaniach

**SI jako współdociekający.** [[meta-analysis-systematic-review|Przegląd systematyczny]] zastosowań ChatGPT w uczeniu się opartym na dociekaniu w STEAM ([[jiang-chatgpt-inquiry-steam-review-2026|Jiang i wsp. (2026)]], 24 badania) wykazał, że ChatGPT używano głównie w fazach konceptualizacji, badania i dyskusji — jako narzędzie uczenia się, korepetytor, rówieśnik w uczeniu się, ekspert dziedzinowy i asystent [[teacher-role|nauczania]]. To zastosowanie poprawiło wyniki, [[critical-thinking|krytyczne myślenie]], [[student-engagement|zaangażowanie]] i motywację, stwarzając jednocześnie ryzyko nadmiernego polegania, [[hallucination-risk|halucynacji]] i powierzchownych wniosków, gdy wyniki traktuje się jako autorytatywne.

**Stawianie problemów jako punkt wyjścia.** Quasi-eksperyment z 97 trzecioklasistami ([[dai-chatbots-problem-posing-primary-2026|Dai i wsp., 2026]]) pokazał, że [[conversational-ai|czatboty]] GenAI istotnie przewyższyły wyszukiwarki w stawianiu problemów przyrodniczych, poprawiając jakość pytań i tworząc bardziej zintegrowane epistemiczne [[network-analysis|sieci]], przy jednoczesnym obniżeniu obciążenia poznawczego.

**Wzorce na poziomach poznawczych w IBL napędzanym przez LLM.** Badanie eksploracyjne 117 transkrypcji wywiadów i zapisów interakcji ([[luo-ibl-patterns-llm-bloom-2026|Luo i wsp.]]) zidentyfikowało 14 wzorców interakcji na poziomach poznawczych Blooma, pokazując, jak wcześniejsza wiedza uczniów kształtuje korzystanie z LLM, i wskazując na potrzebę rusztowania ukierunkowanego na wyższe etapy myślenia oraz ograniczającego nadmierne poleganie.

**Dowody na wyniki są mieszane.** Eksperyment z IBL wspieranym przez SI w [[math-education|matematyce]] ([[mujib-ai-ibl-creative-math-2026|Mujib i wsp.]]) poprawił twórcze wyniki matematyczne i postawy, ale nie umiejętności krytycznego rozwiązywania problemów — co sugeruje, że SI-IBL wspiera głównie [[creativity|kreatywność]] i rozwój [[affective-computing|afektywny]]. Metaanaliza 29 eksperymentów ([[zhao-genai-higher-order-thinking-meta-2026|Zhao i wsp.]]) wykazała, że GenAI ma umiarkowany pozytywny wpływ na myślenie wyższego rzędu, najsilniejszy w rozwiązywaniu problemów, przy czym najbardziej korzystają uczniowie z interwencji trwających 8–16 tygodni i o wyższym poziomie [[self-regulated-learning|samoregulowanego uczenia się]]. Quasi-eksperyment z 48 przyszłymi nauczycielami przedmiotów przyrodniczych w Turcji ([[ai-supported-inquiry-photosynthesis-respiration-2026|Aydın]]) z użyciem 8-tygodniowego programu kierowanego dociekania wspieranego przez SI (integrującego uczenie się oparte na problemach i na projektowaniu) wykazał istotne przyrosty w układzie grupa–czas w rozumieniu pojęciowym fotosyntezy i oddychania komórkowego, ale *żadnego* istotnego efektu na kompetencje w zakresie SI ani na postrzegane [[computational-thinking|myślenie obliczeniowe]] — dowód, że SI-IBL może pogłębiać rozumienie dziedzinowe, podczas gdy rozwój kompetencji w zakresie SI i CT wymaga bardziej eksplicytnego, ukierunkowanego projektu.

[[ai-assisted-inquiry-ssi-climate|Gousopoulos (2026)]] wyodrębnił wkład SI z samego dociekania w trójgrupowym badaniu klimatycznym: dociekanie wspierane przez SI uzyskało większy przyrost niż grupy prowadzące samo dociekanie w podejmowaniu decyzji (d = 0.69), z największymi przyrostami w monitorowaniu i adaptacyjnym zarządzaniu (d = 1.37), podczas gdy podstawowe zbieranie danych poprawiło się równie we wszystkich warunkach.

**[[equity-in-ai-education|Równość]] i kontekst.** Ramy koncepcyjne łączą współprojektowanie z generatywną SI z [[open-education|otwartymi praktykami edukacyjnymi]], aby wspierać nauczanie STEM prowadzone przez dociekanie w kontekstach ubogich w zasoby, wykorzystując generowane przez SI, [[multilingual-learning|wielojęzyczne]], kontekstowo trafne [[simulation|symulacje]].

**Porównywanie dowodów wspierane przez SI.** [[ai-information-extraction-undergraduate-thesis-2026|An i współpracownicy (2026)]] pokazują, jak system ekstrakcji informacji oparty na SI przesuwa przegląd literatury [[undergraduate-education|na studiach licencjackich]] od streszczania ku **organizacji i porównywaniu dowodów** — uczniowie przechodzą od izolowanej lektury do porównywania badań i uzasadniania opartego na dowodach, wspierając uczenie się oparte na badaniach i ukończenie pracy dyplomowej. To konkretyzuje, jak [[generative-ai|SI]] może rusztować procesy dociekania w badaniach licencjackich na kierunkach [[stem-education|STEM]].

## Dlaczego uczenie się oparte na dociekaniu ma znaczenie dla integracji SI

Oparta na pytaniach, skoncentrowana na procesie struktura IBL jest naturalnym miejscem produktywnego korzystania z SI: uczniowie uczą się *z* SI jako partnerem, a nie *od* niej jako substytutu. Dowody zbiegają się wokół jednego napięcia: SI może obniżyć tarcie w pozyskiwaniu informacji i formułowaniu pytań (zmniejszając [[cognitive-offloading|obciążenie poznawcze]] i umożliwiając głębszą [[reflection|refleksję]]), ale bez rusztowania projektowego grozi nadmiernym poleganiem i omijaniem poznania wyższego rzędu. Rola facylitatora, projekt rusztowań i eksplicytne nauczanie umiejętności oceny to dźwignie decydujące o tym, czy SI pogłębia dociekanie, czy je wypiera.

Jedno badanie zastępuje facylitatora, zamiast dodawać narzędzie obok niego. W czterotygodniowym kursie farmakologii 136 studentów drugiego roku medycyny podzielono między uczenie się oparte na problemach prowadzone przez facylitatora i przez SI. Obie grupy uzyskały istotny przyrost w testach wielokrotnego wyboru przed/po, a różnica międzygrupowa nie była istotna (p = 0.474), ale grupy prowadzone przez facylitatora uzyskały wyższe wyniki w krytycznym myśleniu (14.75 wobec 13.09, p < 0.001) oraz w [[group-work|ocenie grupowej]] według [[rubrics|rubryki]] (26.51 wobec 24.74, p = 0.035) ([[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty i Rao, 2026]]). Wyniki dociekania rozdzieliły się według rodzaju: wiedza przedmiotowa przetrwała substytucję, a proces rozumowania nie — i to właśnie znaczy powiedzieć, że facylitator jest dźwignią.

### Produktywne niepowodzenie a dociekanie

[[productive-failure|Produktywne niepowodzenie (PF)]] to najbardziej ustrukturyzowany kuzyn uczenia się opartego na dociekaniu: uczniowie zgłębiają problemy i generują rozwiązania *przed* bezpośrednim nauczaniem, a następnie konsolidują. Oba podejścia dzielą założenie, że próby generowane przez uczniów (nawet nieudane) [[prior-knowledge|aktywizują wcześniejszą wiedzę]] i przygotowują uczniów do uczenia się z nauczania. [[research-methods-aied|Badania]] nad PF w erze SI zaostrzają pytanie o to, jak SI powinna rusztować dociekanie bez jego zwierania: [[kim-ai-productive-failure-adult-2026|Kim i wsp. (2026)]] wyprowadzają zasady projektowania SI chroniące wysiłek poprzez eksplorację problemu i generowanie rozwiązań; [[puech-pedagogical-steering-llm-productive-failure-2025|Puech i wsp. (2025)]] pokazują, że korepetytorów opartych na LLM można sterować tak, by wstrzymywali odpowiedzi i wywoływali wiele prób; zadania [[lukesova-clue-before-correction-2026|wskazówka przed korektą]] ilustrują rusztowanie oparte na wskazówkach (a nie bezpośrednie), które pozostawia uczniom wykonanie rozumowania. Łączą one dociekanie i PF z szerszym imperatywem, że SI nie może usuwać [[desirable-difficulties|produktywnego wysiłku]], przez który tworzy się trwałe uczenie się.

Esej wprowadza rozróżnienie, które sekwencja [[productive-failure|produktywnego niepowodzenia]] pozostawia otwarte: między wstrzymaniem mapy a wstrzymaniem nauczania. Bauschard przyznaje rację Kirschnerowi, Swellerowi i Clarkowi w kwestii nowicjuszy — uczeń, który ma ocenić chemiczną odpowiedź maszyny, najpierw musi zostać nauczony chemii — więc ustalona wiedza nie jest tym, co dociekanie odracza. Tym, co dorosły wstrzymuje, jest rama odziedziczonych założeń, w tym wszelka prognoza o tym, ile praca będzie warta, podczas gdy wiedza potrzebna do podjęcia pytania jest nauczana wprost. Wstrzymanie mapy staje się wtedy decyzją o tym, którą ramę usunąć, a nie decyzją o tym, by uczyć mniej ([[bauschard-education-agi-world-pedagogy-standing-2026|Bauschard, 2026]]).

W plenerowych warunkach terenowych ten sam imperatyw staje się przestrzenny: GenAI może wstępnie ustrukturyzować to, co uczniowie zauważą, zanim zetkną się z dowodami, więc sekwencja „najpierw teren", która wstrzymuje generowane wyjaśnienie do czasu zapisania obserwacji i wstępnych interpretacji, chroni dociekanie ([[geoscience-field-learning-genai-2026|Choi, 2026]]).

**Mapa 66 badań umieszcza generatywną SI obok fazy badania, a najrzadziej przy orientacji.** [[yahya-generative-ai-inquiry-based-learning-review-2026|Yahya i wsp. (2026)]] zakodowali użycie GenAI na pięciu fazach dociekania i stwierdzili, że wsparcie raportowano najczęściej w fazie badania (45 badań, 68.2%), następnie wniosku (29, 43.9%), dyskusji (28, 42.4%) i konceptualizacji (27, 40.9%), a na końcu orientacji (20, 30.3%). Jedenaście badań obejmowało wszystkie pięć faz, 19 obejmowało jedną, a dziewięć nie wskazało żadnej. Tylko 8 badań (12.1%) mierzyło umiejętności dociekania, a 4 z nich miały warunek porównawczy, więc jest to mapa tego, gdzie umieszczono narzędzia, a nie tego, co zyskało dociekanie.

## Częste nieporozumienia

**„SI naturalnie pasuje do uczenia się opartego na dociekaniu, bo oba są eksploracyjne."** Dopasowanie zależy całkowicie od projektu: [[generative-ai|generatywna SI]] i narzędzia [[llm|LLM]] mogą służyć jako interaktywni współdociekający wspierający stawianie pytań i badanie **tylko wtedy, gdy zaprojektowano je tak, by chronić własność pytania po stronie ucznia**. Użyte inaczej sprawiają, że eksplorujący uczeń podąża za odpowiedzią, zamiast prowadzić dociekanie, a z zewnątrz oba przypadki wyglądają podobnie.

**„Każda SI dodana do jednostki dociekaniowej ją poprawia."** Wkład SI trzeba wyizolować od samego dociekania. [[ai-assisted-inquiry-ssi-climate|Gousopoulos (2026)]] zrobił to w projekcie trójgrupowym w badaniu klimatycznym: dociekanie wspierane przez SI uzyskało większy przyrost niż grupy prowadzące samo dociekanie w **podejmowaniu decyzji (d = 0.69)**, a dowód ulokowano w konkretnym wyniku, a nie w ogólnej wyższości podejścia.

**„Dociekanie z definicji jest niestrukturyzowane."** Nauczyciel rusztuje, a struktura tkwi w projekcie pytań i w cyklu refleksji, a nie w przekazie treści. Usunięcie rusztowania nie czyni dociekania bardziej autentycznym; czyni je dociekaniem bez rusztowania.

**„Pytania uczniów będą dobrze sformułowane, jeśli uczniowie są zainteresowani."** Generowanie wykonalnego pytania to właśnie rozwijana umiejętność, dlatego system, który dostarcza dobre pytania, wykonał tę umiejętność dociekania, której ta aktywność ma nauczać.
