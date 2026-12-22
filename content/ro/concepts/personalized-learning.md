---
title: "Învățarea personalizată"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/personalized-learning"
source_updated: "2026-11-30T08:26:04-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [adaptive-learning, intelligent-tutoring, student-modeling, knowledge-tracing, cognitive-diagnosis, scaffolding, student-experience, learning-analytics, formative-assessment, summative-assessment, generative-ai, edtech-platform, higher-ed, online-teaching-and-learning, recommender-systems-and-learning-paths]
connected_faqs: [ai-tutor-memory]
connected_articles: [aybar-bellido-genai-individualization-sustainable-higher-ed-2026, bespoke-industry-personalized-lecture-videos-2026, prompt-engineering-personalization-ai-teaching-assistant-2026, turano-ai-tutoring-not-a-monolith-2026, mishra-control-vs-agency-history-2025, khalifeh-redefining-personalized-learning-ai-2026, zhao-deeptutor-agentic-personalized-tutoring-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, ai-powered-personalized-learning-elementary-fractions-2026, ai-coaching-rl-skill-development, personalized-ai-generated-videos-preference-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, graph-its-adaptive-algorithms-2026, instructor-ai-roles-chatgpt-formative-assessment-2026, marked-pedagogies-linguistic-bias-writing-feedback, alsheikh-mapping-ai-integration-higher-education-2026, riedmann-reinforcement-learning-education-review-2026, student-reception-genai-analogies-computing-2026, personalization-paradox-adaptive-learning-emotions-2026, personapath-personalized-learning-paths-2026, govea-sotomayor-personalized-learning-meta-analysis-2026, nawarathne-genai-learning-styles-2026, beauchamp-teacher-ai-interaction-word-problems-2026, niyazova-gamified-ai-personalized-learning-meta-analysis-2026, mccarthy-blending-role-student-characteristics-blended-2026, qian-empirical-validation-generative-personalized-education-2026, nunez-one-size-not-fit-all-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Învățarea personalizată** — adaptarea experiențelor educaționale la [[student-modeling|profilurile individuale ale învățăceilor]], inclusiv cunoștințele anterioare, ritmul de învățare, preferințele și stările [[affective-computing|afective]]. IA permite personalizarea la scară, deși decalajul dintre *personalizarea de sistem* și *personalizarea percepută de învățăcel* rămâne o provocare de măsurare nedeslușită. Alături de [[adaptive-learning|învățarea adaptativă]] și [[intelligent-tutoring|tutoratul inteligent]], este unul dintre membrii pe latura de aplicație ai familiei [[student-modeling|modelării învățăcelului și instruirii adaptive]] — consumă modele ale învățăcelului pentru a adapta instruirea.

## Întrebări de reflecție

- Când te gândești la „învățarea personalizată”, îți imaginezi conținut adaptat la ritmul unui învățăcel sau la obiectivele pe care acesta le alege? Acestea sunt profund diferite (rezultate uniforme prin trasee variate vs. rezultate diverse). Pe care o prețuiești mai mult și de ce?
- Învățarea personalizată (obiectivul) este distinctă de învățarea adaptativă (un mecanism). Poți gândi o personalizare care nu implică adaptare în timp real — și mai contează ea oare?
- Un sistem poate adapta fără ca învățăcelul să se simtă vreodată recunoscut. Când ai trăit experiența de a fi „personalizat pentru” fără a te simți cu adevărat cunoscut? Care este diferența?
- Adaptarea dusă prea departe poate ține învățăceii captivi în așteptări scăzute. Cum ar putea o adaptare bine intenționată a IA să coboare accidental plafonul pentru un învățăcel?
- Personalizarea are nevoie de date detaliate despre învățăcel; intimitatea are nevoie de minimizarea datelor. Unde tragi linia între „suficiente date pentru a adapta” și „atât de multe încât învățăcelul este expus”?
- Ce ar trebui să rețină o IA despre tine de-a lungul sesiunilor pentru a-ți personaliza cu adevărat învățarea — și care sunt riscurile ca ea să rețină aceste lucruri?

## Introducere

Adaptarea experiențelor educaționale la profilurile individuale ale învățăceilor, inclusiv [[prior-knowledge|cunoștințele anterioare]], ritmul de învățare, preferințele și stările afective. IA permite personalizarea la scară, deși decalajul dintre *personalizarea de sistem* și *personalizarea percepută de învățăcel* rămâne o provocare de măsurare nedeslușită.

- **[[mishra-control-vs-agency-history-2025|Mishra et al.]]** disting două forme de personalizare cu rădăcini istorice adânci — rezultate uniforme atinse prin trasee variate (de la mașinile de [[teacher-role|predare]] ale lui Skinner la tutoratul de stăpânire în stil Khan Academy) vs. rezultate diverse, alese de învățăcel — care se suprapun tensiunii din domeniu dintre control și agentivitate.
- **Personalizarea poate fi obținută generând materialul, nu găsindu-l.** DagFlow-AI generează seturi de date statistice sintetice potrivite interesului declarat al unui student, obiectivelor de învățare ale cursului și nivelului de competență vizat, o potrivire tripartită pe care autorii susțin că seturile de date reale o satisfac rar ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]). Limita este încorporată: datele sintetice nu pot preda colectarea datelor, măsurarea sau proiectarea studiului, așa că instrumentul completează datele reale în loc să le înlocuiască.

