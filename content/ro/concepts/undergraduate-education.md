---
title: "Învățământul de licență"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/undergraduate-education"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
type: concept
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
assessment: [formative-assessment, assessment, learning-gains]
technology: [generative-ai, conversational-ai, intelligent-tutoring, llm]
level: [undergraduate, higher ed]
confidence: medium
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [scaffolding, help-seeking, feedback-literacy, self-regulated-learning, desirable-difficulties, process-oriented-assessment, self-report-measures, ai-detection, learning-analytics, student-support-and-success, equity-in-ai-education, writing-education, stem-education]
connected_articles: [guardrails-ai-teaching-assistants-programming-2026, genai-use-changing-institutional-policy-physics-2026, caeai-chatgpt-interdisciplinary-stem-nonstem-2026, li-who-benefits-llms-prompt-engineering-equity-2026, llm-math-homework-offloading-traces-2026, patrick-ai-higher-order-thinking-systematic-review-2025, genai-reliance-human-agency-collaborative-learning-2026, genai-cognitive-offloading-learner-agency-review-2026, ai-enabled-course-development-first-year-adjustment-2026, thulin-chatbot-mental-health-students-2026, torres-peralta-perceived-learning-engagement-homework-2026, kumar-chatgpt-academic-assignments-2025, zaripova-genai-self-regulation-neuroai-competence-2026]
---
*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Sinteză:** Învățământul de licență este locul unde IA întâlnește cele mai mari clase și cea mai standardizată [[assessment|evaluare]]: cursuri introductive obligatorii din primul și al doilea an, în care un instructor predă câteva sute de studenți după o [[rubrics|grilă]] comună. Experimentele de la acest nivel se separă după design, nu după model. Un tutor construit pornind de la propria pedagogie a cursului a depășit [[active-learning|învățarea activă]] din clasă, în timp ce un asistent de curs bine fundamentat, implementat fără integrare instructivă, a scăzut notele și participarea. Cele mai puternice dovezi privesc [[feedback|feedbackul]] la scară, [[help-seeking|comportamentele de căutare a ajutorului]] ca [[scaffolding|schele]], materialul de studiu verificat și intervențiile care mișcă termenele administrative; cele mai slabe privesc afirmațiile că un asistent general ridică ceea ce studenții pot face fără ajutor.

## Întrebări de reflecție

- Dacă un tutor ridică notele la teme cu două puncte și jumătate, dar examenul nu se mișcă, ce a cumpărat cursul?
- Notele au scăzut într-un curs în care șase studenți din șapte nu au deschis niciodată [[conversational-ai|chatbotul]]. Ce a schimbat doar disponibilitatea?
- Ce este mai defendabil într-un curs cu 600 de studenți: detectarea lucrărilor scrise de IA sau schimbarea a ceea ce trebuie să conțină lucrarea?
- Ce poate presupune un curs din primul an despre obiceiurile de utilizare a IA pe care studenții le-au format în liceu?
- Când unitatea de proiectare este o cohortă de 900, nu un singur învățăcel, care afirmații despre [[personalized-learning|personalizare]] supraviețuiesc?

## Introducere

Studiile de licență constau în cursuri de bachelor: prelegeri, seminare, laboratoare și cursuri de serviciu, evaluate continuu și însumate într-o diplomă. Studenții sunt adulți care își aleg singuri timpul de studiu, predați în cohorte mult mai mari decât orice clasă școlară. Nu sunt încă cercetători și niciun îndrumător nu este responsabil de formarea judecății lor, ceea ce separă acest nivel de studiile universitare avansate.

Scara este constrângerea definitorie. Un curs introductiv de [[physics-education|fizică]], economie sau [[cs-education|programare]] poate înrola câteva sute până la câteva mii de studenți, deservit de asistenți care notează fiecare zeci de eseuri sau demonstrații. Volumul feedbackului, disponibilitatea ajutorului și costul de a observa un student în dificultate sunt problemele recurente de proiectare. Întrebarea care decide dacă IA a ajutat nu este dacă sistemul a produs un răspuns, ci ce au făcut studenții în continuare când acesta l-a produs.

## Ce măsoară dovezile de la acest nivel

Experimentele la nivel de licență sunt ușor de numărat și greu de comparat. Rezultatul este de obicei o notă la curs, un test scris de instructor sau o grilă aplicată unui singur artefact.

