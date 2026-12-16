---
title: "Cum ar trebui să fie proiectată IA în experiența de învățare?"
created: "2026-08-25T09:20:00-04:00"
connected_faqs: [designing-educational-ai-software, developing-ai-tutor]
connected_resources: [ai-ready-learning-pathways, teaching-ai, georgia-tech-academic-ai-playbook]
connected_videos: [ai-adapted-learning-designer]
connected_podcasts: [friction-is-your-friend]
weight: 72
audience: [instructional designers, instructors]
foundations: [learning-design, reducing-ai-misuse]
pedagogy: [active-learning, pedagogy, scaffolding]
updated: "2026-12-03T01:45:00-05:00"
type: faq
translation_of: faqs/designing-ai-into-learning
source_updated: "2026-12-03T01:45:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

Planul modulului are o linie care spune „activitate cu IA” și nimeni nu poate spune ce înlocuiește. Sau un cadru didactic a cerut să adauge un [[conversational-ai|chatbot]] la un curs care funcționează deja, iar treaba ta este să îl plasezi fără să strici partea care făcea cursul să funcționeze.

Pornește de la obiectivul de învățare și de la activitatea care îl produce. Același model poate fi un sprijin de tip schelă, un partener [[socratic-method|socratic]], un cititor de ciorne, o [[simulation|simulare]] sau o mașină de răspunsuri, iar care dintre ele îți iese depinde de proiectare, nu de model. Numește modul pe care îl construiești, pune încercarea învățăcelului înainte să apară orice ajutor și păstrează cel puțin o rută prin curs care merge fără instrument.

## Pe scurt

**1.** Scrie propoziția despre ce pot face învățăceii după aceea fără instrument și verifică fiecare funcție de IA față de ea.

**2.** Secvenționează interacțiunea: învățăcelul încearcă, IA sprijină, învățăcelul evaluează sau revizuiește, învățăcelul demonstrează.

**3.** Numește modul pe scara ICAP. Ocolirea și sprijinul de tip schelă pot fi același instrument la trepte diferite.

**4.** Plasează IA acolo unde secvența cursului intenționează deja o activitate specifică, nu la final ca bonus.

**5.** Reține instrumentul cât timp se formează o capacitate, apoi restaurează-l la un punct de control pe care studentul nu îl poate simula.

## Decide ce face învățăcelul fără instrument

Conceptul [[pedagogy|Pedagogii și strategii de predare]] furnizează testul: configurația păstrează activitatea care produce învățarea intenționată? Răspunde la asta pe hârtie, înainte ca cineva să aleagă o funcție.

[[finkelstein-principled-ai-education-2025|Cadrul principial pentru educația cu IA]] enunță regula generală: tehnologia ar trebui să augmenteze, nu să deplaseze capacitățile umane pe care educația intenționează să le dezvolte. Scris ca test pentru un modul, asta înseamnă să numești capacitatea, să numești activitatea care o construiește și să întrebi dacă IA stă în interiorul acelei activități sau alături de ea.

Aplică-l pe sarcină, nu o dată pe instrument. În patru cazuri adresate profesorilor, automatizarea și augmentarea au apărut împreună: înlocuirea a rămas în interiorul unor subsarcini analitice delimitate, iar augmentarea s-a arătat în ce a făcut profesorul cu rezultatul. De aceea același instrument poate automatiza un pas și augmenta altul ([[horvers-hybrid-intelligence-automation-augmentation-2026|Horvers et al. (2026)]]).

## Pune încercarea înaintea ajutorului

Tiparul implicit care supraviețuiește contactului cu o clasă reală: **învățăcelul încearcă, IA sprijină, învățăcelul evaluează sau revizuiește, învățăcelul demonstrează înțelegerea.**

În practică, asta înseamnă să ceri o predicție sau o soluție inițială înainte să apară orice asistență și să preferi întrebările, indiciile, exemplele, contraargumentele și [[feedback|feedbackul]] în locul finalizării imediate. Păstrează [[productive-failure|eșecul productiv]] acolo unde servește învățării. Cere verificarea afirmațiilor cu consecințe, include explicația și [[learning-by-teaching|predarea înapoi]], și retrage treptat sprijinul pe măsură ce competența crește. Păstrează o parte din munca fără IA, ca învățăceii să își poată calibra ce pot face singuri.

Sinteza [[reducing-ai-misuse|Reducerea utilizării abuzive a IA]] recomandă aceeași formă: o secvență de gândire întâi, IA al doilea, reflecție, cu puncte de control deliberat pentru evaluare.

## Proiectează pentru întrebarea pe care o pune studentul

