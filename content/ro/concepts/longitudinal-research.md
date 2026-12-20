---
title: Cercetarea longitudinală
created: "2026-11-12T14:28:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/longitudinal-research"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
research_method: [literature review]
confidence: high
methods: [longitudinal-research, research-methods-aied, quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [research-methods-aied, quantitative-research, qualitative-research, mixed-methods-research, rct, design-based-research, learning-analytics, self-report-measures, limitations-in-aied-research, interpreting-and-applying-aied-research, developmental-psychology, self-regulated-learning, student-engagement]
connected_articles: [ai-feedback-literacy-agentic-engagement-panel-2026, zhang-tang-ai-music-classroom-engagement-longitudinal-2026, longitudinal-ai-usage-ethics-policy-teacher-education-2026, song-genai-learning-partner-srl-over-time-2026, melanou-genai-learning-dynamics-longitudinal-2026, ai-lms-middle-school-longitudinal, ribeiro-da-silva-junior-physioexercise-gpt-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Cercetarea longitudinală** — designuri care măsoară aceleași unități în mod repetat în timp, astfel încât schimbarea *din interiorul* unei persoane, clase sau instituții poate fi separată de diferențele *dintre* ele. În [[ai-education|IA în educație]], munca longitudinală este cea care transformă afirmațiile despre adoptare, creșterea competențelor și implicare din instantanee în traiectorii: patru semestre de sondaje în formarea profesorilor care arată utilizarea [[generative-ai|GenAI]] crescând, un semestru de date despre autoreglare care arată cunoașterea [[metacognition|metacognitivă]] scăzând sub presiunea evaluării, cinci valuri de date despre implicare ale căror pante se mișcă împreună. Valoarea ei nu este că măsoară mai mult, ci că poate pune o întrebare la care o singură măsurare nu poate răspunde: ce se schimbă, pentru cine și în ce ritm.

## Întrebări de reflecție

- Un sondaj transversal constată că studenții care folosesc mai mult IA raportează o autoeficacitate mai mare. Ce altceva ar putea explica acest lucru și ce design ar separa explicațiile?
- „Longitudinal” este adesea folosit pentru orice studiu cu două momente în timp. Ce stabilește o pereche pre/post și ce lasă deschis?
- Modelul de panel al lui Xu separă o trăsătură stabilă de fluctuația specifică ocaziei. De ce contează acest lucru pentru afirmația că alfabetizarea în feedback cauzează implicarea?
- Instrumentele de IA se schimbă în timpul unui studiu: modelele se actualizează, apar funcții, licențele expiră. Ce face aceasta unui design care presupune un tratament constant?
- Atriția nu este aleatorie. Cum ar trebui un studiu să raporteze un semestru în care o cincime din eșantion a abandonat?
- Un semestru este lung pentru un curs și scurt pentru o dezvoltare. Ce afirmații despre IA au nevoie de ani și la care se răspunde în săptămâni?

## Introducere

Cercetarea longitudinală este o familie de designuri, nu o singură metodă: sondaje repetate ale aceleiași cohorte, studii de panel, modele de curbă de creștere, comparații de cohorte, eșantionare a experienței și analize de date de jurnal care se acumulează pe parcursul unui semestru. Ceea ce le unește este unitatea de analiză (același cursant, aceeași clasă sau instituție observată de mai multe ori) și câștigul inferențial care decurge din ea.

Acest câștig este adesea supraestimat. Peste o sută de articole se descriu ca longitudinale și variază de la analize de tendință pe patru semestre la o singură comparație pre/post. Eticheta a devenit un semnal de calitate, ceea ce face util să fim precisi cu privire la ce susține fiecare design. Un sondaj repetat poate arăta că o distribuție s-a mișcat. Un model de panel poate arăta că o persoană s-a mișcat față de propriul punct de referință. Un model de creștere poate arăta că ritmul mișcării diferă între persoane și că două procese se mișcă împreună. Doar unele designuri cu o măsură a rezultatului la ambele capete pot începe să abordeze dacă instrumentul a cauzat schimbarea.

Studiile mai puternice stabilesc mai puțin decât sugerează etichetele lor, iar familiile de design diferă prin ceea ce poate susține fiecare.

## Schimbarea în interiorul persoanei față de diferența dintre persoane

Distincția care face cea mai multă muncă este cea dintre o trăsătură stabilă și o stare specifică ocaziei. Xu (2026) a măsurat [[feedback-literacy|alfabetizarea în feedbackul oferit de IA]] și [[student-engagement|implicarea agentivă]] la 480 de [[undergraduate-education|studenți de licență]] chinezi de trei ori, la intervale de șase săptămâni, și a folosit un model de panel autoregresiv încrucișat cu intercept aleatoriu pentru a separa cele două niveluri. Corelația trăsăturii stabile a fost r = 0.315 (p < 0.001); căile încrucișate în interiorul persoanei spuneau o altă poveste despre care construct s-a mișcat primul. Fără această separare, o corelație transversală între cele două ar fi fost raportată ca dovadă a unei relații și ar fi fost ambiguă: persoanele care sunt în general mai alfabetizate în feedback pot fi și în general mai implicate, fără ca vreuna să o schimbe pe cealaltă.

Aceasta este contribuția centrală a designului. Majoritatea întrebărilor din această literatură (construiește feedbackul oferit de IA implicarea, erodează dependența autoreglarea, prezice utilizarea bunăstarea) sunt întrebări despre schimbare, iar o singură măsurare nu poate răspunde la o întrebare despre schimbare, oricât de mare ar fi eșantionul.

## Traiectorii și ce covariază cu ele

Modelarea creșterii pune o întrebare diferită: nu dacă o persoană diferă de nivelul ei obișnuit, ci ce formă ia schimbarea și dacă două procese de schimbare sunt legate. Zhang și Tang au sondat 850 de studenți de licență la muzică din patru universități chinezești de cinci ori pe parcursul unui semestru, măsurând implicarea în clasă, fluxul și inteligența emoțională muzicală auto-percepută în clase asistate de IA. Toate trei au crescut pe parcursul celor cinci valuri, iar pantele s-au mișcat împreună: panta implicării a corelat 0.39 cu cea a fluxului și 0.22 cu cea a inteligenței emoționale.

Constatarea este corelațională cu privire la pante, nu cauzală cu privire la instrumente, iar autorii o prezintă astfel. Valoarea ei este că situează schimbarea într-un ritm, nu într-un nivel, ceea ce este genul de afirmație pe care un proiectant de curriculum poate acționa: dacă implicarea urcă mai repede acolo unde fluxul urcă mai repede, întrebarea de design devine ce produce fluxul în primul rând.

## Tendințe de adoptare și de atitudine

O a treia familie urmărește o populație, nu un proces de creștere. Parker, Loper, Carter, Hayes și Karakas au analizat patru semestre de date de sondaj de la peste 300 de studenți dintr-un program de [[teacher-education|formare a profesorilor]] din Midwest-ul american, urmărind utilizarea GenAI și percepțiile etice după lansarea ChatGPT. Utilizarea a crescut substanțial: pregătirea pentru evaluare de la 57% la 83%, studiul de la 44% la 76%, în timp ce pozițiile etice au devenit mai nesigure în loc să se stabilizeze, iar percepțiile au diferit pe subgrupuri.

Acesta este un design transversal repetat: același program, nu neapărat aceiași studenți. El stabilește o tendință într-o populație, ceea ce este exact ce are nevoie o întrebare de politică, și nu poate stabili schimbarea individuală. Distincția contează când tendința este citită ca dezvoltare: o creștere a utilizării raportate de-a lungul semestrelor poate reflecta tot atât de mult noi cohorte care intră cu norme diferite, cât și schimbarea acelorași studenți.

## Stare, trăsătură și forma unui semestru

Studiul de un semestru al lui Song și colegilor asupra a 75 de studenți universitari din anul întâi arată de ce întrebarea din interiorul persoanei merită pusă despre constructe tratate de obicei ca aptitudini. Punctele de referință individuale ale studenților pentru [[self-regulated-learning|învățarea autoreglată]] erau stabile, dar cunoașterea lor metacognitivă și [[well-being|bunăstarea]] au scăzut sistematic pe parcursul semestrului, urmărind cerințele curriculumului, precum termenele marilor evaluări. Un test de concept a arătat că un [[llm|LLM]] putea primi context per student pentru a sprijini reglarea în momentul în care era nevoie de ea.

Citirea practică este că o trăsătură măsurată o singură dată ar fi ascuns declinul. Citirea metodologică este că „stabil” și „neschimbat” sunt afirmații diferite, iar doar măsurarea repetată le distinge.

## Familiile de design și ce costă fiecare

- **Sondaj repetat al unei cohorte.** Aceiași studenți, mai multe valuri. Stabilește schimbarea individuală; vulnerabil la atriție și la efecte de testare.
- **Secțiune transversală repetată (tendință).** Aceeași populație, eșantion nou la fiecare val. Stabilește schimbarea populației; nu poate urmări indivizii.
- **Model de panel cu efecte întârziate.** Valuri distanțate astfel încât să modeleze ordinea, cu trăsătura și starea separate. Stabilește precedența temporală; are nevoie de distanțare adecvată și de dimensiunea eșantionului.
- **Model de curbă de creștere.** Trei sau mai multe valuri care modelează ordonata la origine și panta. Stabilește forma și ritmul schimbării, precum și covariația dintre procese.
- **Cvasi-experiment longitudinal.** Condiții comparate prin măsurări repetate, ca în studiul de nouă săptămâni al lui Melanou și colegii asupra a 87 de studenți în trei condiții de IA, unde cunoașterea a crescut în toate grupurile (F(1, 50) = 29.8) și realizarea anterioară a moderat beneficiul. Stabilește dacă o condiție schimbă o traiectorie; încă nu este atribuire aleatorie.
- **Eșantionarea experienței și panourile de jurnal.** Măsurări frecvente in situ sau date de urmărire. Stabilește dinamici fine; slabă la constructele care cer reflecție.
- **Panou de interviuri repetate, stratificat după schimbarea măsurată.** Trei interviuri semistructurate cu aceiași 74 de profesori [[k-12|K-12]] pe parcursul a doi ani, cu o retenție de 93%, cu calitatea integrării clasificată la fiecare rundă, au trimis cele 104 interviuri de la profesorii al căror nivel de practică s-a schimbat către analiza satisfacerii nevoilor și cele 44 de la profesorii al căror nivel nu s-a schimbat către frustrarea nevoilor. Discuția despre nevoi este indexată la o schimbare în practica măsurată, nu tratată ca atitudine stabilă, deși comparația este între două seturi de interviuri, nu un test al cauzalității. Auto-raportarea clasifică eșantionul în loc să servească drept rezultat, ceea ce face ca un panou școlar de doi ani să fie fezabil la această dimensiune ([[chiu-k12-sdt-longitudinal-2026|Chiu, 2026]]).
- Distanțarea trebuie să fie simetrică, nu doar adecvată. Un studiu cu trei valuri pe 54 de studenți din anul pregătitor a evaluat argumentarea orală în săptămâna 1, săptămâna 4 și la finalul unei intervenții de cincisprezece săptămâni, astfel încât prima fereastră are trei săptămâni, iar a doua cea mai mare parte a semestrului. Un domeniu care se mișcă doar între evaluarea intermediară și cea finală — calitatea replicii s-a mișcat astfel, de la 2.25 la 2.58 — nu poate fi creditat ferestrei mai lungi pe care o acoperă; designul nu poate separa o competență care apare târziu de o măsurare făcută târziu. Un punct de mijloc nominal în primul sfert al unui semestru construiește această ambiguitate ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

## Amenințări care mușcă în studiile despre IA

Patru probleme se repetă, iar ultimele două sunt specifice acestui domeniu.

**Atriția.** Studenții care se dezangajează părăsesc studiul, astfel încât valurile ulterioare îi suprareprezintă pe cei implicați. O traiectorie estimată din supraviețuitori poate avea o pantă ascendentă în timp ce cohorta în ansamblu nu are.

**Efecte de testare și de instrumentare.** Expunerea repetată la același instrument schimbă răspunsurile, în special pentru măsurările prin auto-raportare ale atitudinilor și ale utilizării.

**Deriva instrumentului.** Un instrument de IA nu este un tratament fix. Modelele sunt actualizate, interfețele se schimbă, licențele instituționale sunt retrase la mijlocul semestrului. Un studiu care acoperă un semestru măsoară un obiect în mișcare, iar puține lucrări raportează schimbările de versiune.

**Performanța asistată confundată cu învățarea.** Un câștig măsurat cu instrumentul disponibil poate arăta ce poate face cursantul cu sprijin, nu ce a internalizat. Distincția este aceeași care separă [[scaffolding|sprijinul de tip schelă]] de dezvoltare, iar designurile longitudinale nu o rezolvă decât dacă valurile ulterioare includ o măsură neasistată.

## Implicații pentru practică

Instructorii pot renunța să mai citească un singur sondaj de final de semestru ca dovadă că o schimbare a funcționat. O distribuție care s-a mișcat între doi semestre poate reflecta o cohortă nouă, un regim de evaluare nou sau un instrument care și-a pierdut noutatea. O comparație a acelorași studenți cu propriile scoruri anterioare răspunde la o întrebare mai îngustă și mai utilă.

Directorii de program pot planifica evaluarea în valuri. Trei sau mai multe măsurări de-a lungul unui program permit unui departament să estimeze o pantă în loc să compare două puncte, iar raportarea atriției la fiecare val împiedică o medie în creștere să îi ascundă pe studenții care au plecat.

Dezvoltatorii de cadre didactice pot evalua dezvoltarea profesională în același mod, cu măsurări repetate și cel puțin o sarcină îndeplinită fără instrument. O serie de ateliere care ridică încrederea și utilizarea lăsând performanța neasistată plată a arătat ceva despre atitudini, iar distincția merită raportată celor care finanțează seria următoare.

Administratorii pot consemna ce s-a schimbat în timpul unui studiu sau al unui proiect-pilot: versiunile modelelor, schimbările de licență, actualizările de interfață. Un semestru este suficient de lung pentru ca instrumentul să devină un tratament diferit, iar documentarea este ieftină în comparație cu explicarea unui salt neexplicat.

Cercetătorii pot ține două afirmații separate în propria scriere. Ordinea temporală susține precedența, nu cauzalitatea, iar o pereche pre/post este un design cu măsurări repetate, nu o traiectorie.

## Ce nu pot face designurile longitudinale

Ele nu stabilesc cauzalitatea de la sine. Ordinea temporală este necesară, dar nu suficientă: o variabilă nemăsurată care se schimbă după același calendar (un regim de evaluare nou, o reformă curriculară, un efect de cohortă) poate produce același tipar. Sunt costisitoare în timpul participanților, ceea ce limitează dimensiunile eșantioanelor și impune adesea auto-raportarea. Iar un semestru este scurt: întrebările dezvoltării, în sensul în care [[developmental-psychology|psihologia dezvoltării]] folosește termenul, au nevoie de ani, iar aproape nimic din această literatură nu le acoperă.

## Cum apare în cercetare

Exemplele mai puternice se grupează în învățământul superior, unde un semestru oferă un cadru natural: panoul cu trei valuri al lui Xu, modelul de creștere cu cinci valuri al lui Zhang și Tang, semestrul de date despre autoreglare al lui Song, cvasi-experimentul de nouă săptămâni al lui Melanou. Formarea profesorilor contribuie cu studiul de tendință. Munca longitudinală la nivel de școală este mai subțire, iar lucrarea despre LMS-ul din gimnaziu care poartă „longitudinal” în slug este o propunere de design, nu un studiu longitudinal — o reamintire că eticheta dintr-un titlu nu este designul.

## Relația cu alte metode

Designurile longitudinale se situează în interiorul [[quantitative-research|cercetării cantitative]] și împărtășesc problemele ei de măsurare. Sunt adesea împerecheate cu [[mixed-methods-research|metodele mixte]] când întrebarea este de ce s-a îndoit o traiectorie. Ele diferă de [[rct|experimentele randomizate]] prin faptul că observă variația care apare natural în timp, în loc să o atribuie, și de [[design-based-research|cercetarea bazată pe design]] prin faptul că nu iterează asupra unei intervenții. DBR explică modul de a face ceva să funcționeze în context, în timp ce munca longitudinală explică ce s-a schimbat și când. [[learning-analytics|Analitica învățării]] furnizează datele de urmărire care fac posibilă analiza longitudinală fină fără sondaje repetate.

## Idei greșite frecvente

- **„Două momente în timp fac un studiu longitudinal.”** O pereche pre/post este un design cu măsurări repetate; nu poate estima o traiectorie și de obicei nu poate separa schimbarea de efectele de testare.
- **„Longitudinal înseamnă cauzal.”** Ordinea în timp este necesară, dar nu suficientă; efectele de cohortă, reformele concomitente și actualizările instrumentelor produc toate schimbări fără ca tratamentul să le cauzeze.
- **„Un eșantion mare rezolvă o fereastră scurtă.”** Dimensiunea eșantionului privește precizia, nu timpul necesar pentru ca un proces dezvoltativ sau instituțional să se desfășoare.
- **„Același program înseamnă aceiași oameni.”** Secțiunile transversale repetate urmăresc o populație, nu indivizi; cele două susțin afirmații diferite.
- **„Tendințele din auto-raportare sunt tendințe de atitudine.”** Utilizarea raportată și poziția raportată se schimbă odată cu normele și cu instrumentul, nu doar cu comportamentul.
