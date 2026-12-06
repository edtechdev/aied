---
title: "Învățarea bazată pe cazuri"
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [problem-based-learning, productive-failure]
technology: [generative-ai, simulation, intelligent-tutoring]
audience: [instructors, learners, researchers]
level: [higher ed]
confidence: high
connected_concepts: [problem-based-learning, productive-failure, inquiry-based-learning, pedagogical-patterns, simulation, professional-training, legal-education, business-education, medical-education, nursing-education, critical-thinking, ai-literacy, hallucination-risk, human-in-the-loop-ai, assessment, higher-ed]
connected_articles: [trewren-ai-perioperative-case-based-learning-2026, higashitsuji-chatgpt-case-creation-nursing-2025, wei-ai-pbl-cbl-medical-dental-meta-analysis-2025, scaffolding-critical-engagement-genai-minority-students, ai-standardized-patient-scaffolding-medical-2026, genai-medical-education-transformation-review-2026, hardie-genai-nursing-scoping-review-2026, lorteau-sarro-ai-legal-education-2025, csaszar-ai-management-education-2026, ethics-education-meta-analysis-moral-outcomes-2026]
created: "2026-11-07T09:26:35-05:00"
updated: "2026-12-05T13:18:48-05:00"
translation_of: "concepts/case-based-learning"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: mistralai/mistral-small-2603
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---



*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Sinteză**: Predarea bazată pe cazuri învață prin cazuri particulare: prezentarea unui pacient, un conflict juridic, o decizie de afaceri, un episod de clasă sau o pereche de exemple contrastante. Cazul furnizează contextul, faptele și ambiguitățile; instructorul proiectează întrebările și discuția care transformă experiența în învățare. Această abordare este o [[pedagogy|pedagogie]] emblematică în educația juridică și [[business-education|în educația de afaceri]], unde metoda cazului și [[socratic-method|întrebarea socratică]] organizează de mult timp activitatea de clasă, precum și în [[medical-education|educația pentru profesii medicale]], unde cazurile clinice și pacienții simulați oferă practică controlată. Mecanismul său de învățare se suprapune cu [[problem-based-learning|învățarea bazată pe probleme]] și cu [[productive-failure|eșecul productiv]], dar nu este același lucru: cazurile sunt de obicei narațiuni delimitate cu un spațiu de problemă proiectat, în timp ce învățarea bazată pe probleme pornește de la o problemă slab structurată pe care studenții o investighează. Noile dovezi privind IA sunt promițătoare, dar limitate. Un studiu de fezabilitate cu cinci cazuri perioperatorii a constatat că un [[llm|LLM]] bazat pe date a răspuns în mod corespunzător la 99,3% (543/547) dintre întrebările rezidenților și nu a produs conținut fabricat. Un studiu de fezabilitate în asistență medicală a constatat că [[generative-ai|ChatGPT]] a redus timpul de creare a cazurilor de la 106 la 71 de minute, fără o schimbare măsurabilă a calității discuției. O [[meta-analysis-systematic-review|meta-analiză]] a șase încercări controlate randomizate a constatat că învățarea bazată pe probleme și pe cazuri, susținută de IA, a îmbunătățit cunoștințele și satisfacția, dar doar două încercări au testat învățarea bazată pe cazuri, iar revizuirea nu a analizat separat formatele. Literatura încă nu dispune de un studiu care să izoleze calitatea cazului, facilitarea discuției și rezultatele învățării în același design.

## Întrebări de reflecție

