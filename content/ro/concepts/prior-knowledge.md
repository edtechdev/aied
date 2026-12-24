---
title: Cunoaștere prealabilă
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/prior-knowledge"
source_updated: "2026-11-28T16:25:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [learning-design]
pedagogy: [constructivist, learning-theories, metacognition, prior-knowledge, scaffolding]
technology: [personalized-learning, student-modeling]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [learners, constructivist, personalized-learning, student-modeling, misconceptions, icap-framework, knowledge-tracing, scaffolding, self-regulated-learning, transfer-of-learning, metacognition, cognitive-offloading, desirable-difficulties, learning-theories, productive-failure, retrieval-spacing-interleaving, prerequisite-skills, evaluative-judgment]
connected_faqs: [ai-diagnosing-student-misconceptions, introduce-and-fade-ai-assistance]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, genai-mindtool-generative-learning, nie-personavlm-long-term-personalization-2026, lodge-loble-cognitive-offloading-2026, cognitive-offloading-llm-synthesis-writing, bridging-instructional-design-framework-math, knowledge-building-tutor-learning-2026, rachatasumrit-example-problem-ratio-2026, adaptive-intelligent-tutoring-primary-mathematics-2026, soobedar-de-villeneuve-knowledge-first-sequencing-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, zhang-learner-prior-language-knowledge-play-2026, stadler-prior-knowledge-llm-medical-scientific-inquiry-2027]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Cunoaștere prealabilă** — cunoștințele, competențele, convingerile și modelele mentale existente pe care un învățăcel le aduce într-o nouă sarcină de învățare. Este cel mai puternic predictor al învățării ulterioare: informația nouă este interpretată prin — și integrată cu — ceea ce învățăcelul știe deja, astfel încât instruirea care activează cunoașterea prealabilă și construiește pe ea produce o învățare mai solidă și mai durabilă decât instruirea care tratează fiecare învățăcel ca pe o tablă goală. În [[ai-education|IA în educație]], cunoașterea prealabilă este centrală pentru [[student-modeling|modelarea studentului]] (adaptarea [[personalized-learning|instruirii]] la starea actuală a învățăcelului), pentru principiul [[constructivist|constructivist]] potrivit căruia cunoașterea este construită activ peste modelele mentale existente și pentru riscul ca instrumentele de IA care preiau și afișează conținut dinainte să ocolească [[retrieval-spacing-interleaving|practica de reactualizare]] care activează cunoașterea prealabilă.

## Întrebări de reflecție

- Ceva ce ai învățat în profunzime și ceva cu care te-ai luptat să înveți? Cât de mult din diferență s-a datorat ceea ce știai deja când ai început?
- A avea cunoaștere prealabilă nu este suficient — ea trebuie reactualizată și conectată în mod activ. Când s-a întâmplat ca reactualizarea a ceea ce știai deja (sau eșecul de a o face) să schimbe cât de bine ai învățat ceva nou?
- Cunoașterea prealabilă poate *interfera* atunci când este greșită (o idee greșită). Poți identifica o convingere pe care ai avut-o și care a făcut ca o informație nouă și corectă să fie mai greu de învățat?
- IA generativă care preia răspunsuri dinainte poate ocoli practica de reactualizare ce activează cunoașterea prealabilă. Cum ar putea un instrument conceput să te ajute să înveți să te împiedice de fapt să îți amintești ce știi?
- Dacă o IA trebuie să estimeze starea cunoașterii tale prealabile pentru a personaliza, ce se întâmplă când acea estimare este greșită? Cât de încrezător ești că un sistem ar putea să știe cu exactitate ce știi deja?
- Prin ce diferă „activarea cunoașterii prealabile” de simpla adresare a unei întrebări studenților înainte de [[teacher-role|predare]]? Ce ar face ca acea activare să aprofundeze cu adevărat învățarea care urmează?

## Introducere

