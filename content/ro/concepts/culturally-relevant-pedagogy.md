---
title: Pedagogia relevantă cultural
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/culturally-relevant-pedagogy"
source_updated: "2026-11-22T12:23:33-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-literacy, curriculum-design]
technology: [generative-ai, intelligent-tutoring, llm]
ethics: [equity-in-ai-education, inclusive-learning]
audience: [learners]
level: [k 12, higher ed]
confidence: high
connected_concepts: [equity-in-ai-education, curriculum-design, ai-literacy, k-12, teacher-ai-competency, teacher-role, bias-mitigation, critical-pedagogy, human-in-the-loop-ai, student-experience, higher-ed, language-learning, cs-education, pedagogy]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, llm-cultural-relevance-k12, civic-education-ai-lesson-plans, ojeda-ramirez-community-based-ai-learning, genai-minoritized-knowledges-disability, nsmq-riddles-science-math-benchmark, cross-cultural-student-perceptions-genai-computing, international-students-conversational-ai-adaptation, connected-ai-lesson-planning-vietnam, culturally-aware-student-stress-chatbot-2026, hsu-genai-international-critical-peer-2026, williams-exploring-potential-low-barrier-tools-2026, natasya-development-iftar-learning-integrated-ethno-2026, andersen-indigenous-personas-genai-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Pedagogia relevantă cultural** — introdusă de Gloria Ladson-Billings (1995), pune referințele culturale ale studenților marginalizați în centrul [[curriculum-design|designului curriculumului]]. Ea se sprijină pe trei piloni: **succesul academic** (standarde riguroase care onorează identitatea culturală), **competența culturală** (conștiința critică privind cultura și puterea) și **[[critical-pedagogy|conștiința sociopolitică]]** (împuternicirea studenților de a contesta sistemele inechitabile). Pe măsură ce instrumentele de IA intră în sălile de clasă, pedagogia relevantă cultural a devenit o lentilă centrală pentru a evalua dacă [[generative-ai|IA]] amplifică sau șterge cunoașterea culturală non-dominantă.

## Întrebări de reflecție

- Pedagogia relevantă cultural se sprijină pe succesul academic, competența culturală și conștiința sociopolitică. Care dintre acești piloni este cel mai greu de atins cu instrumente de IA — și de ce?
- Un studiu a constatat că 94% dintre planurile de lecție generate de IA nu conțineau niciun conținut multicultural perceptibil, iar aproape niciunul nu atingea nivelul de transformare sau de acțiune socială. Dacă IA produce implicit conținut monocultural, a cui este responsabilitatea de a injecta perspectivele lipsă?
- Datele de antrenare ale IA sunt predominant occidentale și anglofone. Ce înseamnă ca un sistem să „marginalizeze activ” moduri de cunoaștere — și prin ce diferă aceasta de simpla lipsă de acces?
- Învățarea cu IA bazată pe comunitate propune ca epistemologiile trăite ale învățăceilor înșiși să fie standardul de evaluare a rezultatelor IA, iar refuzul și neutilizarea să fie tratate ca răspunsuri valide. Cum ai așeza cunoașterea comunității în postura de judecător al relevanței și al prejudiciului unei IA?
- Datele ancorate cultural pot îmbunătăți dramatic relevanța unei IA — un set de date despre cunoașterea indiană a dus un model mic de la aproape zero la nivelul unui model generalist mult mai mare. Dacă soluția constă în date mai bune, cine ar trebui să le construiască și să le dețină?
- Un studiu intercultural a constatat că aceleași comportamente de utilizare a IA erau judecate [[ethics|etice]] într-o țară și neetice în alta, indiferent de politica scrisă. Ce îți spune asta despre încercarea de a guverna utilizarea IA prin reguli uniforme?

## Introducere

## Rolul cu două tăișuri al IA în pedagogia relevantă cultural

IA poate sprijini profesorii în a face instruirea cultural responsivă, însă rezultatele ei implicite riscă totodată să **întărească narațiunile dominante** atunci când sunt lăsate nesolicitate.