Un tutor care răspunde nu este încă un tutor căruia i se pune o întrebare. În 112 întrebări spontane de la 18 studenți de licență care lucrau cu un tutor LLM la termodinamică, întrebările care au însoțit cel mai profund dialog au fost mișcări de monitorizare, adică verificări ale propriei înțelegeri în mijlocul unei soluții, și au reprezentat 11 din 13 răspunsuri la cel mai înalt nivel de preluare, în timp ce întrebările de evaluare retrospectivă au fost rare (7 din 112) și nu au atins niciodată acel nivel ([[kim-student-questioning-physics-tutoring-2026|Kim & Jho, 2026]]). Urmează două lecții de design. Cea mai frecventă întrebare privea condițiile problemei și nu execuția ei (32,1%), așa că o sarcină care îi face pe studenți să se angajeze la ipoteze îi dă monitorizării un loc unde să se întâmple. Și pentru că 318 din 648 de interacțiuni înregistrate nu conțineau nicio întrebare a studentului, iar trei studenți au produs 58% dintre cele legate de problemă, doar permiterea investigației ajunge la minoritatea deja implicată: tutorul trebuie să o invite, într-un punct de decizie înainte de calea soluției sau după o încercare greșită.

## Numește modul pentru care proiectezi

[[thermomix-genai-education-analogy-2026|Analogia cu mașina de bucătărie a lui Rummel, Nachtigall și Panadero]] reformulează întrebarea: nu dacă învățăceii folosesc [[generative-ai|IA generativă]], ci cum modelează acea folosire ce devin ei. Aplicată pe [[icap-framework|ICAP]] și [[samr-model|SAMR]], ea dă o scară. Externalizarea completă a unei sarcini, fără revizuire sau [[critical-thinking|angajament critic]], este substituție pasivă și riscă [[cognitive-offloading|pierderea deprinderii și supra-dependența]]. [[prompt-engineering|Șlefuirea prompturilor]] și verificarea încrucișată a rezultatelor cer [[prior-knowledge|cunoștințe prealabile]] și [[self-regulated-learning|autoreglare]], ceea ce este activ sau aumentare. Folosirea IA ca să faci brainstorming, să structurezi și să evaluezi muncă originală este constructiv sau modificare. IA ca partener real de dialog pentru co-construcție și feedback adaptiv este interactiv sau redefinire.

Implicația este directă. Același instrument este o ocolire la o treaptă și un [[scaffolding|sprijin de tip schelă]] la următoarea, așa că documentul de proiectare ar trebui să numească modul intenționat.

## Așază-l acolo unde secvența intenționează o activitate

[[learning-paths-patterns-learning-design-2026|Divjak, Svetec și Horvat]] au analizat secvența planificată a 29.064 de activități de predare și învățare din 554 de cursuri și au găsit o gramatică de proiectare vizibilă. Activitățile de tip achiziție sunt punctul de intrare cel mai frecvent și cel mai mare tip unic, peste 20%. Tipul de învățare urmează nivelul Bloom intenționat, achiziția scăzând de la aproximativ 50% la nivelul 1 la aproximativ 20% la nivelul 6, iar producția urcând peste 20% la nivelurile 5 și 6. Cea mai puternică tranziție din date este de la evaluare la discuție, la 0,332.

Din asta urmează două lecții pentru proiectarea IA. Pune instrumentul acolo unde secvența intenționează un tip de activitate. Și, pentru că feedbackul s-a grupat cu [[collaborative-learning|colaborarea]], [[group-work|munca de grup]] și [[teacher-role|prezența cadrului didactic]], structurile cu colegi și sincrone sunt locurile unde sprijinul IA ar trebui să se conecteze, nu locurile unde ar trebui să substituie.

## Proiectează ceasul, nu doar secvența

