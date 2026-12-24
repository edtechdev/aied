---
title: Pedagogika odpowiednia kulturowo (Culturally Relevant Pedagogy)
type: concept
foundations: [ai-literacy, curriculum-design]
technology: [generative-ai, intelligent-tutoring, llm]
ethics: [equity-in-ai-education, inclusive-learning]
audience: [learners]
level: [k 12, higher ed]
confidence: high
connected_concepts: [equity-in-ai-education, curriculum-design, ai-literacy, k-12, teacher-ai-competency, teacher-role, bias-mitigation, critical-pedagogy, human-in-the-loop-ai, student-experience, higher-ed, language-learning, cs-education, pedagogy]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, llm-cultural-relevance-k12, civic-education-ai-lesson-plans, ojeda-ramirez-community-based-ai-learning, genai-minoritized-knowledges-disability, nsmq-riddles-science-math-benchmark, cross-cultural-student-perceptions-genai-computing, international-students-conversational-ai-adaptation, connected-ai-lesson-planning-vietnam, culturally-aware-student-stress-chatbot-2026, hsu-genai-international-critical-peer-2026, williams-exploring-potential-low-barrier-tools-2026, natasya-development-iftar-learning-integrated-ethno-2026, andersen-indigenous-personas-genai-2026]
translation_of: concepts/culturally-relevant-pedagogy
source_updated: "2026-11-22T12:23:33-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
contributors: [editor]
created: "2026-12-01T18:33:38-05:00"
updated: "2026-12-01T18:33:38-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Pedagogika odpowiednia kulturowo** — wprowadzona przez Glorię Ladson-Billings (1995), stawia w centrum [[curriculum-design|projektowania programu nauczania]] odniesienia kulturowe uczniów z grup zmarginalizowanych. Opiera się na trzech filarach: **sukcesie akademickim** (rygorystyczne standardy, które honorują tożsamość kulturową), **kompetencji kulturowej** (krytyczna świadomość kultury i władzy) oraz **[[critical-pedagogy|świadomości społeczno-politycznej]]** (wzmacnianie uczniów w kwestionowaniu niesprawiedliwych systemów). Gdy narzędzia AI wchodzą do klas, CRP stała się centralną soczewką do oceny, czy [[generative-ai|AI]] wzmacnia, czy wymazuje wiedzę kulturową grup niedominujących.

## Pytania do rozważenia

- Pedagogika odpowiednia kulturowo opiera się na sukcesie akademickim, kompetencji kulturowej i świadomości społeczno-politycznej. Który z tych filarów najtrudniej osiągnąć za pomocą narzędzi AI — i dlaczego?
- Jedno badanie wykazało, że 94% generowanych przez AI konspektów lekcji nie zawierało żadnych dostrzegalnych treści wielokulturowych, a niemal żaden nie osiągnął poziomu transformacji ani działania społecznego. Jeśli AI domyślnie tworzy treści monokulturowe, czyją odpowiedzialnością jest wniesienie brakujących perspektyw?
- Dane treningowe AI są w przeważającej mierze zachodnie i anglojęzyczne. Co to znaczy, że system „aktywnie marginalizuje” sposoby poznania — i czym to różni się od zwykłego braku dostępu?
- Uczenie się z AI oparte na społeczności proponuje, by epistemologie wyniesione z własnego doświadczenia uczących się były standardem oceny wyników AI, a odmowa i nieużywanie były traktowane jako uzasadnione reakcje. Jak umieściłbyś wiedzę społeczności w centrum jako sędziego trafności i szkodliwości AI?
- Dane osadzone kulturowo mogą radykalnie poprawić trafność AI — jeden zbiór danych o wiedzy indyjskiej przesunął mały model z poziomu bliskiego zeru do rywalizacji ze znacznie większym modelem ogólnym. Jeśli lekarstwem są lepsze dane, kto powinien je tworzyć i do kogo powinny należeć?
- Międzykulturowe badanie wykazało, że identyczne zachowania związane z korzystaniem z AI oceniano jako [[ethics|etyczne]] w jednym kraju, a nieetyczne w innym, niezależnie od pisemnej polityki. Co to mówi o próbach regulowania korzystania z AI jednolitymi zasadami?

## Wprowadzenie

## Dwustronna rola AI w CRP

AI może wspierać nauczycieli w czynieniu nauczania kulturowo responsywnym, ale jej domyślne wyniki niosą też ryzyko **wzmacniania dominujących narracji**, gdy pozostawi się je bez podpowiedzi.