- Ce face dintr-un caz un caz, mai degrabă decât o problemă lungă de cuvinte sau o poveste cu un test atașat?
- Cum diferă învățarea bazată pe cazuri de învățarea bazată pe probleme și de ce contează această diferență pentru modul în care ar trebui utilizată IA?
- Care părți ale unei discuții despre un caz ar trebui planificate în avans și care ar trebui lăsate la judecata în timp real a instructorului?
- Când IA generează un caz, ce trebuie verificat înainte ca studenții să îl vadă? Când studenții discută un caz cu un [[intelligent-tutoring|tutor de IA]], ce trebuie protejat?
- De ce sunt cazurile atât de comune în educația juridică și de afaceri și ce ar pierde aceste discipline dacă cazurile ar fi înlocuite cu rezumate sau simulări?
- Ce dovezi ar arăta că predarea bazată pe cazuri funcționează, mai degrabă decât că studenții au apreciat cazul sau au evaluat pozitiv discuția?

## Introducere

Un caz este un particular delimitat. Acesta oferă cursanților o situație cu actori, fapte, constrângeri și, de obicei, o decizie sau un diagnostic de realizat. Cazul nu poartă în sine lecția. Lecția rezultă din întrebările pe care le pune instructorul, din comparațiile pe care le fac studenții și din raționamentul pe care îl exteriorizează în discuție. Aceasta este și motivul pentru care predarea bazată pe cazuri este o practică de proiectare, nu doar un gen de material de lectură.

Termenul acoperă o familie de tehnici. **Predarea bazată pe cazuri** se referă de obicei la cazuri structurate utilizate pentru a aplica cunoștințele și pentru a dezvolta raționamentul clinic sau profesional. **Metoda cazului** este tradiția juridică și de afaceri de a preda prin hotărâri judecătorești sau situații manageriale, adesea cu întrebări socratiche. **Studii de caz** pot desemna cazuri de predare, dar aceeași expresie desemnează și un [[research-methods-aied|design de cercetare]]; un studiu de caz despre o școală nu este o lecție bazată pe cazuri. **Cazuri contrastante** sporesc percepția prin solicitarea cursanților să compare două sau mai multe exemple care diferă printr-o caracteristică pe care instructorul dorește să o observe. **Discuția despre cazuri** este stratul de facilitare care transformă un caz scris într-un raționament colectiv.

Aceste tehnici se suprapun cu [[problem-based-learning|învățarea bazată pe probleme]], [[inquiry-based-learning|învățarea prin investigare]], [[simulation|simularea]] și [[productive-failure|eșecul productiv]], iar granițele dintre ele nu sunt întotdeauna clare în practică. Distincția care contează este funcțională: un design bazat pe cazuri începe cu un caz selectat sau scris în scopuri de predare, iar instructorul îl utilizează pentru a face vizibil un anumit mod de raționament.

## Ce se consideră predare bazată pe cazuri

Prima distincție este față de învățarea bazată pe probleme. IBP pornește de la o problemă slab structurată și solicită studenților să identifice ce trebuie să învețe, să cerceteze și să revină cu o soluție. Problema poate fi un caz, dar caracteristica definitorie este ancheta dirijată de studenți. Predarea bazată pe cazuri începe mai des cu un caz pregătit și cu un set definit de obiective de învățare; instructorul poate conduce analiza, poate atribui roluri sau poate utiliza cazul pentru a ilustra o decizie. IBP și PBC împart facilitarea și contextul, dar alocă controlul în mod diferit. Aceasta contează pentru IA: o IA care generează un caz susține un design PBC, în timp ce o IA care îi ghidează pe studenți printr-o problemă deschisă este mai aproape de IBP.

A doua distincție este față de un studiu de caz de cercetare. Un [[qualitative-research|studiu de caz]] calitativ este o metodă de studiere a unui sistem delimitat. Un caz de predare este un artefact proiectat. Același cuvânt apare în ambele contexte, iar multe studii utilizează „studiu de caz” ca metodă de cercetare fără a preda prin cazuri. O pagină conceptuală trebuie să mențină sensul de predare separat, altfel numărul dovezilor se inflaționează.