Activarea cunoașterii prealabile este una dintre cele mai solide constatări din [[learning-sciences|științele învățării]]: învățăceii nu absorb materialul nou în vid, ci îl raportează la schemele existente, iar calitatea acestei raportări determină retenția și [[transfer-of-learning|transferul]]. Conceptul stă la baza organizatorilor anticipativi ai lui Ausubel, a activării cunoașterii prealabile înainte de o instruire nouă, a practicii de reactualizare ca formă de activare și consolidare a ceea ce se știe și a [[assessment|evaluării]] diagnostice a ceea ce învățăceii știu deja. În era IA, cunoașterea prealabilă a căpătat o urgență nouă, deoarece [[generative-ai|IA generativă]] poate fie să *sprijine* activarea ([[prompt-engineering|îndrumând]] învățăceii să își amintească și să conecteze ceea ce știu), fie să o *ocolească* în întregime (furnizând instantaneu un răspuns sau un conținut preluat dinainte pe care învățăcelul nu a trebuit niciodată să îl reactualizeze sau să îl integreze).

## Rolul cunoașterii prealabile

- **Este cel mai puternic predictor al învățării.** Decenii de [[research-methods-aied|cercetare]] arată că ceea ce un învățăcel știe deja se corelează cu [[learning-gains|rezultatele învățării]] mai puternic decât aproape orice alt factor, deoarece informația nouă este codificată în raport cu modelele mentale existente. Sistemele de IA care se adaptează la starea de cunoaștere prealabilă a fiecărui învățăcel oferă prin urmare perspective deosebite pentru eficiență și [[transfer-of-learning|transfer]].
- **Cât de puternică, într-o comparație randomizată.** Doi tutori de matematică pentru clasa a doua, identici în rest, care diferă doar prin faptul că selecția sarcinilor urma sau nu o estimare a stăpânirii bazată pe trasarea bayesiană a cunoștințelor, nu au produs nicio diferență în scorurile posttestului. Cunoașterea prealabilă a prezis aceste scoruri la η²p = .63 (F(1, 124) = 206.99, p < .001), în timp ce secvența adaptivă a explicat η²p = .00 ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner și Schmalfeldt (2026)]]). Adaptarea rearanjează ordinea exersării; ceea ce învățăcelul a adus cu sine a purtat în continuare rezultatul.
- **Contează activarea, nu doar deținerea.** A avea cunoaștere prealabilă nu este suficient — ea trebuie reactualizată activ și conectată la materialul nou. De aceea „activarea cunoașterii prealabile” este o mișcare [[pedagogy|instrucțională]] standard și de ce practica de reactualizare (reamintirea a ceea ce știi înainte de a adăuga ceva nou) îmbunătățește învățarea dincolo de simpla reexpunere.
- **Nu prezice întotdeauna cine face munca ce susține învățarea.** Într-un studiu de cinci zile despre [[learning-by-teaching|învățarea prin predare]] cu 23 de tutori de gimnaziu, scorurile testelor anterioare nu au prezis ponderea răspunsurilor de construire a cunoștințelor pe care le producea un tutor, iar tutorii cu cunoaștere prealabilă redusă care au construit cunoștințe au încheiat statistic la nivelul colegilor cu cunoaștere prealabilă ridicată ([[knowledge-building-tutor-learning-2026|Ameen et al., 2026]]).
- **Modelează interpretarea.** Învățăceii interpretează informația nouă prin ceea ce cred deja. Când aceste convingeri sunt greșite ([[misconceptions|idei greșite]]), cunoașterea prealabilă poate *interfera* cu învățarea, motiv pentru care instruirea trebuie să scoată la iveală și să abordeze ideile greșite, în loc să presupună un punct de plecare neutru.
- **Determină modelarea studentului.** Pentru a personaliza, un sistem de IA trebuie să estimeze starea de cunoaștere prealabilă a învățăcelului — baza [[knowledge-tracing|trasării cunoștințelor]], a modelării studentului și a [[scaffolding|sprijinului de tip schelă]] adaptativ. Calitatea acestor estimări determină dacă adaptarea este cu adevărat utilă sau înșelătoare.
- **Conținutul cunoașterii determină ce proces recrutează exersarea.** Dacă învățarea depinde de memorie sau de inducție este stabilit de structura de cunoaștere prealabilă a țintei. [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger și Carvalho (2025)]] urmează cadrul KLI, distingând componentele de cunoaștere cu condiții și răspunsuri constante (fapte, dobândite prin memorie și practică de reactualizare) de cele cu condiții și răspunsuri variabile (competențe, dobândite prin inducție și generalizare la intrări noi). Această distincție explică de ce mixul optim de [[worked-examples|exemple rezolvate]] și exersare diferă pentru conținutul de tip fapt față de cel de tip competență.

