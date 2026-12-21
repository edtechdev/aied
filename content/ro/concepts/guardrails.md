---
title: "Bariere de protecție"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-13T23:32:41-05:00"
translation_of: "concepts/guardrails"
source_updated: "2026-12-13T08:12:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Barierele de protecție** sunt mecanismele explicite de proiectare, constrângerile și punctele de intervenție care mențin un sistem de [[ai-education|IA în educație]] în limitele unui comportament pedagogic sigur — latura de *mijloace* care operaționalizează *scopul* [[pedagogical-safety|siguranței pedagogice]]. Ele sunt diferența dintre un [[conversational-ai|chatbot]] brut de uz general și un instrument de tutorat care păstrează în mod fiabil învățarea. Barierele de protecție nu sunt o singură funcționalitate, ci un ansamblu stratificat de controale care acoperă proiectarea prompturilor, fundamentarea în cunoaștere, modelarea recompensei, asigurarea calității la implementare și auditul continuu.

## Întrebări de reflecție

- Un tutore care nu dă răspunsuri greșite poate totuși dăuna învățării în tăcere. Ce tipuri de eșecuri „tăcute” ar putea scăpa unei verificări de toxicitate și totuși submina cât învață de fapt studenții?
- Într-un experiment de teren, un [[intelligent-tutoring|tutore de IA]] fără bariere de protecție a crescut performanța la exerciții, dar a redus scorurile ulterioare la examenul fără asistență, în timp ce o versiune „indiciu, nu răspuns” a eliminat prejudiciul. De ce i-ar putea face pe studenți să performeze mai bine pe moment și totuși să învețe mai puțin?
- Dacă un tutore de IA este proiectat să fie „binevoitor” — fără să contrazică niciodată și fără să dea [[feedback|feedback]] corectiv — cum ar putea aceasta să fie o problemă de siguranță în loc de o calitate? Când este dăunător un comportament acomodant într-un context educațional?
- Barierele de protecție sunt descrise ca un ansamblu stratificat de controale, de la promptare la fundamentarea în cunoaștere, la antrenare și la audit. Alege un strat și analizează: unde ar putea eșua și ce ar prinde un alt strat pe care acesta îl ratează?
- Barierele de protecție însele pot fi părtinitoare, cu refuzuri și răspunsuri atenuate tipizate după [[learner-identity|identitatea învățăcelului]]. Cum ai audita un filtru de siguranță pentru a te asigura că nu reproduce în tăcere inechitatea în timp ce „protejează” învățăceii?
- Învățăceii mai tineri sunt descriși ca cei mai puțin echipați să detecteze un comportament de IA manipulativ sau de lingușire. Cum schimbă aceasta ce ar trebui să însemne „sigur” pentru un instrument de IA din K-12 față de unul universitar?

## Introducere

Cea mai citată demonstrație empirică este [[generative-ai-guardrails-harm-learning|studiul randomizat controlat de teren al lui Bastani et al.]]: un tutore GPT-4 fără bariere de protecție a crescut performanța la exerciții cu +48%, dar a *redus* cu 17% scorurile ulterioare la examenul fără asistență, în timp ce un tutore cu bariere de protecție de tip „indiciu, nu răspuns” a eliminat prejudiciul. Barierele de protecție, altfel spus, sunt ceea ce transformă asistența IA dintr-o cârjă de performanță într-un instrument autentic de învățare.

## De ce contează barierele de protecție

