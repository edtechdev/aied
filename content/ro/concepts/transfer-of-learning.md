---
title: Transferul învățării
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-13T23:32:41-05:00"
translation_of: "concepts/transfer-of-learning"
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Transferul învățării** — măsura în care cunoștințele sau deprinderile dobândite într-un context (de exemplu, exersarea cu un instrument de IA) persistă și se aplică într-un context diferit (de exemplu, performanța independentă, fără instrument). În [[ai-education|IA în educație]], transferul este întrebarea deschisă centrală: dacă câștigurile de performanță pe care elevii le arată *cu* instrumente de IA se traduc în învățare durabilă pe care o pot demonstra *fără* ele.

## Întrebări de reflecție

- Iată un tipar izbitor: elevii arată adesea câștiguri imediate la sarcinile asistate de IA, dar aceste câștiguri pot dispărea — sau chiar se pot inversa — atunci când IA este retrasă. Înainte de a citi explicațiile, de ce crezi că un instrument care ajută clar în momentul respectiv ar putea să îi lase pe elevi într-o situație mai proastă fără el?
- Gândește-te la ceva ce ai învățat să faci cu un tutor, cu un calculator sau cu un asistent și apoi ai trebuit să faci singur. S-a transferat deprinderea sau te-ai simțit dependent de ajutor? Ce anume a diferit între experiențele care s-au transferat bine și cele care nu?
- O intuiție răspândită este că „practica este practică” — că a face o sarcină cu ajutor construiește aceeași deprindere ca a o face singur. Unde ar putea această intuiție să inducă în eroare, mai ales când ajutorul este o IA care finalizează raționamentul în locul tău, în loc să te ghideze prin el?
- Distincția este între „efecte cu” o tehnologie și „efecte ale” ei: a performa mai bine în timp ce folosești instrumentul versus a deveni mai capabil fără el. Dacă ești instructor, proiectant sau student, care dintre acestea este scopul tău real și cum ai ști că l-ai atins?
- Dovezile sugerează că contează câtă muncă cognitivă delegi: descărcarea sarcinilor de suprafață, cum ar fi gramatica, afectează transferul mai puțin decât descărcarea raționamentului profund și a structurii. Gândește-te la ultima dată când ai folosit IA la o temă. Ce „strat” ai delegat și ce prezice alegerea ta despre ceea ce vei reține?
- Mai multe condiții ar putea sprijini transferul pozitiv: [[guardrails|gărzi de siguranță]] [[pedagogy|pedagogice]], retragerea treptată a sprijinului, calibrarea la nivelul de pregătire al învățăcelului. Dacă ai proiecta (sau dacă ai fi utilizatorul) un instrument de învățare bazat pe IA, pe ce ai insista pentru ca câștigurile obținute în timpul folosirii lui să devină capacitate durabilă fără el?

## Introducere

Transferul învățării este o problemă fundamentală pentru [[research-methods-aied|cercetarea]] educațională, iar instrumentele de IA au făcut-o urgentă. Tiparul empiric definitoriu documentat în studiile despre IA în educație este un **paradox al transferului**: elevii care folosesc IA arată de obicei câștiguri imediate și măsurabile la sarcinile la care IA este disponibilă, însă aceste câștiguri adesea nu persistă — sau chiar se inversează — atunci când IA este retrasă și elevii trebuie să demonstreze înțelegerea în mod independent. Acest tipar implică [[cognitive-offloading|supra-dependența]], teoria încărcării cognitive și [[metacognition|metacogniția]] ca mecanisme aflate în joc și se leagă direct de dezbaterile despre proiectarea [[intelligent-tutoring|tutoratului cu IA]].

Pregătirea nu este transfer: practica vorbită asistată de IA a fost asociată cu o [[anxiety-and-stress|anxietate]] mai scăzută la vorbire și cu o disponibilitate mai mare de a comunica cu oameni, însă niciunul dintre studii nu a observat vorbirea cu oameni, lăsând traseul de la repetiția cu IA la capacitatea comunicativă umană o propunere pedagogică netestată ([[ai-speaking-practice-communicative-readiness-2026|Wang & Li (2026)]]).

