---
title: Teoriile învățării
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/learning-theories"
source_updated: "2026-11-24T01:20:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [learning-design]
pedagogy: [behaviorism, learning-theories, metacognition, self-regulated-learning]
technology: [generative-ai]
level: [higher ed]
confidence: high
connected_faqs: [research-gaps-aied]
connected_concepts: [behaviorism, cognitive-psychology, constructivist, metacognition, distributed-cognition, self-regulated-learning, self-determination-theory, self-efficacy, motivation, sociocultural-learning, scaffolding, transfer-of-learning, learning-gains, desirable-difficulties, active-learning, experiential-learning, collaborative-learning, embodied-learning, cognitive-offloading, learning-design, learning-sciences, philosophy-of-ai-in-education, ai-education, pedagogy]
connected_articles: [yan-agentivism-learning-theory-ai-2026, deceptive-overgeneralization-adaptive-learning-2026, airis-hybrid-human-ai-cognition-2026, voicu-ai-interpretive-cognition-ssh-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, self-directed-growth-generative-ai-learning-analytics, generativism-learning-theory, ai-vocational-education-training-review, genai-educational-outcomes-meta-analysis, elsayed-pedagogical-symbiosis-posthuman-learner, videla-embodied-ai-education-choreography, generative-ai-mediational-agent-sociocultural-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, rachatasumrit-example-problem-ratio-2026, saranya-pedagogical-practices-genai-learning-theories-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Teoriile învățării** — familia de cadre care explică modul în care se produce învățarea și conceptul umbrelă pentru ideile legate de teorie. În [[ai-education|IA în educație]], teoriile învățării modelează atât modul în care sunt proiectate sistemele de IA (pedagogia pe care o întruchipează), cât și modul în care domeniul interpretează dacă IA „funcționează”: același instrument poate fi un sprijin de tip schelă sub presupunerile [[constructivist|constructivismului]], un motor de întărire sub [[behaviorism|behaviorism]] sau un pericol de încărcare cognitivă sub Teoria încărcării cognitive.

## Întrebări de reflecție

- Gândește-te la un tutor de IA sau la un sistem adaptiv pe care l-ai folosit sau l-ai văzut. Ce presupuneri făcea despre modul în care învață oamenii — recompensa răspunsurile corecte (behaviorism), construia înțelegere (constructivism) sau gestiona efortul mental (încărcare cognitivă)? Au declarat vreodată creatorii ei aceste presupuneri?
- Un decalaj recurent străbate domeniul: discursul îmbrățișează constructivismul, în timp ce implementările de IA revin implicit la mecanica de exersare și feedback. Unde ai văzut un instrument care pretinde că sprijină învățarea profundă, dar care de fapt doar întărește răspunsuri de suprafață?
- Același instrument de IA poate părea un succes sub o teorie și un eșec sub alta — scoruri umflate la teme se citesc ca învățare sub behaviorism, dar ca un eșec de a construi o înțelegere durabilă sub constructivism. Care lentilă este mai corectă pentru a judeca dacă studenții au învățat cu adevărat?
- Pentru că fiecare tutor de IA încorporează o teorie, fie că designerii ei o spun sau nu, „funcționează?” poate fi întrebarea greșită. Care este întrebarea mai bună de pus despre o IA educațională, având în vedere teoriile pe care le-ar putea întruchipa?
- IA generativă îi îndeamnă pe educatori să ia în considerare teorii noi — cum ar fi învățarea ca co-construcție iterativă între oameni și IA sau IA ca partener cognitiv de-a lungul vieții. Cere ascensiunea IA cu adevărat teorii noi ale învățării sau cele existente sunt încă suficiente?
- Măsurarea câștigurilor de învățare este ea însăși „încărcată de teorie”: un instrument construit pe o teorie poate să nu surprindă câștigurile pe care le prezice alta. Cum ar putea doi cercetători cu angajamente teoretice diferite să privească aceleași date și să ajungă la concluzii opuse despre dacă un instrument de IA a funcționat?

## Introducere

Teoriile învățării sunt conceptul umbrelă pentru presupunerile pedagogice din spatele IA în educație. Ele stau în centrul domeniului pentru că fiecare tutor de IA, sistem adaptiv și instrument de feedback încorporează presupuneri despre modul în care învață oamenii, fie că designerii le declară sau nu. Fiecare teorie are propria literatură, iar împreună formează lentila conceptuală prin care sunt evaluate proiectarea și efectele IA. Domeniul de cercetare care testează aceste cadre este distinct: [[learning-sciences|științele învățării]] studiază învățarea empiric prin experimente, trialuri în clasă și [[design-based-research|cercetare bazată pe design]], și tratează o teorie ca pe ceva ce trebuie confirmat sau falsificat, în timp ce literatura teoretică expune cadrele însele. Sintagma la singular „știința învățării” numește filonul teoretic.

## Peisajul teoriilor învățării

În cercetarea despre IA în educație revin mai multe familii de teorii ale învățării, fiecare cu propriile concepte:

- **Teorii clasice ale învățării.** [[behaviorism]] (învățarea ca schimbare comportamentală observabilă prin întărire și exersare repetitivă) și [[constructivist|constructivismul]] (învățarea ca construcție activă a cunoașterii) sunt cei doi poli care revin cel mai des în cercetarea despre IA. Domeniul prezintă frecvent un decalaj de tipul „constructivism cu numele, behaviorism în practică”, în care discursul îmbrățișează construcția, dar implementările de IA revin implicit la mecanica de exersare și feedback.([[ai-vocational-education-training-review|Deutscher et al., 2026]]) [[cognitive-psychology|Cognitivismul]] este al treilea pol clasic — învățarea ca schimbare a reprezentărilor mentale interne — și teoria cea mai responsabilă pentru contribuțiile definitorii ale AIED ([[knowledge-tracing|trasarea cunoștințelor]], [[cognitive-diagnosis|diagnoza cognitivă]], [[student-modeling|modelarea studentului]], [[intelligent-tutoring|tutoratul inteligent]]).
- **Teorii socioculturale și dezvoltative.** [[sociocultural-learning|Învățarea socioculturală]] susține că învățarea și dezvoltarea apar prin participare socială și sunt mediate de instrumente culturale și de alții mai cunoscători — acoperind [[sociocultural-learning|zona dezvoltării proximale]], [[scaffolding|sprijinul de tip schelă]], ucenicia, comunitățile de practică și [[distributed-cognition|cogniția distribuită]]. În era IA, [[generative-ai|IA generativă]] este tot mai mult încadrată ca *agent de mediere* care mediază activitatea și generează contribuții contingente la interacțiune.([[generative-ai-mediational-agent-sociocultural-2026|Warschauer et al., 2026]])
- **Cogniție și arhitectură cognitivă.** [[cognitive-psychology|Psihologia cognitivă / cognitivismul]] este umbrela acestei familii: Teoria încărcării cognitive (cum limitele memoriei de lucru modelează instruirea), Teoria procesării duale (procesare intuitivă rapidă vs. deliberativă lentă) și [[metacognition|metacogniția]] (monitorizarea și reglarea propriei învățări) explică mecanismele *interne* pe care instrumentele de IA le angajează sau le ocolesc.
- **Motivație și autodirecționare.** [[self-determination-theory|Teoria autodeterminării]] (autonomie, competență, relaționare), [[self-efficacy|autoeficacitatea]] (încrederea în propria capacitate), [[self-regulated-learning|învățarea autoreglată]] (stabilirea obiectivelor, monitorizare și ajustare) și [[motivation|motivația]] explică de ce învățăceii se implică în IA așa cum o fac.
- **Contextul și activitatea de învățare.** [[experiential-learning|Învățarea experiențială]], [[active-learning|învățarea activă]], [[project-based-learning|învățarea bazată pe proiecte]], [[collaborative-learning|învățarea colaborativă]], [[transfer-of-learning|transferul de învățare]], [[desirable-difficulties|dificultățile dezirabile]] și [[embodied-learning|învățarea corporală]] descriu tipurile de activitate și de context care produc învățare durabilă.

O revizuire sistematică din 2026 a 163 de studii GenAI mapează literatura pe cinci tradiții teoretice și constată că designurile constructiviste și conectiviste domină, iar designurile behavioriste de întărire sunt restrânse în mare parte la platformele adaptive de nivel primar ([[saranya-pedagogical-practices-genai-learning-theories-2026|Saranya și Saravanan, 2026]]). Recenzenții au dedus teoria fiecărui studiu din practica descrisă, pentru că studiile primare rareori o numeau, ceea ce este în sine o constatare despre modul în care domeniul raportează teoria.

Decalajul teoretic se lărgește odată ce agenții acționează fără să fie solicitați. [[raman-agentic-ai-design-logic-evidence-theory-2026|Raman et al. (2026)]] codează 170 de lucrări despre IA agentică în educație și constată că 153 (90.0%) nu angajează nicio teorie a învățării, 6 (3.5%) numesc una, iar 164 (96.5%) nu arată nicio integrare dincolo de o mențiune superficială. Cadrele centrale sunt aproape absente: [[cognitive-offloading|încărcarea cognitivă]] apare într-o singură lucrare, în timp ce teoria schemelor și [[sociocultural-learning|teoria socioculturală]] nu apar în niciuna, deși toate trei privesc direct modul în care un agent ar trebui să ritmeze, să structureze și să medieze instruirea. Revizuirea propune anticiparea prin schelă, încărcarea de autonomie și autonomia distribuită ca constructe pentru extinderea cadrelor existente la agenți care inițiază acțiunea.

## Teoriile învățării și câștigurile de învățare

Teoriile învățării sunt evaluate în ultimă instanță după rezultatele lor, iar [[learning-gains|câștigurile de învățare]] sunt locul unde teoria se întâlnește cu dovezile. Fiecare teorie face o predicție diferită despre ce *contează* drept învățare și cum se măsoară: behaviorismul prezice câștiguri observabile de performanță la sarcini de exersare și feedback; constructivismul prezice o înțelegere mai profundă care se transferă la probleme noi; teoria socioculturală prezice câștiguri în participare și în [[problem-solving|rezolvarea de probleme]] mediată; iar teoria încărcării cognitive prezice câștiguri doar când instruirea respectă limitele memoriei de lucru. Alegerile de măsurare decid, așadar, ce predicție a cărei teorii poate confirma o evaluare. În era IA, divergența ascuțită dintre performanța asistată de IA și [[learning-gains|câștigurile de învățare]] fără asistență (a se vedea [[generative-ai-reduced-study-time-math|Rismanchian et al. (2026)]], [[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg et al. (2026)*]]) poate fi citită prin această lentilă: o citire behavioristă vede scorurile umflate la teme ca succes, în timp ce o citire constructivistă, concentrată pe înțelegerea durabilă, vede aceleași dovezi ca un eșec de a învăța.

**Dovezile cumulate sunt pozitive și măsoară un construct mai îngust decât teoriile.** O [[meta-analysis-systematic-review|meta-analiză]] PRISMA a 53 de studii situează asistența GenAI la g = 0.40 pentru performanța academică, 0.72 pentru [[critical-thinking|gândirea de ordin superior]], 0.76 pentru scriere și 0.81 pentru motivație, cu feedbackul GenAI drept mecanismul cel mai mare, la g = 1.27 ([[genai-educational-outcomes-meta-analysis|Dong (2026)]]). Acestea sunt câștiguri pe instrumentele pe care le-au ales studiile incluse, așa că ele rezolvă o citire behavioristă sau cognitivă a „funcționează” și lasă netestată predicția constructivistă despre înțelegerea durabilă și transferabilă. Subgrupurile pe țări au divergat și ele, de la g = 0.71 în China la g = 0.01 nesemnificativ în Turcia, așa că estimarea cumulată este o medie de testat local, nu o proprietate a instrumentului.

## De ce contează teoriile învățării pentru IA în educație

Teoriile învățării contează din trei motive:

- **Prezic efectele IA.** Dacă un instrument de IA îmbunătățește sau dăunează învățării depinde de mecanismul pe care îl activează. Un tutor care oferă răspunsurile dăunează sub o lentilă constructivistă (ocolește construcția), este neutru sub behaviorism (întărește) și ridică probleme de încărcare cognitivă (descarcă în loc să construiască). [[cognitive-offloading|Descărcarea cognitivă]] și [[cognitive-offloading|supra-dependența]] surprind latura de risc a acestui lucru.
- **Expun decalajul dintre teorie și practică.** Lucrările empirice constată în mod repetat că implementările de IA întruchinează teorii diferite de cele pe care le afirmă discursul — cel mai notabil limbaj constructivist asociat cu mecanica behavioristă de exersare și feedback.([[ai-vocational-education-training-review|Deutscher et al., 2026]]) Evaluarea IA cere, așadar, să întrebi *ce* teorie întruchinează de fapt un sistem, nu doar dacă „funcționează”.
- **Sunt regândite activ.** IA generativă îi [[prompt-engineering|determină]] pe educatori să reexamineze dacă teoriile clasice sunt suficiente. [[generativism-learning-theory|Generativismul]] propune ca învățarea în era IA să apară tot mai mult prin co-construcție iterativă între învățăceii umani și sistemele de IA, extinzând, nu înlocuind cele patru teorii clasice (behaviorism, cognitivism, constructivism, conectivism).([[generativism-learning-theory|Li et al., 2026]])

## Direcții teoretice noi din lucrările recente AIED

Lucrările teoretice recente extind filonul clasic în mai multe direcții, fiecare recentrând relația om–IA în loc să trateze IA ca pe un instrument neutru:

- **Co-[[regulation|reglarea]] om–IA.** Un cadru dezvoltativ poziționează IA nu ca instrument extern, ci ca **partener cognitiv** care co-reglează gândirea, învățarea și autocontrolul de-a lungul vieții.( [[ai-cognitive-partner-co-regulation-learning]]) Pornind de la funcția executivă, [[metacognition|metacogniție]], cogniția distribuită și dezvoltarea socioculturală, el atribuie IA patru roluri — schelă, sprijin metacognitiv, memorie externă / sistem de [[cognitive-offloading|descărcare cognitivă]] și partener de decizie —, cadrul fiind cel mai relevant de la copilăria mijlocie încolo.
- **Cogniția de ansamblu.** Un cadru [[philosophy-of-ai-in-education|filozofic]] reconceptualizează gândirea ca emergând din interacțiuni dinamice între agenți umani și artificiali, în loc să rezide în minți individuale.( [[ensemble-cognition-philosophy-ai-education|Jho et al., 2026]]) El contestă „paradigma conștiinței” (presupunerile de autonomie, conștiință și stabilitate) și articulează cinci trăsături — agentivitate distribuită, centralitate dinamică, orchestrare cognitivă, integrare multi-reprezentațională și comutare sensibilă la context — distingând totodată **agentivitatea funcțională** a IA de responsabilitatea morală.
- **Creșterea [[self-directed-learning|autodirecționată]] / A2PL.** O extindere a [[self-directed-learning|învățării autodirecționate]] integrează IA generativă cu [[learning-analytics|analitica învățării]] pentru a cultiva **creșterea autodirecționată**, operaționalizată prin modelul Aspire to Potentials for Learners (A2PL).( [[self-directed-growth-generative-ai-learning-analytics|Mao, 2025]]) El reconfigura aspirațiile învățăcelului (umaniste), gândirea complexă (constructivistă) și [[self-assessment|autoevaluarea]] (pragmatică) într-o singură competență, poziționând GAI ca schelă colaborativă non-prescriptivă, nu ca furnizor de conținut.
- **Suprageneralizarea înșelătoare.** [[deceptive-overgeneralization-adaptive-learning-2026|An, McLaren și Stamper (2026)]] extind tradiția ACT-R / Knowledge-Learning-Instruction teoretizând când corectitudinea observată maschează o înțelegere condiționată incompletă: învățăceii compilează o producție suprageneralizată care omite o constrângere de aplicare, dar încă performează corect — un mod de eșec pe care sistemele adaptive de stăpânire, și chiar instruirea tradițională, îl pot rata dacă nu testează *când să reții* o acțiune.
- **Teoria KLI executabilă.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger și Carvalho (2025)]] fundamentează cadrul Knowledge-Learning-Instruction într-un model computațional executabil (cadrul Apprentice Learner cu un mecanism de memorie în stil ACT-R) care reproduce o interacțiune de tip crossover în datele umane: practica pură ajută memoria faptică verbatim (prin întârzierea uitării), în timp ce practica integrată cu exemple ajută inducerea de competențe generalizabile. Pentru că KLI leagă cunoașterea constantă (fapte) de procesele de memorie și cunoașterea variabilă (competențe) de inducție, rezultatul este o interacțiune conținut–tratament prezisă, nu o contradicție între recomandările de testare și cele de exemple rezolvate — iar succesul modelului doar când un mecanism de memorie este prezent demonstrează că practica și exemplele joacă roluri distincte și complementare.
- **Corporalitatea ca provocare ontologică la paradigma IA.** [[videla-embodied-ai-education-choreography|Videla, Penny și Ross (2026)]] susțin că o prăpastie ontologică separă cogniția corporală, enactivă, de idiomul reprezentațional pe care îl întruchipează IA, așa că IA ar trebui decentrată ca centru epistemic, nu tratată ca instrument neutru.

