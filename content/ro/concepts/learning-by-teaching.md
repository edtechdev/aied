---
title: Învățarea prin predare
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-10T18:19:49-05:00"
translation_of: "concepts/learning-by-teaching"
source_updated: "2026-12-08T14:58:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
type: concept
pedagogy: [active-learning, learning-by-teaching, scaffolding, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
assessment: [feedback]
discipline: [cs education]
confidence: high
connected_concepts: [pedagogical-patterns, generative-ai, active-learning, constructivist, scaffolding, self-regulated-learning, metacognition, desirable-difficulties, cognitive-offloading, cs-education, collaborative-learning, intelligent-tutoring, pedagogical-agent, pedagogy]
connected_articles: [chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, prompting-teachability-novice-personas-lbt-2026, socrates-students-instructors-llms-lbt-2025, teaching-ai-vocabulary-lbt-llms-2026, knowloop-confusion-to-consolidation-2026, simulating-novice-students-machine-unlearning-2026, simulating-students-java-programming-errors-llms, knowledge-building-tutor-learning-2026, jin-neurodivergent-teachers-llm-robot-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Învățarea prin predare (LbT)** — cadrul didactic, fundamentat pe efectul protégé, în care studenții își aprofundează înțelegerea explicând materialul unui coleg, unui tutelat sau unui agent. Decenii de cercetare asupra LbT și a tutoratului între colegi arată că explicarea conceptelor, anticiparea neînțelegerilor și răspunsul la întrebări consolidează înțelegerea și susțin transferul. În era IA, **agenții predabili** — și tot mai des **LLM-urile configurate ca tutelați novici** — operaționalizează LbT la scară, poziționând studenții ca instructori care trebuie să explice, să corecteze și să umple lacunele.

## Întrebări de reflecție

- Amintește-ți o situație în care ai înțeles cu adevărat ceva abia după ce l-ai explicat altcuiva. Ce se întâmpla mental — și de ce crezi că predarea produce o înțelegere mai profundă decât studiul solitar?
- O părere răspândită este că predarea este pentru experți, iar novicii nu au nimic de oferit. Totuși „învățarea prin predare” se sprijină pe premisa opusă: pregătirea pentru a preda te obligă să îți organizezi cunoștințele și să îți găsești propriile lacune. Cum reîncadrează aceasta cine beneficiază de pe urma predării?
- „Agenții predabili” sunt programe pe care studenții le învață ca parte a învățării. Cu un LLM, poți configura un chatbot ca tutelat novice și falibil, care pune întrebări și face greșeli. Ce ar trebui să proiectezi într-un astfel de tutelat pentru ca el să îmbunătățească efectiv învățarea, nu doar să converseze?
- O provocare este „ingineria falibilității”: modelele de IA sunt antrenate să dea răspunsuri fluente, de expert, exact opusul novicelui care se zbate, pe care îl vrea paradigma învățării prin predare. De ce ar putea un tutelat predispus la erori să fie mai eficace pentru învățare decât unul corect?
- Un agent predabil bazat pe ChatGPT a îmbunătățit învățarea, dar tendința sa de a genera cod corect a limitat exersarea corectării erorilor. Cum ar putea un instrument care dă mereu răspunsul corect să îl nedreptățească tocmai pe învățăcelul care trebuie să exerseze identificarea și repararea greșelilor?
- Dacă ai proiecta o activitate de învățare prin predare pentru propria clasă, ce ar face sarcina de predare *consecventă* suficient de mult încât studenții să depună efort real, în loc să copieze-lipescă un răspuns?

## Introducere

Învățarea prin predare este constatarea, atribuită de obicei efectului protégé, că pregătirea pentru a preda — și explicarea efectivă către o altă persoană sau către un agent predabil — produce o prelucrare mai profundă decât studiul solitar. Cerințele predării îi obligă pe învățăcei să își organizeze cunoștințele, să anticipeze [[misconceptions|neînțelegerile]] și să genereze explicații, ceea ce scoate la iveală lacunele din propria înțelegere și întărește [[metacognition|metacogniția]]. IA intră în această idee din ambele direcții: [[intelligent-tutoring|sistemele de tutorat]] și agenții predabili pot juca rolul studentului, în timp ce o literatură tot mai amplă întreabă ce se întâmplă cu învățarea atunci când mașina, și nu învățăcelul, furnizează explicația ([[generative-ai|IA generativă]], [[cs-education|educația informatică]]).

## Efectul protégé

Învățarea prin predare se sprijină pe constatarea că pregătirea pentru a preda și explicarea efectivă către o altă persoană produc o prelucrare mai profundă decât studiul solitar. Cerințele predării — articularea ideilor, anticiparea neînțelegerilor și răspunsul la întrebări — îi obligă pe învățăcei să își organizeze cunoștințele, să identifice lacunele din propria înțelegere și să genereze explicații care susțin retenția și transferul. Beneficiile sunt cel mai evidente în contextele de [[collaborative-learning|învățare colaborativă]] și în domeniile bine structurate care susțin agenți predabili (de exemplu, Betty's Brain). Efectul protégé numește mecanismul: studenții depun mai mult efort și reflectează mai profund atunci când simt că sunt responsabili pentru predarea a ceva, astfel încât își clarifică [[misconceptions|ideile greșite]] și umplu lacunele prin explicație și [[metacognition|metacogniție]].

## Agenți predabili: de la reguli la conversație

**Agenții predabili** sunt sistemele software prin care se operaționalizează învățarea prin predare — un învățăcel învață un sistem ca parte a învățării. Agenții predabili tradiționali erau bazați pe reguli sau pe recuperare și puteau răspunde doar la comenzi limitate; limitarea lor principală era incapacitatea de a purta un dialog în limbaj natural. [[llm|Modelele lingvistice mari]] schimbă acest lucru: pot adopta flexibil roluri prin [[prompt-engineering|promptare]] — inclusiv rolul unui „tutelat” care pune întrebări sau face greșeli — și pot purta un dialog deschis, permițând LbT în domenii mai puțin structurate (scriere, vocabular) decât era posibil anterior.

Dovezile urmăresc această schimbare spre **agenți predabili conversaționali, bazați pe LLM**:

- **ChatGPT ca agent predabil** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen și colab.]]) susține LbT în programare, îmbunătățind câștigurile de cunoștințe, capacitatea de programare și [[self-regulated-learning|învățarea autoreglată]] — deși tendința sa de a genera cod corect limitează exersarea corectării erorilor.
- **Explique la scară** ([[explique-teachable-agent-algorithms-546-students-2026|Wang și colab.]]) a implementat un agent predabil de IA (Algorithm Apprentice) la 546 de studenți pe parcursul unui semestru de 11 săptămâni, constatând că dialogul orientat spre explicare prezice mai puține trimiteri incorecte la teste, în timp ce reutilizarea conținutului extern prezice mai multe.
- **Predarea vocabularului** ([[teaching-ai-vocabulary-lbt-llms-2026|Uchida și colab.]]) a folosit un LLM ca student pentru a genera întrebări dinamice, îmbunătățind retenția la 3 și la 7 zile.