### Paradoxul transferului

Elevii care folosesc IA arată de obicei **câștiguri imediate și măsurabile** la sarcinile la care IA este disponibilă. Însă când IA este retrasă:

- Efectele devin **mixte sau negative**
- Câștigurile adesea **nu se transferă** în contexte neevaluate
- Elevii pot deveni **dependenți de instrument** în detrimentul raționamentului independent

Baza de dovezi, sintetizată în studiul [[stanford-evidence-base-ai-k12-2026|Stanford Evidence Base on AI in K-12]], este consecventă între domenii:

| Studiu | Context | Efect imediat | Efect de transfer | Mecanism |
|---|---|---|---|---|
| Bastani et al. (2025) | Matematică de liceu | Note de practică mai mari | **~17% mai slab** la examenele finale fără materiale | Un chatbot generalist a făcut munca |
| Chen et al. (2025) | Teme de programare | Punctaje mai mari la teme | **Nicio îmbunătățire** la examenele fără asistență | Tutorul [[llm|LLM]] a rezolvat problemele în locul studenților |
| Lehmann et al. (2025) | Programare | Mai multe subiecte acoperite | **Înțelegere afectată**; decalaje adâncite | IA generalistă pentru învățăcei cu cunoștințe anterioare reduse |
| Stadler et al. (2024) | Cercetare academică | Finalizarea sarcinii mai rapidă | **Raționament de calitate mai scăzută** față de căutare | [[student-engagement|Implicare]] cognitivă redusă |
| Kosmyna et al. (2025) | Scriere de eseuri | Calitate mai bună a eseului | **83% nu și-au reamintit** propriile citate | Autorie externalizată |

Toate cele cinci studii arată un tipar de **transfer negativ sau nul** atunci când intervenția este IA generalistă.

### Mecanisme care subminează transferul

**Deplasarea metacognitivă.** IA care finalizează raționamentul reduce oportunitățile elevilor de a-și monitoriza propria înțelegere și de a-și selecta strategiile. Elevii care au folosit IA au fost mai puțin capabili să își explice răspunsurile atunci când au fost întrebați. Aceasta se leagă de cercetarea despre [[metacognition|metacogniție]] și automonitorizare și de [[vibe-compiler-metacognition-genai-agency-2026|dovada că instruirea structurată crește competența metacognitivă, în timp ce asistenții LLM generici nu o fac]].

**Suprimarea încărcării germane.** IA generalistă reduce nu doar încărcarea cognitivă extraneză (distractoare), ci și încărcarea *germană* — efortul mental productiv care codifică cunoștințe durabile. Practica mai ușoară se simte mai bine, dar stochează urme mai slabe. Vezi teoria încărcării cognitive și distincția dintre [[stanford-evidence-base-ai-k12-2026|IA specifică tutoratului și IA generalistă]].

**Supra-dependența / inversarea expertizei.** Novicii cărora li se dau răspunsuri nu își construiesc scheme. IA generalistă oferă răspunsuri; tutoratul eficace oferă îndrumare structurată. Atunci când novicii primesc scurtături de nivel expert, învățarea este perturbată — principiul [[desirable-difficulties|dificultăților dezirabile]] în sens invers.

**Performanța dependentă de instrument.** Elevii pot optimiza pentru caracteristicile specifice ale instrumentului de IA ([[prompt-engineering|ingineria prompturilor]], dependența de structura codului generat) în loc să construiască generalizare de domeniu — o formă de [[cognitive-offloading-speedup-illusion|descărcare cognitivă]] care pare productivă, dar înlocuiește învățarea durabilă.

