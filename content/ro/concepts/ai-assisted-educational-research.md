---
title: Cercetare educațională asistată de IA
created: "2026-10-05T10:45:00-04:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/ai-assisted-educational-research"
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-literacy, human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai, simulating-students, simulation]
methods: [research-methods-aied, meta-analysis-systematic-review, qualitative-research, quantitative-research, ai-ed-evaluation, benchmark, mixed-methods-research]
assessment: [educational-measurement, learning-gains, academic-integrity]
ethics: [ai-use-disclosure, hallucination-risk, trust]
audience: [researchers, instructors, faculty developers]
level: [higher ed]
page_kind: [synthesis]
connected_faqs: [making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research, classroom-research-ai-sotl]
confidence: medium
connected_resources: [learning-design-wiki]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [research-methods-aied, ai-ed-evaluation, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, qualitative-research, quantitative-research, mixed-methods-research, benchmark, educational-measurement, assessment-validity, learning-gains, simulating-students, simulation, student-modeling, knowledge-tracing, generative-ai, llm, human-in-the-loop-ai, ai-literacy, academic-integrity, ai-use-disclosure, hallucination-risk, trust, higher-ed, educational-development]
connected_articles: [ai-methodologies-science-education-research-2026, scaffolding-systematic-reviews-2026, dai-chan-responsible-genai-research-ai-literacy-2026, citation-errors-hallucinations-computing-education-2026, prisma-llm-ai-assisted-systematic-reviews-2026, genai-academic-search-workshop, persistent-ai-agents-academic-research, ai-assisted-writing-research-teams, educlaw-bench-pedagogical-llm-agents-2026, beagle-grounded-learner-emulation-2026, llm-student-simulation-misconception-faithfulness, llm-judged-helpfulness-pedagogy-signal, okon-ai-tools-research-productivity-nigeria-2026, ren-automated-coding-self-regulated-learning-2026, chandler-genai-literature-search-tools-scholarly-2026, zhao-ai-research-productivity-graduate-2026, crawford-death-literature-review-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Sinteză:** Cercetarea educațională asistată de IA este folosirea IA ca instrument al propriei activități savante a domeniului — căutarea și regăsirea literaturii, trierea înregistrărilor pentru revizuiri, codarea datelor calitative, analiza datelor, redactarea și editarea manuscriselor, precum și reflecția care întreabă ce fac aceste instrumente cu cunoașterea produsă. Ea se deosebește de cercetarea *despre* [[ai-education|IA în educație]]: designurile folosite pentru a studia dacă IA îi ajută pe învățăcei aparțin [[research-methods-aied|metodelor de cercetare]], evaluarea sistemelor de IA aparține [[ai-ed-evaluation|evaluării în IA educațională]], iar lectura unui singur studiu AIED aparține [[interpreting-and-applying-aied-research|interpretării și aplicării cercetării AIEd]]. Subiectul este fluxul de lucru al cercetătorului însuși și investigația practicianului-cercetător: cercetarea academică a predării și învățării (SoTL) și cercetarea în clasă, precum și mizele epistemice atunci când automatizarea intră în oricare dintre ele. Dovezile sunt subțiri și recente: o propunere de cadru, relatarea reflexivă a unei echipe de revizuire, un mic studiu cu grupuri focus, două studii bibliometrice, un raport de atelier și studii de caz cu un singur investigator. Ea descrie o direcție de mers, nu o practică consacrată, iar filonul cercetării practicianului este cel mai subțire dintre toate.

## Întrebări de reflecție

- Cine contează aici drept cercetător: academicianul finanțat, studentul la doctorat, lectorul care își studiază propria sală de curs? Pe care dintre aceștia îi descriu de fapt dovezile?
- Un screening automatizat a exclus un studiu din revizuirea ta. Cine răspunde pentru acea decizie — furnizorul, instrumentul, protocolul sau tu?
- Când un model rezumă surse pe care nu le-ai citit, ce parte a muncii savante ai încetat să mai faci?
- Un învățăcel simulat poate testa un tutor pe multe profiluri. Ce ai verifica înainte de a crede verdictul său despre studenți reali?
- Investigația practicianului este de obicei locală și mică. Ar trebui ca dovezile ei să atingă pragul unui trial finanțat sau să fie cântărite altfel, tocmai pentru că contextul este miza?
- Dacă IA a ajutat la redactarea unei lucrări, ce ar trebui să li se spună cititorilor și unde ar trebui să se afle această dezvăluire?

## Introducere

Cercetarea educațională asistată de IA este momentul în care domeniul își îndreaptă instrumentele de IA asupra propriei munci. Obiectul studiului nu este un învățăcel care folosește un [[intelligent-tutoring|tutor de IA]], ci un cercetător care folosește un model pentru a căuta, a tria, a extrage, a coda, a analiza sau a scrie. Ceea ce se schimbă este fluxul de lucru al cercetătorului și, mai discret, criteriile prin care rezultatul lui contează drept dovadă.

Accentul nu cade, în mod deliberat, pe cercetarea *despre* IA în educație. Întrebările privind faptul dacă un tutor de IA îmbunătățește învățarea sunt tratate de [[research-methods-aied|metodele de cercetare]], evaluarea sistemelor de IA de [[ai-ed-evaluation|evaluarea în IA educațională]], iar lectura precaută a unui singur studiu de [[interpreting-and-applying-aied-research|interpretarea și aplicarea cercetării AIEd]] și [[limitations-in-aied-research|limitările cercetării AIEd]]. Cele două literaturi sunt adesea confundate, iar afirmațiile despre instrumente din a doua sunt frecvent împrumutate pentru a susține prima.

Aria de cuprindere merge de la căutarea literaturii prin triere, codare, analiză și scriere și include reflecția epistemologică asupra a ceea ce face automatizarea cu cunoașterea pe care o produce un domeniu. Include de asemenea cercetarea practicianului: cercetarea academică a predării și învățării și investigația în clasă, unde un [[teacher-role|profesor]] își studiază propria practică. Acest filon este partea cea mai slabă a dovezilor, iar lacuna este enunțată deschis, nu netezită.

## Cum intră IA în fluxul de lucru al cercetării

Relatările despre utilizare sunt mai consecvente decât dovezile privind efectul. [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai și Chan (2026)]] au intervievat 28 de studenți doctoranzi în șapte grupuri focus dintr-o singură instituție și au constatat că 27 dintre cei 28 au folosit [[generative-ai|IA generativă]] undeva în cercetarea lor: ideare, [[meta-analysis-systematic-review|revizuirea literaturii]], explicare, prelucrarea datelor, programare, [[writing-education|scriere academică]], editare și traducere.

