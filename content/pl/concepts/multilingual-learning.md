---
title: Uczenie się wielojęzyczne
connected_resources: [mglearn]
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
translation_of: concepts/multilingual-learning
source_updated: "2026-12-13T10:20:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T22:48:40-05:00"
updated: "2026-12-13T23:03:13-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> Uczenie się wielojęzyczne w edukacji z SI dotyczy tego, jak edukacyjne [[ai-technologies|technologie]] i systemy oparte na LLM wspierają uczących się w różnych językach, dialektach i kontekstach językowych o ograniczonych zasobach — oraz ryzyka wykluczenia językowego, gdy systemy SI są budowane głównie dla języków dominujących.

## Pytania do rozważenia

- Większość modeli SI jest trenowana głównie na językach o dużych zasobach, takich jak angielski. Jeśli myślisz, uczysz się lub jesteś oceniany w innym języku, jak może cię to systematycznie krzywdzić — nawet jeśli narzędzie wydaje się „działać” po angielsku?
- Czego wymaga prawdziwa równość poza samym przetłumaczeniem treści SI na inny język?
- Zautomatyzowane ocenianie może wykazywać stronniczość językową, karząc osoby, dla których język nie jest ojczysty, nawet za to samo rozumowanie. Gdybyś wdrażał ocenianie przez SI, co byś sprawdził, aby upewnić się, że jest sprawiedliwe w różnych językach, a nie tylko dokładne w jednym?
- Języki o ograniczonych zasobach można obsłużyć przez [[llm-training-and-fine-tuning|dostrajanie]] modeli na wyselekcjonowanych korpusach, nawet przy praktycznych ograniczeniach sprzętowych. Jakich kompromisów spodziewałbyś się między wydajnością a wiernością, z jaką model radzi sobie z językiem o ograniczonych zasobach?
- Wielojęzyczna SI musi wykraczać poza tłumaczenie i odzwierciedlać pedagogikę istotną kulturowo — treści odpowiednie językowo *i* kontekstowo. Jak treść doskonale przetłumaczona może wciąż zawieść uczącego się, jeśli ignoruje lokalny kontekst i kulturę?

## Wprowadzenie

Uczenie się wielojęzyczne dotyczy edukacji uczących się, którzy uczą się lub myślą w językach innych niż dominujące, i jest kluczowym wymiarem równości w SI w edukacji: [[generative-ai|generatywna SI]] jest w przytłaczającej mierze trenowana i dostrajana na językach o dużych zasobach, co może systematycznie krzywdzić wszystkich pozostałych. Temat obejmuje pracę techniczną (dostosowywanie modeli do języków o ograniczonych zasobach i korpusów dialektalnych, [[rag|wyszukiwanie]] w językach nie-dominujących), kwestie pedagogiczne ([[culturally-relevant-pedagogy|nauczanie zakorzenione lokalnie]]) i równość strukturalną (kto w ogóle ma dostęp do użytecznej SI edukacyjnej) — co czyni go nierozłącznym od [[digital-divide|podziału cyfrowego]] i [[equity-in-ai-education|równości]].

## Przegląd

Uczenie się wielojęzyczne jest kluczowym wymiarem równości w [[ai-education|SI w edukacji]]. Generatywna SI i [[llm|LLM-y]] są w przytłaczającej mierze trenowane i dostrajane na językach o dużych zasobach, co może systematycznie krzywdzić uczących się, którzy uczą się lub myślą w innych językach. Temat obejmuje wyzwania techniczne (dostosowywanie modeli do języków o ograniczonych zasobach, korpusy dialektalne, [[rag|RAG]] w językach nie-dominujących), kwestie [[pedagogy|pedagogiczne]] (nauczanie istotne kulturowo i zakorzenione lokalnie) oraz równość strukturalną (kto w ogóle ma dostęp do użytecznej SI edukacyjnej).

## Podejścia techniczne

- **Dostrajanie dla języków o ograniczonych zasobach:** Nwogo et al. (2026) [[multilingual-adaptive-learning-nigeria-2026|dostroili model LLM dostrojony do instrukcji na wyselekcjonowanym korpusie nigeryjskiego pidżinu]] w ramach platformy [[adaptive-learning|uczenia adaptacyjnego]] i systematycznie przeanalizowali kompromisy kwantyzacji (4/5/8-bit) między wiernością semantyczną a wydajnością obliczeniową — pokazując, że języki o ograniczonych zasobach można obsłużyć przy praktycznych ograniczeniach sprzętowych. Zob. też [[bilingual-llm-lecture-companion-srl-2026|dwujęzycznego towarzysza wykładów opartego na LLM]] w kontekście [[self-regulated-learning|uczenia samoregulowanego]].
- **Równość korpusów i danych:** budowanie wyselekcjonowanych korpusów (np. nigeryjski pidżin, indyjskie systemy wiedzy przez [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]) to powracająca strategia umożliwiania modelom generowania tekstu w językach uczących się.
- **[[speech-and-voice-technologies|Głosowe]] konteksty ustne:** [[kutti-ai-voice-first-learning-companion|towarzysze nastawieni najpierw na głos]] i [[structural-silence-underrepresented-language-ai-2026|analizy ciszy strukturalnej]] dotyczą kontekstów, w których tekstowa SI zawodzi użytkowników języków niedoreprezentowanych.

