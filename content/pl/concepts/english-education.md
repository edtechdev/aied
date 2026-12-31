---
title: Edukacja angielska (EAP / EFL / ESL)
type: concept
technology: [generative-ai]
assessment: [ai-feedback-quality, automated-assessment, academic-integrity]
ethics: [equity-in-ai-education]
discipline: [english education, language learning, writing education]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/english-education
source_updated: "2026-11-14T08:32:58-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_faqs: [ai-support-reading-comprehension]
connected_resources: [teacher-dev]
connected_concepts: [language-learning, writing-education, reading-education, multilingual-learning, higher-ed, k-12, generative-ai, llm, automated-assessment, ai-feedback-quality, feedback-literacy, equity-in-ai-education, bias-mitigation, academic-integrity, discipline-specific-aied]
connected_articles: [alharbi-ethical-genai-eap-2026, feedback-literacy-scripts-eap-writing, genai-differentiated-eap-reading-materials-2026, tact-pedagogically-adaptive-esl-tutoring, sutama-chatgpt-eportfolio-speaking-2026, irwin-muller-efl-peer-feedback-literacy, ai-vs-human-assessment-efl-tpck-2026, acceptance-ai-english-tools-2026, ai-tools-arab-english-classrooms, self-referential-l2-writing-llm-assessment, ai-interlocutor-l2-spoken-dialogue, genai-linguistic-diversity-academic-writing, governing-unseen-ai-literacy-language-teachers-2026, structural-silence-underrepresented-language-ai-2026, liu-emerging-tech-tefl-review-2026, bird-multimodal-educational-literature-2026, li-language-educators-genai-review-2026, zhao-ji-appraisal-human-ai-revisions-2026, ai-limitations-efl-higher-education-review-2026, minnillo-pairr-adult-esl-self-regulation-2026, huang-trust-emotions-agency-ai-language-2026, jabeen-nlp-technical-english-2026]
contributors: [editor]
created: "2026-12-01T20:02:22-05:00"
updated: "2026-12-01T20:02:22-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Edukacja angielska** — zastosowanie SI w [[teacher-role|nauczaniu]] i uczeniu się angielskiego, zwłaszcza **angielskiego do celów akademickich (EAP)** i szerzej nauczania języka angielskiego (EFL/ESL/L2). To [[discipline-specific-aied|swoisty dla dyscypliny]] nurt [[ai-education|SI w edukacji]], odrębny zarówno od ogólnego [[language-learning|uczenia się języków]] (przyswajanie drugiego/obcego języka, dowolnego), jak i od [[writing-education|edukacji pisania]] (pisanie jako umiejętność ogólna): skupia się na angielskim jako języku docelowym i rejestrze akademickim, z własnymi sygnaturowymi pedagogikami — kompetencją komunikacyjną, akademickim pisaniem opartym na gatunkach, informacją zwrotną korygującą oraz czytaniem i pisaniem w rejestrze akademickim — które kształtują to, jak SI jest projektowana, używana i oceniana.

## Pytania do rozważenia

- Angielski to język, z którym duże modele językowe radzą sobie najlepiej. Daje to uczącym się angielskiego potężne rusztowanie do pisania akademickiego — ale czy może też po cichu utrwalać stronniczość wobec standardowego akademickiego angielskiego, która marginalizuje piszących [[multilingual-learning|wielojęzycznych]] i w odmianach World Englishes? Który wynik, twoim zdaniem, dominuje?
- Angielski do celów akademickich (EAP) koncentruje się na akademickim pisaniu opartym na gatunkach, informacji zwrotnej korygującej i rejestrze akademickim — odrębnie od ogólnego uczenia się języków czy ogólnego nauczania pisania. Dlaczego specyficzny rejestr akademickiego angielskiego może zmieniać to, co narzędzia SI muszą robić, w porównaniu z ogólnym wsparciem pisania?
- Jeśli SI, która poprawia twój angielski, sama jest najmocniejsza właśnie w tym „standardowym akademickim angielskim", który próbujesz opanować, to kiedy to pomaga, a kiedy spłaszcza twój własny głos lub dialekt? Jak odróżniłbyś jedno od drugiego?
- Zautomatyzowana informacja zwrotna i tutorzy SI są coraz częstsze w nauczaniu pisania i mówienia po angielsku. Co informacja zwrotna SI może przegapić w zakresie kompetencji komunikacyjnej, rejestru i odbiorcy, co wyłapałby ludzki instruktor lub rówieśnik?