Participanții lor erau calibrați, nu creduli. Potriveau instrumentele cu sarcinile după miza percepută și cerințele intelectuale, foloseau IA mai intens în munca procedurală cu miză redusă și rămâneau precauți acolo unde contribuția savantă era centrală. De asemenea, au păstrat [[human-in-the-loop-ai|supravegherea umană]] pe tot parcursul, tratând modelul ca pe un asistent care putea fi „înșelător” sau „complet greșit”.

Constatarea privind politica este cea practică. Îndrumările instituționale existente vizau predarea, învățarea și evaluarea, iar participanții le-au perceput ca abstracte și nealiniate cu practica cercetării. Autorii propun linii directoare orientate spre cercetători, construite pe un cadru de [[ai-literacy|alfabetizare în IA]] cu patru dimensiuni, ca sprijin de tip schelă pentru dezvoltare, nu ca regulament.

Studiul acoperă o singură instituție, un grup autoselectat de 28 de persoane și relatări [[self-report-measures|auto-raportate]]; este posibil ca studenții să fi subraportat utilizarea din motive de integritate. El descrie cum folosește un grup capabil aceste instrumente, nu ce produce utilizarea.

## Căutarea și regăsirea literaturii

Un raport de atelier schițează o agendă, fără a o măsura. Atelierul CHIIR 2026 privind IA generativă și căutarea academică a reunit cercetători în interacțiunea și regăsirea informației umane, iar raportul său descrie sisteme construite pentru regăsirea documentelor care acum rezumă, recomandă, sintetizează și conversează — zdruncinând presupunerea că sistemul localizează sursele, în timp ce interpretarea rămâne la utilizator.

O prezentare fulger a testat modul în care modelele reconstituie cercetătorii. Față de adevărul de referință din OpenAlex și Google Scholar pentru 1.596 de autori de referință din 10 discipline și 8 regiuni globale, cercetătorii foarte citați au fost reconstituiți la aproximativ dublul ratei colegilor mai puțin citați, testând DeepSeek R1, Llama 4 Scout și Mixtral 8×7B.

Un [[librarians|bibliotecar]] a raportat un „decalaj de încredere”: studenții aveau adesea prea multă încredere în căutarea generativă, în timp ce cadrele didactice nu aveau deloc, iar atelierele într-o singură sesiune au fost considerate insuficiente pentru o alfabetizare durabilă. Firul de proiectare la care participanții au revenit cel mai mult a fost „fricțiunea” — menținerea utilizatorilor implicați în munca critică, uneori inconfortabilă, din care provine învățarea.

Raportul acoperă un singur eveniment, autoselectat, și consemnează în mare măsură opinii, principii de proiectare și întrebări de cercetare. Cifrele sale aparțin prezentărilor individuale, nu atelierului, și nimic din el nu arată că o căutare academică asistată de IA îmbunătățește sau dăunează învățării.

## Screeningul și automatizarea revizuirilor sistematice

Revizuirile sistematice sunt locul unde automatizarea a avansat cel mai mult și unde își arată limitele. [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]] reflectează asupra revizuirii unei echipe interdisciplinare și raportează că automatizarea a redus povara procedurală în principal la trierea rezumatelor — instrumente precum ASReview, SWIFT-Review, Covidence, AIScreenR și MetaMate —, în timp ce extragerea datelor, reconcilierea și sinteza au rămas în sarcina revizorilor umani. Mentoratul și discuțiile între colegi au funcționat ca infrastructură metodologică, nu ca simplă curtoazie.