## Cunoașterea prealabilă în era IA

IA generativă a transformat cunoașterea prealabilă într-o considerație centrală de proiectare, nu într-o variabilă de fundal:

- **Riscul ocolirii.** [[agentic-ai-pedagogical-best-practice-2026|IA agentică proactivă]] care preia și afișează conținut dinainte poate ocoli practica de reactualizare ce activează cunoașterea prealabilă — învățăcelul nu trebuie niciodată să își amintească sau să integreze ce știe înainte de a primi un răspuns. Acesta este unul dintre cele șase riscuri pedagogice identificate în cadrul de bune practici pentru educația [[agentic-ai|agentică]] și se leagă direct de [[cognitive-offloading|Supra-dependență]] și de principiul [[desirable-difficulties|dificultăților dezirabile]], potrivit căruia procesarea cu efort susține învățarea durabilă.
- **Cunoașterea prealabilă modelează tiparul descărcării, nu doar rezultatele.** Într-un studiu de scriere de sinteză, grupul cu cunoaștere ridicată și descărcare minimă a scris 80% din eseul propriu, față de 2% în grupul cu cea mai intensă descărcare (media 25.1 prompturi), astfel încât volumul de prompturi a urmat cunoașterea prealabilă, nu efortul ([[cognitive-offloading-llm-synthesis-writing|Poquet et al. (2026)]]).
- **Decalajul beneficiilor se amplifică.** Deoarece folosirea productivă a IA depinde de ceea ce învățăcelul știe deja, studenții cu cunoaștere prealabilă mai solidă o valorifică mai bine, în timp ce novicii sunt cei mai susceptibili să o trateze ca pe un substitut — un risc distribuțional care poate lărgi decalajele de performanță chiar și atunci când accesul este egal ([[lodge-loble-cognitive-offloading-2026|Lodge și Loble (2026)]]).
- **Amorsarea și activarea ca proiectare.** [[genai-mindtool-generative-learning|Abordările de tip mindtool cu GenAI]] „amorsează în mod deliberat sarcina de învățare”, activând cunoașterea prealabilă și curiozitatea prin întrebări-îndemn, materiale vizuale generate de IA și [[metaphors-and-analogies|analogii]] (de exemplu, „Ce știi deja despre ecosisteme?”) înainte de a introduce conținut nou — modelând calea reactualizării și integrării, nu pe cea a furnizării de răspunsuri.
- **Modelarea studentului și memoria.** Sistemele de IA modelează tot mai mult starea de cunoaștere prealabilă a învățăceilor și memoria [[longitudinal-research|longitudinală]] (de exemplu, încorporarea stării de cunoaștere prealabilă și a curbelor uitării în memoria tutorului), permițând repetiția spațiată și revizuirea adaptativă care construiesc pe ceea ce fiecare învățăcel știe deja. ([[nie-personavlm-long-term-personalization-2026|Nie et al., 2026]])
- **O pârghie de adaptare personalizată.** Deoarece învățăceii diferă foarte mult în privința cunoașterii prealabile, adaptarea trebuie reglată individual — un argument central pentru [[personalized-learning|învățarea personalizată]] și pentru [[scaffolding|sprijinul de tip schelă]] adaptativ care îi întâmpină pe învățăcei la starea lor actuală reală, nu la o presupunere de medie a clasei.
- **Cunoașterea prealabilă a fost singura caracteristică a învățăcelului care a moderat sprijinul adaptativ.** Învățăceii care știau deja conținutul au câștigat mai mult (g = .74, interval de încredere 95% [.42, 1.05]) decât cei care nu îl știau (g = .63 [.46, .80]), iar ambele grupuri au beneficiat, ceea ce este în acord cu [[adaptive-learning|adaptivitatea]] care retrage ajutorul redundant, nu cu o inversare a expertizei ([[gao-adaptive-support-collaborative-learning-meta-2026|Gao et al., 2026]]).
- **Un cadru care pornește de la decalaj.** [[bridging-instructional-design-framework-math|Un cadru de proiectare instrucțională de tip punte]] pentru matematică tratează criteriile pedagogice lipsă, nu instrumentele lipsă, drept problemă și ordonează resursele digitale în raport cu cunoașterea prealabilă pe care fiecare urmează să construiască.

