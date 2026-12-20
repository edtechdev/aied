---
title: "Autoevaluare"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/self-assessment"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-literacy]
pedagogy: [metacognition, self-regulated-learning, scaffolding]
assessment: [assessment-validity, evaluative-judgment, feedback-literacy, formative-assessment, peer-assessment, self-report-measures]
ethics: [trust-calibration]
audience: [learners, instructors]
level: [higher ed]
connected_faqs: [ai-feedback-at-scale, redesign-assessment-ai-era, addressing-common-misconceptions-ai-education]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [evaluative-judgment, self-report-measures, peer-assessment, metacognition, self-regulated-learning, feedback-literacy, formative-assessment, assessment-validity, self-efficacy, scaffolding, cognitive-offloading, cognitive-surrender, trust-calibration, assessment, learning-gains, educational-measurement, ai-literacy, reflection]
connected_articles: [self-directed-growth-generative-ai-learning-analytics, chatgpt-critical-creative-thinking-review, yasir-llm-tutoring-agents-2026, ai-literacy-self-assessment-questionnaire-primary-2025, assessing-teachers-ai-literacy-measurement-tools-2026, liu-chatgpt-mathematical-creativity-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Autoevaluarea** — judecarea propriei lucrări, competențe sau progres față de criterii, și practicile și instrumentele construite pe acest act. Termenul poartă două fețe ușor de topit într-una singură. Ca **tehnică instrucțională** este autonotarea, autoverificarea pe baza [[rubrics|rubricii]], autocontrolul și reflecția ghidată: activități menite să dezvolte [[metacognition|monitorizarea]] și [[evaluative-judgment|judecata]] pe care se sprijină [[self-regulated-learning|învățarea autoreglată]]. Ca **măsură educațională** este un [[self-report-measures|instrument de autoevaluare raportată]], în care estimarea propriei competențe, încrederi sau învățări a unui învățăcel ține locul unei observații pe care nimeni nu a făcut-o. Ea stă alături de [[peer-assessment|evaluarea între colegi]] ca cealaltă jumătate a studenților-ca-evaluatori și moștenește aceeași dependență de [[scaffolding|sprijin de tip schelă]] și de criterii explicite. Ambele fețe se sprijină pe aceeași facultate și ambele eșuează în aceeași direcție: estimarea este sistematic generoasă, iar cu cât lucrarea trimisă a unui învățăcel poate fi produsă mai mult de un instrument de [[generative-ai|IA generativă]], cu atât acea lucrare spune mai puțin despre dacă facultatea există cu adevărat.

## Întrebări de reflecție

- Când termini o lucrare proprie, ce îți spune dacă este bună: criteriile care ți-au fost date, criteriile pe care le-ai interiorizat sau cum se simte? Ai putea spune pe care dintre ele le-ai folosit de fapt?
- Autoevaluarea raportată și măsurarea obiectivă a [[ai-literacy|alfabetizării în IA]] a profesorilor aproape nu concordă: pe 288 de profesori din [[k-12|K-12]], cele două au corelat la r = 0.07 până la r = 0.24. Unde în propria practică ar diverge cel mai probabil o autoestimare față de un test al aceleiași competențe și de ce acolo, nu în altă parte?
- Autonotarea poate economisi timpul instructorului și poate construi judecata, dar poate și acorda o notă pe care studentul nu a meritat-o. Ce ar trebui să fie adevărat despre sarcină, rubrică și pregătire pentru ca o autonotă să poarte credit?
- Dacă un instrument poate produce eseul, ce mai rămâne pentru un student să evalueze despre propria învățare? Ce le-ai cere să estimeze în schimb?
- Studenții care evaluează lucrarea unui coleg și cei care o evaluează pe a lor fac lucruri diferite. Care dintre ele se transferă mai bine la sarcina următoare și ce dovezi ar tranșa întrebarea?

## Introducere

Autoevaluarea este una dintre ideile mai vechi din educație și una dintre cele mai confuze în practică, pentru că sub acest nume circulă două lucruri distincte. Primul este o tehnică: studenții își revizuiesc propria lucrare față de criterii, o notează, o verifică, reflectează asupra ei. Al doilea este o măsurătoare: evaluarea proprie pe care învățăcelul o dă competenței, încrederii sau învățării sale, folosită ca date. Tehnica este judecată după ce dezvoltă în învățăcel; măsurătoarea este judecată după dacă numărul poate fi de încredere.

Ambele contează într-un [[assessment|design al evaluării]] din era IA și contează din motive diferite. Tehnica este locul unde se antrenează [[evaluative-judgment|judecata evaluativă]], iar judecata evaluativă este exact capacitatea care devine rară când un [[llm|model lingvistic]] poate produce la cerere o lucrare care pare competentă. Măsurătoarea este locul unde domeniul își supraestimează în mod curent ceea ce știe, pentru că o autoevaluare raportată nu poate măsura învățarea: poate doar înregistra ce spune cineva despre ea.

## Autoevaluarea ca tehnică instrucțională

Practicile care intră sub acest titlu sunt familiare: autonotarea față de o rubrică, autoverificarea unei schițe înainte de trimitere, autocontrolul soluțiilor la probleme, [[reflection|prompturile reflective]] care întreabă ce ar face altfel un învățăcel și sarcinile de predicție în care un student își estimează performanța și apoi compară. Scopul lor este developmental. Un student care își revizuiește propria schiță față de criterii exersează aprecierea pe care o antrenează și evaluarea între colegi și feedbackul instructorului și își construiește standardul intern pe care îl va folosi când nimeni nu se uită.

Dovezile că tehnica funcționează și despre care versiune funcționează vin în principal din scriere și din cercetarea învățării autoreglate. Într-un studiu comparativ despre alfabetizarea în feedback, [[undergraduate-education|studenți din primul an]] (N = 118 în China, 56 într-un grup GenAI și 62 într-un grup de colegi) au parcurs trei cicluri de autoevaluare de-a lungul unui semestru. Avantajul grupului GenAI față de grupul de colegi a fost mic, doar 0.17 puncte pe scală (eta pătrat parțial = 0.03), iar concluzia practică a studiului este cea care revine: autoevaluarea are nevoie de sprijin de tip schelă. Rubricile preantrenate, ghidurile de prompt și fișele de lucru sunt ceea ce separă un ciclu de autoevaluare care construiește [[feedback-literacy|alfabetizare în feedback]] de unul care produce [[cognitive-offloading|descărcare]].

Autoevaluarea este și locul unde ciclul [[self-regulated-learning|învățării autoreglate]] devine vizibil ca deprindere, nu ca dispoziție. Într-un studiu de statistică la nivel de licență, studenții care au primit pregătire explicită în sprijin de tip schelă orientat spre raționament (indicii pas cu pas și prompturi de verificare) au performat mai bine la o sarcină ulterioară abordată fără asistența modelului și au arătat o calibrare a autoevaluării mai bună decât studenții care s-au sprijinit necritic pe model. Partea interesantă este a doua măsurătoare: estimările grupului instruit cu privire la propria înțelegere se aliniau mai bine cu ce putea face de fapt. O tehnică orientată spre reflecție a schimbat o proprietate de măsurare a învățăcelului.

### Pregătirea calibrării

Cea mai directă tehnică este pregătirea calibrării, în care un student își prezice scorul sau încrederea înainte de a vedea un rezultat și apoi compară predicția cu rezultatul. Într-un studiu de scriere asistată de IA, un script de alfabetizare în feedback a îmbunătățit [[writing-education|calitatea scrierii]], preluarea feedbackului și revizuirea profundă, în timp ce o activitate de calibrare a evaluării și performanței a îmbunătățit în primul rând acuratețea autoevaluării studenților și a redus supraîncrederea. Combinarea celor două a produs cele mai mari câștiguri de scriere și cea mai puternică retenție după retragerea sprijinului IA, deși activitatea de calibrare singură a rămas calea mai bună spre autoestimări exacte. Această împărțire a muncii este punctul practic: alfabetizarea în feedback îmbunătățește ce face un student cu comentariile, calibrarea îmbunătățește cât de bine își cunoaște propria poziție, iar ele nu sunt aceeași intervenție.

O lucrare la nivel de eseu despre folosirea [[ethics|etică]] a IA într-o universitate australiană a tratat autoevaluarea ghidată ca vehicul, nu ca subiect: pe studenți la asistență medicală, științe ale sănătății, inginerie și științe, la început de program, între 2021 și 2025, autoevaluările de dinainte și de după semestru au combinat itemi Likert de încredere cu un prompt deschis de reflecție, iar autorii au susținut că practica [[ethics|etică]] este o capacitate developmentală care se construiește prin reflecție, nu o regulă de conformare care se impune.

### Ce adaugă IA tehnicii

IA schimbă trei lucruri la această tehnică. Poate genera itemii și rubricile, ceea ce face ieftine ciclurile repetate de autoevaluare. Poate fi ceea ce este evaluat, ceea ce este modul în care se antrenează [[evaluative-judgment|judecata evaluativă]]: un student care judecă o schiță de IA exersează aprecierea cu o ofertă nelimitată de material. Și poate face judecata învățăcelului vizibilă ca dovadă de proces. În [[visualization|tablourile de bord]] de învățare interactivă, un tablou de bord [[learning-analytics|analitic]] convențional a fost extins cu o funcționalitate de autoevaluare de tip Judecată a Învățării și cu un [[conversational-ai|agent conversațional]], pe argumentul că a provoca judecata proprie a învățăcelului face mai mult pentru implicare decât a-i spune ce arată datele. Cadrele instituționale au început să trateze aceleași urme de proces, inclusiv autoevaluările structurate și prompturile metacognitive, ca dovezi ale unor capacități adaptive pe care o transcriere nu le poate arăta.

## Autoevaluarea ca măsură

Folosită ca măsură, autoevaluarea sosește de obicei deghizată în altceva: o evaluare a încrederii pe o scală Likert, un scor prezis, un item de tip Judecată a Învățării sau un inventar bazat pe taxonomie al competenței percepute. Este o familie în cadrul ansamblului mai larg de [[self-report-measures|măsurători prin autoevaluare raportată]] și moștenește limita categorică a acelei familii. O autoevaluare raportată nu poate măsura învățarea sau comportamentul; poate măsura doar ce este o persoană dispusă să spună despre învățarea sau comportamentul său, iar cele două se despart destul de des în această bază de cercetare pentru a fi o constatare în sine.

### Cât de exacte sunt estimările

Acuratețea este problema principală, iar direcția este consecventă. Cele mai curate dovezi vin dintr-un studiu care a construit măsurători paralele, raportate și obiective, ale [[ai-literacy|alfabetizării în IA]] a [[teacher-role|profesorilor]] în interiorul unui singur cadru. Pe 288 de profesori din K-12, corelațiile dintre factorii obiectivi și cei raportați au variat de la r = 0.07 la r = 0.24. [[latent-profile-analysis|Analiza profilurilor latente]] a găsit șase profiluri: 43 de profesori s-au autoevaluat consecvent ridicat în timp ce obțineau scoruri mai mici la măsura obiectivă, 59 au arătat tiparul invers, iar profilurile rămase s-au grupat aproape de medie sau s-au despărțit după experiența anterioară de alfabetizare în IA. Două măsurători ale unei singure competențe, construite de aceeași echipă pe același construct, aproape că nu au nimic în comun.

Imaginea la nivel de domeniu se potrivește cu acel singur studiu. [[assessing-teachers-ai-literacy-measurement-tools-2026|Recenzia din 2026 a lui Zainal, Mohd Matore și Maat asupra instrumentelor de măsurare a alfabetizării în IA a profesorilor]] a evaluat 33 de instrumente publicate între 2019 și 2025 și a constatat că 31 (93.9%) erau scale de autoevaluare raportată a încrederii percepute, doar două (6.1%) testau cunoștințele obiectiv și niciunul nu folosea sarcini bazate pe performanță. Lectura autorilor este cea pe care se sprijină argumentul de măsurare: un scor de autoevaluare raportată înregistrează încrederea raportată, nu capacitatea, așa că nu poate ține locul competenței, iar ei argumentează pentru sarcini de performanță și analiză prin [[item-response-theory|teoria răspunsului la item]] alături de autoevaluare, pentru a separa capacitatea validată de încrederea raportată.

O revizuire sistematică a 67 de studii despre ChatGPT și cogniție concretizează avertismentul de măsurare: gândirea creativă era de obicei măsurată cu sarcini directe de performanță, în timp ce gândirea critică se sprijinea pe [[self-report-measures|autoevaluare raportată]], astfel încât diferențele aparente dintre cele două reflectă parțial instrumentarea, nu cogniția ([[chatgpt-critical-creative-thinking-review|Li et al. (2026)]]).

Acuratețea depinde și de ce anume este estimat. O analiză psihometrică a unei autoevaluări a alfabetizării GenAI bazate pe taxonomie, cu 158 de angajați și studenți universitari, a găsit un profil inversat, respondenții declarând stăpânire a creației înaintea fundamentelor conceptuale de sub ea, și doar o corelație slabă (r = 0.188) între profilurile studenților și cele ale cadrelor didactice. Un sondaj pe studenți din [[teacher-education|formarea profesorilor]] a găsit aceeași formă din partea cealaltă: aproape toți (97.8%) au evaluat analiza critică a mass-mediei ca importantă, în timp ce doar 13.8% au spus că programul lor o aborda, iar mai puțin de jumătate (44.9%) credeau că au competențele de a analiza critic informația mediatică. Competența mediatică autoevaluată rămânea în urma importanței autoevaluate.

Două mecanisme explică generozitatea. Primul este [[motivation|motivațional]] și bine documentat în afara acestei literaturi: oamenii se evaluează generos, iar cei mai puțin competenți supraestimează cel mai mult. Al doilea este specific cohortelor native în IA. O lucrare teoretică din 2026 despre **lipsa bazei cognitive** susține că folosirea substitutivă susținută a IA în anii formativi de gimnaziu și liceu reduce întâlnirile cognitive independente de care depinde orice autoevaluare academică. Afirmația este structurală, nu individuală: autoevaluarea funcționează comparând o performanță actuală cu o evidență a celor anterioare, iar acolo unde evidența nu a fost construită niciodată, estimarea nu are față de ce să fie calibrată. Aceasta este prezentată ca distinctă de [[cognitive-offloading|descărcare]] și [[cognitive-surrender|predare]], care descriu procese din timpul folosirii IA, pentru că golul persistă când instrumentul lipsește.

Stadiul de dezvoltare stabilește o limită a acurateței, iar învățăceii cei mai tineri sunt acolo unde un instrument validat de autoevaluare este cel mai rar. [[ai-literacy-self-assessment-questionnaire-primary-2025|Studiul de validare din 2025 al lui Thianwan și Srikoon asupra unui chestionar de autoevaluare a alfabetizării în IA pentru elevii din ciclul superior primar]] a construit o măsură de 15 itemi pentru clasele a IV-a până la a VI-a pe dimensiunile Învățarea despre IA, Învățarea despre cum funcționează IA și Învățarea pentru viața cu IA, confirmând o structură cu trei factori în eșantioane de 335 și 579 de elevi, cu un alpha Cronbach global de .934. Autorii sunt expliciți cu privire la limita acestui tip de instrument: acuratețea autoevaluării depinde de o abilitate metacognitivă încă în maturare la copii, așa că scorurile indică înțelegerea percepută, nu competența demonstrată, iar instrumentul este destinat diagnosticului formativ.

### Autoevaluarea ca variabilă de rezultat

Fața de măsurare apare și în designul evaluării, unde instrumentele de autoevaluare sunt folosite ca măsuri de rezultat. Un studiu al evaluării asistate de IA a rapoartelor complexe în [[higher-ed|învățământul superior]] evaluează explicit învățarea cu instrumente validate de alfabetizare în feedback și de autoevaluare, alături de performanța ulterioară și de comparația cu un grup de control. Aceasta este defensabilă când instrumentul măsoară o convingere despre care studiul chiar este, cum ar fi [[self-efficacy|autoeficacitatea]] sau competența percepută, și înșelătoare când este tratat ca substitut pentru achiziție. Critica recurentă la adresa [[ai-ed-evaluation|studiilor de intervenție cu IA]] se aplică aici cu toată forța.

Măsurarea agentivității prin chestionare aplicate după sarcină și prin [[self-efficacy|autoeficacitate]] specifică sarcinii riscă raționamentul circular: estimarea învățăcelului este citită înapoi ca dovadă a capacității pe care ar trebui să o indice, iar alternativa este analitica dinamică ce urmărește modul în care autoevaluarea este folosită de-a lungul ciclurilor succesive ([[self-directed-growth-generative-ai-learning-analytics|Mao (2025)]]).

## Ce schimbă IA generativă

Cele două fețe converg sub IA generativă, pentru că instrumentul atacă legătura pe care se sprijină ambele: că lucrarea trimisă de un învățăcel este o dovadă despre acel învățăcel.

Acolo unde lucrarea poate fi produsă la cerere, un eseu solid nu mai demonstrează judecata din spatele lui, iar a cere unui student să evalueze o schiță pe care nu a scris-o este o altă sarcină decât a evalua una pe care a scris-o. De aceea argumentele despre [[assessment-validity|validitatea evaluării]] s-au mutat de la detectare spre reproiectare și de aceea autoevaluarea trece de la auxiliar de studiu la componentă a designului evaluării înseși: judecata pe care un student o face despre un rezultat de IA, consemnată și cu motive, este o dovadă într-un mod în care rezultatul nu este.

Ea introduce și un pericol de denumire care merită spus clar. **Autoevaluarea IA** nu este acest concept. Când o lucrare raportează că un model își evaluează propriul raționament sau își notează propriul rezultat, aceea este evaluarea modelului și aparține [[automated-assessment|evaluării automate]] și studiului [[llm-training-and-fine-tuning|antrenării modelului]] și al [[simulating-students|învățăceilor simulați]]. Un studiu de tutorat face versiunea practică a acestui punct, argumentând că feedbackul ar trebui condiționat de un clasificator de diagnostic separat, nu de validitatea raționamentului auto-evaluat al modelului. Autoevaluarea învățăcelului și autoevaluarea modelului împărtășesc un vocabular și nimic altceva.

## Implicații pentru practică

- **Sprijină tehnica de tip schelă.** Rubricile, ghidurile de prompt și fișele de lucru sunt ceea ce face un ciclu de autoevaluare developmental. Autoevaluarea goală, ca și [[ai-feedback-quality|feedbackul de IA]] gol, tinde să producă liniștire, nu judecată.
- **Antrenează calibrarea separat de folosirea feedbackului.** Activitățile de predicție și comparare schimbă acuratețea autoestimărilor; munca de alfabetizare în feedback schimbă ce fac studenții cu comentariile. Dacă acuratețea este ținta, rulează activitatea de calibrare.
- **Ține autonotele cu miză mică dacă pregătirea nu este reală.** O autonotă este o afirmație despre învățare făcută de persoana care beneficiază de ea, iar profilurile de supraestimare din studiul de alfabetizare în IA nu sunt o părtinire mică de absorbit într-o notă [[summative-assessment|sumativă]].
- **Folosește autoevaluarea raportată acolo unde este onestă.** Încrederea, competența percepută și disponibilitatea de a dezvălui folosirea IA sunt lucruri legitime de măsurat prin întrebare. Achiziția nu este.
- **Cere judecată, nu opinie.** Cea mai defensabilă autoevaluare din era IA îi cere unui student să aprecieze o lucrare anume față de criterii și să își justifice verdictul, ceea ce este antrenabil, inspectabil și legat de [[evaluative-judgment|judecata evaluativă]].
- **Urmărește efectul de cohortă.** Pentru studenții ai căror ani formativi au inclus folosire substitutivă a IA, o autoestimare exactă poate fi indisponibilă, nu doar optimistă, ceea ce mută sarcina instrucțională de la corectarea supraîncrederii la reconstruirea evidenței experiențiale de care are nevoie.

## Idei greșite frecvente

**„O autoevaluare raportată măsoară competența pe care o numește.”** Ea măsoară o convingere despre competență, iar cele două se despart grav. Într-un studiu pe **288 de profesori din K-12**, [[ai-literacy|alfabetizarea în IA]] raportată a corelat cu o măsură obiectivă a aceleiași competențe la doar **r = 0.07 până la r = 0.24** — un interval în care autoevaluarea raportată explică aproape nimic din varianța capacității. Autoevaluarea raportată este utilizabilă ca măsură a percepției și nu ca substitut pentru competență.

**„Studenții își pot judeca propria învățare cu acuratețe.”** Acuratețea autojudecății este ea însăși o deprindere, iar dovezile despre calibrare arată în cealaltă direcție: într-o comparație experimentală, pregătirea explicită în sprijin de tip schelă orientat spre raționament a produs o calibrare mai bună a autoevaluării decât accesul nerestricționat, ceea ce înseamnă că calibrarea se îmbunătățește prin instruire, nu este disponibilă implicit.

**„Adăugarea unei [[feedback|bucle de feedback]] cu IA îmbunătățește automat autoevaluarea.”** O buclă de feedback schimbă față de ce compară studentul, ceea ce poate îmbunătăți calibrarea și, de asemenea, îl poate ancora la judecata sistemului. Studiul comparativ de aici (**118 studenți din primul an, 56 într-un grup GenAI și 62 într-un grup de colegi**, trei cicluri de-a lungul unui semestru) este conceput exact pentru a testa dacă bucla sau comparația socială face munca — iar răspunsul nu este „bucla, prin faptul că este buclă”.

**„Autoevaluarea este o alternativă mai blândă la testare.”** Este o țintă diferită. Autoevaluarea dezvoltă deprinderea reglatorie de a-ți judeca propria lucrare; un test măsoară capacitatea judecată. Cercetarea care le substituie una pe cealaltă confundă capacitatea de a evalua performanța cu performanța însăși.