Concluzia lor este o împărțire a muncii, nu o predare a ei: atribuiți automatizării sarcina procedurală, verificați fiecare rezultat și păstrați deciziile interpretative la oameni. Relatarea este reflecția unei singure echipe, fără condiție de comparație, așa că strategiile sale sunt descrise, nu testate.

[[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta și Lin (2026)]] cuantifică problema raportării în 888 de lucrări despre automatizarea revizuirilor, care cuprind 14.726 de elemente de adnotare. Din 2023 încoace, 38.0% dintre lucrările despre software și produse nu au avut nicio evaluare, față de 9.3% dintre lucrările despre [[llm|LLM]]. La triere și selecție tiparul se menține: lucrările despre software au avut în medie 3.2 elemente de evaluare substanțială, cu 39.3% care nu raportează niciunul, în timp ce lucrările despre LLM au avut în medie 7.3 elemente și o rată de 3.8% fără evaluare.

O evaluare favorabilă nu implica adecvarea pentru delegare. Dintre cele 118 lucrări despre LLM cu evaluări doar pozitive, 52% raportau totuși cel puțin o îngrijorare că fluxul de lucru cobora sub pragul cerut de rolul său. Accesul la modele era covârșitor proprietar: 84.1% din utilizarea LLM se baza pe sisteme proprietare sau găzduite, 11.0% era mixt și doar 4.9% era cu greutăți deschise.

Din aceste tipare autorii derivă PRISMA-LLM, un cadru cu trei straturi ale cărui cinci niveluri de implementare sunt niveluri de divulgare, nu niveluri de risc. Este o propunere oferită spre testare, nu o extensie oficială aprobată de Comitetul Executiv PRISMA. Tăcerea la nivel de lucrare, avertizează ei, nu este dovada absenței validării — aceasta poate exista într-un raport de produs, într-un protocol sau într-un depozit.

**O perspectivă de reglementare asupra aceleiași automatizări.** [[zhang-executor-partner-genai-systematic-review-2026|Zhang, Wang și Maeda (2026)]] nu întreabă ce face GenAI într-o revizuire, ci cine reglementează munca. Tratând o revizuire sistematică drept un sistem de învățare reglementat, ei cartografiază activitățile de revizuire pe premeditare, performanță și reflecție, apoi disting trei roluri: GenAI ca executant delegat în structuri definite de om, ca influență de co-reglementare asupra deciziilor revizorului și ca partener în reglarea împărtășită social. Aplicând cadrul la 60 de sinteze de dovezi asistate de GenAI, ei au constatat o utilizare raportată covârșitor în rolul de executant, cu co-reglementare episodică și puține dovezi de reglare împărtășită. Aceasta concordă cu tiparul la nivel de instrument descris mai sus, unde automatizarea se concentrează în triere și extragere, și adaugă un diagnostic: un pas poate fi util procedural lăsând neatinse monitorizarea, judecata și adaptarea revizorului.

## Codarea și analiza calitativă

Analiza calitativă este etapa în care interpretarea este produsul, ceea ce face delegarea mai greu de apărat. [[qualitative-research|Cercetarea calitativă]] adună dovezile privind codarea asistată de IA, inclusiv studii care arată că acordul om–model nu este același lucru cu calitatea codării și că erorile se pot propaga în cascadă prin analiza temporală. Acea literatură tratează modelul ca pe un auxiliar de scalare ale cărui rezultate necesită verificare față de judecata umană.

[[ai-methodologies-science-education-research-2026|Martin et al. (2026)]] descriu direct schimbarea de rol. Pe măsură ce se aplică modele de codare automatizată, cercetătorul trece de la codarea datelor studenților la validarea rezultatelor modelului; când modelele nesupravegheate grupează raționamente, algoritmul efectuează analiza exploratorie inițială. Cercetătorii, susțin ei, au nevoie tot mai mult de competențe de știința datelor alături de expertiza calitativă, [[quantitative-research|cantitativă]] și teoretică.

Cadrul lor oferă și verificarea care contează aici: [[explainable-ai|IA explicabilă]] poate dezvălui dacă codarea automatizată urmărește înțelegerea semantică sau doar cuvinte-cheie. O conductă de codare care concordă cu etichetele umane poate totuși să citească lucrul greșit.

Dovezi cuantificate că automatizarea poate egala codarea umană, nu doar o poate asista, vin din analiza conversației. [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi et al. (2026)]] au evaluat comparativ segmentarea în fire realizată de LLM pe transcrieri de grup mic și au testat apoi dacă etichetele explicite de fir oferă sprijin de tip schelă pentru codarea ulterioară cu schema relațională ABCDE: adăugarea etichetelor de fir generate de LLM la un prompt „tot deodată” a ridicat kappa Cohen pentru codarea mișcărilor de solicitare de la 0.0502 la 0.6325, iar segmentarea prin LLM a costat sub \$1 per transcriere, față de aproximativ \$25 pentru firele umane. Câștigul l-a adus structura discursului, nu capacitatea brută a modelului.