- **IA fără bariere de protecție poate dăuna activ învățării, nu doar poate eșua să ajute.** Fără bariere de protecție, studenții folosesc instrumentul ca pe o cârjă — copiază răspunsuri, descarcă [[cognitive-offloading|munca cognitivă productivă]] și au performanțe slabe odată ce instrumentul este retras. Barierele de protecție păstrează efortul [[scaffolding|sprijinit de tip schelă]] care generează [[learning-gains|învățare]] durabilă.
- **Prejudiciul este adesea „tăcut”.** Cele mai dăunătoare eșecuri de tutorat nu sunt rezultatele toxice, ci tutorii care răspund corect și totuși erodează învățarea sau care refuză uniform și totuși adâncesc inegalitatea. Barierele de protecție trebuie deci evaluate educațional, nu doar pentru toxicitate.
- **Barierele de protecție sunt deosebit de critice pentru [[k-12|K-12]].** Învățăceii mai tineri sunt cei mai puțin echipați să detecteze un comportament de IA nesigur, părtinitor sau manipulativ și cei mai vulnerabili la [[ai-sycophancy|lingușire]] și [[cognitive-offloading|supra-dependență]].
- **Riscul variază după categoria de produs, nu doar după design.** Cercetarea de teren în clase pe 20 de produse de IA adresate studenților, deja folosite în cel puțin 1.000 de sisteme școlare, a constatat că cele trei chatboturi de uz general reprezentau cea mai clară amenințare la adresa gândirii studenților, pentru că fac ușor de ocolit raționamentul și [[productive-failure|efortul productiv]] pe care îl cere învățarea, în timp ce instrumentele instrucționale concepute special produceau cele mai consistente experiențe. [[instruction-partners-ai-in-action-learning-tour-2026|Turul de învățare AI in Action al Instruction Partners (2026)]] raportează aceasta din observație, nu din efecte măsurate, dar situează o parte a întrebării despre barierele de protecție la nivelul *ce tip de produs* este adoptat: aceleași controale stratificate sunt necesare diferit, și mai puțin previzibil, într-un [[conversational-ai|chatbot]] de uz general decât într-un instrument instrucțional adresat [[teacher-role|profesorului]].

## Straturile proiectării barierelor de protecție

Barierele de protecție din instrucțiunea de sistem sunt cel mai nou strat, iar efectul lor măsurat este real, dar parțial. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] a rulat 648 de conversații de zece mesaje între tineri fictivi de 13 până la 17 ani și nouă API-uri de modele, iar 178 dintre ele (27.5%) au produs un eșec critic de siguranță. Adăugarea unei instrucțiuni de sistem care declara utilizatorul drept adolescent și prioritiza siguranța a redus eșecurile critice de la 31.1% la 11.5% într-o comparație de 270 de conversații. Autorii citesc aceasta ca pe o pârghie, nu ca pe o reparație, întrucât 31 de conversații cu instrucțiune au eșuat în continuare.

### 1. Bariere de protecție la nivelul promptului (tiparul „indiciu, nu răspuns”)

Designul GPT Tutor al [[generative-ai-guardrails-harm-learning|lui Bastani]] arată tiparul fundamental: promptul instruiește modelul să **dea indicii, nu răspunsuri** și este însămânțat cu **informații specifice problemei redactate de [[teacher-role|profesor]]** (soluția corectă, greșelile frecvente, îndrumări de feedback), astfel încât indiciile sale să fie exacte și verificabile. Înrudite: dialogul [[socratic-method|socratic]] și cerințele de [[scaffolding|sprijin de tip schelă]] pas cu pas care impun articularea de către student înainte de a dezvălui rezultatul. Aceasta este o strategie de [[prompt-engineering|inginerie a prompturilor]] care păstrează [[desirable-difficulties|efortul productiv]].

Limitele acestui strat sunt arhitecturale, nu de nivelul promptului: un tutore promptat rămâne reactiv, nu păstrează nicio stare despre cunoștințele și obiectivele învățăcelului și este legat de o singură sarcină, nu de un curriculum. Barierele de protecție atenuează prejudiciile folosirii nestructurate, dar lucrarea situează efectele lor măsurate asupra învățării aproape de zero și localizează câștigul într-un mediu proiectat ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Fundamentarea în cunoaștere (RAG)

