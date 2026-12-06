---
title: "Exemple rezolvate"
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
translation_of: "concepts/worked-examples"
source_updated: "2026-11-28T16:10:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026, oatutor-open-source-adaptive-tutor-2023]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Exemplele rezolvate** — probleme integral sau parțial rezolvate pe care un învățăcel le studiază înainte de a încerca unele similare fără ajutor. Afirmația instrucțională este că novicii își consumă memoria de lucru traducând enunțul problemei într-o cale de soluționare, iar un exemplu arată acea cale, astfel încât efortul să meargă în înțelegerea ei, nu în căutarea ei. Afirmația este valabilă în principal pentru învățăceii care nu au [[prior-knowledge|cunoștințele anterioare]] relevante și în principal pentru abilități, nu pentru fapte, motiv pentru care exemplele rezolvate funcționează mai bine ca un sprijin programat decât ca un element implicit al instruirii.

## Întrebări de reflecție

- Când arătați o soluție la tablă, ce ar trebui să facă studenții în timp ce o arătați? Dacă nu puteți numi activitatea, ce învață ei?
- Exemplele rezolvate îi ajută pe novici și îi pot dăuna studenților care au deja cunoștințele anterioare. Cum ați afla din care grup face parte un anumit student înainte de a alege?
- Un exemplu rezolvat înlătură căutarea care face [[problem-solving|rezolvarea de probleme]] solicitantă. Când ajută această înlăturare și când ia ea învățarea?
- Studenților le place adesea mai mult exemplul static decât o versiune interactivă. Ce spune această preferință despre scopul în care îl folosesc?
- Dacă un [[intelligent-tutoring|tutor cu IA]] poate genera un exemplu la cerere, ce îl împiedică să devină răspunsul implicit la orice dificultate?

## Introducere

Exemplele rezolvate se află la granița dintre sprijin și instruire. În descrierea clasică, o soluție este descompusă în pași, iar un învățăcel studiază pașii, cu scopul de a induce regula care îi leagă. Alternativa este practica fără îndrumare, în care învățăcelul caută metoda — productivă pentru unele sarcini și frustrantă pentru altele.

Distincția contează mai mult în predarea asistată de IA decât conta în manuale, deoarece un tutor poate produce un exemplu pentru orice problemă, în orice moment. Această disponibilitate transformă un sprijin proiectat într-unul ambiental, iar diferența dintre cele două este locul unde se decid rezultatele învățării.

## De ce funcționează și pentru cine

Mecanismul ține de atenție. Când un învățăcel nu are cunoștințe anterioare relevante, un enunț de problemă împreună cu o pagină goală consumă atenția asupra selecției procedurii și rămâne puțin pentru înțelegerea structurii. Un exemplu furnizează structura, astfel încât aceeași atenție poate merge în motivul pentru care fiecare pas urmează celui precedent.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Experimentele lui Yusuf cu sprijin din GenAI]] arată limita în mod clar. Sprijinul a redus încărcarea extrane dăunătoare și a crescut cel mai mult performanța fără sprijin la învățăceii cu expertiză scăzută, iar îndrumarea detaliată i-a ajutat. La învățăceii cu expertiză mai mare, aceeași îndrumare amplă a crescut încărcarea extrane și a scăzut scorurile, pentru că îndrumarea devenise material de procesat, în loc de structură de împrumutat. Acesta este efectul de inversare a expertizei și este cel mai important avertisment pentru oricine este tentat să standardizeze exemplele la nivelul unei promoții.

[[naim-bypass-offload-scaffold-llm-learning-2026|Un studiu al căilor de ocolire, descărcare și sprijin cu LLM-uri]] localizează aceeași moderare în cunoștințele anterioare: același sprijin care îi servește unui student drept [[scaffolding|schelă]] îl ocolește pe altul. [[llm-adaptive-programming-error-explanations-2026|Lucrările despre explicațiile adaptive ale erorilor în programare]] fac consecința de design explicită, tratând inversarea expertizei ca motiv pentru a adapta cantitatea de îndrumare, în loc de a alege un nivel dinainte.

## Rezervele care decid dacă un exemplu ajută

**Ce natură are cunoașterea decide raportul.** [[rachatasumrit-example-problem-ratio-2026|Un experiment care a manipulat amestecul de exemple și probleme]] a constatat că optimul depinde de conținut: studierea exemplelor a sprijinit învățarea unei abilități generalizabile, în timp ce testarea prin practică a sprijinit învățarea unor fapte exacte, fără un raport unic exemplu-problemă care să le convină ambelor. Un curs care se fixează pe un singur program optimizează pentru un tip de cunoaștere și îl neglijează pe celălalt.

**Formatul de livrare cumpără [[usability-research|utilizabilitate]], nu învățare.** [[hahn-ai-worked-examples-physics-undergraduate-2026|O comparație între un exemplu rezolvat static, un exemplu rezolvat scris de IA și un exemplu inteligent conversațional]] a constatat că toate condițiile s-au îmbunătățit, fără nicio diferență fiabilă între ele în privința învățării. La o evaluare de urmărire după patru săptămâni, condiția statică a mers mai bine decât condiția cu scenariu, iar studenții care au avut liberă alegere au folosit covârșitor materialul static. Versiunea conversațională a obținut scoruri mai mari la utilizabilitate. Un înveliș de IA trebuie deci să se justifice prin implicare sau disponibilitate, nu prin învățare.

