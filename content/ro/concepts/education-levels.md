---
title: "Nivelurile educației"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/education-levels"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-education, learner-identity]
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
technology: [adaptive-learning, personalized-learning]
assessment: [assessment, learning-gains]
methods: [meta-analysis-systematic-review]
audience: [learners, parents and families]
institutions: [educational-policy-ai, governance]
ethics: [differential-effects-across-learner-groups, equity-in-ai-education, privacy, pedagogical-safety]
discipline: [teacher education]
level: [preschool, primary education, middle school, secondary, k 12, higher ed, undergraduate, graduate, adult learning, special education]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [primary-education, secondary-education, undergraduate-education, graduate-education, k-12, early-childhood-elementary-ai-education, higher-ed, adult-learning, special-education, teacher-education, vocational-education, learners, parents-and-families, differential-effects-across-learner-groups]
connected_articles: [adaptive-intelligent-tutoring-primary-mathematics-2026, dai-chatbots-problem-posing-primary-2026, chatgpt-music-education-junior-high-2026, ai-lms-middle-school-longitudinal, stromberg-generative-ai-learning-penalty-secondary-2026, llm-reliance-types-undergrad, ai-assisted-seminar-learning-information-literacy-2026, ai-mediated-research-agency-formation-2026, data-privacy-ai-african-higher-education-2026, ai-adoption-readiness-ukraine-education-managers-2026, ai-ive-pbl-vocational-design-creativity-2026, preschool-teachers-ai-behavioral-intention-2026, vahedian-children-attitudes-ai-chatbot-2026, yim-ai-literacy-primary-schools-review-2025, perez-montesdeoca-genai-secondary-systematic-review-2026, torres-peralta-perceived-learning-engagement-homework-2026, kumar-chatgpt-academic-assignments-2025, zaripova-genai-self-regulation-neuroai-competence-2026, zhi-modeling-measuring-graduate-genai-literacy-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Nivelurile educației** — treptele care organizează metadatele `level`: **preșcolar**, **învățământ primar**, **gimnaziu**, **învățământ secundar**, **K-12**, **învățământ superior**, **licență**, **masterat și doctorat**, **învățarea adulților**, **educația specială** și **[[teacher-role|formarea profesorilor]]**. Această pagină-umbrelă acoperă domeniul ca întreg, nu o singură treaptă, explicând ce se schimbă când treci de la o treaptă la alta, de ce ruptura dintre școală și universitate contează mai mult decât disciplina predată și unde dovezile despre IA sunt dense și unde sunt subțiri.

## Întrebări de reflecție

- Un seminar de masterat și o lecție de matematică pentru clasa a II-a sunt amândouă „educație”, însă un instrument care ajută la una poate dăuna la cealaltă. Ce anume ține de treaptă — nu de disciplină — schimbă felul în care arată o utilizare bună a IA?
- Un studiu cu 132 de elevi de clasa a II-a a constatat că un tutor adaptiv de matematică nu este mai bun decât o secvență fixă. Ați aștepta același rezultat nul pentru un student universitar și ce capacitate a cursantului presupune în mod tacit adaptarea?
- „K-12” și „învățământul superior” comprimă fiecare mai multe contexte distincte într-o singură etichetă. Ce comparații ascund aceste etichete?
- Dacă baza de dovezi a unei trepte este subțire, răspunsul onest este să nu spunem nimic, să împrumutăm de la o treaptă vecină sau să proiectăm un studiu?

## Introducere

Câmpul de metadate `level` numește treapta de educație despre care este o sursă — trepte, nu vârste: **preșcolar**, **învățământ primar**, **gimnaziu**, **învățământ secundar**, **K-12**, **învățământ superior**, **licență**, **masterat și doctorat**, **învățarea adulților**, **educația specială**. Unele numesc o etapă de școlarizare, două numesc cele două jumătăți foarte diferite ale studiilor universitare, iar două numesc o [[learners|populație de cursanți]] în loc de o etapă. O sursă poate purta mai multe trepte simultan. Formarea profesorilor nu este o treaptă: este un domeniu profesional, etichetat la [[discipline-specific-aied|disciplină]] pentru că traversează studiile de licență și cele postuniversitare (formarea inițială) și învățământul preuniversitar și învățarea adulților (formarea continuă).

Paginile treptelor fac munca de aprofundare și însoțesc orice lectură a domeniului. În anii de școală: [[early-childhood-elementary-ai-education|educația timpurie]] (preșcolarul și primii ani), [[primary-education|învățământul primar]] (aproximativ vârstele 5–11) și [[secondary-education|învățământul secundar]] (gimnaziu și liceu împreună), cu [[k-12]] reținând constatările transversale. În studiile universitare: [[higher-ed|învățământul superior]] ca umbrelă, [[undergraduate-education|învățământul de licență]] pentru cursurile supuse judecății externe și [[graduate-education|studiile de masterat și doctorat]] pentru îndrumare, formare în cercetare și [[professions-education|programe profesionale]]. În afara celor două scări: [[adult-learning|învățarea adulților]], [[vocational-education|educația și formarea profesională]], [[special-education|educația specială]] și [[teacher-education|formarea profesorilor]].

## Ce deosebește o treaptă de alta

Treptele diferă simultan de-a lungul mai multor axe, iar cercetarea despre IA variază de obicei doar una dintre ele.

- **Capacitatea de autoreglare.** Două versiuni ale aceluiași tutor de matematică pentru clasa a II-a — conținut, interfață, feedback și indicii verbale identice, diferind doar dacă selecția sarcinilor urma o estimare de stăpânire bazată pe [[knowledge-tracing|Bayesian Knowledge Tracing]] — nu au produs nicio diferență la post-test între 132 de copii de șapte ani (F(1, 124) = 0.32, p = .574). Prima explicație a autorilor este dezvoltativă: [[adaptive-learning|sistemele adaptive]] presupun cursanți care pot angaja feedbackul, își pot regla efortul și pot rămâne concentrați, iar copiii mici au o [[self-regulated-learning|autoreglare]] limitată ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley et al., 2026]]).
- **Cine mediază interacțiunea.** În treptele școlare, un adult stă între cursant și instrument. Un sondaj pe 270 de educatoare a constatat că intenția de adoptare era determinată de [[technology-acceptance-model|utilitatea percepută]], de ușurința utilizării, de [[self-efficacy|autoeficacitatea]] în IA și de [[anxiety-and-stress|anxietatea față de IA]] — iar studiul a exclus în mod deliberat IA adresată copiilor ([[preschool-teachers-ai-behavioral-intention-2026|Duan et al., 2026]]).
- **Pentru ce servește evaluarea.** Evaluarea din secundar alimentează mize externe; evaluarea universitară este lucrări de curs și credențiale; evaluarea din studiile doctorale este formarea unui cercetător.
- **[[prior-knowledge|Cunoștințele prealabile]].** Cunoștințele prealabile au dominat performanța la post-test din acel studiu (F(1, 124) = 206.99, p < .001, η²p = .63), așa că eticheta unei trepte corelează cu un nivel de cunoștințe, dar nu este egală cu el.

