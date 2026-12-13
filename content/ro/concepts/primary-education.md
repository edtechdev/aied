---
title: "Învățământul primar"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-12T19:08:00-05:00"
translation_of: "concepts/primary-education"
source_updated: "2026-12-10T19:20:01-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
pedagogy: [scaffolding, game-based-learning, self-regulated-learning, social-emotional-learning]
technology: [adaptive-learning, intelligent-tutoring, conversational-ai, generative-ai]
level: [primary education, k 12]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [developmental-psychology, math-education, reading-education, writing-education, digital-divide, equity-in-ai-education, teacher-role, curriculum-design, privacy, assessment]
connected_articles: [guo-ai-literacy-developmental-paces-2026, yu-k12-ai-education-ai-literacy-meta-analysis-2026, yim-ai-literacy-primary-schools-review-2025, barokah-ai-elementary-science-review-2026, karampa-students-game-designers-ai-literacy-2026, llm-comparative-judgment-writing-screening-2026, melo-llm-classroom-observation-teach-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, tutor-case-bench-challenging-behaviors-2026, llm-simulating-student-scientific-thinking-2026, ai-elementary-language-education-review-2026, age-tiered-ai-literacy-guidebooks-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Sinteză:** IA în învățământul primar este folosită în principal pentru a diferenția exersarea în alfabetizarea timpurie și în calcul, pentru a schița materiale pentru profesori și pentru a le oferi copiilor ceva căruia să îi adreseze întrebări. Studiile cel mai bine controlate arată câștiguri mici care depind de orchestrarea de către [[teacher-role|profesor]], iar nu de model, iar un trial construit pentru a izola [[adaptive-learning|adaptivitatea]] nu a găsit niciun avantaj al acesteia. Dovezile susțin tutoratul, cititul, scrisul și [[ai-literacy|alfabetizarea în IA]], iar implementarea la nivel de clasă schimbă sensul bunei practici la vârstele de cinci până la unsprezece ani.

## Întrebări de reflecție

- Un sistem de tutorat crește scorurile la cuvintele predate, dar nu la vocabularul standardizat. Pe ce rezultat ar trebui să plătească o școală?
- Într-un trial cu elevi de clasa a doua, tutorul adaptiv nu a avut rezultate mai bune decât secvența fixă. Dacă adaptivitatea nu este ingredientul activ, care este, și cum l-ați testa?
- Copiii dintr-un studiu [[trust|aveau încredere]] într-un chatbot cam cât într-un profesor sau într-un prieten. Ce s-ar schimba în sala dumneavoastră de clasă dacă ați presupune acest nivel de încredere?
- Majoritatea implementărilor în primar sunt la nivel de clasă: un ecran comun, un profesor care tastează prompturi, copii care privesc. Ce face posibil acest aranjament, spre deosebire de dispozitive pentru toți?

## Introducere

Învățământul primar acoperă aproximativ vârstele de cinci până la unsprezece ani, când copiii învață să decodeze textul, să raționeze cu numere și să lucreze într-o încăpere cu un singur adult. IA ajunge în acest segment prin software de exersare care se ajustează răspunsurilor copilului, prin instrumente destinate profesorilor care schițează planuri și [[feedback|feedback]] și prin [[conversational-ai|agenți conversaționali]] cărora copiii li se adresează direct. Al treilea are cele mai slabe dovezi și cea mai directă expunere.

Copiii au competențe de tastare limitate, [[metacognition|metacogniție]] în dezvoltare și o tendință puternică de a trata un sistem fluent ca pe o persoană informată. Sălile de clasă au mai puține dispozitive decât copii, astfel încât unitatea realistă este o stație, un ecran comun sau un flux de lucru mediat de profesor, iar nu un tutor pentru fiecare elev. Adulții poartă, de asemenea, o responsabilitate juridică și de dezvoltare pe care niciun contract cu un furnizor nu o transferă.

## Ce poate susține baza de dovezi

- **Literatura este largă, dar superficială.** [[ai-elementary-language-education-review-2026|Hamasha, Boulhrir și Tiernan]] au revizuit 31 de studii despre [[language-learning|învățarea limbilor]] în școala primară. Vorbirea, alfabetizarea și vocabularul au primit cea mai multă atenție. Puține studii au abordat gramatica, comprehensiunea auditivă sau limbajul semnelor, iar majoritatea au folosit metode [[qualitative-research|calitative]] sau [[mixed-methods-research|mixte]] fără a preciza clasa. O școală care alege o activitate de ascultare pentru clasa întâi ar trebui să caute dovezi despre acea competență și acea grupă de vârstă.

- **Cel mai puternic trial din învățământul primar este modest.** O [[meta-analysis-systematic-review|revizuire de tip scoping]] a 119 rapoarte privind instrumentele mediate de IA în engleza din școala primară a inclus un singur [[rct|trial randomizat]] în clustere, cu 217 [[multilingual-learning|elevi vorbitori de engleză]] din clasa a doua. A constatat o mărime a efectului de .38 la cuvintele predate și efecte nesemnificative la vocabularul standardizat și la [[reading-education|comprehensiunea lecturii]] ([[li-zhou-ai-tools-primary-english-scoping-review-2026|Li și Zhou, 2026]]).

- **O platformă personalizată de fracții nu a depășit predarea obișnuită.** Pe parcursul a cinci zile, grupul cu predare obișnuită a obținut câștiguri semnificativ mai mari în comprehensiunea fracțiilor decât grupul Mathbot. Eșantionul final a fost de 22 de elevi după atriție și eliminarea valorilor aberante, iar grupul de comparație era cu o clasă sub grupul de intervenție ([[ai-powered-personalized-learning-elementary-fractions-2026|Holman, 2024]]).

- **Efectele cumulate ale tutoratului sunt mici și fragile.** O meta-analiză a 18 experimente și 11 [[intelligent-tutoring|sisteme de tutorat inteligent]] din școlile K-12 din SUA a constatat g = 0.271. Efectele s-au menținut la g = 0.266 în primar, au scăzut la g = 0.146 în studiile care includeau școli rurale și au coborât la un g = 0.110 nesemnificativ după șase luni ([[leite-its-k12-meta-analysis-2025|Leite et al., 2025]]).

Efectul mediu este pozitiv, mic și sensibil la context, durată și rezultatul ales.

## Tutorat și practică adaptivă

- **Adaptivitatea singură nu a adus nimic.** Un experiment pe teren a oferit 132 de elevi din clasa a doua câte 30 de minute pe una dintre două versiuni ale aceluiași tutor de matematică, identice în conținut, interfață, feedback și indicii. Doar selecția sarcinilor diferea. Scorurile la posttest nu au diferit, F(1, 124) = 0.32, p = .574, și nici efortul sau plăcerea raportate ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner și Schmalfeldt, 2026]]).

