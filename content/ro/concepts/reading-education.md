---
title: "Educația pentru lectură"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-10T18:01:32-05:00"
translation_of: "concepts/reading-education"
source_updated: "2026-12-06T01:53:31-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-education]
pedagogy: [scaffolding, motivation, cognitive-psychology]
technology: [educational-nlp, generative-ai, llm]
assessment: [assessment, assessment-validity]
ethics: [neurodiversity, accessibility]
audience: [instructors, curriculum designers, researchers]
level: [primary education, k 12, higher ed]
connected_faqs: [ai-support-reading-comprehension]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [ai-education, language-learning, writing-education, english-education, educational-nlp, assessment, motivation, scaffolding, neurodiversity, accessibility, generative-ai]
connected_articles: [air-scale-motivations-ai-reading-2026, almirabi-ai-reading-assessment-motivation-2026, genai-differentiated-eap-reading-materials-2026, llm-children-reading-story-generation, text-simplification-its, clara-developmental-appropriateness-children-stories-2026, bird-multimodal-educational-literature-2026, clark-ai-generated-language-readability-2026, sidorkin-ai-generated-course-readings-2026, airri-machine-resistant-reading-interface-2026, chatgpt-feedback-orientation-chinese-reading-2026, dabaghi-ai-dyslexia-education-review-2026, kreijkes-llm-note-taking-reading-comprehension-2026, afonso-reading-with-ai-northern-ireland-2026, robledo-ai-tutoring-foundational-literacy-2026, beerwinkle-prism-tutor-science-reading-2026, aldamen-ai-assisted-reading-strategies-efl-2026, akinwumi-mko-2-adaptive-scaffolding-2026, cubilla-bonnetier-development-validation-sara-assisted-reading-2026, hutchison-taxonomy-literacy-practices-engaging-artificial-2026, kzltas-primary-school-classrooms-chatgpts-text-2026, aldamen-adapt-reading-input-mixed-proficiency-2026, ironsi-enhancing-reading-comprehension-autonomy-foreign-2026, al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026, sanz-tejeda-impact-generative-academic-reading-writing-2026, liu-asr-reading-tool-listening-at-scale-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Educația pentru lectură** — predarea și evaluarea lecturii: înțelegerea, fluența, vocabularul și motivația de a citi, împreună cu proiectarea textelor la dificultatea potrivită pentru un cititor. În [[ai-education|IA în educație]], literatura se desfășoară pe patru linii: instrumente care îi sprijină pe cititori în timp ce citesc, instrumente care evaluează lectura, instrumente care adaptează sau generează text pentru nivelul unui cititor și întrebarea de măsurare care stă la baza tuturor celor trei — ce face un text dificil și dacă **lizibilitatea** surprinde acest lucru. Lectura este un domeniu de sine stătător, distinct de [[language-learning|învățarea limbilor]] (dobândirea unei alte limbi), de [[english-education|educația în limba engleză]] (EAP/EFL/ESL, care are propria ramură de lectură și lizibilitate) și de [[writing-education|educația pentru scriere]] (compunerea de text): ea privește întâlnirea cititorului cu textul. Dovezile sunt promițătoare, dar inegale — câteva proiecte-pilot, o mână de instrumente validate și puține comparații controlate. Acolo unde există doar un studiu mic, dovezile sunt raportate ca atare.

## Întrebări de reflecție

- Când un instrument de IA ajută un elev să înțeleagă un pasaj, ce a învățat elevul — conținutul, o strategie de lectură sau cum să îi ceară instrumentului răspunsul? Pe care dintre acestea vrei să le evaluezi?
- Formulele de lizibilitate numără cuvinte și lungimi de propoziție. Ce ratează ele despre experiența unui cititor asupra unui text și ce ai măsura în schimb?
- Dacă IA poate rescrie orice text la nivelul de lectură al unui elev, mai contează nivelul în sine — sau elevul trebuie totuși să ajungă, în cele din urmă, la un text dificil?
- Cine beneficiază când evaluarea lecturii este generată automat: volumul de muncă al [[teacher-role|profesorului]], motivația elevului sau validitatea scorului? Pot toate trei să se îmbunătățească simultan?
- Dificultatea lecturii este și o problemă de accesibilitate. Cum ar trebui să difere instrumentele pentru cititorii cu dificultăți, pentru [[multilingual-learning|elevii plurilingvi]] și pentru elevii neurodivergenți de un asistent de lectură general?

## Introducere

Educația pentru lectură este o ramură tânără a cercetării despre IA în educație. Majoritatea studiilor sunt mici și recente și se grupează în jurul textului, nu al cititorilor: generează un pasaj, îl simplifică, îl punctează sau îi judecă dificultatea. Întrebarea care le leagă pe toate este dacă o mașină poate spune cât de dificil va fi un text pentru un anumit cititor și dacă poate acționa pe baza acestei judecăți fără a elimina munca pe care lectura ar trebui să o presupună.

Apar patru linii de lucru:

- **Sprijinirea cititorului** în timpul lecturii, inclusiv prin instrumente motivaționale și de însoțire.
- **Evaluarea lecturii**, prin pasaje generate, chestionare și [[ai-feedback-quality|feedback oferit de IA]] asupra muncii de lectură.
- **Adaptarea și generarea de text** la un nivel țintă, de la simplificare la materiale diferențiate.
- **Măsurarea lizibilității și a dificultății textului**, stratul de care depind celelalte trei.

## Sprijinirea cititorilor în timpul lecturii

Cititul cu [[generative-ai|IA generativă]] produce rezultate inconsistente de înțelegere — câștiguri într-un studiu, niciun [[transfer-of-learning|transfer de cunoștințe]] în altul —, iar instrumentul AIR a fost construit pe ipoteza că varianța stă în motivul pentru care cititorii apelează la instrument. Brann, Etgar și Sidi au elaborat și validat o scală cu 21 de itemi și patru motive: orientat spre sarcină, confort emoțional, traducere și efort redus ([[air-scale-motivations-ai-reading-2026|Brann et al., 2026]]). Dovezile lor provin de la 425 de studenți britanici din învățământul superior în eșantionul exploratoriu și 414 în cel confirmatoriu, cu indici de ajustare CFI .95 și RMSEA .056. Distincția contează pentru practică: un cititor care folosește instrumentul ca să termine o sarcină se află într-o postură diferită de cel care îl folosește ca să evite efortul, iar efortul redus este motivul pe care autorii îl semnalează ca fiind cel de urmărit pentru procesarea superficială.

Acesta este un rezultat de măsurare, nu un studiu de rezultat, iar distincția contează. Niciun [[rct|studiu controlat]] asupra unui însoțitor de lectură nu arată deocamdată câștiguri durabile de înțelegere.

## Evaluarea lecturii

Evaluarea lecturii este locul unde IA apare cel mai des ca dispozitiv de economisire a muncii. Studiul de caz de practician al lui Almirabi a construit Evaluarea Motivațională a Lecturii Mediată de IA în jurul a șase chestionare cu variante multiple de răspuns, cu 53 de [[undergraduate-education|studenți de licență]] arabofoni cu engleza ca limbă străină (EFL), trecând de la un pasaj din manual la pasaje generate de IA, de la livrare online nesupravegheată la hârtie supravegheată ([[almirabi-ai-reading-assessment-motivation-2026|Almirabi, 2026]]). Scorurile au crescut de la 69.4% la chestionarul din manual la o medie de 76.5% pe ciclu, iar agregatul IA s-a situat cu 4.2 puncte peste chestionarul din manual odată ce chestionarele nesupravegheate au fost excluse. Autorul afirmă explicit că sursa pasajului, modalitatea de livrare, supravegherea și ordinea nu au fost izolate și că [[motivation|motivația]] nu a fost măsurată niciodată, astfel încât datele sunt compatibile cu un beneficiu motivațional, fără a fi dovada unuia.

Un al doilea studiu merge în direcția opusă, tratând feedbackul oferit de IA ca pe un proces centrat pe student, nu ca pe o comoditate de punctare. Într-un cvasi-experiment de două luni cu 200 de elevi de clasa a șaptea din Shenzhen, [[feedback|feedbackul]] sprijinit de ChatGPT asupra lecturii în chineză a produs un câștig de 30.40 puncte la o măsură a feedbackului și de 17.95 la orientarea spre feedback, față de scăderi în clasa cu feedback convențional ([[chatgpt-feedback-orientation-chinese-reading-2026|Chen et al., 2026]]). Mecanismul invocat este [[feedback-literacy|alfabetizarea în feedback]], nu înțelegerea, iar întrebarea de [[assessment|evaluare]] — dacă scorurile înseamnă același lucru în toate condițiile — rămâne deschisă.

## Lizibilitatea: ce face un text dificil

Lizibilitatea este cea mai veche măsurare din acest domeniu și cea pe care IA o tulbură cel mai mult. Un scor Flesch–Kincaid sau Lexile estimează dificultatea din trăsături de suprafață, în principal lungimea cuvintelor și a propozițiilor. CLARA a fost construită pe obiecția că două povestiri cu același scor pot cere muncă cognitivă, lingvistică și socio-emoțională diferită: taxonomia sa dezvoltamentală cu 122 de etichete a atins o acuratețe de suprapunere de 0.904 față de referințele de vârstă ale editorilor și o concordanță de 0.81 cu clasamentele evaluatorilor în orb, față de 0.603 pentru formula FKGL ([[clara-developmental-appropriateness-children-stories-2026|Yin et al., 2026]]). Problema de [[assessment-validity|validitate]] este miezul — o formulă poate fi fiabilă și poate măsura totuși lucrul greșit.

Două studii suplimentare lărgesc decalajul. Bird fuzionează clasificarea bazată pe transformatoare cu trăsături de lingvistică computațională pentru a plasa literatura engleză într-un Key Stage britanic, atingând F1 0.996 și ambalând rezultatul ca instrument pentru profesori ([[bird-multimodal-educational-literature-2026|Bird, 2026]]). Clark et al. coboară complet sub suprafață, măsurând construcții cu costuri de procesare cunoscute — n-grame de frecvență joasă, dependențe lungi, substantive suprapuse, verbe denominale, subiecte neînsuflețite, relative de obiect reduse — și constatând că modelele recente le suprautilizează față de propriile parafraze care păstrează sensul și față de reperele umane ([[clark-ai-generated-language-readability-2026|Clark et al., 2026]]). Lizibilitatea, potrivit acestor dovezi, este o proprietate a cerințelor de procesare ale textului și a cine l-a produs, nu doar a statisticilor sale de lungime.

Consecința practică este că un scor corespunzător unui nivel școlar este o garanție slabă pentru orice text și o garanție deosebit de slabă pentru textul scris de IA.

Percepția publicului țintă este acum măsurabilă direct. [[thome-perceived-text-complexity-student-profiles-2025|Thome et al., 2025]] au colectat un set de date cu 3,954 de adnotări de la 193 de elevi germani de liceu care au evaluat propoziții din ghiduri de studiu pentru orientare profesională și din Wikipedia și au constatat că cititorii nu erau de acord cu formula: 72.8% dintre adnotări erau foarte ușoare sau ușoare, în ciuda scorurilor scăzute de Flesch-Reading-Ease ale eșantionului. Analiza SHAP a unui model bazat pe profiluri a arătat că trăsăturile cititorilor determinau această percepție — limba vorbită acasă a fost cea mai influentă caracteristică de persoană (0.09), înaintea genului (0.08) și a competenței autoestimate în germană (0.07) —, astfel încât un scor de nivel școlar ratează nu doar cerințele de procesare ale textului, ci și a cui experiență de lectură o măsoară.

## Adaptarea și generarea de text

Cel mai mare grup de studii generează sau rescrie text pentru un cititor. Trei abordări diferă prin ceea ce controlează:

- **Generare controlată după nivel.** [[llm-training-and-fine-tuning|Ajustarea fină]] a trei modele de 8B pe un [[curriculum-design|curriculum]] de lectură pentru copii proiectat de experți și pe povestiri de la GPT-4o și Llama 3.3 70B a depășit ambele modele zero-shot mai mari la metricile legate de dificultate, cu probleme de siguranță neglijabile ([[llm-children-reading-story-generation|Li et al., 2026]]).
- **Materiale diferențiate.** Un flux de lucru GenAI ghidat prin roluri pentru materialele de lectură [[english-education|EAP]] a îmbunătățit rezultatele în principal prin adăugarea de straturi de sprijin specifice nivelului de competență — glose, desfacerea propozițiilor, indicii retorice, prompturi critice —, nu prin schimbarea complexității la nivel de pasaj, cu cel mai mare efect în rândul cursanților cu competență înaltă (d = 1.40) ([[genai-differentiated-eap-reading-materials-2026|Gao, 2026]]).
- **Lecturi de curs adaptate.** Un curs de masterat și-a înlocuit manualul cu lecturi la cerere, adaptate interesului și nivelului de înțelegere; 24 de studenți le-au evaluat ca utile și 75% au fost de acord că au învățat mai mult, în timp ce analiza artefactelor a constatat lipsa trasabilității și citări inconsistente ([[sidorkin-ai-generated-course-readings-2026|Sidorkin, 2026]]).

Simplificarea este a patra variantă, iar blocajul ei este evaluarea, nu generarea. MuTSE împerechează un pipeline de generare prompt-cu-model cu un motor stratificat de aliniere semantică, astfel încât simplificările pot fi comparate și punctate după criterii semnificative pedagogic, în loc de un singur număr de lizibilitate ([[text-simplification-its|Roscan et al., 2026]]).

## Cititori, interfețe și acces

Lectura este și o întrebare de acces. AIRRI redă materialul de sarcină ca imagini perturbate pentru a zădărnici pipeline-urile de la captură de ecran la [[llm|LLM]], iar autorii săi raportează onest costul de lizibilitate: suprapunerile în dungi au fost considerate lizibile de toți cei patru experți în design și tipografie intervievați, în timp ce eroarea de extragere a atins 100% ([[airri-machine-resistant-reading-interface-2026|Airri et al., 2026]]). Compromisul dintre lizibilitatea pentru mașină și lizibilitatea pentru om este o decizie de proiectare cu un preț de accesibilitate.

Pentru cursanții cu dislexie, o revizuire ghidată [[meta-analysis-systematic-review|PRISMA]] a 72 de studii din 2018 până în 2024 constată că IA este folosită pentru detectare, [[assistive-technology|sprijin asistiv]] și [[personalized-learning|învățare personalizată]], dar cu o bază de dovezi fragmentată și puțină validare experimentală; IA generativă este minim reprezentată ([[dabaghi-ai-dyslexia-education-review-2026|Dabaghi et al., 2026]]). Dificultatea lecturii este locul unde [[neurodiversity|neurodiversitatea]] și [[accessibility|accesibilitatea]] se întâlnesc cu agenda generală a lecturii, nu un subiect separat.

## Ce arată și ce nu arată dovezile

Ramura este bogată în măsurări și săracă în rezultate. Există instrumente validate (AIR), modele de dificultate validate (CLARA, Bird) și un set tot mai mare de instrumente de generare și simplificare. Există foarte puține studii controlate care leagă o intervenție de lectură de câștiguri de înțelegere, iar mai multe dintre studiile de evaluare confundă sursa pasajului cu modalitatea de livrare sau cu supravegherea. Dimensiunile eșantioanelor sunt mici: 53 de studenți în studiul de caz privind evaluarea lecturii, 24 în studiul despre lecturile adaptate, 200 de elevi de clasa a șaptea în cel mai mare cvasi-experiment din afara evaluării din Irlanda de Nord din 2026. Dovezile documentează un spațiu de proiectare, nu un efect stabilit.

Fluența în ciclul primar timpuriu este deocamdată excepția: într-o școală, elevii din clasele întâi și a doua care au înregistrat cel puțin 10 minute pe săptămână timp de 6 săptămâni au avut câștiguri mai mari decât colegii cu dozaj redus (g = 0.56), un contrast de dozaj, nu un studiu experimental ([[burns-ai-tutor-reading-growth-2026|Burns and Morton (2026)]]).

Cel mai amplu test al unui tutore de lectură bazat pe IA de până acum este un studiu doză-răspuns, nu un studiu experimental. În Irlanda de Nord, 5,004 elevi din P3, P5, P7 și Year 8 au folosit Amira Learning în 114 școli. Îmbunătățirea la propria măsură de lectură a platformei a crescut de la o mărime a efectului de 0.06 sub 10 minute pe săptămână la 0.45 la 30 de minute sau mai mult. O comparație pereche a 778 de perechi a plasat diferența dintre nivelurile superioare la 0.25. Doar 7.03% dintre elevi au atins dozajul prevăzut, iar fiecare măsură provenea din interiorul platformei, astfel încât curba descrie practica pe sarcinile Amira tot atât de mult cât descrie creșterea în lectură ([[afonso-reading-with-ai-northern-ireland-2026|Afonso and Alexander, 2026]]).

[[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes și colegii (2026)]] au testat dacă un chatbot îi ajută pe cititori într-un experiment preregistrat cu 344 de elevi din clasa a X-a din șapte școli secundare englezești. Fiecare elev a citit două pasaje de istorie cu un LLM, cu luare de notițe sau cu ambele; trei zile mai târziu, luarea de notițe singură a depășit LLM-ul la reținerea literală (d = 0.44), înțelegere (d = 0.38) și reamintirea liberă (d = 0.21). LLM + notițe au recuperat o parte din teren la primele două, dar nu la reamintirea liberă (beta = -0.08, p = .854). Studenții au evaluat LLM-ul ca mai ușor, mai util și mai plăcut, în timp ce au obținut scoruri mai mici, iar 25.63% dintre cei din condiția combinată au copiat peste 70% din formulările acestuia în notițele lor.

**Alfabetizarea fundamentală timpurie este o problemă de design diferită.** Un ghid Fab AI din 2026 susține că un tutore de lectură bazat pe IA trebuie să cunoască corespondența sunet–simbol a limbii-țintă, să introducă sunetele într-o secvență validată și să furnizeze text decodabil — capacități pe care instrumentele generale de lectură și standardele de referință existente pentru tutoriatul cu IA nu le testează în mare parte ([[robledo-ai-tutoring-foundational-literacy-2026|Robledo și Davidson, 2026]]).

## Idei greșite frecvente

- **„Un scor de lizibilitate îți spune dacă un text este potrivit.”** Un scor măsoară trăsături de suprafață; comparația CLARA cu FKGL și trăsăturile de procesare ale lui Clark et al. arată amândouă cât de mult din dificultate lasă pe dinafară.
- **„Textul generat de IA este mai ușor pentru că este generat pentru un nivel.”** Dovezile arată invers în cazul rezultatului modelelor: modelele de frontieră suprautilizează construcții asociate cu cost de înțelegere.
- **„Cititul cu IA este un singur comportament.”** Scala AIR găsește patru motive distincte, iar acestea prezic tipuri diferite de utilizare.
- **„Dacă IA poate rescrie textul, nivelul de lectură nu mai contează.”** Diferențierea schimbă mai mult sprijinul din jurul unui pasaj decât complexitatea structurală a pasajului, ceea ce este o intervenție diferită de coborârea nivelului acestuia.