- **Efectul agregat este pozitiv și depinde de durată.** Treizeci și cinci de studii experimentale și cvasiexperimentale, acoperind 175 de mărimi ale efectului, au produs g = 0.53 pentru studenții de licență și g = 0.46 pentru [[learning-gains|performanța academică]] ([[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026]]). Efectul academic a scăzut de la g = 5.07 pentru intervenții de patru săptămâni sau mai puțin la g = 0.01 dincolo de douăsprezece săptămâni, cu o eterogenitate de peste 96%.

- **[[educational-measurement|Măsurarea]] întârziată este excepția.** Un test surpriză la 45 de zile după un curs de afaceri cu 120 de studenți este una dintre puținele măsuri de retenție de aici: studenții asistați de IA au obținut 57.5% față de 68.5%, d = 0.68, după ce au studiat 3.2 ore față de 5.8 ([[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025]]).

- **Artefactul notat este unitatea obișnuită de dovezi.** Aceasta contează pentru [[assessment-validity|validitatea evaluării]]: un eseu notat cu grilă sau un set de teste trecut poate progresa în timp ce capacitatea pe care cursul există ca să o construiască nu progresează.

## Tutorat și ajutor la efective mari

Cel mai mare rezultat pozitiv provine dintr-un tutor construit pe baza propriei pedagogii a cursului, nu dintr-un asistent general.

- **Un tutor proiectat a depășit învățarea activă proprie a cursului.** În Physical Sciences 2 de la Harvard, 194 de studenți au parcurs aceleași două lecții de două ori, o dată în clasă și o dată cu un tutor personalizat. Mediana post-test a fost 4.5 față de 3.5, timpul pe sarcină 49 de minute față de aproximativ 60, iar efectul modelat 0.63 ([[kestin-ai-tutoring-outperforms-active-learning-rct-2025]]). Tutorul codifica șapte practici instrucționale și folosea soluții scrise de instructor.

- **Aceeași tehnologie fără integrare instructivă a pierdut teren.** Un asistent GPT-4o fundamentat pe curs a ajuns la 2,379 studenți, la 30 de [[teacher-role|instructori]]. În secțiunile aceluiași curs, notele finale au scăzut cu 4.12 puncte (0.37 SD), iar participările înregistrate au scăzut cu aproximativ 0.90 SD; 15% dintre studenți l-au folosit, pentru aproximativ patru sesiuni ([[liu-course-integrated-ai-tutoring-rct-2026]]). Studenții de prima generație au pierdut 0.50 SD, față de 0.22 pentru colegii lor.

- **Un chatbot personalizat bazat pe recuperare poate să nu producă nimic.** Într-un curs de marketing cu 454 de studenți, randomizat în interiorul secțiunilor, nu a apărut niciun efect de grup × timp asupra interesului, [[self-efficacy|autoeficacității]], angajamentului sau scorului la test. Studenții s-au conectat de 0.89 ori pe săptămână și au evaluat plăcerea la 80/100 ([[thoeni-ai-chatbots-higher-education-expectations-evidence-2026]]).

- **Designul interacțiunii mișcă rezultatele mai mult decât alegerea modelului.** HelpCoach a intervenit doar la întrebările vagi: 57.3% dintre primele schițe puneau o întrebare specifică, față de 40.5%, iar retenția o săptămână mai târziu a fost 1.9 față de 0.3 din 6 ([[helpcoach-ai-help-seeking-scaffolding-2026]]).

## Decalajul dintre scor și învățare

Patru designuri separă scorul la sarcina asistată de ceea ce studenții puteau face fără ajutor, și toate sunt de acord asupra direcției.

- **CS1: scorurile la exerciții au crescut, cunoștințele conceptuale nu.** Într-un curs Java cu 275 de studenți, utilizatorii de [[generative-ai|ChatGPT]] au obținut 71.84% la exercițiu, față de 29.85% pentru studenții care foloseau resurse web obișnuite, în timp ce câștigurile de cunoștințe pre-post au fost de 0.71, 0.85 și 0.83 puncte, fără interacțiune timp × grup ([[bassner-performance-learning-dissociation-ai-programming-2026]]).

- **Curs de demonstrații: câștigurile la teme nu au ajuns la examen.** La Carnegie Mellon, 153 de studenți care au primit un chatbot și o interfață de feedback pentru demonstrații au obținut cu 2.56 puncte mai mult la teme. Examenul următor, susținut fără IA, nu a arătat nicio diferență semnificativă, iar fiecare 100 de mesaje suplimentare adresate chatbotului au fost asociate cu 3.02 puncte mai puțin la examenul următor ([[ai-proof-learning-cognitive-offloading-2026]]).