- **Sprijin pentru profesori:** Wang et al. (2025) au construit **CulturAIEd**, un sistem bazat pe [[llm|LLM]] care îi ajută pe profesorii din [[k-12|K-12]] să proiecteze activități de [[ai-literacy|alfabetizare în IA]] cultural responsivă, combinând informațiile demografice ale studenților cu îndrumare bazată pe [[rubrics|rubrici]] (o listă de verificare CRT integrată în generare). Într-un pilot cu patru profesori, sistemul **a crescut încrederea profesorilor** în a identifica oportunități de responsivitate culturală și în a modifica activități existente, 78% dintre ei considerând sugestiile IA utile pentru diversificarea materialelor. Instrumentul vizează direct barierele de timp, formare și resurse care blochează implementarea pedagogiei relevante cultural.
- **Un proces de adaptare în etape, nu un singur prompt.** Pilotul CulturAIEd i-a condus pe profesori prin adaptare independentă, revizuire ghidată de listă de verificare și apoi rafinare asistată de instrument, iar autorii avertizează că modelele antrenate pe date largi pot reproduce clișee culturale, astfel încât rezultatul rămâne o schiță de revizuit în raport cu cunoașterea propriilor studenți ([[llm-cultural-relevance-k12|Wang et al., 2025]]).
- **Riscul de conținut monocultural:** [[civic-education-ai-lesson-plans|Trust et al. (2025)]] au analizat 310 planuri de lecție de educație civică generate de IA (2.230 de activități): **94% nu conțineau niciun conținut multicultural perceptibil**, iar dintre cele 144 care conțineau, 137 se situau la cel mai de jos nivel, „Aditiv” — **doar unul atingea nivelul „Transformare” și niciunul nu atingea „Acțiune socială”.** Toate cele trei [[conversational-ai|chatboturi]] au produs șabloane de lecție structural identice și monoculturale. Aceasta este dovada concretă că IA produce implicit curricule omogenizate, dacă [[teacher-ai-competency|profesorii]] nu intervin activ.

## Marginalizarea epistemică în sistemele de IA

Dincolo de generarea de lecții, pedagogia relevantă cultural se leagă de o critică mai profundă: datele de antrenare și procesele de design ale IA codifică cadre epistemice occidentale și anglofone care marginalizează alte moduri de cunoaștere.

- **Colonialitate epistemică:** Tali-Otmani (2026) susține că sistemele de IA generativă nu sunt epistemic neutre — datele de antrenare predominant occidentale **marginalizează activ cunoașterile minoritare**, producând o „dublă marginalizare” pentru [[inclusive-learning|studenții cu dizabilități]], ale căror epistemologii sunt atât subreprezentate în datele de antrenare, cât și excluse din design. Aceasta extinde conversația despre [[equity-in-ai-education|echitate]] de la *acces* la *a cui cunoaștere este validată*.
- **Redistribuirea autorității epistemice:** [[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez, Gyles & Peppler (2026)]] propun **învățarea cu IA bazată pe comunitate**, un cadru care repoziționează epistemologiile trăite și comunitare ale învățăceilor ca standard evaluativ al rezultatelor IA. Cele trei angajamente ale sale — **[[llm-training-and-fine-tuning|ajustare fină]] epistemică**, **redistribuirea autorității** și **discernământ [[situated-learning|situat]]** — calibrează încrederea în raport cu istoriile locale și expertiza comunității, tratând refuzul și neutilizarea strategică ca răspunsuri valide de pedagogie relevantă cultural la IA.

## Date și evaluare ancorate cultural

Un corp de lucrări abordează lacunele de *conținut* și de *evaluare* din spatele pedagogiei relevante cultural.

