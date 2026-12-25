---
title: Avatare IA și instructori sintetici
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/ai-avatars-and-synthetic-instructors"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
type: concept
foundations: [human-ai-collaboration, teacher-role]
pedagogy: [professional-training, experiential-learning, situated-learning, video-education]
technology: [generative-ai, llm, pedagogical-agent, simulation, simulating-students, virtual-and-augmented-reality, conversational-ai]
assessment: [automated-assessment, assessment-validity, feedback, academic-integrity]
ethics: [trust, ai-use-disclosure, bias-mitigation, inclusive-learning]
discipline: [medical education, teacher education]
level: [higher ed]
audience: [instructors, instructional designers]
confidence: medium
connected_concepts: [simulating-students, pedagogical-agent, simulation, virtual-and-augmented-reality, trust, trust-calibration, human-ai-collaboration, ai-use-disclosure, academic-integrity, teacher-education, teacher-role, professional-training, medical-education, assessment-validity, automated-assessment, bias-mitigation, inclusive-learning, embodied-learning, video-education, generative-ai, llm, conversational-ai, intelligent-tutoring, self-efficacy, speech-and-voice-technologies, audio-and-podcasts]
connected_articles: [wang-ai-avatars-tam-doi-adoption-2026, face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning, hauk-student-avatars-dialogue-teacher-education-2026, gender-differences-ai-literacy-deepfake, elevate-genai-virtual-tutors, sophie-clinical-communication-ai-assessment-2026, genai-simulate-patient-history-pbl-2026, ai-psychotherapy-training-avatars, aclime-pedagogical-agents-extended-reality-2026, remind-robot-mediated-roleplay-antibullying-2026, personalized-ai-generated-videos-preference-2026, theelen-classroom-simulations-four-layer-framework-2026, voice-based-ai-feedback-interviews-higher-ed-2026, trikonet-trivalence-co-creativity-2026, stillman-dear-gemini-pairr-critical-ai-literacies-2026, wu-singing-syllabus-avatars-2026, mattison-undergraduates-trust-humans-genai-2026, xu-llm-empowered-virtual-avatars-immersive-2026, vera-garcia-synthetic-overhearing-ai-podcasts-2027, joshi-ears-examinations-ai-revision-podcasts-2026, shoulders-pharmacy-ai-generated-podcasts-appraisal-2026, paudel-pharmacology-ai-generated-podcasts-2025, yasuhara-notebooklm-radio-narrative-podcasts-2026, west-genai-podcasts-geography-2026, weiland-vr-video-ai-podcasts-learning-2026, smith-genai-podcast-organic-chemistry-2026, guha-teaching-on-demand-ai-medical-podcasts-2026, xuto-ai-podcasting-critical-thinking-nursing-2026, hilkenmeier-author-evaluated-ai-podcasts-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Avatare IA și instructori sintetici** — sisteme [[generative-ai|IA]] cu aspect uman care ocupă un [[teacher-role|rol de predare]], fie ca lector înregistrat, tutore vocal, [[pedagogical-agent|agent pedagogic]], pacient sau student simulat, partener de joc de rol sau examinator. Categoria este definită de o față și o voce care țin locul unei persoane, nu de o singură tehnologie. Această suprafață este ceea ce face aceste sisteme atractive și este totodată locul în care se concentrează problemele lor distinctive: [[trust|încrederea]] se atașează de indiciile de identitate, realismul nu urmărește eficacitatea, iar învățăceii pot să nu știe că este simulat un om.

## Întrebări de reflecție

- Dacă o [[video-education|prelegere video]] este prezentată de o față despre care aflați mai târziu că a fost sintetizată din înfățișarea instructorului dumneavoastră, ce se schimbă pentru dumneavoastră — conținutul, percepția despre cine a predat sau nimic?
- Un [[simulating-students|student simulat]] fluent, cooperant și care nu deraiază niciodată lecția este ușor de abordat. La ce v-a pregătit repetiția respectivă și ce a omis în tăcere?
- Ați vrea să vi se spună înainte de o întâlnire că pacientul a fost generat? Cum ar schimba faptul de a afla după aceea ceea ce luați din sesiune?
- Care este riscul mai mare pentru integritate: un învățăcel care înșală un examinator IA sau un examinator IA care citește greșit un învățăcel?
- [[collaborative-learning|Jocul de rol între colegi]] este gratuit, familiar și solicitant social. Ce ar trebui să adauge un avatar pentru ca dumneavoastră să îl alegeți în schimb?

## Introducere

Un avatar IA este o reprezentare umană redată sau animată, condusă de un model; un instructor sintetic este acea reprezentare plasată într-un rol de predare. Cele două nu sunt același lucru cu un agent. [[theelen-classroom-simulations-four-layer-framework-2026|Theelen et al. (2026)]] separă reprezentarea de [[agency|agentivitate]]: avatarul este ceea ce vede un participant, în timp ce actorul din spatele lui poate fi un coleg, un specialist în simulare, un scenariu, un sistem bazat pe reguli sau un [[llm|LLM]]. Doi studenți virtuali identici pot oferi astfel întâlniri complet diferite.

Materialul este organizat pe roluri: ce rol ocupă umanul sintetic, ce dovezi există pentru el și ce face suprafața sa relației învățăcelului cu sistemul. Literatura de mai jos acoperă video de prelegere, tutorat, simulare clinică, repetiție pentru profesori, joc de rol și evaluare.

## Șase roluri pe care le poate ocupa un uman sintetic

**Instructor pe ecran.** Un prezentator clonat livrează video înregistrat. Într-un curs universitar online de [[undergraduate-education|licență]] cu efective mari, [[personalized-ai-generated-videos-preference-2026|Tomlinson et al. (2026)]] au redat trei variante adaptate domeniului pentru fiecare subiect, cu un avatar HeyGen clonat după instructor, revizuite înainte de publicare și încărcate în LMS.

**Tutore sau agent pedagogic.** [[elevate-genai-virtual-tutors|ELEVATE]] construiește un tutore cu avatar 3D care rulează în întregime pe hardware local, cu un strat orientat spre profesor care controlează persona, vocea, poziționarea și ritmul. [[aclime-pedagogical-agents-extended-reality-2026|ACLIME]] descrie același rol în media imersive: un agent care îndrumă, întreabă și explică.

**Pacient sau client simulat.** [[sophie-clinical-communication-ai-assessment-2026|SOPHIE 2.0]] oferă 24 de scenarii clinice în browser cu un pacient-avatar care vorbește. [[ai-psychotherapy-training-avatars|Riachi et al. (2026)]] aplică tiparul la terapia de acceptare și angajament, notând fidelitatea cursantului replică cu replică.

**Student simulat.** [[hauk-student-avatars-dialogue-teacher-education-2026|Hauk et al. (2026)]] le-au dat 21 de [[teacher-education|profesori în formare]] o conversație vocală de zece minute cu „Marco”, un elev de gimnaziu care face o remarcă disprețuitoare despre imigranți.

**Partener de joc de rol.** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]] le permite copiilor să conducă un avatar robotic pentru a exersa intervenția ca martor. ACLIME numește aceasta al doilea mod de interacțiune: un agent care deține un rol definit pentru un dialog [[situated-learning|situat]].