## Cum se conectează teoriile

În loc să trateze teoriile învățării ca filozofie abstractă, fiecare este ancorată în cercetarea despre IA în educație care o folosește. Paginile despre [[constructivist|constructivism]] și [[behaviorism|behaviorism]] documentează cum designurile de IA întruchipează (sau trădează) fiecare teorie; Teoria încărcării cognitive, [[self-regulated-learning|învățarea autoreglată]], [[metacognition|metacogniția]] și [[transfer-of-learning|transferul de învățare]] leagă teoria de mecanisme și rezultate specifice IA. Aceasta oglindește modul în care sunt tratate alte domenii umbrelă precum [[feedback|feedbackul]] și [[assessment|evaluarea]], ca un sistem coerent de concepte care interacționează, nu ca pagini izolate. Granița merită enunțată: [[learning-environments-as-systems|mediile de învățare ca sisteme]] nu este o teorie a învățării. Ea nu face nicio afirmație despre ce se întâmplă în interiorul unui învățăcel; tratează mediul ca un sistem cu mai multe niveluri și întreabă cum ar trebui plasate intervențiile și măsurarea în el.

## Teoriile învățării și „educația despre IA”

Teoriile învățării apar și ca conținut în curriculumurile de [[ai-literacy|alfabetizare în IA]]: învățăceii studiază behaviorismul, cognitivismul, constructivismul și conectivismul pentru a înțelege presupunerile [[pedagogy|pedagogice]] din spatele instrumentelor pe care le folosesc.( [[generativism-learning-theory|Li et al., 2026]]) Predarea acestui filon le dă studenților (și educatorilor) vocabularul pentru a critica de ce un produs de IA este construit așa cum este — și dacă mecanica lui servește obiectivul de învățare în cauză.

