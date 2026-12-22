---
title: Graf de cunoștințe
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/knowledge-graph"
source_updated: "2026-11-19T13:45:26-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-education, curriculum-design]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, student-modeling]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_resources: [context-aideatext]
connected_concepts: [adaptive-learning, knowledge-tracing, intelligent-tutoring, cognitive-diagnosis, student-modeling, learning-analytics, curriculum-design, learning-design, generative-ai, llm, rag, agentic-ai, ai-technologies, recommender-systems-and-learning-paths]
connected_articles: [incipit-axiom-grounded-scaffolding-literary-creation-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, learnity-graphs-lifelong-learning-framework-2026, veriforge-narrative-drafting-scaffolding-2026, quantum-education-its, multimodal-knowledge-graph-educational-reasoning, coursegraph-cs-course-comparison-2026, proprl-prerequisite-relation-learning, knowledge-gap-detection-ai-tas, visual-query-tracer-declarative-logic-learning, fair-explainable-edu-recommendations, hybrid-cf-kg-recommendation-multimodal-teaching-2026, xie-hillm-cd-2026, graph-its-adaptive-algorithms-2026, cogevol-learning-environment-generation-2026, ai-multifactorial-virology-lab-teaching-2026, segarra-student-misalignment-chatbot-2026, ben-chaabene-neuro-symbolic-synergy-education-survey-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Graf de cunoștințe** — o reprezentare structurată a conceptelor și a relațiilor dintre ele, folosită pentru a modela cunoașterea de domeniu, înțelegerea studentului și dependențele de învățare în sistemele de [[ai-education|IA în educație]]. Grafurile de cunoștințe permit sistemelor de IA să raționeze despre ce știu studenții, ce trebuie să învețe în continuare și cum se raportează conceptele între ele.

## Întrebări de reflecție

- Un graf de cunoștințe surprinde nu doar conceptele, ci și relațiile dintre ele — prerequisite, similaritate, ierarhie. De ce ar putea cunoașterea modului în care se raportează conceptele să fie mai utilă unui sistem adaptiv decât o listă plată de competențe?
- Cum arată relațiile de prerequisite într-un domeniu ca al tău? Te poți gândi la un subiect în care studenții se luptă în mod recurent pentru că le lipsește un concept fundamental pe care graful l-ar releva?
- Grafurile de cunoștințe sunt folosite pentru a detecta lacune de cunoaștere, acolo unde învățăceilor le lipsesc concepte fundamentale. Cum ar putea scoaterea la iveală a acelei lacune să schimbe ce decide un tutor de IA să predea în continuare?
- Grafurile de cunoștințe pot fi construite manual sau automat de LLM-uri din texte educaționale. Care sunt riscurile de a lăsa o IA să construiască structura conceptuală asupra căreia va raționa apoi un tutor?
- Dacă grafurile de cunoștințe oferă structura de domeniu asupra căreia raționează agenții de IA, ce se întâmplă cu încrederea și acuratețea atunci când graful însuși conține o eroare sau o relație părtinitoare?
- Un graf de cunoștințe este descris ca fiind coloana vertebrală structurală care permite diagnosticarea fină și trasee personalizate. În propria ta [[teacher-role|predare]] sau proiectare, ce ar trebui să surprindă un graf de cunoștințe al disciplinei tale — și ce ar lăsa pe dinafară?

## Introducere

Grafurile de cunoștințe oferă coloana vertebrală structurală pentru multe sisteme educaționale inteligente. Spre deosebire de listele plate de competențe sau concepte, grafurile de cunoștințe surprind relațiile de prerequisite, similaritatea și organizarea ierarhică — esențiale pentru [[adaptive-learning|învățarea adaptativă]], [[knowledge-tracing|trasarea cunoștințelor]] și [[student-modeling|modelarea studentului]].

## Cum sunt folosite grafurile de cunoștințe în AIED

Grafurile de cunoștințe sunt un mecanism structural recurent în [[research-methods-aied|cercetarea]] AIED, îndeplinind mai multe roluri distincte:

- **Modelele de [[knowledge-tracing|trasare a cunoștințelor]]** folosesc grafuri conceptuale pentru a propaga estimările de competență ale studentului între competențe înrudite, îmbunătățind acuratețea predicției atunci când datele sunt rare.
- **Sistemele de [[student-modeling|modelare a studentului]]** valorifică grafurile de cunoștințe pentru a reprezenta semantic ceea ce știu învățăceii, permițând diagnosticarea fină.
- **Platformele de [[adaptive-learning|învățare adaptativă]]** folosesc grafuri de prerequisite pentru a ordona secvențial conținutul și a recomanda trasee de [[personalized-learning|învățare personalizată]].
- **Alegerea algoritmului asupra grafului schimbă rezultatele.** În G4L, propagarea stăpânirii printr-un Graf Evolutiv al Spațiului Cunoașterii cu propagare bayesiană a cunoștințelor a produs +24% cunoaștere măsurată (0.717 → 0.887), față de +5% pentru Teoria Spațiului Cunoașterii și +1% pentru Inducția Dependentă de Distanța Ponderată ([[graph-its-adaptive-algorithms-2026|Csépányi-Fürjes și Kovács, 2026]]).
- **Cadrele de [[cognitive-diagnosis|diagnostic cognitiv]]** precum [[xie-hillm-cd-2026|HiLLM-CD]] construiesc arbori conceptuali din text educațional folosind LLM-uri, eliminând adnotarea manuală.
- **Tutorat augmentat cu graf de cunoștințe:** [[quantum-education-its|ITAS]] folosește un graf de cunoștințe al conceptelor de mecanică cuantică (cu relații de prerequisite explicite) pentru a conduce un sistem de tutorat multi-agent, parcurgând graful pentru a selecta următoarele subiecte pentru materialul contraintuitiv.
- **Modelarea curriculumului și a cursurilor:** [[coursegraph-cs-course-comparison-2026|CourseGraph]] compară structurile cursurilor de informatică între instituții folosind reprezentări grafice; [[learnity-graphs-lifelong-learning-framework-2026|grafurile Learnity]] modelează traseele de [[lifelong-learning|învățare pe tot parcursul vieții]]. Un graf de curs poate fundamenta și predarea însăși: într-un modul de laborator de virologie, asistentul a răspuns doar din acel graf și a direcționat studenții între niveluri de exersare, iar clasa reproiectată a depășit una neschimbată, deși toate cele patru componente au fost introduse împreună ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]).
- **Învățarea relațiilor de prerequisite:** [[proprl-prerequisite-relation-learning|ProPrL]] învață [[recommender-systems-and-learning-paths|relații de prerequisite]] între concepte, formalizând muchiile pe care le codifică grafurile de cunoștințe.
- **Descoperirea învățabilă a prerechizitelor înlocuiește prioritățile experților.** O sinteză de tip survey realizată de [[xu-graph-knowledge-tracing-survey-2026|Xu et al. (2026)]] constată că trasoarele bazate pe grafuri pot învăța structura de prerequisite din datele de răspuns în timpul antrenării, înlocuind prioritățile construite de experți. GKT parametrizează cap-coadă o matrice de adiacență învățabilă, SKT-L învață prerechizitele în timpul antrenării, PKT aplică regularizare L1 pentru a recupera grafuri de prerequisite rare, evaluate față de structuri de referință cu scoruri F1, iar cadrul variațional bayesian al PSI-KT inferă grafuri de prerequisite direcționate care se aliniază cu prerechizitele adnotate de oameni mai bine decât modelele de referință.
- **Detectarea lacunelor de cunoaștere:** [[knowledge-gap-detection-ai-tas|Detectarea lacunelor de cunoștințe]] folosește raționament bazat pe grafuri în asistenții de predare cu IA pentru a identifica unde le lipsesc învățăceilor concepte fundamentale.
- **Raționament [[multimodal|multimodal]] și explicabil:** [[multimodal-knowledge-graph-educational-reasoning|grafurile de cunoștințe multimodale]] extind structura grafului peste modalități de conținut; [[fair-explainable-edu-recommendations|recomandările corecte și explicabile]] combină încorporările de graf de cunoștințe cu modelarea secvențială (un cadru hibrid HKG-GRU).
- **Grafuri structurate instrucțional pentru recomandarea resurselor:** [[hybrid-cf-kg-recommendation-multimodal-teaching-2026|Liu, Sun și Song (2026)]] descompun fiecare entitate de resursă didactică în patru dimensiuni instrucționale (context didactic, nivel cognitiv, caracteristică tehnologică, adaptabilitate culturală), calculează similaritatea semantică dependentă de utilizator pe aceste dimensiuni și o fuzionează cu filtrarea colaborativă printr-un coeficient sensibil la abilitate și progres — codificând structura [[pedagogy|pedagogică]] direct în semnalul de recomandare, în loc să trateze resursele ca pe niște bunuri de consum.
- **Baze de cunoștințe bazate pe ontologii:** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] propune o arhitectură stratificată și hibridă de bază de cunoștințe, fundamentată în logica descrierilor, care înlocuiește modelele clasice ale ITS bazate pe o ontologie unică cu **sisteme de ontologii mapate** — adăugând cunoaștere procedurală (bazată pe reguli), probabilistică/fuzzy și implicită extrasă prin ML — plus un cadru de metadate pentru descrierea, descoperirea și reutilizarea ontologiilor educaționale.
- **[[scaffolding|Sprijin de tip schelă]] și scriere:** [[veriforge-narrative-drafting-scaffolding-2026|Veriforge]] și [[visual-query-tracer-declarative-logic-learning|trasarea vizuală a interogărilor]] aplică structura bazată pe grafuri schițării narative și învățării logicii declarative.
- **Grafuri literare curatoriate de oameni și ce dezvăluie un audit:** [[incipit-axiom-grounded-scaffolding-literary-creation-2026|Incipit]] grafează premise literare — 1,455 de înregistrări de axiome, 1,464 de mapări către 149 de opere și 472 de relații tipizate —, cu [[llm|modele lingvistice]] propunând formulări candidate pe care curatorii umani le-au selectat și fundamentat. Auditul recalculat este la fel de instructiv ca structura sa: fiecare punct final se rezolvă și nu rămâne nicio legătură duplicată sau auto-referențială, totuși 1,448 din cele 1,455 de axiome se mapează la exact o operă (astfel încât reutilizarea între opere este rară), taxonomia de contexte nu își poate separa cele două tipuri de context, iar nicio înregistrare de proveniență nu supraviețuiește, lăsând instantaneul incapabil să își reconstruiască propriul pipeline. Validitatea structurală nu este calitate interpretativă, iar un graf curatoriat fără proveniență nu poate fi nici auditat, nici reîmprospătat.