## Równość i pedagogika

Wielojęzyczna SI musi wykraczać poza tłumaczenie i odzwierciedlać [[culturally-relevant-pedagogy|pedagogikę istotną kulturowo]] — generując treści odpowiednie językowo i kontekstowo. Badania nad [[llm-cultural-relevance-k12|istotnością kulturową LLM w K-12]] i [[scaffolding-critical-engagement-genai-minority-students|krytycznym zaangażowaniem w GenAI wśród studentów z mniejszości]] pokazują, że dopasowanie językowe i kulturowe kształtuje to, czy studenci rzeczywiście odnoszą korzyści. Jeśli pozostanie nierozwiązana, stronniczość monolingwalna w SI pogłębia [[digital-divide|podział cyfrowy]] i podważa [[equity-in-ai-education|równość]] na całym [[global-south|Globalnym Południu]].

Audyt zasad SI związanych z edukacją w 28 australijskich uniwersytetach wykazał, że żaden z tych 28 nie odnosi się do studentów wywodzących się ze środowisk nieangielskojęzycznych. Jedyne wzmianki o języku to dozwolone użycie na Edith Cowan i zakaz tłumaczenia przez SI na Bond, co pozostawia tę kwestię poszczególnym kursom, a nie zasadzie instytucjonalnej ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

Translanguaging to możliwość, którą generatywne [[conversational-ai|czatboty]] dodają, a której wcześniejsze narzędzia językowe nie miały. W [[meta-analysis-systematic-review|przeglądzie systematycznym]] 24 badań uczący się prosili o skontekstualizowane frazy i wyjaśnienia we własnym języku jako pomost do języka docelowego — użycie, które autorzy przeglądu klasyfikują jako nową pod-możliwość, a nie odświeżoną ([[genai-chatbots-language-learning-affordances-review-2026|Lopez i Arabadzhy (2026)]]).

Koszt językowy wdrożenia narzędzia jest mierzalny: [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] stwierdzili, że uczący się angielskiego spędzali istotnie więcej czasu na samouczku budowania agenta z rusztowaniem niż rodzimi użytkownicy języka, podczas gdy otwarte zadanie projektowe nie wykazało różnicy.

Angielski dominuje nawet tam, gdzie na co dzień używa się czterech języków. Wśród 42 studentów na Curaçao i Arubie dwie trzecie wskazało angielski jako preferowany język dla SI, a tylko sesje z GPT przesunęły się w stronę papiamento, gdy rozmowa stawała się lokalna ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush et al. (2026)]]).

**Języki bez wsparcia to ściana strukturalna, a nie problem promptowania.** W wywiadach z 30 nauczycielami K-12 z Republiki Południowej Afryki, Tajwanu i Stanów Zjednoczonych ośmiu nie potrafiło uzyskać użytecznego wyniku w sepedi, sesotho lub afrikaans, a tajwańska nauczycielka nie potrafiła uzyskać żadnego z dwóch języków lokalnych ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao i in. (2026)]]). Autorzy nazywają lukę między domyślnym repertuarem kulturowym modelu a wymaganiami klasy **dystansem kulturowym** i oceniają go wysiłkiem, jaki nauczyciel wkłada, i tym, czy ten wysiłek daje użyteczny wynik. Drobne poprawki oznaczają niski dystans, uparte przepromptowywanie średni, a brakujące języki, niezdigitalizowaną wiedzę i filtry treści wysoki, którego żaden wysiłek nauczyciela nie zamyka. Dystans przylega do zadania, a nie do narzędzia czy kultury, więc ten sam nauczyciel sytuował się na kilku poziomach.

## Stronniczość w ocenianiu

Kwestie wielojęzyczne dotyczą też [[automated-assessment|zautomatyzowanego oceniania]]: [[ai-scoring-language-bias-physics|ocenianie przez SI może wykazywać stronniczość językową]] (np. w [[physics-education|fizyce]]), karząc osoby, dla których język nie jest ojczysty. Zapewnienie sprawiedliwości narzędzi oceniania w różnych językach jest częścią [[assessment-validity|trafności oceniania]].

