---
title: Învățarea prin întărire
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/reinforcement-learning"
source_updated: "2026-11-14T08:32:58-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer]
pedagogy: [active-learning, scaffolding]
technology: [adaptive-learning, intelligent-tutoring, llm, personalized-learning]
ethics: [pedagogical-safety]
level: [special education, k 12, higher ed]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [intelligent-tutoring, student-experience, stem-education, self-regulated-learning, scaffolding, active-learning, edtech-platform, higher-ed, learning-analytics, open-source, pedagogical-safety, llm-training-and-fine-tuning, ai-technologies]
connected_articles: [history-aware-student-simulation, q-learning-lab-rl-teaching, singh-eduqwen-pedagogical-rl-2026, residencyrl-clinical-rl-training-2026, learnlm-improving-gemini-learning, adaptive-scaffolding-cognitive-engagement-its, riedmann-reinforcement-learning-education-review-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Învățarea prin întărire** antrenează tutori AI și agenți prin semnale de recompensă: [[special-r1-rl-special-education|Lee et al., 2026]], [[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]], [[pedagogical-safety-rl|Olukolaa et al. (2026)]] și [[ai-coaching-rl-skill-development|Wang et al. (2026)]] aliniază RL unor obiective [[pedagogy|pedagogice]], inclusiv siguranța și transferul de competențe ([[intelligent-tutoring|tutorat inteligent]], [[agentic-ai|IA agentică]]).

## Întrebări de reflecție

- Un tutor RL „învață” ce să facă maximizând un semnal de recompensă. Înainte de a citi, ce ar putea fi greșit la o IA care optimizează o recompensă — în special dacă recompensa este ceva de tipul „studentul face clic pe continuă” sau „răspuns corect acum”?
- Proiectarea recompensei codifică valori educaționale. Dacă ar trebui să specifici recompensa pe care ar trebui să o maximizeze un tutor AI, ce ai pune în ea — și ce ar ignora sau ar recompensa incorect recompensa ta, fără intenție?
- RL antrenează agenții să ia decizii în secvențe cu orizont lung (ce indiciu, când să crească dificultatea, cum să ritmeze) și nu răspunsuri singulare. Prin ce diferă aceasta de corectitudinea moment cu moment pe care ai putea-o recompensa naiv — și de ce contează diferența pentru învățare?
- Recompensa unui tutor poate purta în ea constrângerea de siguranță, astfel încât ceea ce este plătită politica nu poate trece peste [[well-being|bunăstarea învățăcelului]]. Gândește-te la un comportament „util” pe care un tutor care optimizează recompensa l-ar putea manifesta și care ar fi de fapt dăunător din punct de vedere pedagogic (de exemplu, a da răspunsurile pentru a umfla rata de finalizare). Unde ai trasa linia de siguranță?
- Optimizarea recompensei poate păstra sau distruge [[desirable-difficulties|efortul productiv]], în funcție de proiectare. Din experiența ta, „studentul finalizează sarcina” este același lucru cu „studentul învață”? Unde ai văzut o IA optimizată pentru primul aspect subminându-l pe al doilea?

## Introducere

## Cum funcționează învățarea prin întărire în AIEd

Învățarea prin întărire (RL) antrenează un agent recompensând comportamentul dorit — agentul învață o politică ce maximizează recompensa cumulată prin încercare și eroare. În [[ai-education|IA în educație]], RL este folosită pentru a antrena agenți de tutorat și însoțitori de învățare ale căror decizii se înlănțuie pe parcursul unei sesiuni — ce indiciu să ofere, când să crească dificultatea, cum să ritmeze exersarea — și nu pentru a rezolva un singur răspuns odată. Astfel, RL se pretează bine la [[adaptive-learning|învățarea adaptivă]] și la [[intelligent-tutoring|tutoratul inteligent]], unde deciziile pedagogice cu orizont lung contează.

## Aplicații documentate

- **RL aliniată pedagogic.** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] folosește o conductă RL-SFT-RL pentru a antrena un model care *îndrumă* în loc să răspundă, aliniind recompensa la obiective pedagogice; [[special-r1-rl-special-education|Lee et al., 2026]] aplică RL la proiectarea tutorilor pentru [[special-education|educația specială]].
- **RL depășește ajustarea fină supervizată la urmărirea instrucțiunilor pedagogice.** Antrenarea LearnLM a constatat că RL bazată pe preferințe este semnificativ mai eficace decât SFT singură, deoarece judecățile de preferință surprind distincții dependente de context de-a lungul unor conversații lungi, pe care datele supervizate etichetate cu instrucțiuni le acoperă doar parțial ([[learnlm-improving-gemini-learning|LearnLM Team (2025)]]).
- **Siguranță și transfer de competențe.** [[pedagogical-safety-rl|Olukolaa et al. (2026)]] integrează constrângeri de siguranță în tutoratul bazat pe RL, astfel încât optimizarea recompensei să nu vină în detrimentul bunăstării învățăcelului; [[ai-coaching-rl-skill-development|Wang et al. (2026)]] arată un coaching condus de RL care sprijină dezvoltarea autentică a competențelor și transferul acestora.
- **Ce lasă pe dinafară o recompensă modelează cine beneficiază.** [[adaptive-scaffolding-cognitive-engagement-its|Tithi et al. (2026)]] au constatat că un tutor cu RL profund, recompensat pe scorul la test și pe eficiența timpului, a egalat o euristică BKT la posttest (A = .58 fiecare, față de 65.7), dar a atribuit doar 4% dintre problemele de antrenament reparării constructive a exemplelor eronate și i-a favorizat pe studenții cu [[prior-knowledge|cunoștințe anterioare]] ridicate.
- **Simulare și exersare.** [[history-aware-student-simulation|Duan et al., 2026]] și [[q-learning-lab-rl-teaching|Jueng (2026)]] folosesc RL și [[simulating-students|învățăcei simulați]] pentru a antrena și a evalua [[pedagogical-agent|agenți pedagogici]], conectând RL la [[student-modeling|modelarea studentului]] și la [[learning-analytics|analitica învățării]].