## Construcția grafurilor de cunoștințe condusă de LLM

Cercetarea recentă explorează folosirea [[llm|LLM-urilor]] pentru a construi automat grafuri de cunoștințe din conținut educațional. Cadrul [[xie-hillm-cd-2026|HiLLM-CD]] folosește pipeline-uri multi-agent bazate pe LLM pentru a genera legături exercițiu–concept și arbori conceptuali ierarhici, reducând dependența de adnotarea expertă. Aceasta se leagă de aplicațiile mai largi ale [[generative-ai|IA generative]] în designul curriculumului și organizarea automată a conținutului, precum și de [[rag|RAG]] (generare augmentată prin recuperare), unde cunoașterea structurată în graf poate îmbunătăți calitatea recuperării față de căutarea plată prin similaritate.

## Relația cu alte concepte

Grafurile de cunoștințe se leagă de [[learning-design|designul învățării]] (definirea a ce să predai), [[curriculum-design|designul curriculumului]] (cum să îl ordonezi) și [[learning-analytics|analitica învățării]] (extragerea de perspective din datele de interacțiune ale studenților). Ele sunt fundamentale pentru sistemele de [[intelligent-tutoring|tutorat inteligent]] care au nevoie de reprezentări structurate ale domeniilor educaționale. Pe măsură ce agenții de IA devin mai comuni în educație, grafurile de cunoștințe oferă structura de domeniu asupra căreia raționează [[agentic-ai|sistemele agentice]] — un tipar întâlnit în [[quantum-education-its|ITAS]] și în asistenții de predare pentru detectarea lacunelor de cunoaștere.