- **Date de antrenare non-occidentale:** IKS-Instruct oferă un **set de date de instruire [[multilingual-learning|multilingv]] cu 24.795 exemple** pentru [[teacher-role|predarea]] sistemelor de cunoaștere indiană către LLM-uri, în șapte [[language-learning|limbi]] și 41 de tehnici [[pedagogy|pedagogice]]. Un model compact de 7B ajustat pe domeniu a atins un scor median al judecătorului de 6.39 (față de 6.54 pentru un model generalist mult mai mare), în timp ce modelul de bază a obținut **aproape zero** pe dimensiunile specifice IKS, arătând cât de mult îmbunătățește relevanța datele ancorate cultural.
- **[[benchmark|Etaloane]] ale [[global-south|Sudului global]]:** etalonul **NSMQ Riddles** extrage 1,8K ghicitori științifice și matematice din 11 ani ai concursului național de științe și matematică din Ghana — unul dintre primele etaloane educaționale ale Sudului global — și a constatat că LLM-urile de ultimă generație **au rezultate sub cele ale celor mai buni elevi concurenți**, expunând părtinirea geografică în modul de evaluare a modelelor.
- **Cultura înaintea politicii:** un sondaj intercultural asupra studenților la [[cs-education|informatică]] din Canada și Coreea de Sud a constatat că **cultura, nu textul politicii, a determinat percepțiile privind eticitatea utilizării IA** — comportamente identice au fost judecate diferit între cohorte, ceea ce întărește nevoia de comunicare cultural conștientă, nu de reguli abstracte.
- **Navigarea culturală este acolo unde sprijinul IA este cel mai slab:** studenții internaționali au evaluat IA conversațională cel mai sus pentru gramatică, structură și rezumare (medie 4.27) și cel mai jos pentru navigare culturală (medie 3.49) ([[international-students-conversational-ai-adaptation|Nourian et al. (2026)]]).
- **Adaptarea culturală ca gesturi de design:** [[culturally-aware-student-stress-chatbot-2026|Bashir și Afzal (2026)]] operaționalizează relevanța culturală într-un sistem de sprijin pentru [[well-being|bunăstare]] bazat pe IA ([[culturally-aware-student-stress-chatbot-2026|Sukoon]]) prin trei gesturi: o evaluare bilingvă cu 20 de întrebări, cu etichete paralele în engleză și urdu; un prompt de sistem care instruiește modelul să răspundă în acord cu normele sociale și culturale pakistaneze și să folosească expresii în urdu și în urdu romanizat acolo unde este potrivit; și o sensibilitate explicită la factorii de stres importanți local (așteptările familiei, presiunea financiară, relațiile ierarhice profesor–student). Justificarea lor este atât empirică, cât și etică — [[explainable-ai|importanța caracteristicilor]] a plasat relația profesor–student pe locul al doilea între predictorii stresului — dar ei recunosc că adaptarea trăiește în prompt, nu în pipeline-ul de NLP, și că adecvarea culturală a fost evaluată doar prin testare informală, nu de către studenții cărora sistemul li se adresează.

## Îndrumare practică

Ancorat în cercetare, educatorii și designerii pot aplica pedagogia relevantă cultural la IA:

- **Tratează IA ca generator de schițe, nu ca autoritate.** Constatările lui Trust et al. privind educația civică arată că profesorii trebuie să injecteze [[critical-thinking|gândirea de ordin superior]] și perspectivele multiculturale pe care IA le omite; [[human-in-the-loop-ai|judecata umană]] rămâne esențială pentru autenticitatea culturală și alinierea la comunitate.
- **Stratifică contextul demografic și cultural în prompturi și instrumente.** CulturAIEd și [[connected-ai-lesson-planning-vietnam|ConnectED]] (un sistem vietnamez de planificare a lecțiilor aliniat la curriculum) arată că șabloanele de prompt structurate și ancorate local, împreună cu porți de validare din partea profesorului, îmbunătățesc potrivirea culturală față de generarea generică.
- **Așază cunoașterea comunității ca standard evaluativ.** Urmând învățarea cu IA bazată pe comunitate, pune învățăceii să judece rezultatele IA după criterii ancorate local de relevanță, prejudiciu și utilitate și onorează contextele în care refuzul sau neutilizarea este alegerea corectă.
- **Adoptă și evaluează seturi de date ancorate cultural.** IKS-Instruct și NSMQ Riddles arată că datele [[discipline-specific-aied|specifice domeniului]] și non-occidentale îmbunătățesc semnificativ atât relevanța, cât și onestitatea evaluării.
- **Pune IA să intervieveze profesorul înainte de a schița.** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai et al. (2026)]] descriu un planificator de lecții cultural responsiv a cărui arhitectură interactivă de prompturi semiautomate pune mai întâi întrebări despre context și cultură, apoi schițează pe baza răspunsurilor profesorului însuși, în loc să producă un plan generic.