## Anii de școală și anii de universitate

Cea mai importantă diviziune este ruptura dintre școală și universitate, iar cele două etichete cele mai frecvente fie o ascund, fie o traversează.

În anii de școală, rezultatul măsurat se schimbă brusc de la o treaptă la alta. În primar este învățarea la disciplină: 97 de elevi chinezi de clasa a III-a care foloseau [[conversational-ai|chatboți GenAI]] în [[science-education|investigația științifică]] au formulat probleme mai bune decât un grup de control cu motor de căutare (t = 2.47, p = 0.015) ([[dai-chatbots-problem-posing-primary-2026|Dai et al., 2026]]). În secundar, rezultatul devine adesea atitudine, nu performanță. Un sondaj pe 508 elevi taiwanezi de gimnaziu a constatat că atractivitatea experiențială acționa prin plăcere pentru a modela intenția de a folosi [[generative-ai|ChatGPT]] la învățarea versurilor (XM → PEOU β = 0.630; PE → ATU β = 0.369), cu 81.5% pe versiunea gratuită — un fapt de [[equity-in-ai-education|echitate]] a accesului deghizat în constatare despre acceptarea tehnologiei ([[chatgpt-music-education-junior-high-2026|Weng et al., 2026]]). Secundarul găzduiește și cel mai mare semnal de alarmă privind învățarea din literatură: la 26,811 elevi chinezi din clasele a VII-a–a XII-a, scorurile la teme au crescut cu 18% și timpul de finalizare a scăzut cu 30%, în timp ce scorurile la [[summative-assessment|examenele fără acces la materiale]] au scăzut cu aproximativ 20% în șase luni, concentrat în rândul celor ~81% al căror comportament indica externalizarea temelor ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg et al. (2026)]]).

