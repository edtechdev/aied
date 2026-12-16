---
connected_resources: [playlab]
title: "Dezvoltatori de tehnologie educațională"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-15T20:30:00-05:00"
type: concept
foundations: [educational-development, learning-design]
technology: [learning-analytics, edtech-platform, open-source]
audience: [instructional designers, software developers, learning analytics designers, institutions, educational technology developers]
page_kind: [evaluation]
confidence: high
methods: [design-based-research]
translation_of: "concepts/educational-technology-developers"
source_updated: "2026-11-30T06:42:37-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [edtech-platform, learning-design, curriculum-design, design-based-research, educational-development, open-source, learning-analytics, intelligent-tutoring, human-in-the-loop-ai, human-ai-collaboration, teacher-ai-competency, technology-acceptance-model, universal-design-for-learning, assessment-validity, ai-ed-evaluation, governance, educational-policy-ai, sustainability, privacy]
connected_articles: [moodle-ai-tutoring-deep-learning, learnlm-improving-gemini-learning, savvy-student-attention-video-learning, xai-teachers-trust-edtech-recommendations-2026, oneill-presumed-effective-meta-analysis-2026, a4l-analytics-pipeline, stanbkt-bayesian-knowledge-tracing, instructional-agents-multi-agent-course-gen, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, credential-cognitive-stewardship-ai-assessment, reclaiming-epistemic-agency-co-agency-2026, genai-mindtool-generative-learning, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, vocabulary-difficulty-prediction, shen-sustainable-ai-knowledge-base-cs-education-2026, tuo-armada-multi-agent-debate-overreliance-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Dezvoltatorii de tehnologie educațională** — oamenii și organizațiile care construiesc tehnologie educațională: proiectanți de produs, dezvoltatori de software, ingineri ai învățării, proiectanți de analitică a învățării și companiile edtech, laboratoarele universitare și proiectele [[open-source|open source]] în care lucrează. În [[ai-education|IA în educație]], acesta este rolul care transformă o capacitate a modelului în ceva ce un [[teacher-role|profesor]] sau un învățăcel poate folosi efectiv. El poartă decizii pe care nicio etapă ulterioară nu le mai poate anula: pe ce dovezi se sprijină o afirmație de proiectare, cât de ancorat este un flux de [[learning-analytics|analitică]] sau un sistem de [[intelligent-tutoring|tutorat]] în materialul licențiat al instituției și dacă profesorii și învățăceii sunt incluși în proiectare. Fixează de asemenea ce presupuneri de [[learning-design|proiectare instrucțională]] sunt turnate în valorile implicite și ce se întâmplă cu produsul după ce finanțarea se oprește. În rapoartele de sistem și în studiile de implementare, lecția recurentă este că contextul implementării, nu modelul, este de obicei constrângerea determinantă.

## Întrebări de reflecție

- Dacă meta-analizele care susțin că „IA îmbunătățește învățarea” se bazează pe o metodologie invalidă, așa cum a constatat auditul din [[oneill-presumed-effective-meta-analysis-2026]], pe ce dovezi are voie să se sprijine efectiv o foaie de parcurs de produs?
- Ar trebui ca explicațiile unui algoritm să fie scrise în limbajul curricular al profesorului, chiar dacă asta costă mai mult efort de proiectare decât expunerea importanței caracteristicilor — și cine plătește acel efort?
- Când un instrument este co-proiectat cu studenții, al cui verdict decide: [[learning-gains|câștigurile de învățare]] măsurate sau cei 96% care au spus că vor să fie păstrat?
- Este implementarea locală, cu licență deschisă, o alegere tehnică sau una de guvernanță — și ar trebui ca cerințele de transparență să devină o condiție de achiziție?
- Ce datorează un dezvoltator unei instituții când grantul se termină: un produs întreținut, un depozit care poate fi bifurcat sau o declarație candidă că sistemul nu a fost niciodată o intervenție validată?

## Introducere

Dezvoltatorul se află cu un nivel sub platformă. [[edtech-platform|Platforma edtech]] descrie sistemul implementat și partea interesată în care devine odată ajuns într-o școală sau universitate; dezvoltatorii decid ce face acel sistem. Distincția contează pentru că constatările la nivel de platformă — adoptare scăzută, decalajul de [[equity-in-ai-education|echitate]], frecarea din achiziții — sunt de obicei consecințe ale unor alegeri de proiectare făcute mai devreme, de cineva care nu i-a întâlnit niciodată pe învățăcei.

Rolul este distinct și de vecinii săi. [[learning-design|Proiectarea învățării]] și [[curriculum-design|curriculumul]] proiectează un curs pentru o cohortă cunoscută; un dezvoltator de tehnologie proiectează un produs pe care îl vor folosi multe cursuri, predate de oameni pe care nu i-a întâlnit niciodată — de aceea valorile implicite, configurabilitatea și documentația au greutate pedagogică. [[educational-development|Dezvoltarea educațională]] sprijină personalul didactic al unei instituții din interiorul ei; dezvoltatorii stau în afara sau alături de ea, furnizând instrumentele pe care acel personal este apoi rugat să le adopte. Iar [[design-based-research|cercetarea bazată pe proiectare]] este standardul de dovezi la care astfel de dezvoltatori sunt tot mai des rugați să se ridice: iterativ, contextual și raportat împreună cu propriile limite.

## Cine construiește IA educațională

**Laboratoare de cercetare care construiesc infrastructură publică.** OATutor a fost construit la UC Berkeley ca primul sistem de tutorat adaptiv complet open-source pe principii de [[intelligent-tutoring|ITS]]: un cod de bază cu licență MIT și o bibliotecă de algebră Creative Commons, estimarea stăpânirii prin [[knowledge-tracing|Bayesian Knowledge Tracing]], infrastructură de testare A/B și suport LTI. Motivul existenței sale este o decizie de proiectare — platformele proprietare limitaseră cercetarea [[adaptive-learning|învățării adaptive]] la sisteme închise —, iar ruta sa de autorare este încă una: 16 creatori au produs un curs de algebră universitară în șase luni, după 2.27 ore de instruire.

**Constructorii de modele.** [[learnlm-improving-gemini-learning|Echipa LearnLM (2025)]] reformulează îmbunătățirea unui model pentru învățare ca [[prompt-engineering|urmărire a instrucțiunilor pedagogice]]: comportamentul este stabilit pentru fiecare aplicație prin instrucțiuni de sistem, nu printr-o definiție fixă a [[pedagogy|pedagogiei]], iar evaluatorii experți l-au preferat cu +31% față de GPT-4o și +13% față de Gemini de bază. Punctul practic este că pedagogia depinde prea mult de context pentru a fi definită global; capacitatea utilă este aderența la instrucțiunile pe care le scrie un dezvoltator, măsurată prin scenarii la nivel de conversație, nu prin [[benchmark|repere]] cu o singură replică.

**Arhitecții modelelor de cunoaștere.** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] susține că [[personalized-learning|învățarea personalizată]] are nevoie de mai mult decât de o ontologie statică și propune sisteme de ontologii cartografiate, plus reguli și analitică, în locul arhitecturii clasice de ITS cu patru modele, și un cadru de reutilizare cu opt clase de metadate care urmărește să reducă costul fiecărei construcții noi.