Ocenianie porównawcze oparte na LLM to przypadek, w którym stronniczość podążała za ludzkim punktem odniesienia, a nie za modelem: oceny tekstów informacyjnych z klas 3–6 zbiegały się z [[rubrics|kryteriami]] badaczy (r = .59–.73) i wykazywały wzorce stronniczości predykcyjnej wobec uczących się wielojęzycznych podobne do oceniania ludzkiego, bez dowodów, że większa zdolność modelu lub jego koszt poprawiały trafność ([[llm-comparative-judgment-writing-screening-2026|Mercer i Reed (2026)]]).

## Konsekwencje dla nauczycieli w kontekstach wielojęzycznych

- **Rozciągnij SI na języki uczących się, nie tylko na angielski.** Dostrajaj lub konfiguruj modele dla języków o ograniczonych zasobach i nie-dominujących ([[multilingual-adaptive-learning-nigeria-2026|platforma nigeryjskiego pidżinu]]), zamiast wymuszać narzędzia wyłącznie angielskie; w miarę możliwości łącz SI z [[rag|RAG]] i lokalnymi korpusami.
- **Chroń ocenianie przed stronniczością językową.** [[ai-scoring-language-bias-physics|Ocenianie przez SI]] może karać osoby, dla których język nie jest ojczysty — stosuj ocenę świadomą językowo lub moderowaną przez człowieka, aby chronić [[assessment-validity|trafność oceniania]] i [[equity-in-ai-education|sprawiedliwość]].
- **Odzwierciedlaj kulturę i kontekst, nie tylko tłumaczenie.** Wielojęzyczna SI musi wykraczać poza tłumaczenie ku [[culturally-relevant-pedagogy|pedagogice istotnej kulturowo]] — generuj treści odpowiednie językowo i kontekstowo ([[llm-cultural-relevance-k12|istotność kulturowa w K-12]]).
- **Połącz SI z wielojęzycznymi strukturami wsparcia.** Używaj trybów głosowych i ustnych ([[kutti-ai-voice-first-learning-companion|towarzysze nastawieni najpierw na głos]]) tam, gdzie tekstowa SI zawodzi, i wspieraj [[self-regulated-learning|samoregulację]] w kontekstach dwujęzycznych ([[bilingual-llm-lecture-companion-srl-2026|dwujęzyczny towarzysz wykładów]]).
- **Uważaj na podział cyfrowy.** Stronniczość monolingwalna w SI pogłębia [[digital-divide|podział cyfrowy]] i podważa dostęp na całym [[global-south|Globalnym Południu]] — planuj sprawiedliwą infrastrukturę i dostęp równolegle z wyborem narzędzi.

- **Praca adaptacyjna spada na nauczyciela.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding i Liu (2026)]] stwierdzili, że nauczyciele akademiccy języków innych niż angielski rutynowo dostosowują prompty, poprawiają język modelu, rekontekstualizują treści kulturowo i zmieniają narzędzia. Praca ta jest narzucona przez hierarchię językową, a nie przez słabe kompetencje cyfrowe, i jest niewidoczna w statystykach przyjęcia, które liczą tylko, czy narzędzie zostało użyte.

## Częste nieporozumienia

- **„Język docelowy powinien dominować od pierwszego dnia.”** W **przeglądzie systematycznym 24 badań** uczący się prosili o **skontekstualizowane frazy i wyjaśnienia we własnym języku jako pomost do języka docelowego** — użycie, które autorzy przeglądu klasyfikują jako rzeczywiście nową pod-możliwość, a nie obejście. Wsparcie w języku ojczystym działało jako [[scaffolding|rusztowanie]], a nie jako unikanie.
- **„Ocenianie języka przez SI jest stronnicze wobec piszących wielojęzycznie.”** Tutaj stronniczość podążała za **ludzkim punktem odniesienia, a nie za modelem**: ocenianie porównawcze oparte na LLM tekstów informacyjnych z **klas 3-6 zbiegło się z kryteriami badaczy (r = .59-.73)** i wykazywało ten sam wzorzec co oceniający ludzcy. To nie jest dowód sprawiedliwości w kategoriach absolutnych — to dowód, że model nie wprowadził nowego zniekształcenia na wierzch istniejącego.
- **„Wartościowa jest ta część, która dotyczy jakości tłumaczenia.”** Użycie pomostowe jest wyjaśniające i usytuowane, a nie zastępcze. Narzędzie, które zastępuje własną produkcję uczącego się, usuwa praktykę, którą most miał umożliwić.