- **Formarea, iar nu sistemul, a produs câștigul.** În 19 clase din școli publice braziliene, elevii predați de profesori formați au depășit grupurile de control atât în condiția de formare (15.15 puncte), cât și în condiția formare plus sistem (12.31). Adăugarea sistemului nu a produs niciun câștig suplimentar, −4.33, IC 95% [−17.29, 7.23], iar profesorii au spus că fotografierea lucrărilor și corectarea erorilor de recunoaștere au adăugat timp ([[rodrigues-aied-unplugged-numeracy-2026|Rodrigues et al., 2026]]).

- **Doza a urmat creșterea în citit, iar doza a fost o decizie a profesorului.** Într-o școală charter, elevii din clasele întâi și a doua au fost împărțiți după minutele înregistrate în grupuri cu doză mare, mică și zero. Doza mare a depășit doza mică la g = 0.56; doza mare față de niciuna a ajuns la g = 0.65, dar p = .026, în afara pragului corectat de .025. Elevii sub percentila a 25-a au arătat g = 0.89 ([[burns-ai-tutor-reading-growth-2026|Burns și Morton, 2026]]).

Sistemul nu este niciodată întregul tratament. Un profesor decide cine îl folosește, cât timp și ce se întâmplă atunci când eșuează.

## Citit, scris și feedback