**Inginerii de infrastructură și măsurare.** [[a4l-analytics-pipeline|Bai et al. (2026)]] descriu un flux modular, independent de domeniu, pentru datele de interacțiune ale învățăceilor, validat pe trei asistenți educaționali de IA, în care metodele construite pentru un domeniu s-au extins la altul — infrastructură reutilizabilă de [[learning-analytics|analitică a învățării]], nu un tablou de bord pentru un singur curs. [[stanbkt-bayesian-knowledge-tracing|Pradhan et al. (2026)]] arată cazul complementar: o reimplementare bayesiană a produs o predicție *identică* cu cea a instrumentului consacrat bazat pe estimări punctuale (AUC 0.711), diferind doar prin cost și prin intervalele de credibilitate care fac o comparație de condiții interpretabilă.

**Constructorii din interiorul instituțiilor.** [[moodle-ai-tutoring-deep-learning|Ostrowska et al. (2026)]] încorporează tutoratul cu [[llm|LLM]] într-un LMS existent, în loc să livreze un instrument de sine stătător, coborând pragul de adoptare pe care literatura despre ITS îl numește drept motiv al eșecului sistemelor în practică. [[savvy-student-attention-video-learning|Zhou et al. (2026)]] transformă semnalele de atenție [[multimodal|multimodale]] într-o interfață pe care profesorii o pot citi înainte de a publica un videoclip. [[instructional-agents-multi-agent-course-gen|Instructional Agents]] automatizează primele trei faze ale modelului ADDIE cu agenți specializați pe roluri, iar ablația sa este o lecție de proiectare. Varianta de referință cu un singur agent a obținut cel mai slab scor, Full [[human-ai-collaboration|Co-Pilot]] a depășit varianta autonomă cu 0.5–0.9 puncte, iar absența oricărei diferențe de calitate între backend-uri a făcut ca cel mai ieftin să devină implicit.

## Pe ce se poate sprijini o afirmație de proiectare