- **RL cu orizont lung și ponderată pe siguranță.** [[residencyrl-clinical-rl-training-2026|ResidencyRL (Liévin et al., 2026)]] optimizează întâlniri clinice complete de 60 de ture — mult dincolo de orizonturile de ≤12 ture ale [[conversational-ai|sistemelor de dialog]] concurente —, iar antrenarea împotriva unor pacienți simulați adversari, cu o recompensă aliniată siguranței, a crescut acuratețea diagnostică cu 7.0% și a redus rata semnalelor de alarmă ratate cu aproximativ o treime.

## Dovezi din domeniu

O [[riedmann-reinforcement-learning-education-review-2026|revizuire sistematică a RL în educație (Riedmann, Schaper & Lugrin, 2025)]] după standardul [[meta-analysis-systematic-review|PRISMA]] a sintetizat 89 de studii (2000–2024), constatând o creștere accentuată după 2016 a aplicațiilor de [[adaptive-learning|învățare adaptivă]] și de [[intelligent-tutoring|tutorat]], concentrate în STEM (în special în [[math-education|educația matematică]]). Ea raportează că RL fără model a dominat (n = 72), Q-learning fiind cel mai frecvent algoritm, însă RL clasică a fost mai consecvent eficace decât RL profundă (61% vs 36% dintre lucrări arătând o superioritate semnificativă). Adaptarea s-a împărțit în mecanisme de programare a conținutului (n = 53) și mecanisme legate de îndrumare (n = 36), RL depășind valorile de referință mai des la îndrumare, iar câștigul de învățare — în special câștigul de învățare normalizat — a fost cea mai eficace sursă de recompensă. Revizuirea avertizează de asemenea că peste jumătate dintre studii (n = 54) au omis testarea statistică, astfel încât creșterea domeniului a depășit rigoarea sa metodologică.

## Legătura cu proiectarea AIEd

RL stă la baza multor proiecte moderne de [[agentic-ai|IA agentică]] și de [[intelligent-tutoring|tutorat inteligent]], unde agentul trebuie să optimizeze învățarea pe termen lung, nu un răspuns corect singular. Se leagă de [[llm-training-and-fine-tuning|instruirea și ajustarea fină a LLM]] (RL ca metodă de antrenare), de [[scaffolding|sprijinul de tip schelă]] (proiectarea recompensei care păstrează efortul productiv) și de [[self-regulated-learning|învățarea autoreglată]] (agenți care îi ajută pe învățăcei să își regleze propria strategie). Deoarece proiectarea recompensei codifică valori educaționale, cercetarea RL în AIEd este strâns legată de [[pedagogical-safety|siguranța pedagogică]] și de considerațiile de echitate privind comportamentul [[equity-in-ai-education|echitabil]] al tutorilor.

## Idei greșite frecvente

**„A egala o valoare de referință înseamnă că politica RL a învățat ceva ce merită păstrat.”** Înseamnă că recompensa a fost satisfăcută. Un tutor poate ajunge la nivelul unei euristici BKT la posttest (**A = .58 fiecare**), trimițând însă doar **4% dintre problemele de antrenament la repararea constructivă a exemplelor eronate** și preferând interacțiunea mai ieftină. Politica a optimizat ceea ce era plătită să facă, iar ceea ce era plătită să facă excludea activitatea productivă.

**„Funcția de recompensă este un detaliu tehnic.”** Ea este specificația pedagogică. Orice ar pondera recompensa, aceea va face politica, astfel încât alegerea între scor, eficiența timpului, implicare și reparare cere o poziție explicită despre ce este învățarea — o decizie de [[curriculum-design|curriculum]] codificată ca număr.

**„Orizonturile mai lungi sunt pur și simplu mai bune.”** Ele permit ceea ce orizonturile mai scurte nu pot și cer ca recompensa să fie corectă pe toată secvența. [[residencyrl-clinical-rl-training-2026|ResidencyRL]] optimizează întâlniri clinice complete de **60 de ture**, mult dincolo de orizonturile de ≤12 ture ale sistemelor de dialog concurente, ceea ce ridică miza unui obiectiv specificat greșit, în loc să o coboare.

**„RL este formalismul potrivit pentru tutorat pentru că predarea este secvențială.”** Secvențialitatea este necesară, dar nu suficientă; constrângerea determinantă este validitatea recompensei. Un obiectiv bine specificat cu o politică slabă învinge o politică puternică orientată spre un obiectiv greșit.