**Exemplele pot înlătura efortul care produce înțelegere.** Exemplele rezolvate aparțin aceleiași familii ca [[desirable-difficulties|dificultățile dezirabile]], dar indică în direcția opusă: înlătură deliberat o dificultate. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Lucrările despre sprijinul perceptiv în matematică]] arată tensiunea în practică, acolo unde sprijinul care face o problemă lizibilă o poate face totodată prea ușor de gândit. Întrebarea nu este dacă să oferim sprijin, ci ce procesare lasă sprijinul în sarcina studentului.

**Programarea adaptivă depășește o dietă fixă.** [[adaptive-scaffolding-cognitive-engagement-its|Un studiu de tutorat inteligent care compară politici adaptive]] a constatat că ambele politici adaptive au depășit instruirea ne[[adaptive-learning|adaptivă]], iar politica de [[reinforcement-learning|învățare prin întărire]] a ales exemple ghidate pentru majoritatea sarcinilor sale, depășind totuși o secvență fixă. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] ajunge la aceeași concluzie din partea [[help-seeking|căutării de ajutor]]: sincronizarea adaptivă care se declanșează doar la întrebări vagi evită să devină problema inversării expertizei. [[oatutor-open-source-adaptive-tutor-2023|OATutor]] arată același principiu într-un tutor [[open-source|cu sursă deschisă]], unde practica ghidată de exemple este secvențiată, în loc să fie oferită pretutindeni.

**Un exemplu rezolvat nu înlocuiește feedbackul asupra propriei încercări a cursantului.** Literatura despre exemple privește achiziția inițială. Odată ce un student produce o lucrare, întrebarea se mută spre ce spune [[feedback|feedbackul]] despre încercarea sa, iar un exemplu de soluție corectă răspunde la o altă întrebare.

## Folosirea exemplelor cu IA, fără suprapunere de sprijin

Riscul practic într-un curs asistat de IA este ca exemplul să devină primul răspuns la orice dificultate. [[ai-particle-physics-education-redesign-2026|O reproiectare a unui curs de fizica particulelor]] a integrat exemplele într-o secvență de pregătire a cunoștințelor prerechizite, exemple rezolvate, feedback și consolidare, care este tiparul pe care dovezile îl susțin: exemplele plasate înaintea practicii, retrase pe măsură ce competența crește.

Din studiile de mai sus decurg două reguli de design. În primul rând, leagă exemplul de cunoașterea care se învață — exemple pentru abilități, practică și reactualizare pentru fapte. În al doilea rând, fă retragerea o regulă vizibilă, nu o judecată de la caz la caz, astfel încât un student care nu mai are nevoie de exemplu să nu îl primească în continuare.

Regula mai dificilă privește sincronizarea. Un student care nu a încercat încă nu știe ce să caute într-un exemplu, iar unul care s-a zbătut productiv este pregătit să vadă structura. Plasarea exemplului după o încercare — chiar și una nereușită — păstrează [[productive-failure|efortul productiv]] pe care exemplul este menit să îl informeze.

Accesul la un rezolvitor generativ este o problemă de design diferită de prezentarea unui exemplu static. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González și Dans Álvarez de Sotomayor (2026)]] propun *latența cognitivă productivă*: intervalul reglementat în care o operație valoroasă formativ trebuie să fie încă executată de cursant înainte ca sistemul să o rezolve. Paradoxul pe care îl numesc este aceeași asimetrie care guvernează folosirea exemplelor: învățăceii cu mai multe cunoștințe pot evalua mai bine sprijinul, astfel încât accesul nereglementat lărgește decalajul pe care ar trebui să îl închidă. Regula lor este că intervalul este proiectat, nu lăsat la o întârziere fixă.

## Îndrumare practică

- **Plasați exemplele înaintea practicii, nu în locul ei.** Studiați un caz rezolvat, apoi încercați unul similar fără ajutor, apoi comparați. Comparația este locul unde se consolidează învățarea.
- **Potriviți exemplul cu cunoștințele anterioare.** Studenții cu pregătirea relevantă câștigă mai puțin și pot pierde teren; lăsați-i să încerce mai întâi și să consulte exemplul ca referință.
- **Folosiți exemple pentru proceduri, practică pentru fapte.** Un raport unic exemplu-problemă pe parcursul unui curs va fi greșit pentru jumătate din conținutul său.
- **Nu vă așteptați ca un exemplu livrat de IA să predea mai mult.** Poate fi mai utilizabil și mai disponibil; dovezile privind învățarea nu arată că depășește un exemplu static bine construit.
- **Păstrați efortul înaintea demonstrației.** Un exemplu oferit înainte de orice încercare înlătură căutarea care face semnificativă explicația ulterioară.

## Idei greșite frecvente

- **„Mai multe exemple rezolvate înseamnă mai mult sprijin.”** Dincolo de punctul în care învățăcelul are structura, un exemplu adaugă material de procesat, în loc de structură de împrumutat, iar studenții cu expertiză mai mare se descurcă mai slab cu el.
- **„Un exemplu conversațional trebuie să predea mai mult decât unul tipărit.”** Utilizabilitatea și preferința s-au mișcat în comparație; învățarea nu, iar studenții au ales versiunea statică atunci când au avut de ales.
- **„Exemplele rezolvate și efortul productiv sunt opuse, deci alegeți unul.”** Ele sunt secvențiate: efortul face exemplul lizibil, iar exemplul face următorul efort productiv.
- **„Exemplele sunt o opțiune implicită sigură, pentru că nu pot dăuna nimănui.”** Pot dăuna, la învățăceii care au deja cunoștințele, și pot înlocui în tăcere [[retrieval-spacing-interleaving|practica de reactualizare]] de care au nevoie faptele.