[[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] tratează timpul ca pe un schelet proiectat, nu ca pe o trăsătură a studentului: un curs în ritm propriu are o alocare săptămânală de aproximativ 100 de minute, cu o țintă de aproape 20 de minute pe zi, memento-uri conștiente de timp, un tablou de progres și o scurtă verificare de 3 până la 12 întrebări la finalul fiecărui subcapitol. Referința la care răspunde acest design este dură: aproape 25 la sută din peste 600 de cursanți au început abia în ultima săptămână, iar 95 la sută din acel grup au picat.

Citește-o ca pe o temă de proiectare, nu ca pe un efect dovedit. Lucrarea compară un curs ulterior cu unul anterior în loc să ruleze un [[rct|studiu controlat]], așa că îmbunătățirea nu poate fi separată de schimbarea de serie și de disciplină, iar memento-urile suficient de puternice încât să mute momentul studiului sunt și o chestiune de [[privacy|confidențialitate]] la care trebuie să răspunzi în programa analitică.

## Decide ce reții și când îl restaurezi

[[refrain-amplify-genai-curriculum-2026|Cadrul „reține, apoi amplifică” al lui Torres-Sahli și colegii]] mută asta la nivel de program. Reține un instrument generativ cât timp se formează o capacitate, apoi restaurează-l odată ce studentul îl poate dirija, poate judeca ce îi returnează și poate răspunde pentru el, cu un punct de control greu de simulat la fiecare punct de articulație.

Dispozitivele sunt guvernate de un criteriu de formare versus [[cognitive-offloading|descărcare]]: permise acolo unde sprijină munca angajată, excluse acolo unde consumă atenția. Asta transformă deciziile de descărcare într-o întrebare de [[curriculum-design|curriculum]] și [[governance|guvernanță]] care vine înaintea proiectării la nivel de curs, nu după ea.

## Verifică dacă alinierea este reală

[[mcinnes-salvaging-constructive-alignment-genai-2026|Analiza de discurs a lui McInnes și colegii]] pe 14 materiale de îndrumare pentru învățământ superior avertizează că sfaturile formulate în termeni de eficiență, cum ar fi folosirea IA generativă ca să redactezi rezultate, [[rubrics|rubrici]] și planuri de curs, produc [[assessment|aliniere]] care pare aliniată neglijând jumătatea constructivă. Rezultatele, activitățile și evaluările sunt generate ca elemente discrete, nu ca elemente interdependente.

Remediul lor este resecvenționarea. Educatorii ar trebui să înțeleagă alinierea constructivă suficient de bine încât să dirijeze, să interogeze și să respingă rezultatele IA înainte de a delega orice parte din ea, pentru că acceptarea unei suprafețe plauzibile este același eșec evaluativ împotriva căruia îi avertizează cadrele didactice pe studenți. Acolo unde se folosește IA, ei argumentează pentru sisteme limitate instituțional, [[rag|cu regăsire augmentată]], configurate în jurul politicii și standardelor locale de calitate, nu în jurul valorilor implicite generice antrenate pe internet.

## Ce greșesc designerii instrucționali

Adăugarea IA este tratată drept intervenția însăși. Ce schimbă învățarea este activitatea pe care o execută studentul, iar IA este o parte a decorului pentru ea. Un indiciu bine plasat și un răspuns bine plasat pot rula pe același model și produce învățare opusă.

Scrierea permisiunii este munca de proiectare. O permisiune stabilește ce este permis. Nu stabilește secvența, modul sau punctul de control, iar aceste trei decid dacă activitatea supraviețuiește.

Eficiența este scopul reproiectării. Redactarea rezultatelor și a rubricilor cu un model este rapidă, iar analiza celor 14 documente a constatat că rezultatul poate părea aliniat în timp ce părțile încetează să se mai susțină reciproc.

## Ce se va întoarce împotriva ta

**„Studenții o vor folosi oricum, așa că a proiecta în jurul ei este naiv.”** O vor folosi, ceea ce este argumentul pentru a specifica modul și a-l preda. Un modul care numește modul îi dă studentului ceva cu care să se conformeze.

**„Nu avem timp să resecvenționăm un curs întreg.”** Atunci resecvenționează un modul și o evaluare. Punctul de articulație reține-apoi-amplifică este un punct de control, iar secvența gândire-întâi este trei instrucțiuni pe o fișă.

**„Funcția noastră de IA are deja [[guardrails|bariere de siguranță]].”** Barierele de siguranță constrâng ce spune modelul. Ele nu decid dacă învățăcelul a încercat mai întâi, dacă sprijinul se retrage sau dacă există o cale fără IA. Acestea sunt decizii de proiectare în cursul tău, nu setări în produs.

## Ce să faci săptămâna aceasta

**1.** Scrie propoziția despre performanța fără ajutor pentru modul și pune-o deasupra listei de activități.

**2.** Marchează modul ICAP intenționat lângă fiecare activitate cu IA din plan.

**3.** Mută o activitate cu IA astfel încât învățăcelul să încerce problema mai întâi.

**4.** Alege o rută fără IA prin modul și eticheteaz-o pentru studenți.

**5.** Numește un punct de articulație unde instrumentul este reținut și punctul de control care îl restaurează.

## Încotro mai departe

[[learning-design|Proiectarea instrucțională]], [[active-learning|Învățarea activă]] și [[scaffolding|sprijinul de tip schelă]] conțin vocabularul de proiectare. Pentru valorile implicite la nivel de interacțiune care decid dacă o activitate proiectată păstrează învățarea, vezi [[reduce-ai-cheating|Cum putem reduce copierea cu IA?]] și [[redesign-assessment-ai-era|Cum ar trebui reproiectată evaluarea în era IA?]]. [[designing-educational-ai-software|Proiectarea software-ului educațional cu IA]] acoperă modul în care aceleași principii constrâng software-ul însuși, iar [[developing-ai-tutor|Cum dezvoltăm un tutor de IA eficace?]] le traduce în arhitectura unui tutor.