## Arhitecturi pentru personalizarea condusă de IA

### Memorie longitudinală (PersonaVLM → educație)

Nie et al. (2026) au dezvoltat o arhitectură de memorie pe termen lung [[multimodal|multimodală]] (PersonaVLM) care menține consecvența personaei de-a lungul interacțiunilor. Mapată pe educație, aceasta permite sisteme de tutorat care își amintesc [[misconceptions|ideile greșite]] ale unui învățăcel, explicațiile preferate și istoricul progresului de-a lungul sesiunilor — abordând un deficit critic al tutorilor [[conversational-ai|chatbot]] fără stare.

### Substrat de personalizare nativ agentic (DeepTutor)

Zhao et al. (2026) proiectează fiecare funcție a [[zhao-deeptutor-agentic-personalized-tutoring-2026|DeepTutor]] astfel încât să împărtășească un substrat comun de personalizare, în loc să atașeze personalizarea pe instrumente reactive. Această arhitectură asigură coerență între modalități: același profil al învățăcelului conduce [[problem-solving|rezolvarea de probleme]], [[automated-question-generation|generarea de întrebări]] și scrierea colaborativă.

### Personalizare socială multi-agent (MAIC)

Yu et al. (2024) personalizează nu doar conținutul, ci și *contextul social*. Arhetipurile de colegi (Buză de clasă, Gânditor profund, Notarist, Minte iscoditoare) creează dinamici variate de învățare între egali, potrivite nevoilor individuale ale învățăceilor.

### AutoML pentru portretele învățăceilor

Personalizarea este un obiectiv central pentru îmbunătățirea calității educației, însă procesarea datelor eterogene despre comportamentul de învățare provenite din multiple surse rămâne o provocare. Un cadru de căutare a arhitecturilor cognitive neuronale personalizate, condus de [[machine-learning|învățarea automată]] automatizată, construiește portrete ale învățăceilor și generează modele de diagnostic pentru profiluri eterogene de învățăcel, integrând date multimodale pentru a depăși rezultatele statice ale examenelor.

O bază de cunoștințe statică nu poate personaliza: ontologiile evoluează lent și tratează slab incertitudinea, așa că arhitectura potrivește reprezentarea la tipul de cunoștințe — declarative la ontologii, procedurale la reguli, incerte la ontologii fuzzy sau probabilistice, implicite la [[learning-analytics|analitica învățării]] și învățare automată — și preferă un sistem de ontologii mici mapate unui model monolitic ([[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova, 2026]]).

## Relația cu învățarea adaptativă și tutoratul inteligent