## Implicații pentru practică

**Pentru instructori**

- Întreabă *pentru ce* este folosit graful înainte de a întreba dacă este corect: recomandare, secvențiere de prerequisite sau diagnostic. Dovezile diferă puternic în funcție de utilizare, iar secvențierea de prerequisite are cel mai solid rezultat.
- Când un instrument pretinde secvențiere adaptativă, cere comparația măsurată față de o referință neadaptativă, nu o descriere a structurii de cunoaștere.
- Așteaptă-te la o reutilizare rară între opere și tratează un graf ale cărui entități se mapează unu-la-unu pe surse unice ca pe un catalog cu muchii, nu ca pe o hartă integrată.

**Pentru dezvoltatori**

- Tratează algoritmul de propagare ca pe o decizie de proiectare de prim rang și raportează algoritmul ca parte a intervenției; diferența de +24% față de +5% îi este atribuibilă.
- Auditează dincolo de rezolvabilitate. Testează dacă categoriile sunt separabile și dacă entitățile sunt reutilizate între opere, pentru că curățenia structurală coexistă constant cu o subțirime instrucțională.
- Validează graful față de rezultatele învățării, nu față de statisticile grafului.

**Pentru cercetători**

- Raportează contrastele graf–referință la nivel de algoritm. „Bazat pe graf de cunoștințe” nu este un tratament; strategia de parcurgere este.
- Raportează mapările axiomă–sursă și separabilitatea taxonomiei alături de precizie și recall, întrucât eșecurile de audit de aici au fost invizibile pentru metricile grafice convenționale.

