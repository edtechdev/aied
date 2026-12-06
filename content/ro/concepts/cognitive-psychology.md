---
title: Psihologia cognitivă
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/cognitive-psychology"
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
type: concept
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Psihologia cognitivă / cognitivismul** — familia de teorii care explică învățarea prin procese mentale interne — atenție, percepție, memorie, raționament și metacogniție — și nu doar prin comportamentul observabil. În [[ai-education|IA în educație]], premisele cognitivismului stau la baza celor mai distinctive contribuții ale domeniului: sistemele de [[intelligent-tutoring|tutorat inteligent]] care modelează cunoașterea învățăcelului, [[knowledge-tracing|trasarea cunoștințelor]] și [[cognitive-diagnosis|diagnoza cognitivă]] care urmăresc ce știe un învățăcel, proiectarea [[feedback|feedbackului]] fundamentată pe diagnosticarea erorilor și întreaga familie a [[student-modeling|modelării învățăcelului și instruirii adaptive]]. Cognitivismul este terenul de mijloc între [[behaviorism|behaviorism]] (învățarea ca schimbare comportamentală) și [[constructivist|constructivism]] (învățarea ca construire activă de sens) și este lentila teoretică cea mai strâns legată de metafora computerului ca minte care a animat AIED-ul timpuriu.

## Întrebări de reflecție

- Când te gândești la „învățare”, îți imaginezi o schimbare în ceea ce face cineva sau o schimbare în ceea ce știe și poate recupera? Cum ar putea această distincție să schimbe modul în care judeci dacă un instrument de tutorat cu IA funcționează cu adevărat?
- Tutoratul cu IA este construit pe o „metaforă a computerului” — tratarea minții ca sistem de prelucrare a informației, cu limite de memorie. Unde pare puternică această metaforă și unde ar putea rata ceva important despre felul în care învață oamenii?
- Un instrument de IA face ca o sarcină să pară lipsită de efort: explică pasul următor, reduce frecarea, iar învățăcelul performează frumos în timp ce îl folosește. Se socotește aceasta [[teacher-role|predare]] reușită? Cum ai ști dacă învățăcelul poate acum să facă același lucru fără instrument?
- Teoria încărcării cognitive distinge încărcarea intrinsecă, extrinsecă și germane. Dacă ai proiecta un asistent de IA, ce tip de încărcare ai încerca deliberat să reduci și pe care ai fi atent să NU îl elimini?
- Dacă un învățăcel știe că poate transfera memoria și raționamentul către o IA, când este aceasta o strategie deșteaptă și când este o scurtătură care împiedică pe ascuns învățarea? Ce anume face diferența?
- Cognitivismul presupune că cunoașterea poate fi descompusă în componente și urmărită în timp. Ce s-ar putea pierde atunci când reducem înțelegerea unui învățăcel la un set de componente de cunoaștere trasabile?

## Introducere

Psihologia cognitivă este tradiția din teoriile învățării care tratează învățarea ca o schimbare a reprezentărilor mentale interne — concepte, scheme și proceduri păstrate în memorie — și nu ca o schimbare de comportament observabil. Vocabularul său de prelucrare a informației (atenție, codificare, recuperare, memorie de lucru limitată) a furnizat atât limbajul diagnostic pentru dificultățile de învățare, cât și arhitectura din spatele [[intelligent-tutoring|tutoratului inteligent]] și al [[knowledge-tracing|trasării cunoștințelor]]: sisteme care inferă starea internă a unui învățăcel și se adaptează la ea. Rămâne cadrul de referință pentru [[metacognition|metacogniție]], [[desirable-difficulties|dificultățile dezirabile]] și [[self-regulated-learning|învățarea autoreglată]].

[[seeing-cognitive-representations-eeg-reconstruction|Su și colab. (2026)]] au reconstruit imagini din EEG-ul învățăceilor în timpul unor videoclipuri științifice și au constatat că fidelitatea reprezentării urmărea performanța la test (coeficient de regresie 0.8481, R² = 0.79) — dovadă directă că o măsură a reprezentării interne poate indexa codificarea.

## Idei de bază

