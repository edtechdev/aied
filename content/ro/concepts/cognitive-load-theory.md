---
title: "Teoria încărcării cognitive"
created: "2026-12-12T19:05:51-05:00"
updated: "2026-12-13T23:32:41-05:00"
translation_of: "concepts/cognitive-load-theory"
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Teoria încărcării cognitive** — o explicație a instruirii construită pe o singură constrângere: memoria de lucru ține doar câteva elemente noi deodată, în timp ce memoria pe termen lung ține scheme care îi permit unui expert să trateze multe elemente ca unul singur. Instruirea care supraîncarcă memoria de lucru împiedică exact construirea schemelor pe care încearcă să o provoace. Teoria contează în educația cu IA pentru că separă două lucruri pe care un instrument le poate face simultan: elimină munca ce stătea în cale și elimină munca ce era scopul.

> **Un avertisment despre baza de dovezi.** Teoria încărcării cognitive a fost criticată pe criterii conceptuale și metodologice. Cele trei tipuri de încărcare nu pot fi distinse înainte de instruire, ceea ce permite explicarea oricărui rezultat după fapt, iar ipotezele ei de aditivitate și de măsurare nu sunt susținute. Majoritatea studiilor măsoară încărcarea cu o singură autoevaluare. Sarcinile de laborator din spatele teoriei sunt scurte, iar câteva dintre constatările lor se micșorează sau se inversează în clase ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Întrebări de reflecție

- Când un instrument scade dificultatea unei sarcini, ce parte a dificultății a eliminat — partea care stătea în cale sau partea care era învățarea?
- Un exemplu rezolvat ajută un novice și poate dăuna unui expert. Ce anume din cursul dumneavoastră vă spune care dintre cele două este un student dat, în acel moment, pentru acea sarcină?
- Feedbackul IA poate ridica efortul asupra materialului în loc să îl scadă. Evaluarea dumneavoastră ar observa diferența sau doar nota de satisfacție?
- Dacă încărcarea este deținută împreună de o persoană și un instrument, ce mai înseamnă un scor individual de memorie de lucru?
- Care dintre evaluările de încărcare din anchetele instituției dumneavoastră ar supraviețui întrebării „încărcarea cui, pentru cine”?

## Introducere

Explicația lui Sweller, dezvoltată din anii 1980, tratează învățarea ca construire de scheme în [[cognitive-psychology|memoria pe termen lung]] sub un gât de sticlă îngust. Memoria de lucru poate procesa câteva elemente care interacționează, nu mai multe, dar o schemă contează ca un singur element odată ce există. Tot ce prezice teoria despre instruire decurge din această asimetrie: ceea ce este copleșitor pentru un novice este un singur pas pentru un expert, iar un design care ignoră diferența poate fi prea greu și prea ușor în aceeași încăpere.

În educația cu IA teoria face două treburi. Explică de ce asistența poate fi cu adevărat utilă — un instrument poate ține părțile unei probleme pe care un învățăcel nu le poate ține încă, lăsând atenția pentru relația care se predă. Explică și de ce asistența poate fi inertă sau dăunătoare: dacă instrumentul face procesarea care ar fi construit schema, învățăcelul termină cu un produs și fără structură. Distincția nu este retorică. Două studii recente au măsurat ambele încărcări separat în același design și au constatat că instrumentul o ușura pe una în timp ce o schimba pe cealaltă în direcția opusă. Ea nu este nici aceeași afirmație ca [[cognitive-offloading|descărcarea]], care descrie ce predă un învățăcel unui instrument, nici ca [[cognitive-surrender|capitularea cognitivă]], care întreabă dacă învățăcelul păstrează judecata.

## Arhitectura pe care o presupune teoria

Trei angajamente fac cea mai mare parte a muncii. Memoria de lucru este limitată în numărul de elemente noi care interacționează pe care le poate ține, nu în timpul petrecut. Memoria pe termen lung este practic nelimitată și stochează scheme care grupează acele elemente. Expertiza este așadar o schimbare în ce contează drept element, ceea ce face prescripțiile instrucționale condiționate de [[prior-knowledge|cunoștințele anterioare]], nu absolute.

Mărimea centrală a teoriei este *interactivitatea elementelor*: câte părți ale unei sarcini trebuie ținute împreună pentru a o înțelege. O listă de vocabular are interactivitate scăzută, pentru că itemii pot fi învățați unul câte unul. O ecuație are interactivitate ridicată, pentru că termenii ei au sens doar împreună. Dificultatea care vine din interactivitate nu poate fi eliminată fără a elimina conținutul, motiv pentru care teoria o distinge de dificultatea care vine din prezentare.