**Interlocutor de evaluare.** Judecătorul SOPHIE notează transcrierile după o [[rubrics|rubrică]] de comunicare. [[voice-based-ai-feedback-interviews-higher-ed-2026|Tamme et al. (2026)]] propun un agent vocal care intervievează studenții despre un curs în loc să administreze un [[self-report-measures|chestionar scris]].

## Ce susțin dovezile, rol cu rol

Dovezile sunt cele mai puternice acolo unde umanul sintetic este un *partener în practică* și cele mai slabe acolo unde este un *substitut pentru învățare*.

Pentru instruirea înregistrată, rezultatul măsurat este preferința, nu performanța. Pe două ediții și 493 de respondenți, videoclipurile personalizate generate de IA s-au clasat deasupra celor înregistrate de oameni și nepersonalizate (rang mediu 2.26 față de 2.69, p < .001). Condiția clasată cea mai sus, videoclipul personalizat înregistrat de un om, nu a existat niciodată, astfel încât acel clasament amestecă experiența cu imaginația. Autorii raportează rezultatele obiective de învățare ca fiind în pregătire.([[personalized-ai-generated-videos-preference-2026|Tomlinson et al., 2026]])

Pentru tutorat, dovezile privesc fezabilitatea inginerească. ELEVATE a atins aproximativ cinci până la șase secunde până la primul sunet pe hardware de consum, prin streaming audio, ceea ce a mascat cea mai mare parte a latenței percepute. Nu a fost rulat niciun studiu controlat cu utilizatori, astfel încât efectele asupra învățării și a [[help-seeking|cererii de ajutor]] rămân deschise.([[elevate-genai-virtual-tutors|Stacchio et al., 2026]])

