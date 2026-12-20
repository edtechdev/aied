---
title: "Cercetarea cantitativă"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/quantitative-research"
source_updated: "2026-12-02T19:05:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
assessment: [educational-measurement]
research_method: [survey, experiment]
confidence: high
methods: [quantitative-research, research-methods-aied]
connected_concepts: [longitudinal-research, research-methods-aied, qualitative-research, mixed-methods-research, educational-measurement, item-response-theory, rct, learning-gains, student-engagement, self-efficacy, technology-acceptance-model, self-report-measures]
connected_articles: [access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, acceptance-ai-english-tools-2026, tian-genai-learning-adoption-pathways-2026, teacher-education-ai-literacy-sdt-2026, jin-glat-genai-literacy-assessment, ai-lms-middle-school-longitudinal, adaptive-pretesting-retention, synthetic-educational-data-structural-fidelity-2026, liu-course-integrated-ai-tutoring-rct-2026, sriram-ethical-ai-medical-education-bibliometric-2026, li-nursing-genai-interaction-self-regulated-learning-2026, wang-ai-disruption-design-innovation-competence-2026, callejon-gil-explainable-ai-entrepreneurial-intention-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Cercetarea cantitativă** — familia de metode empirice care colectează și analizează date *numerice* pentru a descrie tipare, a testa relații și a estima efecte cauzale. În [[ai-education|IA în educație]], metodele cantitative cuantifică dacă și cum instrumentele de IA afectează [[learning-gains|rezultatele învățării]], [[student-engagement|implicarea]], [[motivation|motivația]] și [[self-efficacy|autoeficacitatea]] și modelează mecanismele psihologice și comportamentale ale utilizării IA. Ele oferă amploarea, precizia și puterea de inferență cauzală pe care [[qualitative-research|metodele calitative]] le cedează în schimbul profunzimii și al contextului.

## Întrebări de reflecție

- „Studenții care folosesc un [[intelligent-tutoring|tutor de IA]] obțin scoruri mai mari” — înainte de a citi, este aceasta o afirmație despre cauzalitate sau despre corelație și care singură dovadă ar transforma una în cealaltă?
- Un sondaj transversal poate testa un model mediational complex fără a stabili vreodată cauzalitatea. De ce ar putea două variabile să fie corelate într-un sondaj chiar dacă niciuna nu o cauzează pe cealaltă? Vă puteți gândi la o situație în care o astfel de corelație v-ar induce în eroare în mod real în educație?
- Instrumentele cantitative sunt la fel de bune pe cât este ceea ce măsoară, iar instrumentele pot măsura constructul greșit. Când completați un chestionar de auto-raportare despre „încredere” sau „implicare”, ce ar putea el să surprindă de fapt în schimb și cum ați afla?
- Un RCT repartizează aleatoriu cursanții în condiții pentru a estima un efect cauzal. Ce face ca repartizarea aleatorie să fie puternică și ce probleme practice și etice apar atunci când „tratamentul” este un instrument de IA posibil util de care unii studenți sunt privați?
- Designurile longitudinale urmăresc aceiași cursanți în timp — esențial pentru a distinge performanța umflată de IA de învățarea durabilă. De ce ar eșua o singură imagine a unor scoruri mari să arate dacă învățarea s-a produs efectiv?
- Munca cantitativă oferă amploare și putere cauzală; cea calitativă oferă profunzime și sens. Înainte de a citi despre această pereche, unde credeți că numerele singure v-au indus cel mai probabil în eroare cu privire la o afirmație despre învățare și ce metodă ați adăuga pentru a o verifica?

## Introducere

Cercetarea cantitativă cuprinde designuri descriptive (măsurarea prevalenței și a tiparelor), designuri corelaționale/observaționale (testarea relațiilor dintre variabile) și designuri experimentale și cvasiexperimentale (estimarea efectelor cauzale). Ceea ce le unifică este reducerea sistematică a observațiilor la numere, analizate statistic, și prioritatea acordată **fiabilității, validității și generalizabilității** — preocupările centrale ale [[educational-measurement|măsurării educaționale]].

## Principalele abordări cantitative

### Designuri longitudinale și de panel

Măsurarea repetată a acelorași cursanți transformă o corelație într-o traiectorie: modelele de panel separă o trăsătură stabilă de schimbarea specifică ocaziei, iar modelele de creștere estimează forma și rata schimbării de-a lungul valurilor. Familiile de designuri, amenințările care apar în studiile despre IA (atrijia, deriva instrumentului, performanța asistată) și exemplele mai puternice sunt tratate în [[longitudinal-research|cercetarea longitudinală]].

### Cercetarea prin sondaj și corelațională
Sondajele transversale măsoară atitudini, percepții, motivație, [[self-efficacy|autoeficacitate]] și acceptarea tehnologiei, auto-raportate, adesea modelate prin regresie sau modelare cu ecuații structurale (SEM/PLS-SEM) pentru a testa relațiile și mediatorii ipotizați. Acestea domină literatura, în special pentru întrebările privind acceptarea, motivația și mecanismele psihologice. [[acceptance-ai-english-tools-2026|Acceptarea instrumentelor de engleză asistate de IA]] se sprijină pe [[technology-acceptance-model|TAM]] cu SEM; [[tian-genai-learning-adoption-pathways-2026|Căile de adoptare a GenAI]] folosește PLS-SEM, fsQCA și cartografierea importanță-performanță; [[teacher-education-ai-literacy-sdt-2026|alfabetizarea în IA a profesorilor]] folosește chestionare validate factorial, fundamentate pe [[self-determination-theory|teoria autodeterminării]].

- **Puncte forte:** eșantioane mari; acoperire amplă și ieftină; testează modele mediationale complexe; fezabil pentru atitudini greu de observat.
- **Limite:** datele transversale nu pot stabili cauzalitatea; părtinirea auto-raportării; eșantionarea de conveniență limitează generalizabilitatea; mediatorii sunt inferați din covarianță, nu din manipulare. Vedeți [[self-report-measures|măsurile de auto-raportare]] pentru tratamentul acestor limite din perspectiva instrumentului.
- **Un model de mediere saturat nu își poate testa propria ordonare.** Un sondaj cu un singur val pe 1,020 de studenți la asistență medicală a împărțit un efect total de 1.36 într-un efect direct de 0.92 și unul indirect de 0.44 prin [[self-regulated-learning|învățarea autoreglată]], adică 32.35% din total, cu un model care are tot atâția parametri liberi câte covarianțe observate și deci reproduce datele prin construcție ([[li-nursing-genai-interaction-self-regulated-learning-2026|Li și colab. (2026)]]).
- **O etichetă de „parțial” poate sta pe un interval care aproape atinge zero.** La 438 de studenți chinezi, calea directă de la utilizarea IA la performanță a avut β = 0.18, IC 95% (0.02, 0.34) ([[yuan-ai-assisted-learning-engagement-performance-2026|Yuan și colab. (2026)]]).
**Un efect indirect total aproape nul poate ascunde două căi active.** Într-un val de auto-raportare pe 568 de studenți la design, asocierea indirectă a fost 0.0929 prin focusul pe promovare și -0.0884 prin focusul pe prevenire, însumând 0.0045, în timp ce calea directă a purtat 98.7% din total ([[wang-ai-disruption-design-innovation-competence-2026|Wang și colab. (2026)]]).

### Cercetarea experimentală și cvasiexperimentală
Experimentele repartizează aleatoriu cursanții în condiții (de exemplu, tutor de IA vs. tutor uman sau IA cu sprijin de tip schelă vs. fără asistență) pentru a estima efecte cauzale asupra rezultatelor. **Încercările controlate randomizate ([[rct]]-uri)** sunt standardul de aur pentru validitatea internă. [[access-not-enough-ai-tutoring-2026|Un studiu de teren randomizat privind sprijinul uman plus tutoratul cu IA]] și [[genai-can-harm-teaching-rct-2026|un RCT privind IA generativă în predare]] folosesc repartizarea pentru a izola efectele cauzale. Designurile **cvasiexperimentale** (pre/post, grupuri perechi fără randomizare) sunt mai fezabile în săli de clasă intacte, dar mai slabe în privința afirmațiilor cauzale.

[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin și colab. (2025)]] adoptă în schimb un design crossover intrasubiect: fiecare student întâlnește același conținut de fizică de două ori, o dată într-o lecție de [[active-learning|învățare activă]] în clasă și o dată prin tutorul de IA al cursului, cu pre- și post-testări în jurul fiecăreia, astfel încât fiecare cursant este propriul control, iar diferențele dintre persoane se anulează.