## Implicații pentru proiectarea IA în educație

1. **Activează înainte de a furniza.** Proiectează interacțiunile cu IA astfel încât să îndemne învățăceii să reactualizeze și să formuleze ce știu deja înainte de a oferi conținut sau răspunsuri noi — păstrând practica de reactualizare, în loc să o ocolească.
2. **Modelați starea de cunoaștere prealabilă a învățăcelului.** Construiți modelarea studentului și adaptarea pe cunoașterea prealabilă estimată (și pe ideile ei greșite), nu pe o uniformitate presupusă, pentru ca personalizarea să fie cu adevărat receptivă.
3. **Scoateți la iveală și abordați ideile greșite.** Când cunoașterea prealabilă este incorectă, ea va interfera; instruirea ar trebui să provoace și să corecteze ideile greșite, în loc să adauge conținut nou peste fundații defectuoase.
4. **Cântăriți compromisul privind frecarea.** Activarea cunoașterii prealabile adaugă o dificultate dezirabilă (reactualizare, integrare) pe care valorile implicite ale IA, orientate spre eliminarea frecării, tind să o șteargă — o tensiune de gestionat deliberat, nu de lăsat automatizarea să o rezolve implicit.

## Idei greșite frecvente

**„Cunoașterea prealabilă prezice cine face munca cognitivă.”** Ea prezice rezultatele mai fiabil decât prezice comportamentul. Într-un studiu de cinci zile despre învățarea prin predare cu **23 de tutori de gimnaziu**, scorurile testelor anterioare **nu** au prezis ponderea răspunsurilor de construire a cunoștințelor pe care le producea un tutor, iar tutorii cu cunoaștere prealabilă redusă s-au angajat în construirea cunoștințelor, în loc să recurgă la mai puțin. Cine se angajează în lupta productivă nu este pur și simplu cine vine știind cel mai mult.

**„Descărcarea este o trăsătură stabilă a învățăcelului, așa că același student descarcă la fel peste tot.”** Ea urmărește cunoașterea prealabilă în interiorul sarcinii. Într-un studiu de scriere de sinteză, **grupul cu cunoaștere ridicată și descărcare minimă a scris 80% din eseul propriu, față de 2% în grupul cu cea mai intensă descărcare**. Descărcarea este prin urmare în mare măsură un răspuns la ceea ce învățăcelul are deja și la ceea ce cere sarcina, ceea ce o face o variabilă de proiectare, nu una de caracter.

**„Studenții cu mai puțină cunoaștere prealabilă au nevoie de mai mult sprijin din partea IA.”** Aceasta este direcția cea mai susceptibilă să lărgească decalajul, întrucât tiparul măsurat al descărcării concentrează pierderea autoratului acolo unde cunoașterea prealabilă este cea mai subțire. Sprijinul care îi furnizează munca învățăcelului cel mai puțin echipat să detecteze substituția elimină tocmai activitatea care ar construi cunoașterea lipsă.

**„Cunoașterea prealabilă este o intrare fixă pe care cursul nu o poate mișca.”** Ea este factorul cel mai puternic ponderat în învățarea nouă, ceea ce face din construirea ei sarcina cu cea mai mare pârghie, nu o condiție de fundal — motivul pentru care cunoașterea de domeniu este intervenția în sine, nu doar covariata.
