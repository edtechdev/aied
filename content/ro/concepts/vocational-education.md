---
title: "Educația și formarea profesională"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
type: concept
technology: [human-in-the-loop-ai, intelligent-tutoring, simulation]
assessment: [authentic-assessment]
pedagogy: [career-development-and-readiness, professional-training]
discipline: [vocational education]
audience: [instructors, curriculum designers, institutions]
level: [adult learning, higher ed]
confidence: high
translation_of: "concepts/vocational-education"
source_updated: "2026-11-28T17:05:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_resources: [unesco-2026-integrating-ai-in-tvet-guide]
connected_concepts: [professional-training, adult-learning, higher-ed, career-development-and-readiness, simulation, authentic-assessment, intelligent-tutoring, human-in-the-loop-ai, cognitive-offloading, self-efficacy]
connected_articles: [wang-legacy-curriculum-ai-cte-renewal-2026, ai-vocational-education-training-review, ai-ive-pbl-vocational-design-creativity-2026, ai-supported-oral-assessment-tvet-2026, ai-pedagogical-accompaniment-amico, ai-autonomous-learning-accomplishment-2026, astra-atco-training-simulator, crewscaler-ai-upskilling-framework, genai-xr-architectural-design-education-2026, huang-ai-literacy-vocational-problem-solving-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Educația și formarea profesională** — segmentul educației care pregătește oamenii pentru ocupații, meserii și roluri tehnice anume, organizat în jurul competenței apropiate de practică, nu al cunoașterii disciplinare. Acolo unde învățarea la locul de muncă descrie [[lifelong-learning|recalificarea]] pentru cei deja angajați, VET include și pregătirea inițială pentru o meserie; acolo unde [[higher-ed|învățământul superior]] numește studiile de licență, VET este adesea non-universitar și încadrat de cadre naționale de calificare. Trăsăturile sale definitorii sunt că învățăceii sunt evaluați după ce pot face cu echipamentele, că instruirea are loc lângă atelier, [[simulation|simulator]] sau șantier și că formatorii umani care duc instruirea practică sunt frecvent constrângerea determinantă. În cercetarea despre IA, VET apare atât ca [[learners|populație de învățăcei]] distinctă — una a cărei încredere academică este legată de competența demonstrată și de identitatea ocupațională —, cât și ca bază de dovezi distinctă, mai subțire și mai fragmentată decât literatura despre școală sau universitate.

## Întrebări de reflecție

- Dacă o calificare certifică ce poate face un învățăcel, cât din învățarea asistată de IA contează drept practică autentică și cât înlocuiește repetiția care construiește competența?
- Ce se pierde când un [[agentic-ai|agent de IA]] joacă rolul omologului — pacient, pilot, client — pe care îl juca un formator uman? Ce judecăți nu poate modela un omolog sintetic?
- [[oral-assessment|Evaluarea orală]] nu scalează bine cu dimensiunea clasei. Dacă IA aduce dovezi, dar nu judecă, ce părți din capacitatea de evaluare sunt eliberate și care sunt doar deplasate la [[teacher-role|profesor]]?
- Niciun studiu din baza de dovezi despre IA în VET nu este situat la locul de muncă, deși VET este definită de învățarea bazată pe muncă. Ce ar cere o cercetare credibilă acolo unde se produce învățarea?
- Regulamentul UE privind IA tratează IA care evaluează rezultatele învățării în formarea profesională ca fiind cu risc ridicat, în timp ce unele jurisdicții nu au nicio reglementare. Ar trebui ca achizițiile să urmeze cel mai strict standard disponibil?

## Introducere

Educația și formarea profesională pregătesc oamenii pentru ocupații specifice — tehnicieni auto, controlori de trafic aerian, designeri de interior, lucrători din servicii de îngrijire —, iar moneda sa este competența demonstrată, nu creditele acumulate. Evaluarea tinde să fie bazată pe performanță, instruirea este legată de echipament, iar formatorii calificați care supraveghează practica sunt puțini.

Conceptele vecine diferă în principal prin scop. [[professional-training|Formarea profesională]] acoperă recalificarea la locul de muncă și în companii, mai ales pentru persoanele deja angajate; VET acoperă și pregătirea ocupațională inițială. [[adult-learning|Învățarea adulților]] numește caracteristicile învățăceilor, nu specificitatea ocupațională. [[higher-ed|Învățământul superior]] numește studiile care acordă diplome, în timp ce o mare parte din VET este organizată prin cadre de calificare precum standardele unitare NZQA sau EQF. [[stem-education|Educația STEM]] și VET se suprapun în domeniile tehnice, dar educația STEM vizează înțelegerea conceptuală, în timp ce VET vizează procedura utilizabilă. [[career-development-and-readiness|Dezvoltarea carierei și pregătirea pentru ea]] numește dispozițiile de angajabilitate după care sunt judecate programele VET; VET numește sistemul instrucțional ținut responsabil pentru producerea lor.

Ceea ce este distinctiv la IA în VET este un decalaj între ce spune sectorul că vrea și ce construiește: [[constructivist|teoria constructivistă]] este susținută pe scară largă, în timp ce sistemele behavioriste de exersare repetitivă domină, iar proiectările centrate pe agentivitatea învățăcelului rămân rare. Întrebarea recurentă de proiectare nu este dacă IA poate livra instruire, ci dacă poate absorbi părțile învățării profesionale care sunt scumpe din punct de vedere al personalului — scenarii realiste, feedback în timp util, omologi jucați de actori, dovezi orale — fără a înlocui practica ce produce competența.

Un curriculum care urmează orice performează acum instrumentul riscă să producă [[deskilling|descalificarea]] meseriei pe care intenționează să o modernizeze.

## Cum apare IA în educația și formarea profesională

- **O bază de dovezi tânără, fragmentată și concentrată geografic.** Prima [[meta-analysis-systematic-review|revizuire sistematică]] a IA în VET ([[ai-vocational-education-training-review|Deutscher et al., 2026]]) a identificat 26 de studii empirice publicate între 2015–2026 prin ERIC, Web of Science și Elicit, după ghidurile PRISMA: nouă în domenii tehnice, nouă generale, cinci în administrarea afacerilor și trei în sănătate. Contextele erau șase de sală de clasă, opt online, patru mixte și opt bazate pe simulare — și niciunul la locul de muncă, în ciuda caracterului VET bazat pe muncă. Șaptesprezece din cele 26 proveneau din Asia; doar nouă studii împărțeau cel puțin o referință și niciunul nu se cita reciproc. Cinci erau experimente randomizate, iar 21 foloseau designuri pre-experimentale sau cvasi-experimentale, măsurând în principal rezultate imediat după intervenție, și doar trei le ofereau învățăceilor un rol activ într-o proiectare împuternicită de IA. Autorii avertizează asupra unei „capcane Turing” educaționale — folosirea IA pentru a replica instruirea umană, în loc să augmenteze [[human-in-the-loop-ai|judecata umană]] — și cer cazuri de eșec și condiții-limită în locul narativului de succes dominant.

- **Simularea absoarbe actorul rar.** [[astra-atco-training-simulator|Chew et al. (2026)]] vizează o constrângere de capacitate în instruirea pentru controlul traficului aerian: *simpiloții*, formatori umani specializați care joacă rolul atât al piloților, cât și al controlorilor într-un spațiu aerian simulat. ASTRA înlocuiește simpiloții autonomi conduși de [[llm|LLM]], păstrând complexitatea scenariului și eliminând blocajul de personal, ceea ce permite practică [[adaptive-learning|adaptivă]] la scară. Este o descriere de sistem, nu un trial de eficacitate, dar numește un mecanism care se repetă în IA aplicată în VET: acolo unde inputul rar este un om calificat care joacă rolul unui omolog, un agent poate ține rolul și poate lăsa practica să se extindă.

- **Munca de proiect imersivă, asistată de agenți, poate ridica abilitatea de proiectare — selectiv.** [[ai-ive-pbl-vocational-design-creativity-2026|Jin et al., 2027]] specifică AI-IVE-PBL, un model cu patru dimensiuni și cinci faze (descoperire, vizualizare, modelare, comunicare, rafinare), desfășurat în VR cu un asistent uman digital susținut de LLM, într-un curs de design interior de anul întâi la un colegiu vocațional chinez. Într-un cvasi-experiment cu două grupuri, de 12 săptămâni (63 de răspunsuri valide; 31 față de 32), condiția cu agent imersiv a obținut scoruri mai mari la abilitatea de proiectare (η²p = .138) și la abilitatea creativă (η²p = .111) sub ANCOVA. Angajamentul cognitiv a fost d = 0.90, [[student-engagement|angajamentul comportamental]] d = 0.75, motivația d = 0.74, satisfacția d = 0.69, iar încărcarea cognitivă mai mică (d = −0.52). Gândirea inovatoare și angajamentul afectiv nu au atins semnificația, ceea ce autorii atribuie plafoanelor pe termen scurt ale tiparelor cognitive înrădăcinate. Fiecare rezultat este [[self-report-measures|autoreportat]], fără artefacte de proiectare sau evaluări ale experților. Citit alături de [[genai-xr-architectural-design-education-2026|Xiao et al. (2026)]], unde un flux [[generative-ai|GenAI]] plus XR a produs o [[self-efficacy|autoeficacitate]] de proiectare în scădere și niciun avantaj într-un panel orb, diferența pare mai puțin legată de hardware și mai mult de cine deține structura fazelor și [[rubrics|grila de evaluare]].

- **Evaluarea este locul unde problema autenticității este cea mai ascuțită.** [[ai-supported-oral-assessment-tvet-2026|Adams, 2026]] documentează AkoVoice, testat în patru clase de mecanică auto de nivel 3 și una de inginerie de nivel 3, proiectat astfel încât IA să aducă dovezi conform grilei, iar evaluatorul uman să judece. Din 33 de învățăcei chestionați, 21 (64%) au fost de acord că sarcina vocală a fost realistă, iar aceeași proporție a spus că le-a oferit o modalitate clară de a comunica ce știau; niciunul nu a contrazis că vorbirea în timp real se potrivea mai bine acestei [[authentic-assessment|evaluări autentice]] decât un portofoliu scris. Numărul de cuvinte pentru întrebări identice a variat de cinci până la opt ori între învățăcei, fără a îmbunătăți acuratețea la întrebările factuale, iar nouă învățăcei care au răspuns în 2 până la 13 cuvinte au fost notați corect, cel mai scurt având două cuvinte, „3500 kgs”, potrivit după valoare. Un ciclu complet de captare, stocare, redactare a judecății IA și raportare către profesor a rulat offline pe un singur laptop Windows cu 8 GB de memorie grafică (Mistral 7B prin Ollama, faster-whisper, Chatterbox), evaluând până la 12 învățăcei simultan într-un atelier unde structura de oțel împiedică wifi, cu înregistrările criptate și șterse după 90 de zile. Lucrarea notează că Regulamentul UE privind IA tratează IA care evaluează rezultatele învățării în formarea profesională ca fiind cu risc ridicat, în timp ce Noua Zeelandă nu are un cadru TVET specific sectorului.

- **Acompaniere delimitată, nu substituire.** [[ai-pedagogical-accompaniment-amico|Paolo (2026)]] susține că valoarea IA în contexte tehnice și profesionale depinde de medierea [[pedagogy|pedagogică]] responsabilă, nu de asemănarea cu omul. Prototipul său Amico împerechează AmicoMio, orientat spre claritate tehnică și ghidare pas cu pas a sarcinii, cu AmicoTuo, orientat spre dialog reflexiv și întrebare maieutică. Principiul de proiectare este o *punte relațională*: interacțiunea este deliberat temporară, orientată spre contactul uman și delimitată de garanții, iar adulții păstrează responsabilitatea controlului uman. Piloții exploratorii (N = 30, Italia și China, 20 de sesiuni delimitate) au arătat că participanții au tratat sistemul ca pe un instrument de sprijin delimitat, fără așteptări raportate de substituire sau dependență.

- **Învățarea asistată de IA are un cost psihologic când înlocuiește efortul.** [[ai-autonomous-learning-accomplishment-2026|Wang et al. (2026)]] au chestionat 1,264 de studenți ai colegiilor vocaționale din China, folosind modelarea cu ecuații structurale, și au constatat că învățarea autonomă asistată de IA este asociată negativ cu tăria psihologică (angajament, control, provocare) și pozitiv cu realizarea academică redusă, o dimensiune a epuizării legată de [[self-assessment|autoevaluarea]] negativă. Tăria psihologică a mediat parțial relația. Designul este transversal, autoreportat și dintr-o singură instituție, așa că cauzalitatea nu este stabilită, dar formularea contează pentru VET: acolo unde încrederea se construiește prin practică repetată, IA ca substitut poate reduce atât dispoziția de a persevera, cât și experiența resimțită a stăpânirii.

- **Accelerarea producției de [[curriculum-design|curriculum]] fără a renunța la verificare.** [[crewscaler-ai-upskilling-framework|Nguyen et al., 2026]] aplică IA în toate cele cinci etape ale recalificării profesionale — achiziția de cunoștințe, dezvoltarea conținutului, revizuirea și verificarea, [[intelligent-tutoring|coachingul de tutorat]] și dezvoltarea evaluării —, păstrând la oameni proiectarea schiței, revizuirea de către experții de domeniu și redactarea [[misconceptions|ideilor greșite]]. Validarea sa externă include acreditarea NASBA CPE, trei din trei învățăcei care au trecut un examen de certificare NVIDIA folosind doar materialele cadrului și o bancă de 530 de întrebări etichetate pe o schiță de 53 de competențe. Se încadrează aici pentru că tratează verificarea ca etapă de prim rang: detectarea [[hallucination-risk|halucinațiilor]] lipsește în mare măsură din fluxurile educaționale, iar lucrarea raportează că tutoratul implicit cu LLM ajunge la doar 52–70% acțiuni pedagogice corecte.

- **Sprijinul perceput este o pârghie instituțională, nu un deficit al studentului.** Între 784 de studenți din șase colegii vocaționale superioare chineze, [[huang-ai-literacy-vocational-problem-solving-2026|Huang et al. (2026)]] au constatat că legătura dintre [[ai-literacy|alfabetizarea în IA]] și [[problem-solving|rezolvarea complexă de probleme]] autoreportată (total 0.480) se întărește odată cu sprijinul ICT perceput de la școală: efectele indirecte condiționate au crescut de la 0.117 la 0.176 și de la 0.038 la 0.127.

- **Reînnoirea curriculumului ca obligație continuă, nu ca revizuire periodică.** [[wang-legacy-curriculum-ai-cte-renewal-2026|Wang (2026)]] identifică cinci dimensiuni de reînnoire care interacționează — transformarea ocupațională, actualitatea curriculumului, alinierea capacității cadrelor didactice, arhitectura programului și alinierea externă — și șase teste de conducere pentru a decide dacă un curs ar trebui păstrat, revizuit, integrat, înlocuit sau retras.
- **Judecata asupra rezultatului ca competență vocațională.** Evaluarea muncii generate de IA după criterii ocupaționale — acuratețe, standarde, conformitate, siguranță — este locul unde competența vocațională devine observabilă, nu în artefactul însuși ([[zheng-ai-evaluative-judgement-vocational-2026|Zheng și Tang (2026)]]).

## Implicații pentru practică

**Pentru instructori**

- Tratați studiile bazate pe locul de muncă drept dovezile lipsă și proiectați-vă piloturile astfel încât să le includă; câștigurile din sala de clasă sunt necesare, dar nu suficiente pentru o calificare profesională.
- Formulați instrumentele de IA ca echipament delimitat, nu ca autoritate. Dovezile din piloturi sugerează că învățăceii le abordează deja astfel, iar această formulare merită făcută explicită.
- Țineți verificările de autenticitate separate de verificările de validitate: întrebați ce performanță ocupațională eșantionează sarcina, nu doar dacă studenții au găsit-o realistă.

**Pentru dezvoltatori**

- Construiți pentru asistență delimitată, limitată la sarcină și cu un sfârșit clar, ceea ce corespunde modului în care învățăceii din VET au folosit efectiv sistemele în aceste piloturi.
- Proiectați împotriva variației de la locul de muncă — echipamente, reguli de siguranță, interacțiune cu clienții —, nu împotriva unei configurații de laborator, fiindcă acolo se va produce implementarea.

**Pentru cercetători**

- Desfășurați pe teren cel puțin o parte din studii, la locurile de muncă. Un sector definit de învățarea bazată pe muncă, a cărui bază de dovezi nu conține studii la locul de muncă, nu și-a testat încă afirmația centrală.

## Idei greșite frecvente

**„Baza de dovezi despre IA în VET ne spune ceva despre educația profesională.”** Ne spune despre substituenți de sală de clasă pentru ea, ceea ce este un decalaj serios, nu un detaliu: **niciun studiu din baza de dovezi despre IA în VET nu este situat la locul de muncă**, deși VET este *definită* de învățarea bazată pe muncă. O constatare despre un instrument de IA într-o sarcină profesională simulată nu a întâlnit încă condițiile care fac sectorul distinctiv — clienți reali, consecințe reale de siguranță, variație reală a echipamentelor la locul de muncă.

**„Un efect semnificativ asupra abilității de proiectare sau creativității se transferă în competență ocupațională.”** Cel mai puternic rezultat [[quantitative-research|cantitativ]] de aici provine dintr-un **cvasi-experiment cu două grupuri, de 12 săptămâni, cu 63 de răspunsuri valide (31 față de 32)**. Acolo, condiția cu agent imersiv a obținut scoruri mai mari la abilitatea de proiectare (η²p = .138) și la abilitatea creativă (η²p = .111) sub ANCOVA, cu angajament cognitiv d = 0.90. Treizeci și unu de studenți pe braț, într-o sarcină de sală de clasă, reprezintă dovezi despre acea sarcină, iar competența ocupațională nu este unul dintre rezultatele măsurate.

**„În învățarea practică, învățăceii se vor baza excesiv pe IA.”** Dovezile din piloturi arată invers. Piloții exploratorii (**N = 30**, Italia și China, **20 de sesiuni delimitate**) au constatat că participanții au tratat sistemul ca pe un instrument de sprijin delimitat, cu **nicio așteptare raportată de substituire sau dependență**. Este exploratoriu și mic, dar sugerează că formularea unui instrument ca echipament, nu ca autoritate, este o resursă în jurul căreia merită proiectat.

**„Aprobarea de către învățăcei a unei sarcini simulate înseamnă că a evaluat lucrul potrivit.”** Din **33 de învățăcei chestionați, 21 (64%)** au fost de acord că sarcina vocală a fost realistă, iar aceeași proporție a spus că le-a oferit o modalitate clară de a comunica ce știau — și niciunul nu a contrazis că vorbirea în timp real se potrivea acestei [[authentic-assessment|evaluări autentice]]. Realismul și claritatea comunicării merită cunoscute și nu sunt validitate: o sarcină poate părea autentică și totuși poate eșua în a eșantiona performanța ocupațională pe care o reprezintă.