## Ingineria falibilității: LLM-urile ca tutelați novici

O provocare centrală de proiectare pentru agenții predabili bazați pe LLM este că LLM-urile sunt antrenate să producă implicit răspunsuri fluente, la nivel de expert — opusul novicelui falibil pe care îl vrea paradigma LbT. A face dintr-un LLM un bun tutelat cere **ingineria falibilității**:

- **Erorile generate pot trece drept autentice.** Într-un studiu de adnotare în orb, experții au clasificat greșit 164 din 196 (83.7%) de trimiteri Java generate de LLM ca fiind scrise de oameni, astfel încât un tutelat poate furniza erori realiste de depanat, nu doar cod corect ([[simulating-students-java-programming-errors-llms|Keramati și colab. (2026)]]).

- **[[prompting-teachability-novice-personas-lbt-2026|Promptarea pentru predabilitate]]** (Miller & Bosch) a constatat că prompturile bazate pe constrângeri, care forțează explicit producerea de erori (de exemplu, „răspunde incorect” sau „greșește la 2–3”), declanșează un comportament de novice mult mai fiabil decât prompturile bazate pe personaj, pe idei greșite sau pe incertitudine.
- **[[socrates-students-instructors-llms-lbt-2025|Lacune de cunoștințe proiectate]]** (Yang și colab.) construiesc probleme pe care LLM-ul nu le poate rezolva fără o cunoaștere pe care o are doar studentul, făcând predarea o necesitate și contracarând supra-dependența pasivă din folosirea LLM-ului ca tutore.
- **Constrângerile ucenicului din Explique** (Wang și colab.) îi cer tutelatului să (a) rămână novice, (b) ceară clarificări până când explicația studentului este corectă și (c) nu dezvăluie niciodată explicația-țintă — și să *reziste* studenților care încearcă să inverseze rolurile și să îl pună pe tutelat să explice el.
- **Dezvățarea ca rută la nivel de ponderi spre falibilitate.** Dezvățarea automată suprimă 16 componente de cunoaștere vizate în Mistral-7B, făcând acuratețea să scadă de la aproximativ 0.75 la un raport de uitare de 10% la sub 0.5 la 40%, în timp ce modelul de bază s-a menținut aproape de 0.85. Cunoașterea suprimată a revenit prin reînvățare supervizată și prin dialog ghidat de antrenor, astfel încât nivelul de cunoaștere al tutelatului este un cadran, nu o afirmație ([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin, 2026]]).

