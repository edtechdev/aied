---
title: "Care sunt principalele concluzii din cercetarea despre IA în educație și ce ar trebui să facem altfel?"
created: "2026-12-12T19:18:19-05:00"
updated: "2026-12-12T19:18:19-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
confidence: high
translation_of: "faqs/takeaways"
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

## Dacă ai doar un minut

Probabil cea mai importantă concluzie din [[ai-education|cercetarea despre IA în educație]] este că **IA te poate ajuta să obții rezultate mai bune la o sarcină, făcându-te în același timp mai puțin capabil să faci singur o muncă similară.**

Te poate ajuta de asemenea să înveți să faci lucruri pe care înainte nu le puteai face.

De exemplu, să presupunem că le-ai dat aproape 1.000 de elevi de [[secondary-education|liceu]] niște probleme de matematică spre exersare. Unii elevi puteau folosi manualele și notițele, alții puteau folosi în plus un [[conversational-ai|chatbot]] de uz general, iar un al treilea grup avea acces la un [[intelligent-tutoring|tutore IA]] proiectat cu ajutorul profesorilor lor.

**Care grup crezi că ar obține cele mai bune rezultate la un examen ulterior, când niciun elev nu ar putea folosi IA?**

Iată ce au găsit [[generative-ai-guardrails-harm-learning|Bastani și colegii (2025)]].

| Elevi care au folosit… | Performanța la problemele de exersare | Performanța la un examen ulterior fără IA |
| --- | --- | --- |
| Fără IA | Grup de comparație | Grup de comparație |
| Un chatbot de uz general | cu 48% mai mare | cu 17% mai mică |
| Un tutore IA proiectat să sprijine învățarea | cu 127% mai mare | nicio diferență semnificativă |

Ambele instrumente IA au folosit același model de bază (GPT-4). Profesorii au ajutat la proiectarea unuia dintre ele ca să ofere indicii, să anticipeze greșelile frecvente și să îi ghideze pe elevi prin probleme. Celălalt semăna cu ce ar întâlni elevii folosind un chatbot de uz general. Procentele sunt diferențe relative față de grupul care a exersat fără IA.

Apropo, observă că până și elevii care au obținut rezultate **cu 127% mai bune** la problemele de exersare nu au obținut rezultate semnificativ mai bune la examen.

Într-un alt [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|experiment cu studenți la fizică]], însă, studenții care au folosit un tutore IA proiectat special au avut [[learning-gains|câștiguri de învățare]] mediane de peste două ori mai mari decât studenții dintr-o clasă cu [[active-learning|învățare activă]], în mai puțin timp. Asta s-a întâmplat pentru două lecții anume, cu învățarea măsurată la scurt timp după.

Deci IA ajută sau dăunează învățării?

Păi, faptul că cineva te ajută la teme îți ajută sau îți dăunează învățării?

Probabil depinde destul de mult de ce faci tu și ce face acea persoană.

Dacă ar trebui să condensez implicațiile a mii de articole de cercetare în câteva recomandări, ele ar fi următoarele.

- **Urmărește ce învață să facă persoana care folosește IA.** A termina cu succes o activitate educațională și a învăța din acea activitate sunt două lucruri diferite.
- **Folosește IA ca să creezi mai multe ocazii de exersare, de [[feedback|feedback]], de explorare a ideilor și de aplicare a ce înveți.** Fii deosebit de atent când o folosești ca să elimini aceste ocazii.
- **Nu presupune că vei recunoaște când IA greșește sau când devii prea dependent de ea.** Nu suntem deosebit de buni la niciuna dintre acestea (vezi [[automation-bias|părtinirea automatizării]] și [[metacognition|metacogniție]]).
- **Regândește unele dintre practicile noastre educaționale existente.** IA scoate la iveală probleme în felul în care am predat, am evaluat, am motivat și am sprijinit studenții în mod tradițional.
- **Învață mai multe despre cum învață oamenii.** Înțelegerea învățării, a motivației, a comportamentului uman și a predării eficiente te va servi probabil mai mult decât știința de a folosi un anumit instrument IA.

## Cine ești?

