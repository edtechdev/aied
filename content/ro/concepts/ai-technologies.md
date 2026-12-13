---
title: Tehnologii
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-12T18:54:36-05:00"
translation_of: "concepts/ai-technologies"
source_updated: "2026-12-11T21:48:23-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Tehnologii** — modelele, arhitecturile și metodele care alimentează sistemele de IA din educație și conceptul umbrelă pentru stratul tehnic. Dacă [[pedagogy|pedagogia]] și [[learning-theories|teoriile învățării]] privesc *cum se produc predarea și învățarea*, iar [[ai-ed-evaluation|evaluarea IA în educație]] privește *dacă IA funcționează*, filonul *tehnic* acoperă sistemele de IA ([[llm|modelele lingvistice mari]], [[generative-ai|IA generativă]], [[multimodal|modelele multimodale]], [[educational-robotics|roboții]]) și tehnicile folosite pentru a le construi, controla și implementa ([[prompt-engineering|ingineria prompturilor]], [[rag|generarea augmentată prin regăsire]], [[reinforcement-learning|învățarea prin întărire]], [[educational-nlp|NLP educațional]], [[knowledge-graph|grafuri de cunoștințe]], [[agentic-ai|orchestrarea agentică]]).

## Întrebări de reflecție

- Predarea bună nu cere construirea unui LLM, dar alegerile privind modelul și regăsirea din spatele unui instrument de IA decid totuși ce poate face acesta în sala ta de clasă. Care este o modalitate prin care tehnologia de bază a unui instrument de IA ar putea schimba în tăcere modul în care învață studenții tăi, chiar dacă nu vezi niciodată codul?
- O presupunere frecventă este că modelul este povestea întreagă — însă tehnici precum generarea augmentată prin regăsire (RAG) și ingineria prompturilor există exact pentru a controla și ancora rezultatul unui LLM. Înainte de a citi mai departe, când ceri unei IA să „fie mai precisă” sau „folosește această sursă”, ce crezi că se întâmplă de fapt în culise?
- RAG este descrisă ca tehnică de bază pentru reducerea halucinațiilor și îmbunătățirea siguranței. De ce crezi că aducerea cunoștințelor relevante pentru a „ancora” răspunsul unei IA ar conta mai mult în educație decât, să zicem, într-o conversație informală — și ce ar putea merge prost dacă această ancorare eșuează?
- Alegrile tehnice întruchipează presupuneri pedagogice: un tutore construit pe îndrumare socratică raționează împreună cu învățăceii, în timp ce un model care generează răspunsuri poate doar să predea soluțiile. Îți amintești un instrument de IA pe care l-ai folosit și care părea să „presupună” o anumită filozofie de predare — și se alinia acesta cu modul în care voiai de fapt să predai sau să înveți?
- Dincolo de acuratețea brută, sistemele de IA ar trebui evaluate după fiabilitate, pedagogie și echitate. Ce indicator principal bănuiești că folosesc implicit cei mai mulți oameni (inclusiv mulți educatori) când judecă dacă un instrument de IA „funcționează” și de ce ar putea acel indicator să ascundă mai mult decât dezvăluie?
- IA agentică este descrisă ca deplasând IA „de la un instrument care răspunde la prompturi la un colaborator proactiv”. Cum ar putea un sistem care inițiază și orchestrează singur fluxuri de lucru în mai mulți pași să schimbe ceea ce ești responsabil tu, ca instructor sau învățăcel — și cine îl face responsabil?

## Introducere

[[ai-education|IA în educație]] funcționează pe o stivă tehnică specifică, iar înțelegerea ei contează pentru [[teacher-role|educatori]] și cercetători chiar și atunci când nu construiesc ei înșiși sisteme — pentru că alegerile tehnice modelează ce poate și ce nu poate face IA în sala de clasă, riscurile pe care le implică și modul de a o evalua. Stratul tehnic acoperă sistemele de IA, tehnicile care le adaptează și le controlează și felul în care acesta se conectează la pedagogie, evaluare și măsurarea eficacității.

**Ce acoperă termenul.** Inteligența artificială denumește atât un domeniu, cât și o clasă de sisteme: programe care îndeplinesc sarcini asociate cu cogniția umană — clasificare, predicție, generare, decizie — învățând tipare statistice din date, nu urmând reguli scrise pentru fiecare caz. Termenii se cuprind unul pe altul, iar această cuprindere este ceea ce are nevoie un practician. Inteligența artificială este umbrela; [[machine-learning|învățarea automată]] este submulțimea care se îmbunătățește din date; învățarea profundă este învățarea automată construită pe rețele neuronale cu multe straturi; [[generative-ai|IA generativă]] este submulțimea care produce text, imagini, audio sau cod; iar [[llm|modelele lingvistice mari]] sunt membrii producători de text ai acelei submulțimi. O afirmație despre „IA” într-o sală de clasă înseamnă aproape întotdeauna un instrument bazat pe LLM, în timp ce inteligența artificială generală — sisteme care ar egala sau depăși performanța umană în toate domeniile — descrie un ipotetic pe care cercetarea educațională actuală nu îl testează.