A treia distincție este între formatele de caz. Un caz narativ complet poate avea mai multe pagini și poate necesita o pregătire substanțială. O scurtă vinietă poate încăpea într-o singură lecție sau într-o evaluare. Un set de cazuri contrastante combină în mod deliberat exemple care diferă printr-o caracteristică țintă. Un caz simulat poate fi interactiv, cu un pacient standardizat, un [[conversational-ai|chatbot]] sau un [[virtual-and-augmented-reality|mediu virtual]] care răspunde cursantului. Formatul modifică munca cognitivă: cazurile lungi solicită sinteză și prioritizare, vinietele testează recunoașterea, cazurile contrastante susțin discriminarea, iar simulările adaugă luarea deciziilor în timp real.

## De ce funcționează cazurile

Cazurile sunt un pod între cunoștințele abstracte și judecata situată. Acestea oferă cursanților un context în care conceptele au consecințe și fac vizibilă [[prior-knowledge|cunoștințele anterioare]]: studenții trebuie să observe ce oferă cazul, ce lasă ambiguu și care principii se aplică. În educația profesională, acesta este punctul. [[legal-education|Educația juridică]] utilizează cazuri și dialogul socratic pentru a-i învăța pe studenți să citească autoritatea, să distingă hotărârile și să raționeze pornind de la precedent. Educația de afaceri utilizează cazuri pentru a practica analiza în condiții de incertitudine, adesea cu o decizie care nu are un singur răspuns corect. Educația pentru [[professions-education|profesiile medicale]] utilizează cazuri clinice pentru a exersa diagnosticul, managementul și comunicarea înainte ca pacienții reali să fie expuși riscului.

Mecanismul nu este pur și simplu „exemple din lumea reală”. Un caz poate fi realist și totuși să învețe foarte puțin dacă discuția nu îi solicită niciodată studenților să facă discriminări, să justifice sau să compare. Designurile mai puternice utilizează cazurile pentru a crea un spațiu de problemă înainte de a oferi explicații, ceea ce reprezintă legătura cu [[productive-failure|eșecul productiv]]: studenții încearcă un caz, întâlnesc limitele modelului lor actual și apoi primesc instrucțiuni care abordează decalajul. Cazurile contrastante sporesc și mai mult acest efect. Când două cazuri diferă printr-o caracteristică relevantă, cursanții pot observa caracteristica în locul poveștii de suprafață. Studiul existent al unui curs de [[teacher-role|formare]] de trei săptămâni cu IA generativă pentru 78 de studenți pregătitori din minorități etnice a utilizat modelarea de către [[scaffolding-critical-engagement-genai-minority-students|Wang și colab., 2026]] cu cazuri contrastante pentru a-i ajuta pe studenți să treacă de la copierea eficientă la co-crearea critică. Acesta este un design de comparație a cazurilor, nu un test al predării bazate pe cazuri în drept sau afaceri, dar demonstrează mecanismul într-o clasă reală.

Cazurile au și o dimensiune socială. O discuție despre un caz face raționamentul public: studenții propun interpretări, aud alternative și își revizuiesc propriile idei. Întrebările instructorului fac munca pe care un manual nu o poate face. Aceasta este și motivul pentru care înlocuirea unui caz cu un rezumat sau o prelegere poate păstra conținutul, dar pierde învățarea. Este și motivul pentru care o IA care răspunde la întrebările cazului în locul studentului poate scurtcircuita discuția chiar și atunci când răspunsurile sunt corecte. Contrastul de format are susținere dincolo de cazuri: o meta-analiză a instruirii în etică a constatat că rezultatele morale s-au îmbunătățit atunci când predarea a fost bazată pe discuții și nu s-au înregistrat modificări atunci când a fost bazată exclusiv pe prelegeri ([[ethics-education-meta-analysis-moral-outcomes-2026|Basarkod și colab., 2026]]).

## Ce schimbă IA

Noile dovezi se grupează în jurul a trei utilizări: generarea de cazuri, livrarea de cazuri și sinteza dovezilor.