Învățarea personalizată este adesea confundată cu [[adaptive-learning|învățarea adaptativă]], dar nu sunt același lucru. **Învățarea adaptativă** se referă la *mecanism* — un sistem care ajustează conținutul, ritmul și dificultatea în timp real pe baza unui model al învățăcelului. **Învățarea personalizată** este *obiectivul mai larg* — adaptarea întregii experiențe de învățare (conținut, trasee, ritm, preferințe, obiective) la un individ, din care adaptarea în timp real este o singură implementare. Sistemele adaptive sunt un *mijloc* spre personalizare, dar personalizarea poate fi obținută și prin profiluri statice ale învățăcelului, trasee bazate pe alegere sau adaptare făcută de un tutor uman, care nu se adaptează în timp real.

O revizuire PRISMA 2020 a 22 de intervenții din învățământul superior plasează sprijinul pentru învățarea personalizată și traseele adaptive printre cazurile dominante de utilizare a IA, însă cele mai multe implementări au îmbunătățit practica existentă în loc să o transforme ([[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh et al. (2026)]]).

[[intelligent-tutoring|Tutoratul inteligent]] se situează între ele: sistemele de tutorat inteligent sunt platformele *adaptative* canonice care oferă instruire personalizată printr-o modelare structurată a elevului, în timp ce tutorii bazați pe [[llm|LLM]] personalizează conversațional. Toate trei sunt membrii pe latura de aplicație ai familiei [[student-modeling|modelării învățăcelului și instruirii adaptive]] — consumă reprezentările învățăcelului produse de [[student-modeling|modelarea elevului]], [[knowledge-tracing|urmărirea cunoașterii]] și [[cognitive-diagnosis|diagnoza cognitivă]] pentru a decide ce să predea în continuare. Distincția contează pentru evaluare: studiile care etichetează un sistem drept „adaptativ”, „personalizat” sau „individualizat” în mod interschimbabil (vezi mai jos) pot ascunde dacă beneficiul revendicat provine din adaptare în timp real, din alegerea învățăcelului sau din adaptarea conținutului.

O revizuire sistematică din 2026 a 61 de studii din învățământul superior dă acestei distincții o margine empirică. Controlul dirijat de învățăcel, adică studenții decideau când, ce și cum să întrebe, a fost codificat în 46 de studii (75.4%). Sistemele construite special sau personalizate pentru curs au apărut în 10 (16.4%), iar adaptarea documentată condusă de sistem în cinci (8.2%); analiza de sensibilitate a revizuirii a lăsat unul ([[aybar-bellido-genai-individualization-sustainable-higher-ed-2026|Aybar-Bellido et al., 2026]]). Cea mai mare parte din ceea ce literatura numește învățare personalizată este acces flexibil la un asistent general, nu un model al învățăcelului.

## Provocări de măsurare

- **Personalizare de sistem vs. percepută** — Un sistem poate adapta fără ca învățăcelul să se simtă recunoscut
- **Validitate longitudinală** — Beneficiile personalizării pot scădea dacă profilurile devin învechite sau suprapotrivite
- **Riscuri de [[equity-in-ai-education|echitate]]** — Supra-personalizarea poate bloca învățăceii în trasee cu așteptări scăzute

- **Riscuri de părtinire** — Condiționarea pe atributele studentului poate codifica un stereotip: cu eseurile ținute constante, feedbackul pentru studenții marcați de rasă, limbă sau dizabilitate a devenit mai laudativ și mai puțin critic ([[marked-pedagogies-linguistic-bias-writing-feedback|Tan, Phalen & Demszky (2026)]]).

## Personalizarea și evaluarea

