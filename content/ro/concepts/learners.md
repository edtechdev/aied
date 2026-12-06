---
title: "Învățăcei"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/learners"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
type: concept
foundations: [agency, learner-identity, ai-literacy]
pedagogy: [self-regulated-learning, motivation, metacognition, student-engagement, help-seeking, prior-knowledge, desirable-difficulties]
technology: [student-modeling, knowledge-tracing, simulating-students, adaptive-learning, personalized-learning]
ethics: [equity-in-ai-education, inclusive-learning]
level: [higher ed, k 12, adult learning]
audience: [learners, instructors, researchers]
connected_faqs: [how-ai-impacts-students, does-ai-help-students-learn, reducing-over-reliance, study-with-ai]
confidence: high
connected_concepts: [differential-effects-across-learner-groups, student-experience, learner-identity, agency, student-ai-interaction, cognitive-offloading, self-regulated-learning, help-seeking, metacognition, motivation, self-efficacy, student-engagement, prior-knowledge, student-modeling, knowledge-tracing, simulating-students, ai-literacy, equity-in-ai-education, well-being, misconceptions, stakeholders, assessment]
connected_articles: [uneven-impact-generative-ai-student-learning-2026, student-perceptions-ai-study-productivity-2026, student-llm-interaction-taxonomy-review-2026, student-ai-conversations-cognitive-engagement-2026, layer-sensitive-cognitive-offloading-writing-2026, genai-performance-vs-learning, shaw-nave-cognitive-surrender-2026, metacognitively-discordant-completion-genai-2026, verification-quality-reliance-calibration-genai-2026, simulating-students-llm-review-2026, stanbkt-bayesian-knowledge-tracing, demographic-signals-llm-student-assessment-2026, ai-literacy-learning-engagement-psych-capital-2026, genai-student-experiences-uk-he-survey-2026, mulisa-students-genai-integrity-perspectives-2026, munoz-misconduct-allegation-evidence-2026, wright-transcription-not-generation-2026, sharma-judgment-visible-genai-assessment-2026, harerimana-remote-proctoring-nursing-scoping-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Sinteză:** Învățăceii sunt publicul principal al [[ai-education|IA în educație]] — studenții din [[k-12|K-12]], [[higher-ed|învățământul superior]] și [[adult-learning|învățarea adulților]] a căror muncă, înțelegere și sentiment de sine sunt modelate acum de IA. Conceptele din partea învățăcelului formează o singură familie: ce trăiesc învățăceii ([[student-experience|experiența studentului]]), cine devin ([[learner-identity|identitatea învățăcelului]]), ce mai aleg ([[agency|agentivitate]]), cum interacționează efectiv cu instrumentul ([[student-ai-interaction|interacțiunea student–IA]]), dacă efortul și [[self-regulated-learning|autoreglarea]] lor rezistă sub el ([[cognitive-offloading|descărcarea cognitivă]]) și cum îi modelează sistemele de IA ([[student-modeling|modelarea studentului]]). Constatarea recurentă în această cercetare este că același instrument ajută și dăunează diferit diferiților învățăcei — câștigurile se concentrează acolo unde [[prior-knowledge|cunoașterea prealabilă]], [[ai-literacy|alfabetizarea în IA]] și obiceiurile de verificare există deja, iar inversarea se concentrează acolo unde IA înlocuiește gândirea pe care sarcina trebuia să o construiască.

## Întrebări de reflecție

- Care învățăcei din propriul dumneavoastră context ar fi atinși primii de un instrument nou de IA și pe care ar lăsa în urmă — și ce vă face să credeți asta?
- Cercetarea raportează adesea că studenții *cred* că IA i-a ajutat, în timp ce măsurătorile fără asistență nu arată niciun câștig, sau arată o pierdere. Dacă propria relatare a unui învățăcel este o dovadă nesigură, ce ați accepta ca dovadă că învățarea s-a produs?
- Învățăceii sunt descriși aici atât ca persoane care folosesc IA, cât și ca obiecte pe care IA le modelează ([[student-modeling|modele ale învățăcelului]], [[knowledge-tracing|urmărirea cunoașterii]], [[simulating-students|studenți simulați]]). Unde ar trebui ca un model al învățăcelului să informeze predarea și unde ar trebui să înceteze să fie de încredere?
- [[self-regulated-learning|Autoreglarea]] și [[prior-knowledge|cunoașterea prealabilă]] decid dacă sprijinul IA devine învățare sau substituire. Este acesta un deficit al învățăcelului de remediat, o problemă de proiectare de rezolvat sau o problemă de evaluare de corectat?
- Dacă un grup de învățăcei se descurcă slab cu un instrument de IA, proiectanții instrumentului sunt de obicei ultimii care află. Cum ar arăta concret, în instituția dumneavoastră, o rutină de a asculta învățăceii înainte și după implementare?
- [[agency|Agentivitatea învățăcelului]] și [[learner-identity|identitatea]] sunt în joc alături de performanță. Pe care dintre ele ați refuza să o schimbați pentru [[learning-gains|câștiguri de scor]] măsurabile — și designul evaluării dumneavoastră ar face vizibil acest refuz?

## Introducere

Învățăceii apar în cercetare în două ipostaze foarte diferite, iar estomparea lor produce cea mai mare parte a confuziei din domeniu. În prima, învățăceii sunt **persoane care folosesc IA**: pun întrebări, acceptă sau resping răspunsuri, își pierd sau își păstrează echilibrul și raportează experiențe de sprijin, vinovăție, anxietate și dependență. În a doua, învățăceii sunt **obiecte pe care sistemele de IA le modelează**: o estimare a competenței în [[knowledge-tracing|urmărirea cunoașterii]], o stare latentă în [[cognitive-diagnosis|diagnosticul cognitiv]] sau un [[simulating-students|student simulat]] care ține locul unuia real. Dovada despre prima provine din sondaje, interviuri, analiza jurnalelor și experimente; dovada despre a doua provine din mașinăria măsurării însăși — iar un model al unui învățăcel este o afirmație, nu un învățăcel.

Cele două ipostaze au nevoie de dovezi separate, iar conceptele din partea învățăcelului prezentate mai jos le țin distincte, arată cum se leagă și trimit la studiile din spatele lor. [[stakeholders]] acoperă cealaltă parte a aceluiași domeniu — [[teacher-role|profesorii]], [[administrator|administratorii]], proiectanții și responsabilii de politici — iar cele două pagini sunt menite a fi citite împreună.

## Cine contează ca învățăcel

Cercetarea tratează învățăceii pe întreaga durată a educației formale: elevii din [[k-12|K-12]], [[higher-ed|studenții universitari]], învățăceii din [[vocational-education|învățământul profesional]] și [[professional-training|formarea profesională]], precum și învățăceii [[adult-learning|adulți]] și [[lifelong-learning|pe tot parcursul vieții]], inclusiv [[special-education|învățăceii cu dizabilități]], învățăceii [[neurodiversity|neurodivergenți]] și învățăceii [[multilingual-learning|multilingvi]]. Două convenții contează. Întâi, „învățăcei” și „studenți” nu sunt interschimbabili într-un mod util: *studenții* numesc un rol instituțional, *învățăceii* numesc o activitate, iar o persoană poate fi una fără a fi cealaltă (un angajat în [[professional-training|formare la locul de muncă]] este un învățăcel, dar nu un student). Al doilea, învățăceii nu sunt un grup omogen, iar eterogenitatea este exact ceea ce cercetarea scoate mereu la suprafață — [[prior-knowledge|cunoașterea prealabilă]], [[self-regulated-learning|autoreglarea]], limba, accesul și statutul de dizabilitate schimbă toate dacă un instrument de IA ajută.

## Ce trăiesc învățăceii

[[student-experience|Experiența studentului]] este una dintre cele mai cercetate dimensiuni ale IA în educație, iar lecția sa centrală este că efectele sunt mixte, nu uniforme. [[student-perceptions-ai-study-productivity-2026|Cercetarea prin sondaj asupra productivității studiului]] constată că învățăceii raportează câștiguri reale de eficiență — 92.3% au spus că IA le-a îmbunătățit înțelegerea — alături de un decalaj pe care cifrele de titlu îl ascund: doar 38.5% au spus că le-a redus timpul total de studiu, iar jumătate au raportat că se bazează uneori pe IA în loc să încerce să învețe independent. [[uneven-impact-generative-ai-student-learning-2026|Analizele tiparelor de dependență]] merg mai departe: studenții cu niveluri diferite de [[ai-literacy|alfabetizare în IA]] și de competență de evaluare ajung în relații calitativ diferite cu instrumentul, astfel încât aceeași politică de curs produce rezultate diferite pentru învățăcei diferiți — sprijin pentru unii, substituire pentru alții. [[genai-student-experiences-uk-he-survey-2026|Studenții descriu atracția efortului minim]] în propriile cuvinte, ceea ce paginile despre [[academic-integrity|integritatea academică]] și [[misconceptions|idei greșite]] tratează ca pe o problemă de proiectare și politică, nu una morală.

Afecțiunea însoțește povestea cognitivă: [[anxiety-and-stress|anxietatea și stresul]] și [[well-being|bunăstarea]] documentează anxietatea de a fi depășit, de a fi acuzat de abatere și de a nu-și mai merita diploma. Modelele mentale ale învățăceilor despre IA — ce cred ei că este și la ce cred că folosește — se află în amonte de întrebarea dacă o folosesc bine, motiv pentru care [[misconceptions|ideile greșite]] și [[framing-ai-use-for-students|formularea utilizării IA pentru studenți]] apar în toată cercetarea despre învățăcei.

Relatările învățăceilor complică și povestea integrității care încadrează atât de multă politică privind învățăceii. [[mulisa-students-genai-integrity-perspectives-2026|Interviurile cu 27 de studenți de licență la o universitate etiopiană]] constată o utilizare GenAI aproape universală, alături de o lectură [[ethics|etică]] realmente împărțită — cei mai mulți atribuind instrumentelor creșterea performanței lor, o minoritate calificând drept abatere utilizarea pentru teme, iar aproape toți raportând un teren inegal pe care utilizatorii de IA obțin note mai mari decât muncitorii independenți și sârguincioși, unul descriind efectul ca pe o distrugere a simțului său de sârguință. Partea studențească a procedurii de abatere este mai subțire în literatură decât partea de utilizare, dar [[munoz-misconduct-allegation-evidence-2026|analiza dosarelor a 1.162 de acuzații de GenAI]] arată ce înfruntă învățăceii atunci când răspunsul instituțional sosește: dovada citată cel mai des este de tipul cel mai slab evaluat, niciun prag minim de probă nu guvernează dacă un caz avansează, iar studenții ale căror cazuri se bazează pe dovezi subțiri sunt împinși spre apeluri.

## Identitate, agentivitate și autorie

Cercetarea despre învățăcei nu privește doar rezultatele. [[learner-identity|Identitatea învățăcelului]] întreabă cine devine un învățăcel în raport cu o disciplină și cu IA, iar dovada merge în ambele direcții: utilizarea bine proiectată poate sprijini apartenența disciplinară, în timp ce externalizarea poate eroda sentimentul că munca este a sa. [[agency|Agentivitatea]] întreabă ce mai controlează învățăcelul. Domeniul le tratează pe amândouă ca fiind realmente în joc, nu ca suplimente moi ale performanței: un învățăcel care produce un rezultat corect cu IA și nu mai recunoaște raționamentul din spatele lui a pierdut ceva ce nota nu înregistrează. Întrebarea autoriei este locul unde învățăceii înșiși se luptă cel mai mult. [[mulisa-students-genai-integrity-perspectives-2026|Studenții intervievați despre GenAI și integritate]] au revendicat originalitatea pentru că nu exista alt autor — „Dacă nu este ideea mea originală, atunci a cui este?” —, în timp ce alții au concluzionat că lucrarea nu îi reprezenta. Unul a raționat spre recunoașterea instrumentului ca un coautor care nu putea fi, dat fiind că IA nu este o persoană.

## Interacțiunea cu IA: ce fac de fapt învățăceii

Pagina despre [[student-ai-interaction|interacțiunea student–IA]] adună ce cer învățăceii de la IA, cum evoluează prompturile și dialogurile lor și de ce calitatea interacțiunii prezice [[learning-gains|rezultatele învățării]] mai bine decât accesul. [[student-llm-interaction-taxonomy-review-2026|O revizuire rapidă de tip scoping a 46 de categorisiri extrase din 33 de studii]] constată că acea bază de dovezi este conceptual fragmentată — studiile diferă prin sursa de date, schema de categorii și unitatea de analiză, astfel încât „interacțiune de calitate” nu este încă un construct comparabil între ele, iar apelul revizuirii este pentru o taxonomie convergentă a utilizării [[llm|LLM]] orientate spre învățare, nu pentru afirmația că una există. [[student-ai-conversations-cognitive-engagement-2026|Studiile conținutului conversațiilor]] constată că studenții se disciplinează în moduri caracteristice, cu implicare de la sondarea și testarea afirmațiilor până la acceptarea primului răspuns plauzibil. [[help-seeking|Cererea de ajutor]] oferă cadrul mai vechi: a cere ajutor este o competență, iar a cere ajutorul nepotrivit în modul nepotrivit este un mod de eșec cunoscut pe care IA nu îl înlătură.

## Efort, autoreglare și decalajul dintre performanță și învățare

Aici dovada despre învățăcei are cele mai multe consecințe, pentru că separă ce *pot face învățăceii cu IA* de ce *pot face fără ea*. 

[[cognitive-offloading|Descărcarea cognitivă]] adună dovezile despre supra-dependență; [[genai-performance-vs-learning|Yan et al. (2025)]] enunță punctul metodologic central că performanța asistată și capacitatea neasistată trebuie măsurate separat; [[layer-sensitive-cognitive-offloading-writing-2026|studiile sensibile la straturi asupra scrierii]] separă descărcarea de suprafață, structurală, de idei și de raționament și constată cea mai înaltă performanță sprijinită în condiția cea mai puțin mărginită, alături de cea mai slabă performanță independentă opt săptămâni mai târziu; iar [[shaw-nave-cognitive-surrender-2026|relatarea capitulării cognitive a lui Shaw și Nave]] numește dispoziția care face delegarea habituală, nu strategică. [[metacognitively-discordant-completion-genai-2026|Disocierea metacognitivă]] documentează cazul intermediar incomod — învățăceii care observă că nu înțeleg și totuși trimit lucrarea — iar [[verification-quality-reliance-calibration-genai-2026|cercetarea despre verificare]] arată că „a verifica” este ea însăși o competență gradată, nu un obicei binar. Pe partea de proiectare, [[desirable-difficulties|dificultatea productivă]] și [[reducing-ai-misuse|reducerea utilizării necorespunzătoare a IA]] adună intervențiile care restaurează efortul pe care sarcina trebuia să îl ceară.

## Învățăceii ca modele

Conceptele despre învățăcei cu cea mai lungă descendență tehnică sunt cele care reprezintă învățăcelul pentru sistem. [[student-modeling|Modelarea studentului]] acoperă familia: [[knowledge-tracing|urmărirea cunoașterii]] care estimează achiziția de competențe în timp, [[cognitive-diagnosis|diagnosticul cognitiv]] care localizează idei greșite specifice și sistemele adaptive și [[personalized-learning|personalizate]] care consumă acele estimări. [[simulating-students|Simularea studenților]] și [[simulating-students-llm-review-2026|revizuirea ei]] tratează [[simulation|simularea]] ca pe o modalitate de a testa [[intelligent-tutoring|tutorii]] și de a genera date atunci când învățăceii reali nu sunt disponibili — un substitut explicit provizoriu, nu o înlocuire. Două precauții străbat această literatură: estimările modelului sunt inferențe din comportament, sensibile la modul în care sunt construite itemii și interfețele, iar [[demographic-signals-llm-student-assessment-2026|studiile despre semnalele demografice]] arată că sistemele de evaluare pot prelua indicatori indirecti ai identității învățăcelului (limbă, mediu) care nu au fost niciodată intenționați ca parte a constructului. [[self-report-measures|Măsurătorile auto-raportate]] acoperă problema în oglindă din partea cercetării: ce spun învățăceii despre propria învățare diverge adesea de ce pot face.

## Echitate între învățăcei

Pentru că beneficiile urmează avantajului prealabil, munca despre învățăcei este inseparabilă de [[equity-in-ai-education|echitate]]. [[digital-divide|Falimentul digital]] și accesul la nivelurile plătite ale modelelor decid cine primește cele mai puternice instrumente; preocupările de [[bias-mitigation|corectitudine]] guvernează modul în care modelele învățate tratează grupuri diferite; [[inclusive-learning|învățarea incluzivă]], [[accessibility|accesibilitatea]], [[special-education|educația specială]] și [[neurodiversity|neurodiversitatea]] acoperă învățăceii ale căror nevoi sunt ignorate de proiectarea implicită. Lecția practică din această cercetare este că „IA ajută studenții” nu este o constatare — constatarea este mereu *care* studenți, în *ce* condiții, cu *ce* cunoaștere prealabilă și acces. Două grupuri poartă o parte distinctă din acest risc. [[wright-transcription-not-generation-2026|Wright (2026)]] susține că interdicțiile formulate în jurul „[[generative-ai|IA generative]]” în locul funcției capturează instrumentele de transcriere care convertesc formatul unei lucrări pe care învățăcelul a autorat-o deja, astfel încât fals-pozitivele rezultate cad cel mai greu asupra învățăceilor cu dizabilități care se bazează pe voce-în-text și OCR, inclusiv acolo unde OCR-ul bazat pe IA a înlocuit software asistiv scos din uz; [[harerimana-remote-proctoring-nursing-scoping-2026|o revizuire de scop a supravegherii la distanță]] face punctul paralel despre condițiile de evaluare, constatând că conectivitatea, costul datelor și defectarea dispozitivelor decid cine poate fi evaluat — o constatare de echitate, nu una tehnică, și una concentrată în medii cu venituri mici și medii.

## Cum se încadrează firul învățăcelului

Firul învățăcelului se citește împreună cu [[stakeholders|părțile interesate]] pentru oamenii din jurul învățăcelului și cu [[pedagogy|pedagogia]] și [[learning-design|designul învățării]] pentru ce fac profesorii cu aceste constatări. [[assessment|Evaluarea]] determină care capacități ale învățăcelului devin vreodată vizibile; [[limitations-in-aied-research|limitările cercetării în AIEd]] explică de ce atât de multă dovadă despre învățăcei este pe termen scurt, auto-raportată și realizată pe eșantioane de conveniență; iar [[misconceptions|ideile greșite]] sunt punctul de intrare obișnuit pentru învățăceii înșiși.

## Implicații pentru practică

**Pentru instructori**

- Întrebați ce *fac* învățăceii, nu doar ce raportează că simt. Înțelegerea resimțită (92.3%) și timpul recuperat (38.5%) diverge suficient încât a acționa pe baza uneia presupunând-o pe cealaltă va induce în eroare designul cursului.
- Proiectați împotriva atracției efortului minim la nivel structural, în loc să vă bazați pe virtutea învățăcelului, întrucât atracția este documentată ca un răspuns normal la designul sarcinii.
- Informați învățăceii despre procesul pe care îl vor înfrunta dacă sunt acuzați, pentru că dovezile despre procedură arată că răspunsul instituțional este locul unde se produce adesea prejudiciul.

**Pentru dezvoltatori**

- Nu comercializați economii de timp pe care învățăceii înșiși nu le raportează. Livrați metrici atât pentru înțelegere, cât și pentru timp și păstrați-i etichetați separat.
- Proiectați pentru învățăcelul care nu este student: utilizatorii de la locul de muncă și cei autodirecționați nu au contextul de înscriere pe care îl presupun valorile implicite.

**Pentru cercetători**

- Păstrați explicită distincția învățăcel/student în eșantionare și raportați cine este exclus prin ea.
- Studiați acuzatul, precum și utilizatorul; partea de procedură este jumătatea subțire a acestei literaturi.

## Idei greșite frecvente

**„Învățăceii și studenții sunt aceeași populație.”** Nu sunt interschimbabili într-un mod util: *studenții* numesc un rol instituțional, *învățăceii* numesc o activitate, iar o persoană poate fi una fără a fi cealaltă — cineva în [[professional-training|formare la locul de muncă]] desfășoară activitatea, nu deține rolul. Confundarea lor îngustează baza de dovezi la persoane cu evidențe de înscriere și elimină în tăcere exact adulții, profesioniștii și învățăceii [[self-directed-learning|autodirecționați]] despre care este cercetarea privind [[lifelong-learning|învățarea pe tot parcursul vieții]].

**„Învățăceii raportează că IA le îmbunătățește înțelegerea, deci le economisește timp.”** Cele două afirmații se separă în datele sondajului. În lucrarea despre productivitatea studiului, **92.3%** au spus că IA le-a îmbunătățit înțelegerea, în timp ce doar **38.5%** au spus că le-a redus timpul total de studiu. Cifra de titlu descrie înțelegerea resimțită; decalajul de sub ea arată că înțelegerea îmbunătățită și timpul recuperat sunt rezultate diferite, iar afirmația „IA economisește timp”, repetată pe scară largă, este susținută de cifra mai mică.

**„Studenții care folosesc IA pentru scurtături au un defect moral.”** Atracția efortului minim este o problemă de proiectare și politică, nu de caracter — studenții o descriu în propriile cuvinte, iar literatura despre [[reducing-ai-misuse|utilizarea necorespunzătoare]] și [[academic-integrity|integritate]] localizează pârghia în designul sarcinii și al mediului. Încadrarea morală nu explică nimic despre de ce același student se comportă diferit în două cursuri.

**„Când se face o acuzație de abatere, dovada există.”** Dosarele arată o bază mai slabă: dovada cu cea mai slabă evaluare este cea citată, niciun prag de probă nu decide dacă un caz avansează, iar cazurile subțiri se termină în apeluri. Documentarea doar a utilizării învățăceilor, nu și a expunerii lor la acuzație, ar acoperi jumătate din experiență.