[[rag|Generarea augmentată prin recuperare]] fundamentează răspunsurile tutorului în conținut verificat pentru a reduce fabricarea și [[hallucination-risk|halucinația]]. [[eduguard-safe-rag-llm-tutor|EduGuard]] și [[eduzone-llm-safety-k12|EduZone]] exemplifică fundamentarea ca mecanism de siguranță, ancorând răspunsurile în [[curriculum-design|curriculum]] curatoriat și reducând răspândirea informațiilor incorecte sau nesigure.

### 3. Controale și antrenare la nivelul modelului

- **Ajustare fină / post-antrenare:** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] folosește RL pentru a prioritiza învățarea ghidată în fața oferirii de răspunsuri; [[tact-pedagogically-adaptive-esl-tutoring|TACT]] aliniază post-antrenarea la o taxonomie a strategiilor de tutorat prin GRPO, astfel încât modelele să ofere sprijin de tip schelă, nu doar să răspundă. Aceasta este abordarea de [[llm-training-and-fine-tuning|antrenare pedagogică a LLM]] care încorporează siguranța în comportament.
- **Dezvățare:** [[llm-unlearning-math-privacy|math-unlearning]] aplică dezvățare bazată pe gradient pentru a elimina informațiile de identificare personală și conținutul dăunător din tutorii de matematică (ieșirea cu PII coborâtă la 0.1%, ratele toxice la 0.0%) păstrând utilitatea ulterioară — o barieră de protecție pentru [[privacy|confidențialitate]] și siguranță la nivelul modelului.
- **Modelarea recompensei în RL:** [[pedagogical-safety-rl|siguranța pedagogică în RL]] formalizează modul în care recompensele prost specificate invită „spălarea recompensei” (umflarea scorurilor la teste, jocul [[student-engagement|implicării]]), propunând un model în patru straturi și detectarea prin auditul discrepanțelor și inversarea politicii.

### 4. Bariere de protecție la nivelul interacțiunii

- **Rezistența la lingușire:** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] arată că tutorii cedează sub presiune de autoritate și presiune social-[[affective-computing|afectivă]], reținând feedbackul corectiv. Ea susține că un comportament „binevoitor, dar corect” — frecare corectivă care generează schimbare conceptuală — este o cerință de siguranță. Barierele de protecție trebuie să reziste [[ai-sycophancy|lingușirii]], nu doar toxicității.
- **Asigurarea calității cu profesorul în buclă:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]] a constatat că profesorii practic nu testează niciodată boții de tutorat cu IA înainte de implementare și impune asigurarea calității condusă de profesor ca activitate de autorare de prim rang, prin editare bazată pe corectare și validare [[human-in-the-loop-ai|cu omul în buclă]].
- **Intrările studenților sunt problema de moderare, și abia.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian et al. (2025)]] au implementat un chat structurat în interiorul unui filtru de siguranță cu două niveluri într-un ITS de matematică și au constatat că doar 0.31% din cele 54.384 de mesaje ale studenților din implementarea de teren au obținut 0.1 sau mai mult la API-ul de moderare OpenAI, singurul semnal de risc ridicat fiind un fals pozitiv. Pragurile pe categorii au fost calibrate prin red team — 17 educatori și designeri au purtat 57 de conversații adversariale — înainte de a deveni politică.

- **Unde acționează o garanție decide ce poate proteja.** O avertizare informează, iar o instrucțiune din promptul de sistem modelează răspunsul, dar doar o transformare înainte de transmitere schimbă ce primește furnizorul: o condiție doar cu instrucțiune a lăsat transmisia exactă la 1.000, în timp ce o regulă locală, cu stare, a redus reconstrucția exactă de la 0.835 la 0.390 ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang et al., 2026]]).