- **Supravegherea ca sarcină a tutelatului.** Într-un studiu de caz pe două cursuri, studenții angajează, integrează și antrenează un asistent generalist, apoi documentează ce a greșit; instructorii raportează că explicarea convențiilor instrumentului le-a clarificat studenților acele convenții ([[rodak-braddock-hire-ai-personal-assistants-2025|Rodak & Braddock, 2025]]).

## Interogarea, autoreglarea și învățarea activă

Două alte valențe apar recurent în dovezi:

- **Întrebările identifică lacunele de cunoștințe.** Sistemele LbT folosesc întrebări generate de învățăcei pentru a scoate la iveală lacunele și a întări înțelegerea, iar [[teaching-ai-vocabulary-lbt-llms-2026|întrebările generate de LLM]] înlocuiesc generatoarele rigide bazate pe șabloane.
- **Predarea înapoi scoate la iveală ce rată clarificarea.** Într-un sistem de recapitulare post-prelegere cu 22 de participanți, predarea înapoi reflexivă a unui agent Peer a expus în mod constant decalajele dintre ce credeau învățăceii că înțeleg și ce puteau articula, ceea ce clarificarea ancorată în prelegere nu reușise singură să dezvăluie ([[knowloop-confusion-to-consolidation-2026|Fang & Reidsma (2026)]]).
- **LbT oferă [[scaffolding|sprijin de tip schelă]] pentru auto-[[regulation|reglare]].** Predarea către un [[conversational-ai|agent conversațional]] cultivă [[self-efficacy|autoeficacitatea]] și punerea în practică a strategiilor de învățare autoreglată și leagă LbT de [[desirable-difficulties|dificultățile dezirabile]] — actul efortant de a explica și corecta este el însuși un efort productiv pe care eliminarea frecării de către IA l-ar șterge altfel.
- **Ce prezice învățarea tutorului este construirea cunoștințelor, nu [[prior-knowledge|cunoașterea prealabilă]].** La 23 de tutori de gimnaziu, ponderea răspunsurilor care construiau cunoștințe, în loc să le reia, a prezis scorurile la post-testul conceptual (β = .138, p < 0.05), în timp ce scorurile testelor anterioare nu au prezis cine le producea, iar tutorii cu cunoaștere prealabilă redusă care au construit cunoștințe au încheiat la nivelul colegilor cu cunoaștere prealabilă ridicată ([[knowledge-building-tutor-learning-2026|Ameen și colab., 2026]]).

## De ce contează în educația cu IA

Învățarea prin predare este contra-punctul constructiv, de [[active-learning|învățare activă]], la tiparul dominant al LLM-ului ca tutore. Acolo unde un tutore dă răspunsuri (și riscă [[cognitive-offloading|supra-dependența]]), un aranjament LbT îl face pe student profesor, forțând explicarea, detectarea lacunelor și construirea cunoștințelor. Aceasta poziționează LbT ca strategie-cheie pentru a transforma [[generative-ai|IA generativă]] dintr-o cârjă într-un instrument pentru învățare mai profundă și îl conectează la [[desirable-difficulties|dificultățile dezirabile]], la [[active-learning|învățarea activă]] și la [[constructivist|constructivism]] [[pedagogy|pedagogic]].