## Wprowadzenie

Angielski jest jednym z nurtów dyscyplinarnych najbardziej dotkniętych przez SI, ponieważ [[llm|LLM-y]] są zdominowane przez angielski: są najmocniejsze w generowaniu, poprawianiu i ocenianiu tekstu angielskiego, a właśnie na tym koncentruje się nauczanie EAP i EFL/ESL. Ta przewaga angielskiego tworzy charakterystyczny obosieczny efekt — z jednej strony potężne [[scaffolding|rusztowanie]] dla akademickiego angielskiego, z drugiej utrwalona stronniczość wobec standardowego akademickiego angielskiego, która może marginalizować uczących się wielojęzycznych.

## Zakres i fokus

To pojęcie porządkuje [[research-methods-aied|badania]] nad SI w **edukacji angielskiej** — podzbiorze uczenia się języków, w którym językiem docelowym jest angielski (w tym konteksty EFL/ESL/L2) oraz rejestrze akademickiego angielskiego (EAP). Główne tematy:

- **Angielski akademicki (EAP):** wsparcie SI dla opartego na gatunkach, swoistego dla dyscypliny angielskiego używanego w pisaniu, czytaniu i informacji zwrotnej na poziomie wyższym — odrębne od ogólnego nauczania pisania.
- **Nauczanie języka angielskiego (EFL/ESL/L2):** [[intelligent-tutoring|tutorzy SI]], rozmówcy i narzędzia [[feedback|informacji zwrotnej]] dla uczących się przyswajających angielski.
- **[[assessment|Ocenianie]] specyficzne dla angielskiego:** zautomatyzowana ewaluacja i informacja zwrotna o pisaniu i mówieniu po angielsku, w tym rewizja prac EAP i ocena pisania L2.
- **[[reading-education|Czytelność]] czytania i literatury:** [[bird-multimodal-educational-literature-2026|Bird (2026)]] łączy klasyfikację tekstu transformerem z cechami lingwistyki obliczeniowej, by klasyfikować literaturę angielską według brytyjskiego Key Stage, osiągając F1 = 0.996 — skalowalne, oparte na danych uzupełnienie gatunkowego wsparcia czytania EAP i dopasowania do poziomu czytania.
- **Równość językowa:** napięcie między dominacją angielskiego w SI a potrzebami piszących wielojęzycznych i w odmianach World Englishes.

## Czym edukacja angielska różni się od uczenia się języków

[[language-learning|Uczenie się języków]] to szerszy parasol nad przyswajaniem dowolnego drugiego/obcego języka — mówionego, pisanego i piśmiennego — przez rozmówców SI, narzędzia wymowy i praktykę konwersacyjną. Edukacja angielska to przypadek **specyficzny dla angielskiego**, a w jego obrębie EAP to przypadek **specyficzny dla rejestru**:

| Wymiar | [[language-learning|uczenie się języków]] | **Edukacja angielska** |
|-----------|----------------------|-----------------------------------|
| Język docelowy | Dowolny L2 (francuski, hiszpański, japoński, …) | Konkretnie angielski |
| Fokus | Ogólne przyswajanie L2: [[speech-and-voice-technologies|dialog mówiony]], wymowa, piśmienność | Angielski jako cel + rejestr akademickiego angielskiego |
| Charakterystyczne konteksty | Rozmowa, wymowa, ogólna płynność | **EAP**: pisanie akademickie, czytanie, informacja zwrotna, gatunek |
| Reprezentatywna SI | Rozmówcy L2, [[speech-and-voice-technologies|informacja zwrotna o wymowie]], L2 wspomagane przez roboty | Narzędzia pisania EAP, informacja zwrotna rówieśnicza EFL, ocenianie akademickiego pisania po angielsku |