- **Puncte forte:** cea mai puternică inferență cauzală; măsurarea curată a rezultatelor; susține estimarea mărimii efectului și afirmațiile de eficacitate.
- **Limite:** costisitoare și lente; condițiile artificiale reduc validitatea ecologică; instrumentele de IA care se schimbă rapid îmbătrânesc experimentele; eșantioanele mici slăbesc detectarea efectelor; constrângeri etice privind reținerea unor instrumente utile.
- **Un trial de acces randomizat pe grupuri are nevoie de o verificare a preluării.** Cu aproximativ 15% dintre studenții din clasele tratate folosind vreodată tutorul, estimarea intent-to-treat a studiului reflectă efectul introducerii instrumentului — inclusiv permisiunea și substituirea pe care le-a adus —, nu efectul izolat al sesiunilor individuale ([[liu-course-integrated-ai-tutoring-rct-2026|Liu și colab. (2026)]]).

### Cercetarea longitudinală
Designurile longitudinale urmăresc aceiași cursanți în timp, surprinzând schimbarea, creșterea și învățarea durabilă pe care măsurarea la un singur moment le ratează. [[ai-lms-middle-school-longitudinal|Un studiu longitudinal pe un LMS]] urmărește studenții de-a lungul unui an școlar. Designurile longitudinale sunt esențiale pentru a distinge performanța umflată de IA de [[genai-performance-vs-learning|învățarea durabilă]].