Anii universitari se împart din nou. Studiile de licență sunt cursuri supuse judecății externe: între studenții care scriu la o universitate R1 care deservește minorități, [[ai-literacy|alfabetizarea în IA]] a prezis *ce tip* de dependență de [[llm|LLM]] are un student, nu cât de mult îl folosește ([[llm-reliance-types-undergrad|Hossain, 2026]]). Studiile postuniversitare sunt formare în cercetare, unde rezultatul se mută de la performanță la formare. La 420 de cercetători doctoranzi și postdoctoranzi în astronomie, dependența de IA a fost asociată negativ cu [[agency|autonomia]] de cercetare (r = −.355) și cu [[self-efficacy|autoeficacitatea]] (r = −.321), iar calea indirectă spre comportamentul inovator trecea în principal prin autonomie (−.115), nu prin autoeficacitate (−.069); sprijinul îndrumătorului a slăbit legătura negativă cu autonomia (B = .077, p = .020) ([[ai-mediated-research-agency-formation-2026|Han et al., 2026]]). Un doctorand este judecat după judecata pe care dependența de IA pare să o erodeze; un student de licență nu. A le pune pe amândouă sub „învățământ superior” ascunde acest lucru.

## Alfabetizarea în IA ca secvență de dezvoltare

Cele patru componente ale alfabetizării în IA din primar includ deja ceea ce cadrele pentru studiile postuniversitare tratează ca avansat. În 25 de studii empirice, [[yim-ai-literacy-primary-schools-review-2025|Yim și Su (2025)]] au găsit alfabetizare digitală pentru interacțiunea cu IA în 19, gândire computațională în 10, etică a IA în 10 și alfabetizare critică în date în 5. Agenții inteligenți au apărut în 15 studii, iar activitățile fără calculator în 3, așa că cea mai timpurie treaptă predă IA construind și inspectând un model, nu folosindu-l.

În secundar, constructul se transformă în judecată sub presiunea timpului. În 33 de studii, fiecare instrument testat a coborât sub 20% la itemii de biologie de ordin superior, în timp ce BingChat și Bard au ajuns la 92.11% la cei de bază ([[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca et al. (2026)]]). Câștigurile au apărut acolo unde studenții comparau și respingeau rezultatul și s-au estompat acolo unde instrumentul producea lucrarea. Ce spun studenții că învață abia dacă urmărește ce fac cu rezultatul: într-un studiu cu 1477 de respondenți, învățarea percepută și un indice de implicare au corelat la 0.052 ([[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta et al. (2026)]]).

La nivel de licență, pivotul este alfabetizarea, nu etica. La 304 studenți de licență și postuniversitari, alfabetizarea digitală a prezis performanța auto-raportată la teme (β = 0.393), în timp ce conștientizarea etică nu a prezis-o (β = −0.006) ([[kumar-chatgpt-academic-assignments-2025|Kumar et al. (2025)]]). La nivel de masterat și doctorat, decalajul este unul de judecată: studenții postuniversitari i-au depășit pe cei de licență cu d = 1.47 la etică și autonomie academică, iar frecvența utilizării a prezis competența cu β = 0.030 după ce etica și autoreglarea au intrat în model ([[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova et al. (2026)]]). Cadrul pentru studiile postuniversitare adaugă reflecția metacognitivă, dimensiunea care lipsește celor patru componente din primar ([[zhi-modeling-measuring-graduate-genai-literacy-2026|Zhi et al. (2026)]]).

Citit ca o secvență, continuumul schimbă ceea ce ar trebui să evalueze fiecare treaptă, nu ceea ce ar trebui să predea. Munca din primar cere un artefact pe care un copil îl poate explica, cea din secundar o comparație pe care un student o poate susține, iar cea din studiile postuniversitare o relatare a faptului care afirmații sunt ale candidatului însuși ([[academic-integrity|integritate academică]]). Un instrument adecvat la un capăt nu este dovadă la celălalt.

## Unde dovezile sunt concentrate și unde sunt subțiri

Dovezile sunt distribuite inegal, iar câmpul de metadate `level` face vizibilă această dezechilibrare.