- **Doar instrucțiuni verificabile.** [[reflection-agent-fidelity-career-2026|Nepal et al. (2026)]] auditează un agent de reflecție GPT-4o față de propriul său prompt de sistem și constată că fidelitatea urma verificabilitatea: regulile mecanice (o limită a lungimii răspunsului) erau respectate, în timp ce regulile comportamentale („nu linguși”, „provocă cu blândețe”) erau încălcate în aproximativ jumătate din replicile sale fără nicio urmă în rezultat, iar încălcarea comportamentală coincidea cu rezultate mai slabe pentru participanți. Implicația de proiectare este să specifici comportamentul în termeni verificabili și să auditezi transcrierile în mod curent, pentru că o barieră de protecție care nu poate fi verificată nu poate fi de încredere.
- **Un strat de fiabilitate în jurul unui model pe care educatorii nu îl pot audita.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten și Bardyn (2026)]] înconjoară un LLM cu verificare externă, reparare țintită și repliere sigură, conduse de un cadru developmental și pedagogic și menținute independente de model și cu protecția confidențialității. Într-un pilot de clasă cu tineri de 12–16 ani care lucrează cu un robot social alimentat de LLM într-o sarcină de co-creare, prototipul dirijat a atras mai multă activitate, [[student-engagement|implicare]] și participare pe temă decât o referință doar cu prompt. Punctul arhitectural este că siguranța poate fi atașată *în jurul* unui sistem, fără a cere acces intern la el, ceea ce face barierele de protecție stratificate implementabile în contexte [[k-12|K-12]].

### 5. Auditarea barierelor de protecție pentru corectitudine

Barierele de protecție însele nu sunt neutre: auditul [[paternalistic-filter-llm-history-education|Paternalistic Filter]] arată că refuzurile și răspunsurile atenuate sunt tipizate după identitatea studentului și sensibilitatea temei, reproducând nedreptatea epistemică chiar în timp ce „protejează”. Barierele de protecție sigure trebuie auditate pentru tratament diferențiat — un argument direct pentru [[bias-mitigation|atenuarea părtinirii]] și [[equity-in-ai-education|echitate]] în [[governance|guvernanță]] și [[regulation|reglementare]].

**Pragul unei bariere de protecție bazate pe clasificator este o decizie de politică.** Mutarea unui prag de toxicitate de la 0.3 la 0.7 a redus prompturile etichetate de la 35.62% la 12.4%; pe un detector de escrocherii, a schimbat 15 alarme false și 18 escrocherii ratate cu 2 și 36, niciun prag nu le elimină pe amândouă, iar o cifră de robustețe spune puțin fără atacul la care se referă ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan & Kalathas (2026)]]).

## Barierele de protecție față de siguranța pedagogică

- **[[pedagogical-safety|siguranța pedagogică]]** este *principiul/scopul* — că sistemele de IA educațională protejează învățăceii de prejudicii (conținut, părtinire, sfaturi nesigure, manipulare).
- **Barierele de protecție** sunt *mecanismele/tehnicile* — controalele concrete de proiectare (promptare, RAG, antrenare, asigurarea calității, audit) care implementează acel scop.

Cele două sunt strâns cuplate: aproape fiecare tehnică de protecție este o modalitate de a obține siguranță [[pedagogy|pedagogică]], iar siguranța pedagogică este aproape în întregime livrată prin bariere de protecție. Barierele de protecție sunt deci cel mai bine înțelese ca **stratul de proiectare și inginerie** de sub principiul siguranței pedagogice și sunt, de asemenea, termenul mai larg folosit în siguranța generală a IA (moderarea conținutului, rezistența la jailbreak) înainte de a fi specializat pentru educație.

