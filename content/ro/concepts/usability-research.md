---
title: "Cercetare de utilizabilitate"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
type: concept
connected_faqs: [designing-educational-ai-software]
research_method: [system development, user study, interviews]
page_kind: [evaluation]
confidence: high
methods: [usability-research]
translation_of: "concepts/usability-research"
source_updated: "2026-12-05T05:43:16-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [research-methods-aied, qualitative-research, human-ai-collaboration, student-experience, ai-ed-evaluation, learning-design, design-thinking, intelligent-tutoring]
connected_articles: [icub-humanoid-storytelling-llm-hri-2025, rhaimi-productivemath-2025, supplynet-visual-exploratory-learning, anvil-ai-educational-animations, code-anchor-multi-view-visualization, learn-framework-responsible-genai-pbl-2026, feedback-futures-genai, llm-chatbots-cs-multiple-choice, conversational-ai-agents-umbrella-review-2026, aref-designed-to-fail-agent-usability-typology-2026, woollaston-tammy-usability-effectiveness-translation-practice-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Cercetarea de utilizabilitate** — studiul empiric al modului în care utilizatorii interacționează cu un sistem software și al utilizabilității, utilității și experienței utilizatorului (UX) acestuia. Provenită din interacțiunea om–calculator (HCI), cercetarea de utilizabilitate evaluează dacă un instrument educațional bazat pe IA este utilizabil, ușor de învățat, eficient și satisfăcător — calitățile care determină dacă învățăceii îl adoptă efectiv și beneficiază de el. Se distinge de [[qualitative-research|investigația calitativă]] a fenomenelor învățării și de [[quantitative-research|eficacitatea cantitativă]], fiindu-le totodată complementară: cercetarea de utilizabilitate se concentrează asupra *interacțiunii dintre persoană și sistem*, nu asupra rezultatelor învățării ca atare.

## Întrebări de reflecție

- Vă puteți aminti un instrument software — educațional sau de altă natură — care era solid din punct de vedere pedagogic sau cu adevărat puternic, dar pe care ați încetat să îl folosiți pentru că era confuz sau frustrant? Acest eșec este exact ceea ce încearcă cercetarea de utilizabilitate să explice înainte să coste învățare.
- O presupunere frecventă este că eficacitatea educațională a unui instrument poate fi judecată după dacă câștigurile de învățare se îmbunătățesc. Însă un instrument poate fi inutilizabil și totuși să pară că „funcționează” într-un studiu experimental, sau poate fi utilizabil și totuși să nu predea nimic. De ce ar putea un studiu care arată câștiguri de învățare să rateze faptul că instrumentul este o corvoadă în practică?
- Înainte de a citi metodele, cum ați proceda pentru a afla dacă un [[intelligent-tutoring|tutor cu IA]] este confuz, frustrant sau predispus la erori pentru învățăcei? Ce ați face sau ați observa efectiv — și ce ar rata raportul propriu de satisfacție al unui utilizator, pe care observarea atentă l-ar surprinde?
- Gândirea cu voce tare este o metodă centrală: utilizatorii își rostesc gândurile în timp ce lucrează, expunând confuzia și modelele mentale în timp real. Dacă ați fi un învățăcel care folosește un instrument de IA, ce ați putea articula despre propria confuzie, ce un simplu sondaj de tipul „v-a plăcut?” nu ar surprinde niciodată?
- Satisfacția [[self-report-measures|auto-raportată]] poate diverge de performanța obiectivă — oamenii pot spune că adoră un instrument care, în realitate, îi încetinește, sau pot subestima unul care îi ajută efectiv. Unde ați văzut acest decalaj între ce spun oamenii și ce arată comportamentul lor?
- Cercetarea de utilizabilitate vă spune dacă un instrument este utilizabil, nu dacă el predă. Dacă evaluați un instrument de învățare bazat pe IA, cum ați combina dovezile de utilizabilitate cu dovezile de învățare — și ce ar putea rata un instrument care trece ambele probe?

## Introducere

Cercetarea utilizabilității și a experienței utilizatorului răspunde la întrebări de tipul: pot studenții să își dea seama cum să folosească acest tutor cu IA? Este instrumentul de IA confuz, frustrant sau predispus la erori? Se potrivește el fluxului de lucru al profesorilor sau al învățăceilor? Aceste întrebări sunt o condiție prealabilă pentru — și uneori cauza ascunsă a — [[learning-gains|câștigurilor de învățare]] (sau a absenței lor) măsurate în studiile de eficacitate. Un instrument de IA solid pedagogic, dar inutilizabil, va eșua în practică; dovezile de utilizabilitate explică de ce.

## Metode de bază

- **Protocoale de gândire cu voce tare.** Utilizatorii își verbalizează gândurile în timp ce îndeplinesc sarcini, dezvăluind înțelegerea, confuzia și modelele mentale în timp real. [[code-anchor-multi-view-visualization|Un studiu al vizualizărilor de cod cu mai multe vederi]] și [[learn-framework-responsible-genai-pbl-2026|cadrul LEARN]] folosesc gândirea cu voce tare pentru a înțelege cum își construiesc învățăceii sensul în instrumentele asistate de IA; [[feedback-futures-genai|viitorul feedbackului]] examinează modul în care învățăceii procesează feedbackul generat de IA.
- **Studii cu utilizatori.** Evaluările structurate, bazate pe sarcini, măsoară eficiența, ratele de eroare, satisfacția și finalizarea. [[rhaimi-productivemath-2025|ProductiveMath]] evaluează utilizabilitatea unei aplicații de [[generative-ai|IA generativă]] în sprijinirea predării prin [[productive-failure|eșec productiv]]; [[supplynet-visual-exploratory-learning|SupplyNet]] realizează un studiu cu utilizatori al unui instrument de învățare exploratorie vizuală; [[llm-chatbots-cs-multiple-choice|chatboții LLM pentru întrebări cu variante multiple la informatică]] evaluează calitatea interacțiunii.
- **Interviuri și observare.** Interviurile calitative de utilizabilitate și observarea surprind experiența utilizatorului, preferințele și punctele dureroase. [[icub-humanoid-storytelling-llm-hri-2025|Un studiu de utilizabilitate al unui robot umanoid care spune povești]] folosește evaluarea structurată pentru a întreba dacă [[parents-and-families|părinții]] ar lăsa robotul să interacționeze cu un copil; [[genai-architectural-design-studios|IA în studiourile de design]] observă și intervievează studenți care folosesc IA în munca autentică de design.
- **Evaluare sistematică a utilizabilității.** Evaluarea euristică, parcurgerea cognitivă și măsurile de experiență a utilizatorului bazate pe chestionar (de exemplu, SUS) evaluează sistematic utilizabilitatea în raport cu criterii consacrate.

## Cum apare cercetarea de utilizabilitate în literatură

- **Evaluarea instrumentelor de învățare bazate pe IA.** [[rhaimi-productivemath-2025|ProductiveMath]], [[supplynet-visual-exploratory-learning|SupplyNet]] și [[anvil-ai-educational-animations|animațiile educaționale]] sunt evaluate din perspectiva utilizabilității și a experienței utilizatorului.
- **Interacțiunea om–robot și [[conversational-ai|IA conversațională]].** [[icub-humanoid-storytelling-llm-hri-2025|Studiul umanoidului care spune povești]] este un studiu de utilizabilitate explicit al interacțiunii alimentate de [[llm|LLM]]; [[conversational-ai-agents-umbrella-review-2026|o revizuire umbrella a agenților de IA conversațională]] identifică utilizabilitatea și calitatea interacțiunii ca temă recurentă.
- **Design și rafinare.** Constatările de utilizabilitate alimentează designul iterativ (a se vedea [[design-thinking|gândirea de design]] și [[learning-design|designul învățării]]), îmbunătățind instrumentele înainte de testarea eficacității sau paralel cu aceasta.
- **Atributele de utilizabilitate ca diagnostic al eșecului de design.** [[aref-designed-to-fail-agent-usability-typology-2026|Aref (2026)]] redirecționează cele cinci atribute ale lui Nielsen — ușurința de învățare, eficiența, memorabilitatea, eroarea și satisfacția — către agenții educaționali de IA. Argumentul ei este că un decalaj la oricare dintre ele este un eșec de învățare încorporat în artefact, nu o utilizare greșită a acestuia de către student. Tipologia este conceptuală și nu oferă măsuri.
- **Un instrument în contexte diferite și plafonul care îl limitează.** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça et al. (2026)]] au ținut constante domeniul, sarcina și instrumentul, variind nivelul educațional, astfel încât evaluările a 144 de studenți pentru 893 de răspunsuri de feedback și 237 de rapoarte compară contexte, nu discipline — și doar acuratețea percepută a diferit între niveluri. Studiul numește de asemenea limita acestui tip de evaluare a utilizatorului: între 72,2 și 86,4 la sută dintre studenți au avut în medie cel puțin 4 din 5, iar autorii afirmă că diferențele lor nesemnificative nu stabilesc echivalență, deoarece nu a fost stabilită în prealabil nicio marjă.
- **Designul evaluatorilor raportat ca parte a constatării.** [[bespoke-industry-personalized-lecture-videos-2026|Puech et al. (2026)]] au avut 25 de experți potriviți pe domeniu care să judece 92 de prelegeri regenerate în raport cu o [[rubrics|rubrică]] ancorată la „calitatea unei prelegeri standard de [[online-teaching-and-learning|MOOC]]”, atribuind fiecare videoclip unui singur evaluator (k = 1) pentru a distribui panelul pe mai mult din setul de prelegeri, în loc să colecteze evaluări repetate. Compromisul este modelat, nu ascuns: un model cu ordonată aleatoare atribuie aproximativ 35 la sută din varianța reziduală evaluatorului (ICC = 0,35), iar intervalele sunt grupate pe evaluator, ceea ce permite unui panel de experți să raporteze „87 la sută la prag sau peste” cu un interval onest.