**Dens.** Învățământul superior este treapta cel mai bine acoperită: paginile consultate aici includ un studiu de platformă de opt săptămâni cu 60 de studenți ingineri ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]), un sondaj pe 395 de manageri din educație ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen et al., 2026]]), o meta-sinteză a 18 studii africane despre învățământul superior ([[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]) și un studiu pe 420 de cercetători privind formarea doctorală ([[ai-mediated-research-agency-formation-2026|Han et al., 2026]]). Primarul și secundarul au și ele dovezi privind rezultatele.

**Subțire și, pe alocuri, absent.** Paginile consultate aici nu raportează niciun studiu privind rezultatele copiilor la treapta preșcolară; cea mai apropiată dovadă este un sondaj privind intențiile profesorilor, care a exclus instrumentele adresate copiilor ([[preschool-teachers-ai-behavioral-intention-2026|Duan et al., 2026]]). Gimnaziul apare în principal ca design *propus* și studiu longitudinal, nu ca rezultate raportate ([[ai-lms-middle-school-longitudinal|Etchie et al., 2026]]). Cea mai puternică dovadă a treptei profesionale sunt 63 de răspunsuri [[self-report-measures|auto-raportate]] dintr-un singur curs, despre care autorii spun că necesită replicare ([[ai-ive-pbl-vocational-design-creativity-2026|Jin et al., 2027]]). Dovezile pentru studiile postuniversitare sunt transversale, un model cu cale inversă potrivindu-se ceva mai bine decât cel dezvoltativ, așa că direcția de la dependență la autonomie redusă este inferată, nu confirmată ([[ai-mediated-research-agency-formation-2026|Han et al., 2026]]). Nimic din ce s-a consultat aici nu raportează dovezi privind rezultatele IA pentru **învățarea adulților** sau **educația specială** ca trepte; acestea au propria acoperire la [[adult-learning|învățarea adulților]] și [[special-education|educația specială]], iar constatările pentru vârsta școlară nu sunt generalizate pentru a umple golul.

Rezultatele pentru gimnaziu există acum: la 178 de elevi indonezieni de gimnaziu, sarcinile diagnostice cultural înrădăcinate au prezis performanța simbolică (β = 0.42) și implicarea (β = 0.37), iar profilurile diagnostice ale IA au corespuns judecăților experților (ICC = 0.81) ([[culturally-embedded-ai-diagnostic-assessment-2026|Anggara et al. (2026)]]).

Un tipar se menține la fiecare nivel investigat: stratul uman absoarbe cazurile cele mai dificile. Un expert uman a rămas la punctul de decizie privind credibilitatea pentru studenții ingineri chiar și atunci când recomandarea algoritmică a ajuns la F1 = 0.64 ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]); sprijinul îndrumătorului a fost singura condiție care a slăbit legăturile negative ale dependenței de IA în formarea doctorală ([[ai-mediated-research-agency-formation-2026|Han et al., 2026]]); iar adoptatorii sunt educatoarele din preșcolar, nu copiii ([[preschool-teachers-ai-behavioral-intention-2026|Duan et al., 2026]]).

## Ce schimbă de fapt un design adecvat nivelului

- **Autonomie și sprijin.** Cu cursanții mici, adaptați *nivelul de sprijin* — mai mult [[scaffolding|sprijin de tip schelă]], îndrumare sau indicii — nu dificultatea sarcinii; adaptarea dificultății nu a adus nimic în primarul timpuriu, în timp ce condiționarea pe stăpânire poate i-a ținut în urmă pe elevii din condiția adaptivă ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley et al., 2026]]).
- **Nivelul de lectură.** Un chatbot adaptat vârstei a folosit variabile de prompt pentru vârstele 7–9, 9–11 și 12–14, iar 63 de copii din clasele I–VIII l-au tratat ca sursă credibilă de informații ([[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed et al., 2025]]).
- **Medierea.** [[parents-and-families|Părinții]] și profesorii mediază în anii de școală, [[librarians|bibliotecarii]] și îndrumătorii în anii de universitate — iar omologul universitar este expertiza, nu tutela: platforma de inginerie a păstrat un om acolo unde algoritmul era cel mai puțin sigur ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]).
- **Mizele evaluării.** Designul LMS pentru gimnaziu condiționează IA după activitate, păstrând indicii limitate în modul de exersare și oprind IA la itemii notați ([[ai-lms-middle-school-longitudinal|Etchie et al., 2026]]) — o precauție pe care dovezile despre penalizarea învățării din secundar o fac concretă ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg et al. (2026)]]).
- **Obligații de protecție a datelor pentru minori.** Obligațiile cresc cu vârsta: pentru minori, propunerile sunt structurale — minimizarea datelor, constrângeri de răspuns adecvate vârstei, control al accesului bazat pe roluri, jurnale auditabile ([[ai-lms-middle-school-longitudinal|Etchie et al., 2026]]) — iar conștientizarea siguranței digitale a copiilor nu poate fi presupusă, deoarece unii au fost dispuși să împărtășească secrete unui chatbot ([[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed et al., 2025]]). Pentru adulți, obligațiile se mută spre consimțământ, control și flux transfrontalier de date ([[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]).
- **Guvernanță potrivită treptei.** Pregătirea este specifică fiecărui strat: 395 de manageri ucraineni au evaluat pregătirea personală cu 0.68 puncte peste pregătirea de sistem (d = 0.73), au invocat cel mai des absența reglementării (58.5%) și au evaluat [[personalized-learning|personalizarea]] — beneficiul cel mai promovat de furnizori — ca cea mai slabă dintre toate aplicațiile (29.4%) ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen et al., 2026]]).