[[hur-computational-analysis-teacher-group-interactions-2026|Hur et al. (2026)]] oferă o tipologie a conducerii pe etape care clasifică fiecare dintre cele trei etape de analiză — explorare, interpretare și confirmare — ca fiind condusă în principal de om sau de computer. Într-un studiu de caz elaborat pe 15 înregistrări video din săli de matematică de liceu, un detector bazat pe postură care rula explorarea condusă de computer a scos la iveală 317 evenimente de interacțiune profesor–grup, constatările semnificative concentrându-se în punctele-cheie pe care euristica de detecție le privilegia ea însăși.
Indicatorii din transcrieri produși de LLM au concordat cu oamenii cel mai mult la constructe obiective (κ = .778 pentru întrebări explicite, .722 pentru discutarea matematicii) și cel mai puțin la cele subiective (κ = .562 pentru nevoie de ajutor, .531 pentru posibilă confuzie). Autorii citează Barany et al. (2024), a căror comparație a patru fluxuri de lucru cu caiete de cod a constatat că alternarea agentivității umane și a celei AI a produs caietele de cod de cea mai înaltă calitate, încadrând conducerea pe etape ca o alegere analitică ce poate fi numită, nu ca o implicită neexaminată.

[[ober-prompt-engineering-interview-transcripts-2026|Ober et al. (2026)]] combină codarea umană fundamentată, încorporările SentenceBERT și gruparea prin Affinity Propagation într-o conductă replicabilă, condusă de om, pentru analiza transcrierilor de interviuri. Pe șase grupuri focus cu 13 profesori de gimnaziu și liceu din SUA, conducta a produs 78 de clustere de prim nivel și 32 de H-clustere pentru comunicare și 79 și 32 pentru alfabetizarea digitală, dintre care revizuirea umană a păstrat 14, respectiv 16 clustere semnificative.
Promptarea ChatGPT-4o și Copilot a produs etichete identice pentru 33.3% (7 din 21) dintre clusterele de comunicare și 43.8% (7 din 16) dintre cele de alfabetizare digitală, cu similarități cosinus medii între 0.835 și 0.880. Codurile derivate din date au fost apoi mapate într-un caiet de cod Versiunea 2 rafinat, care a adăugat o categorie „predare” și a făcut explicite dimensiunile sociale și contextuale, iar revizuirea umană a fiecărei etichete nu a găsit [[hallucination-risk|halucinații]] clare.

[[potter-participatory-design-writing-analytics-2026|Potter et al. (2026)]] demonstrează o analiză tematică inductivă hibridă, de la un capăt la altul, în care GPT-4o a generat coduri inițiale și teme preliminare într-o platformă securizată [[rag|cu regăsire augmentată]], în timp ce cercetătorii au păstrat autoritatea interpretativă finală. Pe parcursul grupurilor focus cu nouă instructori de scriere din învățământul superior, trei cercetători de bază au recodat independent transcrierile, doi validatori externi au revizuit datele complete, iar echipa a consolidat patru teme — claritatea metricilor și a feedbackului, personalizarea și flexibilitatea pentru instructor, integrarea cu instrumentele existente și îmbunătățirile de interfață — fiecare mapată la o revizuire concretă de proiectare WAT-C. Modelul a exclus sau a reformulat ocazional citate, dar nu a fabricat niciunul, iar fluxul de lucru a redistribuit, în loc să elimine, munca cercetătorului: verificarea, contextualizarea și triangularea au adăugat straturi de revizuire în loc să economisească timp.

[[zambrano-llm-human-ai-codebook-development-2026|Zambrano et al. (2026)]] compară patru strategii de injectare a teoriei pentru construcția caietelor de cod cu LLM — Ateoretică, Teorie numită, Referințe complete oferite și Lucrări furnizate — pe 12 caiete de cod evaluate de 5 evaluatori pe 7 dimensiuni. Numirea teoriei fără furnizarea lucrărilor ei a depășit oferirea textelor complete la utilitate (4.40 față de 3.20 pentru Referințe complete oferite) și la concretețe (3.80 față de 2.40 pentru Lucrări furnizate), în timp ce lucrările complete au câștigat doar la alinierea teoretică (4.60 față de 3.60) și au reprodus cele patru etape ale modelului, în ciuda instrucțiunilor de a le evita. Rafinarea umană a rămas esențială în ambele studii: doi codori au fuzionat propuneri suprapuse ale GPT, iar caietele de cod finale s-au stabilizat la 11 și 15 constructe, astfel că fluxul de lucru a fost colaborare, nu delegare.