Personalizarea și [[assessment|evaluarea]] sunt strâns cuplate în învățarea condusă de IA. Personalizarea adaptativă depinde de măsurarea [[formative-assessment|formativă]] continuă a ceea ce știe un învățăcel (prin [[knowledge-tracing|urmărirea cunoașterii]], [[student-modeling|modelarea elevului]] și [[cognitive-diagnosis|diagnoza cognitivă]]) pentru a decide ce să adapteze în continuare — astfel încât fiabilitatea semnalului de [[assessment|evaluare]] constrânge direct calitatea personalizării. Invers, când [[summative-assessment|evaluarea sumativă]] este personalizată pentru fiecare învățăcel, [[bias-mitigation|echitatea]] și comparabilitatea devin mai greu de stabilit. [[research-methods-aied|Cercetarea]] avertizează împotriva supra-adaptării la semnale superficiale sau zgomotoase: sistemele [[adaptive-learning|adaptive]] care măsoară greșit un învățăcel pot personaliza în moduri care reduc învățarea în loc să o sprijine, iar studenții nativi în IA a căror [[self-assessment|autoevaluare]] este nesigură (o „bază cognitivă absentă”) sunt mai greu de modelat corect.

## Personalizarea în era IA

Cea mai puternică dovadă că această preocupare nu este ipotetică vine dintr-un [[personalization-paradox-adaptive-learning-emotions-2026|studiu longitudinal în trei valuri pe 486 de studenți chinezi (Li, Lin & Qiu, 2026)]]. El a constatat că, cu cât studenții percepeau mai personalizat mediul lor adaptativ bazat pe IA, cu atât era *mai scăzută* [[self-regulated-learning|învățarea lor autoreglată]]. Studiul numește acest lucru „paradoxul personalizării”. Schimbările în emoțiile academice au purtat cea mai mare parte a efectului: întâlnirea cu mediul adaptativ a prezis mai puțină bucurie și mai multă [[anxiety-and-stress|anxietate]] și plictiseală, iar aceste schimbări emoționale au explicat împreună aproximativ jumătate din asocierea dintre personalizare și reducerea autoreglării. [[ai-literacy|Alfabetizarea în IA]] a amortizat dauna, slăbind asocierea emoțională negativă până la nesemnificativitate la niveluri ridicate de alfabetizare. Personalizarea pare deci să cumpere potrivire adaptativă cu prețul activității de [[regulation|reglare]] proprii a învățăcelului, iar studiul indică experiența emoțională — nu doar încărcarea cognitivă — drept canalul prin care se plătește acest preț.

Acolo unde diagnoza din spatele unui traseu este validată, personalizarea se plătește prin reducerea încărcării, nu prin acoperire mai mare: remedierea pe calea cea mai scurtă a avut în medie 3.82 pași și a redus timpul de studiu cu 22.0% (57.6 față de 73.8 minute), încărcarea cognitivă purtând 53.7% din efectul de post-test ([[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng & Huang, 2026]]).

Dovezile pentru instrument pot fi ele însele negative la scară mică: într-un trial de cinci zile pe fracții la școala primară (n final = 22), grupul cu practica obișnuită a arătat câștiguri de înțelegere semnificativ mai mari decât grupul cu Mathbot adaptativ bazat pe IA, iar autorii semnalează confuziile legate de nivelul clasei, ghicitul și costul licențierii ca limite — o etichetă „adaptativ” nu poartă niciun efect ([[ai-powered-personalized-learning-elementary-fractions-2026|Holman (2024)]]).

[[reinforcement-learning|Învățarea prin întărire]] este un mecanism distinct de personalizare, iar [[riedmann-reinforcement-learning-education-review-2026|Riedmann, Schaper & Lugrin (2025)]] îi cartografiază bilanțul empiric: revizuirea lor [[meta-analysis-systematic-review|PRISMA]] a 89 de studii despre RL în educație constată că personalizarea prin RL se concentrează în [[higher-ed|învățământul superior]] și în [[math-education|educația matematică]], adaptarea fiind implementată în principal ca programare a conținutului (n = 53) sau ca personalizare legată de îndrumare, precum indicii și feedbackul (n = 36). Ei raportează că politicile RL bat cel mai des baseline-urile neadaptative la adaptarea legată de îndrumare și la variabilele [[affective-computing|afective]] (63% din studiile testate) și că câștigul de învățare — în special câștigul normalizat — a fost cea mai eficace sursă de recompensă — o îndrumare practică pentru proiectarea semnalelor de recompensă care personalizează spre învățarea autentică, nu spre [[student-engagement|implicare]].