Pentru comunicarea clinică, dovezile sunt cele mai dezvoltate și tot nu ajung la [[transfer-of-learning|transfer]]. Judecătorul SOPHIE, citind doar transcrieri, a atins Pearson 0.759 și ICC(A,1) 0.746 față de consensul evaluatorilor umani — în interiorul dispersiei oamenilor individuali, nu în afara ei. Într-un studiu la distanță cu 59 de clinicieni și studenți, 92% l-au considerat captivant și 83% l-au judecat relevant clinic. Scorurile au crescut între două întâlniri, dar fără un braț de control acea creștere nu poate fi atribuită instruirii.([[sophie-clinical-communication-ai-assessment-2026|Hasan et al., 2026]])

Pentru [[simulating-students|studenții simulați]], dovezile privesc calitatea interacțiunii, nu rezultatele. Participanții lui Hauk au evaluat dialogul ca fiind clar funcțional (M = 5.37) și doar moderat autentic (M = 3.71), o separare pe care transcrierile au reprodus-o la 87.1% față de 37.4% acoperire. Avatarul a purtat munca de provocare, la 51.1% din textul său, în timp ce profesorii elaborau și justificau. Douăzeci și unu de voluntari dintr-un singur program, o singură sesiune, fără comparație cu jocul de rol live.([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk et al., 2026]])

Pentru jocul de rol, REMind raportează un câștig semnificativ de la pre la post la [[self-efficacy|autoeficacitatea]] percepută a copiilor de a se apăra, cu convingeri mai bine calibrate despre dacă confruntarea unui bătăuș îl oprește. Sunt 18 copii de nouă până la zece ani, într-un context de testare de joc, ceea ce susține o promisiune, nu o schimbare de comportament susținută.([[remind-robot-mediated-roleplay-antibullying-2026|Sanoubari et al., 2026]])

Pentru evaluare, judecătorul SOPHIE este rezultatul cel mai clar, iar intervievatorul vocal cel mai puțin. Propunerea lui Tamme raportează un pilot tehnic și date încă neanalizate formal; orice afirmație despre ce anume provoacă vocea rămâne o ipoteză.([[voice-based-ai-feedback-interviews-higher-ed-2026|Tamme et al., 2026]])

Comunicarea de curs este încă un rol, iar dovezile pentru el sunt un flux de lucru, nu un efect. [[wu-singing-syllabus-avatars-2026|Wu (2026)]] documentează un pipeline în șapte etape care transformă programa unui curs introductiv de informatică din primul an într-un videoclip cântat, interpretat de un avatar cu sincronizare labială, cu ChatGPT redactând versurile, Suno AI generând muzica și HeyGem sintetizând fața în Colab. Partea transferabilă este setul de constrângeri: acuratețea are prioritate față de rimă, fiecare linie de politică transformată este mapată înapoi pe programa oficială, iar instructorul care adoptă preia costul verificării. Wu nu raportează date despre studenți, astfel încât implicarea și reținerea rămân ipoteze, iar programa cântată completează documentul scris, fără a-l înlocui.

## Încrederea trece prin față