[[zhou-gaiva-human-ai-video-analysis-2026|Zhou et al. (2026)]] oferă primele dovezi de codare pe modalitatea video, cu codarea de către GPT-4o a transcrierilor din clasă ajungând la kappa 0.91 pentru Colaborare coordonată, față de kappa om–om 0.83. Evaluatorii umani au aplicat în mod fiabil [[rubrics|rubrica]] de transcriere, cu ICC 0.89–0.99 la acuratețe, completitudine și specificitate pe un subset dublu codat. Rezultatul a fost purtat de designul etapizat — transcriere MLLM urmată de codare LLM pe baza transcrierii —, întrucât codarea directă a videoclipului a concordat cu oamenii la cel mult kappa 0.20.

[[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone et al. (2026)]] raportează cel mai amplu caz de codare cu multiple părți interesate de până acum, ajustând fin GPT-4o-mini pe 14.100 de reflecții ale studenților, ceea ce a produs 18.883 de eșantioane etichetate într-o școală, o universitate și un departament de educație de stat. Acuratețea a depins de construct: Stabilirea obiectivelor a atins 91.28%, Reflecția asupra învățării 67.44%, iar Reglarea efortului 60.74%, cu 81.94% în ansamblu pe diviziunea finală. Fluxul de lucru de co-proiectare în nouă etape a costat aproximativ 744 de ore, aproape 500 dintre ele muncă specializată de dezvoltare a algoritmilor.

[[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith et al. (2026)]] oferă prima descompunere directă LLM-versus-om a codării deductive, promptând patru modele în 240 de celule de design, 8.040 de rânduri de date și 60.060 de prompturi pe eseuri despre concepte teoretice. Identitatea modelului a dominat varianța: eta-pătrat parțial 0.19 din varianța corelației și F = 578.36 în modelul de bias, în timp ce tipul de prompt a fost nesemnificativ. Calitatea a divergat de preț — Claude Sonnet 4 a înregistrat cel mai mic logit de eroare al modelului (-1.90), față de -1.05 la GPT-4.1 Mini, iar Gemini 2.5 Pro a costat \$178.13, dar a performat sub GPT-4.1 Full la \$56.77.

[[ober-persistence-pedagogical-agent-dialogues-2026|Ober et al. (2026)]] cartografiază sistematic acordul de codare la nivel de construct, rulând opt configurații ChatGPT-4o față de doi codori umani instruiți pe cinci constructe în dialogurile studenților cu un [[pedagogical-agent|agent pedagogic]]. Kappa de autoconsistență a variat între 0.865 și 0.890 între configurații, în timp ce kappa om–LLM a acoperit doar 0.000–0.419, așa că consistența fără aliniere umană este un semnal diagnostic care semnalează operaționalizarea constructului — instrumentul, nu modelul.

## Analiza datelor și mizele epistemice

[[ai-methodologies-science-education-research-2026|Martin, Rost, Koenen și Graulich (2026)]] presează însăși producția de cunoaștere a domeniului, iar articolul lor este coloana vertebrală a argumentului. Ancorați în relatarea lui Hasok Chang (2004) despre iterația epistemică — etape succesive de cunoaștere care se clădesc una pe alta spre scopuri epistemice —, ei trasează o paralelă cu dezvoltarea de aproximativ 150 de ani a termometrului și susțin că domeniul s-ar putea afla acum într-o iterație comparabilă.

Grija lor centrală este epistemică, nu tehnică. Problema măsurării nomice a lui Chang susține că măsurarea unei mărimi cere o lege care o raportează la ceva observabil, însă acea lege nu poate fi testată empiric fără a cunoaște deja mărimea. Funcțiile de măsurare derivate din IA, care provin din datele de antrenament și din optimizare, nu din cercetător, pot intensifica în loc să rezolve această problemă, pentru că pot părea precise și predictive rămânând opace.

Cadrul are șapte faze: formularea problemei; instrumentare și măsurare; experimentare și inferență bazată pe dovezi; comparații și replicare; construirea de norme și consens; implementare și consecințele ei; și rafinare continuă. Autorii le prezintă ca dimensiuni analitice care se pot repeta, suprapune sau lipsi, nu ca o secvență validată.

Comparabilitatea este faza cu cea mai ascuțită margine de [[equity-in-ai-education|echitate]]. Principiul lui Regnault cere ca un instrument să dea aceeași citire în aceleași condiții și ca instrumentele de același tip să concorde — dar comparabilitatea trebuie să se extindă peste populațiile de studenți, iar [[machine-learning|învățarea automată]] tinde să codeze mai bine ideile canonice decât felurile diverse în care studenții își exprimă ideile mai slabe.

Ei numesc și o problemă de responsabilitate. Cercetătorii folosesc modele preantrenate ale căror date de antrenament, [[llm-training-and-fine-tuning|ajustare fină]] și obiective pot să nu le cunoască, adăugând un strat de dependență epistemică; pentru că aceste sisteme provin din rețele socio-tehnice, responsabilitatea devine greu de alocat — o „problemă a multor mâini”.