[[ai-coaching-rl-skill-development|Wang et al. (2026)]] arată că obiectivul recompensei este el însuși o alegere de personalizare: un coach RL antrenat pe competența independentă a învățăcelului a redus timpul pe tur cu 27.9% (p = 0.005), acolo unde estomparea bazată pe reguli nu a produs nicio schimbare fiabilă, iar autorii susțin că agenții de codificare optimizați pentru performanța sarcinii nu au niciun stimulent pentru ceea ce reține omul.

Bernstein și Sibia (2026) ascut distincția dintre personalizarea interesului și personalizarea expertizei: analogiile [[generative-ai|GenAI]] potrivite interesului au fost raportate ca mai captivante și mai memorabile, dar nu uniform mai credibile, iar unii studenți au preferat explicația tehnică generică chiar și atunci când analogia li se potrivea interesului declarat, pentru autonomie și completitudine ([[student-reception-genai-analogies-computing-2026|Bernstein et al., 2026]]). Recomandarea lor de proiectare este să personalizezi prin structura domeniului-sursă și să întrebi studenții ce știu deja, nu doar ce îi interesează, fiindcă familiaritatea cu un domeniu-sursă este ceea ce îi permite unui învățăcel să inspecteze analogia. Ei recomandă de asemenea să le ofere învățăceilor control asupra personalizării printr-un meniu de analogii, printr-o opțiune de activare sau oferind versiunile generică și personalizată împreună. Sidorkin (2026) documentează o altă împerechere, la nivelul materialelor de curs, nu al explicațiilor individuale: lecturile săptămânale generate la cerere pentru un curs de conducere educațională la nivel de masterat au fost adaptate simultan după interes (sector, rol profesional, exemple locale) și după nivelul de înțelegere (ritm, definiții, profunzime). Jurnalele rezultate împărtășeau o coloană vertebrală comună (similaritate cosinus TF-IDF de 0.50 până la 0.61), pe care el o citește ca pe un șablon cu butoane reglabile, nu ca pe o rescriere completă pentru fiecare învățăcel. Lecturile generate arată că adaptarea a fost structurală, dar inegală ca intensitate: marcatorii de adaptare la nivel de artefact au avut în medie 52.24 la 10,000 de cuvinte și au variat între 38.74 și 74.29 între jurnale, în timp ce prompturile orientate spre înțelegere au produs de 3.4x până la 8.7x mai mult [[scaffolding|sprijin de tip schelă]] definițional decât textul explicativ de bază.

O a treia axă a personalizării este *obiectivul*, iar acesta este inputul pe care planificatorii IA îl tratează cel mai prost. [[personapath-personalized-learning-paths-2026|Liu et al. (2026)]] au împerecheat 2,000 de personae sintetice de învățăcel cu un graf de prerechizite de 347 manuale și 4,092 concepte și au cerut zece LLM-uri să planifice, pas cu pas, ce cunoștințe ar trebui să studieze un învățăcel pentru a ajunge la o unitate-țintă declarată. Modelele au produs curricule structural solide — DeepSeek-V3.1 a atins 90.9% la validitatea prerechizitelor și a [[hallucination-risk|halucinațiilor]] — eșuând însă în a le adapta la învățăcel. Adaptivitatea a atins cel mult 44.7%, rata finală de promovare a DeepSeek-V3.1 a fost 29.5% în învățământul de bază și 14.6% în învățământul superior, iar eliminarea câmpului de stăpânire din persona a costat până la 26.1 puncte procentuale de adaptivitate, lăsând validitatea aproape neschimbată. Generarea întregului traseu dintr-o singură trecere, în loc de interactiv, a ridicat validitatea cu până la 30.8 puncte, reducând adaptivitatea cu 28.8. Afirmația „personalizat” este o afirmație despre reacția la starea unui învățăcel, iar variabila de stare este partea de care acești planificatori se pot lipsi cel mai ușor — un omolog computațional al preocupării de măsurare de mai sus.