O față nu este un container neutru pentru [[pedagogy|conținut pedagogic]]. În două experimente cu un total de 396 de participanți, [[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis și Kyriakidou-Zacharoudiou (2026)]] au constatat că indiciile de identitate ale avatarului au modelat atât evaluarea, cât și preluarea efectivă. Avatarele albe, și cele de bărbați asiatici în contexte STEM, au fost evaluate ca mai credibile și mai competente. Avatarele de femei negre în vârstă au înfruntat penalizări cumulate la fiecare măsură. Participanții au adoptat mai ușor îndrumarea de la avatare care corespundeau grupului lor rasial de apartenență sau stereotipului lor despre expertiză.

Două detalii fac din aceasta o problemă de proiectare. Domeniul a moderat efectul: sarcinile STEM și procedurale au amplificat părtinirea, în timp ce sarcinile reflexive și interpersonale au atenuat-o. Iar părtinirea a acționat asupra comportamentului, nu doar asupra atitudinilor declarate, ceea ce înseamnă că [[trust-calibration|încrederea]] autodeclarată ar fi ratat-o. Autorii recomandă avatare stilizate sau mai puțin antropomorfe, rotirea unor avatare diverse între sarcini și evaluarea preluării, nu a satisfacției.([[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis et al., 2026]])

Autoritatea sosește și prin corp. Proiectanții ELEVATE avertizează că trupul și vocea amplifică autoritatea unui tutore. Ei recomandă ca avatarul să semnaleze incertitudinea și să invite la verificare față de notițe sau manuale.([[elevate-genai-virtual-tutors|Stacchio et al., 2026]]) SOPHIE adaugă o complicație: în spatele aceluiași avatar, un model judecat anterior ca mai uman și-a pierdut avantajul, iar performanța de comunicare a fost identică între backend-uri (0.437 față de 0.438). Asemănarea cu omul aparținea interacțiunii — vocea, latența, preluarea rândului — nu modelului.([[sophie-clinical-communication-ai-assessment-2026|Hasan et al., 2026]])

Dovada contrară este că studenții pot fi învățați să rețină cadrul uman chiar și atunci când un prompt îl sugerează. [[stillman-dear-gemini-pairr-critical-ai-literacies-2026|Stillman et al. (2026)]] au întrebat 654 de studenți la scriere dacă [[conversational-ai|chatbotul]] li se pare un tutore, un colaborator sau altceva, și doar aproximativ jumătate (51.7%) au ales vreuna dintre opțiunile antropomorfe. Studenții l-au numit instrument sau program, l-au comparat cu un robot sau un calculator ori au inventat [[metaphors-and-analogies|metafore]] precum un automat de feedback care eliberează text în schimbul datelor. Autorii tratează refuzul cadrului uman drept rezultatul de alfabetizare, ceea ce datează efectul în instruire, nu în interfață.

## Prezență, realism și stranietate

Realismul nu este o scară. [[aclime-pedagogical-agents-extended-reality-2026|ACLIME]] tratează realismul comportamental drept predictorul decisiv al [[community-of-inquiry|prezenței sociale]] și avertizează că o fidelitate vizuală mai mare riscă valea stranietății, unde un agent aproape uman declanșează o respingere bruscă. Tot ea prețuiește compromisul: imersia și realismul agentului ridică încărcarea cognitivă extrinsecă, în timp ce interacțiunea poate coborî încărcarea intrinsecă prin memoria de lucru colectivă. Avertismentul său principal este tranșant — aproximativ 42% dintre utilizatorii de căști VR raportează rău de mișcare digital, iar efectele secundare durează de la circa zece minute la câteva ore.([[aclime-pedagogical-agents-extended-reality-2026|Ross et al., 2026]])

Studiile de practică susțin în general versiunea modestă a acestei afirmații. Autorii lui Hauk citesc autenticitatea moderată ca fidelitate potrivită funcției. O repetiție diadică, doar vocală, stabilizează rutinele pentru novici, iar dinamica între colegi și indiciile nonverbale pot fi adăugate mai târziu.([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk et al., 2026]]) În SOPHIE, 47% dintre participanți au găsit totuși dificil să simtă [[empathy|empatie]] reală față de un pacient IA, chiar dacă 66% au considerat că a vorbi cu unul este mai puțin stresant decât a vorbi cu o persoană.([[sophie-clinical-communication-ai-assessment-2026|Hasan et al., 2026]])