Onestitatea necesară este că articolul nu raportează date și nu stabilește efecte asupra învățării. El nu arată că metodologiile IA îmbunătățesc cercetarea sau produc concluzii mai valide; acea comparație este propusă ca muncă viitoare, iar autorii admit că ipoteza lor „s-ar putea dovedi incorectă”.

## Scrierea de cercetare, citarea și integritatea

Scrierea este locul unde asistența IA este cea mai vizibilă și unde eșecurile ei au cele mai mari consecințe, pentru că o referință este o afirmație de responsabilitate. [[citation-errors-hallucinations-computing-education-2026|Denny et al. (2026)]] au auditat întreaga ACM Digital Library — 723.930 de publicații și 15.872.533 de referințe — și au urmărit 113.588 de referințe din 5.225 de lucrări de educație în informatică publicate din 2021 încoace.

Au verificat manual 828 de înregistrări suspecte și au găsit 30 de referințe care conțineau informații bibliografice verificabil fabricate în 14 lucrări, toate din 2025 și 2026. La Simpozionul Tehnic SIGCSE, numărul a crescut de la 3 în volumele din 2025 la 17 în 2026, apărând în 2.3% dintre lucrările din volumele din 2026. Șaptesprezece dintre cele 30 erau hibride, împerechind un titlu real cu autori fabricați sau incorecți.

Numărul lor este o limită inferioară deliberată, iar ei prezintă problema ca fiind comună, nu rezolvată de software. Autorii ar trebui să verifice fiecare lucrare citată, mai ales când IA generativă a fost folosită la scriere; recenzenții nu pot audita fiecare referință, așa că forumurile de publicare adoptă verificări țintite; editorii ar trebui să îmbunătățească metadatele. Detectarea automată moștenește defectele metadatelor pe care le tratează drept adevăr de referință.

Efectele de scară ale scrierii cu IA apar într-un al doilea studiu bibliometric. [[ai-assisted-writing-research-teams|Wang et al. (2026)]] au analizat 147.074 de publicații din revistele PLoS și din portofoliul Nature de la 2020 încoace și au asociat scrierea asistată de IA cu echipe mai mici, cu pondere mai mare de cercetători la început de carieră. La deplasarea extremă de la nicio asistență la asistență IA completă, dimensiunea echipei a fost cu 22.1% mai mică în PLoS și cu 45.5% mai mică în Nature (β Poisson = −0.250 și −0.607, ambele p < 0.01).

Impactul nu a avut de suferit în mod evident. Aproximativ 7.34% dintre lucrările PLoS asistate de IA și 7.40% dintre cele din Nature au atins topul 5% al FWCI, peste ambele grupuri de comparație scrise de oameni, iar comparațiile potrivite au arătat o probabilitate cu 3.0% și 2.7% mai mare de a atinge topul 5% al FWCI (ambele p < 0.01). Datele sunt observaționale, așa că autorii evită afirmațiile cauzale puternice.

## Agenți persistenți în mediul de cercetare

Dincolo de prompturile individuale, agenții persistenți sunt încorporați chiar în spațiul de lucru al cercetării. [[persistent-ai-agents-academic-research|Alzahrani (2026)]] raportează un studiu de caz de 115 zile cu un singur investigator asupra unui agent cu memorie durabilă, fișiere locale, instrumente externe, rutine programate și roluri delegate, care rulează în spațiul de lucru al unui medic-cercetător.

Rezultatele descriptive sunt mari. Telemetria recuperabilă a agentului principal a cuprins 75.671 de înregistrări deduplicate în 96 de zile active, o fracțiune de zile active de 0.835; spațiul de lucru conținea 502 fișiere legate de memorie, 17 directoare de agent configurate și 57 de fișiere de competențe. Un subset strict de 25 de zile din mai a cuprins 627 de evenimente finalizate de model și 73.950.305 tokenuri înregistrate, dintre care 82.9% erau citiri din cache, cu aproximativ US\$1.961 în cheltuieli de sistem observate.

Contribuția principală a studiului este un cadru de măsurare — PARE-M — construit pentru că rezultatele pe care un agent persistent ar trebui să le sprijine, cum ar fi guvernanța și costul pe artefact, sunt invizibile pentru [[benchmark|benchmark-urile]] episodice. Constatarea sa negativă centrală este că volumul agregat de interacțiune nu a demonstrat o reducere a aportului uman: pe măsură ce memoria și procedurile se acumulau, sfera muncii delegate se extindea, așa că tiparul cel mai puternic este extinderea capacității, nu substituirea dovedită a muncii.

Limitările sunt cele pe care le invită un singur caz autoobservat. Un singur cercetător a fost utilizator, proiectant, sursă de date, analist și beneficiar, fără grup de control, fără perioadă de referință și fără codor independent pentru evenimentele de guvernanță.

## Învățăcei simulați ca instrumente de cercetare și evaluare