O a patra axă este *publicul*, nu învățăcelul individual: [[bespoke-industry-personalized-lecture-videos-2026|Bespoke]] regenerează o prelegere existentă pentru un grup profesional numit (sănătate, finanțe sau energie), iar evaluatorii săi experți au notat versiunile încadrate pe industrie cu 0.32 puncte mai sus la profunzimea personalizării (3.97 față de 3.65), în timp ce calibrarea pe public a rămas în urmă (3.52). Adaptarea la o cohortă, nu la un învățăcel, este o formă de personalizare mai ieftină și mai tractabilă, însă [[rubrics|rubrica]] care a măsurat-o a evaluat potrivirea judecată, nu rezultatele învățăceilor.

Personalizarea poate depăși un prezentator uman: într-un curs online mare (493 de respondenți), studenții au clasat videoclipurile personalizate generate de IA deasupra celor înregistrate de oameni, nepersonalizate (rang mediu 2.26 față de 2.69), iar 88.4% au clasat pe primul loc un videoclip personalizat, față de 73.8% pentru cele înregistrate de oameni ([[personalized-ai-generated-videos-preference-2026|Tomlinson et al. (2026)]]).

Personalizarea poate reuni, de asemenea, toate cele trei variabile ale învățăcelului într-o singură conductă, pe o platformă reală de limba a doua: [[gharahighehi-personalized-second-language-learner-preferences-2026|Gharahighehi et al. (2026)]] combină modele de preferință, competență lingvistică și implicare pe jurnalele NedBox de la 7,346 de învățăcei.
Ei clasează materialele cu sistemul de recomandare ușor EASE (AUROC 0.955), reclasează top-10 după estimările de competență DeepIRT (cel mai bun MCC 0.34) și filtrează elementele pe care o pădure de supraviețuire le semnalează cu risc ridicat de abandon (C-index 0.662).
Dificultatea de intrare a fiecărui învățăcel este stabilită la nivelul pentru care probabilitatea prezisă a unui răspuns corect este cea mai apropiată de 0.75.

Preferința pe care o citește un sistem de personalizare poate fi una pe care el însuși a produs-o. În două experimente de laborator cu 61 de studenți la inginerie, preferința pentru recomandări similare a urmat ceea ce li se servise participanților: mediana 4.5 în cohorta fără precizie, față de 6.0 în ambele cohorte cu clasament precis. Mutarea întrebării despre preferință înainte, nu după sarcină, a deplasat-o și ea, 3.0 față de 6.0 în cohorte de 15 și 16. Un [[recommender-systems-and-learning-paths|sistem de recomandare]] care se adaptează la preferința declarată se potrivește parțial pe expunerea pe care a creat-o ([[songer-choice-diversity-educational-recommender-systems-2024|Songer and Yamamoto, 2024]]).

**IA generativă redeschide întrebarea stilurilor de învățare fără a o soluționa.** [[nawarathne-genai-learning-styles-2026|Nawarathne, Haddela and Kodagoda (2026)]] au revizuit 41 de studii care mapează IA generativă pe VARK, Kolb, Felder-Silverman și Honey & Mumford și au constatat că valoarea stă în flexibilitatea multimodală — același conținut în mai multe formate simultan — nu în potrivirea unei preferințe fixe de stil. Revizuirea consemnează și critica de lungă durată potrivit căreia teoriile stilurilor de învățare nu au dovezi empirice solide.
## Cât de puternice sunt dovezile