- **Feedbackul a îmbunătățit scrierea atunci când profesorii l-au discutat.** eRevise a oferit elevilor din clasele a cincea și a șasea [[ai-feedback-quality|feedback automat]] privind utilizarea dovezilor în scrierea argumentativă. În 34 de profesori și 609 elevi din opt parohii din Louisiana, scorurile pe trăsături s-au îmbunătățit doar din feedback, iar clasele în care profesorii au răspuns substanțial s-au îmbunătățit mai mult. Explicațiile conceptuale ale utilizării dovezilor au crescut de la 18.1% la 41.9% ([[correnti-erevise-validity-argument-formative-assessment-2026|Correnti et al., 2026]]).

- **Feedbackul adaptiv a depășit îndrumarea generică bine construită.** Într-un experiment prereregistrat în interiorul subiecților, 155 de elevi germani din clasele a cincea și a șasea au revizuit șase planuri scurte, trei cu feedback LLM pe propriul text și trei cu îndrumare scrisă de experți, egalată după structură, ton și lungime. Calitatea mediană a planurilor a crescut de la 2 la 3 sub îndrumarea generică și de la 2 la 5 sub feedbackul adaptiv ([[ai-feedback-adaptivity-children-plans-2026|Sukjaitham et al., 2026]]).

- **Un program de scriere cu [[generative-ai|GenAI]] de nouă săptămâni a mișcat afectul, nu profunzimea.** Cu 301 elevi din clasele 5 și 6 din estul Chinei repartizați pe clase, programul a ridicat sinele ideal al scrierii în limba a doua și reziliența academică și a îmbunătățit utilizarea limbii. Nu a mișcat [[mindset|mentalitatea de creștere]], implicarea cognitivă sau metacognitivă, nici organizarea, iar efectele au fost mici: η² parțial de .030 pentru [[motivation|motivație]] și .014 pentru utilizarea limbii ([[genai-writing-program-primary-l2-motivation-engagement|Lu et al., 2026]]).

- **Screeningul scrierii prin comparații între modele a depășit notarea cu rubrică la scară.** Șapte LLM-uri au judecat în perechi scrierea informativă din clasele a 3-a până la a 6-a, iar nu față de scoruri absolute de rubrică; scorurile au convergit cu evaluările cercetătorilor (r = .59–.73), media scorurilor din trei valuri a clasificat competența la ELA cu AUC = .82–.86, iar modelele mai costisitoare au adăugat puțină validitate ([[llm-comparative-judgment-writing-screening-2026|Mercer și Reed, 2026]]).

Feedbackul contingent pe încercarea proprie a copilului face o muncă pe care îndrumarea generică nu o poate face, iar câștigul crește atunci când un adult preia ceea ce feedbackul a scos la suprafață.

## Alfabetizarea în IA și utilizarea chatboturilor de către copii

- **Copiii au încredere repede într-un chatbot bine comportat.** Șaizeci și trei de copii între 6 și 14 ani au folosit un chatbot limitat la un subiect într-o școală publică din SUA. Cincizeci și doi la sută aveau în general încredere în răspunsurile lui, 35% aveau încredere ca într-un profesor sau un prieten, iar aproximativ o treime i s-ar fi destăinuit. Copiii au testat credibilitatea cu întrebări la care știau deja răspunsul ([[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed și Martin, 2025]]).