Această distincție este locul unde se întâlnesc [[worked-examples|exemplele rezolvate]], [[scaffolding|sprijinul de tip schelă]], [[desirable-difficulties|dificultățile dezirabile]] și [[retrieval-spacing-interleaving|practica de recuperare]]. Fiecare este un răspuns diferit la aceeași întrebare: ce procesare ar trebui să facă [[learning-design|proiectarea]] și ce ar trebui să facă învățăcelul?

## Trei încărcări și o revizuire

Taxonomia familiară separă încărcarea intrinsecă, stabilită de interactivitatea elementelor în raport cu învățăcelul; încărcarea extraneoasă, impusă de modul în care materialul este prezentat și manevrat; și încărcarea germane, efortul de construire și automatizare a schemelor. Regula de design decurge: reduce extraneoasa, gestionează intrinseca, protejeaz-o pe cea germane.

Această taxonomie a fost revizuită. O reformulare din 2019 a lui Sweller și a colegilor a eliminat încărcarea germane ca sursă independentă și a tratat-o ca resursele de memorie de lucru pe care un învățăcel le alocă procesării intrinseci. Multe lucrări empirice, inclusiv cele două de mai jos, raportează încă trei măsuri separate, iar diferența contează la citirea lor: o creștere a „încărcării germane” poate însemna că învățăcelul lucrează mai intens cu materialul, nu că a apărut un al treilea tip de încărcare.

Cea mai ascuțită predicție a teoriei este efectul de inversare a expertizei: îndrumarea care ajută un novice poate împiedica pe cineva care are deja schema, pentru că îndrumarea devine redundantă și trebuie procesată oricum. Este o predicție despre instruire, nu despre învățăcei, și este testabilă cu un instrument în buclă.

## Ce face IA generativă cu fiecare încărcare

[[wu-genai-use-patterns-knowledge-organization-2026|Wu și colegii (2026)]] au întrebat 1.157 de studenți chinezi despre o sarcină recentă de curs și au împărțit munca în două feluri. Utilizarea substitutivă preda instrumentului analiza centrală, raționamentul sau generarea de conținut; utilizarea augmentativă se folosea de explicații, indicii și feedback în timp ce studentul continua sarcina. Ambele au redus supraîncărcarea percepută (β = −0,159 și −0,252) și încărcarea extraneoasă (β = −0,223 și −0,227). Dincolo de acest punct, s-au despărțit brusc.

Substituirea a prezis *mai puțin* efort cheltuit pentru înțelegerea și integrarea materialului (β = −0,228); augmentarea a prezis mai mult (β = 0,303). Acel efort a fost cel mai puternic predictor al cât de organizate și-au găsit studenții cunoștințele după aceea (β = 0,533, cu 38,9% din varianță explicată), iar rutele mediate au urmat aceeași împărțire: −0,121 prin investiție pentru substituire, față de 0,162 pentru augmentare. A ușura încărcarea și a face munca cognitivă sunt două rezultate, iar un instrument le poate livra pe primul eliminându-l pe al doilea.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger și Liening (2026)]] au separat accesul de utilizare într-o simulare de business de cinci săptămâni cu 234 de studenți și 1.147 de observații săptămânale. Simpla oferire de feedback IA conversațional nu a mișcat nici încărcarea extraneoasă (β = .071, p = .481), nici încărcarea germane (β = .019, p = .807). Studenții care l-au folosit regulat au raportat o încărcare germane mai mare decât neutilizatorii (β = −.468, p < .001) și decât grupul de control (β = −.253, p = .028), în timp ce încărcarea extraneoasă nu a fost redusă niciodată, nici de acces, nici de utilizare.

Tiparul din interiorul acelui studiu este cel teoretic interesant. Încărcarea intrinsecă a determinat încărcarea extraneoasă (β = .647), [[metacognition|autoreglarea metacognitivă]] a determinat încărcarea germane (β = .363), iar încărcarea extraneoasă a fost asociată negativ cu cea germane (β = −.178), exact cum specifică teoria. Ambele încărcări au scăzut și pe parcursul celor cinci săptămâni (extraneoasa β = −.388), un efect de noutate vizibil pe o măsură cognitivă, nu pe una de angajare.

## Când ajutorul devine încărcare

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf și colegii (2026)]] au derulat patru experimente de opt săptămâni cu studenți din anul III la [[cs-education|informatică]] în Arabia Saudită (88, 158, 172 și 165 de studenți), măsurând încărcarea săptămânal și testând performanța după retragerea sprijinului. Al doilea experiment a produs încrucișarea pe care o prezice teoria: îndrumarea detaliată a redus încărcarea extraneoasă și a ridicat scorurile fără sprijin la învățăceii cu expertiză mai mică, dar a ridicat încărcarea extraneoasă și a scăzut scorurile la învățăceii cu expertiză mai mare.