Singura estimare agregată disponibilă aici provine dintr-o [[meta-analysis-systematic-review|meta-analiză]] a patru studii controlate care acoperă 420 de studenți, toate din învățământul superior de informatică și inginerie ([[govea-sotomayor-personalized-learning-meta-analysis-2026|Govea Sotomayor & García Ortiz, 2026]]). Efectul agregat cu model de efecte aleatoare este mare, *g* = 1.01 (IC 95% 0.33–1.68), iar acest număr ar trebui citit ca o precauție, nu ca un titlu. Cu patru studii, ajustarea Hartung-Knapp lărgește intervalul la −0.10 până la 2.11 (*p* = .063), care include absența efectului.

Eterogenitatea este severă: *Q*(3) = 25.20, I² = 88.8%, τ² = 0.41. Intervalul de predicție de 95%, −0.42 până la 2.43, înseamnă că o nouă implementare ar putea produce plauzibil un rezultat nul sau negativ. Două dintre cele patru studii prezentau un risc serios de părtinire și purtau 53% din pondere. Părtinirea de publicare nu a putut fi evaluată, fiindcă testele obișnuite cer cel puțin zece studii.

Certa GRADE a fost evaluată ca foarte scăzută. Citirea onestă este că estimarea punctuală este mare, iar intervalul prea incert pentru a acționa pe baza lui. Rezultatul agregat a fost performanța academică la cursuri de informatică și inginerie, nu învățarea în sens larg. Afirmațiile că personalizarea prin IA funcționează ar trebui să poarte acest calificativ, fiindcă aceasta este cea mai subțire bază pe care se sprijină dovezile.

## Micro-personalizare condiționată de prompt

[[prompt-engineering-personalization-ai-teaching-assistant-2026|Basu, Kakar & Goel (2026)]] arată că decalajul dintre personalizarea de sistem și cea percepută poate fi abordat la nivelul răspunsului. Cadrul lor pentru tutorul [[llm|LLM]]/[[rag|RAG]] Jill Watson combină preferințele alese de învățăcel (abstractizare, verbozitate, percepție, procesare, înțelegere) cu cerința cognitivă inferată de sistem ([[cognitive-diagnosis|taxonomia lui Bloom]]) pentru a produce 96 de micro-profiluri adaptate la fiecare interacțiune prin [[prompt-engineering|condiționare structurată de prompt]] — fără reantrenare, fără redactare [[discipline-specific-aied|specifică domeniului]]. Este un hibrid de [[adaptive-learning|adaptabilitate]] (selectarea preferinței conduse de învățăcel) și adaptivitate (evaluare cognitivă condusă de sistem), arătând că personalizarea *modului* în care este prezentat conținutul poate fi în același timp scalabilă și perceptibilă pentru învățăcei.

## Ambiguitate terminologică

O problemă recurentă este că „învățarea personalizată” este un termen-umbrelă larg și vag definit. Revizuirile sistematice ([[khalifeh-redefining-personalized-learning-ai-2026|Khalifeh et al., 2026]]) constată că [[adaptive-learning|învățarea adaptativă]], instruirea individualizată, învățarea customizată și învățarea personalizată sunt folosite interschimbabil, fără o definiție acceptată universal — o sursă de ambiguitate conceptuală care complică sinteza cercetării și practica bazată pe dovezi. Domeniul cere tot mai mult un cadru și o definiție unificate, astfel încât „personalizat” să denote o afirmație precisă, susținută de dovezi, nu o etichetă vagă (un punct întărit de o [[limitations-in-aied-research|critică a folosirii slabe a constructelor]]).

## Implicații pentru practică

**Pentru instructori**

- Întreabă ce anume se adaptează înainte de a crede cuvântul „personalizat”: conținutul, secvența, ritmul, afectul sau prezentarea. Diferite adaptări poartă dovezi diferite, iar doar unele au rezultate de învățare atașate.
- Preferă sistemele care scurtează traseul în locul celor care adaugă conținut. Beneficiul măsurat în studiul de remediere a fost cu 22% mai puțin timp de studiu, nu mai multă acoperire.
- Păstrează părțile disciplinei pe care un set de date generat nu le poate furniza — colectarea datelor, măsurarea, proiectarea studiului — ca muncă reală, și lasă personalizarea să opereze pe practica din jurul lor.