- **Agentul de mediere.** Warschauer, Tate și Ritchie (2026) susțin că IA generativă rupe distincția socioculturală dintre mijloacele de mediere și interacțiunea socială, propunând *agentul de mediere* — un sistem care mediază acțiunea și generează contribuții contingente, neimputabile, ocupând un spațiu hibrid între instrument și partener social. Aceasta produce cinci obiceiuri de participare centrate pe om (primatul cogniției umane, [[student-engagement|implicarea]] cu scop, agentivitatea de supraveghere, vigilența epistemică, autoreglarea reflectivă).([[generative-ai-mediational-agent-sociocultural-2026|Warschauer et al., 2026]])

## Teorii propuse pentru era IA

Alături de familiile clasice, un corp de teorie abordează în mod specific învățarea cu sisteme de IA, iar aceste cadre poartă implicațiile de proiectare pe care teoriile mai vechi le lasă deschise. [[yan-agentivism-learning-theory-ai-2026|Agentivismul (Yan și Gašević 2026)]] este un exemplu de rang mediu. El definește învățarea ca creștere durabilă a capacității umane, nu ca finalizare reușită a sarcinii, și numește patru mecanisme: agentivitate delegată, monitorizare și verificare epistemică, internalizare reconstructivă și transfer sub sprijin redus. El enunță și șase propoziții testabile, între care aceea că sprijinul IA care păstrează responsabilitatea învățăcelului pentru formularea problemei, stabilirea criteriilor și justificare produce o învățare mai puternică decât sprijinul care livrează răspunsuri.