## Relația cu alte familii de cercetare

Cercetarea de utilizabilitate împărtășește metode de colectare a datelor cu [[qualitative-research|cercetarea calitativă]] (interviuri, observare, gândire cu voce tare), dar diferă prin *scop*: cercetarea calitativă interpretează sensul și experiența pentru a construi înțelegere și teorie, în timp ce cercetarea de utilizabilitate evaluează un artefact în raport cu criterii de utilizabilitate și experiență a utilizatorului. Se suprapune de asemenea cu [[ai-ed-evaluation|evaluarea IA în educație]] (evaluarea dacă un sistem funcționează) și cu [[educational-measurement|măsurarea]] (cuantificarea constructelor de utilizabilitate). Utilizabilitatea este tratată ca o direcție metodologică distinctă, dar conectată — relevantă pentru [[human-ai-collaboration|colaborarea om-IA]], [[student-experience|experiența studentului]] și proiectarea instrumentelor eficiente de învățare bazate pe IA. A se vedea [[research-methods-aied|metodele de cercetare]] pentru modul în care se încadrează în peisajul metodologic mai larg.

## Puncte forte și limite

- **Puncte forte:** identifică direct barierele de utilizabilitate care blochează adoptarea și învățarea; produce îndrumări de design aplicabile; completează cercetarea de eficacitate și pe cea calitativă explicând *de ce* un instrument funcționează sau eșuează în utilizare; este relativ rapidă și ieftină în comparație cu experimentele ample.
- **Limite:** constatările de utilizabilitate nu stabilesc efecte asupra învățării (un instrument utilizabil poate totuși să nu predea nimic); eșantioanele mici și setările specifice sarcinilor limitează generalizabilitatea; satisfacția auto-raportată poate diverge de performanța obiectivă; dependența de cercetător și de designul sarcinii.