## Sistemele de IA în educație

- **Modelele lingvistice mari (LLM).** Coloana vertebrală computațională a celei mai mari părți a [[ai-education|AIED]] moderne — [[llm|LLM]] generează text asemănător celui uman pentru tutorat, evaluare și generare de conținut și sunt tehnologia cea mai citată în domeniu. [[llm-training-and-fine-tuning|Antrenarea și ajustarea fină]] adaptează LLM generale pentru uz educațional.
- **IA generativă.** Categoria mai largă de sisteme care produc text, cod, imagini și alte conținuturi — [[generative-ai|IA generativă]] (condusă în principal de LLM) este tehnologia din spatele valului actual de cercetare în [[ai-education|AIED]]. Vezi și [[multimodal|modelele multimodale]] (text, imagine, audio) și [[simulation|simularea]].
- **Roboți și sisteme [[embodied-learning|întrupate]].** [[educational-robotics|Roboții în educație]] adaugă o prezență întrupată și adesea [[community-of-inquiry|socială]] — kituri programabile pentru [[computational-thinking|gândirea computațională]] și roboți umanoizi sau sociali pentru tutorat, [[storytelling-in-education|povestire]] și joc de rol. Robotica este un filon tehnic distinct care se suprapune cu [[agentic-ai|IA agentică]] și cu proiectarea [[human-in-the-loop-ai|cu omul în buclă]].
- **Medii simulate și laboratoare la distanță.** [[simulation|Simulările]] și [[virtual-and-augmented-reality|mediile imersive]] oferă practică altfel costisitoare, nesigură sau indisponibilă; [[virtual-labs|laboratoarele virtuale și la distanță]] sunt cazul de laborator, unde software-ul trebuie să reproducă atât aparatura, cât și raționamentul pe care aparatura este menită să îl predea.
- **Sisteme bazate pe cunoștințe.** [[knowledge-graph|Grafurile de cunoștințe]] și [[educational-nlp|NLP educațional]] reprezintă și prelucrează cunoștințe de domeniu, tot mai des combinate cu LLM pentru un tutorat ancorat și explicabil.

O taxonomie bazată pe funcții pătrunde mai departe în [[educational-development|dezvoltarea profesională]] a profesorilor decât o listă de arhitecturi de modele. [[jaksic-engaging-high-school-teachers-ai-2025|Jaksic, Ansaf și Massey (2025)]] au organizat un atelier de o zi pentru nouă profesori de liceu în jurul a șase familii de aplicații de IA — clasificare, recunoaștere, memorie, luare de decizii, optimizare și predicție — fiecare asociată cu o aplicație pe care profesorii o foloseau deja, de la filtrarea spamului la scorul de credit. Profesorii au venit împărțiți în privința întrebării dacă IA este o amenințare, 40% spunând că da și 40% nehotărâți, iar fiecare participant a raportat că a învățat ceva nou. Unitatea de organizare este ceea ce face sistemul, ceea ce un profesor poate recunoaște într-un instrument de clasă fără să știe cum a fost antrenat.

## Tehnici și metode

- **Ingineria prompturilor.** [[prompt-engineering|Ingineria prompturilor]] este modul în care educatorii și dezvoltatorii modelează rezultatele LLM — mecanismul principal prin care descărcarea și controlul se realizează în interacțiunile cu LLM.
- **Generarea augmentată prin regăsire (RAG).** [[rag|RAG]] ancorează rezultatele LLM în cunoștințe regăsite, reducând halucinațiile și îmbunătățind acuratețea — o tehnică de bază pentru o implementare educațională [[pedagogical-safety|sigură]].
- **Învățarea prin întărire.** [[reinforcement-learning|Învățarea prin întărire]] antrenează agenți să optimizeze comportamentul în timp și este folosită în [[adaptive-learning|sisteme adaptive]] și în [[game-based-learning|învățarea bazată pe joc]].
- **Orchestrare agentică.** Sistemele de [[agentic-ai|IA agentică]] planifică și execută fluxuri de lucru în mai mulți pași — adesea orchestrând mai mulți agenți specializați (vezi [[agentic-ai|sistemele multi-agent]]) — și remodelează IA dintr-un instrument care răspunde la prompturi într-un colaborator proactiv.
- **Stiva de agenți educaționali rămâne în urma frontierei.** [[agentic-ai-education-scoping-review|Wang et al. (2026)]] au cartografiat 474 de studii și au constatat că modelele din seria GPT și LangChain domină, în timp ce orchestrarea guvernată a instrumentelor, memoria persistentă și planificarea pe orizont lung lipseau în mare măsură — și doar 138 din 474 (29%) se bazau pe teorie educațională.
- **Antrenarea și adaptarea modelelor.** [[llm-training-and-fine-tuning|Antrenarea și ajustarea fină a LLM]], [[educational-llm-alignment|alinierea educațională]] și [[cstutorbench-slm-tutors|adaptarea modelelor lingvistice mici]] fac modelele generale specifice educației — deși dovezile așază [[rag|regăsirea]] și [[prompt-engineering|promptarea]] înaintea antrenării în ordinea deciziilor, fiindcă un prompt bine ancorat este mai ieftin decât un model adaptat.