**Simbioza pedagogică** a lui [[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed (2026)]] face o afirmație ontologică mai puternică: învățăcelul este o entitate *post-umană* a cărei cogniție este hibridă, nu asistată de instrumente, organizată de patru principii: descărcare și augmentare cognitivă, co-construcție epistemică, simbioză metacognitivă și formare dinamică a identității; operaționalizată ca o [[rubrics|rubrică]] de portofoliu simbiotic și un [[teacher-role|rol de profesor]] de „coregraf cognitiv”; este explicit netestată.

## Implicații pentru practică

**Pentru instructori**

- Alege teoria după ce ai nevoie să facă: să explice cum se produce învățarea, să descrie starea învățăcelului sau să explice de ce se răspândește o practică. Aplicarea stratului greșit măsoară variabila corectă împotriva predicției greșite.
- Declară explicit angajamentul teoretic al măsurii de rezultat, pentru că scorurile umflate la teme se citesc ca succes sub behaviorism și ca eșec sub constructivism din date identice.
- Când un cadru nu poate prezice o diferență între configurații, el nu poate fi testat în contextul tău și nu te va ajuta să decizi.

**Pentru dezvoltatori**

- Publică teoria pe care o întruchipează sistemul tău și predicția care l-ar falsifica; „fundamentat în constructivism” fără o diferență falsificabilă este o afirmație fără conținut.