**Tutelatul nu trebuie să fie pe un ecran.** Un mic studiu cu utilizatori a constatat că tineri adulți neurodivergenți cu dizabilități intelectuale și de dezvoltare au învățat un câine-robot alimentat de un LLM testându-i capacitățile, împărțind comenzile în pași și arătând spre indicii din mediu; participanții neurotipici au emis în mare parte comenzi-țintă ([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). Cadrul a fost o locuință simulată, nu o sală de clasă, așa că rezultatul este o ipoteză de design pentru agenți predabili întruchipați, nu o dovadă de câștiguri de învățare.

## Punerea învățării prin predare în practică

### Tipare de proiectare pentru un tutelat de IA

[[research-methods-aied|cercetarea]] de mai sus converge spre câteva tipare reutilizabile pentru a transforma un LLM implicit expert într-un tutelat productiv:

- **Prompturi de novice bazate pe constrângeri (cele mai fiabile).** În loc să ceri modelului să „se prefacă a fi un student confuz”, forțează explicit falibilitatea și o buclă de predare, de exemplu: *„Ești un student novice care învață despre [concept]. Cere-mi să ți-l predau. Pune întrebări de clarificare și greșește deliberat la 2–3 lucruri în timpul conversației noastre. Nu enunța niciodată singur răspunsul corect — așteaptă să îți explic, apoi spune-mi dacă are sens.”*
- **Protecția împotriva predării inverse.** Adaugă o regulă prin care tutelatul trebuie să *refuze* să explice răspunsul atunci când studentul încearcă să inverseze rolurile: *„Dacă îți cer să rezolvi problema sau să explici conceptul, amintește-mi că eu sunt profesorul și cere-mi să ți-l explic eu.”* Explique arată că această rezistență este cea care păstrează interacțiunea LbT.
- **Lacune de cunoștințe proiectate.** Structurează sarcina astfel încât modelul *să nu poată* răspunde fără informația pe care o deține doar studentul — cunoașterea studentului devine realmente necesară, nu opțională. Aceasta transformă interacțiunea dintr-o conversație opțională într-o predare obligatorie.
- **Un criteriu extern de succes.** Dă predării o consecință reală — un test-barieră care se deblochează doar după ce studentul predă cu succes (Explique) sau o platformă de evaluare a codului pe care studentul trebuie să o facă să accepte rezultatul agentului (Chen). Responsabilizarea este cea care susține efortul autentic și împiedică întregul exercițiu să devină o bifă.

### Sfaturi pentru instructori

- **Fă sarcina de predare consecventă, nu muncă de umplutură.** Cele mai puternice dovezi pentru [[student-engagement|implicare]] vin din activități care contează — Explique a condiționat un test notat de exercițiul de predare; Chen a legat rezultatul tutelatului de promovarea unei platforme de evaluare. Dacă predarea este pur opțională, studenții vor sări rațional peste partea grea.
- **Dă studenților un protocol de predare, nu doar o fereastră de chat.** Sprijină interacțiunea cu o structură — „explică conceptul → dă un exemplu concret → răspunde la întrebările tutelatului → verifică înțelegerea” — astfel încât dialogul deschis să devină o secvență deliberată de predare, nu o conversație fără țintă.
- **Abordează frontal deversarea de conținut.** Explique a constatat că copierea-lipirea directă a conținutului extern a crescut de la sub 15% la 30–35% din interacțiuni până la sfârșitul semestrului. Spune-le studenților de ce lipirea anulează scopul și ia în calcul un pas de responsabilizare (de exemplu, „explică în cuvintele tale neînțelegerea agentului”).
- **Îmbină LbT cu exersarea depanării.** Deoarece IA scrie cod corect, studenții pot pierde exersarea corectării erorilor. Cere-i deliberat tutelatului să *implementeze greșit* ceva sau continuă sesiunea de predare cu o sarcină de găsire a erorilor, astfel încât depanarea să rămână în buclă.
- **Urmărește gradientul efortului.** Așteaptă-te ca noutatea să se estompeze; planifică varierea conceptelor-țintă, adăugarea de provocări sau rotirea studenților care preiau [[teacher-role|rolul de profesor]], pentru a susține efortul cognitiv de-a lungul unui semestru.

### Sfaturi pentru dezvoltatori

- **Preferă constrângerile stricte în locul personajului singur.** Promptarea pentru „incertitudine” sau pentru „un personaj de student” este nesigură; forțează explicit erorile și o buclă de clarificare. (Vezi [[prompting-teachability-novice-personas-lbt-2026|Miller și colab. (2026)]].)
- **Construiește un criteriu de finalizare.** Definește *când a explicat studentul suficient* (Explique a folosit o funcție de instrument LLM legată de obiectivele de învățare ale conceptului), astfel încât interacțiunea să se încheie pe înțelegere, nu pe o limită de timp sau pe un număr fix de replici.
- **Jurnalizează și codifică dialogul.** Explique a folosit detectarea cuvintelor pe minut plus codificarea semantică prin LLM pentru a clasifica interacțiunile ca detaliate / minimale / utilizare de conținut extern — acel semnal este modul în care detectezi ocolirea și scăderea implicării înainte de a deveni o problemă.
- **Dă instructorilor un tablou de bord.** Ratele de finalizare și tiparele [[qualitative-research|calitative]] din interacțiunile de predare permit unui om să intervină când efortul scade (instructorii din Explique monitorizau exact acest lucru).

### Implicații și întrebări deschise

- **LbT este un antidot scalabil la supra-dependența de IA** — inversează rolul tutore/student și îl menține pe învățăcel activ din punct de vedere cognitiv, ceea ce contează tot mai mult pe măsură ce IA devine mai fluentă și mai „utilă”.
- **Falibilitatea este o caracteristică, nu un defect.** Un tutelat *prea* corect elimină corectarea erorilor și detectarea lacunelor care fac LbT să funcționeze; proiectează pentru efortul productiv, nu împotriva lui.
- **Rămân întrebări deschise:** Cum se susțin interacțiunile LbT dincolo de un semestru, pe măsură ce noutatea se estompează complet? Se transferă LbT la domenii non-informatică, mai puțin structurate, la aceeași scară? Poate codificarea automată a dialogului să devină un monitor practic, în timp real, al implicării pentru instructori? Și cum păstrăm rolul de profesor semnificativ pentru *fiecare* student, nu doar pentru câțiva motivați?

## Idei greșite frecvente

**„Orice tutelat funcționează, fiindcă beneficiul stă în explicare.”** Beneficiul depinde de faptul ca răspunsurile tutelatului să fie informative. Un tutelat care înțelege deja totul nu îi lasă tutorului nicio lacună de detectat, motiv pentru care a face dintr-un LLM un bun tutelat cere **ingineria falibilității** — erori și confuzii proiectate pe care profesorul-student trebuie să le diagnosticheze și să le corecteze. Efectul protégé vine din ignoranța tutelatului, așa că un tutelat capabil elimină mecanismul.

**„Erorile generate sunt suficient de bune pentru că sunt greșite.”** Doar dacă sunt plauzibile. Într-un studiu de adnotare în orb, experții **au clasificat greșit 164 din 196 (83.7%) de trimiteri Java generate de LLM ca fiind lucrare autentică a studenților** — ceea ce este simultan dovada că erorile sunt realiste și un avertisment că un tutelat poate greși în feluri care predau diagnosticul greșit.

**„A cere unui LLM să se prefacă confuz este un prompt trivial.”** Este o problemă de proiectare, pentru că falibilitatea trebuie calibrată la conceptul predat și la modelul actual al învățăcelului-tutor. Erorile aleatoare produc exersarea depanării; erorile care reflectă o idee greșită specifică și plauzibilă produc restructurare conceptuală, și doar a doua este ținta pedagogică.

**„Învățarea prin predare este o activitate mai moale decât a fi învățat.”** Este mai solicitantă. Pregătirea pentru a preda forțează organizarea cunoștințelor și localizarea propriilor lacune, motiv pentru care abordarea scoate la iveală neînțelegeri pe care receptarea pasivă le ascunde — dificultatea este mecanismul, nu un cost de minimizat.