**Generarea de cazuri.** [[higashitsuji-chatgpt-case-creation-nursing-2025|Higashitsuji, Otsuka și Watanabe (2025)]] au comparat crearea manuală a cazurilor cu cea asistată de ChatGPT de către opt cadre didactice din asistență medicală. Timpul median de creare a scăzut de la 106,0 la 71,0 minute, o diferență statistic semnificativă, în timp ce povara percepută și calitatea discuției nu au înregistrat schimbări semnificative. Studiul este un trial de fezabilitate cu nouă studenți și un crossover orb nealeatorizat, astfel încât susține o economie plauzibilă de timp, nu echivalența. Întrebarea-cheie de design nu este dacă un model poate produce un caz. Este dacă cazul generat păstrează raționamentul clinic pe care instructorul l-a intenționat și dacă cineva îl verifică înainte ca studenții să îl utilizeze.

**Livrarea de cazuri.** [[trewren-ai-perioperative-case-based-learning-2026|Trewren și colab. (2026)]] au construit cinci cazuri perioperatorii, le-au încărcat într-o platformă personalizată cu LLM și au rulat patru rezidenți în anestezie care au interogat cazurile ca evaluări ale pacienților. Din 547 de perechi de întrebări și răspunsuri, 99,3% (543/547) au fost considerate corespunzătoare, iar niciunul nu a fost fabricat; cele patru eșecuri au fost refuzuri de a raporta informații pe care cazul le conținea deja. Aceasta este o dovadă că un model bazat pe date poate susține un caz sub interogare. Nu este o dovadă că rezidenții au învățat mai mult decât ar fi făcut-o dintr-o discuție convențională despre cazuri, iar studiul nu a realizat o comparație între cele două.

**Sinteza dovezilor.** [[wei-ai-pbl-cbl-medical-dental-meta-analysis-2025|Wei și colab. (2025)]] au revizuit șase încercări controlate randomizate ale IBP și PBC susținute de IA în educația medicală și stomatologică. Patru încercări au intrat în meta-analiza cunoștințelor, care a raportat o îmbunătățire de 46% cu o heterogenitate scăzută; trei au produs un scor agregat de satisfacție de 0,7. Raționamentul clinic nu a putut fi agregat deoarece încercările au utilizat instrumente diferite. Doar două dintre cele șase încercări au testat PBC, iar revizuirea nu a analizat separat IBP și PBC. Rezultatul este încurajator pentru designurile de caz și problemă susținute de IA, dar nu ne spune care caracteristici ale cazului au produs câștigul.

Revizuirile înconjurătoare adaugă context fără a oferi o estimare curată a PBC. [[hardie-genai-nursing-scoping-review-2026|Hardie și colab. (2026)]] au găsit învățarea bazată pe cazuri în interiorul temei simulării dintr-o revizuire a 103 de studii în asistență medicală, nu ca una dintre cele patru categorii denumite. [[lorteau-sarro-ai-legal-education-2025|Lorteau și Sarro (2025)]] descriu IA ca un complement al predării socratiche și al simulărilor juridice interactive, dar revizuirea lor de 82 de lucrări nu analizează metoda cazului ca intervenție. [[csaszar-ai-management-education-2026|Csaszar și colab. (2026)]] nu discută explicit predarea bazată pe cazuri; singurele lor referințe la cazuri sunt incidente, iar ei notează că unele studii de caz au fost înlocuite cu simulări de afaceri. Educația juridică și de afaceri furnizează, prin urmare, rațiunea instituțională pentru cazuri, nu dovezile privind rezultatele. Designurile învecinate asemănătoare cu cazurile includ [[ai-standardized-patient-scaffolding-medical-2026|pacienți standardizați cu sprijin de LLM]] și [[genai-medical-education-transformation-review-2026|revizuirea transformării educației medicale]] care numără învățarea bazată pe cazuri printre categoriile sale de aplicații.

## Proiectarea și facilitarea cazurilor cu IA