**Pentru cercetători**

- Proiectează pentru arbitraj între teorii, nu pentru acumularea de cadre. Maturitatea se arată prin predicții concurente rezolvate, nu prin creșterea vocabularului.

## Idei greșite frecvente

**„Una dintre teoriile învățării este cea corectă, așa că alegerea teoriei ține de gust.”** Teoriile fac afirmații diferite despre ce contează drept dovadă, așa că aceleași date pot susține concluzii opuse. Cazul cel mai clar: scorurile umflate la teme se citesc ca **învățare sub behaviorism** și ca **eșec de a construi o înțelegere durabilă sub constructivism**. Alegerea teoriei determină, așadar, dacă o intervenție a reușit, ceea ce o face o decizie de măsurare, nu o preferință stilistică.

**„Un instrument care sprijină învățarea profundă va arăta ca învățare profundă sub orice cadru.”** El va arăta ca succes sub unul și ca eșec sub altul, ca mai sus. De aceea măsurile de rezultat ale domeniului trebuie justificate față de o teorie declarată, nu împrumutate ca și cum ar fi neutre.

**„Mai multe teorii înseamnă un domeniu mai bine înțeles.”** Acumularea fără arbitraj este opusul progresului. Teoriile propuse pentru era IA se înmulțesc mai repede decât sunt testate, iar semnul maturității este rezolvarea predicțiilor concurente — ceea ce cere designuri care le pot distinge, nu cataloage care le acomodează.

**„Educația despre IA este același lucru cu IA în educație, teoretic vorbind.”** Ele se sprijină pe filoane diferite: una întreabă cum ajung învățăceii să înțeleagă IA ca disciplină, cealaltă cum schimbă IA modul în care se produce învățarea. Confundarea lor produce revizuiri de literatură care amestecă două baze de dovezi distincte și nu raportează o imagine coerentă a niciuneia.