O sală de clasă protejată poate preda și obiceiul greșit: [[shi-genai-experiential-learning-management-education-2026|Shi, Dai & Zhang (2026)]] avertizează că [[simulation|simulările]] cu reguli fixate dinainte elimină incertitudinea și întăresc urmarea regulilor, astfel încât obiceiurile decizionale formate în interiorul lor pot deveni o vulnerabilitate cognitivă odată ce elevii întâlnesc interese concurente și informație incompletă în contexte reale.
**Descărcarea sensibilă la strat și transferul.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]] testează direct distincția lui Salomon, Perkins & Globerson dintre „efecte cu tehnologia” și „efecte ale tehnologiei” în scrierea asistată de [[generative-ai|IA generativă]]: un cvasi-experiment de opt săptămâni a constatat că colaborarea deschisă cu IA a maximizat performanța de scriere asistată, dar a produs *cele mai slabe* rezultate de transfer apropiat independent, fără IA, în timp ce sprijinul delimitat însoțit de reflecție a păstrat competența independentă. Straturile mai profunde de descărcare (raționament, structură) au prezis un transfer mai slab decât straturile de suprafață (gramatică). Aceasta este dovadă directă din sala de clasă că câștigurile de performanță obținute *cu* sprijinul IA nu se transferă în performanța independentă *fără* sprijin — și că adâncimea delegării, nu doar folosirea sau nu a IA, modelează transferul.

Un exemplu complementar, deși confundat, vine din [[physics-education|fizică]]: reproiectarea unui curs introductiv de fizică nucleară și a particulelor la Ruhr University Bochum ([[ai-particle-physics-education-redesign-2026|Mikhasenko et al., 2026]]) i-a făcut pe studenți să finalizeze cu succes probleme de cercetare colaborative și bogate în resurse cu asistență din partea IA, însă aceiași studenți au obținut în medie 20,6/80 la un examen scris convențional fără ajutor, iar câteva tentative serioase nu au reușit să finalizeze calcule standard. Autorii interpretează aceasta ca dovadă că performanța asistată nu se transferă automat în performanța neasistată, iar remediul lor este proiectarea deliberată: transformarea examenului scris în singurul determinant al notei, publicarea dinainte a problemelor de seminar pentru ca timpul de curs să devină discuție pregătită și adăugarea pregătirii prealabile, a exemplelor rezolvate și a consolidării în jurul muncii exploratorii în care IA este permisă.

Imaginea sa în oglindă este [[deskilling|decalificarea]], unde o capacitate nu se formează niciodată sau se estompează din lipsă de folosire.

## Condiții care sprijină transferul pozitiv

Dovezile limitate sugerează că transferul este posibil atunci când:

- **Există gărzi de siguranță pedagogice** — indicii pas cu pas, adresarea [[misconceptions|ideilor greșite]], [[socratic-method|interogarea socratică]] (varianta de tutorat din Bastani et al., 2025)
- **Strategiile tradiționale sunt păstrate** — luarea de notițe însoțită de folosirea IA a îmbunătățit retenția (Kreijkes et al., 2026)
- **IA este folosită pentru practică [[formative-assessment|formativă]], nu [[summative-assessment|sumativă]]** — sprijin de tip schelă în timpul învățării, nu în timpul evaluării
- **Formatul practicii este potrivit cunoștințelor care se transferă.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] constată că beneficiile practicii de reactualizare adesea nu se transferă la probleme nefamiliare — ele întăresc memoria pentru o procedură fără a permite folosirea ei în contexte noi — și că generalizarea durabilă la aplicații noi cere asocierea practicii cu exemple rezolvate care sprijină inducerea deprinderii; raportul optim exemplu–problemă depinde așadar de faptul dacă conținutul este un fapt exact sau o deprindere generalizabilă.
- **Expertiza învățăcelului este calibrată** — instrumentul adaptează sprijinul la nivelul de pregătire, în loc să ofere implicit asistență completă

- **Transferul ca criteriu care separă învățarea de asistență.** [[yan-agentivism-learning-theory-ai-2026|Yan și Gašević (2026)]] își construiesc teoria învățării om–IA în jurul transferului sub sprijin redus: performanța asistată contează ca învățare doar dacă capacitatea persistă odată ce sprijinul este retras, ceea ce face din transfer testul, nu un singur rezultat printre altele. Propoziția lor este direcțională: cerința de verificare a surselor sau de justificare în timpul muncii sprijinite de IA ar trebui să îmbunătățească performanța întârziată, în timp ce delegarea repetată cu frecare redusă, fără reconstrucție, ar trebui să slăbească calibrarea pe care învățăceii o au asupra propriei competențe.