- **Cunoașterea despre IA crește cu vârsta; judecata privind siguranța, nu.** Între 71 de copii de 10 până la 16 ani, cunoașterea fundamentală despre IA a crescut cu vârsta, β = 0.17. Evaluările privind cât de importantă este siguranța IA (M = 2.51) și cât de sigură este IA acum (M = 2.77) s-au grupat în jurul mijlocului unei scale de patru puncte, fără efect al vârstei. Un copil de 12 ani raționa că „dacă sunt prieteni buni, nu spionează atât de mult” ([[children-ai-safety-misconceptions-2026|Leisten et al., 2026]]).

- **Predarea despre IA produce câștiguri măsurate mari.** O meta-analiză a 16 studii care predau IA însăși a cumulat 57 de mărimi ale efectului de la 3,837 elevi din K-12 la g = 0.892, cu heterogenitate la I² = 94.68%. Toate efectele ei au fost pozitive, iar o ajustare pentru rezultatele nule lipsă a lăsat estimarea cumulată semnificativă ([[yu-k12-ai-education-ai-literacy-meta-analysis-2026|Yu et al., 2026]]).

- **Există o scală validată de autoevaluare pentru anii superiori ai primarului.** Chestionarul de [[self-assessment|autoevaluare]] a alfabetizării în IA, cu 15 itemi, acoperă învățarea despre IA, modul în care funcționează IA și viața cu IA pentru clasele a 4-a până la a 6-a, cu CFI = .994 și alfa = .934. Autorii săi declară că măsoară competența percepută, iar nu demonstrată ([[ai-literacy-self-assessment-questionnaire-primary-2025|Thianwan și Srikoon, 2025]]).

Alfabetizarea în IA nu este aici un singur [[curriculum-design|curriculum]] simplificat. Un cadru pentru un copil de nouă ani și unul pentru un tânăr de șaptesprezece ani diferă ca natură: învățăcelul mai mic are nevoie de povești, [[metaphors-and-analogies|analogie]] și de a construi, în timp ce cel mai mare poate critica un sistem și justifica o decizie.

Anii primari poartă cele mai puține dovezi dintre toate segmentele: cinci din 118 studii revizuite acoperă de la educația timpurie până la primarul inferior, față de douăzeci și șapte în primarul superior, iar niciunul dintre cele nouă instrumente validate nu înregistrează procesul de lucru cu IA ([[guo-ai-literacy-developmental-paces-2026|Guo et al., 2026]]).

Vârsta schimbă ce obține un copil din aceeași conversație: cincisprezece copii de șase și șapte ani, cărora li s-a dat o sarcină identică de cinci minute cu ChatGPT, au produs o divergență creativă mai mică decât șaisprezece adulți, iar rețelele lor de control și de saliență s-au angajat mai slab ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus et al., 2026]]).

## Ce conține alfabetizarea în IA și ce măsoară studiile

O revizuire din 2025 a 25 de studii empirice din primar completează conținutul acelei afirmații: constructul pe care îl cartografiază are patru fire, iar acestea sunt predate în proporții foarte inegale. [[yim-ai-literacy-primary-schools-review-2025|Yim și Su (2025)]] au găsit alfabetizare digitală pentru interacțiunea cu IA în 19 din cele 25 de studii, gândire computațională în 10, etica IA în 10 și alfabetizare critică în date doar în 5.

O unitate de programare atinge prin urmare o singură faptă din patru. Fapta care i-ar permite unui copil de nouă ani să vadă cum datele de antrenare modelează ce spune un clasificator este exact cea pe care literatura o ocolește în cea mai mare parte. Yim și Su citesc tiparul ca o încadrare tehnică ce împinge implicațiile societale într-un rol secundar.

Un design care atinge mai multe fire deodată este posibil. Copiii între opt și doisprezece ani au construit un joc de tip escape despre dezinformare, folosind IA pentru a schița propuneri și plasând un chatbot nesigur în joc, iar alfabetizarea medie în IA a crescut cu aproximativ 0.6 puncte pe o scală de cinci puncte, toate cele cinci domenii DigComp îmbunătățindu-se ([[karampa-students-game-designers-ai-literacy-2026|Karampa et al., 2026]]).