- **Wsparcie dla nauczycieli:** Wang i in. (2025) zbudowali **CulturAIEd**, system oparty na [[llm|LLM]], który pomaga nauczycielom [[k-12|K-12]] projektować kulturowo responsywne zajęcia z [[ai-literacy|kompetencji w zakresie AI]], łącząc dane demograficzne uczniów ze wskazówkami opartymi na [[rubrics|rubrykach]] (lista kontrolna CRT wbudowana w generowanie). W pilocie z czterema nauczycielami **zwiększył pewność siebie nauczycieli** w dostrzeganiu okazji do kulturowej responsywności i w modyfikowaniu istniejących zajęć, przy czym 78% uznało sugestie AI za pomocne w urozmaicaniu materiałów. Narzędzie bezpośrednio adresuje bariery czasu, szkolenia i zasobów, które blokują wdrażanie CRP.
- **Stopniowy proces adaptacji, a nie jeden prompt.** Pilot CulturAIEd prowadził nauczycieli przez samodzielną adaptację, korektę z listą kontrolną, a następnie udoskonalanie wspierane narzędziem, a autorzy ostrzegają, że modele trenowane na szerokich danych mogą powielać kulturowe stereotypy, więc wynik pozostaje szkicem do korekty w oparciu o wiedzę o własnych uczniach ([[llm-cultural-relevance-k12|Wang i in., 2025]]).
- **Ryzyko monokulturowych treści:** [[civic-education-ai-lesson-plans|Trust i in. (2025)]] przeanalizowali 310 generowanych przez AI konspektów lekcji wiedzy o społeczeństwie (2,230 aktywności): **94% nie zawierało żadnych dostrzegalnych treści wielokulturowych**, a spośród 144, które je zawierały, 137 plasowało się na najniższym poziomie „Additive” — **tylko jeden osiągnął „Transformation”, a żaden nie osiągnął „Social Action”.** Wszystkie trzy [[conversational-ai|chatboty]] tworzyły strukturalnie identyczne, monokulturowe szablony lekcji. To konkretny dowód, że AI domyślnie homogenizuje program nauczania, jeśli [[teacher-ai-competency|nauczyciele]] aktywnie nie interweniują.

## Marginalizacja epistemiczna w systemach AI

Poza generowaniem lekcji CRP łączy się z głębszą krytyką: dane treningowe i procesy projektowania AI kodują zachodnie, anglojęzyczne ramy epistemiczne, które marginalizują inne sposoby poznania.

- **Kolonialność epistemiczna:** Tali-Otmani (2026) przekonuje, że systemy GenAI nie są epistemicznie neutralne — dane treningowe zdominowane przez perspektywę zachodnią **aktywnie marginalizują wiedzę grup mniejszościowych**, wytwarzając „podwójną marginalizację” uczniów [[inclusive-learning|z niepełnosprawnościami]], których epistemologie są zarówno niedoreprezentowane w danych treningowych, jak i wykluczone z projektowania. Rozszerza to rozmowę o [[equity-in-ai-education|równości]] z kwestii *dostępu* na kwestię *czyja wiedza jest walidowana*.
- **Redystrybucja władzy epistemicznej:** [[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez, Gyles i Peppler (2026)]] proponują **uczenie się z AI oparte na społeczności**, ramy, które przenoszą epistemologie wyniesione z doświadczenia i ze społeczności uczących się na pozycję standardu oceny wyników AI. Ich trzy zobowiązania — **epistemiczne [[llm-training-and-fine-tuning|dostrajanie]]**, **redystrybucja władzy** i **[[situated-learning|sytuowane]] rozeznanie** — kalibrują zaufanie wobec lokalnych historii i ekspertyzy społeczności, traktując odmowę i strategiczne nieużywanie jako uzasadnione reakcje CRP na AI.

## Dane i ewaluacja osadzone kulturowo

Szereg prac zajmuje się lukami w *treści* i *ewaluacji*, które stoją za CRP.