**Baza de dovezi este mai slabă decât pare.** [[oneill-presumed-effective-meta-analysis-2026]] a auditat 14 meta-analize care susțin că IA îmbunătățește educația și a constatat că niciuna nu-și justifica afirmațiile: toate în afară de două defineau tratamentul ca instrument, nu ca intervenție pedagogică, 61% din 59 de studii primare verificate aveau probleme de validitate, heterogenitatea era mare oriunde era raportată, analizele moderatoarelor erau subponderate, iar părtinirea de publicare nu a fost evaluată valid niciodată. O [[meta-analysis-systematic-review|meta-analiză]] retrasă încă avea autoritate pentru 60% din lucrările ulterioare eșantionate. Pentru un dezvoltator, „IA îmbunătățește învățarea” este o afirmație despre o categorie de produs, nu un input de proiectare.

**Raportați incertitudinea și costul complet, nu doar acuratețea.** Pentru [[stanbkt-bayesian-knowledge-tracing|StanBKT]], inferența bayesiană nu aduce nimic la predicție și totul la posibilitatea de a spune care efecte au fost credibile. [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]] raportează ablații de recuperare, [[llm-training-and-fine-tuning|ajustare fină]] conștientă de cuantizare, VRAM, energie pe interogare și [[hallucination-risk|halucinație]] măsurată față de resursele deschise recuperate — cu propria rezervă a autorilor că sistemul nu este un tutor validat. Aceasta este disciplina de [[ai-ed-evaluation|evaluare]] care face o afirmație de implementare verificabilă.

**O medie de titlu poate ascunde etapa în care modelul s-a înrăutățit.** GRACE împachetează o arhitectură de bază existentă de [[cognitive-diagnosis|diagnostic cognitiv]] bazată pe graf într-o actualizare continuă: fiecare încorporare de nod de 128 de dimensiuni se împarte într-o jumătate specifică etapei și una generică etapei, astfel încât numărul de parametri și stocarea [[learning-analytics|analitică]] pe entitate rămân fixe pe măsură ce apar studenți și exerciții noi. A depășit ajustarea fină naivă pe majoritatea perechilor set de date–arhitectură de bază (AUC 0.7108 față de 0.7046 pe ASSIST-17), totuși reantrenarea completă a câștigat în continuare la calitatea clasării în majoritatea configurațiilor, iar uitarea medie semnată a fost negativă peste tot — GRACE a pierdut mai multă acuratețe din etapele anterioare decât ajustarea fină pe ASSIST-17 (AF-ACC −0.2093 față de −0.1654). Livrați metrici pe etape ([[liu-graph-continual-learning-cognitive-diagnosis-2026|Liu et al., 2026]]).

## Co-proiectarea cu profesorii și cursanții

**Explicațiile trebuie să vorbească limbajul profesorului.** [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor et al., 2025]] au realizat un experiment în cadrul subiecților cu 41 de profesori de [[chemistry-education|chimie]] pe un instrument de recomandare bazat pe învățare automată: inteligibilitatea, [[trust|încrederea]] și acceptarea au corelat pozitiv, iar explicațiile conduse de domeniu, în limbaj curricular, au produs inteligibilitate, [[trust-calibration|calibrare a încrederii]] și acceptare semnificativ mai mari decât explicațiile bazate pe importanța caracteristicilor. Încrederea a fost și dinamică — mai mulți profesori au spus că doar experiența la clasă o va lămuri —, iar acceptarea a depins de alinierea pedagogică și de reducerea volumului de muncă.

**Indiciile de credibilitate nu sunt dovezi de corectitudine.** Adăugarea de citări și de semnale de autoritate la o dezbatere [[agentic-ai|multi-agent]] a ridicat abandonarea unei judecăți corecte în favoarea poziției IA de la 15.0% la 31.8%, așa că proveniența trebuie să fie verificabilă la punctul de utilizare ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]).

**Co-proiectare la scară instituțională.** [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|AIDA]], la Open University, a fost construit prin șase studii bazate pe proiectare, pe parcursul a 18 luni, cu 498 de studenți și 20 de membri ai personalului. Circa 20% erau inițial sceptici; după utilizarea practică, 96% au vrut să fie păstrat, iar un [[rct]] exploratoriu a găsit de două ori mai mult timp de utilizare, dar nicio diferență semnificativă în datele despre procesul de învățare. Factorii favorizanți au fost organizaționali — sponsorizare la nivel înalt, colaborare între unități, iterare informată de date —, cu lipsuri în capacitatea de gândire sistemică.

## Achiziții, deschidere și după ce finanțarea se oprește