Te dwa obszary mocno się pokrywają (większość uczenia się angielskiego jest też przyswajaniem L2), ale edukacja angielska wysuwa na pierwszy plan angielski jako cel i rejestr akademicki — np. [[alharbi-ethical-genai-eap-2026|etyczna integracja GenSI w EAP]], [[feedback-literacy-scripts-eap-writing|rewizja prac EAP przez GenSI]] i [[genai-differentiated-eap-reading-materials-2026|adaptacja materiałów do czytania EAP]] są specyficzne dla EAP w sposób, w jaki ogólne badania nad uczeniem się języków nie są.

## Czym edukacja angielska różni się od edukacji pisania

[[writing-education|Edukacja pisania]] dotyczy pisania jako ogólnej umiejętności poznawczej i retorycznej — we wszystkich językach i dyscyplinach, od kompozycji po uczciwość akademicką. Edukacja angielska skupia się konkretnie na **angielskim**, a w obrębie EAP na **rejestrze akademickim**:

| Wymiar | [[writing-education|edukacja pisania]] | **Edukacja angielska** |
|-----------|----------------------|-----------------------------------|
| Zakres | Pisanie w ogóle (dowolny język, dowolny gatunek) | Angielski jako język docelowy + rejestr akademickiego angielskiego |
| Charakterystyczna troska | Komponowanie, rewizja, [[agency|sprawczość]], autorstwo | Gatunek EAP, rejestr akademicki, pisanie L2/EFL, [[feedback-literacy|kompetencje w zakresie informacji zwrotnej]] po angielsku |
| Perspektywa oceniania | [[automated-essay-scoring|Automatyczne ocenianie esejów]], szeroko pojęta informacja zwrotna o pisaniu | Ocenianie specyficzne dla angielskiego (pisanie EAP, [[peer-assessment|informacja zwrotna rówieśnicza]] EFL, ocena pisania L2) |
| Perspektywa równości | Stronniczość w informacji zwrotnej o pisaniu | Stronniczość + napięcie dominacji angielskiego i wielojęzyczności (World Englishes) |

Wiele artykułów o edukacji pisania jest przede wszystkim anglocentrycznych (np. [[marked-pedagogies-linguistic-bias-writing-feedback|Marked Pedagogies]]), ale są ramowane jako ogólne badania nad pisaniem; edukacja angielska ponownie wysuwa na pierwszy plan wymiary **angielskiego jako celu** i **akademickiego angielskiego**, które ogólne strony o pisaniu i ogólnym uczeniu się języków niedoceniają.

## Artykuły w tym klastrze

- **Specyficzne dla EAP:** [[alharbi-ethical-genai-eap-2026|etyczna integracja GenSI w EAP]], [[feedback-literacy-scripts-eap-writing|rewizja prac EAP przez GenSI]], [[genai-differentiated-eap-reading-materials-2026|adaptacja materiałów do czytania EAP]].
- **EFL/ESL/L2:** [[tact-pedagogically-adaptive-esl-tutoring|tutoring ESL TACT]], [[sutama-chatgpt-eportfolio-speaking-2026|mówienie EFL z e-portfolio w ChatGPT]], [[irwin-muller-efl-peer-feedback-literacy|kompetencje EFL w zakresie informacji zwrotnej rówieśniczej]], [[ai-vs-human-assessment-efl-tpck-2026|ocenianie EFL przez SI a przez człowieka]], [[acceptance-ai-english-tools-2026|akceptacja narzędzi SI do angielskiego]], [[ai-tools-arab-english-classrooms|SI w arabskich klasach angielskiego]], [[zhao-ji-appraisal-human-ai-revisions-2026|analiza oceniająca rówieśnicze i SI-owe rewizje esejów argumentacyjnych EFL]].
- **Pisanie i ocenianie po angielsku jako L2:** [[self-referential-l2-writing-llm-assessment|samoreferencyjne ocenianie pisania L2]], [[ai-interlocutor-l2-spoken-dialogue|rozmówcy w dialogu mówionym L2]].
- **Równość językowa / World Englishes:** [[genai-linguistic-diversity-academic-writing|GenSI a różnorodność językowa w pisaniu akademickim]], [[governing-unseen-ai-literacy-language-teachers-2026|kompetencje w zakresie SI wśród nauczycieli języków]], [[structural-silence-underrepresented-language-ai-2026|języki niedoreprezentowane w infrastrukturze SI]].