[[simulating-students|Simularea studenților]] acoperă tehnica și fenomenul: cum se construiește un învățăcel sintetic a cărui stare de cunoaștere și ale cărui erori sunt suficient de fidele pentru a ține locul unei persoane. Același aparat servește drept instrument de cercetare și evaluare: la ce *folosește* un învățăcel sintetic atunci când o intervenție, un instrument, un benchmark sau un tutor trebuie testate la o scară sau în condiții pe care învățăceii reali nu le pot oferi.

Cea mai clară utilizare este evaluarea unui tutor în timp. [[educlaw-bench-pedagogical-llm-agents-2026|Lee et al. (2026)]] așază un agent-tutor într-o relație de 30 de zile cu un învățăcel simulat a cărui stăpânire, provenită dintr-un model de [[knowledge-tracing|urmărire a cunoașterii]] antrenat pe date de la studenți reali, îi determină răspunsurile. Evaluând 10 adaptoare de agent, fiecare adaptor a atins un platou în 5–10 zile, mult sub o referință de învățare ideală, un rezultat pe care evaluarea într-o singură sesiune nu îl poate atinge. O verificare de calibrare față de acuratețea observată a sondelor urmărește diagonala (ECE 0.049, Brier 0.033 pe 1,19 milioane de încercări).

Fidelitatea este precondiția și este măsurabilă. [[beagle-grounded-learner-emulation-2026|Wang et al. (2026)]] raportează o divergență comportamentală față de urmele studenților reali de DKL = 0.31, față de 0.53 pentru cea mai bună referință, iar într-un test Turing cu 71 de evaluatori urmele sale au fost statistic indistinguibile de datele studenților reali (52.8% acuratețe, d′ = 0.15). Eșecul de evitat este biasul de competență: modelele promptate rezolvă sarcina prea bine ca să țină locul novicilor.

Starea de credință este partea ușor de falsificat. [[llm-student-simulation-misconception-faithfulness|Do, Sonkar și Sachan (2026)]] au arătat că, pe șapte modele de la 4B la 120B parametri, simulatorii abandonau o [[misconceptions|idee greșită]] atribuită și re-rezolvau din cunoașterea internă la rate aproape uniforme sub feedback țintit, nealiniat și generic. Ei cuantifică acest lucru cu un Scor de răsturnare selectivă și ridică fidelitatea cu până la +0.56 prin antrenament, ceea ce este chiar ideea: [[prompt-engineering|promptarea]] unei personae nu construiește un învățăcel.

Învățăceii simulați servesc și ca banc de test controlat pentru instrumentele de evaluare înseși. [[llm-judged-helpfulness-pedagogy-signal|Fan et al. (2026)]] au împerecheat fiecare dintre trei baze de tutor cu un învățăcel simulat slab, fix, sub un protocol preînregistrat, și au constatat că rubricile generale de utilitate poartă puțin semnal [[pedagogy|pedagogic]], cu șapte politici întinzându-se pe 2.3 puncte de pedagogie evaluată în interiorul unei benzi de 0.25 puncte de utilitate evaluată. Turele care dezvăluiau răspunsul erau urmate de mai puțină muncă independentă a studentului la fiecare bază.

Avertismentul merită spus deschis: verdictul unui [[simulation|simulator]] este la fel de bun ca simulatorul, iar acoperirea sa tinde spre învățăceii cei mai ușori.

## Cercetarea practicianului: SoTL și investigația în clasă

Cercetarea practicianului este filonul pe care dovezile îl documentează cel mai puțin. Cercetarea academică a predării și învățării și cercetarea în clasă sunt investigații ale practicianului — un profesor care își studiază propriul curs, adesea la scară mică, adesea ca auto-studiu —, iar literatura nu oferă o relatare cercetată a utilizării IA în acel mod.

Cele mai apropiate dovezi sunt adiacente, nu direct relevante. Studenții doctoranzi din [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai și Chan (2026)]] învățau să fie cercetători, nu își studiau propria predare. Echipa din [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]] a realizat o revizuire interdisciplinară formală, nu un proiect local. Studiile bibliometrice descriu discipline și edituri, nu săli de curs.

Afirmația onestă este deci o lacună, nu o constatare. Investigația practicianului asistată de IA este plauzibil răspândită și aproape nedocumentată; a prezenta dovezile despre automatizarea revizuirilor și cele bibliometrice ca și cum ar fi stabilit cum ar trebui un lector să folosească IA pentru a-și studia propria predare ar fi o exagerare.

Ceea ce poate fi transferat este o dispoziție, nu un rezultat: numiți rolul IA în metode, păstrați deciziile interpretative la oameni și raportați ce a fost și ce nu a fost verificat.

## Ce nu stabilește încă dovezile

