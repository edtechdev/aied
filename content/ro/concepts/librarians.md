---
title: Bibliotecari
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/librarians"
source_updated: "2026-12-04T12:16:56-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-literacy, critical-thinking, human-ai-collaboration]
pedagogy: [scaffolding, inquiry-based-learning, collaborative-learning, metacognition]
technology: [generative-ai, llm, knowledge-graph, recommender-systems-and-learning-paths, human-in-the-loop-ai, educational-nlp]
ethics: [trust, trust-calibration, ethics]
institutions: [governance, educational-policy-ai]
assessment: [academic-integrity]
audience: [librarians, learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [ai-literacy, information-and-media-literacy, libraries, evaluative-judgment, critical-thinking, academic-integrity, human-in-the-loop-ai, human-ai-collaboration, recommender-systems-and-learning-paths, knowledge-graph, scaffolding, inquiry-based-learning, research-methods-aied, higher-ed, learners]
connected_articles: [ai-assisted-seminar-learning-information-literacy-2026, genai-academic-search-workshop, maybee-disruptive-partnerships-sap-2025, aarc-ai-research-competency-2026, pearls-epistemic-verification-2026, hingle-collaborative-ai-literacy-2025, ithaka-sr-ai-skills-college-graduates-2026, bird-multimodal-educational-literature-2026, cognitive-offloading-llm-synthesis-writing, citation-errors-hallucinations-computing-education-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Bibliotecari** — profesioniștii din biblioteci și din informare care predau alfabetizarea informațională, acordă consultații de cercetare, construiesc colecții și sisteme de descoperire și, din ce în ce mai des, funcționează ca omolog uman al instrumentelor de căutare și recomandare bazate pe IA. În cercetare apar ca persoanele care tratează întrebarea despre credibilitate pe care un model nu o poate soluționa — dacă un brevet, un standard tehnic sau un raport de industrie merită să fie luat drept bază — și ca parteneri în co-proiectarea cursurilor și a politicilor. Locul lor în [[ai-education|IA în educație]] este deci dublu: ca educatori care predau evaluarea surselor și strategia de căutare și ca [[human-in-the-loop-ai|strat uman]] în interiorul sistemelor construite în jurul recuperării asistate de IA.

Selecția textelor este o parte a acestei munci pentru care există acum un instrument. Interfața fără cod a lui Bird fuzionează un transformer reglat fin cu trăsături de lingvistică computațională pentru a returna etapa școlară, vârsta de citire și vocabularul clasat pentru un text lipit, atingând un F1 de 0.996 acolo unde nicio familie de modele nu s-a apropiat ([[bird-multimodal-educational-literature-2026|Bird, 2026]]).

## Întrebări de reflecție

- IA poate răspunde acum în câteva secunde la întrebarea de referință factuală pe care un bibliotecar o trata cândva. Ce parte a acelei munci a fost vreodată *răspunsul* — și ce parte a fost judecata privind dacă o sursă merita crezare?
- În studiul despre bibliotecarul integrat, întrebările de evaluare a surselor au dominat consultațiile (38.5%) exact în cazurile în care IA era cel mai puțin sigură. Este acesta un defect de proiectare de reparat sau dovada că judecata privind credibilitatea rezistă automatizării?
- [[genai-academic-search-workshop|Atelierul CHIIR 2026]] a raportat un decalaj de încredere — studenții [[trust-calibration|supra-încred]] în GenAI, în timp ce cadrele didactice nu au încredere în ea. Cine închide un astfel de decalaj: un bibliotecar, un instructor sau o interfață care își arată sursele și încrederea?
- [[ithaka-sr-ai-skills-college-graduates-2026|Ithaka S+R]] a constatat că instituțiile nu au nici un consens cu privire la ce sunt competențele de IA, nici un cadru pentru a le evalua. Este instruirea în alfabetizare informațională locul firesc pentru această muncă — și înseamnă a spune acest lucru că ceri bibliotecilor să ducă o povară pe care personalul lor nu o acoperă?

## Introducere

Bibliotecarii sunt profesioniștii care stau între întrebarea unui învățăcel și corpusul științific: bibliotecari de referință și de legătură, specialiști pe discipline, bibliotecari cu atribuții didactice care predau alfabetizarea informațională și personalul care administrează colecții și depozite. În [[ai-education|IA în educație]] sunt numiți mult mai rar decât [[teacher-role|profesorii]] și [[administrator|administratorii]], dar dețin un rol specific și testabil. Răspunsul uman la problema credibilității pe care o creează [[generative-ai|IA generativă]], ei predau [[information-and-media-literacy|alfabetizarea informațională]] și [[evaluative-judgment|judecata evaluativă]] în loc să se limiteze la furnizarea de surse, iar instruirea în această privință depinde de ei și, în cel mai puternic caz, constituie o componentă proiectată a unui sistem de IA, nu un serviciu alături de el.

Rolul este distinct de cel al vecinilor săi. [[educational-technology-developers|Dezvoltatorii de tehnologie educațională]] construiesc sistemele de recuperare și recomandare; bibliotecarii decid la ce nu ar trebui să se aștepte ca acele sisteme să ajungă la o concluzie. [[academic-integrity|Integritatea academică]] încadrează utilizarea IA ca autorat și divulgare; încadrarea bibliotecarului — atribuire, proveniență, acces — este adiacentă, dar mai concretă.

## Alfabetizarea informațională ca instruire, nu doar ca asistență

Cea mai detaliată dovadă despre acest rol vine din [[ai-assisted-seminar-learning-information-literacy-2026|platforma de seminar cu bibliotecar integrat a lui Huang]], construită pentru echipe de cercetare în inginerie într-un cvasiexperiment cu 60 de studenți din trei programe, pe parcursul a opt săptămâni (30 pe platforma integrată, 30 în instruire bibliotecară convențională). Grupul integrat a câștigat 0.78 puncte la un instrument de alfabetizare informațională bazat pe ACRL, cu cinci puncte, față de 0.25 pentru grupul de control, cu cele mai mari câștiguri în interiorul grupului la abilități de căutare (+0.87) și evaluarea surselor (+0.83), urmate de sinteza informației (+0.73) și conștientizarea utilizării etice (+0.70). Remarcabil, doar itemii bazați pe performanță au produs efecte mari, astfel încât câștigurile nu sunt pur și simplu încredere. Ceea ce s-a predat se mapează pe munca de bibliotecă: formarea strategiei de căutare, evaluarea surselor, citarea și navigarea în depozite — cele patru categorii care au dominat ulterior jurnalele de consultații.

Literatura mai largă adaugă o întrebare despre personal și livrare. [[genai-academic-search-workshop|Raportul atelierului CHIIR 2026]] descrie [[curriculum-design|curriculumul]] de alfabetizare digitală de 15 săptămâni al unui bibliotecar, construit pe un sondaj cu 2.076 de studenți și 101 bibliotecari, și consemnează judecata prezentatorilor că atelierele de o singură sesiune lasă studenților o bază înțeleasă greșit; același raport estimează acoperirea instruirii unui bibliotecar la aproximativ 1.700 de studenți din anul întâi.

## Acolo unde IA a fost cea mai slabă, bibliotecarul a dus povara

Platforma de seminar a împărțit munca în mod deliberat: algoritmii au tratat recuperarea la scară, oamenii au tratat evaluarea în condiții de incertitudine. Jurnalele arată că munca s-a concentrat acolo unde era nevoie de judecată: sprijinul pentru evaluare și căutare a constituit cea mai mare parte a volumului de cazuri, iar 73.4% dintre solicitări au fost rezolvate în șase ore. Autorii leagă acest lucru direct de performanța modelului: [[recommender-systems-and-learning-paths|motorul de recomandare]] a atins precizia 0.68 și recall 0.61, în creștere față de o linie de bază cu cuvinte-cheie booleene (0.52 și 0.48), dar încă insuficient pentru judecăți de credibilitate privind brevete și standarde, iar tratarea interogărilor în limbaj natural a răspuns corect la 72.8% dintre interogările specifice ingineriei. Satisfacția a urmat aceeași ordine — asistența bibliotecarului cea mai mare, la 4.3 din 5.0, înaintea recomandărilor (4.1), a interogării (3.9), a seminarelor (3.8), a traseelor de învățare (3.6) și a [[knowledge-graph|grafului de cunoștințe]] (3.4) — iar interviurile au consemnat 21 din 30 de studenți care au invocat încrederea în prezența bibliotecarilor. Utilizarea a fost eterogenă — 11 din 30 s-au bazat pe IA, 8 pe bibliotecari, iar 11 le-au folosit pe amândouă.

Tensiunea taie în ambele sensuri. Cazurile pe care IA le trata cel mai prost erau întrebări de credibilitate, iar autorii platformei înșiși concluzionează că păstrarea unui expert uman în punctul de decizie privind credibilitatea este lecția practică. Dar studiul este cu un singur sit și nerandomizat, cele trei componente ale sale nu au fost niciodată izolate, iar autorii numesc rezultatele „doar preliminare”, notând că persistența după retragerea sprijinului bibliotecarului nu a fost testată. Dacă stratul uman a fost cauza câștigurilor sau plasa de siguranță din jurul unui motor de recomandare cu precizie 0.68 rămâne o întrebare deschisă.

## Co-proiectare, parteneriat și cine plătește pentru verificare

Bibliotecarii apar și ca co-proiectanți, nu ca furnizori de servicii. [[maybee-disruptive-partnerships-sap-2025|Maybee, LeGrand și Fundator]] documentează Partners for Algorithmic Literacy la Purdue — o comunitate de învățare student–cadru didactic de șase săptămâni, facilitată de bibliotecari academici, în care [[undergraduate-education|studenții de licență]] și cadrele didactice co-produc [[educational-policy-ai|politici]] de curs privind IA și [[group-work|proiecte de grup]] integrate cu IA. Autorii o încadrează ca alternativă la narațiunile deficitare despre [[ai-misuse-learning-harm|utilizarea abuzivă a IA de către studenți]], iar reflecțiile studenților din programul SPIRaL arată alfabetizarea informațională fiind reînvățată: participanții o echivalau inițial cu evaluarea surselor, apoi au trecut spre a o citi ca o practică academică stratificată, legată de [[agency|agentivitate]]. Această deplasare — de la verificarea surselor la judecarea producției de cunoaștere — este cea pe care bibliotecarul este poziționat să o producă.

Încă două fire stabilesc limitele rolului. [[pearls-epistemic-verification-2026|Cadrul PEARLS]] numește Accesul, Legitimitatea și Sursa printre cele șase dimensiuni de verificare ale sale și notează că verificarea consumă acces la baze de date, limbaj disciplinar și uneori instrumente plătite — astfel încât învățăceii cu mai puține resurse poartă o povară mai mare pentru a-și dovedi utilizarea responsabilă, iar bibliotecarii sunt numiți printre părțile pe care co-proiectarea le cere. [[aarc-ai-research-competency-2026|Cadrul AARC]] face explicit obiectivul instruirii: verifică, citează și reflectează ca angajamente recurente, evaluate prin procesul de cercetare — inclusiv prin detectarea fabricării și a biasului — și nu prin produs. Sinteza lui [[hingle-collaborative-ai-literacy-2025|Hingle și Johri]] arată că aceleași designuri pe care bibliotecile le folosesc deja se transferă: beneficiile muncii de grup pentru alfabetizarea informațională se generalizează la învățarea [[ai-literacy|alfabetizării în IA]], inclusiv cu [[agentic-ai|agenți de IA]] ca parteneri.

Rolul are și o latură de forță de muncă pe care studiile de mai sus nu o măsoară. Murph susține că răspunsul profesiei la IA generativă s-a îndreptat aproape în întregime spre studenți — sesiuni de tip one-shot despre prompturi, slide-uri despre etică pentru studenții din anul întâi la scriere — în timp ce întrebarea despre ce le fac instrumentele sarcinilor proprii ale bibliotecarului a rămas nepunctă. Această expunere se concentrează sub linia profesională: personal de sprijin căruia i s-a spus să încerce Copilot și studenți angajați de ale căror ore depinde biblioteca. Părțile meseriei care construiesc judecata sunt și cele mai ușor de predat altcuiva, un risc de [[deskilling|descalificare]] care precede orice decizie de personal. Biblioteconomia este 82.5% femei, ceea ce face din stratul pe care profesia l-a lăsat neinstruit o întrebare de distribuție, nu una de programare ([[murph-ai-labor-academic-libraries-2025|Murph, 2025]]).

## Implicații pentru IA în educație

- **Păstrați un om în punctul de decizie privind credibilitatea.** Precizia de aproximativ 0.68 a lăsat neacoperită aproximativ o treime din materialul adus la suprafață, iar evaluarea surselor a fost cel mai solicitat tip de consultație — un indiciu de proiectare pentru orice strat de căutare sau recomandare bazat pe IA.
- **Tratați alfabetizarea informațională ca instruire.** Câștigurile care s-au menținut la itemii bazați pe performanță au fost strategia de căutare și evaluarea surselor, pe care bibliotecarii cu atribuții didactice le predau deja și pe care le cere și atribuirea și verificarea rezultatului IA ([[academic-integrity|integritate academică]], [[critical-thinking|gândire critică]]).
- **Proiectați pentru trasee eterogene.** Cu grupuri aproximativ egale care preferă IA, bibliotecarii sau amândouă, direcționarea consultațiilor după disciplină și volum de muncă a absorbit 312 dintre ele, la 10.4 pe participant; o singură rută impusă va deservi insuficient unii învățăcei.
- **Faceți vizibile încrederea și sursele.** Firul despre căutarea ca învățare din atelier întreabă care procese cognitive nu ar trebui descărcate și cere interfețe care păstrează punctele de decizie — un [[scaffolding|sprijin de tip schelă]] pe care bibliotecarii îl pot specifica pornind de la standardul lor obișnuit de lucru privind vizibilitatea surselor.
- **Bugetați stratul uman, nu doar modelul.** Consultațiile au fost rezolvate în ore, la scară, pentru că personalul a fost direcționat deliberat; a presupune că învățăceii vor trata singuri judecata privind credibilitatea transferă acel cost către persoanele cel mai puțin echipate să îl plătească.

## Idei greșite frecvente

**„Bibliotecarii sunt periferici față de IA în educație.”** Ei dețin un rol specific și testabil, iar dovezile îl măsoară. Pe parcursul a **312 consultații (10.4 pe participant)**, evaluarea și calitatea surselor au reprezentat **38.5%**, formarea strategiei de căutare **29.2%**, gestionarea citărilor **18.6%** și navigarea în depozite **13.7%** — iar **73.4% au fost rezolvate în șase ore**. Acesta nu este un serviciu periferic; este funcția de alfabetizare informațională care duce povara pe care IA nu a putut-o duce.

**„Căutarea cu IA răspunde la întrebările pe care studenții le aduceau cândva unui bibliotecar.”** În studiul despre bibliotecarul integrat, **întrebările de evaluare a surselor au dominat consultațiile (38.5%) exact în cazurile în care IA era cel mai puțin sigură**. Incertitudinea instrumentului a direcționat munca spre capacitatea umană care o putea rezolva, ceea ce face din tiparul observat o diviziune a muncii, nu o învechire.

**„Alfabetizarea informațională este o sesiune unică de inițiere.”** Este instruire, nu asistență: întrebările cu care sosesc studenții sunt probleme de evaluare și strategie — este credibilă sursa aceasta, cum caut în acest domeniu — care sunt abilități ce pot fi predate, nu tranzacții de finalizat. Tratarea serviciului ca asistență transformă un curriculum într-un birou de asistență și pierde capacitatea durabilă.

**„Cine plătește pentru verificare este problema altcuiva.”** Povara consultațiilor cade pe personalul bibliotecii, iar întrebarea pe care și-o pune lucrarea este dacă a cere bibliotecilor să o ducă depășește numărul lor de angajați. Co-proiectarea și parteneriatul sunt răspunsurile pe care le recomandă literatura exact pentru că costul verificării este real și cade pe o unitate care nu l-a bugetat.