## Dlaczego to ważne

Dominacja angielskiego w SI jest cechą definiującą ten nurt. Ponieważ modele są najmocniejsze w angielskim, a konkretnie w standardowym akademickim angielskim, edukacja angielska zarówno korzysta nieproporcjonalnie (potężne rusztowania EAP), jak i niesie odrębne ryzyka (stronniczość monolingwalna, dyskryminacja odmian World Englishes i piszących wielojęzycznych). Badania w tym obszarze łączą się z [[equity-in-ai-education|równością]], [[bias-mitigation|ograniczaniem stronniczości]], [[automated-assessment|automatycznym ocenianiem]], [[ai-feedback-quality|jakością informacji zwrotnej SI]] i [[academic-integrity|uczciwością akademicką]].

Oparta na Scopusie synteza 54 badań EFL lokuje najczęściej raportowane [[limitations-in-aied-research|ograniczenia]] dziedziny w [[agency|autonomii]] uczącego się: [[cognitive-offloading|nadmierne poleganie]] na SI w 27 badaniach (50%) i ograniczone [[critical-thinking|myślenie krytyczne]] w 25 (46%), wobec niewiarygodnych wyników generowanych przez SI w 22 (41%) jako wiodącego problemu technicznego ([[ai-limitations-efl-higher-education-review-2026|Espinoza-Celi i Vargas-Saritama (2026)]]).

## Konsekwencje dla instruktorów angielskiego / EAP / EFL-ESL