Predarea urmează o logică construcționistă, dar cu agenți, iar nu cu hârtie. Agenții au apărut în 15 din 25 de studii, dispozitivele orientate spre software în 8, iar activitățile fără calculator în 3; Teachable Machine, Jibo, Cozmo și Alexa le-au permis copiilor să antreneze un model fără a scrie cod. Dintre cele 16 studii care numesc un cadru, 8 au folosit construcționismul sau constructivismul, iar 6 modelul ARCS. Recenzenții contestă secvența obișnuită care predă programarea bazată pe reguli înainte de învățarea bazată pe date, întrucât învățarea automată îi cere copilului să curate exemple, iar nu să scrie reguli.

Ce contează drept dovadă este mai subțire decât ce se predă. Sondajele au apărut în 19 din 25 de studii, adesea ca itemi unici despre disponibilitate sau intenție, și doar 15 din 25 au raportat vreun rezultat de învățare. Interviurile (11) și [[rubrics|rubricile]] pentru artefacte (8) au fost locul unde înțelegerea conceptuală s-a arătat. Aceasta este baza de sub scala validată de [[self-assessment|autoevaluare]] de mai sus: un instrument solid pentru competența percepută, într-o literatură care testează rareori competența demonstrată.

Receptarea și învățarea cer, de asemenea, întrebări diferite. În Taiwan, [[age-tiered-ai-literacy-guidebooks-2026|Wang, Chuang și Wu]] au constatat că elevii de 9–12 ani au evaluat mai favorabil un ghid de alfabetizare în IA pentru primar decât au evaluat elevii mai mari o altă ediție, după aproximativ 30 de minute de utilizare. Vârsta, ediția și îndrumarea profesorului au variat împreună. O școală poate folosi acele evaluări pentru a alege activități de pilotat, apoi poate verifica ce pot face copiii în mod independent.

O hartă sistematică a cercetării din științele elementare ajunge la aceeași problemă dintr-un alt corpus. În 103 publicații indexate în Scopus, din 2023 până la începutul lui 2026, [[barokah-ai-elementary-science-review-2026|Barokah, Hermita și Putra (2026)]] au constatat că rezultatele se lărgesc în teritoriu afectiv și reglator, în timp ce rezultatele epistemice au rămas subțiri. Puține studii au întrebat dacă copiii pot separa observația de inferență sau pot judeca limitele unei afirmații generate de IA. Avertismentul lor privind evaluarea este specific acestui segment: sarcinile de performanță din primarul superior produc explicații parțiale, desene și gesturi, iar un evaluator care marchează ca greșit un răspuns productiv din punct de vedere dezvoltativ elimină valoarea formativă. Contribuitorii ambelor literaturi se concentrează în China, Statele Unite și Hong Kong, iar revizuirea din primar adaugă un decalaj de gen, băieții raportând mai multă încredere și disponibilitate (Dai et al., 2020, după cum este raportat în Yim și Su).

## Decizii de proiectare care contează la acest nivel

Ideile de elevi simulate sunt un ajutor de planificare cu un bias cunoscut: în 49 de lecții de științe, ideile generate de LLM au depășit sfera de cunoștințe și nivelul de lectură al clasei țintă mai des în lecțiile din primar și gimnaziu, iar un prompt explicit privind nivelul clasei a reparat majoritatea modelelor ([[llm-simulating-student-scientific-thinking-2026|Nguyen și Cao, 2026]]).

- **Implementați la nivel de clasă, nu de dispozitiv.** Un ecran comun, cu un profesor care tastează prompturi, ține rezultatul sub revizuirea adultului, iar un flux de lucru mediat de profesor poate ajunge la elevii care nu ating niciodată instrumentul. Designul brazilian fără calculator este cazul cel mai clar: hârtie și pix pentru copii, o cameră și un server pentru profesor.