Învățăceii nu vor în mod uniform mai mult realism. În studiul exploratoriu al [[trikonet-trivalence-co-creativity-2026|TriKoNet]], studenții au respins în unanimitate reprezentarea fotorealistă. Ei au folosit un spațiu de proiectare modular pentru a-și autoriza propriile concepte de rol, în loc să adopte o persona furnizată.([[trikonet-trivalence-co-creativity-2026|Ruhland, 2026]]) ELEVATE notează că întruchiparea este o barieră pentru unii învățăcei, cum ar fi cei cu sensibilitate senzorială sau disconfort față de agenții antropomorfi, ceea ce face din configurarea avatarului o cerință, nu o preferință.([[elevate-genai-virtual-tutors|Stacchio et al., 2026]])

## Consimțământ, divulgare și riscul de deepfake

În toate aceste relatări, divulgarea apare ca decizie de proiectare, nu ca variabilă măsurată. Scenariul lui Hauk se afla la marginea discursului instigator la ură, iar garanțiile sale erau procedurale. Proiectarea a inclus orientare, linii directoare de moderare, monitorizare continuă de către instructor, opțiunea de a opri imediat, debrifing structurat și analiză agregată pseudonimizată.([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk et al., 2026]]) Cadrul lui Theelen cere ca învățăceii și formatorii de profesori să știe ce părți ale unei [[simulation|simulări]] sunt controlate de oameni, de scenarii sau de IA și tratează această transparență ca o condiție a adaptării defendabile.([[theelen-classroom-simulations-four-layer-framework-2026|Theelen et al., 2026]])

Întrebarea mai grea este dacă simularea unei persoane este în sine o mică înșelăciune. Un învățăcel care crede că un pacient în suferință este real poate investi o grijă pe care o simulare divulgată nu ar provoca-o, apoi se poate simți indus în eroare odată ce află. Evaluările moderate de autenticitate ale lui Hauk sugerează că participanții nu au fost păcăliți cu privire la natura avatarului; constatarea de 47% empatie din SOPHIE sugerează că unii au fost implicați în ciuda faptului că știau. Niciunul dintre studii nu testează direct divulgarea.

[[ai-use-disclosure|Divulgarea]] are și o latură de producție. Pipeline-ul lui Tomlinson a clonat înfățișarea și vocea instructorului. O parte dintre studenți au ridicat obiecții de principiu față de GenAI — costul de mediu, munca, automatizarea, integritatea — la care o redare mai bună nu ar răspunde.([[personalized-ai-generated-videos-preference-2026|Tomlinson et al., 2026]]) Consimțământul unui instructor de a fi clonat este o întrebare separată de consimțământul unui student de a fi predat de clonă, și niciun studiu de aici nu le măsoară pe vreuna.

Alfabetizarea privind deepfake-urile este fața inversă a aceleiași capacități. Într-un eșantion secundar australian de 199 de studenți, băieții aveau o probabilitate semnificativ mai mare de a fi creat sau distribuit conținut deepfake (23.2% față de 10.0%). Autorii pledează pentru o educație de siguranță adresată explicit lor.([[gender-differences-ai-literacy-deepfake|Renzella et al., 2026]]) Odată ce o instituție poate genera un instructor convingător, un pacient convingător sau un student convingător, verificarea cine vorbește devine o problemă de [[academic-integrity|integritate academică]] tot atât de mult cât una de alfabetizare. Susținerile orale și dovezile de proces, pe care autorii ELEVATE le recomandă odată ce tutoratul la cerere este disponibil, abordează aceeași problemă de fond.([[elevate-genai-virtual-tutors|Stacchio et al., 2026]])

## Starea onestă a dovezilor