## Idei greșite frecvente

**„Un sistem utilizabil este un sistem educațional bun.”** Cercetarea de utilizabilitate abordează interacțiunea dintre persoană și sistem, nu rezultatele învățării, iar cele două se despart în ambele direcții: un instrument puternic pedagogic poate fi abandonat pentru că este frustrant, iar un instrument fără fricțiune poate să nu predea nimic. Ușurința este o condiție prealabilă a utilizării, nu o dovadă că utilizarea a meritat.

**„Utilizabilitatea este o activitate de lustruire la finalul dezvoltării.”** Ea este o familie de metode cu tehnici de bază — observare, analiza sarcinilor, gândire cu voce tare, revizuire euristică — care modelează designul, în loc să îl încheie. Descoperirea fricțiunii după ce [[pedagogy|pedagogia]] este fixată tinde să producă fie o reproiectare a interfeței în jurul problemei, fie abandonarea instrumentului.

**„Studenții care abandonează un instrument nu aveau motivație.”** Abandonarea este adesea citirea corectă a utilizatorului a unui cost de interacțiune pe care proiectantul nu l-a măsurat niciodată. Deoarece un instrument pe care nimeni nu îl folosește nu poate avea efect, rata de abandon este ea însăși un rezultat educațional.

**„Testarea utilizabilității este același lucru cu măsurarea învățării.”** Ele răspund la întrebări diferite și niciuna nu o substituie pe cealaltă; modul de eșec este tratarea oricăreia dintre ele ca suficientă pentru adoptare.