- **Scrieți cazul în jurul unei decizii sau discriminări.** Un caz fără o alegere consecventă devine o lectură. Specificați ce ar trebui să observe, să decidă sau să justifice studenții, apoi construiți faptele și ambiguitățile în jurul acelui țel.
- **Verificați cazurile generate în raport cu raționamentul intenționat.** IA poate produce detalii clinice sau juridice fluente care sunt structural incorecte. Faceți ca un expert în domeniu să revizuiască faptele, omisiunile și calea de raționament înainte ca cazul să ajungă la studenți.
- **Păstrați ambiguitatea cazului.** Un caz generat care rezolvă fiecare tensiune predă recunoașterea, nu judecata. Păstrați informațiile incomplete și interpretările concurente care fac necesară discuția.
- **Utilizați cazuri contrastante atunci când țelul este discriminarea.** Combinați cazuri care diferă prin caracteristica pe care studenții trebuie să o observe și rugați-i să explice diferența, nu doar să clasifice fiecare caz.
- **Protejați discuția de livrarea de răspunsuri.** Dacă un tutor de IA este disponibil în timpul lucrului cu cazul, restricționați-l la întrebări, indicii sau joc de rol. O IA care furnizează diagnosticul sau concluzia juridică elimină munca cognitivă pe care cazul există pentru a o crea.
- **Evaluați raționamentul, nu reținerea cazului.** Solicitați o justificare, un diagnostic diferențial, o comparație sau un memoriu decizional. Un test despre faptele cazului poate fi promovat în timp ce raționamentul subiacent rămâne absent.
- **Tratați facilitarea instructorului ca parte a designului.** Secvența de întrebări, momentul explicației și gestionarea unei greșeli nu sunt decorative. Ele determină dacă cazul devine un eșec productiv sau unul confuz.

## Limite și lacune ale dovezilor

Dovezile sunt subțiri într-un mod specific. Studiul perioperator testează dacă un model bazat pe date poate răspunde la întrebări despre cinci cazuri, nu dacă predarea bazată pe cazuri îmbunătățește învățarea. Studiul de asistență medicală testează timpul de creare a cazurilor și calitatea discuției cu nouă studenți. Meta-analiza grupează șase încercări, dintre care doar două au testat PBC, iar rezultatul său privind cunoștințele amestecă IBP și PBC. Revizuirile juridice și de afaceri descriu utilizări și contexte instituționale; ele nu izolează efectele metodei cazului. Studiul cu cazuri contrastante este o evaluare a cursului, nu o comparație controlată a formatelor de caz.

Există și un risc conceptual. Un caz poate fi memorabil pentru că este viu, nu pentru că a produs înțelegere. O discuție poate părea productivă pentru că studenții au vorbit, nu pentru că au raționat. Domeniul are nevoie de designuri care săpare cazul de facilitare, formatul de subiectul de studiu și angajamentul imediat de transferul întârziat. Până atunci, afirmația onestă este că cazurile sunt o pedagogie profesională bine stabilită cu un suport plauzibil din partea IA, nu că cazurile alimentate de IA au o avantaj demonstrat asupra învățării.

## Idei greșite frecvente

- **„Predarea bazată pe cazuri este pur și simplu învățarea bazată pe probleme cu o poveste.”** IBP este anchetă dirijată de studenți pornind de la o problemă slab structurată. PBC începe de obicei cu un caz pregătit și un țel instructiv mai definit.
- **„Un caz realist învață de la sine.”** Realismul furnizează contextul. Întrebările, comparațiile și sarcinile de justificare furnizează învățarea.
- **„Cazurile generate de IA sunt gata de utilizat.”** Cazurile generate pot fi fluente, plauzibile și incorecte. Acestea necesită revizuire de către un expert și o verificare a raționamentului pe care îl solicită.
- **„Dacă studenții apreciază discuția, cazul a funcționat.”** Angajamentul nu este transferabil. Rezultatul trebuie măsurat pe o sarcină pe care studenții nu ar fi putut să o realizeze înainte.