- **Îndrumarea este situată lângă muncă.** Împotriva tiparului de transfer negativ din tabelul de mai sus, o comparație cu 36 de participanți a constatat că învățăceii asistați de un robot de birou și-au menținut punctajul la 7,0/10 după retragerea ajutorului, în timp ce învățăceii asistați de ChatGPT au coborât la 4,4/10, un punctaj de transfer pe termen scurt cu 60% mai mare ([[aifred-desk-robotic-ai-guidance-2026|Orlando et al. (2026)]]). Rezultatul este un transfer pe termen scurt, măsurat la aproximativ 35 de minute după sarcină, fără test de retenție întârziată, la 36 de participanți dintr-un singur campus.

Aceasta se aliniază cu cercetarea despre [[intelligent-tutoring|tutoratul cu IA]], care arată că instrumentele specifice tutoratului, cu gărzi de siguranță pedagogice, depășesc [[conversational-ai|chatboții]] generaliști, și cu principiile [[scaffolding|sprijinului de tip schelă]] privind retragerea treptată a ajutorului pe măsură ce competența crește.

### Întrebări fără răspuns

1. **Scala temporală:** Se îmbunătățește transferul pe parcursul săptămânilor sau lunilor de folosire, sau dependența se adâncește?
2. **Diferențe de domeniu:** Este transferul mai bun în domenii bine structurate (matematică) decât în domenii slab structurate (scriere)?
3. **Diferențe individuale:** Suferă elevii cu [[prior-knowledge|cunoștințe anterioare]] bogate mai puțin de pierdere de transfer decât novicii?
4. **Remedierea deprinderilor:** Pot sesiunile explicite de practică „fără IA” inversa dependența de instrument?

Întrebarea despre scala temporală are acum o formalizare. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] numește intervalul de după retragere *spălare cognitivă* și îi atribuie patru rezultate candidate: revenire elastică, platou parțial, schelă latentă și supra-recuperare. Reversibilitatea, argumentează lucrarea, este ceea ce determină severitatea, iar autoarea propune un protocol preregistrabil cu trei brațe și douăzeci și două de săptămâni pentru a o măsura. Studiile de mai sus au testat transferul la câteva ore după încetarea asistenței, așa că săptămânile următoare reprezintă partea primei întrebări deschise care rămâne cu adevărat nemăsurată.

Nici lacuna nu se limitează la studiile de mai sus. O revizuire a 41 de studii ESL/EFL despre scrierea academică asistată de IA generativă a găsit unul singur, Tekir, care a folosit testare ulterioară întârziată pentru a verifica dacă beneficii reflexive persistă, și niciunul care să demonstreze că beneficiile supraviețuiesc retragerii instrumentului. Niciun alt studiu inclus nu revine la aceiași autori după ce modelul dispare, așa că în acest domeniu intervalul de după retragere nu este măsurat superficial, ci deloc ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo și Ithindi, 2026]]).

**Retragerea instrumentului schimbă condițiile, nu sarcina, așa că o retestare pe aceeași sarcină măsoară independența, nu transferul.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]] propune punctarea învățării mediate de IA prin competență reziduală: performanța independentă după ce IA este retrasă, raportată la o bază de referință și enunțată la unul dintre patru niveluri. Doar cele două exterioare, transferul apropiat și cel îndepărtat, sunt transfer în sens strict, în timp ce primele două testează retragerea și întârzierea. Aceeași contabilitate face din dependență ceva măsurabil, pentru că doi învățăcei pot arăta aceeași scădere de la asistat la independent, în timp ce unul a câștigat mult mai mult pe măsura neasistată. Este o lucrare teoretică fără date, iar contribuția ei este ținerea evidenței, nu dovada că vreun program produce competență reziduală.