## Implicații pentru IA în educație

- **Citiți câmpul treptei înainte de câmpul temei.** O constatare dintr-o treaptă este o ipoteză pentru alta, nu un rezultat transferabil.
- **Pentru cele mai tinere trepte, adaptați sprijinul, nu dificultatea sarcinii** ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley et al., 2026]]).
- **Nu portați un instrument peste ruptura școală/universitate fără a respecifica cine deține autoritatea epistemică.** Dependența care scade autonomia în formarea doctorală este un risc pentru formarea cercetătorului ([[ai-mediated-research-agency-formation-2026|Han et al., 2026]]).
- **Condiționați IA după activitate, nu după entuziasm**, și scalați obligațiile de confidențialitate cu vârsta ([[ai-lms-middle-school-longitudinal|Etchie et al., 2026]], [[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]).
- **Proiectați pentru adultul mediator al acelei trepte** — părinte, profesor, bibliotecar sau îndrumător — și măsurați-i pregătirea separat de cea a instituției ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen et al., 2026]], [[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]).
- **Spuneți clar când o treaptă nu are dovezi** și **nu confundați intenția cu performanța**: mai multe studii specifice unei trepte raportează atitudini sau rezultate [[self-report-measures|auto-raportate]], nu învățare.

## Idei greșite frecvente

**„Eticheta unei trepte vă spune ce poate face un cursant.”** Treapta și nivelul de cunoștințe corelează fără a fi egale. În studiul de tutorat pentru clasa a II-a, [[prior-knowledge|cunoștințele prealabile]] au dominat performanța la post-test (**F(1, 124) = 206.99, p < .001, η²p = .63**) — un efect mare care face din eticheta clasei un predictor slab alături de cunoștințele prealabile reale ale cursantului. A proiecta după treaptă și a ignora variația din interiorul treptei înseamnă a proiecta pentru media unei distribuții largi.

**„Disciplina predată contează mai mult decât nivelul de educație.”** Ruptura școală/universitate contează mai mult. Ceea ce se schimbă peste această graniță nu este conținutul, ci capacitatea de autoreglare, natura contractului de evaluare și cine este responsabil de învățare — de aceea un instrument care ajută un seminar de masterat poate dăuna unei lecții de clasa a II-a chiar și pe conținut comparabil.

**„Un [[intelligent-tutoring|tutor adaptiv]] ajută în mod egal la fiecare nivel.”** Comparația care izolează variabila este instructivă: două versiuni ale aceluiași tutor de matematică pentru clasa a II-a — conținut, interfață, feedback și indicii verbale identice — care diferă **doar dacă selecția sarcinilor urma un model bayesian de [[knowledge-tracing|urmărire a cunoștințelor]]**. Selecția adaptivă a sarcinilor este o intervenție sensibilă la nivel, iar beneficiul ei depinde de capacitatea cursanților de la acel nivel de a acționa pe baza adaptării.

**„Dovezile concentrate în învățământul superior se generalizează în jos.”** Nu se generalizează, iar distribuția literaturii este un avertisment, nu o comoditate. Unde dovezile sunt dense și unde sunt subțiri este o proprietate a economiei cercetării, nu a locului unde IA este cel mai folosit, așa că o afirmație despre K-12 derivată din eșantioane universitare este o extrapolare peste granița care contează cel mai mult.