Celelalte experimente delimitează efectul. Sarcinile mai grele au ridicat încărcarea intrinsecă și i-au afectat pe novici de aproximativ două ori mai mult, fără a inversa prin ele însele valoarea sprijinului. Accesul personalizat la cont i-a ajutat pe învățăceii mai slabi și nu i-a dăunat celor mai puternici. Beneficiul care scade pe măsură ce expertiza crește nu este același lucru cu inversarea, și doar condiția cu îndrumare a ajuns la al doilea caz.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn și colegii (2026)]] au testat direct întrebarea livrării. Optzeci și șase de studenți de licență din nouă grupuri de recitare au lucrat o problemă cu legea lui Gauss cu un exemplu rezolvat inteligent livrat de un chatbot, cu un exemplu rezolvat static echivalat sau cu un scenariu de curs. Toate trei au adus îmbunătățiri, iar condițiile nu s-au separat. Patru săptămâni mai târziu, într-un eșantion redus și auto-selectat pe criterii proprii, exemplul static a depășit scenariul, iar cele două condiții cu exemplu rezolvat tot nu au diferit. La tema liberă, 62–71% dintre studenți au folosit doar exemplul static, iar cel mult 8% doar chatbotul.

Un cvasi-experiment cu 86 de elevi de liceu din [[secondary-education|învățământul secundar]] superior din Ghana se potrivește aceluiași tipar: un sprijin generativ construit să pună întrebări și să provoace, nu să rezolve, a ridicat scorurile la demonstrații de geometrie față de un control, iar câștigul s-a menținut după ajustarea pentru valoarea de referință ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et al., 2026]]). [[visualization|Vizualizarea]] singură nu a construit priceperea de demonstrație, așa că sprijinul a furnizat îndrumare, nu afișare.

A proiecta pentru încărcare, cu alte cuvinte, nu cere cel mai nou mecanism de livrare. Exemplul rezolvat static implementează deja prescripția teoriei, iar versiunea conversațională nu a adăugat învățare măsurabilă.

## Proiectarea pentru încărcare cu IA

Cel mai clar caz pozitiv este un instrument construit să întrebe, nu să rezolve. Într-un studiu cvasi-experimental cu 86 de elevi de liceu din Ghana, un sprijin de tip schelă cu IA generativă care genera reprezentări și punea întrebări de justificare a ridicat scorurile la raționament și demonstrație geometrică de la 12,37 la 21,74, față de un câștig mult mai mic al grupului de control, iar avantajul s-a menținut sub ANCOVA. Instrumentul a purtat încărcarea reprezentațională lăsând argumentul studentului.

Regula de design care decurge este îngustă și testabilă. Elimină încărcarea extraneoasă — instrucțiuni neclare, atenție divizată, explicații redundante, căutarea unui fișier pierdut. Protejează procesarea care construiește schema, chiar când un instrument ar putea-o face mai repede. Calibrează la expertiză, pentru că aceeași îndrumare este sprijin pentru un student și o taxă pentru altul.

Explicația lui [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] despre mediile IA în ritm propriu adaugă versiunea reglatoare a aceluiași punct: învățăceii care se luptă în formatele în ritm propriu diferă prin [[self-regulated-learning|planificare și monitorizare]], nu doar prin motivație, așa că sprijinul de tip schelă trebuie să vizeze reglarea, nu livrarea de conținut.

## Unde teoria este contestată

**Măsurarea.** Încărcarea este de obicei auto-raportată, iar cele trei categorii sunt greu de separat în practică. Autorii lui Yusuf pledează pentru măsurarea lor separată exact pentru că s-au comportat diferit: încărcarea extraneoasă urmărea dacă sprijinul devenise redundant, în timp ce încărcarea intrinsecă urmărea cerințele sarcinii. O singură evaluare a „dificultății” le-ar fi contopit pe cele două.

**Statutul de construct.** Retrogradarea încărcării germane în 2019 a eliminat una dintre cele trei categorii de titlu ale teoriei din arhitectură. Studiile care o mai raportează nu sunt neapărat greșite, dar un cititor ar trebui să verifice ce versiune a teoriei folosește o lucrare înainte de a compara coeficienți.

**Falsifiabilitatea.** Explicațiile prin încărcare sunt adesea oferite după rezultat: o sarcină care a funcționat se spune că a gestionat încărcarea, iar una care a eșuat se spune că a supraîncărcat-o. Teoria este testabilă când face o predicție direcțională în avans, cum face inversarea expertizei, și mai slabă când este folosită pentru a redescribe un rezultat.