- **Învățarea este o schimbare a reprezentărilor mentale interne.** Cognitivismul susține că învățarea implică dobândirea, stocarea și reorganizarea cunoștințelor în memorie — concepte, scheme și proceduri —, nu doar o schimbare a răspunsului observabil. Contează ce *știe și poate recupera* un învățăcel, nu doar ce face.
- **Metafora prelucrării informației (a computerului).** Mintea este tratată ca un sistem de prelucrare a informației, cu capacități și blocaje — [[item-response-theory|măsurarea]] abilității latente, limitele memoriei de lucru, codificarea și recuperarea —, exact modelul care a făcut din tutoratul cu IA (un program de calculator care modelează și se adaptează la cogniția învățăcelului) o potrivire firească.
- **Atenția și memoria sunt limitate.** Memoria de lucru are capacitate limitată; învățarea durabilă cere codificare în memoria de lungă durată prin repetiție, elaborare și [[retrieval-spacing-interleaving|practica recuperării]]. Aceasta leagă cognitivismul de [[research-methods-aied|cercetarea]] asupra [[cognitive-offloading|descărcării cognitive]] (delegarea memoriei/prelucrării către instrumente externe) și de „decalajul performanță–învățare” atunci când IA ocolește recuperarea și practica.
- **Metacogniția reglează cogniția.** [[metacognition|Metacogniția]] — monitorizarea și controlul propriului gând — este un construct distinct cognitivist și explică de ce calibrarea de către învățăcei a momentului în care să se bazeze pe IA contează pentru învățare (vezi [[cognitive-offloading|descărcarea cognitivă]] și [[self-regulated-learning|învățarea autoreglată]]).
- **Cunoașterea este descompozabilă și trasabilă.** AIED-ul cognitivist presupune că cunoașterea învățăcelului poate fi reprezentată ca componente și urmărită în timp — fundamentul [[knowledge-tracing|trasării cunoștințelor]], al [[cognitive-diagnosis|diagnozei cognitive]] și al [[item-response-theory|teoriei răspunsului la item]]. Trasabilitatea este și o regulă de scorare. Patru reguli de actualizare pentru [[knowledge-tracing|trasarea cunoștințelor]] rulează pe aceleași secvențe de evenimente ASSISTments: creditarea oricărei finalizări asistate a declarat 93.9% dintre perechile student-abilitate ca stăpânite, față de 72.8% când rândurile asistate erau citite ca prime încercări eșuate. Perechile pe care regula indulgentă le declara devreme au ajuns la o acuratețe de 0.709 fără asistență, față de 0.857 acolo unde regulile erau de acord ([[crediting-assisted-work-inflates-mastery-2026|Srivastava, 2026]]). Modelul urmărește doar ceea ce regula de dovezi îi permite să numere.

## Cognitivismul și IA în educație

### Linia cognitivistă a AIED-ului

Cognitivismul este, probabil, teoria cea mai responsabilă pentru faptul că IA în educație există deloc. Tutorii cognitivi timpurii (de exemplu, tutorii bazați pe ACT-R ai lui Anderson) [[embodied-learning|întruchipau]] presupunerea că învățarea putea fi modelată ca reguli de producție și că un sistem putea urmări ce reguli stăpânise un învățăcel. Aceasta a produs arhitectura canonică ce definește încă domeniul: un model de domeniu, un [[student-modeling|model al studentului]] care urmărește starea de cunoaștere a învățăcelului și un model [[pedagogy|pedagogic]] care adaptează instruirea — toate de origine cognitivistă. [[knowledge-tracing|Trasarea cunoștințelor]] modernă (bayesiană, prin învățare profundă și bazată pe IRT) și [[cognitive-diagnosis|diagnoza cognitivă]] continuă această tradiție. Aceeași presupunere fundamentează [[intelligent-tutoring|tutoratul inteligent]], [[adaptive-learning|învățarea adaptivă]] și [[personalized-learning|învățarea personalizată]], grupate sub umbrela [[student-modeling|Modelarea învățăcelului și instruirea adaptivă]].

### Încărcarea cognitivă și proiectarea instruirii

Teoria încărcării cognitive (CLT) este cel mai larg aplicat cadru cognitivist în [[learning-design|proiectarea instruirii]]: distinge încărcarea intrinsecă (complexitatea sarcinii), încărcarea extrinsecă (frecarea prezentării) și încărcarea germane (efortul de construire a schemelor). O IA bine proiectată ar trebui să reducă încărcarea extrinsecă păstrând prelucrarea germană; o IA prost integrată le reduce pe toate trei, lăsând sarcini finalizate cu învățare goală. Cadrarea CLT prin memoria de lucru este de asemenea centrală în dezbaterile despre [[cognitive-offloading|descărcarea cognitivă]] — dacă IA reduce încărcarea extrinsecă dăunătoare sau scurtcircuitează prelucrarea germană care produce învățarea.

Încărcarea a urmărit modul în care era organizat efortul, nu cât de mult se cheltuia: la 67 de viitori profesori care proiectau planuri de lecție cu GenAI, grupul de calitate superioară nu a diferit la efortul raportat (2.85 vs 3.26), dar a raportat cerințe mentale (3.09 vs 4.03) și frustrare (2.12 vs 3.82) mai scăzute ([[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang și colab. (2026)]]).