- **Dane treningowe spoza Zachodu:** IKS-Instruct dostarcza **zbiór instrukcji [[multilingual-learning|wielojęzycznych]] liczący 24,795 przykładów** do [[teacher-role|nauczania]] LLM indyjskich systemów wiedzy w siedmiu [[language-learning|językach]] i 41 technikach [[pedagogy|pedagogicznych]]. Kompaktowy model 7B dostrojony do dziedziny osiągnął medianę oceny sędziego 6.39 (wobec 6.54 dla znacznie większego modelu ogólnego) — podczas gdy model bazowy uzyskał **blisko zera** w wymiarach specyficznych dla IKS, co pokazuje, jak bardzo dane osadzone kulturowo poprawiają trafność.
- **[[global-south|Globalne Południe]] i [[benchmark|benchmarki]]:** benchmark **NSMQ Riddles** czerpie 1.8K zagadek naukowych i matematycznych z 11 lat ghańskiego Narodowego Konkursu Nauki i Matematyki — jednego z pierwszych edukacyjnych benchmarków Globalnego Południa — i wykazał, że najlepsze modele LLM **wypadają gorzej niż najlepsi uczniowie-uczestnicy**, ujawniając geograficzne obciążenie w sposobie ewaluacji modeli.
- **Kultura ponad polityką:** międzykulturowe badanie ankietowe studentów [[cs-education|informatyki]] z Kanady i Korei Południowej wykazało, że **o postrzeganiu etyczności korzystania z AI decydowała kultura, a nie tekst polityki** — identyczne zachowania oceniano odmiennie w różnych kohortach, co wzmacnia potrzebę komunikacji świadomej kulturowo, a nie abstrakcyjnych reguł.
- **Nawigacja kulturowa to obszar, w którym wsparcie AI jest najsłabsze:** studenci międzynarodowi ocenili konwersacyjną AI najwyżej w zakresie gramatyki, struktury i streszczania (średnia 4.27), a najniżej w zakresie nawigacji kulturowej (średnia 3.49) ([[international-students-conversational-ai-adaptation|Nourian i in. (2026)]]).
- **Adaptacja kulturowa jako posunięcia projektowe:** [[culturally-aware-student-stress-chatbot-2026|Bashir i Afzal (2026)]] operacjonalizują kulturową istotność w systemie wsparcia [[well-being|dobrostanu]] opartym na AI ([[culturally-aware-student-stress-chatbot-2026|Sukoon]]) przez trzy posunięcia: dwujęzyczną ocenę z 20 pytaniami, z równoległymi etykietami w języku angielskim i urdu; prompt systemowy instruujący model, by odpowiadał zgodnie z pakistańskimi normami społecznymi i kulturowymi oraz używał wyrażeń w urdu i roman urdu, gdzie to właściwe; oraz wyraźną wrażliwość na lokalnie istotne stresory (oczekiwania rodziny, presję finansową, hierarchiczne relacje nauczyciel–uczeń). Ich uzasadnienie jest zarówno empiryczne, jak i etyczne — [[explainable-ai|ważność cech]] umieściła relację nauczyciel–uczeń na drugim miejscu wśród predyktorów stresu — ale przyznają, że adaptacja żyje w prompcie, a nie w potoku NLP, i że kulturową adekwatność oceniano jedynie nieformalnymi testami, a nie przez studentów, do których system jest adresowany.

## Praktyczne wskazówki

Opierając się na badaniach, edukatorzy i projektanci mogą zastosować CRP do AI:

- **Traktuj AI jako generator szkiców, a nie autorytet.** Ustalenia Trusta i in. dotyczące wiedzy o społeczeństwie pokazują, że nauczyciele muszą wnosić [[critical-thinking|myślenie wyższego rzędu]] i wielokulturowe perspektywy, które AI pomija; [[human-in-the-loop-ai|ludzki osąd]] pozostaje niezbędny dla kulturowej autentyczności i zgodności ze społecznością.
- **Dodawaj kontekst demograficzny i kulturowy do promptów i narzędzi.** CulturAIEd i [[connected-ai-lesson-planning-vietnam|ConnectED]] (wietnamski system planowania lekcji zgodny z programem nauczania) pokazują, że ustrukturyzowane, lokalnie osadzone szablony promptów wraz z bramkami walidacji przez nauczyciela poprawiają dopasowanie kulturowe w porównaniu z generowaniem ogólnym.
- **Umieść wiedzę społeczności w centrum jako standard oceny.** Zgodnie z uczeniem się z AI opartym na społeczności pozwól uczącym się oceniać wyniki AI według lokalnie osadzonych kryteriów trafności, szkodliwości i użyteczności oraz szanuj konteksty, w których odmowa lub nieużywanie jest właściwą decyzją.
- **Wdrażaj i oceniaj zbiory danych osadzone kulturowo.** IKS-Instruct i NSMQ Riddles pokazują, że dane [[discipline-specific-aied|specyficzne dla dziedziny]], spoza Zachodu w istotny sposób poprawiają zarówno trafność, jak i rzetelność ewaluacji.
- **Pozwól AI przeprowadzić wywiad z nauczycielem, zanim napisze szkic.** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai i in. (2026)]] opisują kulturowo responsywnego planistę lekcji, którego interaktywna, półautomatyczna architektura promptów najpierw zadaje pytania o kontekst i kulturę, a potem pisze szkic na podstawie odpowiedzi samego nauczyciela, zamiast tworzyć ogólny plan.