## Implicații pentru practică

**Pentru instructori**

- Nu livra niciodată un plan de lecție IA nesolicitat drept cultural responsiv. Cifra de 94% este comportamentul implicit, așa că conținutul cultural trebuie specificat explicit și verificat punct cu punct.
- Clasifică-ți propriile adăugiri pe scara Aditiv/Transformare/Acțiune socială și țintește cu cel puțin o treaptă mai sus decât pare firesc. Cea mai mare parte a diversității generate se află la baza scării.
- Nu presupune că politica instituției tale călătorește împreună cu studenții tăi. Contextul cultural le modelează judecățile etice mai mult decât o face regulamentul.

**Pentru dezvoltatori**

- Tratează adecvarea culturală ca problemă de pipeline, nu de prompt. Limita asumată a pilotului este că adaptarea stătea în prompt, ceea ce înseamnă că dispare atunci când promptul se schimbă.
- Evaluează conținutul generat pe scara completă, raportând câte itemi ating nivelul Transformare sau Acțiune socială — o numărătoare a diversității care se oprește la Aditiv va părea satisfăcătoare și va însemna foarte puțin.
- Fă relația profesor–student vizibilă în orice instrumentezi; importanța caracteristicilor a plasat-o pe locul al doilea între predictorii stresului în lucrarea citată, iar ea este activul pe care generarea generică nu îl poate furniza.

**Pentru cercetători**

- Raportează conținutul cultural pe niveluri, nu ca prezență sau absență, căci prezența de 94% față de 6% nu spune nimic despre care anume 6%.
- Distinge explicit rezultatele privind percepția profesorilor de rezultatele privind studenții atunci când raportezi piloturi.

## Idei greșite frecvente

**„Rezultatele IA sunt cultural neutre dacă nu ceri cultură prin prompt.”** Implicitul nu este neutru, ci dominant. Din cele **310 planuri de lecție de educație civică generate de IA** analizate (**2.230 de activități**), **94% nu ofereau nimic perceptibil multicultural**. Dintre cele 144 de activități care ofereau, **137 se situau la cel mai de jos nivel, „Aditiv”, doar una atingea „Transformarea” și niciuna nu atingea „Acțiunea socială”.** Lăsate nesolicitate, modelele au reprodus un implicit nedivers, așa că [[prompt-engineering|promptarea]] pentru cultură nu este o [[bias-mitigation|atenuare a părtinirii]], ci singurul motiv pentru care ceva din ea apare.

**„Adăugarea de exemple multiculturale constituie pedagogie relevantă cultural.”** Ierarhia cadrului însuși spune altfel, iar rezultatul generat arată de ce distincția este operațional importantă. Conținutul aditiv lasă neatinsă structura și ipotezele unității; Transformarea schimbă felul în care conținutul este încadrat; Acțiunea socială le cere învățăceilor să acționeze asupra lui. Confundarea reprezentării cu transformarea este felul în care un corpus poate fi 6% nevid la diversitate și totuși departe de a fi cultural responsiv.

**„Politica instituțională de utilizare a IA determină ce consideră studenții etic.”** Cultura face mai multă muncă decât textul politicii. Un sondaj intercultural asupra studenților la [[cs-education|informatică]] din Canada și Coreea de Sud a constatat că **cultura, nu politica, a determinat percepțiile privind eticitatea utilizării IA** — comportamente identice au fost judecate diferit între cohorte. O politică unică la nivel de instituție nu produce, așadar, o etică comună, iar tratarea ei ca și cum ar face-o te va face să-ți citești greșit studenții.

**„Un pilot cu patru profesori care arată că profesorii se simt mai încrezători este dovada că abordarea funcționează.”** Este o dovadă despre percepția profesorilor, care merită avută și nu este același lucru. În acel pilot, încrederea profesorilor în a identifica oportunități de responsivitate culturală a crescut și **78% au considerat sugestiile IA utile pentru diversificarea materialelor** — în timp ce autorii recunosc că adaptarea culturală trăiește **în prompt, nu în pipeline-ul de NLP**, și că adecvarea culturală a fost evaluată, nu proiectată. Încrederea plus utilitatea nu înseamnă relevanță culturală demonstrată pentru studenți.