Aproape fiecare studiu de aici este mic și scurt. Hauk are 21 de voluntari și o singură sesiune. SOPHIE are 59 de participanți care au finalizat și niciun braț de control. Evaluarea psihoterapiei are doi psihologi, aproximativ 90 de minute fiecare. Pilotul PBL are 26 de studenți și un singur caz. ACLIME și Theelen sunt [[theories-and-frameworks|cadre conceptuale]], iar baza TriKoNet este de opt grupuri în sesiuni unice.([[genai-simulate-patient-history-pbl-2026|Mool et al., 2026]])([[ai-psychotherapy-training-avatars|Riachi et al., 2026]])([[aclime-pedagogical-agents-extended-reality-2026|Ross et al., 2026]])([[theelen-classroom-simulations-four-layer-framework-2026|Theelen et al., 2026]])([[trikonet-trivalence-co-creativity-2026|Ruhland, 2026]])

Eșantioanele mari privesc atitudini și preferințe — 396 de participanți cu privire la identitatea avatarului, 493 de respondenți cu privire la preferința de video — și ambele sunt populații de conveniență sau dintr-un singur curs. Niciun studiu din acest set nu demonstrează că un instructor sintetic produce o învățare mai bună decât unul uman. Afirmația defendabilă este mai restrânsă: aceste sisteme pot aproxima o întâlnire de practică, pot fi notate față de evaluatori umani cu o concordanță acceptabilă într-un domeniu și pot schimba modul în care învățăceii evaluează sursa instruirii.

Îngustimea aceasta contează. Autorii lui Theelen o spun direct: fluența și un sentiment de prezență nu sunt [[assessment-validity|dovezi de validitate]].([[theelen-classroom-simulations-four-layer-framework-2026|Theelen et al., 2026]]) A suna ca un profesor trece cea mai ușoară bară din încăpere.

Adoptarea este o altă întrebare decât eficacitatea: [[wang-ai-avatars-tam-doi-adoption-2026|Wang et al. (2026)]] au modelat intenția a 653 de învățăcei de a adopta avatare IA, iar transparența percepută a fost cel mai puternic predictor al încrederii (β = 0.542). Modelul a explicat 38.9% din intenție, cu avantajul relativ (β = 0.267) și utilitatea (β = 0.247) înaintea atitudinii (β = 0.126).

## Idei greșite frecvente

**„Un avatar mai realist predă mai bine.”** Realismul și eficacitatea s-au despărțit oriunde au fost măsurate amândouă. Cele două backend-uri ale SOPHIE au produs scoruri de comunicare identice în spatele aceluiași avatar, iar studenții TriKoNet au respins categoric personae fotorealiste.

**„Dacă avatarul este convingător, învățăceii îl vor trata ca pe o persoană.”** Studenții la medicină au intervievat un pacient genAI ca pe o bază de întrebări interogabilă, mai ales cu întrebări închise, chiar în timp ce evaluau experiența ca foarte bună.([[genai-simulate-patient-history-pbl-2026|Mool et al., 2026]]) Convingerea și stilul de interacțiune sunt rezultate separate.

**„Instructorii sintetici sunt o singură tehnologie, deci constatările se transferă.”** Un lector clonat care optimizează pentru preferință, un tutore care optimizează pentru latență și un pacient care optimizează pentru fidelitate clinică sunt artefacte diferite, cu moduri de eșec diferite. Dovezile dintr-un rol nu autorizează afirmații despre altul.

**„Aspectul avatarului este cosmetic.”** Indiciile de identitate au schimbat evaluările de credibilitate și preluarea efectivă a îndrumării, cu penalizări cumulate pentru avatarele de femei negre în vârstă.([[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis et al., 2026]]) Configurarea este o decizie pedagogică și de [[equity-in-ai-education|echitate]].

**„Un pacient simulat este un pacient standardizat, minus costul.”** Psihologii în formare au găsit pacientul lor virtual cooperant și deja avansat terapeutic, un caz „ideal” care subreprezintă rigiditatea comportamentală.([[ai-psychotherapy-training-avatars|Riachi et al., 2026]]) Costul scade; validitatea cazului nu urmează automat.