- **Socotiți munca de verificare.** Profesorii din trialul de calcul au prețuit listele de exerciții gata făcute, dar au indicat fotografierea, așteptarea și corectarea erorilor de recunoaștere drept cost. Volumul de muncă a fost asociat negativ cu câștigurile, cel mai clar pentru cerința mentală, −2.569.

- **Păstrați momentul comportamental în proprietatea adultului.** În 923 de dialoguri fundamentate pe cazuri, extrase din literatura de educație specială, cel mai puternic dintre 11 tutori a întâlnit o intervenție documentată în doar 43.3% dintre planurile pe termen lung, recurgând la reasigurare acolo unde cazul prescria verificarea muncii mai întâi ([[tutor-case-bench-challenging-behaviors-2026|Park et al., 2026]]).

- **Formați înainte de a extinde.** Doar 19.2% dintre cei 302 profesori din primar turci chestionați aveau vreo formare în IA, iar formarea și frecvența utilizării au fost variabilele cel mai constant asociate cu percepții favorabile. Disponibilitatea (M = 3.98) a devansat net experiența (M = 3.00) ([[cigerci-primary-teachers-perceptions-ai-mathematics-2026|Ciğerci și Uygun, 2026]]).

- **Un observator IA este input pentru judecata profesională, nu o evaluare.** În 12 videoclipuri din clase primare notate pe cadrul TEACH Primary, opt endpointuri LLM au dezacordat cu experții certificați dincolo de 55% acord exact, rulările repetate au variat larg, iar modelele de încredere au fost adesea cele mai puțin exacte — pentru că au creditat indicii verbale explicite în detrimentul [[self-regulated-learning|autoreglării]] susținute a elevului ([[melo-llm-classroom-observation-teach-2026|Melo et al., 2026]]).

- **Protejați granița dintre cunoașterea personală și cea comună.** Planurile de lecție generate pot arăta ca o practică validată colectiv, fără a purta vreo garanție comunitară. Riscul cade cel mai greu asupra novicilor, ale căror cunoștințe de conținut [[pedagogy|pedagogic]] sunt încă în formare ([[webb-pck-genai-2026|Webb et al., 2026]]).

- **Decideți unde trăiesc datele înainte de a alege modelul.** Un [[llm|model de limbaj]] mic, găzduit de școală, de la 1B la 13B parametri, accesibil doar în rețeaua școlii, cu traficul de ieșire interzis, schimbă profunzimea raționamentului pentru confidențialitate arhitecturală. Testul este dacă liderii pot explica și controla ce se întâmplă cu datele copiilor ([[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar și Iqbal, 2026]]).

- **Tratați competențele, nu accesul, drept pârghia de [[equity-in-ai-education|echitate]].** Între 4,497 elevi din clasa a 6-a din Țările de Jos, alfabetizarea digitală, iar nu intensitatea utilizării IA, a mediat legătura dintre mediu și [[learning-gains|rezultate]] ([[ai-divide-ses-personality-primary-education-2026|Wang et al., 2026]]).
- Opt profesori din primar din Coreea de Sud, cu puțină pregătire în informatică, s-au întâlnit o dată la două săptămâni timp de șase luni și au trecut de la selectarea instrumentelor la construirea propriilor generatoare de teste, aplicații de colectare de date și parteneri de conversație ([[noh-curators-creators-vibe-coding-cop-2026|Noh, 2026]]). Ei au descris formarea punctuală în tehnologie ca pe ceva la care nu s-au mai întors, iar schimbarea a fost pusă pe seama micilor experiențe reușite și a unui loc stabil unde să aducă munca neterminată.