- **Feedback: revizuiri mai bune, post-test neschimbat.** Într-un curs de economie cu 354 de studenți, feedbackul mediat de IA a îmbunătățit calitatea revizuirii la d = 0.50 pe 1,366 de eseuri, iar post-testul orb a fost 0.59 față de 0.56 ([[lu-ai-mediated-feedback-feedbackwriter-rct-2026]]).

- **Tiparul de utilizare a decis dacă câștigul a supraviețuit eliminării.** Un chatbot standard a ridicat scorurile la testele fără ajutor cu 6.7 puncte (0.27 SD) în rândul a 211 studenți de la Middlebury, și efectul a persistat. Cei 32% care l-au folosit pentru a automatiza munca au câștigat 0.54 SD la eseuri cât timp acesta a fost disponibil și 0.02 SD după ce a dispărut ([[contractor-learning-impact-generative-ai-2026]]).

Mecanismul invocat de obicei este [[cognitive-offloading|descărcarea cognitivă]]: instrumentul îndeplinește procesul pe care sarcina fusese proiectată să îl provoace. Ceea ce urmează este o ordonare, nu o interdicție — o încercare mai întâi, ajutorul al doilea și o judecată notată fără instrument.

## Ce raportează studenții despre ei înșiși

Sondajele de la acest nivel îi întreabă pe studenți ce au câștigat, iar răspunsurile lor se potrivesc slab cu ceea ce spun că au făcut. [[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta et al. (2026)]] au sondat 1,477 de respondenți din Sonora, Mexic, inclusiv 765 de studenți universitari. Indicele lor de angajament se sprijină pe trei comportamente raportate — citirea, modificarea și adăugarea propriilor idei — și abia s-a mișcat împreună cu o singură autoevaluare a învățării pe o scală de la 0 la 10, la o corelație agregată de 0.052. Studenții universitari au folosit ChatGPT mai mult decât elevii de liceu și și-au evaluat învățarea doar puțin mai sus. Autorii citesc rezultatul ca pe un avertisment privind [[assessment-validity|validitatea evaluării]], nu ca pe o sentință despre învățare, întrucât nu a fost măsurat niciun rezultat.

Acolo unde și predictorii sunt autoevaluați, un model descrie o stare de spirit mai mult decât un mecanism. [[kumar-chatgpt-academic-assignments-2025|Kumar et al. (2025)]] au modelat căile către performanța autoevaluată la teme pentru 304 studenți din două universități din Karnataka. Alfabetizarea digitală a atins β = 0.393, iar utilitatea percepută β = 0.259, în timp ce conștiința etică nu a prezis performanța (β = −0.006, p = .924). Performanța, alfabetizarea și etica au fost toate autoevaluate, astfel încât cea mai puternică cale spune că studenții care se consideră alfabetizați digital își evaluează și munca mai sus. Nulul privind etica rămâne rezultatul util: autorii îl citesc ca pe o etică ce modelează conduita, nu notele, și recomandă evaluarea directă a dezvăluirii și a citării.

Comparația pe niveluri face partea de licență să pară inegală, nu uniform scăzută. [[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova et al. (2026)]] au comparat 381 de studenți ai unei universități tehnice din Uzbekistan pe un subeșantion echilibrat de 302. Studenții de licență au avut în medie 3.527 la scala de etică, față de 4.627 pentru studenții de masterat, cu d = 1.47 pentru etică și autonomie academică. Încărcarea cognitivă percepută nu a diferit după nivel (p = .296). Distribuțiile poartă argumentul de proiectare: abaterile standard ale studenților de masterat la etică și autoreglare au fost de aproximativ o treime din valorile celor de licență, în timp ce studenții de licență au atins minimul scalei. O cohortă din primul an reunește, prin urmare, studenți care evaluează critic rezultatele alături de studenți care raportează aproape nimic din această dispoziție.