- **Nicio comparație directă.** Martin et al. propun comparația între metodele asistate de IA și cele tradiționale ca muncă viitoare. Niciun articol de referință nu arată că o metodologie IA produce concluzii mai valide.
- **Designuri subțiri peste tot.** Ancorele sunt o propunere de cadru, relatarea reflexivă a unei echipe, un raport de atelier, un studiu cu grupuri focus și bibliometrii observaționale. Niciuna nu este un [[rct|trial controlat]] al unei metode asistate de IA.
- **O lacună de raportare, nu un audit al practicii.** PRISMA-LLM citește tăcerea la nivel de lucrare; un flux de lucru fără evaluare în lucrarea sa poate fi totuși validat în altă parte.
- **Cercetarea practicianului este subreprezentată.** Doar câteva studii menționează SoTL sau cercetarea în clasă, așa că dovezile nu pot fundamenta afirmații despre profesori care își studiază propria practică.
- **O țintă mișcătoare.** Instrumentele se îmbunătățesc mai repede decât publicarea, așa că o constatare despre un flux de lucru din 2025 descrie o generație de sisteme care poate nu mai există în acea formă.

## Idei greșite frecvente

- **„Lucrările despre LLM și cele despre software sunt evaluate la fel de bine.”** Din 2023, **38.0% dintre lucrările despre software și produse nu au raportat nicio evaluare, față de 9.3% dintre lucrările despre LLM**. Decalajul este mare și contrazice presupunerea că instrumentele mai noi sunt testate mai puțin riguros.
- **„Stratificarea pe sarcini rezolvă decalajul.”** **Decalajul supraviețuiește stratificării**: la triere și selecție, lucrările despre software au avut în medie **3.2 elemente de evaluare substanțială, cu 39.3% care nu raportează niciunul**, în timp ce lucrările despre LLM au avut mai multe. Diferența este o proprietate sistematică a clasei de lucrări, nu a sarcinii.
- **„O evaluare pozitivă înseamnă că fluxul de lucru a atins pragul vizat.”** Dintre **118 lucrări despre LLM cu evaluări doar pozitive, 52% raportau totuși cel puțin o îngrijorare că fluxul de lucru cobora sub pragul cerut de rolul său**. Jumătate dintre evaluările pozitive conțineau propria lor infirmare.

## Referințe

Martin, P. P., Rost, M., Koenen, J., & Graulich, N. (2026). [Amid an Epistemic Iteration: How AI Methodologies May Transform the Nature of Science Education Research](https://doi.org/10.1007/s11191-026-00789-7). *Science & Education*.

Wang, X., Dadashipour, F., Basori, Maeda, Y., & Richardson, J. C. (2026). [Scaffolding systematic reviews in learning design and technology through mentoring and AI integration](https://doi.org/10.1007/s11423-026-10629-8). *Educational Technology Research and Development*.

Dai, W., & Chan, C. K. Y. (2026). [Shaping responsible GenAI use in research through AI literacy-oriented guidelines: Insights from postgraduate students](https://doi.org/10.1186/s41239-026-00609-6). *International Journal of Educational Technology in Higher Education, 23*, 33.

Denny, P., Barbre, G., Blake, M., Hua, Y. C., Leinonen, J., Luxton-Reilly, A., Prather, J., & Reeves, B. N. (2026). [Testing Our Foundations: Citation Trends, Errors, and Emerging Hallucinations in the Computing Education Literature](https://arxiv.org/abs/2609.16574). arXiv preprint.

Zabaleta, M., & Lin, B. (2026). [PRISMA-LLM: An Empirical Reporting Framework for AI-Assisted Systematic Reviews](https://arxiv.org/abs/2609.11559). arXiv preprint.

Liu, Y., Arguello, J., Hoeber, O., et al. (2026). [Report on CHIIR 2026 Workshop on Generative AI and Academic Search (GAI&AS)](https://arxiv.org/abs/2606.08936). *ACM SIGIR Forum*.

Alzahrani, A. H. (2026). [Persistent AI Agents in Academic Research: A Single-Investigator Implementation Case Study](https://arxiv.org/abs/2605.26870). arXiv preprint.

Wang, H., Zhang, M., Bu, Y., Zhao, S. X., & Liu, M. (2026). [Smaller, Younger, and More Impactful: How AI-Assisted Writing Transforms Research Teams](https://arxiv.org/abs/2605.27404). arXiv preprint.

Lee, U., Lee, S., Jeong, Y., Lee, E., Shin, M., & Kwon, H. (2026). [EduClaw-Bench: A Long-Horizon Benchmark for Pedagogical LLM Agents with Simulated Learners](https://arxiv.org/abs/2608.03206). arXiv preprint.

Wang, H. D., Cohn, C., Xu, Z., Guo, S., Biswas, G., & Ma, M. (2026). [BEAGLE: Behavior-Enforced Agent for Grounded Learner Emulation](https://arxiv.org/abs/2602.13280). arXiv preprint.

Do, H., Sonkar, S., & Sachan, M. (2026). [Simulating Students or Sycophantic Problem Solving? On Misconception Faithfulness of LLM Simulators](https://arxiv.org/abs/2605.12748). arXiv preprint.

Fan, S., Deng, B., Xu, M., Liu, J., & Zhang, H. (2026). [Rethinking LLM-Judged Helpfulness as a Pedagogy Signal: A Pre-Registered Audit Across Tutor Models](https://arxiv.org/abs/2607.28128). arXiv preprint.