Teoria cognitivă a învățării multimedia a lui Mayer (CTML) aplică aceleași presupuneri despre memoria de lucru materialelor înseși, iar prescripțiile ei sunt neobișnuit de concrete: învățăceii învață mai bine din cuvinte și imagini împreună decât din cuvinte singure, când materialul extraneu este exclus, când o lecție este segmentată și ritmată de utilizator în loc să fie prezentată ca un singur bloc continuu, când cuvintele și imaginile corespunzătoare apar aproape și în același timp și când narațiunea este conversațională și într-o voce umană prietenoasă, nu formală sau generată de mașină.

### Atenția: măsurată constant, definită rar

Cognitivismul a așezat atenția printre procesele sale centrale și apoi a lăsat termenul vag, iar literatura despre educația cu IA a dus mai departe această imprecizie. În studiile de aici, termenul numește trei lucruri diferite: unde se îndreaptă privirea, dacă mintea rămâne la sarcină și cât efort de control recrutează sarcina. Fiecare are propria măsură, iar confundarea lor este motivul pentru care cifrele de acuratețe circulă prost între lucrări.

Detectarea divagării mentale arată costul acestei imprecizii. Bodonhelyi și colegii au revizuit 60 de studii, apoi au rulat din nou 14 seturi de date sub un singur protocol independent de persoană: AUC mediu a scăzut de la 87.6%, cum era raportat, la 59.1% odată ce modelul era testat pe învățăcei nevăzuți ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi și colab., 2027]]). Fiecare modalitate a rămas peste nivelul șansei și niciuna nu l-a depășit cu mult, ceea ce este starea onestă a artei pentru [[sensor-and-gaze-analytics|detectarea atenției]] în săli de clasă.

Atenția este și un rezultat despre care se acuză că utilizarea IA îl degradează, iar dovezile se despart în funcție de mecanism. La 530 de studenți, strategiile care se corelau cu o distragere digitală mai mică erau cele de autoreglare — stabilirea obiectivelor, structurarea mediului, gestionarea timpului —, nu voința ([[decreasing-digital-distraction-college-online-learning-2026|Shi și colab., 2026]]). Treisprezece copii de șase-șapte ani și șaisprezece adulți au purtat aceeași conversație de cinci minute cu ChatGPT într-un scanner; adulții au arătat o conectivitate intrinsecă mai puternică în rețelele frontoparietală (F(1,27) = 8.77, P = 0.006) și de saliență (F(1,27) = 5.65, P = 0.025), iar copiii nu ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus și colab., 2026]]). Este o mică diferență de dezvoltare într-o singură sarcină, nu un verdict asupra capacității de atenție.

Pentru practică, distincția contează: un instrument care raportează „atenția” raportează de obicei privirea sau un clasificator de stare off-task, iar niciunul nu justifică afirmația că învățăcelul este implicat sau învață. Vezi [[student-engagement|implicarea studentului]] pentru latura rezultatului.

### Cognitivismul față de behaviorism și constructivism

- **Față de [[behaviorism|behaviorism]]:** Behaviorismul explică învățarea ca schimbare comportamentală observabilă prin întărire și repetiție; cognitivismul insistă asupra reprezentărilor interne și urmărește stările mentale. Practica IA arată adesea un decalaj de tipul „constructivism cu numele, behaviorism în practică”, dar proiectele cognitiviste (modelarea studentului, trasarea cunoștințelor) se disting de exersarea behavioristă pură cu feedback pentru că *reprezintă și se adaptează la cunoașterea inferată a învățăcelului*, în loc să se limiteze la întărirea răspunsurilor.
- **Față de [[constructivist|constructivism]]:** Constructivismul susține că [[learners|învățăceii]] construiesc activ sens prin experiență; cognitivismul pune accent pe codificarea corectă a cunoașterii și competenței (adesea prestructure). Linia cognitivistă a AIED-ului (domenii structurate, componente de cunoaștere explicite) este uneori criticată de constructiviști ca prea behavioristă sau prea orientată spre transmitere, în timp ce cognitivismul replică faptul că reprezentarea și trasarea cunoașterii sunt ceea ce face posibilă instruirea cu adevărat adaptivă.
- **Față de [[learning-sciences|științele învățării]]:** Cognitivismul furnizează mecanismele cu care proiectează acel domeniu — memoria de lucru, codificarea, recuperarea, componentele de cunoaștere descompozabile —, dar nu este el însuși orientat spre proiectare. El explică modul în care se produce învățarea; științele învățării întreabă cum să construiești medii în care ea se produce și supun aceste proiecte testului empiric.

### Tensiunea din era IA: granița cognitivismului este sub presiune