## Idei greșite frecvente

**„Un graf de cunoștințe este o hartă conceptuală cu unelte mai bune.”** Afirmația distinctivă este relațională și computațională: un graf este util pentru că prerechizitele, similaritatea și ierarhia sunt suficient de explicite pentru ca un algoritm să le parcurgă, nu pentru că desenează noduri conectate. Întrebarea operațională care contează cel mai mult este ce algoritm de parcurgere sau propagare rulează asupra grafului, pentru că această alegere este locul unde trăiește de fapt efectul instrucțional.

**„Deținerea grafului este ceea ce îmbunătățește rezultatele.”** Algoritmul asupra grafului schimbă rezultatul. În G4L, propagarea stăpânirii printr-un Graf Evolutiv al Spațiului Cunoașterii cu propagare bayesiană a cunoștințelor a produs **+24% cunoaștere măsurată** (0.717 → 0.887), față de **+5%** pentru o comparație bazată pe Teoria Spațiului Cunoașterii. Aceeași idee generală de spațiu de cunoaștere structurat, rezultat material diferit în funcție de metoda de propagare. Cumpărarea sau construirea unui graf este începutul problemei de proiectare, nu soluția ei.

**„Un graf construit de un LLM care trece un audit structural este un graf validat.”** Validitatea structurală și validitatea instrucțională se despart exact în acest fel. Auditul recalculat al unui astfel de graf a constatat că fiecare punct final se rezolvă și nu rămâne nicio legătură duplicată sau auto-referențială — o structură curată —, totuși 1,448 din cele 1,455 de axiome ale sale se mapează la exact o operă, astfel încât reutilizarea între opere este rară, taxonomia sa de contexte nu își poate separa cele două tipuri de context, iar afirmațiile centrale rămân nedemonstrate. Legăturile moarte și duplicatele sunt eșecurile pe care le prinde un audit automat; reutilizarea subțire și categoriile nediferențiate sunt cele pe care le lasă să treacă.