Citite împreună, sondajele arată ce poate și ce nu poate stabili [[self-report-measures|autoevaluarea]]. Ele stabilesc distribuția și autoconceptul — cât de răsfirată este o cohortă, cum se evaluează studenții —, nu învățarea. Dovezile de performanță de mai sus sunt ceea ce le separă, de la testul de retenție de 57.5% față de 68.5% până la câștigul de 0.54 SD care a dispărut la eliminarea chatbotului. Câștigurile autoevaluate și predictorii autoevaluați cer, prin urmare, aceeași prudență în direcții opuse. Un câștig măsurat prin autoevaluare poate fi competență sau încredere, iar un predictor măsurat la fel poate urmări rezultatul pentru că un singur instrument le-a produs pe amândouă. Testul este dacă un design schimbă ceva ce face un student: o schiță revizuită, o sursă verificată, o utilizare dezvăluită.

## Scriere, feedback și integritate

Scrierea este locul unde utilizarea IA este cea mai vizibilă și contractul de evaluare cel mai slab, pentru că o lucrare fluentă nu poartă nicio urmă a procesului din spatele ei.

- **[[ai-feedback-quality|Feedbackul cu IA]] i-a egalat pe instructori la eseu și a pierdut la relație.** La 312 studenți din primul an care urmează cursuri de scriere, calitatea eseului revizuit a crescut cu d = 0.60 la feedbackul cu IA și cu d = 0.59 la feedbackul instructorului, echivalent în interiorul unei marje prestabilite. [[motivation|Motivația intrinsecă]] a fost 4.90 față de 5.16, o diferență de d = 0.31 mediată de relația percepută ([[liu-ai-generated-teacher-feedback-writing-motivation-rct-2026]]).

- **Cerințele de proces au ridicat adoptarea și au lăsat calitatea intactă.** Într-un curs de informatică din primul an cu aproximativ 570 de studenți, adoptarea voluntară s-a menținut aproape de două treimi până când un flux „schiță înainte de IA”, cu o [[reflection|reflecție]] notată și un formular de dezvăluire, a ridicat-o la 93%. Utilizarea IA nu a prezis calitatea eseului după controlarea scrierii anterioare ([[shakil-scaffolding-genai-ethical-essay-2026]]).

- **Rezultatul detectorului funcționează ca triaj, nu ca judecată.** Argus a punctat șase ediții ale unui curs CS2 de la Purdue: scorul H mediu 1.1 în 2020, față de 11.9 în 2026, iar 45.7% din 584 de studenți au fost semnalați după revizuirea manuală. Studenții semnalați au avut în medie 61.9% la examenele supravegheate, față de 73.5%, la o mediană de 1.5 minute de revizuire a personalului pe student ([[argus-academic-integrity-genai-2026]]).

- **Eroarea detectorului descalifică adjudecarea.** Șapte detectoare aplicate pe 91 de eseuri TOEFL scrise de vorbitori non-nativi de engleză au avut în medie o rată de fals pozitive de 61.22%, iar 97% au fost semnalate de cel puțin unul ([[ragab-ai-integrity-verification-model-2026]]). Ceea ce urmează este evaluarea supravegheată a competenței în punctele de progresie, mutând povara pe politica de [[academic-integrity|integritate academică]], nu pe software.

## Primul an: tranziție, consiliere și sprijin

Studenții din primul an sosesc cu obiceiuri formate în școală și cu puțină legitimitate să pună la îndoială un răspuns plauzibil. Instrumentele adresate lor fac în mare parte muncă administrativă.

- **Obiceiurile sosesc înaintea scepticismului.** La 1,598 studenți cu vârste între 12 și 25 de ani, utilizarea raportată a crescut de la 1.24 la 1.77 pe o scală de la 0 la 4 între 12 și 17 ani, în timp ce fiabilitatea judecată nu s-a mișcat. La universitate, utilizarea s-a aplatizat și s-a deplasat spre traducere; prudența puternică în sarcinile de cercetare a ajuns la 23.3% în anul al patrulea, față de 10.1% în primul ([[cuenca-rodriguez-genai-use-caution-trajectories-2026]]).

- **Materialul verificat i-a ajutat pe studenții care aveau nevoie.** Într-un curs de economie din primul an, 170 de studenți cu acces la podcasturi și ghiduri de studiu generate de IA și verificate de asistenți au obținut cu 2.34 puncte mai mult la un examen de 50 de puncte. Trei sferturi din acest câștig s-au situat în quintila inferioară, ponderea celor sub 60% a scăzut cu 24.7 puncte, iar verificarea a costat 1.8 minute de timp al personalului pe student ([[verified-study-materials-learning-gains-2026]]).

