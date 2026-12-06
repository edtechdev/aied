---
title: Cercetarea cu metode mixte
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/mixed-methods-research"
source_updated: "2026-11-30T08:22:50-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
research_method: [survey]
confidence: high
methods: [mixed-methods-research, qualitative-research, quantitative-research, research-methods-aied]
connected_concepts: [research-methods-aied, qualitative-research, quantitative-research, educational-measurement, learning-gains, theory-development-aied, ai-ed-evaluation, student-experience]
connected_articles: [genai-over-reliance-learning-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, same-ai-different-pathways, genai-feedback-design-multisite-experiment, hazra-safetutors-pedagogical-safety-2026, becker-chatgpt-typology-physics-2026, edtech-privacy-deferral-2026, bluesky-aied-discourse-social-media-analysis-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Cercetarea cu metode mixte** — proiectarea și practica combinării intenționate a componentelor [[quantitative-research|cantitative]] și [[qualitative-research|calitative]] într-un singur studiu, astfel încât punctele forte ale fiecăreia să se completeze, iar slăbiciunile să se compenseze reciproc. În [[ai-education|IA în educație]], modelele cu metode mixte sunt larg utilizate pentru că efectele IA sunt simultan măsurabile ([[learning-gains|câștiguri de învățare]], [[student-engagement|implicare]]) și pline de sens (încredere, [[agency|agentivitate]], identitate) — iar nici un chestionar, nici un interviu nu le surprinde singur pe amândouă.

## Întrebări de reflecție

- Să presupunem că un chestionar arată că studenții raportează o satisfacție ridicată față de un instrument de IA, dar scorurile la teste nu se îmbunătățesc. Care număr este cel „corect”? Combinarea componentelor cantitative și calitative permite fiecăreia să o explice pe cealaltă. Cum ar putea un interviu să explice ceea ce numerele singure nu pot?
- O opinie răspândită este că numerele sunt obiective, iar interviurile sunt anecdotice, deci dovezile cantitative sunt superioare. Cele două ar trebui tratate mai degrabă ca complementare: amploare și precizie de la numere, profunzime și sens de la cuvinte. Când induce în eroare mai mult un număr fără context decât un interviu?
- Un tipar de proiectare (explicativ secvențial) colectează mai întâi date cantitative, apoi folosește interviuri pentru a explica rezultatele surprinzătoare. Vă puteți gândi la un rezultat educațional care a fost derutant numeric până când relatările calitative au relevat mecanismul?
- Triangularea este valoarea centrală: când componente independente converg, încrederea crește, iar când diverg, discrepanța însăși este informativă. Ați avut vreodată două surse de dovezi despre același lucru care se contraziceau — și ce ați învățat din acel conflict?
- Metodele mixte pot surprinde simultan efectele (cât de mare este câștigul de învățare) și sensul (încredere, identitate, agentivitate) — lucruri pe care niciun chestionar sau interviu singur nu le surprinde. Dacă ați studia dacă un instrument de IA îi ajută pe studenți, ce întrebări cantitative și calitative ați îmbina și în ce ordine?

## Introducere

Modelele cu metode mixte integrează amploarea, precizia și puterea cauzală ale metodelor cantitative cu profunzimea, contextul și sensul metodelor calitative. Propoziția de valoare este **triangularea**: când componente independente converg spre aceeași concluzie, încrederea crește; când diverg, discrepanța însăși este informativă.

Din 394 de studii despre [[generative-ai|GenAI]] în învățământul superior, 213 (54%) au folosit metode mixte, 109 (28%) modele cantitative și 72 (18%) modele calitative — alegerea cea mai frecventă în domeniu ([[mapping-genai-higher-ed-scoping-review|Lin et al. (2026)]]).

## Tipare frecvente de proiectare

- **Explicativ secvențial (CVAN → calit.).** Datele cantitative sunt colectate mai întâi, apoi datele calitative explică sau contextualizează constatările cantitative surprinzătoare sau semnificative. [[genai-over-reliance-learning-2026|Un studiu cu metode mixte despre GenAI și învățarea durabilă]] îmbină chestionare în trei valuri cu interviuri cu educatori pentru a explica tiparul cantitativ de la îmbunătățire la supra-dependență.
- **Explorator secvențial (CALIT → cant.).** Munca calitativă construiește teorie, generează ipoteze sau informează proiectarea instrumentelor, care este apoi testată cantitativ. [[becker-chatgpt-typology-physics-2026|O tipologie calitativă a adoptării ChatGPT]] produce categorii care pot informa proiectarea ulterioară a chestionarelor.
- **Secvențial explorator cu invarianță de măsurare.** [[trust-calibration-genai-collaborative-regulation-2026|Bu și Li (2026)]] codifică interviuri pentru a identifica cele patru dimensiuni ale modelului, construiesc din ele un instrument cu 22 de itemi și apoi testează invarianța configurală, metrică și scalară în funcție de gen și de aria disciplinară pe un eșantion analitic de 642. Designul arată o componentă calitativă care alimentează un [[self-report-measures|instrument de tip chestionar]] și un test de invarianță ce confirmă că aceleași constructe se comportă la fel între grupuri.
- **Convergent/paralel.** Componentele cantitative și calitative rulează simultan și sunt integrate în analiză. [[t2i-competence-paradox-2026|Studiul paradoxului competenței]] folosește în paralel grupuri de discuție cu instructori, un chestionar pentru studenți și interviuri de urmărire; [[fouad-bentley-trust-utility-gap-physics-2026|studiul decalajului dintre încredere și utilitate]] combină dovezi din chestionare și interviuri despre adoptarea IA de către studenții la fizică.
- **O componentă cantitativă generată de mașină.** [[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang et al. (2026)]] au generat componenta cantitativă BREQ din transcrierile interviurilor participanților, într-un design de convergență, o rută de integrare care nu se bazează doar pe muncă umană. Corelațiile dintre LLM și oameni au variat de la medii la ridicate (ρ = .5 până la .73), RMSE-urile la nivel de item, de persoană și de test au cuantificat distanța față de răspunsurile umane, iar itemii formulați negativ 6, 7 și 11 au marcat cel mai clar câștigul triangulării, semnalând locurile în care dovezile din interviuri și din chestionare diverg.

## Cum apar metodele mixte în cercetare

- **Explicarea mecanismelor.** [[same-ai-different-pathways|Shen (2026)]] combină componentele pentru a descompune mecanismele învățării mediate de IA în contexte de disciplină și instituție, unde diferențele cantitative singure ar rămâne opace.
- **Completarea datelor despre rezultate cu date despre experiență.** [[hazra-safetutors-pedagogical-safety-2026|Siguranța tutorilor IA]] îmbină indicatori cantitativi ai prejudiciului cu relatări calitative despre prejudiciul [[pedagogy|pedagogic]]; [[t2i-competence-paradox-2026|Liu et al., 2026]] îmbină rezultatele cantitative ale chestionarului cu relatări calitative despre negocierea identității.
- **Integrare fără punere în comun.** [[wang-reflective-ai-use-engagement-programming-2026|Wang și Zhao (2026)]] coordonează un chestionar (N = 131), codificarea umană a 66 de texte de implicare critică și jurnale de programare (N = 1.423) care provin din eșantioane diferite și nu sunt niciodată fuzionate, atribuind ramurii bazate pe urme fără IA un rol de test de graniță, nu unul confirmator — fiecărei componente i se dă o sarcină inferențială distinctă, în loc să fie raportate alături.
- **Proiectare și evaluare.** [[genai-feedback-design-multisite-experiment|Un experiment multi-site despre proiectarea feedbackului GenAI]] combină măsurarea experimentală a rezultatelor cu feedbackul calitativ al învățăceilor, integrând estimarea cantitativă a efectului cu îndrumarea de proiectare.
- **Dovezi de proces în interiorul unui trial amplu.** [[mata-sustaining-ai-enabled-student-support-2026|Mata et al. (2026)]] îmbină observarea sistemului și discuțiile cu administratorii cu o evaluare randomizată pe patru ani a 8.708 studenți pe opt semestre, dimensionată să detecteze efecte de 0,05 deviații standard, astfel încât același studiu explică condițiile organizaționale care au susținut un program de [[conversational-ai|chatbot]] și raportează rezultate nule strâns delimitate pentru GPA și persistență.
- O componentă poate pierde și comparația pentru care a fost colectată. Într-un chestionar pereche la trei campusuri, 34 de membri ai personalului și 234 sau 235 de studenți au răspuns la zece itemi paraleli, iar textul liber de la 33 de membri ai personalului și 121 de studenți a fost apoi pus în comun într-o singură analiză tematică. Evaluările au putut fi comparate pe roluri; relatările nu. Divergența dintre ele, personalul evaluând detectorii mai sus decât studenții, în timp ce niciun rol nu și-a susținut detectorii în textul liber, a rămas neinterpretabilă. Integrarea cere ca [[qualitative-research|componenta calitativă]] să poarte variabila de grupare pe care o compară componenta cantitativă ([[roe-genai-future-feedback-student-staff-perspectives-2024|Roe et al., 2024]]).

- **Triangularea unui fenomen de politică publică.** Un studiu despre amânarea protecției datelor studenților în tehnologia educațională îmbină douăsprezece interviuri semistructurate cu un audit documentar al 48 de platforme, notat de doi codificatori pentru fiabilitatea între evaluatori (κ Cohen mediu = 0,781), folosind interviurile pentru a explica de ce este amânată protecția datelor și auditul pentru a arăta tiparul de divulgare pe care îl produce amânarea — un design convergent în care niciuna dintre componente, singură, nu ar putea susține afirmația ([[edtech-privacy-deferral-2026|Nair & Greenstadt, 2026]]).

## Puncte forte și limite

- **Puncte forte:** triangularea crește încrederea; amploare cantitativă plus profunzime calitativă; pot explica rezultate neașteptate și pot face legătura între mecanism și magnitudine; produc atât efecte, cât și sens; bine adaptate fenomenelor complexe și contextuale ale IA în educație.
- **Limite:** complexe, consumatoare de resurse și exigente metodologic; integrarea poate fi superficială dacă componentele sunt doar raportate alături, în loc să fie fuzionate cu adevărat; moștenesc în continuare slăbiciunile fiecărei componente (de exemplu, părtinirea autoreportării în chestionare, dependența de cercetător în interviuri); cer competență în ambele tradiții metodologice.
- **O limită de grupare care mărginește inferența.** [[human-ai-collaboration-academic-writing-2026|Alshehri et al. (2026)]] atribuie două clase intacte (n = 31, n = 22), așa că, având doar două grupuri, testele t raportate ignoră imbricarea intraclasă, iar modelele multinivel nu pot fi estimate, ceea ce face testele de semnificație optimiste cu privire la ceea ce poate susține designul.
- **Alegerea instrumentului poate inversa o componentă computațională.** VADER și un RoBERTa ajustat fin au atribuit valențe opuse aceleiași postări (0,9413 puternic pozitiv sub VADER, −0,9209 sub RoBERTa), așa că lectura cantitativă a unui corpus poate depinde de clasificatorul folosit ([[bluesky-aied-discourse-social-media-analysis-2026|Geraili Meykola et al., 2026]]).

## Relația cu peisajul metodologic mai larg

Metodele mixte se situează între tradițiile [[quantitative-research|cantitativă]] și [[qualitative-research|calitativă]], preluând punctele forte ale fiecăreia și adăugând disciplina de proiectare a integrării intenționate. Este un răspuns metodologic la recunoașterea faptului că fenomenele IA în educație sunt simultan pline de efecte și pline de sens — și că domeniul avansează cel mai rapid atunci când amploarea și profunzimea sunt combinate (a se vedea [[research-methods-aied|metodele de cercetare]]). Se leagă de [[educational-measurement|măsurarea educațională]] (instrumente cantitative), de [[theory-development-aied|dezvoltarea teoriei]] (construirea calitativă de teorie) și de [[ai-ed-evaluation|evaluarea IA în educație]] (integrarea dovezilor despre rezultate și experiență).

## Idei greșite frecvente

- **„Metodele mixte sunt o alegere de nișă în cercetarea IA în educație.”** În **394 de studii GenAI din învățământul superior**, metodele mixte au fost **cel mai frecvent design de cercetare (213 studii, 54%)**, urmate de designul cantitativ (109, 28%) și de cel calitativ (72, 18%). Designul dominant al domeniului nu este cel pe care îl presupun dezbaterile sale metodologice.
- **„Dovezile observaționale și din interviuri pot susține o afirmație despre sistem.”** Îmbinarea observării sistemului și a discuțiilor cu [[administrator|administratorii]] cu o **evaluare randomizată pe patru ani a 8.708 studenți pe opt semestre**, dimensionată să detecteze efecte de **0,05 deviații standard**, arată ce nu poate face componenta calitativă singură: să detecteze în mod fiabil un efect mic. Amestecarea metodelor nu este o modalitate de a transfera putere între componente.
- **„Triangularea înseamnă că două metode slabe fac o afirmație puternică.”** Valoarea îmbinării este că fiecare componentă răspunde la o întrebare diferită. Un design care rulează ambele și apoi raportează constatarea calitativă drept confirmare a celei cantitative nu a triangulat, ci a reformulat.
- **Convergența poate fi o regulă de admitere, nu o narațiune.** [[liu-auditable-assessment-preservice-2026|Liu (2026)]] a contorizat o prioritate de reproiectare doar când ea a apărut în cel puțin două din cinci surse independente și într-o sursă orientată spre punerea în practică, astfel încât percepția singură nu a putut să o promoveze.