## Konsekwencje dla praktyki

**Dla wykładowców**

- Nigdy nie przedstawiaj niepodpowiedzianego konspektu lekcji AI jako kulturowo responsywnego. Liczba 94% to zachowanie domyślne, więc treści kulturowe trzeba określić wprost i sprawdzić punkt po punkcie.
- Porządkuj własne dodatki według drabiny Additive/Transformation/Social Action i celuj co najmniej o szczebel wyżej, niż wydaje się naturalne. Większość generowanej różnorodności tkwi na dole.
- Nie zakładaj, że polityka twojej instytucji podróżuje razem z twoimi studentami. Kontekst kulturowy kształtuje ich osądy etyczne bardziej niż regulamin.

**Dla twórców oprogramowania**

- Traktuj kulturową adekwatność jako kwestię potoku przetwarzania, a nie promptu. Samoograniczeniem pilota jest to, że adaptacja siedziała w prompcie, co oznacza, że znika, gdy prompt się zmieni.
- Oceniaj generowane treści według całej drabiny, raportując, ile elementów osiąga Transformation lub Social Action — liczba różnorodności, która zatrzymuje się na Additive, będzie wyglądać zadowalająco i znaczyć bardzo niewiele.
- Uczyń relację nauczyciel–uczeń widoczną w tym, co instrumentujesz; ważność cech umieściła ją na drugim miejscu wśród predyktorów stresu w cytowanej pracy i jest to zasób, którego ogólne generowanie nie dostarczy.

**Dla badaczy**

- Raportuj treści kulturowe według poziomu, a nie jako obecność lub brak, ponieważ obecność 94% wobec 6% nie mówi nic o tym, które to 6%.
- Wyraźnie rozdzielaj w raportach z pilotów wyniki dotyczące postrzegania przez nauczycieli od wyników uczniów.

## Częste błędne przekonania

**„Wyniki AI są kulturowo neutralne, dopóki nie poprosisz o kulturę.”** Domyślne nie jest neutralne, jest dominujące. Spośród **310 generowanych przez AI konspektów lekcji wiedzy o społeczeństwie** (**2,230 aktywności**) **94% nie oferowało niczego dostrzegalnie wielokulturowego**. Spośród 144 aktywności, które to robiły, **137 plasowało się na najniższym poziomie „Additive”, tylko jedna osiągnęła „Transformation”, a żadna nie osiągnęła „Social Action”.** Pozostawione bez podpowiedzi modele odtwarzały niediversyfikowane domyślne ustawienie, więc [[prompt-engineering|promptowanie]] pod kulturę nie jest [[bias-mitigation|ograniczaniem obciążenia]], lecz jedynym powodem, dla którego cokolwiek z tego się pojawia.

**„Dodanie wielokulturowych przykładów to już pedagogika odpowiednia kulturowo.”** Hierarchia samych ram mówi inaczej, a wygenerowany wynik pokazuje, dlaczego to rozróżnienie jest operacyjnie ważne. Treści addytywne pozostawiają strukturę i założenia jednostki nietknięte; Transformation zmienia sposób ujęcia treści; Social Action prosi uczących się o działanie. Mylenie reprezentacji z transformacją to sposób, w jaki korpus może być w 6% niepusty pod względem różnorodności i wciąż daleki od kulturowej responsywności.

**„Instytucjonalna polityka korzystania z AI określa, co studenci uważają za etyczne.”** Kultura robi więcej niż tekst polityki. Międzykulturowe badanie ankietowe studentów [[cs-education|informatyki]] z Kanady i Korei Południowej wykazało, że **o postrzeganiu etyczności korzystania z AI decydowała kultura, a nie polityka** — identyczne zachowania oceniano odmiennie w różnych kohortach. Jedna polityka obejmująca całą instytucję nie wytwarza zatem wspólnej etyki, a traktowanie jej tak, jakby to robiła, będzie błędnie odczytywać twoich studentów.

**„Pilot z czterema nauczycielami, w którym nauczyciele czują się pewniej, jest dowodem, że podejście działa.”** To dowód dotyczący postrzegania przez nauczycieli, który warto mieć i który nie jest tym samym. W tym pilocie pewność nauczycieli w dostrzeganiu okazji do kulturowej responsywności wzrosła, a **78% uznało sugestie AI za pomocne w urozmaicaniu materiałów** — przy czym autorzy przyznają, że adaptacja kulturowa żyje **w prompcie, a nie w potoku NLP** i że kulturową adekwatność oceniano, a nie zaprojektowano inżyniersko. Pewność siebie plus pomocność nie są wykazaną kulturową istotnością dla uczniów.