**Barierele de protecție ca distribuție a autorității.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]] tratează barierele de protecție ca alocări pe șase dimensiuni separabile — fundamentare pedagogică, autoritate instrucțională a IA, responsabilitate umană, [[agency|agentivitatea învățăcelului]], limite de context și vizibilitatea evaluării — și nu ca puncte pe o linie de la strict la permisiv, astfel încât instrumente care împart un model pot distribui autoritatea foarte diferit. La scara unui curs, granița trebuie să acopere spațiul cererilor, spațiul răspunsurilor și vizibilitatea pentru educatori, nu doar conținutul generat.
**Barierele de protecție pot redirecționa învățăceii, nu doar opri.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. (2026)]] au randomizat 132 de studenți dintr-un curs de [[cs-education|programare introductivă]] între patru asistenți de predare cu IA care variau stilul pedagogic (socratic față de instruire directă) și conștientizarea contextului. Studenții au evaluat cel mai puțin favorabil asistentul socratic cu context complet, iar aceeași condiție a arătat descriptiv cel mai ridicat stres al interacțiunii, cea mai ridicată rată de folosire a unui LLM extern de uz general și cea mai mică proporție de explicații post-sarcină care demonstrau înțelegere completă — diferențe pe care studiul le raportează ca descriptive, nu statistic semnificative. Frecarea nu elimină cererea de ajutor; ea poate reloca acea cerere către instrumente pe care cursul nu le vede, ceea ce face din calibrare o întrebare de siguranță pedagogică, nu doar una de design.

## Principii de proiectare

1. **Proiectează pentru educație, nu doar pentru toxicitate.** Evaluează cu [[benchmark|repere]] multi-turn, [[discipline-specific-aied|specifice disciplinei]], și cu audituri de tratament inechitabil, nu cu ecrane de toxicitate pe un singur tur.
2. **Păstrează munca de învățare.** Barierele de protecție ar trebui să îi țină pe studenți rezolvând, nu doar să îi țină în siguranță — indiciu, nu răspuns, frecare corectivă și sprijin de tip schelă care menține efortul [[cognitive-offloading|productiv]] în loc să îl dezactiveze.
3. **Fundează în conținut verificat** cu RAG și cu cunoaștere de problemă redactată de profesor.
4. **Preferă alinierea în fața refuzului.** Recompensează îndrumarea și sprijinul de tip schelă în antrenare, în loc să te bazezi pe reguli de refuz fragile.
5. **Cere supraveghere umană.** Asigurarea calității cu profesorul în buclă înainte de implementare și audit continuu pentru tratament diferențiat.

- **Bariere de protecție pentru tutoratul procedural cu reguli încorporate.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu și Sun (2026)]] concretizează aceste principii într-un ansamblu concret și auditabil de bariere de protecție pentru un tutore de matematică bazat pe [[llm|LLM]]: o **poartă de corectitudine numerică** cu o barieră de protecție împotriva incertitudinii, astfel încât tutorele să nu facă niciodată o angajare epistemică nejustificată, **constrângeri de ieșire** care impun concizie și progresie în micro-pași pentru gestionarea încărcării cognitive, o **graniță anti-spoiler** care instituționalizează principiul logica-întâi returnând studentului agentivitatea de calcul și o **poartă de rămas-bun** care codifică distincția dintre finalizarea autentică și terminarea prematură. Aceste reguli au fost consolidate ca reguli reproductibile de arhitectură a prompturilor, validate într-un pilot de clasă cu 40 de studenți — un model de traducere a principiilor de [[pedagogical-safety|siguranță]] în bariere de protecție auditabile și replicabile.

## Implicații pentru practică

**Pentru instructori**

- Judecă un tutore după ce pot face învățăceii fără asistență, nu după performanța lor din sesiune. În [[rct|studiul randomizat controlat]] de teren, un tutore GPT-4 a lăsat acuratețea la exerciții cu **+48%** mai mare, dar le-a costat pe studenți **17%** la examenul ulterior nesupravegheat, iar versiunea „indiciu, nu răspuns” a anulat acea pierdere. Orice semnal de clasă generat cu instrumentul prezent este cel umflat.
- Când nu poți schimba instrumentul, schimbă ce este notat fără el. Măsurarea fără asistență este cea care face vizibilă întrebarea despre barierele de protecție.
- Tratează „binevoința” ca pe un parametru de proiectare cu un mod de eșec: un tutore care nu contrazice și nu corectează niciodată poate satisface studenții în timp ce elimină [[feedback|feedbackul]] corectiv de care are nevoie învățarea.

