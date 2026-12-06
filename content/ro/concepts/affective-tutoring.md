---
title: Tutoratul afectiv
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/affective-tutoring"
source_updated: "2026-11-17T11:05:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-literacy]
pedagogy: [scaffolding]
technology: [adaptive-learning, affective-computing, generative-ai, intelligent-tutoring, llm]
audience: [learners]
level: [k 12, higher ed]
confidence: medium
connected_concepts: [llm-training-and-fine-tuning, intelligent-tutoring, personalized-learning, adaptive-learning, student-modeling, metacognition, self-regulated-learning, collaborative-learning, human-in-the-loop-ai, knowledge-tracing, socratic-method]
connected_articles: [ecnuclaw-k12-personalized-companion, epistemic-emotions-collaborative-problem-solving, kar-mathbuddy-affective-math-tutoring-2025, shastry-gray-empathy-offloading-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> Integrarea conștientizării emoționale în sistemele de [[intelligent-tutoring|tutorat cu IA]] poate produce câștiguri [[pedagogy|pedagogice]] măsurabile, dar aceeași sofisticare [[affective-computing|afectivă]] riscă să amplifice prejudiciile dacă agentivitatea învățăcelului este erodată de o automatizare care pare empatică.([[kar-mathbuddy-affective-math-tutoring-2025|Kar et al. (2025)]])([[favero-critical-ai-tutors-empower-enslave-2025|Favero et al., 2025]])

## Întrebări de reflecție

- Un tutor afectiv care îți simte și îți răspunde la emoții poate îmbunătăți rezultatele — un studiu a obținut o rată de câștig cu +23 de puncte față de un tutor neafectiv. Dar ce ar putea costa această receptivitate emoțională din agentivitatea învățăcelului însuși?
- Empatia unui tutor poate părea susținătoare, dar poate crea și dependență parasocială sau poate masca o dezangajare [[metacognition|metacognitivă]]. Cum poți spune dacă faptul că te simți înțeles de o mașină te ajută să înveți sau te face dependent de ea?
- Un tutorat prea susținător poate suprima frustrarea care alimentează [[desirable-difficulties|efortul productiv]]. Când ajută confortul emoțional învățarea și când o scurtează?
- Monitorizarea facială semnalează atenția, dar ridică probleme reale de confidențialitate. Ce ai vrea să știi înainte ca un tutor să îți urmărească expresiile faciale în timp ce înveți?
- Principiile de proiectare sugerează că datele afective ar trebui să informeze, nu să înlocuiască autonomia învățăcelului — ar trebui să controlezi ce dezvălui și să știi când îți sunt inferate emoțiile. Cum te-ai simți dacă un tutor și-ar schimba în liniște strategia pe baza stării tale detectate?
- Studenții pot atribui sprijinul emoțional al unui tutor de IA unei relații autentice, întărind dependența de el. Care este diferența dintre un tutor căruia îi pasă cu adevărat și unul proiectat să pară că îi pasă?

## Introducere

Tutoratul afectiv este jumătatea pedagogică a [[affective-computing|informaticii afective]]: odată ce un sistem are o oarecare citire a stării emoționale a unui învățăcel, ce ar trebui să facă cu acea citire? Întrebarea de proiectare nu este cum să detectezi frustrarea, ci ce să schimbi odată ce crezi că ai detectat-o — ritmul, nivelul indiciului, tonul feedbackului sau dacă te oprești și abordezi emoția însăși. Stratul de decizie este subiectul: strategiile pe care tutorii le aplică afectului, dovezile că acestea ajută și motivele pentru care pot avea efecte contrare. Nu este vorba despre empatia învățăcelului însuși, care este un rezultat diferit, cu o bază de dovezi diferită ([[empathy|empatie]]), nici despre modul în care este sesizat afectul ([[sensor-and-gaze-analytics|analitica senzorilor și a privirii]]).

Exemplul cel mai clar dezvoltat este MathBuddy, care modelează afectul studentului din două modalități:

- **Text conversațional** — indicii semantice pentru frustrare, confuzie, încredere
- **Expresii faciale** — captare video în timp real a stării emoționale

Emoțiile sunt agregate din ambele modalități și mapate pe strategii pedagogice relevante înainte de a [[prompt-engineering|construi promptul]] pentru tutorul [[llm|LLM]], producând răspunsuri conștiente de emoție.

**Rezultate:**
- Îmbunătățire a **ratei de câștig cu +23 de puncte** față de linia de bază neafectivă
- Câștig de **+3 puncte la scorul DAMR** la nivel general
- Evaluat pe **opt dimensiuni pedagogice**, plus studii cu utilizatori

Autorii citesc câștigul ca pe un sprijin pentru o ipoteză de lungă durată din psihologia educației: starea emoțională modelează învățarea, iar luarea ei în considerare îmbunătățește rezultatele tutoratului.

MathBuddy este un singur sistem, nu definiția abordării, iar secțiunile de mai jos generalizează pornind de la el. Pentru ce pot și ce nu pot măsura semnalele subiacente, vezi [[sensor-and-gaze-analytics|analitica senzorilor și a privirii]].

## Riscul: empatia ca capcană

Favero et al. (2025) avertizează că [[student-engagement|implicarea]] emoțională cu tutorii de IA comportă riscuri subestimate:

| Beneficiu al tutoratului afectiv | Riscul corespunzător |
|---|---|
| Răspunsurile conștiente de emoție par susținătoare | Studenții pot dezvolta **dependențe parasociale** față de tutor |
| Empatia reduce [[anxiety-and-stress|anxietatea]] | [[anxiety-and-stress|Anxietatea]] redusă poate masca **dezangajarea metacognitivă** |
| Calibrarea afectivă personalizează ritmul | [[personalized-learning|Personalizarea]] profundă poate **reduce transferul** către contexte neadaptive |
| Monitorizarea facială semnalează atenția | Captarea video continuă ridică **probleme de confidențialitate** |

Autorii susțin că riscurile emoționale fac parte dintr-un tipar mai larg de **eroziune a [[self-efficacy|autoeficacității]], a [[agency|agentivității]] și a [[well-being|stării de bine]]** atunci când folosirea IA nu este verificată.

**Riscul cade și asupra oamenilor care nu deschid niciodată tutorul.** [[shastry-gray-empathy-offloading-2026|Shastry și Gray (2026)]] au constatat că disponibilitatea de a oferi personal sprijin emoțional scade pe măsură ce crezi că un sistem îl poate oferi, iar această convingere a fost cauzală în al doilea experiment al lor: citirea unei știri obișnuite despre IA empatică a fost suficientă pentru a crește externalizarea, în întregime prin capacitatea percepută. Al patrulea studiu al lor adaugă un cost social pe care cadrul individual îl ratează. Când li s-a spus că un student a apelat la un [[conversational-ai|chatbot]] pentru sprijin, participanții au declarat că ar externaliza mai puțin decât dacă studentul ar fi apelat la un prieten. Apoi au scris mai puține cuvinte de empatie și mai multe cuvinte de indiferență despre acel student și l-au evaluat ca mai străin și mai disperat. Oferta [[social-emotional-learning|socio-emoțională]] se poate deci subția în jurul tutorului chiar și atunci când nimeni dintre cei care îl folosesc nu raportează o schimbare.

## Principii de proiectare

1. **Datele afective ar trebui să informeze, nu să înlocuiască autonomia învățăcelului** — Tutorul își adaptează strategia; studentul păstrează controlul asupra dezvăluirii
2. **Transparență privind detectarea afectului** — Studenții ar trebui să știe când și cum le sunt inferate emoțiile
3. **Afectul ca un semnal printre multe altele** — Combină-l cu starea cognitivă (de exemplu, [[huang-interpretable-knowledge-tracing-2026|Huang et al. (2026)]]) și cu implicarea comportamentală
4. **Confidențialitate implicită pentru senzorii [[multimodal|multimodali]]** — Datele faciale/video necesită protecții mai puternice decât inferența exclusiv textuală
5. **Declanșează pe traiectorii, nu pe estimări punctuale** — Afectul ordonat arată persistență pe rază scurtă și tranziții direcționale, iar raportările prinse de sondaj (buclele personale în jurul curiozității și confuziei) sunt o măsurătoare diferită de cele prinse de sine (frustrare, surpriză, conflict), așa că intervențiile ar trebui să se bazeze pe succesiune, nu pe frecvențe sumare ([[epistemic-emotions-collaborative-problem-solving|Anindho et al. (2026)]]).

O limită a inferenței afectului din dialog: [[ecnuclaw-k12-personalized-companion|Zhou, Li și Zhang (2026)]] actualizează la fiecare replică un profil al învățăcelului cu cinci dimensiuni — inclusiv o dimensiune emoțională —, dar extrag semnalele cu dicționare de cuvinte-cheie, așa că un student care își exprimă frustrarea fără cuvintele-cheie predefinite nu este profilat, iar acuratețea profilului nu a fost validată față de judecata experților.

## Relația cu siguranța mai largă

Tutoratul afectiv se intersectează cu [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] pe dimensiunea prejudiciului [[motivation|motivațional]]-afectiv. Un tutor afectiv „prea susținător” poate suprima frustrarea care alimentează efortul productiv și [[self-regulated-learning|autoreglarea]]. Vezi și [[llm-fallacy-misattribution|Kim et al. (2026)]] — studenții pot atribui sprijinul emoțional unei relații autentice, întărind dependența.

## Implicații pentru practică
**Pentru instructori**

- Tratează empatia ca pe un mecanism de livrare, nu ca pe o dovadă a învățării. Asociază orice instrument conștient de afect cu o verificare cognitivă pe care o poți vedea, cum ar fi produsele muncii sau rezultatul [[knowledge-tracing|urmăririi cunoașterii]], și nu lăsa experiența trăită a unui student să țină loc de dovadă diagnostică.
- Dezvăluie explicit inferența. Studenții ar trebui să știe că li se estimează o stare emoțională, din ce date de intrare, și să poată refuza camera fără a pierde accesul la tutorat.
- Urmărește studentul care spune că instrumentul „îl înțelege” și a cărui muncă independentă nu progresează. Această combinație este semnătura parasocială, nu o poveste de succes.

**Pentru dezvoltatori**

- Fă din afect un semnal printre altele. Combinarea lui cu starea cognitivă și cu implicarea comportamentală împiedică sistemul să reoptimizeze o lecție în jurul unei expresii citite greșit.
- Declanșează intervenții pe traiectorii, nu pe estimări punctuale, bazându-te pe succesiunea stărilor, deoarece persistența și tranzițiile direcționale sunt partea informativă.
- Aplică implicit o gestionare protectivă a senzorilor și tratează intrarea facială sau video ca pe un nivel strict superior celui al inferenței textuale, care necesită propria justificare și propriul consimțământ.
- Nu livra un strat afectiv bazat pe dicționar de cuvinte-cheie ca și cum ar fi detectare. Dacă nu poți valida clasificatorul față de judecata experților, expune-l ca pe un indicator grosier, în loc să etichetezi un student drept „frustrat”.

**Pentru cercetători**

- Raportează linia de bază față de care este măsurată rata de câștig și afirmă clar că este o judecată comparativă. Apoi măsoară ceea ce are nevoie efectiv domeniul: transferul către contexte neadaptive, retenția după retragerea tutorului și dacă câștigurile se mențin când canalul emoțional este oprit.
- Validează profilele afective față de judecata experților înainte de a le folosi ca variabile independente.

## Idei greșite frecvente

**„Rata de câștig de +23 de puncte arată că tutorii afectivi predau mai bine.”** Arată ceva mai îngust. Comparația este o rată de câștig față de o linie de bază neafectivă, pentru un singur sistem, MathBuddy, punctat pe opt dimensiuni pedagogice și studii cu utilizatori; o rată de câștig este un rezultat de preferință, nu o măsură a învățării durabile într-un curs real. Afirmația onestă este că selecția strategiilor conștiente de afect a depășit selecția oarbă la afect în privința calității judecate a răspunsului, ceea ce este un rezultat puternic despre interacțiune și unul slab despre [[learning-gains|câștigurile de învățare]].

**„Dacă tutorul pare empatic, studentul este ajutat.”** A te simți înțeles și a fi învățat sunt separabile, iar în golul dintre ele se află prejudiciul. [[favero-critical-ai-tutors-empower-enslave-2025|Favero et al.]] identifică dependența parasocială drept eșecul caracteristic: un student poate forma o relație cu un sistem proiectat să pară grijuliu în timp ce implicarea lui [[metacognition|metacognitivă]] scade în liniște, iar empatia însăși face dezangajarea mai greu de observat. Literatura despre [[llm-fallacy-misattribution|atribuirea greșită]] este cealaltă muchie a aceluiași cuțit, unde studenții credită sistemul cu o relație autentică.

**„Mai mult sprijin emoțional este întotdeauna mai sigur decât mai puțin.”** Dincolo de un anumit punct, sprijinul devine interferență. Un tutor care înlătură în mod fiabil frustrarea poate suprima [[desirable-difficulties|efortul productiv]] de care depinde [[self-regulated-learning|autoreglarea]], motiv pentru care [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] tratează prejudiciul motivațional-afectiv ca pe o dimensiune distinctă a siguranței, nu ca pe absența unui beneficiu.

**„Un tutor care detectează emoția dintr-o față cunoaște starea studentului.”** Afectul este inferat, nu observat, iar inferența este cea mai slabă exact acolo unde mizele sunt cele mai mari. [[ecnuclaw-k12-personalized-companion|Zhou, Li și Zhang (2026)]] mențin o dimensiune emoțională într-un profil cu cinci dimensiuni, dar o populează cu dicționare de cuvinte-cheie, așa că un student care își exprimă frustrarea în cuvinte pe care dicționarul nu le conține pur și simplu nu este profilat, iar profilul nu a fost validat față de judecata experților. Captarea facială adaugă un flux video continuu și o expunere la confidențialitate pe care inferența textuală nu o are.

**„Măsurătorile emoțiilor luate în momente diferite sunt interschimbabile.”** [[epistemic-emotions-collaborative-problem-solving|Anindho et al. (2026)]] constată că afectul ordonat arată persistență pe rază scurtă și tranziții direcționale și că raportările prinse de sondaj, buclele personale în jurul curiozității și confuziei, sunt o măsurătoare diferită de cele prinse de sine, precum frustrarea și surpriza. Mediarea celor două într-o frecvență sumară aruncă succesiunea care poartă semnalul.