Transferul între limbi este forma cea mai subțire din dosar. Într-un studiu [[english-education|EAP]] de cincisprezece săptămâni din Arabia Saudită, afirmația că strategiile argumentative s-au transferat în arabă s-a bazat pe 18 segmente autodeclarate din 330 de reflecții codificate, iar nicio sarcină de argumentare nu a fost aplicată în limba maternă pentru a o verifica; aceleași jurnale care au furnizat dovezile au furnizat și instrucțiunea de a reflecta. Transferul autodeclarat este o afirmație despre ceea ce cred învățăceii că au făcut și nu poate separa generalizarea de un student care învață ce ar trebui să conțină o reflecție ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**Asistența care ridică scorul poate să nu supraviețuiască propriei retrageri.** [[wan-ai-radiology-education-meta-analysis-2026|Wan et al. (2026)]] au cumulat 23 de studii randomizate despre instruirea radiologică sprijinită de IA și au găsit un câștig mare la performanța pe termen scurt (g = 0,96, IC 95% 0,75–1,16), dar doar patru studii, cu 252 de învățăcei, au evaluat interpretarea fără instrument, iar acestea erau prea heterogene pentru a fi cumulate (I² = 89,5%; interval de predicție −0,60 la 3,07). Autorii numesc retenția și transferul neasistat drept rezultatul pe care domeniul nu l-a măsurat.

### Conexiuni cu concepte înrudite

Transferul învățării se leagă de [[metacognition|metacogniție]] (automonitorizarea înțelegerii), de teoria încărcării cognitive (încărcare germană versus extraneză), de [[desirable-difficulties|dificultățile dezirabile]] (străduință productivă), de [[scaffolding|sprijinul de tip schelă]] (retragerea ajutorului), de [[cognitive-offloading|supra-dependență]] (dependența de instrument) și de [[sociocultural-learning|învățarea socioculturală]] (IA generalistă operează în afara zonei proximale de dezvoltare, finalizând munca în locul elevilor). Este puntea dintre performanța asistată și învățarea autentică — distincția din [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]] și întrebarea centrală pentru eficacitatea [[intelligent-tutoring|tutoratului cu IA]].

**Al doilea test fără IA vine dintr-un studiu de clasă, nu dintr-o revizuire.** [[error-based-instruction-challenge-ai-stem-2026|Agastine și Badhri Narayanaa (2026)]] au măsurat transferul întârziat cu IA retrasă în 12 clase de fizică prestabilite: 459 din 480 de studenți au finalizat testul fără IA, iar condiția de critică a erorilor a păstrat un avantaj la nivel de clasă care a rezistat și când orice singură clasă a fost exclusă. Designul este nerandomizat, așa că estimarea se sprijină pe ajustarea după bază și pe modelarea la nivel de clasă, dar este una dintre puținele încercări de a testa dacă munca de critică a erorilor trece dincolo de instrument.

## Idei greșite frecvente

**„Câștigurile la sarcinile asistate de IA demonstrează învățare transferabilă.”** Dovezile găsesc tiparul opus: **toate cele cinci studii** din sinteza prezentată aici arată **transfer negativ sau nul** atunci când intervenția este IA generalistă — elevi de liceu la matematică, cu note de practică mai mari, obținând **cu aproximativ 17% mai slab** la examenele finale fără materiale, și un studiu de scriere de eseuri în care **83% nu și-au reamintit propriile citate**. Performanța asistată imediată este cea mai puțin transferabilă măsură disponibilă.

**„Dacă un student poate face lucrul cu IA, atunci îl poate face.”** Aceasta este definiția eșecului, nu absența lui. Transferul cere ca capacitatea să supraviețuiască retragerii sprijinului, iar studiile care testează retragerea constată că acea capacitate se afla în instrument. Un învățăcel care poate produce un artefact în timp ce raționamentul este executat în altă parte a fost instruit într-o altă deprindere: operarea instrumentului.

**„Transferul vine din modele mai capabile.”** Transferul vine din condițiile care îl produc — generalitatea practicii, variabilitatea contextelor și măsura în care învățăcelul a generat el însuși raționamentul. Capacitatea modelului ridică plafonul performanței asistate și nu face nimic anume pentru ceea ce rămâne atunci când modelul dispare.

**„Îndrumarea sprijină mereu transferul, deci mai multă îndrumare este mai bine.”** Îndrumarea care execută raționamentul înlocuiește procesul de care depinde transferul. Distincția este între ajutorul care îl lasă pe învățăcel să genereze pasul următor și ajutorul care îl generează în locul lui — și doar primul se află de partea transferului a acestei linii.