[[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]] furnizează datele de care are nevoie o decizie de achiziție: un prag hardware de 12 GB VRAM, un plafon de acuratețe pentru un model din clasa 7B, energia pe interogare și o ordonare a opțiunilor — mai întâi recuperarea (fără ea, modelul a obținut 52.3%, sub o referință TF-IDF), apoi ajustarea fină, apoi compresia conștientă de cuantizare. Licențierea deschisă este condiția prealabilă pentru a servi un corpus local. [[reclaiming-epistemic-agency-co-agency-2026|Poudyal (2026)]] reformulează aceeași decizie ca guvernanță: cerințele de transparență transformă achiziția în guvernanță epistemologică, contestabilitatea și proveniența devin condiții, iar districtele cu cea mai mică capacitate se confruntă cu cea mai înaltă ștachetă. [[credential-cognitive-stewardship-ai-assessment|Yao (2026)]] adaugă că guvernanța furnizorilor a apărut în doar 29% din 30 de pachete de politici auditate, care specificau mult mai lesne ce poate face IA decât ce dovezi de învățare rămân. [[genai-mindtool-generative-learning|Dabbagh et al. (2026)]] pun întrebarea de proiectare — produsul încurajează învățarea *cu* instrumentul sau descarcă munca cognitivă —, iar [[vocabulary-difficulty-prediction|Nohejl et al. (2026)]] arată schimbul în miniatură: [[explainable-ai|modelul cutie neagră]] cu cel mai bun scor (r > 0.91) era mai puțin explicabil decât cel interpretabil (r > 0.77).

## Implicații pentru practică

**Pentru dezvoltatori și proiectanți**

- Întemeiați o afirmație de proiectare pe un studiu pe care l-ați citit, nu pe o mărime a efectului pe care ați citat-o. Cu 14 meta-analize auditate care eșuează la metodă și una retrasă care încă se propagă, numărul de citări nu este un semnal de validitate.
- Testați autonomia ca variabilă, în loc să o livrați ca upgrade. Rulați ablația: un singur agent, co-pilot, autonom. Rezultatul Instructional Agents a arătat că varianta co-pilot câștigă, așa că implicitul ar trebui să fie cea care a măsurat cel mai bine, nu cea care sună mai capabilă.
- Separați acceptabilitatea de eficacitate în propriul plan de evaluare. Un număr mare de dorințe de păstrare este o constatare reală și nu este o dovadă de învățare, iar amestecarea lor într-un raport este felul în care un produs slab pare puternic.
- Tratați indiciile de credibilitate ca pe o manipulare cu efect măsurat. Adăugarea citărilor a mutat abandonarea unui răspuns corect de la 15.0% la 31.8%, deci expunerea provenienței schimbă judecata utilizatorului — proiectați pentru asta, în loc să presupuneți că informează.

**Pentru instructorii care evaluează un instrument**

- Întrebați cum a fost evaluat instrumentul pe sarcina pentru care intenționați să îl folosiți și dacă evaluarea a fost de tip co-pilot sau autonom. Cele două nu sunt interschimbabile.
- Întrebați când a avut loc evaluarea. Afirmațiile despre capacitate legate de o versiune de model nespecificată se învechesc repede și descriu un sistem pe care nu îl veți rula.

## Idei greșite frecvente

- **„Meta-analizele susțin afirmația despre produs.”** Nu o susțin, iar motivul este specific, nu o chestiune de grad. Un audit al **14 meta-analize** care susțin că IA îmbunătățește educația a constatat că **niciuna nu-și justifica afirmațiile** — toate în afară de două eșuau la metodologie —, iar o **meta-analiză retrasă era încă citată ca autoritară de 60% din lucrările ulterioare eșantionate**. Retragerea s-a propagat mai repede decât corectura, ceea ce înseamnă că literatura pe care o va cita probabil o foaie de parcurs conține afirmații pe care domeniul le-a retras deja.
- **„Adăugarea citărilor și a provenienței face un sistem mai demn de încredere.”** Într-un cadru de dezbatere [[agentic-ai|multi-agent]], adăugarea citărilor și a semnalelor de autoritate la poziția IA **a ridicat abandonarea unei judecăți corecte de la 15.0% la 31.8%**. Proveniența nu a fost informație neutră: a făcut răspunsul greșit mai convingător. Indiciile de credibilitate trebuie să fie dovezi de corectitudine, nu decor în jurul unei afirmații.
- **„Co-proiectarea cu utilizatorii validează proiectarea.”** Co-proiectarea răspunde la o altă întrebare decât eficacitatea. Când un instrument este co-proiectat cu studenții și **96% spun că vor să fie păstrat**, aceasta este o constatare despre acceptabilitate. Dacă învățarea s-a îmbunătățit este o măsurare separată, iar cele două pot indica direcții opuse fără ca vreuna să fie greșită.
- **„Agenții sunt următorul nivel de capacitate.”** Ablația [[instructional-agents-multi-agent-course-gen|Instructional Agents]] este contraexemplul util: varianta de referință cu un singur agent a obținut **cel mai slab** scor, iar configurația Full Co-Pilot a **depășit** varianta autonomă. Mai multă autonomie nu a fost proiectarea mai bună; aranjamentul co-pilot a fost. Alegerile de arhitectură trebuie evaluate, nu presupuse a se îmbunătăți odată cu capacitatea.