- **Wykorzystuj siłę SI w akademickim angielskim świadomie.** Ponieważ modele są najmocniejsze w angielskim i standardowym akademickim angielskim, instruktorzy EAP mogą używać SI do pisania opartego na gatunkach, różnicowania materiałów do czytania ([[genai-differentiated-eap-reading-materials-2026|materiały EAP]]) i informacji zwrotnej przy rewizji — ale powinni ramować SI jako partnera w szkicowaniu i informacji zwrotnej, a nie silnik odpowiedzi.
- **Chroń rejestr akademickiego angielskiego i [[feedback-literacy|kompetencje w zakresie informacji zwrotnej]].** [[feedback-literacy-scripts-eap-writing|Rewizja prac EAP]] pokazuje, że informacja zwrotna jest tak produktywna, jak kompetencje uczącego się w jej odbiorze — ucz studentów interpretowania, oceniania i działania na podstawie informacji zwrotnej SI, i stosuj mechanizmy drugiego oceniającego do sprawdzania jakości SI.
- **Uważaj na napięcie równościowe związane z dominacją angielskiego.** Modele uprzywilejowują standardowy akademicki angielski, marginalizując odmiany World Englishes i piszących wielojęzycznych ([[genai-linguistic-diversity-academic-writing|World Englishes]], [[marked-pedagogies-linguistic-bias-writing-feedback|Marked Pedagogies]]) — audytuj informację zwrotną pod kątem stronniczości monolingwalnej i obniżonych oczekiwań.
- **Integruj SI etycznie w EAP.** [[alharbi-ethical-genai-eap-2026|Etyczna GenSI w EAP]] domaga się przejrzystego, odpowiedzialnego użycia w nauczaniu angielskiego w [[higher-ed|szkolnictwie wyższym]], które zachowuje uczciwość akademicką.
- **Oczekuj ostrożnej adopcji, najpierw przygotowawczej.** [[li-language-educators-genai-review-2026|Przegląd systematyczny 23 badań]] (Li i wsp. 2026) pokazuje, że edukatorzy językowi najbardziej cenią [[generative-ai|GenSI]] w przygotowaniu kulisowym — planowaniu lekcji, tworzeniu materiałów i wsparciu pisania/informacji zwrotnej — a wahają się przed bezpośrednim użyciem w klasie, z głównymi obawami skupionymi na [[academic-integrity|uczciwości akademickiej]] (plagiat i [[assessment-validity|trafność oceniania]]). Adopcję kształtują tożsamość zawodowa, czynniki [[pedagogy|pedagogiczne]], techniczne, [[governance|instytucjonalne]] i integralnościowe, a luki kompetencyjne mapują się na episteme (rozumienie możliwości i ograniczeń SI), techne ([[prompt-engineering|inżynieria promptów]], projektowanie zadań i oceniania wspomagane SI, wykrywanie tekstu generowanego przez SI) i phronesis (osąd [[ethics|etyczny]], obchodzenie się ze stronniczością i prywatnością) — więc instruktorzy EAP/EFL powinni te kompetencje budować świadomie i planować wdrożenie „najpierw zaplecze, potem klasa".
- **Różnicuj według poziomu biegłości i potrzeb.** [[ai-vs-human-assessment-efl-tpck-2026|Ocenianie EFL]] i badania nad tutoringiem adaptacyjnym wspierają dopasowanie wsparcia i ewaluacji SI do poziomu uczących się, zamiast jednego rozwiązania dla wszystkich.

- **Przesuwaj technologię w stronę produkcji.** W 33 badaniach TEFL oszacowanie łączne było małe do umiarkowanego (g = 0.38, obniżone do 0.28 przez trim-and-fill) i rosło z poziomem edukacyjnym, faworyzując umiejętności produktywne — mówienie i pisanie — nad receptywnymi ([[liu-emerging-tech-tefl-review-2026|Liu, Hashim i Sulaiman (2026)]]).

## Typowe nieporozumienia

- **„W EFL SI zagraża głównie ściąganiem."** Najczęściej raportowanym [[limitations-in-aied-research|ograniczeniem]] samej dziedziny jest **autonomia uczącego się**, występująca jako [[cognitive-offloading|nadmierne poleganie]] w **27** z **54** badań w syntezie opartej na Scopusie. Udokumentowanym kosztem jest zależność, a nie nieuczciwość, co wymaga innej interwencji.
- **„Nauczyciele języków przyjmują SI entuzjastycznie albo wcale."** [[li-language-educators-genai-review-2026|Przegląd systematyczny 23 badań]] (Li i wsp.) pokazuje **ostrożną adopcję, najpierw przygotowawczą**, jako wzorzec. Nauczyciele byli nieufni w sposób przemyślany, a nie podzieleni na entuzjastów i odmawiających.
- **„Efekt ogólny uzasadnia wysiłek."** Metaanaliza **33 badań TEFL** wykazała **mały do umiarkowanego efekt ogólny (g = 0.38, obniżony do 0.28 przez trim-and-fill)**, który **rósł z poziomem edukacyjnym**. Efekt jest skromny po korekcie i skupiony na wyższych poziomach, więc twierdzenie o początkujących uczących się nie jest wsparte przez oszacowanie łączne.
- **„Każde użycie SI jest równie produktywne dla uczenia się języków."** Ta sama praca argumentuje za **przesunięciem technologii w stronę produkcji** — pisania i mówienia, a nie konsumpcji. To modalność, a nie obecność SI, decydowała o efekcie.