## Cum se leagă stratul tehnic de domeniu

Filonul tehnic este inseparabil de celelalte teme ale domeniului:

- **Pedagogie:** alegerile tehnice întruchipează presupuneri pedagogice — un [[intelligent-tutoring|tutor]] construit pe [[socratic-method|îndrumare socratică]] raționează împreună cu învățăceii, în timp ce un model care generează răspunsuri poate recurge implicit la furnizarea directă (vezi [[pedagogy|pedagogii și strategii de predare]]).
- **Evaluare și măsurarea eficacității:** [[ai-ed-evaluation|evaluarea IA în educație]] și [[benchmark|standardele de referință]] determină dacă sistemele de IA funcționează cu adevărat; [[assessment|evaluarea]] și [[automated-assessment|evaluarea automată]] folosesc stiva tehnică pentru a nota și a genera.
- **Utilizare responsabilă:** tehnicile tehnice sunt centrale pentru [[reducing-ai-misuse|reducerea utilizării necorespunzătoare a IA]] — ancorarea prin [[rag|RAG]], [[guardrails|barierele de protecție]], [[scaffolding|sprijinul de tip schelă]] oferit prin [[prompt-engineering|ingineria prompturilor]] și [[human-in-the-loop-ai|supravegherea umană]] decid dacă IA sprijină sau subminează învățarea ([[cognitive-offloading|descărcarea cognitivă]], [[hallucination-risk|riscul de halucinație]]).

**Atenția cercetării se concentrează pe o felie îngustă a ecosistemului de instrumente.** Cartografiind 85 de instrumente de IA în raport cu literatura STEM și de inginerie, [[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky et al. (2026)]] au găsit doar 36 vizibile în cercetare și [[conversational-ai|IA conversațională]]/LLM reprezentând 73.7% din 927 de conexiuni lucrare–instrument, cu 23 de publicații într-un context de laborator consacrat.

## Implicații pentru IA în educație

- **Alfabetizarea tehnică sprijină utilizarea critică:** înțelegerea modelelor și tehnicilor de bază îi ajută pe educatori și pe învățăcei să folosească bine IA și să o evalueze critic (vezi [[ai-literacy|alfabetizarea în IA]]).
- **Alege tehnologia după intenția pedagogică:** sistemul de IA și tehnica ar trebui să urmeze [[pedagogy|strategia de predare]], nu invers.
- **Evaluează stratul tehnic:** cercetarea privind [[ai-ed-evaluation|evaluarea IA în educație]] și [[benchmark|standardele de referință]] evaluează sistemele de IA după fiabilitate, pedagogie și [[equity-in-ai-education|echitate]], nu doar după acuratețea de suprafață.
- **Roboții și agenții fac parte din stivă:** sistemele [[educational-robotics|întrupate]] și [[agentic-ai|agentice]] extind repertoriul tehnic dincolo de text — și aduc propriile considerații de proiectare și siguranță.

## Idei greșite frecvente

**„Modelul este povestea întreagă.”** Tehnici precum generarea augmentată prin regăsire și ingineria prompturilor există exact pentru a controla și ancora rezultatul unui LLM, iar arhitectura din jurul modelului determină adesea dacă acesta este utilizabil într-o sală de clasă. Două sisteme pe același model pot diferi complet în fiabilitate din cauza a ceea ce le înconjoară.

**„Maturitatea tehnică a domeniului este stabilită.”** Cartografierea este subțire acolo unde contează: în **474 de studii**, modelele din seria GPT și LangChain au dominat, în timp ce **orchestrarea guvernată a instrumentelor, memoria persistentă și planificarea pe orizont lung lipseau în mare măsură**, iar doar **138 din 474 (29%)** se bazau pe teorie educațională. Stiva folosită este mult mai îngustă decât stiva de care are nevoie domeniul.

**„Alegrile tehnice sunt treaba tehnologului, nu a educatorului.”** Poți fi un educator excelent fără să știi să construiești un LLM, iar alegerile tale tehnice modelează în continuare ce poate și ce nu poate face IA în sala ta de clasă. Dacă un sistem își ancorează răspunsurile în materialul de curs este o decizie cu consecințe pedagogice pe care cineva trebuie să o ia.

**„Un model mai capabil va rezolva lacunele domeniului.”** Orchestrarea, memoria și planificarea pe orizont lung sunt probleme de arhitectură, nu de capacitate — absența documentată privește sistemele care își guvernează singure utilizarea instrumentelor în timp, ceea ce un model mai bun nu oferă de la sine.