Comparațiile între seturi de date au nevoie de un punct de lucru fix: o verificare structurală a datelor educaționale sintetice a constatat că analiza fiecărui set de date la propriul prag a inversat un contrast care se menținea la un punct comun și că comparația sa surogat avea nevoie doar de datele sintetice și de permutări ale acestora - un nul bazat pe permutări, nu un prag absolut ([[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake (2026)]]).

### Cuantificarea computațională și psihometrică
Metodele cantitative includ și măsurarea directă a constructelor prin instrumente — domeniul [[educational-measurement|măsurării educaționale]] și al [[item-response-theory|teoriei răspunsului la item]]. [[jin-glat-genai-literacy-assessment|GLAT]] este un instrument cantitativ cu 20 de itemi, validat cu IRT; [[educational-measurement|instrumentele de măsurare]] pentru [[ai-literacy|alfabetizarea în IA]], acceptare și autoeficacitate oferă scalele validate de care depind cercetarea prin sondaj și cea experimentală.

Analiza bibliometrică este o altă familie cantitativă: [[sriram-ethical-ai-medical-education-bibliometric-2026|Sriram și colab. (2026)]] cartografiază 1,403 publicații de [[medical-education|educație medicală]] prin rețele de co-apariție a țărilor, instituțiilor și cuvintelor-cheie, citind forma unei literaturi în loc să îi evalueze studiile — ceea ce face ca concluzia lor, aceea că cercetarea despre [[governance|guvernanță]] nu a ținut pasul cu testarea capabilităților, să fie o afirmație despre domeniu, nu despre învățare.

## Cum apare cercetarea cantitativă în IA în educație

- **Afirmații de eficacitate și cauzale.** RCT-urile și cvasiexperimentele testează dacă instrumentele de IA îmbunătățesc învățarea ([[access-not-enough-ai-tutoring-2026|Robinson și colab., 2026]], [[genai-can-harm-teaching-rct-2026]], [[adaptive-pretesting-retention|Akgun și colab. (2026)]]).