**Promptarea este decalajul de alfabetizare care apare primul.** Copiii între șapte și doisprezece ani dintr-un atelier online de cinci zile au antrenat modele în Teachable Machine, au creat materiale media cu instrumente generative și au discutat implicațiile sociale ale IA, iar dificultatea recurentă a fost specificarea: nu puteau spune ce voiau suficient de precis pentru ca un instrument să acționeze ([[famaye-children-ai-literacy-online-workshop-2026|Famaye, Abimbade și Adisa, 2026]]). Autorii citesc această dificultate ca substanța alfabetizării în IA la această vârstă, iar nu ca o problemă de utilizabilitate. Sesiunile lor despre bias nu au produs nicio constatare privind biasul, ceea ce merită știut înainte de a cita atelierul pentru una.

## Conexiuni

Învățământul primar se află în interiorul [[k-12|K-12]] și moștenește problemele sale de [[educational-policy-ai|politică]] și de capacitate a profesorilor, însă constrângerile dezvoltării îi sunt proprii. Literatura adiacentă despre [[early-childhood-elementary-ai-education|educația timpurie]] acoperă preșcolarul și primii ani de școală, unde domină jocul și [[scaffolding|sprijinul de tip schelă]] oferit de adult. [[secondary-education|Învățământul secundar]] preia la aproximativ unsprezece ani, unde departamentele de disciplină și [[summative-assessment|examenele]] înlocuiesc sala de clasă cu un singur profesor.

## Implicații pentru practică

**Pentru profesori**

- Stabiliți mai întâi obiectivul de limbă sau de matematică, apoi alegeți funcția instrumentului. Sprijinul IA a funcționat atunci când a intrat într-o sarcină, iar nu când a înlocuit una.
- Rulați practica adaptivă ca stație scurtă și înregistrată și verificați minutele pe copil, nu adoptarea pe clasă.
- Întrebați copiii ce este un chatbot și cine poate vedea ce tastează înainte de a-i lăsa să folosească unul.

**Pentru liderii școlari**

- Estimați costul celui de-al doilea și al treilea an al oricărei decizii de găzduire locală: actualizări, copii de siguranță și tehnicianul care le deține.
- Numiți un revizor pentru fiecare plan sau set de comentarii schițat cu IA care circulă și programați timpul de revizuire.
- Judecați un instrument de citit sau de matematică pe măsuri standardizate și proximale împreună.

**Pentru cercetători**

- Raportați doza, banda de clase și sprijinul de implementare alături de mărimile efectului; majoritatea studiilor din primar omit una dintre cele trei.
- Separați instrumentul de fluxul de lucru al adultului în design; efectele formării și cele ale sistemului au fost indistinguibile în trialul care le-a testat pe amândouă.
- Măsurați procesul, nu doar scorurile de posttest. Jurnalele de întrebări, înregistrările revizuirilor și rubricile de dialog surprind ce nu pot scalele de autoevaluare.

## Idei greșite frecvente

- **„Adaptiv înseamnă mai bun.”** Adaptivitatea numește un mecanism, nu un rezultat: tutorul din clasa a doua care ajusta dificultatea sarcinilor a lăsat scorurile de posttest indistinctibile statistic de secvența fixă, F(1, 124) = 0.32, p = .574.

- **„Un câștig la itemii pe care i-a predat programul dovedește învățare.”** În trialul de engleză din primar, avantajul a apărut la cuvintele acoperite de intervenție și a dispărut la vocabularul standardizat și la comprehensiunea lecturii.

- **„Copiii întâmpină chatboturile cu un scepticism sănătos.”** Încrederea s-a format repede în studiul de mai sus: o majoritate a acceptat răspunsurile sistemului, iar peste o treime l-au tratat ca pe un profesor sau un prieten.

- **„Copiii mici primesc o versiune mai ușoară a aceleiași programe de alfabetizare în IA.”** Ce se schimbă între benzi este felul sarcinii, nu dificultatea ei: povești și construcție devreme, critică și responsabilizare mai târziu.