- [Sunt student](#dacă-ești-student)
- [Sunt instructor sau profesor](#dacă-ești-instructor-sau-profesor)
- [Sunt părinte sau îngrijitor](#dacă-ești-părinte-sau-îngrijitor)
- [Sunt designer instrucțional](#dacă-ești-designer-instrucțional)
- [Ofer dezvoltare pentru corpul didactic sau dezvoltare profesională](#dacă-oferi-dezvoltare-pentru-corpul-didactic-sau-dezvoltare-profesională)
- [Dezvolt software educațional sau instrumente IA](#dacă-dezvolți-software-educațional-sau-instrumente-ia)
- [Sunt administrator educațional sau responsabil de politici](#dacă-ești-administrator-educațional-sau-responsabil-de-politici)
- [Fac cercetare în educație](#dacă-faci-cercetare-în-educație)

S-ar putea să găsești utile și unele dintre sugestiile pentru celelalte grupuri.

## Dacă ești student

**Pe scurt.** Unele dintre cele mai tentante feluri de a folosi IA ca să îți fie școala mai ușoară pot face totodată mai greu să reușești la cursurile următoare și în carieră. Din fericire, există câteva feluri relativ simple de a folosi IA care te pot ajuta chiar să înveți mai mult și să îți folosești mai bine timpul de studiu.

### Cât înveți de fapt?

Gândește-te la ultima temă pe care ai terminat-o cu ajutorul IA.

- Dacă ar trebui să faci o temă similară mâine, fără IA, cât de bine crezi că te-ai descurca?
- Ai putea să le explici altcuiva răspunsurile tale? Ai putea să explici de ce unele răspunsuri alternative ar fi greșite?
- Dacă IA ți-ar fi dat un răspuns incorect, cât de probabil este să fi observat?
- Ți s-a întâmplat vreodată să te descurci bine la teme, dar apoi să fii surprins de cât de slab te-ai descurcat la un examen pe același material?

Înainte să citești mai departe, ai putea chiar să încerci să răspunzi la una dintre întrebările din acea temă fără să te uiți la răspunsurile anterioare.

Cum te-ai descurcat?

### „Dar am înțeles tot ce mi-a explicat IA.”

Probabil chiar ai înțeles. Din păcate, a înțelege ceva în timp ce cineva ți-l explică nu înseamnă neapărat că vei putea să îți amintești sau să aplici acel lucru mai târziu.

Ai urmărit vreodată pe cineva cântând la un instrument, jucând un sport, desenând sau rezolvând o problemă de matematică și ai crezut că pare relativ ușor, până ai încercat tu însuți?

Ceva similar se întâmplă când înveți. Recitirea notițelor, vizionarea de videoclipuri și citirea explicațiilor generate de IA pot toate să îți dea o *senzație de a ști* înșelătoare.

Psihologii studiază asta ca parte a [[metacognition|metacogniției]] (capacitatea noastră de a ne monitoriza și regla propria gândire și propriul proces de învățare).

Într-un [[kreijkes-llm-note-taking-reading-comprehension-2026|studiu cu elevi din șapte licee]], elevii au învățat despre evenimente istorice luând notițe, interacționând cu un chatbot IA sau făcând ambele.

Elevii au găsit folosirea chatbotului mai ușoară, mai plăcută și mai utilă decât luarea de notițe.

Trei zile mai târziu, elevii au obținut scoruri mai mari după ce au luat notițe decât după ce au folosit doar chatbotul, la **toate cele trei măsuri ale învățării**, inclusiv [[reading-education|comprehensiunea lecturii]].

Din păcate, cât de mult *simți* că înveți nu este neapărat un indiciu bun al cât de mult înveți de fapt.

### „De ce trebuie să învăț asta dacă IA poate face asta pentru mine?”

Asta este de fapt o întrebare bună, iar instructorii tăi ar trebui să fie pregătiți să răspundă la ea.

Există cu siguranță lucruri pe care probabil nu va trebui să petreci la fel de mult timp învățând să le faci în viitor.

Totuși, să presupunem că angajezi pe cineva să îți pregătească declarația fiscală, să proiecteze un pod, să diagnosticheze o afecțiune medicală sau să dezvolte software pentru afacerea ta.

Te-ai simți confortabil să angajezi pe cineva care știa să îi ceară IA să facă aceste lucruri, dar nu putea să îți spună dacă rezultatele erau corecte?

Una dintre dificultățile de a deveni [[reducing-over-reliance|prea dependent de IA]] când înveți ceva pentru prima dată este că s-ar putea să sari peste exact acele experiențe care ți-ar permite în cele din urmă să folosești IA eficient și să îi recunoști greșelile.

Cu cât știi mai multe despre un subiect, cu atât IA îți poate fi mai utilă.

### Câteva sugestii pentru studiul cu IA

**1. Încearcă să răspunzi singur la întrebare mai întâi.**

Chiar dacă ești destul de sigur că vei greși.

A încerca să răspunzi la o întrebare te poate ajuta să identifici lacune în înțelegere și îți dă ceva concret de urmărit când primești feedback.

Dacă nu ai absolut nicio idee de unde să începi, cere un [[worked-examples|exemplu rezolvat]] pentru o problemă similară.

**2. Cere IA să te testeze, în loc să îți explice pur și simplu.**

Una dintre cele mai eficiente strategii de studiu este [[retrieval-spacing-interleaving|exersarea regăsirii]] (testarea proprie).

De exemplu, ai putea încerca următorul prompt cu material pe care ai voie să îl împărtășești.

> Învăț pentru un examen introductiv de psihologie. Pune-mi o singură întrebare pe rând, pe baza acestor obiective de învățare. Include situații în care trebuie să aplic ce am învățat. Așteaptă răspunsul meu înainte să îmi dai feedback. Dacă greșesc ceva, ajută-mă să îmi dau seama de ce. Din când în când, pune-mi o întrebare diferită despre ceva ce am ratat mai devreme.

Probabil vei găsi asta mai dificil decât să îi ceri IA să îți genereze un ghid de studiu.

Asta face parte din motivul pentru care merită făcut.

**3. Folosește IA ca să îți dai seama de ce greșești ceva.**

> Iată cum am încercat să rezolv această problemă. În ce punct am început să greșesc? Nu rezolva restul problemei pentru mine încă.

**4. Împarte studiul pe mai multe zile.**

Cere IA să te ajute să planifici mai multe sesiuni de studiu mai scurte. Din când în când, întoarce-te și exersează material din partea anterioară a semestrului.

Să poți răspunde la o întrebare la cinci minute după ce ai studiat ceva este o realizare considerabil mai ușoară decât să poți răspunde la ea două săptămâni mai târziu.

**5. Cere o a doua opinie (mai ales când IA este de acord cu tine).**

Instrumentele IA sunt uneori de acord cu utilizatorii chiar și când aceștia greșesc (vezi [[ai-sycophancy|lingușirea IA]]).

Verifică informațiile importante față de manual, materialele cursului, sursele originale, instructori, tutori etc.

**6. Află ce folosiri ale IA sunt permise la fiecare temă.**

Ceva ce este încurajat la un curs poate fi considerat copiere la altul. Chiar și în cadrul aceluiași curs, folosirea potrivită a IA poate varia de la o temă la alta.

Iar dacă folosești IA pentru că te simți copleșit, confuz, rămas în urmă cu lucrul sau îngrijorat că vei pica, ia în considerare să îi spui instructorului că ai dificultăți. S-ar putea să ai considerabil mai multe opțiuni de [[help-seeking|a primi ajutor]] decât îți dai seama.

### Ceva de încercat săptămâna aceasta

Înainte de următorul examen, prezice ce notă vei obține. Apoi dă un examen de probă fără să te uiți la notițe sau să primești ajutor de la IA.

Compară scorurile prezise cu cele reale.

S-ar putea să afli ceva considerabil mai util despre cum să te pregătești pentru examen decât ai afla petrecând aceeași cantitate de timp recitind notițele.

**Vezi și**

- [[study-with-ai|Cum ar trebui să folosesc IA ca să studiez și să învăț eficient?]]
- [[prepare-students-ai-careers|Cum mă pregătesc pentru o carieră care implică IA?]]
- [[verify-ai-output|Cum pot verifica informațiile generate de IA?]]
- [[cognitive-offloading|Descărcarea cognitivă]]
- [[help-seeking|Căutarea de ajutor]]

## Dacă ești instructor sau profesor

**Pe scurt.** Dacă ar fi să recomand un singur lucru ca răspuns la IA, acela ar fi să regândești ce trebuie să facă de fapt studenții ca să reușească la cursul tău. Cât de bine corespunde asta cu ce vrei să învețe?

### Un mic experiment mental

Imaginează-ți un student care face următoarele.

- Nu îți frecventează prelegerile și nu îți vizionează [[video-education|videoclipurile instrucționale]].
- Nu citește lecturile obligatorii.
- Folosește IA ca să facă majoritatea temelor, lucrărilor și postărilor de discuție.
- Memorează suficiente informații ca să treacă testele sau examenele rămase.
- Termină semestrul cu relativ puține cunoștințe sau deprinderi suplimentare.

Ce notă ar putea obține acel student la cursul tău?

Un A? Un B? Un C?

Acum imaginează-ți un alt student care face toate lecturile, vine la curs, se luptă cu temele, greșește, primește feedback și își îmbunătățește substanțial înțelegerea și deprinderile pe parcursul semestrului.

Ar putea acel student să obțină o notă mai mică decât primul?

Dacă da, poate ai vrea să regândești unele aspecte ale designului cursului și ale practicilor tale de notare.

Apropo, o versiune a acestei probleme exista cu mult înainte de ChatGPT.

### „Principala mea problemă cu IA este că studenții o folosesc ca să copieze.”

Este cu siguranță o îngrijorare legitimă.

Totuși, imaginează-ți că mâine cineva inventează un [[ai-detection|detector de IA]] complet exact, care funcționează cu orice instrument IA prezent și viitor.

Ce procent din studenții tăi ar face acum următoarele?

- Ar citi lecturile obligatorii?
- Ar începe temele mai devreme?
- Ar studia mai eficient?
- Ar cere ajutor când întâmpină dificultăți?
- Ar aplica feedbackul pe care li-l dai?
- Și-ar aminti și ar folosi ce au învățat la șase luni după terminarea cursului?

Eliminarea unui mod de a evita învățarea nu duce neapărat la implicarea studenților în activitățile care i-ar ajuta să învețe.

Și, desigur, nu avem în prezent nimic care să semene cu un detector de IA complet exact. Detectoarele existente pot identifica greșit scrierea umană, pot rata scrierea generată de IA și îi afectează în mod disproporționat pe unii studenți. Aș recomanda să nu folosești scorurile detectoarelor ca să stabiliți că un student a copiat.

Vezi [[should-we-use-ai-detectors|Ar trebui să folosim detectoare de IA?]].

### Regândește ce evaluează temele tale

Să presupunem că unul dintre obiectivele tale de învățare este ca studenții să poată evalua credibilitatea informațiilor.

Le ceri studenților să scrie o lucrare de cercetare care să includă cinci surse academice.

Înainte, în procesul de realizare a acelei teme, studenții ar fi trebuit poate să facă toate următoarele.

1. Să identifice o întrebare care poate fi cercetată.
2. Să caute informații relevante.
3. Să citească și să compare mai multe surse.
4. Să evalueze credibilitatea acelor surse.
5. Să reconcilieze constatări contradictorii.
6. Să dezvolte și să comunice un argument bazat pe dovezi.

IA poate acum să realizeze potențial toate aceste șase etape.

Chiar dacă lucrarea rezultată este excelentă, cât de mult poți infera despre capacitatea studentului de a face vreuna dintre aceste lucruri?

Aceasta este o problemă de [[assessment-validity|validitate a evaluării]].

Ai putea lua în considerare includerea unora dintre următoarele activități în temă.

| În loc să te bazezi în întregime pe… | Ai putea cere studenților să… |
| --- | --- |
| O bibliografie | Explice de ce au inclus o sursă și au respins alta. |
| O [[meta-analysis-systematic-review|recenzie de literatură]] | Reconcilieze două constatări de cercetare aparent contradictorii. |
| O problemă de matematică rezolvată | Diagnosticheze o eroare în soluția altcuiva. |
| Un raport de laborator | Explice un rezultat neașteptat și propună un experiment de urmărire. |
| Un program de calculator | Modifice programul ca răspuns la o cerință nouă. |
| O postare de discuție | Răspundă la obiecția specifică a unui coleg și își reconsidere poziția inițială. |
| O lucrare finală | Explice două revizuiri substanțiale pe care le-au făcut și de ce. |

Desigur, IA poate potențial să îi ajute pe studenți să realizeze și aceste activități suplimentare.

Acesta este un motiv pentru care nu aș petrece prea mult timp încercând să creez teme complet imunizate la IA. În schimb, încearcă să colectezi mai multe tipuri diferite de dovezi ale învățării studenților, inclusiv ocazii ca studenții să își demonstreze înțelegerea în condiții potrivite deprinderii pe care o evaluezi.

Pentru un [[asynchronous-online-courses-ai|curs online asincron]], asta ar putea include scurte întâlniri individuale, explicații înregistrate accesibile, cazuri interactive sau ocazii periodice de a aplica materialul învățat anterior în situații nefamiliare.

Vezi [[redesign-assessment-ai-era|Reproiectarea evaluării pentru era IA]].

### Regândește de ce folosesc studenții IA

Dacă un student folosește IA ca să îi facă temele, ce cauzează acel comportament?

Poate studentul…

- Vede puțină relevanță în temă.
- Crede că toți ceilalți folosesc IA.
- A așteptat până în ultima clipă.
- Nu crede că este capabil să termine tema cu succes.
- Are două locuri de muncă și îngrijește membri ai familiei.
- Nu știe cum să studieze sau cum să înceapă.
- Este mai preocupat de pierderea de puncte decât de învățare.
- A descoperit că poate obține o notă mai bună dacă IA face tema.

Ar funcționa aceeași intervenție la fel de bine pentru toți acești opt studenți?

Probabil nu.

Câteva teorii psihologice bine stabilite ne pot ajuta să gândim aceste probleme.

| Teorie sau cadru | Întrebări pe care le-ai putea pune despre cursul tău |
| --- | --- |
| [[self-determination-theory|Teoria autodeterminării]] | Au studenții alegeri semnificative? Ocazii de a experimenta succesul? Legături cu alți oameni? |
| [[theory-of-planned-behavior|Teoria comportamentului planificat]] | Ce cred studenții despre folosirea IA? Ce cred că fac colegii lor? Cât de capabili se simt să facă singuri munca? |
| [[self-efficacy|Autoeficacitate]] | Au studenții suficiente dovezi că pot reuși prin eforturile lor? |
| [[self-regulated-learning|Învățare autoreglată]] | Au învățat studenții cum să planifice, să își monitorizeze înțelegerea, să primească ajutor și să își ajusteze strategiile de învățare? |
| [[belonging|Apartenență socială]] | Se simt studenții confortabil să recunoască că au dificultăți? |

Acestea sugerează considerabil mai multe posibilități de a aborda [[ai-misuse-learning-harm|utilizarea greșită a IA]] decât simpla adăugare a încă unui paragraf în programa ta.

De exemplu, dacă amânarea contribuie la utilizarea greșită a IA, ai putea cere studenților să facă primele cinci minute dintr-o temă importantă în timpul cursului sau ca parte a unei activități online anterioare.

Dacă studenții se îndoiesc de capacitatea lor de a reuși, oferă exemple de lupte și îmbunătățiri ale studenților anteriori, ocazii de exersare cu miză mică și feedback pe care să îl poată folosi efectiv înainte de a primi o notă finală.

### „Dar studenții vor folosi IA în carieră. Nu ar trebui să îi lăsăm să o folosească acum?”

Adesea, da.

Totuși, ia în considerare diferența dintre ce ar putea învăța un contabil cu experiență și un student începător la contabilitate folosind IA ca să pregătească o situație financiară.

Contabilul poate economisi timp făcând ceva ce a învățat deja să facă. Studentul poate economisi timp evitând activitatea prin care ar fi învățat să o facă.

Ai putea distinge între trei obiective instrucționale diferite.

- **A învăța să realizezi o deprindere în mod independent.** Cere studenților să exerseze și să demonstreze ei înșiși deprinderea, cu sprijin instrucțional adecvat.
- **A învăța să realizezi o deprindere cu IA.** Învață studenții cum să folosească IA eficient și cum să îi recunoască și să îi corecteze greșelile.
- **A învăța când și dacă să folosești IA.** Cere studenților să compare alternative și să își justifice deciziile.

Toate trei ar putea fi obiective de învățare în același curs.

### Fă-ți politicile de IA mai concrete

În loc să le spui pur și simplu studenților că IA este permisă sau interzisă, oferă câteva exemple legate de tema respectivă.

De exemplu, pentru o lucrare de cercetare, ai putea să le dai studenților următoarele indicații.

- **Încurajat.** Cere IA să sugereze posibile contraargumente la propria ta teză.
- **Permis cu dezvăluire.** Primește feedback despre organizarea ciornei și explică ce sugestii ai încorporat.
- **Nepermis.** Predă o analiză generată de IA a unor surse pe care nu le-ai citit.

Explică de ce ai făcut aceste distincții în termeni de ce învață studenții să facă. Vezi [[course-ai-policy|Elaborarea unei politici de IA pentru curs]].

### Și dacă ai folosi IA tu însuți?

Există și aici câteva constatări promițătoare.

Într-un [[roy-chatgpt-lesson-preparation-nfer-2024|studiu randomizat cu 68 de licee din Anglia]], profesorii de științe care au folosit ChatGPT au petrecut aproximativ 56 de minute pe săptămână pregătind lecții și resurse pentru clasele studiate, față de 82 de minute în grupul de comparație. Evaluatorii independenți nu au găsit o diferență semnificativă în calitatea materialelor.

Câteva lucruri pentru care ai putea încerca să folosești IA sunt următoarele.

- Generarea de exemple și contraexemple pentru un concept dificil.
- Identificarea posibilelor concepții greșite sau a aspectelor confuze ale unei teme.
- Dezvoltarea de probleme suplimentare de exersare cu feedback.
- Crearea de cazuri și scenarii relevante pentru interesele și obiectivele de carieră ale studenților.
- Sugerarea de moduri alternative de a explica ceva cu ce se luptă studenții.
- Identificarea posibilelor probleme de aliniere între obiectivele tale de învățare, activități și evaluări.

Aș fi considerabil mai precaut în privința delegării către IA a [[ai-grading-fairness-reliability|notării]], a [[ai-feedback-at-scale|feedbackului cu consecințe]] și a deciziilor despre studenți individuali. Verifică singur materialele generate și protejează [[privacy|confidențialitatea studenților]].

Ai putea lua în considerare și ce ai putea face cu timpul economisit. De exemplu, ai putea petrece puțin mai mult din acel timp interacționând cu studenții care altfel ar primi relativ puțină atenție individuală?

### Ceva de încercat înainte de semestrul următor

Alege o temă importantă din cursul tău. Fă-o tu însuți folosind IA, în condiții similare celor disponibile studenților tăi.

Apoi pune-ți următoarele întrebări.

1. Ce a trebuit să știu ca să termin această temă?
2. La ce aș fi putut să nu știu absolut nimic și totuși să mă descurc?
3. Pe care dintre acele lucruri vreau de fapt să le învețe studenții mei?
4. Ce schimbări aș putea face ca să le dau studenților mai multă exersare și să obțin dovezi mai bune ale învățării lor?

**Vezi și**

- [[reducing-over-reliance|Cum îi împiedic pe studenți să depindă prea mult de IA?]]
- [[reduce-ai-cheating|Cum pot reduce trișatul legat de IA?]]
- [[incorporating-ai-literacy|Cum pot integra alfabetizarea în IA în cursurile mele?]]
- [[asynchronous-online-courses-ai|IA în cursurile online asincrone]]
- [[what-not-to-do-ai-education|Ce ar trebui să evite cadrele didactice când folosesc IA?]]

## Dacă ești părinte sau îngrijitor

**Pe scurt.** Acordă cel puțin tot atâta atenție la ce devine copilul tău capabil să facă precum acorzi notelor și faptului că și-a terminat temele.

### Când ar trebui să îți faci griji?

Să presupunem că copilul tău obișnuia să petreacă o oră făcându-și tema la matematică, se bloca des și uneori îți cerea ajutorul.

Acum își termină tema în 15 minute, obține aproape totul corect și rareori cere ajutor.

Ai considera asta o veste bună?

Cu siguranță ar putea fi. Poate a dezvoltat o înțelegere mult mai bună a materialului.

Ar putea însemna și că altcineva sau altceva face din ce în ce mai mult din muncă în locul lui.

Într-un [[generative-ai-guardrails-harm-learning|experiment amplu cu elevi de liceu la matematică]], elevii cu acces la un chatbot IA de uz general au obținut rezultate cu 48% mai bune la problemele de exersare, dar apoi s-au descurcat cu 17% mai slab la un examen fără IA decât elevii care au exersat fără el.

### „Copilul meu nu ar trebui să aibă nevoie de ajutor la teme.”

De fapt, a învăța [[help-seeking|cum și când să ceri ajutor]] este ea însăși o deprindere importantă.

Gândește-te la câteva dintre modurile diferite în care ai putea ajuta un copil să învețe să meargă cu bicicleta.

Ai putea să ții bicicleta în timp ce învață să își țină echilibrul, să îi arăți cum se folosesc frânele sau să îl ajuți să se ridice după ce cade.

Ai putea de asemenea să îl pui într-un cărucior de bicicletă și să îl plimbi prin cartier.

Probabil vei ajunge considerabil mai departe folosind a doua abordare.

Aceeași problemă se aplică ajutorului la teme din partea părinților, tutorilor, fraților și IA.

### Câteva lucruri pe care le poți încerca

- Cere-i din când în când copilului să te învețe ceva ce a învățat recent.
- Întreabă ce i s-a părut dificil la început și ce l-a ajutat să își dea seama.
- Cere-i să îți arate un exemplu de ceva ce IA a greșit.
- Încurajează-l să încerce o problemă înainte de a cere ajutor, când este potrivit.
- Dacă se luptă, ajută-l să formuleze o întrebare specifică pentru profesor.
- Întreabă profesorul ce folosiri ale IA sunt potrivite pentru activitățile pe care le face.
- Află ce informații colectează un instrument IA, pentru ce vârste este destinat și ce supraveghere sau permisiune este necesară.

Nu trebuie neapărat să știi tu răspunsul ca să fii de ajutor.

De exemplu, cu un instrument aprobat și potrivit vârstei, ai putea pune următoarea întrebare.

> Copilul meu are dificultăți în a înțelege de ce 1/4 este mai mic decât 1/3. Sugerează o activitate pe care o putem face împreună folosind lucruri pe care le avem prin casă. Include câteva întrebări pe care le pot pune ca să aflu ce gândește.

S-ar putea să ajungi să îndoi două bucăți identice de hârtie, una în trei și cealaltă în patru. Cere-i copilului să prezică ce bucată va fi mai mare înainte de a pune una peste cealaltă.

Apropo, a-i cere unui copil să explice ce gândește poate fi considerabil mai informativ decât a afla pur și simplu dacă a răspuns corect.

### Ce fac dacă copilul meu este acuzat că a folosit IA ca să copieze?

Întreabă ce dovezi există, ce spuneau instrucțiunile temei și dacă copilul tău are ocazia să își explice munca.

[[should-we-use-ai-detectors|Scorul unui detector de IA]] singur nu poate stabili că un student a copiat.

Iar dacă copilul tău devine prea dependent de IA, încearcă să afli de ce. [[anxiety-and-stress|Anxietatea]], dificultățile cu materialul, lipsa de încredere, presiunile de timp și incertitudinea cu privire la așteptări pot cere tipuri diferite de sprijin.

**Vezi și**

- [[parents-and-families|Părinți și familii]]
- [[ai-guidance-children-under-13|Îndrumări privind folosirea IA pentru copiii sub 13 ani]]
- [[ai-anxiety-wellbeing|Anxietatea legată de IA și bunăstarea]]

## Dacă ești designer instrucțional

**Pe scurt.** Când integrezi IA într-o activitate de învățare, identifică exact ce activități intelectuale transferi către IA și pe care le lași învățăcelului.

### Cine învață?

Să presupunem că ai dezvoltat o lecție online în care studenții trebuiau înainte să facă următoarele.

- Să citească mai multe articole.
- Să identifice ideile cele mai importante.
- Să compare explicații diferite.
- Să organizeze acele idei într-o hartă conceptuală.
- Să explice relațiile dintre concepte.

Decizi să faci lecția mai captivantă și mai accesibilă integrând un instrument IA care rezumă articolele, identifică ideile principale, generează o hartă conceptuală și explică relațiile dintre concepte.

Studenților le place. O termină în jumătate din timp.

Ce s-a întâmplat cu obiectivele de învățare?

S-ar putea să fi automatizat cu succes cea mai mare parte a activității de învățare.

### „Dar reducem încărcarea cognitivă.”

Reducerea [[cognitive-load-theory|încărcării cognitive]] poate fi cu siguranță utilă, mai ales pentru studenții care nu sunt familiarizați cu un subiect.

Totuși, implicațiile instrucționale depind destul de mult de *care* activități cognitive le elimini.

De exemplu, ia în considerare două folosiri ale IA la un curs de istorie.

- IA ajută un student să navigheze printr-o colecție prost organizată de documente istorice.
- IA identifică perspectivele contradictorii din acele documente și dezvoltă o interpretare a motivului pentru care diferă.

Dacă obiectivul de învățare presupune interpretarea unor relatări istorice contradictorii, există o diferență destul de importantă între aceste două folosiri.

Același rezumat generat de IA poate fi extrem de util pentru un obiectiv de învățare și contraproductiv pentru altul.

Vezi [[cognitive-offloading|Descărcarea cognitivă]] și [[worked-examples|Exemple rezolvate]].

### Regândește ce înseamnă o activitate de învățare interactivă

Un cadru pe care îl găsesc deosebit de util pentru a gândi activitățile instrucționale îmbunătățite cu IA este [[icap-framework|cadrul ICAP]] al Michelenei Chi.

Ia în considerare patru moduri diferite de a integra o explicație generată de IA într-o lecție.

| Tip de implicare | Exemplu |
| --- | --- |
| Pasivă | Citește o explicație generată de IA. |
| Activă | Evidențiază părțile importante ale explicației. |
| Constructivă | Dezvoltă o explicație alternativă sau identifică o presupunere nedeclarată. |
| Interactivă | Lucrează cu un alt student ca să rezolve un dezacord despre explicație, construind pe raționamentul celuilalt. |

Simpla interacțiune cu un chatbot nu constituie neapărat o implicare interactivă în sensul vizat de acest cadru. Un student ar putea purta o conversație amplă cu un instrument IA contribuind cu foarte puțină gândire originală.

### Proiectează pentru dependență tot mai mică de sprijinul instrucțional

Există o istorie lungă de cercetare despre [[scaffolding|sprijinul de tip schelă]], [[worked-examples|exemplele rezolvate]], ucenicia cognitivă și exersarea ghidată, care este deosebit de relevantă pentru proiectarea activităților de învățare sprijinite de IA.

De exemplu, ai putea proiecta o secvență în care studenții fac următoarele.

1. Studiază exemplul cuiva care rezolvă o problemă și își explică deciziile.
2. Termină o problemă rezolvată parțial.
3. Rezolvă o problemă cu indicii disponibile.
4. Rezolvă independent o problemă similară.
5. Aplică ce au învățat într-o situație nefamiliară.
6. Evaluează o soluție generată de IA care conține o greșeală plauzibilă.

IA ar putea fi utilă în dezvoltarea și sprijinirea fiecăreia dintre aceste activități.

Cantitatea și tipul de ajutor de care au nevoie studenții variază considerabil în funcție de [[prior-knowledge|cunoștințele lor anterioare]]. A cere unui novice complet să se lupte la nesfârșit înainte de a primi vreo explicație poate fi la fel de contraproductiv ca a oferi imediat toate răspunsurile.

### Regândește ce înțelegi prin accesibilitate

IA poate oferi un ajutor foarte util la transcriere, traducere, reprezentări alternative, organizare, lectură și comunicare.

Fii atent să nu presupui că o adaptare interferează cu învățarea doar pentru că face ceva mai ușor.

De exemplu, dacă un student folosește [[speech-and-voice-technologies|sinteza vocală]] ca să acceseze un manual de [[biology-education|biologie]], iar obiectivul tău este înțelegerea respirației celulare, ce scop educațional ar servi dacă i-ai face acelui student accesul la text mai dificil?

Răspunsul ar putea fi diferit într-o activitate proiectată anume pentru a evalua fluența independentă la lectură.

Vezi [[ai-disabled-neurodivergent-learners|Cum poate IA să sprijine cursanții cu dizabilități și neurodivergenți?]].

### Ceva de încercat la următorul tău proiect de design

Adaugă două coloane la documentul de aliniere a cursului sau la storyboardul pe care îl ai deja.

| Obiectiv de învățare | Ce face de fapt învățăcelul? | Ce face IA? |
| --- | --- | --- |
| Evaluează explicații concurente | Identifică presupuneri și cântărește dovezile | Oferă explicații alternative de evaluat |
| Diagnostichează o eroare | Localizează și explică eroarea | Generează exemple cu greșeli frecvente |
| Comunică cu un client | Pune întrebări și răspunde la îngrijorări | Simulează un client cu nevoi anume |
| Dezvoltă un argument | Selectează dovezi și își apără o poziție | Ridică obiecții și identifică posibile slăbiciuni |

Dacă majoritatea verbelor din obiectivele tale de învățare au migrat în coloana IA, poate ai vrea să revizuiești designul.

**Vezi și**

- [[designing-ai-into-learning|Proiectarea IA în învățare]]
- [[learning-design|Designul învățării]]
- [[transfer-of-learning|Transferul învățării]]
- [[universal-design-for-learning|Designul universal pentru învățare]]

## Dacă oferi dezvoltare pentru corpul didactic sau dezvoltare profesională

**Pe scurt.** Ia în considerare să petreci mai puțin din timpul de dezvoltare profesională demonstrând ce poate face IA și mai mult ajutându-i pe educatori să regândească ce le cer studenților să facă.

### Cât de eficient a fost ultimul tău atelier despre IA?

Ce procent dintre participanți au făcut ulterior vreuna dintre următoarele?

- Au modificat o temă sau o evaluare.
- Au schimbat felul în care ofereau feedback.
- Au integrat o activitate de [[ai-literacy|alfabetizare în IA]] într-un curs.
- Au schimbat felul în care abordau suspiciunile de abatere academică.
- Au colectat dovezi mai bune ale învățării studenților.

Cum ai ști?

Facem uneori despre învățarea corpului didactic aceleași presupuneri pe care îi încurajăm pe profesori să le regândească în privința învățării studenților.

Oferim o prezentare, demonstrăm câteva instrumente interesante, împărtășim o listă de resurse și îi întrebăm pe participanți cât de utilă li s-a părut experiența.

Apoi sperăm că vor aplica ce au învățat.

### „Corpul didactic trebuie să devină mai confortabil cu folosirea IA.”

Unii, cu siguranță, da.

Alții poate trebuie să devină puțin mai puțin confortabili cu unele dintre felurile în care o folosesc deja.

Într-un [[ai-literacy-assessment-misalignment|studiu cu 288 de profesori]], cercetătorii au comparat alfabetizarea în IA auto-raportată a profesorilor cu performanța lor la o evaluare a alfabetizării în IA.

Dintre participanți, 43 se autoevaluau constant relativ sus, în timp ce obțineau rezultate mai slabe la evaluare. Alți 59 au arătat tiparul opus. În general, relațiile dintre competența percepută și cea demonstrată erau slabe. Acest studiu era disponibil ca preprint și implica profesori din învățământul preuniversitar (K–12), așa că aș fi precaut în a generaliza cifrele exacte la cadrele didactice [[higher-ed|universitare]].

Creșterea încrederii în folosirea IA și creșterea competenței în folosirea IA sunt obiective diferite de dezvoltare profesională.

### Câteva alternative la atelierul tradițional despre instrumente IA

**1. Cere participanților să încerce să își facă propriile teme folosind IA.**

Cere-le să identifice ce ar putea studenții să evite să învețe și totuși să termine cu succes tema.

Apoi dă-le timp să o reproiecteze.

**2. Cere participanților să evalueze câteva exemple reale.**

Iată câteva posibilități, folosind exemple ficționale sau anonimizate în mod corespunzător atunci când este nevoie.

- Trei lucrări de student, unele scrise cu asistență IA.
- Câteva întrebări cu variante multiple generate de IA, care conțin diferite tipuri de probleme.
- Feedback generat de IA pe un răspuns de student cu defecte intenționate.
- Un caz de [[academic-integrity|integritate academică]] cu dovezi ambigue.
- Un plan de lecție generat de IA care pare impresionant, dar oferă puține ocazii de exersare studenților.

Cere participanților să ia decizii individuale înainte de a le discuta cu colegii.

**3. Integrează predicția și feedbackul în atelierele tale.**

Înainte de a prezenta constatările cercetării, cere participanților să le prezică.

De exemplu, într-un [[generative-ai-guardrails-harm-learning|experiment de matematică la liceu]], elevii au exersat cu un chatbot de uz general, cu un tutore IA proiectat special sau fără IA. Ce grup ar crede participanții că va obține cele mai bune rezultate la un examen fără IA? Cât de încrezători sunt că pot identifica scrierea generată de IA?

Oamenii pot fi mai înclinați să regândească o convingere atunci când au avut mai întâi ocazia să recunoască faptul că o au.

Vezi [[refutation-text|Textul de refutare]] și [[misconceptions|Concepții greșite]].

**4. Dezvoltă comunități de învățare [[discipline-specific-aied|specifice disciplinei]].**

Un instructor de engleză, un instructor de sudură, un instructor de asistență medicală și un instructor de calcul diferențial pot avea îngrijorări considerabil diferite despre IA.

Dă participanților ocazii să lucreze cu colegi la probleme anume legate de predarea disciplinelor lor.

**5. Continuă după atelier.**

De exemplu, ai putea organiza un program în trei sesiuni.

| Sesiune | Activitate |
| --- | --- |
| Înainte de semestru | Reproiectează o temă existentă împreună cu colegii. |
| În timpul semestrului | Examinează munca studenților, întrebările studenților și dificultățile neașteptate. |
| După semestru | Evaluează rezultatele, revizuiește tema și împărtășește exemple. |

### Ceva de regândit

Să presupunem că fiecare instrument IA pe care l-ai demonstrat în atelierele tale anul trecut ar dispărea mâine.

Cât din ce au învățat participanții le-ar mai fi util?

Cunoașterea [[assessment|designului evaluării]], a [[motivation|motivației studenților]], a [[feedback|feedbackului]], a [[learning-theories|științei învățării]], a [[accessibility|accesibilității]], a [[verify-ai-output|verificării]] și a [[ethics|deciziei etice]] ar supraviețui probabil destul de multe schimbări tehnologice.

Aș face din acestea teme recurente pe parcursul unui program de dezvoltare profesională despre IA.

**Vezi și**

- [[faculty-development-ai|Cum proiectez dezvoltarea corpului didactic pentru IA astfel încât să schimbe efectiv practica?]]
- [[faculty-ai-competencies|Competențe de IA ale corpului didactic]]
- [[educational-development|Dezvoltare educațională]]

## Dacă dezvolți software educațional sau instrumente IA

**Pe scurt.** Una dintre cele mai importante caracteristici ale unui instrument IA educațional poate fi ce îl ajută pe învățăcel să devină în cele din urmă capabil să lucreze fără acel instrument.

### Ar trebui produsul tău să treacă acest test?

Să presupunem că studenții folosesc aplicația ta educațională un întreg semestru.

Scorurile lor din aplicație se îmbunătățesc. Termină mai multe activități. Raportează că o găsesc utilă. Profesorii raportează că le economisește timp.

Apoi cineva evaluează independent capacitatea studenților de a aplica ce au învățat la probleme nefamiliare.

Nu există nicio diferență între studenții care au folosit aplicația ta și studenții care nu au folosit-o.

Ai considera în continuare produsul tău un succes?

Posibil, în funcție de scopul și costurile lui. Dar dacă pretinzi că îmbunătățește învățarea, ai o problemă.

### „Odată ce IA de bază devine suficient de inteligentă, vom avea un tutore excelent.”

Imaginează-ți că angajezi un tutore de calcul diferențial care poate face următoarele.

- Rezolvă corect fiecare problemă din manualul tău.
- Generează instant o explicație pentru fiecare soluție.
- Le dă studenților răspunsuri complete ori de câte ori le cer.

Tutorul află rareori ce gândesc studenții, nu observă când studenții devin din ce în ce mai dependenți de asistență și nu are nicio idee ce își amintesc studenții de la o sesiune la alta.

Ai considera acea persoană un tutore excelent?

A fi cunoscător într-un subiect și a ști să ajuți pe altcineva să învețe acel subiect sunt competențe diferite.

Această distincție are o istorie lungă în cercetarea educațională (vezi [[tpack|cunoștințe de conținut pedagogic și TPACK]]).

### Fiecare decizie de interfață este potențial o decizie instrucțională

Ia în considerare câteva dintre alternativele disponibile când un student întâlnește o problemă dificilă.

| Funcție | Alternativă care merită investigată |
| --- | --- |
| Arată răspunsul | Arată un exemplu rezolvat înrudit |
| Generează o explicație | Întreabă mai întâi studentul ce crede că se întâmplă |
| Rescrie eseul meu | Identifică o zonă care are nevoie de clarificare |
| Dă-mi încă un indiciu | Cere studentului să aplice indiciul anterior |
| Felicitări! | Explică ce parte a raționamentului a fost eficace |
| Continuă la lecția următoare | Programează o ocazie ulterioară de a regăsi și aplica conceptul |
| Afișează un scor de stăpânire | Arată ce poate face studentul independent și cu asistență |

Acestea sunt ipoteze de design care merită testate. Unii studenți vor avea nevoie de instrucțiuni mai explicite, iar a transforma fiecare interacțiune într-o serie nesfârșită de [[socratic-method|întrebări socratice]] poate fi frustrant și ineficient.

### Ia în considerare să dezvolți instrumente IA pentru cei care îi ajută pe studenți să învețe

Unul dintre exemplele mai interesante este [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

În loc să înlocuiască tutorii umani cu IA, cercetătorii au dezvoltat un instrument IA care le oferea tutorilor umani sugestii în timpul sesiunilor de tutorat.

Într-un experiment randomizat, studenții ai căror tutori aveau acces la instrument au avut **cu 4 puncte procentuale mai multe șanse să demonstreze stăpânirea** subiectului pe un bilet de ieșire. În rândul studenților care lucrau cu tutori evaluați mai slab, diferența a fost de 9 puncte procentuale.

Asta sugerează câteva alternative interesante la dezvoltarea încă unui chatbot de uz general pentru studenți.

De exemplu, ce ar fi dacă IA ar ajuta un instructor sau un tutore să facă vreuna dintre următoarele?

- Să identifice concepția greșită de fond a unui student.
- Să vină cu o întrebare de urmărire utilă.
- Să recunoască faptul că mai mulți studenți au aceeași dificultate.
- Să dezvolte o reprezentare diferită a unui concept dificil.
- Să observe care studenți nu primesc ocazii de a participa.

### Regândește ce înseamnă personalizarea

A da fiecărui student o explicație puțin diferită a aceluiași material este o formă relativ limitată de [[personalized-learning|personalizare]].

Să presupunem că doi studenți răspund incorect la aceeași întrebare de matematică.

Unul nu înțelege fracțiile. Celălalt înțelege fracțiile perfect bine, dar a interpretat greșit formularea întrebării.

Probabil au nevoie de intervenții instrucționale diferite.

Un [[adaptive-learning|sistem adaptiv]] cu adevărat util ar trebui să ajute la identificarea acestor diferențe, să recunoască incertitudinea diagnosticului său și să le dea studenților și instructorilor ocazii de a-i corecta presupunerile.

### Ce ar trebui să măsori?

Pe lângă [[usability-research|utilizabilitate]], implicare, finalizare și satisfacție, ia în considerare să măsori următoarele.

- Performanța la evaluări dezvoltate independent.
- Retenția la câteva săptămâni sau luni după.
- [[transfer-of-learning|Transferul la probleme și situații nefamiliare]].
- Schimbările în cantitatea de asistență de care au nevoie studenții.
- Capacitatea studenților de a își recunoaște propriile greșeli.
- Diferențele de rezultate între studenții cu niveluri diferite de cunoștințe anterioare, competență lingvistică și nevoi de [[accessibility|accesibilitate]].
- Munca suplimentară pe care sistemul o creează pentru instructori.
- Ce se întâmplă când sistemul oferă îndrumare incorectă sau nepotrivită.

Și dă-le cadrelor didactice și studenților un control semnificativ asupra modului în care funcționează sistemul și asupra a ce se întâmplă cu datele lor.

**Vezi și**

- [[designing-educational-ai-software|Bune practici pentru proiectarea software-ului educațional cu IA]]
- [[developing-ai-tutor|Dezvoltarea unui tutore IA]]
- [[what-personalized-learning-means|Ce înseamnă învățarea personalizată?]]
- [[checking-whether-educational-ai-works|Verificarea dacă IA educațională funcționează]]
- [[pedagogical-safety|Siguranță pedagogică]]

## Dacă ești administrator educațional sau responsabil de politici

**Pe scurt.** Înainte să cheltui o sumă substanțială pe IA, identifică problema educațională pe care încerci să o rezolvi și cum vei stabili dacă ai rezolvat-o. Include posibilitatea ca altceva decât IA să fie o investiție mai bună.

### Să presupunem că ai încă 100.000 \$ pentru a îmbunătăți succesul studenților.

În care dintre următoarele ai investi?

- Un asistent IA la nivel de campus.
- Tutori umani suplimentari.
- Un asistent IA pentru tutorii existenți.
- Un serviciu de detectare a IA.
- Timp liber pentru cadrele didactice ca să reproiecteze cursurile cu înscrieri mari.
- Consiliere academică suplimentară.
- Un program de dezvoltare pentru corpul didactic.
- Asistență financiară de urgență pentru studenți.

Ce informații ai avea nevoie ca să iei acea decizie?

Acum ia în considerare cum ia în prezent decizii instituția ta despre achiziționarea produselor IA.

Sunt comparate alternativele între ele?

### „Avem nevoie de o strategie de IA.”

Probabil că da.

Ai putea de asemenea să iei în considerare dacă strategiile tale existente pentru îmbunătățirea învățării studenților, a retenției, a accesibilității, a pregătirii pentru piața muncii și a eficacității corpului didactic abordează adecvat oportunitățile și problemele legate de IA.

De exemplu, dacă studenții nu profită de serviciile de tutorat existente, punerea la dispoziție a unui tutore IA 24 de ore pe zi poate ajuta cu dificultățile de programare.

Poate face considerabil mai puțin pentru studenții care nu își dau seama că se află în dificultate, se simt stânjeniți să ceară ajutor sau nu știu să formuleze o întrebare utilă.

A oferi acces la o resursă educațională și a face ca studenții să profite de acea resursă sunt două probleme diferite.

Vezi [[help-seeking|Căutarea de ajutor]] și [[student-support-and-success|Sprijin și succes pentru studenți]].

### Regândește cum îți elaborezi politicile de IA

Iată un mod relativ simplu de a evalua [[educational-policy-ai|politica de IA]] a instituției tale.

Dă unui grup de studenți, cadre didactice, consilieri și administratori aceleași scenarii.

De exemplu, imaginează-ți că un student face fiecare dintre următoarele.

- Folosește IA ca să traducă instrucțiunile unei teme.
- Folosește IA ca să genereze o schiță pentru o lucrare.
- Folosește IA ca să identifice greșeli gramaticale.
- Folosește IA ca să rescrie mai multe paragrafe.
- Folosește IA ca să explice de ce programul lui de calculator nu funcționează.
- Folosește IA ca să genereze întrebări de exersare din notițele sale.
- Folosește un instrument de accesibilitate care încorporează [[generative-ai|IA generativă]].

Cere participanților să indice dacă fiecare activitate este permisă, interzisă, necesită dezvăluire sau depinde de tema respectivă.

Apoi compară răspunsurile lor.

Dacă persoanele responsabile de elaborarea și aplicarea politicii nu pot cădea de acord asupra modului în care se aplică în situații obișnuite, poate ar trebui să regândești cât de rezonabil este să te aștepți ca studenții să o înțeleagă.

### Fii deosebit de precaut cu deciziile automatizate care îi afectează pe studenți

Instrumentele IA pot potențial ajuta la notare, consiliere, identificarea studenților în dificultate și alocarea serviciilor de sprijin.

Pot de asemenea să dezavantajeze sistematic anumite grupuri de studenți.

De exemplu, într-un [[ai-scoring-language-bias-physics|studiu pe 116 explicații scrise ale unor concepte de fizică]], cercetătorii au evaluat 11 abordări diferite de [[automated-assessment|notare automată]]. Toate tindea să subestimeze înțelegerea conceptuală la explicațiile cu calitate lingvistică mai scăzută.

Interesant, probleme similare au fost identificate și la evaluatorii umani.

Un scor general de acuratețe sau de acord poate ascunde diferențe foarte importante în privința cine primește o evaluare inexactă.

Pentru orice folosire cu consecințe a IA, aș vrea răspunsuri la câteva întrebări.

- Cine este responsabil pentru revizuirea deciziilor?
- Cum poate un student să conteste sau să facă apel la o decizie?
- Cât de des greșește sistemul și în privința cui?
- Ce informații sunt colectate și păstrate?
- Ce se întâmplă dacă studenții nu pot sau preferă să nu folosească sistemul?
- Ce se întâmplă dacă furnizorul își schimbă termenii, modelele sau prețurile?

### Câteva întrebări pentru furnizorii de IA

1. Ce au învățat de fapt studenții ca urmare a folosirii produsului dumneavoastră?
2. Cum a fost măsurată acea învățare?
3. Ce făceau studenții din grupul de comparație?
4. Cât de bine s-au descurcat studenții când nu foloseau produsul dumneavoastră?
5. Cât de mult și-au amintit la câteva săptămâni sau luni după?
6. Care studenți au beneficiat cel mai puțin?
7. A replicat cineva independent de compania dumneavoastră constatările?
8. De cât timp suplimentar al corpului didactic, de câtă formare, sprijin și infrastructură vom avea nevoie?
9. Am obține rezultate similare folosind ceva considerabil mai ieftin?
10. Ce dovezi v-ar convinge că produsul dumneavoastră nu este potrivit pentru instituția noastră?

Acea ultimă întrebare ar putea fi deosebit de interesantă.

### Ceva în care merită investit indiferent ce instrumente IA cumperi

Dă-le cadrelor didactice timpul, ajutorul și ocaziile de a lucra cu colegi și designeri instrucționali ca să își îmbunătățească cursurile și evaluările.

O investiție în capacitatea cadrelor didactice de a proiecta experiențe de învățare eficace, de a evalua dovezi și de a exercita judecată profesională poate continua să le folosească studenților mult timp după ce abonamentul tău actual la IA expiră.

**Vezi și**

- [[institutional-ai-policy|Cum scriem și implementăm o politică instituțională de IA?]]
- [[adopting-ai-options-and-issues|Opțiuni și probleme la adoptarea IA]]
- [[governance|Guvernanța IA]]
- [[equity-in-ai-education|Echitate în educația cu IA]]
- [[should-we-use-ai-detectors|Ar trebui să folosim detectoare de IA?]]

## Dacă faci cercetare în educație

**Pe scurt.** Ne-ar folosi considerabil mai multă cercetare despre cum învață oamenii, cum își dezvoltă expertiza, cum își schimbă comportamentul și cum interacționează unii cu alții în medii care implică IA. Există deja destul de multe studii care demonstrează că IA poate genera ceva.

### Ce ar fi cineva îndreptățit să concluzioneze din studiul tău?

Să presupunem că ai constatat că studenții care folosesc IA au făcut toate următoarele.

- Au terminat o temă mai repede.
- Au produs lucrări de calitate mai bună.
- Au raportat o satisfacție mai mare.
- Au raportat că au învățat mai mult.
- Au primit note mai mari la curs.

Ai fi îndreptățit să concluzionezi că IA a îmbunătățit învățarea studenților?

Posibil. Dar ai putea obține toate aceste cinci rezultate și într-o situație în care studenții au învățat mai puțin.

Aceasta este una dintre cele mai importante probleme metodologice din [[research-methods-aied|cercetarea despre IA în educație]].

### Regândește variabila dependentă

Ia în considerare următoarele distincții.

| Dacă te interesează… | Fii atent să nu te bazezi exclusiv pe… | Ia în considerare să măsori și… |
| --- | --- | --- |
| Învățarea | Calitatea muncii asistate de IA | Performanța independentă și retenția întârziată |
| [[critical-thinking|Gândirea critică]] | O scală de gândire critică auto-raportată | Evaluarea unor afirmații și dovezi nefamiliare |
| Alfabetizarea în IA | Încrederea în folosirea IA | Detectarea și corectarea unor erori IA plauzibile |
| Metacogniția | Îmbunătățirea percepută | Acuratețea predicțiilor despre propria performanță |
| Implicarea | Clicuri, mesaje și timp pe sarcină | Explicații, revizuiri, întrebări și raționament |
| [[ai-feedback-quality|Eficacitatea feedbackului]] | Calitatea feedbackului generat | Cum folosesc cursanții feedbackul și cum se descurcă ulterior |
| [[creativity]] | Calitatea unui produs generat | Generarea independentă de idei și diversitatea soluțiilor ulterioare |
| Dezvoltarea corpului didactic | Prezența și satisfacția | Schimbări în [[pedagogy|practicile de predare]] și în [[student-experience|experiențele studenților]] |
| Echitatea | Performanța medie | Diferențe de beneficii, erori și acces între grupuri |

Vezi [[self-report-measures|Măsuri auto-raportate]] și [[assessment-validity|Validitatea evaluării]].

### „Îmbunătățește IA învățarea?”

Îmbunătățesc cărțile învățarea?

Îmbunătățește lucrul cu o altă persoană învățarea?

Îmbunătățește folosirea internetului învățarea?

Toate acestea sunt întrebări care pot fi cercetate, deși s-ar putea să ai dificultăți să îți dai seama ce să faci cu răspunsurile.

Un sistem IA poate funcționa ca manual, culegere de răspunsuri, tutore, pacient simulat, editor, colaborator, calculator, motor de căutare, antrenor sau cineva care îți face tema în locul tău.

Uneori chiar în aceeași conversație.

Avem nevoie de considerabil mai multă specificitate despre ce fac oamenii cu IA, ce ar fi făcut altfel și ce se schimbă ca urmare.

### Acordă mai multă atenție condiției de comparație

Să presupunem că un tutore IA le oferă studenților exersare individualizată, feedback imediat, exemple rezolvate, indicii și ocazii de a își corecta greșelile.

Studenții din grupul de comparație ascultă o prelegere.

Dacă grupul cu IA se descurcă mai bine, cât din diferență se datorează IA?

Ce s-ar întâmpla dacă ai oferi grupului de comparație aceleași ocazii de exersare, feedback, exemple și indicii folosind materiale instrucționale convenționale?

Aceasta este o variație a unei dezbateri vechi de decenii în cercetarea tehnologiei educaționale despre contribuțiile relative ale mediilor instrucționale și ale metodelor instrucționale.

IA complică considerabil acea dezbatere, pentru că poate participa dinamic la metoda instrucțională însăși și o poate modifica.

### Ia în considerare și alte perspective teoretice

Mult din discuția despre IA implică presupunerea implicită că cunoașterea este ceva ce poate fi transferat de la un sistem de procesare a informației la altul.

Dacă învățarea ar consta în principal din primirea de informații exacte, formatate corespunzător, problema educațională ar fi considerabil mai simplă decât este.

Câteva alte perspective sugerează întrebări de cercetare diferite.

| Perspectivă teoretică | Exemplu de întrebare de cercetare |
| --- | --- |
| [[constructivist|Constructivism]] | Cum influențează asistența IA construirea și revizuirea propriilor explicații de către cursanți? |
| [[sociocultural-learning|Învățare socioculturală]] | Cum schimbă IA participarea, ucenicia, dialogul și relațiile într-o comunitate de învățare? |
| [[distributed-cognition|Cogniție distribuită]] | Ce capacități apar din activitatea combinată a oamenilor, a sistemelor IA și a altor resurse? |
| [[embodied-learning|Învățare întruchipată]] | Ce se întâmplă când manipularea fizică, percepția, experimentarea și acțiunea sunt înlocuite cu explicații lingvistice? |
| [[situated-learning|Învățare situată]] | Pot cursanții să aplice ce au învățat prin activități sprijinite de IA în situațiile în care cunoașterea este efectiv necesară? |
| [[self-determination-theory|Teoria autodeterminării]] | În ce condiții sprijină sau subminează IA [[self-determination-theory|autonomia, competența și relațiile]]? |
| [[activity-theory-aied|Teoria activității]] | Cum schimbă introducerea IA scopurile, rolurile, regulile și împărțirea muncii într-o activitate educațională? |

De exemplu, imaginează-ți că încerci să înveți pe cineva să meargă cu bicicleta exclusiv printr-o conversație cu un tutore IA extrem de cunoscător.

Acum ia în considerare cât din înțelegerea noastră a conceptelor mai abstracte (forță, echilibru, accelerație, limite, rate de variație etc.) ar putea implica de asemenea experiențe de acțiune asupra lumii și de interacțiune cu ea.

Cum ar arăta un tutore IA proiectat dintr-o perspectivă întruchipată sau enactivă?

Poate ar petrece considerabil mai puțin timp generând explicații și considerabil mai mult timp punând studenții să manipuleze obiecte, să facă predicții, să observe fenomene, să testeze idei și să își regândească interpretările.

Acestea sunt posibilități teoretice și de design pe care mi-ar plăcea în mod deosebit să le văd investigate.

### Câteva întrebări de cercetare cărora mi-ar plăcea să li se acorde mai multă atenție

- Ce se întâmplă când studenții au acces la IA pe parcursul unui întreg program de studii?
- Cum diferă studenții care își dezvoltă expertiza fără IA de cei care o dezvoltă cu asistență IA extensivă?
- Ce tipuri de cunoaștere și experiență sunt necesare pentru a recunoaște erorile generate de IA?
- Când eliberează [[cognitive-offloading|descărcarea cognitivă]] resurse pentru gândire mai sofisticată și când interferează cu dezvoltarea expertizei?
- Cum afectează IA dorința studenților de a persevera, de a cere ajutor, de a tolera incertitudinea și de a își revizui convingerile?
- Cum afectează interacțiunea extensivă cu IA interacțiunile studenților cu instructorii și cu alți studenți?
- Poate IA să îi ajute pe instructori să devină profesori mai eficace chiar și atunci când IA nu mai este disponibilă?
- Ce intervenții relativ ieftine, care nu se bazează pe IA, produc rezultate educaționale comparabile sau mai bune?
- Cum putem proiecta IA educațională care să îi ajute pe oameni să devină treptat mai puțin dependenți de asistența ei?
- Ce capacități educaționale devin posibile prin [[human-ai-collaboration|colaborare susținută om-IA]] pe care niciunul nu le-ar putea realiza independent?

Acea ultimă întrebare este deosebit de importantă. Măsurarea performanței independente este esențială când ne interesează dezvoltarea capacităților independente. Nu surprinde tot ce am putea dori în mod legitim ca studenții să învețe despre lucrul cu alți oameni și cu alte tehnologii.

Avem nevoie de măsuri bune pentru ambele.

**Vezi și**

- [[limitations-in-aied-research|Limitele cercetării despre IA în educație]]
- [[research-gaps-aied|Lacune notabile în literatura de cercetare]]
- [[evaluating-ai-interventions-methods|Evaluarea intervențiilor IA]]
- [[reporting-interpreting-aied-research|Bune practici pentru raportarea și interpretarea cercetării despre IA în educație]]
- [[theories-and-frameworks|Teorii și cadre]]

## Câteva lucruri de reținut despre cercetarea în IA în educație

A avea mii de articole de cercetare pe un subiect nu înseamnă neapărat că avem tot atâtea dovezi independente și la fel de fiabile care să susțină o anumită concluzie.

Unele dintre aceste articole sunt experimente, unele sunt sondaje, unele sunt recenzii de literatură, unele descriu dezvoltarea de tehnologii noi, unele sunt lucrări teoretice, iar unele sunt preprinturi care nu au trecut încă prin evaluare de către colegi.

De asemenea, o parte considerabilă din [[history-of-aied|cercetarea despre IA în educație]] este anterioară lansării ChatGPT.

Există mai multe motive să fim precauți în interpretarea constatărilor individuale.

- Multe studii implică numere relativ mici de participanți, în cursuri sau instituții anume.
- Multe măsoară rezultate relativ pe termen scurt.
- Unele se bazează puternic pe percepțiile participanților despre propria învățare.
- Unele compară abordări instrucționale substanțial diferite.
- Instrumentele IA se pot schimba considerabil între momentul în care se face un studiu și momentul în care este publicat.
- Studenții care aleg să folosească o anumită tehnologie pot fi deja diferiți de cei care nu o fac.
- O îmbunătățire medie poate ascunde diferențe substanțiale în privința cine beneficiază și cine întâmpină dificultăți.

Vezi [[limitations-in-aied-research|Limitele cercetării despre IA în educație]] pentru mai multe informații.

Aș fi deosebit de precaut în a generaliza pornind de la un titlu care indică faptul că IA îmbunătățește sau dăunează învățării cu un anumit procent.

Totuși, nu trebuie să mai așteptăm încă zece ani ca să luăm decizii educaționale informate.

Avem deja decenii de cercetare despre învățare, memorie, motivație, feedback, exersare, design instrucțional, interacțiune om-calculator și dezvoltarea expertizei care pot ajuta la informarea acelor decizii.

IA ne dă câteva moduri noi interesante de a aplica, investiga și uneori regândi acea cercetare.

## Un ultim gând

Imaginează-ți că ai putea obține toate produsele educației altcuiva.

Ai putea avea toate temele lor terminate, notițele lor, lucrările lor de cercetare, programele lor de calculator, [[technical-and-professional-writing|rapoartele lor de laborator]], răspunsurile lor corecte la întrebările de examen etc.

Ai avea atunci educația lor?

Evident, lipsesc câteva lucruri destul de importante.

Acum imaginează-ți că ai avea acces la cineva care ți-ar putea oferi explicații suplimentare ori de câte ori ai nevoie, te-ar ajuta să exersezi lucrurile cu care te lupți, ți-ar contesta presupunerile, ți-ar prezenta perspective alternative, ți-ar simula situații pe care le-ai putea întâlni în carieră și ți-ar da feedback ori de câte ori încerci ceva nou.

Ce ai putea învăța pe care înainte nu puteai?

IA face potențial ambele scenarii disponibile pentru considerabil mai mulți oameni.

**Pe care dintre aceste experiențe le proiectăm sistemele noastre educaționale să le încurajeze, să le recompenseze și să le facă posibile?**

## Încotro mai departe

Dacă ai vrea să explorezi o parte din cercetarea din spatele acestor recomandări, ai putea începe cu următoarele.

- [[top-10-findings-ai-education-instructors|Primele 10 constatări din cercetarea despre IA în educație]]
- [[addressing-common-misconceptions-ai-education|Concepții greșite frecvente despre IA în educație]]
- [[does-ai-help-students-learn|Chiar îi ajută IA pe studenți să învețe?]]
- [[what-not-to-do-ai-education|Ce ar trebui să evite cadrele didactice când folosesc IA?]]
- [[making-ai-better-at-supporting-learning|Cum putem face IA mai bună la sprijinirea învățării?]]
- [[interpreting-and-applying-aied-research|Cum să interpretezi și să aplici cercetarea despre IA în educație]]