**Unitatea de analiză.** [[distributed-cognition|Cogniția distribuită]] și [[sidorkin-extended-executive-cognition-2025|cogniția executivă extinsă a lui Sidorkin (2025)]] susțin că în munca bogată în instrumente încărcarea este deținută împreună de persoană și sistem. Teoria încărcării cognitive modelează o singură memorie de lucru; un învățăcel plus un agent nu este o singură memorie de lucru, iar teoria nu are o explicație stabilă pentru pereche.

**Timpul.** [[critical-thinking-paradox-genai-learning-2026|Lin și Al-Hada (2026)]] numesc *datoria cognitivă*: o posibilă reducere cumulativă a performanței fără ajutor care durează mai mult decât episodul asistat. Măsurările de încărcare dintr-o singură sesiune nu o pot vedea, iar constructul este principalul motiv de a trata o sesiune confortabilă drept dovadă slabă de învățare.

**Un studiu randomizat găsește reducerea încărcării când ajutorul este opțional și ancorat în textul temei.** [[cognitive-load-genai-reading-rct-2027|Veng și Rutherford (2026)]] au oferit 92 de învățăcei de limba engleză acces opțional la un chatbot în timp ce citeau texte de statistică, față de un control activ care răspundea la aceleași sondaje de încărcare tip pop-up și un grup cu practica obișnuită. Înțelegerea a crescut față de ambele, iar doar calea încărcării extraneoase a purtat un efect indirect semnificativ: încărcarea extraneoasă a scăzut, cea germană a crescut, iar cea intrinsecă nu s-a mișcat. Designul face diferența: accesul era opțional și ancorat în textul temei, așa că ajutorul ajungea acolo unde lectura se bloca, în loc să înlocuiască lectura însăși.

## Implicații pentru practică

- **Scrieți bugetul de încărcare înainte de a alege instrumentul.** Numiți ce procesare trebuie să construiască sarcina, apoi decideți ce poate face instrumentul. Dacă sarcina este să construiască un argument, un instrument care produce unul a eliminat sarcina.
- **Reduceți mai întâi încărcarea extraneoasă și verificați că a scăzut.** Ambele studii care au măsurat-o au constatat că instrumentul nu a scăzut singur încărcarea extraneoasă. Accesul nu este tratament: efectul a apărut doar la studenții care au folosit regulat feedbackul.
- **Calibrați îndrumarea la expertiză și așteptați-vă la o încrucișare.** Îndrumarea puternică i-a ajutat pe novici și a ridicat încărcarea extraneoasă la studenții mai bine pregătiți, în același experiment. O singură setare implicită va fi greșită pentru unul dintre cele două grupuri.
- **Preferați livrarea mai simplă care implementează designul.** Un exemplu rezolvat static a egalat unul livrat de chatbot, iar studenții l-au ales când au avut de ales.
- **Măsurați performanța fără ajutor, nu confortul sesiunii.** Încărcarea care contează este cea care persistă după retragerea sprijinului.
- **Nu tratați dificultatea mai mică drept succes.** Utilizarea substitutivă a scăzut ambele măsuri de încărcare și a prezis mai puțină investiție; utilizarea augmentativă le-a scăzut și a prezis mai multă.

## Concepții greșite frecvente

- **„Teoria încărcării cognitive spune să faceți învățarea ușoară.”** Ea spune să eliminați încărcarea care nu servește niciunui scop de învățare și să o protejați pe cea care servește. [[desirable-difficulties|Dificultățile dezirabile]] sunt încălcarea deliberată a versiunii ușoare, iar teoria le susține.
- **„Dacă IA reduce încărcarea, îmbunătățește învățarea.”** Utilizarea substitutivă a redus supraîncărcarea și încărcarea extraneoasă și a prezis mai puțin efort asupra materialului, ceea ce la rândul lui a prezis cunoștințe mai puțin organizate.
- **„Mai multă îndrumare este întotdeauna mai sigură.”** Îndrumarea redundantă pentru un expert devine încărcare nouă, ceea ce este încrucișarea pe care Yusuf și colegii au observat-o cu un tutor GenAI.
- **„Încărcarea poate fi citită dintr-un chestionar de satisfacție.”** Cele două sunt separabile: în studiul de simulare, încărcările au scăzut pe parcursul a cinci săptămâni în timp ce povestea de angajare a intervenției nu s-a schimbat, iar accesul singur nu a mișcat nicio măsură de încărcare.
- **„Teoria încărcării cognitive se referă la memoria de lucru individuală, deci nu poate descrie utilizarea IA.”** Ea descrie bine jumătatea individuală; perechea este o problemă teoretică deschisă, despre care argumentează explicațiile cogniției distribuite și extinse.