- **Intervențiile de consiliere mișcă termenele, nu notele.** Un chatbot text în două [[online-teaching-and-learning|cursuri online]] mari a ridicat cu 4 puncte ponderea celor cu nota A sau B și cu 2 prezența la tutorat, la 2,483 studenți ([[chatbot-outreach-course-performance-2026]]). La 8,708 studenți pe opt semestre, un serviciu similar a mișcat înscrierea cu 34 de puncte și a lăsat media și persistența neschimbate ([[mata-sustaining-ai-enabled-student-support-2026]]).

- **Modelele de alertă timpurie aparțin consilierii, nu disciplinei.** Urmele LMS din primele opt săptămâni ale 52 de studenți la programare au prezis evenimentele ulterioare de risc la examen cu AUC 0.763; autoarea încadrează scorul ca pe un semnal pentru sprijin ([[akcapinar-ai-cheating-risk-lms-prediction-2026]]).

## Conexiuni

Licența se situează între două niveluri studiate cu metode diferite. [[secondary-education]] presupune frecvență obligatorie, un adult care mediază instrumentul și clasa ca unitate de implementare. Predarea la licență presupune învățăcei care își stabilesc singuri orele și tratează cursul ca unitate. [[higher-ed]] este cadrul mai larg — [[governance]], [[educational-development|dezvoltarea corpului didactic]], achiziții și [[professions-education|programe profesionale]] —, iar acolo se situează cea mai mare parte a dovezilor despre acuratețea notării și [[educational-policy-ai|politica instituțională]]. [[graduate-education]] mută unitatea muncii de la cursuri la cercetare supravegheată, unde întrebarea devine judecata. [[education-levels]] expune ansamblul complet al nivelurilor.

## Implicații pentru practică

**Pentru instructori**

- **Predă interacțiunea, nu instrumentul.** O singură sesiune de 45 de minute despre ce greșește modelul a ridicat ponderea răspunsurilor greșite revizuite corect de la 41.3% la 69.3% ([[structured-genai-training-physics-problem-solving-rct-2026]]).
- **Pune greutate notată pe performanța fără ajutor.** Fiecare design care le-a separat pe cele două a găsit artefactul asistat îmbunătățindu-se primul; notează o lucrare fără IA.
- **Cere o încercare înainte de ajutor.** Interfața „încercare mai întâi” din cursul de demonstrații de la Carnegie Mellon nu a adus nicio penalizare la examen; chatbotul deschis a adus.

**Pentru liderii de curs și de program**

- **Tratează un chatbot de curs ca pe o intervenție [[pedagogy|pedagogică]].** Aceeași tehnologie nu a produs niciun efect măsurabil într-un curs randomizat și a scăzut notele în altul.
- **Bugetează munca de verificare.** Materialul de studiu verificat a costat 1.8 minute de timp al personalului pe student și a produs cel mai mare câștig în rândul studenților cei mai slabi.
- **Monitorizează [[differential-effects-across-learner-groups|efectele pe subgrupuri]] înainte de extindere.** Diferența pentru studenții de prima generație din studiul cu 2,379 studenți a fost cel mai mare prejudiciu și a fost invizibilă într-o medie de curs.

**Pentru cercetători**

- **Raportează un rezultat fără ajutor și unul întârziat,** altfel un efect asupra artefactului va fi citit ca efect asupra învățării.
- **Stabilește dinainte o marjă de echivalență** când afirmi că feedbackul cu IA este la fel de bun ca feedbackul instructorului.

## Idei greșite frecvente

- **„Un chatbot de curs este infrastructură neutră.”** În studiul cu 2,379 studenți, 15% dintre studenți au folosit instrumentul, iar notele au scăzut cu 0.37 SD, cu participarea în scădere cu 0.90 SD.
- **„Un scor mai mare la exerciții înseamnă mai multă învățare.”** Utilizatorii de ChatGPT au obținut 71.84% față de 29.85% la un exercițiu CS1, în timp ce câștigurile conceptuale au fost identice statistic între brațe.
- **„Detectoarele pot soluționa un caz de integritate.”** Șapte detectoare au avut în medie 61.22% fals pozitive pe eseuri scrise de vorbitori non-nativi de engleză, iar 97% au fost semnalate de cel puțin unul.
- **„Utilizarea zilnică înseamnă că [[ai-literacy|alfabetizarea în IA]] poate fi presupusă.”** Utilizarea raportată a crescut în fiecare an de liceu, în timp ce fiabilitatea judecată a rămas constantă; prudența în sarcinile de cercetare a apărut abia în anul al patrulea.
