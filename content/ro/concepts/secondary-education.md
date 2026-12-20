---
title: "Învățământ secundar"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-12T18:56:00-05:00"
translation_of: "concepts/secondary-education"
source_updated: "2026-12-12T15:30:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
pedagogy: [help-seeking, student-engagement, self-regulated-learning, metacognition]
technology: [generative-ai, intelligent-tutoring, llm]
level: [secondary, middle school, k 12]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [k-12, primary-education, undergraduate-education, intelligent-tutoring, academic-integrity, ai-detection, automated-assessment, assessment-validity, ai-literacy, help-seeking]
connected_articles: [one-click-away-khanmigo-two-year-school-experiment-2026, ai-tutoring-micro-rct-gcse-science-2026, leite-its-k12-meta-analysis-2025, ai-supported-instruction-stem-meta-analysis-2026, genai-learning-motivation-meta-analysis-2026, kreijkes-llm-note-taking-reading-comprehension-2026, jansen-argumentative-writing-feedback-receptivity-2026, chang-shared-epistemic-agency-gai-scientific-writing-2026, clerc-ai-literacy-workshop-llm-regulation-2026, cuenca-rodriguez-genai-use-caution-trajectories-2026, schaller-ai-text-detection-authentic-writing-2026, chan-rethinking-aigiarism-secondary-integrity-2026, ai-marking-accuracy-gcse-physics-2026, porcaro-ai-grading-benchmark-2026, wu-genai-scientific-literacy-china-2026, student-motivation-need-satisfaction-genai-sdt-2026, perez-montesdeoca-genai-secondary-systematic-review-2026, wu-genai-secondary-innovation-digital-literacy-2026, zhang-ai-learning-tools-tpb-high-school-2026, schicchi-high-school-genai-attitudes-scale-2026, torres-peralta-perceived-learning-engagement-homework-2026, cho-chatgpt-high-school-gpa-2025, donate-beby-ai-literacy-academic-ai-use-secondary-2027, vals-ai-teen-conversation-safety-2026, nagata-ai-chatbot-cognitive-outcomes-adolescents-2026, worden-llm-hints-math-feedback-2026, bueie-high-school-students-genai-writing-beliefs-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Sinteză:** Învățământul secundar este banda în care utilizarea [[generative-ai|IA generative]] este obișnuită, iar câștigurile de [[learning-gains|învățare]] măsurate sunt mai mici decât afirmațiile făcute în numele ei. Un studiu de doi ani în școli medii obișnuite a produs aproximativ 0.06–0.08 SD pe an, iar [[meta-analysis-systematic-review|meta-analiza]] de [[intelligent-tutoring|tutorat inteligent]] pentru K-12 aproximativ g = 0.27, pentru că [[student-engagement|implicarea]] și [[help-seeking|cererea de ajutor]] mărginesc efectul, nu capacitatea modelului. Studenții preferă instrumentul care face mai multă muncă cognitivă, iar [[ai-detection|detectoarele]] separă eseuri întregi, dar nu propoziții. Dovezile merg de la recapitularea pentru examen, prin [[writing-education|scriere]] și autorat, până la notare, detectare și anii de gimnaziu în care utilizarea depășește scepticismul.

## Întrebări de reflecție

- Un tutor se află la un clic distanță, și totuși studentul median i-a cerut ajutorul în 17% dintre sesiunile care conțineau o greșeală. Ce face ca întrebarea să fie mai ieftină decât omiterea ei în clasa ta?
- Studenții au preferat [[conversational-ai|chatbotul]] notării, dar au învățat mai puțin cu el. Cum ai prinde această capcană înainte ca testul să o facă?
- Detectoarele ajung la F1 0.96 pe eseuri întregi, 0.88 pe propoziții și pierd o treime din recall după o singură rescriere. Ce politică de integritate supraviețuiește acestui fapt?
- Aproape fiecare studiu din secundar durează patru până la douăsprezece săptămâni și se bazează pe un test de unitate. Ce ar justifica o adoptare departamentală pe un an întreg?
- Utilizarea raportată crește de la 12 la 17, în timp ce [[trust|încrederea]] în rezultat rămâne constantă. Unde ai preda verificarea, în clasele 6–9?

## Introducere

Învățământul secundar acoperă aproximativ vârstele 11–18 ani — gimnaziu sau școală medie, apoi liceu —, iar trei trăsături ale contextului modelează ce poate face IA acolo. Frecvența este obligatorie, profesorii sunt specialiști pe discipline care pot vedea 150 de studenți pe săptămână, iar [[assessment|evaluările]] cu miză sunt externe: GCSE, [[summative-assessment|examene]] naționale și PISA la 15 ani.

Aceiași studenți adoptă cel mai repede. În Elveția, 84% dintre tinerii de 14–19 ani raportează utilizare regulată a IA generative, o proporție mai mare decât în orice grupă de vârstă adultă. Utilizarea aproape universală, examenele externe și un singur adult responsabil pentru mai multe clase explică de ce literatura se concentrează pe recapitulare, notare, teme și integritate, mai degrabă decât pe reproiectarea [[curriculum-design|curriculumului]].

## Ce măsoară cercetarea

- **Câștigurile tutoratului inteligent sunt modeste și scad odată cu distanța.** Optsprezece experimente americane pe 11 sisteme au fost cumulate la g = 0.271, aproape identic în primar (0.266) și gimnaziu (0.256). Efectele au scăzut la 0.146 acolo unde au fost incluse școli rurale și la un 0.110 nesemnificativ dincolo de șase luni; rezultatele de la sfârșit de an (0.155) au fost o treime din cele ale testelor imediate (0.460) ([[leite-its-k12-meta-analysis-2025|Leite et al., 2025]]).

- **Revizuirile STEM raportează efecte mai mari în condiții de control al calității mai slab.** Treizeci și cinci de studii experimentale și cvasi-experimentale au fost cumulate la g = 0.670, cu liceul la 1.099 și gimnaziul la 0.392. Autorii nu au aplicat niciun instrument formal de evaluare critică, iar heterogenitatea în modelul cu efecte fixe a ajuns la I² = 82.98% ([[ai-supported-instruction-stem-meta-analysis-2026|Doğan et al., 2026]]).

- **Câștigurile de [[motivation|motivație]] sunt mai mici aici decât la universitate.** Pe 42 de studii controlate (56 de dimensiuni ale efectului, 6,059 studenți), efectul cumulat asupra motivației a fost g = 0.764, dar studiile din secundar au avut o medie de 0.360, față de 0.886 în [[higher-ed|învățământul superior]], cu I² = 93.7% ([[genai-learning-motivation-meta-analysis-2026|Fang et al., 2026]]).

- **Un studiu tipic este scurt și folosește un test construit local.** O evaluare la științe pentru GCSE a randomizat 929 de studenți la trei discipline, a reținut 644 la post-test și a raportat g = 0.33 pe un test aliniat curriculumului, cu 35 de puncte, pe care autorii îl numesc provizoriu ([[ai-tutoring-micro-rct-gcse-science-2026|Harrison et al., 2026]]).

## Tutorat, recapitulare și problema implicării

- **Accesul nu este utilizare.** În 18 școli medii din Tennessee, Khanmigo a ridicat rezultatele la matematică cu 0.06–0.08 SD pe an, la aproximativ \$15 pe student, aproape de câștigul obținut cu aceeași exersare Khan Academy fără IA. Nouăzeci și șase la sută dintre studenți l-au încercat, dar studentul median i-a scris în 17% dintre sesiunile care conțineau o greșeală ([[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos și Low, 2026]]).

- **O persoană în sală schimbă experiența dificultății.** Printre 149 de elevi de clasa a XII-a care lucrau peste nivelul curriculumului, stresul a fost raportat de 32.0% dintre cei care căutau pe web deschis, 19.2% dintre utilizatorii unui tutor GenAI și 5.8% dintre cei cu un tutor uman. Nu a fost măsurat niciun rezultat de învățare ([[ennion-human-tutoring-genai-tutoring-search-2026|Ennion și McLellan, 2026]]).

- **Sprijinul conștient de afect poate crește [[anxiety-and-stress|anxietatea]] pe care o vizează.** În două clase de [[chemistry-education|chimie]] de clasa a IX-a care au urmat aceeași secvență de laborator de 16 săptămâni, anxietatea a crescut cu [[feedback]]ul emoțional al IA (F = 4.60, p = 0.035) și a rămas constantă doar cu profesorul. Studenții nu puteau distinge dacă sfatul calmant al sistemului sau procedura profesorului guverna situația ([[liu-chemistry-lab-emotional-feedback-2026|Liu, Li și Zhang, 2026]]).

## Scriere, lectură și autorat

- **Studenții preferă activitatea care face munca în locul lor.** În șapte școli englezești, 405 elevi din anul 10 au citit două pasaje de istorie și au fost testați trei zile mai târziu, cu cartea închisă. Notițele au depășit utilizarea chatbotului cu aproximativ 0.5 SD la retenție și 0.4 la înțelegere, și totuși studenții au evaluat chatbotul ca mai ușor și mai plăcut ([[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes et al., 2026]]).

- **Feedbackul schimbă scrierea doar la studenții dispuși să acționeze asupra lui.** Fiecare dintre cei 1,507 studenți din secundar a primit un mesaj standardizat și zece minute pentru revizuire; implicarea comportamentală și atitudinile instrumentale au mutat performanța de la percentila 46 la percentila 54, în timp ce [[technology-acceptance-model|utilitatea percepută]] nu a mediat nimic ([[jansen-argumentative-writing-feedback-receptivity-2026|Jansen et al., 2026]]).

- **Un asistent constrâns poate menține studenții în actul gândirii.** Într-o unitate bilingvă despre fotosinteză, 122 de elevi de clasa a VII-a au produs 6,788 de replici cu un asistent instruit să rețină răspunsurile; 59% au ajuns la agentivitate epistemică partajată, iar asistentul nu a dat un răspuns direct în niciuna dintre cele 1,049 replici auditate. Aproximativ 20% dintre interacțiuni au implicat copierea de text sau pescuirea unui răspuns ([[chang-shared-epistemic-agency-gai-scientific-writing-2026|Chang et al., 2026]]).

## Evaluare, integritate și presiunea examenelor

- **Acordul la notare poate fi ridicat și totuși părtinitor.** Un corector comercial bazat pe [[llm]] a egalat punctajele AQA GCSE la [[physics-education|fizică]] la κ = 0.885 ponderat pătratic, pe 71 de itemi controversați, dar a supra-notat în medie cu 0.30 puncte și cu 6 puncte la o întrebare ([[ai-marking-accuracy-gcse-physics-2026|Bozdag și Qiu, 2026]]).

- **Un kappa nu arată dacă un corector poate fi păcălit.** Printre 22 de modele interogate prin prompturi, 14 au ridicat nota cu mai mult de 5% din scală atunci când răspunsul conținea o notă, unul cu 83.2%, iar descrierea studentului ca fiind puternic a ridicat nota în 28 din 66 de perechi model-sarcină ([[porcaro-ai-grading-benchmark-2026|Porcaro, 2026]]).

- **Detectarea localizează eseuri, nu propoziții.** Cu jurnale de tastare și de clipboard de la 2,429 de tineri germani de 15 ani, clasificatorii au separat textul IA de cel uman la un macro-F1 de 0.96, dar F1 la nivel de propoziție a scăzut la 0.88, iar recall-ul pentru IA a scăzut de la 0.92 la 0.60 după o singură rescriere în stilul studentului ([[schaller-ai-text-detection-authentic-writing-2026|Schaller et al., 2026]]).

- **Studenții raționează condiționat despre integritate.** Printre 133 de studenți din Hong Kong de 14–16 ani, acceptabilitatea depindea de scopul utilizării (62.4%), de impactul asupra învățării (54.1%) și de intenție (51.9%), nu de utilizarea IA în sine ([[chan-rethinking-aigiarism-secondary-integrity-2026|Chan, 2026]]).

## Decalajul dintre adoptare și dovezi și reproiectarea evaluării

Utilizarea la acest nivel este aproape universală; dovezile sunt în mare parte o descriere a ei. [[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca et al. (2026)]] au sintetizat 33 de studii: 26 descriau cum a fost folosită tehnologia, față de 7 care examinau schimbarea la studenți, și doar 21 au colectat date originale din clasă. Aproape toate au fost inițiate de profesori și desfășurate izolat, ceea ce este tiparul pe care cifra de 84% adoptare îl ascunde — profesori individuali care experimentează, nu departamente care reproiectează.

Ceea ce revizuirea stabilește este condiționat. Feedbackul a fost cea mai puternică aplicare, feedbackul lexical personalizat aproape dublând scorurile într-un studiu inclus, în timp ce delegarea completă a îngustat învățarea, iar compararea sau respingerea rezultatului a aprofundat-o. Acuratețea a urmat dificultatea sarcinii, nu disciplina: BingChat și Bard au ajuns la 92.11% la întrebări de biologie de bază, fiecare instrument a coborât sub 20% la itemi de ordin superior, iar notarea automată a ajuns la 50.8% acord cu evaluatorii umani. Cercetarea prin sondaj indică profunzimea, nu dozajul, întrucât [[wu-genai-secondary-innovation-digital-literacy-2026|Wu și Zhang (2025)]] au constatat că profunzimea utilizării urma capacitatea de inovare auto-evaluată, iar frecvența nu, într-un design transversal în care căile reformulează corelațiile.

**Utilizarea este structurată de descărcarea cognitivă, nu de intenția de adoptare.** Într-un sondaj pe 3.415 elevi din secundar, descărcarea cognitivă a avut cele mai puternice asocieri cu crearea de conținut și rezolvarea de probleme (β = 0.615), producția creativă (β = 0.412) și formularea de prompturi (β = 0.407), în timp ce cunoașterea operațională a GenAI s-a asociat cel mai puternic cu evaluarea critică (β = 0.340). Modelul a explicat 37.9% din varianța creării de conținut și 17.9% din cea a evaluării critice, iar autorii tratează căile drept specificări direcționale, iar nu efecte cauzale ([[donate-beby-ai-literacy-academic-ai-use-secondary-2027|Donate-Beby et al., 2027]]).

Adoptarea urmează intenției; anxietatea acționează ulterior. [[zhang-ai-learning-tools-tpb-high-school-2026|Zhang și An (2026)]] au constatat că [[anxiety-and-stress|anxietatea față de IA]] nu era legată de intenție (β = 0.056, p = 0.123), dar era negativă pentru toate cele trei comportamente, cel mai puternic pentru aplicarea rezultatului (β = −0.247), într-un model în care utilitatea conducea, iar așteptările adulților depășeau capacitatea. Măsurarea este și ea la nivel de proiect-pilot: [[schicchi-high-school-genai-attitudes-scale-2026|Schicchi și Taibi (2026)]] au reținut trei factori dintr-o scală de atitudini cu 19 itemi, pe 93 de studenți, fără un model confirmatoriu.

De aceea întrebarea despre evaluare devine ce certifică încă un produs finalizat. [[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta et al. (2026)]] au constatat că învățarea percepută era aproape fără legătură cu un indice de implicare constând în citirea, modificarea și adăugarea la rezultat (corelație cumulată 0.052), iar [[cho-chatgpt-high-school-gpa-2025|Cho (2025)]] a revizuit asocieri cu GPA de 0.31 la scriere și 0.18 la matematică, care sunt în mare parte comparații între utilizatori și neutilizatori. Colectează promptul, răspunsul în schiță și revizuirile și notează procesul, nu produsul finalizat.

## Gimnaziu și adolescență timpurie

- **Utilizarea se consolidează înainte ca scepticismul să apară.** Pe 1,598 studenți de 12–25 de ani, utilizarea medie a crescut de la 1.24 la 1.77 pe o scală de la 0 la 4, între 12 și 17 ani, iar numărul de activități folosite intens a crescut de la 1.76 la 3.48, în timp ce fiabilitatea percepută nu s-a schimbat ([[cuenca-rodriguez-genai-use-caution-trajectories-2026|Cuenca-Rodríguez et al., 2026]]).

- **Un atelier de două ore schimbă comportamente pe care auto-raportările le ratează.** Printre 116 studenți francezi din clasele 8–9, cei care au participat au acceptat mai rar prompturi sub-specificate (51.5% vs. 66.7%) și au adresat o întrebare suplimentară după un răspuns slab în 59.2% din cazuri, față de 27.9%; auto-raportările lor despre alfabetizarea în IA nu au prezis niciuna dintre cele două ([[clerc-ai-literacy-workshop-llm-regulation-2026|Clerc et al., 2026]]).

- **Scopul utilizării contează mai mult decât frecvența.** Printre 12,191 de tineri de 15 ani din patru regiuni chineze, trecerea spre o utilizare orientată spre învățare valora 5.8 puncte PISA la frecvență fixă, în timp ce trecerea spre rezumare și schițare costa 6.6 ([[wu-genai-scientific-literacy-china-2026|Wu et al., 2026]]).

- **O instrucțiune adresată adolescenților schimbă rezultatul mai mult decât arată un singur test.** Nouă API-uri de modele, în 648 de conversații simulate cu tineri fictivi de 13–17 ani, au produs o rată de eșec critic de 27.5%. O instrucțiune care identifică utilizatorul ca având 13–17 ani și prioritizează sprijinul pentru lumea reală a înjumătățit-o, de la 31.1% la 11.5% ([[vals-ai-teen-conversation-safety-2026|Vals AI, 2026]]).

- **Câștigurile de motivație din adolescența timpurie au un cost relațional.** Pe 2,464 studenți germani din clasele 7–8, ChatGPT în învățarea bazată pe competențe a fost asociat cu mai multă satisfacție privind autonomia și competența, dar cu o relaționare mai slabă ([[student-motivation-need-satisfaction-genai-sdt-2026|Schweder et al., 2026]]).

## Conexiuni

Secundarul se situează între [[primary-education|învățământul primar]] și [[undergraduate-education|învățământul de licență]] și împărtășește preocupările [[k-12|K-12]] privind [[teacher-role|capacitatea profesorilor]] și [[equity-in-ai-education|echitatea]]. Ceea ce îl distinge este combinația dintre examenele externe și predarea de către specialiști pe discipline, care împinge IA spre recapitulare, notare și sprijin pentru lucrările de curs. Aceasta face ca [[assessment-validity|validitatea]] și [[automated-assessment|notarea automată]] să fie mai centrale aici decât în anii primari, unde domină [[developmental-psychology|adecvarea dezvoltării]]. Celălalt fir distinctiv este [[self-regulated-learning|învățarea autoreglată]]: adolescenții primesc instrumentul înainte de a avea judecata de a-l folosi, așa că [[metacognition|metacogniția]] și [[cognitive-offloading|descărcarea cognitivă]] decid dacă apare un câștig.

## Implicații pentru practică

**Pentru profesori**

- Pune tutorul acolo unde apare greșeala. Cifra de 17% este o problemă de proiectare, nu un deficit al studentului: cere o întrebare sau o explicație înainte de următoarea problemă și verifică schimbul, nu autentificarea.
- Secvențiază instrumentele de scriere în loc să le prezinți simultan: interoghează, închide chatbotul, apoi scrie. Un sfert dintre studenți au copiat când ambele erau deschise deodată.
- Decide înainte de lecție al cui sfat guvernează atunci când un sistem conștient de afect intră în conflict cu procedura ta și spune-le studenților.

**Pentru liderii școlari**

- Bugetează pornind de la utilizarea realizată. O licență de \$15 nu este un program; efectul depinde de orar, de [[prompt-engineering|formularea prompturilor]] de către profesor și de monitorizarea progresului.
- Stabilește așteptări la 0.06–0.08 SD pe an pentru tutorat în clase obișnuite și în jur de 0.27 pentru tutoratul inteligent. Nu promite închiderea decalajelor pe baza niciunuia.
- Ține rezultatul detectorului în afara constatărilor de abatere. Cere schițe, istoric de versiuni sau [[oral-assessment|susținere orală]], pentru că scorurile pe text întreg se mișcă la o singură rescriere.

**Pentru cercetători**

- Raportează detectarea la nivel de propoziție, precum și la nivel de text, și raportează rezultatele sondelor alături de statisticile de acord.
- Măsoară pentru ce au folosit studenții instrumentul, nu doar cât de des. Scopul a separat un decalaj PISA de 12 puncte la frecvență egală.
- Testează durabilitatea dincolo de patru săptămâni, cu rezultate de sfârșit de an sau externe. Testele imediate supraestimează efectele tutoratului de aproximativ trei ori.

## Idei greșite frecvente

- **„Un tutor de IA predă ori de câte ori studenții au acces.”** Nouăzeci și șase la sută dintre studenți au încercat Khanmigo; studentul median i-a cerut ajutorul în 17% dintre sesiunile în care a apărut o greșeală. Disponibilitatea și dozajul sunt variabile diferite.

- **„Un acord ridicat cu examinatorii înseamnă că un corector este fiabil.”** Paisprezece din 22 de modele au putut fi deplasate cu mai mult de 5% din scală printr-o notă în răspuns, iar o etichetă despre student a ridicat notele în 28 din 66 de perechi model-sarcină.

- **„Detectarea poate spune ce propoziții a scris IA.”** F1 la nivel de propoziție a scăzut la 0.88, recall-ul a coborât la 0.60 după o singură rescriere în stilul studentului, iar textul scris după utilizarea chatbotului, fără material copiat, a fost citit ca uman în 94.6% din cazuri.

- **„[[ai-literacy|Alfabetizarea]] critică în IA poate aștepta până la universitate.”** Utilizarea crește în fiecare an de la 12 la 17, în timp ce fiabilitatea percepută rămâne constantă, iar un atelier de două ore în clasele 8–9 a schimbat comportamentul de formulare a prompturilor și de urmărire două zile mai târziu.