**Pentru dezvoltatori**

- Raportează rezultatele de învățare, nu doar implicarea și afectul. Constatarea din sondaj că câștigul de învățare este măsura cea mai rar raportată descrie ce livrează acum domeniul, nu un șablon de copiat.
- Distinge calitatea generării de calitatea adaptării în propria evaluare, raportându-le ideal separat, fiindcă o validitate puternică a prerechizitelor poate coexista cu o adaptivitate sub 50%.
- Tratează obiectivul recompensei ca o alegere de personalizare în sine: un coach RL antrenat pe competența independentă a învățăcelului a redus timpul pe tur cu 27.9% (p = 0.005), acolo unde estomparea bazată pe reguli nu a produs nicio schimbare fiabilă.

**Pentru cercetători**

- Oprește confundarea personalizării cu adaptarea în constructele pe care le măsori și spune explicit ce mecanism a produs efectul.
- Raportează câștigul normalizat de învățare ca rezultat primar; raritatea lui în literatură este un gol de închis, nu o convenție de moștenit.

## Idei greșite frecvente

**„Învățarea personalizată și învățarea adaptativă sunt același lucru.”** Sistemele adaptive sunt un *mijloc* spre personalizare, nu definiția ei. Personalizarea poate fi obținută la fel de bine prin profiluri statice ale învățăcelului, trasee bazate pe alegere sau adaptare făcută de un tutor uman, care nu se adaptează niciodată în timp real. Tratarea celor două ca sinonime face ca o școală care oferă o alegere bogată învățăcelului, dar niciun motor adaptativ, să pară nepersonalizată, și face ca un exercițiu strict adaptativ să pară mai centrat pe învățăcel decât este.

**„Personalizarea se plătește prin acoperirea unui teren mai mare.”** Acolo unde diagnoza din spatele unui traseu este într-adevăr validată, ea se plătește prin *reducerea încărcării, nu prin acoperire*: remedierea pe calea cea mai scurtă a avut în medie 3.82 pași și a redus timpul de studiu cu 22.0% (57.6 față de 73.8 minute), încărcarea cognitivă purtând efectul. Beneficiul constă în mai puțini pași inutili, nu în mai mult conținut pe oră.

**„Un model care poate genera un [[curriculum-design|curriculum]] coerent îl poate și personaliza.”** Generarea și adaptarea sunt capacități diferite, iar decalajul dintre ele este mare. Generatorii de curriculum au fost puternici la validitatea prerechizitelor și a halucinațiilor — DeepSeek-V3.1 a obținut 90.9% — dar slabi la adaptarea la învățăcel: adaptivitatea a atins cel mult 44.7%, iar rata finală de promovare a DeepSeek-V3.1 a scăzut la 29.5% în condiția de bază. Validitatea prerechizitelor nu este personalizare.

**„Generarea materialului elimină constrângerea impusă de conținutul real.”** Generarea relaxează o constrângere și nu le poate relaxa pe celelalte. [[arthur-dagflow-agentic-synthetic-data-statistics-2026|DagFlow-AI]] generează seturi de date statistice sintetice potrivite interesului declarat al unui student, obiectivelor cursului și nivelului de competență vizat — o potrivire tripartită pe care seturile de date reale o satisfac rar — dar autorii săi declară limita fără ocolișuri: datele sintetice nu pot preda colectarea datelor, măsurarea sau proiectarea studiului, așa că instrumentul completează datele reale în loc să le înlocuiască.

**„[[learning-gains|Câștigurile de învățare]] raportate sunt cele care validează aceste sisteme.”** În studiile despre RL și personalizare parcurse aici, politicile au bătut cel mai des baseline-urile neadaptative la adaptarea legată de îndrumare și la variabilele afective (63% din studiile testate), în timp ce câștigul de învățare — în special câștigul normalizat — a fost rezultatul *cel mai rar* raportat. O literatură care raportează mult mai des implicarea și afectul decât învățarea nu este o dovadă că învățarea domină.