[[generative-ai|IA generativă]] atât extinde, cât și contestă cognitivismul. Îl extinde făcând reprezentările cunoașterii mai puternice (LLM-urile ca motoare de cunoaștere care pot fi urmărite prin [[knowledge-tracing|trasarea cunoștințelor]] și adaptate prin [[student-modeling|modelarea studentului]]). Îl contestă complicând *unde* „este” cogniția: atunci când IA îndeplinește funcții de raționament, memorie și chiar funcții de tip metacognitiv, presupunerea cognitivistă că învățarea este prelucrare internă în mintea individuală este zdruncinată — după cum argumentează [[distributed-cognition|cogniția distribuită]], [[ai-cognitive-partner-co-regulation-learning|co-reglarea]] și încadrările post-umane, cogniția poate fi distribuită între sisteme umane și artificiale. Totuși întrebarea cognitivistă rămâne cea centrală a domeniului: *interiorizează învățăcelul cunoașterea sau o ține instrumentul?* Aceasta este întrebarea descărcării cognitive și a decalajului performanță–învățare în forma ei cea mai pură.

Un experiment din 2026 dă laturii memoriei a acelei granițe un mod de eșec concret. Doar 44.8% dintre cei 328 de adulți care au citit un rezumat de IA înșelător au identificat ulterior corect un detaliu din videoclip, față de 83.6% dintre cei care au citit un rezumat consistent. Eticheta de IA sau de om nu a făcut nicio diferență și nici încrederea declarată în IA ([[sim-ai-summary-memory-distortion-2026|Sim, Eiger & Kohno, 2026]]). Este memoria sursei, nu învățarea în clasă, dar un rezumat fluent poate suprascrie înregistrarea sursei de către un învățăcel, ceea ce contează pentru studiu și evaluare.

## Implicații pentru proiectare și cercetare

1. **Proiectează pentru interiorizare, nu doar pentru performanță.** AIED-ul cognitivist ar trebui evaluat după dacă învățăcelul poate recupera și aplica cunoașterea *fără* instrument — nu după performanța asistată. Acesta este [[ai-misuse-learning-harm|decalajul performanță–învățare]] și rațiunea pentru măsurarea [[transfer-of-learning|transferului]] fără asistență.
2. **Reprezintă învățăcelul, nu doar răspunde.** Atașează [[student-modeling|modelarea studentului]] și [[knowledge-tracing|trasarea cunoștințelor]] structurate dialogului cu IA, astfel încât sistemul să se adapteze la cunoașterea inferată, în loc să răspundă fluent, dar orbește.([[educlaw-bench-pedagogical-llm-agents-2026|Lee și colab., 2026]])
3. **Respectă limitele memoriei de lucru.** Aplică teoria încărcării cognitive la UX-ul IA: reduce încărcarea extrinsecă (frecare, interfețe supraîncărcate) păstrând prelucrarea germană ([[desirable-difficulties|efortul productiv]], practica recuperării), în loc să minimizezi orice cerință cognitivă.
4. **Calibrează metacogniția.** Deoarece [[metacognition|metacogniția]] guvernează când aleg învățăceii să descarce, predarea calibrării (a ști ce poți face efectiv fără asistență) este răspunsul cognitivist la supra-dependență (vezi [[cognitive-offloading|descărcarea cognitivă]]).

Dezvoltarea este o întrebare separată: aceste mecanisme sunt tratate ca stabile, în timp ce [[developmental-psychology|psihologia dezvoltării]] întreabă cum se schimbă ele cu vârsta și ce înseamnă aceasta pentru utilizarea IA pe grupe de vârstă.

## Idei greșite frecvente

- **„Reprezentările mentale sunt neobservabile, deci afirmațiile cognitive despre învățare sunt presupuneri.”** Reconstruirea imaginilor din **EEG**-ul învățăceilor în timpul unor videoclipuri științifice a arătat că **fidelitatea reprezentării urmărea performanța la test** (coeficient de regresie **0.8481, R² = 0.79**). Premisa cognitivistă a reprezentării interne este măsurabilă, iar măsurarea a prezis rezultatul.
- **„Un R² mare înseamnă că reprezentarea explică învățarea.”** R² = 0.79 este o asociere puternică între fidelitate și performanța pe același material. Nu stabilește că ridicarea fidelității ridică performanța, care este afirmația intervențională.
- **„Componentele de cunoaștere sunt o ficțiune de modelare convenabilă.”** Descompozabilitatea este ceea ce face posibile [[knowledge-tracing|trasarea cunoștințelor]] și [[cognitive-diagnosis|diagnoza cognitivă]], iar metodele funcționează în măsura în care presupunerea rezistă. A o trata ca ficțiune aruncă motivul pentru care metodele produc estimări utilizabile — în timp ce a o trata ca fapt supradimensionează ce îți spune un model ajustat despre o minte.