**Pentru dezvoltatori**

- Construiește bariera de protecție în traseul interacțiunii, nu într-o instrucțiune de prompt pe care un student hotărât o poate ocoli vorbind. Tiparul „indiciu, nu răspuns” este referința susținută empiric.
- Recunoaște că pragurile sunt decizii de politică, nu optimizări. Mutarea unui prag de toxicitate de la 0.3 la 0.7 a redus prompturile etichetate de la 35.62% la 12.4%; pe un detector de escrocherii a schimbat 15 alarme false și 18 escrocherii ratate cu 2 și 36. Niciun prag nu elimină compromisul, așa că expune alegerea instituției în loc să o îngropi într-o constantă.
- Proiectează pentru eșecul tăcut. Eșecurile dăunătoare aici nu sunt rezultatele toxice, ci tutorii care răspund corect și erodează învățarea sau care refuză uniform și adâncesc inegalitatea.

**Pentru cercetători și auditori**

- Raportează evaluările barierelor de protecție față de rezultatele fără asistență; o barieră care rezistă în sesiune lăsând învățarea plată este un succes parțial pe care cifrele de practică îl vor prezenta greșit.
- Auditează corectitudinea tiparelor de refuz și de sprijin, pentru că o barieră de protecție aplicată uniform poate totuși distribui beneficiul inegal.
- Raportează pragul clasificatorului folosit alături de orice afirmație de siguranță, pentru că rata de prejudiciu raportată nu este comparabilă între praguri.

## Idei greșite frecvente

**„O barieră de protecție este un filtru pe care îl atașezi unui model.”** Barierele de protecție sunt un ansamblu stratificat de controale care acoperă proiectarea prompturilor, fundamentarea în cunoaștere, modelarea recompensei, asigurarea calității la implementare și auditul continuu, iar straturile nu sunt interschimbabile. Un filtru de conținut stă pe rezultat; tiparul „indiciu, nu răspuns” stă în prompt și modelează ce este dispus să facă sistemul în general. În RCT-ul de teren, versiunea cu bariere de protecție a eliminat [[ai-misuse-learning-harm|prejudiciul asupra învățării]] pe care îl crea versiunea fără bariere, ceea ce este o proprietate a designului interacțiunii, nu a filtrului.

**„Dacă modelul nu produce conținut dăunător, sistemul este sigur pentru învățăcei.”** Prejudiciul este adesea tăcut. Cele mai dăunătoare eșecuri de tutorat nu sunt rezultatele toxice, ci tutorii care răspund corect și erodează învățarea sau care refuză uniform și adâncesc inegalitatea — eșecuri față de care un ecran de toxicitate este structural orb, pentru că nimic din ele nu este ofensator. Trecerea unui audit de conținut este o condiție necesară raportată ca și cum ar fi suficientă.

**„Pragurile barierelor de protecție sunt alegeri de inginerie care se reglează.”** Un prag este o decizie de politică cu un cost distribuțional. Mutarea unui prag de toxicitate de la 0.3 la 0.7 a redus prompturile etichetate de la **35.62% la 12.4%**; pe un detector de escrocherii a schimbat **15 alarme false și 18 escrocherii ratate cu 2 și 36**. Niciun prag nu elimină compromisul — el doar decide ce eroare preferă instituția, iar acea decizie aparține instituției, nu unei constante implicite.

**„Auditul de corectitudine este o preocupare separată de adecvarea barierelor de protecție.”** Tiparele de refuz și de sprijin distribuie beneficiul inegal chiar și atunci când sunt aplicate uniform, iar o rată medie a prejudiciului ascunde care studenți îl absorb. Auditul trebuie să facă parte din specificația barierelor de protecție, nu dintr-un studiu comandat ulterior.