- **Preînregistrare și replicare.** [[chatbot-outreach-course-performance-2026|Meyer și colab. (2026)]] își declară ipotezele și planul de analiză înainte de trial și reunesc comparația randomizată pe două semestre și două cursuri asincrone mari, astfel încât estimarea se sprijină pe un plan fix și pe o replicare, nu pe un singur eșantion.
- **Modelarea mecanismelor.** SEM/PLS-SEM testează mediatorii și moderatorii adoptării IA și ai învățării ([[tian-genai-learning-adoption-pathways-2026|Tian și colab. (2026)]], [[acceptance-ai-english-tools-2026|Wu și colab. (2026)]], [[teacher-education-ai-literacy-sdt-2026|Chiu și colab. (2026)]]).

- **Modele de panel care separă efectele intraindividuale de cele interindividuale.** [[genai-reliance-human-agency-collaborative-learning-2026|Wu și Lu (2026)]] estimează un model de panel cu întârziere încrucișată și intercept aleator pe trei valuri de date despre scriere colaborativă, care separă diferențele stabile dintre studenți de ordinea temporală intraindividuală — distincția care permite citirea dependenței sporite ca precedând o scădere a agentivității percepute, nu doar însoțind-o.
- **Măsurare și dezvoltare de scale.** Dezvoltarea și validarea instrumentelor cantitative sunt bine documentate ([[jin-glat-genai-literacy-assessment|GLAT]], [[educational-measurement|măsurare educațională]]).

- **Performanță versus învățare durabilă.** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]] randomizează 120 de studenți în studiu asistat de IA sau tradițional și măsoară retenția printr-un test surpriză cu 20 de întrebări, 45 de zile după intervenție, astfel încât rezultatul este ceea ce a supraviețuit întârzierii, nu ceea ce a apărut la sfârșitul sesiunii.

## Puncte forte și limite

- **Puncte forte:** precizie și putere statistică; generalizabilitate la populații definite; inferență cauzală (cu designuri experimentale); acoperire eficientă a eșantioanelor mari; cumulativă și comparabilă între studii.
- **Limite:** surprinde ceea ce este măsurabil, ratând adesea procesul, sensul și contextul (vedeți [[qualitative-research|cercetarea calitativă]]); părtinirea auto-raportării; instrumentele pot măsura constructul greșit (vedeți [[educational-measurement|problemele de măsurare]]); corelație fără cauzalitate; poate fi artificială și lentă în raport cu ritmul schimbării IA.
- **Agregarea poate eșua la scara unei revizuiri.** O revizuire PRISMA a 103 studii despre GenAI în învățământul superior nu a realizat nicio meta-analiză, deoarece designurile, comparatorii și măsurile erau prea eterogene, raportând în schimb acordul asupra tipologiei rezultatelor la κ = 0.781 ([[hawi-genai-higher-ed-uses-outcomes-risks-2026|Hawi & Samaha (2026)]]).

Metodele cantitative și cele [[qualitative-research|calitative]] sunt complementare — munca cantitativă oferă amploare și putere cauzală, cea calitativă oferă profunzime și sens. [[mixed-methods-research|Designurile cu metode mixte]] le combină. Vedeți [[research-methods-aied|metodele de cercetare]] pentru comparația completă a metodelor și pentru contrastele dintre designurile experimentale, prin sondaj, calitative și altele.

## Idei greșite frecvente

- **„O estimare intent-to-treat descrie ce face instrumentul.”** Într-un trial de acces randomizat pe grupuri, în care **aproximativ 15% dintre studenții din clasele tratate au folosit vreodată tutorul**, estimarea ITT reflectă **efectul introducerii** instrumentului, nu efectul utilizării lui. O rată de preluare scăzută face dintr-o cifră ITT o afirmație despre implementare, iar raportarea ei ca efect al instrumentului supraestimează ceea ce a fost măsurat.
- **„Performanța la sarcină este rezultatul.”** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]] randomizează **120 de studenți** în studiu asistat de IA sau tradițional și măsoară **retenția** — designul care separă performanța imediată de învățarea durabilă. Un studiu care se oprește la sarcină a măsurat cantitatea mai ușoară.
- **„Comparațiile între seturi de date sunt simple.”** O verificare structurală a datelor educaționale sintetice a constatat că **analiza fiecărui set de date la propriul prag a inversat un contrast care se menținea la un punct de lucru comun**. Semnul comparației depindea de o alegere analitică, exact genul de fragilitate pe care un punct de lucru preînregistrat există ca să îl prevină.
