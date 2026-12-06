---
title: Metafore și analogii
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/metaphors-and-analogies"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-literacy, critical-thinking, misconceptions]
pedagogy: [student-engagement]
technology: [generative-ai]
audience: [instructors, learners, researchers]
level: [higher ed]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, misconceptions, student-ai-interaction, pedagogical-agent, learning-design, educational-development, engineering-education, cs-education, cognitive-offloading, trust-calibration, equity-in-ai-education, teacher-role, explainable-ai, student-engagement, higher-ed]
connected_articles: [roe-perkins-furze-metaphors-critical-ai-literacy-2025, student-reception-genai-analogies-computing-2026, fear-awe-genai-metaphor-workshops-2025, engineering-faculty-metaphors-ai-understanding-2026, genai-professionalization-metaphors-2026, thermomix-genai-education-analogy-2026, anvil-ai-educational-animations, ai-engineering-education-balancing-act, code-anchor-multi-view-visualization, stillman-dear-gemini-pairr-critical-ai-literacies-2026, daoism-ai-education-philosophy-2026, rodak-hire-ai-future-focused-literacy-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Sinteză**: Metaforele și analogiile îndeplinesc două funcții în educația cu IA. Sunt dispozitive de construire a sensului prin care educatorii și studenții decid ce *este* IA (un instrument, un asistent, o cutie neagră, un oracol) și sunt dispozitive instrucționale care proiectează un domeniu-sursă familiar pe un concept-țintă nefamiliar. Cercetarea arată că aceste două funcții sunt conectate: metaforele pe care le au oamenii modelează ce așteaptă de la IA, ce caracteristici observă și dacă au încredere în ea sau se tem de ea. Aceeași logică a mapării structurale explică de ce o analogie poate face o idee tehnică memorabilă în timp ce o prezintă în mod subtil distorsionat. O analogie defectuoasă generată de GenAI poate fi mai utilă decât una lustruită atunci când studenții cunosc suficient de bine domeniul-sursă pentru a audita maparea și a o repara. Lecția practică este să alegi metafore pentru caracteristica predată, să verifici potrivirea structurală și accesibilitatea culturală și să tratezi comparația ca pe un obiect al criticii, nu ca pe o explicație finalizată. Dovezile sunt în mare parte [[qualitative-research|calitative]], conceptuale și la scară mică; domeniul are puține dovezi cauzale că predarea bazată pe metafore îmbunătățește învățarea.

## Întrebări de reflecție

- Ce metaforă folosești pentru [[generative-ai|IA generativă]] atunci când nu ești atent și ce face acea metaforă ușor de văzut sau ușor de ignorat?
- Când ajută o analogie familiară un student să înțeleagă un concept tehnic și când instalează o [[misconceptions|idee greșită]] pe care instruirea ulterioară trebuie să o desfacă?
- Ale cui domenii-sursă contează drept familiare? Dacă o analogie se bazează pe sport, jocuri video sau un aparat de bucătărie, cine este inclus și cine este lăsat pe dinafară?
- Ar trebui un [[intelligent-tutoring|tutor IA]] să genereze analogii pentru studenți sau să le dea studenților analogii de criticat? Ce se schimbă când analogia este personalizată pe interesele declarate ale unui student?
- O analogie memorabilă nu este neapărat una corectă. Ce le-ai cere studenților să facă pentru a arăta că pot face diferența?
- Ce dovezi te-ar convinge că o lecție bazată pe metafore a îmbunătățit alfabetizarea în IA, și nu doar că a făcut lecția mai atractivă?

## Introducere

O metaforă spune că un lucru este altul: IA este o cutie neagră, un ajutor, o oglindă, o hartă. O analogie face de obicei comparația mai explicită: o listă înlănțuită funcționează ca un lanț, recursivitatea funcționează ca un set de cutii imbricate sau folosirea IA este ca gătitul cu un Thermomix. Cele două se suprapun în practică. Ambele cer unui învățăcel să transporte relații dintr-un domeniu-sursă familiar într-un domeniu-țintă mai puțin familiar, iar ambele devin înșelătoare când maparea este extinsă dincolo de relațiile pe care le păstrează efectiv.

Asta le face mai mult decât o decorațiune retorică. Cercetarea metaforei conceptuale tratează metafora ca pe o structură a gândirii, nu doar a limbajului: comparațiile disponibile pentru oameni modelează care aspecte ale unui sistem li se par proeminente și care explicații li se par naturale. În educația cu IA, miza este practică. Un student care încadrează un [[llm|LLM]] ca motor de căutare poate aștepta de la el să recupereze fapte stocate și poate nu va căuta fapte fabricate. Un membru al corpului didactic care îl încadrează ca pe un student avansat poate aștepta judecată și expertiză de domeniu pe care modelul nu le are. O discuție de politică încadrată în jurul unui „dezastru natural” sau al unui „concurent” susține răspunsuri diferite de una încadrată în jurul unui „calculator pentru cuvinte”.

Ambele laturi ale acestui dublu rol contează: metafora ca fereastră către modul în care educatorii și studenții înțeleg IA și analogia ca tehnică de predare în alfabetizarea în IA și în explicațiile generate de IA. Lucrările relevante acoperă conceptualizările corpului didactic și ale studenților, atelierele de metafore din sala de clasă, analogiile generate de GenAI, [[learning-design|proiectarea instrucțională]] bazată pe analogii și alfabetizarea critică în IA. „Metaforă” și „analogie” nu sunt sinonime exacte, dar rămân împreună pentru că problemele de proiectare sunt comune: alegerea sursei, potrivirea structurală, accesul cultural și critica.

## De ce contează metaforele și analogiile

Punctul de plecare teoretic este Teoria metaforei conceptuale, asociată cu Lakoff și Johnson. Afirmația sa centrală este că oamenii înțeleg domeniile abstracte prin mapări din domenii mai concrete și că aceste mapări pot deveni atât de familiare încât nu mai par comparații. „Călătoria vieții” nu este doar un mod de a vorbi; ea poartă asumpții despre direcție, progres, obstacole și destinații. La fel stau lucrurile cu „asistentul IA” sau cu „cutia neagră IA”.

Pentru educație, consecința utilă este că metafora poate face muncă conceptuală înainte ca un [[teacher-role|profesor]] să ofere o definiție. Le dă învățăceilor un loc de unde să privească. Poate purta și o întreagă teorie a agentivității: un „asistent” implică un utilizator care controlează, în timp ce un „agent” implică inițiativă, iar o „cutie neagră” implică faptul că explicația este imposibilă sau inutilă. Acestea nu sunt descrieri neutre. Ele distribuie responsabilitatea și stabilesc așteptări privind încrederea.

Analogiile adaugă un al doilea strat: corespondența structurală. O analogie instrucțională bună păstrează relațiile care contează pentru conceptul-țintă, nu doar asemănarea de suprafață. Un lanț poate ilustra o listă înlănțuită pentru că ambele implică noduri conectate în succesiune. Un set de cutii imbricate poate ilustra recursivitatea pentru că fiecare nivel conține o versiune mai mică a aceleiași structuri. Comparația este întotdeauna parțială. Întrebarea [[pedagogy|pedagogică]] este dacă relațiile păstrate sunt cele de care are nevoie învățăcelul și dacă învățăcelul poate vedea unde se oprește maparea.

Această întrebare separă munca cu metafore de [[explainable-ai|IA explicabilă]]. IA explicabilă întreabă cum pot fi făcute deciziile unui sistem inteligibile pentru părțile interesate. O analogie pedagogică întreabă cum poate un învățăcel să construiască un model mental utilizabil al unui proces. O explicație a motivului pentru care un model a semnalat un student nu este același lucru cu o analogie pentru modul în care un model generează text, iar niciuna nu o înlocuiește pe cealaltă.

## Cum descriu educatorii și studenții IA

Mai multe studii oferă acum ferestre către metaforele pe care oamenii le folosesc efectiv. Ele nu converg către o singură imagine, iar aceasta face parte din idee.

[[fear-awe-genai-metaphor-workshops-2025|Vallis, Wilson și Casey (2025)]] au organizat ateliere de analiză a metaforelor cu studenți, cadre universitare și personal de sprijin educațional. Metaforele participanților s-au grupat în patru categorii largi: *Funcții* (comparații de tip instrument, precum un briceag elvețian), *Roluri* (relații asemănătoare celor umane, precum ajutor, coleg de studiu sau prieten-dușman), *Calități* (comparații despre nesiguranță sau incognoscibilitate, precum o cutie neagră sau o pantă alunecoasă) și *Agentivitate* (comparații autonome sau amenințătoare, precum un concurent sau un robot sinistru). Două tensiuni au străbătut ansamblul: agentivitatea umană față de cea a mașinii și cunoscutul față de incognoscibil. Atelierul nu a rezolvat aceste tensiuni. Le-a făcut disponibile pentru discuție, ceea ce poate face în mod realist o intervenție bazată pe metafore.

[[engineering-faculty-metaphors-ai-understanding-2026|Gerhardt și colegii (2026)]] au intervievat 57 de instructori de inginerie din diverse discipline și universități și au analizat analogiile pe care le-au oferit spontan. Instructorii au încadrat în mare parte IA generativă fie ca o ființă socială sau un agent asemănător omului (un asistent, un doctorand), fie ca un obiect tehnic (un motor de căutare, un instrument). Puțini au încadrat-o ca forță de mediu sau sistemică. Autorii organizează răspunsurile pe cinci dimensiuni: ontologie, epistemologie, operare, relație și putere sau capacitate. Îngrijorarea lor nu este că instructorii folosesc metafore, ci că colegii din aceeași catedră pot avea metafore incompatibile în timp ce presupun că împărtășesc un limbaj. Asta face din elicitarea metaforelor un diagnostic de dezvoltare a corpului didactic, nu doar o tehnică de sală de clasă.

Studenții arată o gamă similară. [[genai-professionalization-metaphors-2026|Bohmer și colegii (2026)]] au constatat că studenții conceptualizează GenAI ca actor social, tehnică, material de învățare sau structură, cu cadre socio-emoționale și tehnice deopotrivă de proeminente. [[ai-engineering-education-balancing-act|Kudina (2026)]] descrie cadrele dominante ale studenților de inginerie ca „oracol” și „tutor” al LLM, ambele atribuind autoritate și [[personalized-learning|personalizare]] dincolo de ce oferă în mod fiabil instrumentul. [[stillman-dear-gemini-pairr-critical-ai-literacies-2026|Stillman și colegii (2026)]] tratează „automatul de feedback” al unui student ca pe un artefact de alfabetizare mai util decât vocabularul lustruit al tutorului, pentru că face tranzacția vizibilă: introduci munca, primești rezultatul, fără relație și fără agentivitate.

Constatarea transversală este că metafora este un diagnostic al așteptării. Un student care numește un LLM „oracol” nu folosește doar un cuvânt pitoresc. Eticheta prezice ce va face studentul când modelul greșește și ce va crede despre verificare. Un membru al corpului didactic care îl numește motor de căutare nu este doar imprecis. Eticheta prezice ce le va cere studenților să facă cu el. De aceea programele de [[educational-development|dezvoltare educațională]] pot folosi elicitarea metaforelor înainte de reproiectarea politicii sau a evaluării și de aceea [[engineering-education|educația inginerească]] și [[cs-education|educația în informatică]] au nevoie de conversații [[discipline-specific-aied|specifice disciplinei]], nu de o singură definiție la nivel instituțional.

[[rodak-hire-ai-future-focused-literacy-2026|Rodak (2026)]] a împins metafora asistentului în programa cursului: 72 de [[undergraduate-education|studenți de licență]] au angajat un asistent cu nume, i-au scris fișa postului și sfera de lucru. Încadrarea a schimbat întrebarea pe care o puneau studenții, de la dacă utilizarea IA este permisă la dacă o sarcină intră în sfera postului pe care îl definiseră. Lista de atribuții a fiecărui student excludea copierea nedeclarată și rezolvarea temelor, în timp ce 81% au angajat asistentul pentru întrebări de practică și corectură.

O ramură [[philosophy-of-ai-in-education|filosofică]] împinge metafora în altă direcție: [[daoism-ai-education-philosophy-2026|Xie (2026)]] propune „Zhenren” ca anti-ideal față de învățăcelul gestionat de algoritm, tratând imaginea ca pe un mod de a argumenta despre scopurile educației, nu de a explica un proces tehnic.

## Analogiile ca tehnică de predare

Cele mai puternice dovezi din sala de clasă provin din utilizarea analogiilor în educația în calculatoare. [[student-reception-genai-analogies-computing-2026|Bernstein și Sibia (2026)]] le-au dat studenților de licență analogii generate de GenAI pentru liste înlănțuite și recursivitate, apoi le-au cerut să adnoteze și să discute rezultatele. Studenții nu au judecat analogiile ca fiind global bune sau rele. Au separat acuratețea structurală, claritatea, caracterul adecvat și încrederea și au numit defectări specifice: un traseu circular descrie o listă circulară, nu una simplu înlănțuită; un schimb de badminton nu are un input care se micșorează garantat pentru recursivitate; o referință bazată pe interese poate presupune cunoștințe pe care studentul nu le are.

Contribuția lucrării este ideea de **auditare bidirecțională a analogiei**. Cunoștințele despre conceptul-țintă îi spun studentului ce relații trebuie să păstreze o analogie. Cunoștințele despre domeniul-sursă îi spun dacă sursa are efectiv acele relații. Cei mai ascuțiți auditori nu au fost întotdeauna studenții ale căror interese se potriveau cu analogia. Au fost studenții care cunoșteau domeniul-sursă suficient de bine pentru a-l inspecta. Aceasta are o implicație de proiectare: o sursă familiară poate transforma un student din destinatar în auditor expert. Autorii recomandă să atribui analogii defectuoase ca obiecte de inspectat și reparat, în loc să le filtreze. Analogia defectuoasă devine o [[desirable-difficulties|dificultate productivă]].

Această constatare complică presupunerea obișnuită că explicațiile generate de IA ar trebui să fie lustruite înainte ca studenții să le vadă. O analogie curată poate codifica în continuare o mapare greșită, iar una defectuoasă poate fi mai instructivă dacă sarcina este critica. Condiția importantă este ca studenții să aibă suficiente cunoștințe despre țintă pentru a ști ce trebuie să păstreze analogia și suficiente cunoștințe despre sursă pentru a verifica dacă le păstrează. Fără oricare dintre ele, analogia poate fi memorabilă din motivul greșit.

O intervenție EAP de trei săptămâni pune această poziție de auditare într-o secvență de revizuire. Studenții au scris o metaforă pentru recursivitate destinată unui nespecialist, au revizuit-o din trei unghiuri (testarea limitelor, potrivirea structurală, potrivirea cu publicul) și apoi au scris o metaforă nouă la post-test; un grup a făcut revizuirea într-o platformă de dialog cu IA cu [[peer-assessment|feedback de la colegi]], celălalt independent ([[xing-ai-recursion-explanatory-competence-2026|Xing et al., 2026]]). Grupul cu IA a raportat o claritate, acuratețe și adaptare la public percepute ușor mai ridicate (4.15 față de 3.93 la un item), dar diferența nu a fost semnificativă, iar rezultatele au fost [[self-report-measures|auto-raportate]]. Dovezile mai utile sunt în jurnalele de dialog: modelul a numit componentele recursive pe care trebuia să le poarte metafora, iar studenții și-au păstrat imaginea făcându-i structura explicită. Lecția de proiectare este să tratezi intervenția IA ca pe un îndemn de a revizui maparea, nu de a genera o metaforă mai bună.

[[anvil-ai-educational-animations|ANVIL]] arată latura de generare. Preia o definiție a conceptului, generează o analogie textuală, o compilează într-un scenariu, produce cod de animație și repară eșecurile într-o buclă mărginită. Sistemul a fost evaluat cu educatori de informatică, care au evaluat majoritatea analogiilor ca adecvate și au apreciat instrumentul ca colaborator creativ pentru planificarea timpurie a lecțiilor. Autorii au constatat de asemenea că controlul instructorului, editabilitatea și potrivirea pedagogică au contat mai mult decât calitatea brută a generării. ANVIL este o reamintire că o analogie generată de IA este un artefact candidat, nu o explicație finalizată: profesorul trebuie încă să decidă dacă maparea este structural solidă și adecvată pentru clasă.

[[thermomix-genai-education-analogy-2026|Rummel, Nachtigall și Panadero]] folosesc o analogie drept argumentul însuși. Thermomix, un aparat de gătit ghidat, provoacă entuziasm și critică similare cu [[ai-education|IA în educație]]. Mapând scenarii de gătit pe scenarii de învățare, ei mută discuția de la „este IA bună sau rea” către „cât de multă muncă este delegată și ce îi face asta învățăcelului?”. Analogia nu este o dovadă; este un dispozitiv pentru a face vizibil un continuum de proiectare. Aceasta este o utilizare legitimă a analogiei într-o lucrare conceptuală, dar nu trebuie confundată cu o intervenție testată.

[[code-anchor-multi-view-visualization|Code as Anchor]] adaugă o precauție de proiectare. Studenții au folosit multiple reprezentări, inclusiv o vizualizare metaforică, dar și-au petrecut cea mai mare parte a timpului de privire asupra codului și doar o mică parte asupra vederii metaforice. Unii au perceput [[scaffolding|sprijinurile]] metaforice ca infantile sau remediale. O metaforă pe care un instructor o găsește iluminatoare poate fi citită de un student ca marcă a unei capacități scăzute. Legitimitatea face parte din utilitatea pedagogică, nu este o preocupare separată.

## Metafora ca alfabetizare critică în IA

Cel mai direct cadru pentru predarea cu metafore provine de la [[roe-perkins-furze-metaphors-critical-ai-literacy-2025|Roe, Perkins și Furze (2025)]]. Ei definesc alfabetizarea critică în IA ca înțelegerea modului în care funcționează sistemele de IA împreună cu examinarea consecințelor lor sociale, de mediu și culturale. Pornind de la o listă de 13 metafore comune despre IA, ei selectează patru pentru uz în sala de clasă și le evaluează pe fiecare după patru criterii: accesibilitate, putere explicativă, potențial de alfabetizare critică în IA și utilitate pedagogică.

Cele patru sunt:

- **IA ca oglindă deformantă**, pentru distorsiune și bias în rezultatele generate.
- **IA ca hartă**, pentru reprezentare, selecție și ale cui cunoștințe sunt incluse.
- **IA ca cameră de ecou**, pentru [[feedback|buclele de feedback]], bulele de filtrare și întărirea tiparelor existente.
- **IA ca cutie neagră**, pentru opacitate și limitele explicației.

Fiecare este însoțită de o scurtă activitate și de o discuție facilitată de profesor. Lecția despre oglinda deformantă le cere studenților să testeze prompturi pentru bias; lecția despre camera de ecou le cere să observe cum prompturile repetate și datele limitate întăresc tiparele; lecția despre hartă întreabă ce include și ce omite reprezentarea unei IA; lecția despre cutia neagră folosește generarea probabilistică pentru a face vizibile procesele ascunse. Autorii mapează activitățile pe cadrul de competențe în IA al UNESCO pentru studenți, ceea ce dă cadrului o legătură cu [[curriculum-design|curriculumul]], în loc să îl lase o îndemnare generală de a discuta despre metafore.

Cea mai importantă mișcare a cadrului este să trateze metaforele ca obiecte ale criticii. O metaforă este utilă pentru că este parțială și devine periculoasă când este prezentată ca completă. Oglinda deformantă arată distorsiunea, dar nu algoritmul care o produce. Harta arată reprezentarea, dar poate implica o intenție coerentă pe care sistemul nu o are. Cutia neagră arată opacitatea, dar poate încuraja concluzia că nimic nu poate fi cunoscut. Lecția ar trebui să se încheie cu întrebarea unde se rupe comparația.

Asta este și ceea ce leagă munca cu metafore de [[ai-literacy|alfabetizarea în IA]] în sens mai larg. Un atelier de metafore este o modalitate cu tehnologie redusă de a scoate la suprafață asumpțiile înainte de o lecție tehnică. O critică a unei analogii generate de IA este o modalitate de a evalua dacă un student înțelege conceptul-țintă. Metafora proprie a unui student, precum automatul de feedback, poate fi mai revelatoare decât un item standardizat de sondaj. Toate acestea sunt forme de [[critical-thinking|gândire critică]] despre IA, nu doar exerciții de scriere creativă.

## Proiectarea instruirii bazate pe metafore

- **Pornește de la caracteristică, nu de la imagine.** Decide ce trebuie să înțeleagă studenții, apoi întreabă care domeniu-sursă păstrează relațiile care contează. O comparație memorabilă care indică caracteristica greșită este mai rea decât o explicație simplă.
- **Verifică potrivirea structurală înainte de personalizare.** Potrivirea intereselor poate crește implicarea, dar nu garantează că domeniul-sursă are structura potrivită. Verifică mai întâi maparea, apoi personalizează.
- **Auditează domeniul-sursă pentru acces cultural.** Oglinzile deformante, hărțile, sporturile și aparatele de bucătărie nu sunt la fel de familiare pentru toți învățăceii. Întreabă ce presupune comparația și oferă alternative.
- **Fă limitele explicite.** Cere studenților să numească ce păstrează metafora, ce distorsionează și ce nu poate explica. Critica este învățarea evaluată, nu o discuție opțională.
- **Folosește mai multe metafore parțiale.** O oglindă deformantă, o hartă și o cameră de ecou pot coexista pentru că fiecare iluminează o dimensiune diferită. O singură metaforă totalizantă are mai multe șanse să devină o idee greșită.
- **Păstrează aproape explicația tehnică.** O analogie poate deschide un subiect, dar nu ar trebui să înlocuiască instruirea despre datele de antrenament, generarea probabilistică sau diferența dintre un rezultat fluent și cunoașterea verificată.
- **Evaluează activitatea, nu doar implicarea.** Dovezile nu arată încă că lecțiile bazate pe metafore îmbunătățesc alfabetizarea în IA sau rezultatele învățării. Tratează activitățile ca pe niște proiecte de testat și măsoară ce pot face studenții după aceea.

## Unde dovezile sunt subțiri
Literatura este inegală. Studiile despre metaforele corpului didactic și ale studenților sunt calitative și adesea de mică amploare. Studiul asupra corpului didactic de inginerie analizează răspunsurile la o singură întrebare de interviu. Studiul despre profesionalizare tratează numărul de metafore ca exploratoriu. Studiul despre analogiile din sala de clasă are zece studenți de licență și un factor de confuzie între personalizare și formatul explicației. Cadrul Roe et al. este conceptual, iar activitățile sale nu au fost testate cu studenți. ANVIL este o evaluare de sistem cu educatori, nu un studiu de învățare.

Asta nu face munca inutilă. Face ca afirmațiile să fie modeste în mod corespunzător. Elicitarea metaforelor poate releva asumpții pe care sondajele le ratează. Critica analogiei poate face vizibilă înțelegerea structurală. O metaforă bine aleasă poate da unei clase un obiect comun despre care să argumenteze. Dar domeniul are încă nevoie de studii care să compare instruirea bazată pe metafore cu instruirea obișnuită, să măsoare transferul, nu reamintirea metaforei, și să testeze dacă abordarea se transferă între culturi și discipline.

Riscul supraafirmării este real în ambele direcții. Un profesor care tratează o metaforă ca pe o explicație completă poate instala o idee greșită. Un cercetător care tratează metafora ca pe o simplă decorațiune poate rata un mecanism prin care studenții construiesc sau nu reușesc să construiască un model mental. Poziția productivă este să tratezi metafora ca pe o reprezentare proiectată, parțială și criticabilă și să studiezi ce fac învățăceii cu ea.

## Idei greșite frecvente

- **„O metaforă memorabilă este o metaforă bună.”** Memorabilitatea nu este putere explicativă. Studenții pot reține o analogie vividă și pot înțelege în continuare greșit conceptul pe care ea trebuia să îl clarifice.
- **„Metaforele sunt ilustrații neutre.”** Fiecare metaforă selectează unele caracteristici și le ascunde pe altele. Alegerea poartă asumpții despre agentivitate, încredere și responsabilitate.
- **„Analogiile generate de IA sunt gata de folosit.”** Analogiile generate pot fi structural greșite, cultural înguste sau pedagogic nepotrivite. Au nevoie de revizuirea profesorului sau de o sarcină de critică pentru studenți.
- **„Dacă studenților le place analogia, au învățat conceptul.”** Implicarea și învățarea sunt rezultate separate. Baza de dovezi de aici este în mare parte calitativă și nu stabilește un câștig de învățare.
