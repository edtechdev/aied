---
title: Empatie
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/empathy"
source_updated: "2026-11-28T17:05:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [ai-literacy]
pedagogy: [professional-training, experiential-learning, social-emotional-learning]
technology: [affective-computing, affective-tutoring, generative-ai, simulation, sensor-and-gaze-analytics]
ethics: [pedagogical-safety, privacy]
audience: [instructors, medical educators, curriculum designers, researchers]
level: [higher ed, k 12]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [affective-tutoring, affective-computing, social-emotional-learning, professional-training, simulation, medical-education, nursing-education, sensor-and-gaze-analytics, assessment-validity, self-report-measures, human-ai-collaboration, ai-sycophancy, pedagogical-safety, well-being, arts-and-media-education]
connected_articles: [zwolinski-teaching-empathy-real-virtual-ai-2026, nissan-nursing-empathy-computer-vision-2026, muller-role-prompted-gpt-empathetic-communication-2026, ismail-affective-domain-ai-healthcare-review-2026, lim-ai-wearables-environmental-empathy-2024, shastry-gray-empathy-offloading-2026, ai-empathy-scale-psychometric-evaluation-2026, empathy-coaching-chatbot, wang-teacher-student-centered-agents-physics-2026, akbaba-nursing-ai-experiences-tam-2026, wu-ai-empathetic-communication-learning-2026, carlo-complexities-gaps-risks-simulating-empathy-2026, borg-self-experienced-empathetic-behaviour-patterns-2026, spangenberger-chatting-llm-elicits-affective-cognitive-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Sinteză:** Empatia intră în educație din trei direcții deodată: ca rezultat pe care educatorii încearcă să îl predea, ca construct pe care încearcă să îl măsoare și ca ceva ce sistemele de IA sunt tot mai des prezentate ca manifestând. Dovezile sunt inegale în toate cele trei. Predarea empatiei funcționează — jocul de rol, realitatea virtuală și dialogul cu LLM-uri produc toate câștiguri măsurabile pre-post —, dar efectul scade pe măsură ce experiența devine mai puțin întruchipată, iar studiile comparative confundă modalitatea cu timpul petrecut în sarcină. Măsurarea empatiei este mai grea decât predarea ei: evaluările observatorilor se susțin reciproc, în timp ce [[sensor-and-gaze-analytics|substitutele bazate pe viziune computerizată]] concordă în privința contactului fizic, nu concordă în privința contactului vizual și se inversează în privința zâmbetului. IA poate exersa conversația empatică la scară, dar cel mai bine controlat studiu arată o competență auto-evaluată crescând fără o verificare a performanței observate. Iar cea mai nouă îngrijorare merge în sens invers: credința că IA poate furniza empatie îi face pe oameni mai puțin dispuși să o furnizeze ei înșiși ([[shastry-gray-empathy-offloading-2026|Shastry și Gray, 2026]]).

## Întrebări de reflecție

- Dacă jocul de rol, realitatea virtuală și un chatbot ridică toate scorurile de empatie, diferența ține de învățare sau de timpul petrecut în sarcină?
- Un student la nursing zâmbește unui pacient aflat în suferință: observatorii citesc incongruență, un detector de zâmbete citește căldură. În ce ar trebui să aibă încredere o evaluare?
- Majoritatea studiilor despre formarea empatiei sprijinită de IA măsoară încrederea, nu comportamentul observat. Dacă încrederea crește, dar comportamentul nu, a eșuat formarea sau doar nu a fost testată?
- Când un chatbot răspunde cald, studenții raportează că se simt înțeleși. Este aceasta empatie, o performanță a empatiei sau ceva care contează indiferent de care?
- Dacă oamenii descarcă responsabilitatea empatică odată ce cred că IA o poate face, ce implică asta pentru un curriculum care predă empatia parțial prin practică cu IA?
- Cine ar trebui să decidă dacă empatia este un rezultat care poate fi notat — și ce se întâmplă cu studenții care sunt acurați, dar nu calzi?

## Introducere

Empatia este de obicei descompusă în cel puțin două componente: una cognitivă, preluarea perspectivei, și una afectivă, împărtășirea sentimentului altuia, unele abordări adăugând și o componentă motivațională, impulsul de a ajuta. Detresa personală — reacția aversivă la suferința altuia — este adesea măsurată alături și se comportă diferit de restul. Aceasta contează pentru educație deoarece componentele pot fi predate în moduri diferite și măsurate cu grade diferite de succes.

IA intră în trei puncte distincte, iar confundarea lor este principala sursă de confuzie în literatură.

1. **IA ca metodă de predare a empatiei umane.** [[simulation|Simulările]], întruchiparea în realitate virtuală, jocul de rol cu personaje generate de LLM și imagistica generativă folosită pentru a face vie experiența altuia.
2. **IA ca instrument de măsurare.** Viziunea computerizată care notează limbajul corporal în simulări înregistrate sau scale care tratează empatia ca pe o dispoziție exprimată în interacțiunea cu IA.
3. **IA ca actor empatic.** [[conversational-ai|Chatboturile]] care joacă rolul pacienților, al antrenorilor sau al companionilor și sunt concepute să pară înțelegătoare, ceea ce ridică întrebarea dacă empatia este reală, performată sau un substitut pentru contactul uman.

Primele două privesc învățăceii; a treia privește sistemele. O pagină care le amestecă va produce afirmații precum „IA îmbunătățește empatia” care înseamnă trei lucruri diferite.

[[deskilling|Deprofesionalizarea]] ajunge și în domeniul afectiv, atunci când empatia însăși este delegată unei mașini.

## Poate fi predată empatia?

Comparația directă este neobișnuit de curată în proiectare și neobișnuit de confundată în execuție. [[zwolinski-teaching-empathy-real-virtual-ai-2026|Zwoliński et al. (2026)]] au repartizat aleatoriu 64 de studenți de masterat dintr-un curs de accesibilitate la joc de rol în lumea reală cu scaune cu rotile, costume de îmbătrânire și simulatoare de sarcină; la același echipament într-un laborator de realitate virtuală; sau la un dialog de construire de personaje cu ChatGPT-4.0. Toate cele trei grupuri s-au îmbunătățit semnificativ la Indexul de Reactivitate Interpersonală Davis. Jocul de rol a câștigat 13.2%, realitatea virtuală 11.6%, iar condiția cu IA 8.8%. Doar Detresa personală a diferit semnificativ între grupuri.

Ordinea este intuitivă, interpretarea nu. Cele trei condiții au durat aproximativ 125, 87 și 42 de minute, astfel încât studiul compară modalitatea și dozajul împreună. Este corect să spunem că un dialog de 42 de minute cu un [[llm|LLM]] a produs un câștig mai mic decât un exercițiu întruchipat de două ore; nu este corect să spunem că întruchiparea valorează de trei ori mai mult pe minut. Autorii sunt expliciți în privința confuziei, iar recomandarea propriilor studenți — combinarea repetabilității realității virtuale, a bogăției senzoriale a lumii reale și a adaptivității LLM-ului — este o lectură rezonabilă a dovezilor.

Literatura din [[medical-education|profesiile de sănătate]] adaugă amploare, dar nu multă claritate cauzală. [[ismail-affective-domain-ai-healthcare-review-2026|Ismail și Zafira (2026)]] au revizuit 17 studii despre IA pentru dezvoltarea domeniului afectiv și au constatat că intervențiile s-au concentrat în formarea comunicării, pacienți virtuali, feedback reflexiv, simularea anunțării veștilor proaste și evaluarea de tip OSCE. Majoritatea au raportat câștiguri în încredere, autoeficacitate, angajament reflexiv sau competență de comunicare percepută. Dovezile pentru empatia însăși, receptivitatea emoțională, autenticitatea relațională și comunicarea nonverbală au rămas limitate. Aceasta este constatarea centrală: un domeniu care intenționează să predea empatia măsoară în mare parte confortul.

O a patra direcție face ambiguitatea explicită: senzorii purtabili de excitare și imagistica generată de IA pot face vie situația altuia, dar o creștere a conductanței pielii este dovadă de excitare, nu de empatie, iar studiile din această linie se opresc adesea aici ([[lim-ai-wearables-environmental-empathy-2024|Lim et al., 2024]]).

## Poate fi măsurată empatia?

Evaluările observatorilor sunt cel mai apropiat lucru de un standard de referință și se comportă rezonabil. În [[nissan-nursing-empathy-computer-vision-2026|Nissan et al. (2026)]], doi membri ai corpului didactic au evaluat 37 de studenți la nursing într-o simulare înregistrată cu un inventar de 12 itemi (α = 0.91) și o scală cu șase gesturi (α = 0.93), iar evaluările gesturilor au corelat cu inventarul între 0.41 și 0.63.

Algoritmii au spus o poveste mai interesantă. Detecția contactului fizic a concordat cu patru măsuri ale observatorilor, între 0.46 și 0.54. Detecția contactului vizual și a hărților termice nu a arătat nicio asociere semnificativă cu judecățile observatorilor. Iar detectorul de zâmbete a corelat *negativ* cu trei măsuri ale observatorilor și cu empatia totală la r = −0.322, pentru că observatorii vedeau un student zâmbind unui pacient în suferință și interpretau asta ca nervozitate sau incongruență. Semnalul era real; interpretarea era inversă. Este același decalaj inferențial documentat în [[sensor-and-gaze-analytics|analiza senzorilor și a privirii]], într-un context în care miza este o notă clinică.

[[self-report-measures|Scalele de auto-raportare]] ocupă celălalt capăt. Scala de Empatie față de IA pentru Interacțiunea cu IA Generativă tratează empatia ca pe o dispoziție umană exprimată în timpul folosirii IA și îi întreabă pe respondenți despre propriile răspunsuri cognitive, afective și motivaționale; structura factorială preliminară nu a reprodus cele șase dimensiuni intenționate ([[ai-empathy-scale-psychometric-evaluation-2026|Kang et al., 2026]]). Un chestionar de dispoziție și o observație comportamentală nu sunt interschimbabile și niciunul nu substituie evaluările pacienților privind dacă întâlnirea s-a simțit grijulie.

## Poate IA exersa empatia?

Da, cel puțin pentru partea de repetiție. [[muller-role-prompted-gpt-empathetic-communication-2026|Müller et al. (2026)]] au pus 162 de studenți la medicină să poarte o conversație cu un GPT-4o îndrumat printr-un rol, într-unul din patru scenarii — decizie partajată, interviu motivațional, o consultație pentru ITS, anunțarea veștilor proaste —, iar competența de comunicare auto-evaluată a crescut de la 5.89 la 6.83 pe o scală de la 0 la 10 (d = 0.58) după o medie de 13 schimburi. Studenții au evaluat [[ai-feedback-quality|feedbackul IA]] ca util la 7.92 din 10, dar adecvarea feedbackului nu a prezis câștigul (r = 0.08). Nu a existat grup de control.

Tiparul se repetă: o repetiție scurtă, cu miză redusă, produce un câștig mare de autoeficacitate, iar mecanismul este mai probabil repetiția decât critica modelului. Aceasta nu este un motiv de a arunca instrumentul. Pacienții standardizați sunt scumpi, rari și programați; un chatbot nu este niciunul dintre acestea, iar un student care a parcurs deja o dată o conversație de anunțare a veștilor proaste va folosi altfel o sesiune cu pacient standardizat. Este un motiv să nu mai numim câștigul dovadă de competență.

Acolo unde empatia este o calitate conversațională, nu o competență, dovezile privesc percepția. [[wang-teacher-student-centered-agents-physics-2026|Wang et al. (2026)]] au ținut constante modelul, platforma și temperatura și au schimbat doar rolul și mișcările conversaționale din prompt, producând o diferență mare în empatia percepută (21.27 față de 18.24, r = 0.53). Empatia, în sensul în care o experimentează studenții, poate fi scriptată. Dacă scriptarea ei este educativ bună este o întrebare separată.

## Problema substituției

Cea mai nouă linie de lucru întreabă ce îi face empatia IA empatiei umane. În patru studii cu 249, 494, 743 și 737 de participanți, [[shastry-gray-empathy-offloading-2026|Shastry și Gray (2026)]] au constatat că, cu cât oamenii cred că IA este mai capabilă să ofere sprijin emoțional, cu atât sunt mai puțin dispuși să îl ofere ei înșiși — descărcarea empatiei —, controlând pentru empatia ca trăsătură și folosirea anterioară a IA. Când sursa de sprijin a destinatarului era numită, participanții spuneau că ar descărca mai puțin către IA decât către prieteni sau terapeuți, pentru că evaluau capacitatea empatică a IA ca fiind mai scăzută. Pe o măsură comportamentală, aceiași participanți care spuneau că nu ar descărca au ales mai puține cuvinte de empatie și mai multe cuvinte de indiferență.

Pentru educație, aceasta taie în două direcții. Un [[curriculum-design|curriculum]] care folosește IA pentru a exersa empatia poate construi competența; o cultură de campus care direcționează sprijinul emoțional către chatboturi poate eroda motivația de a o folosi. Cele două efecte sunt compatibile și nimic din literatura actuală nu le măsoară împreună.

## Implicații pentru practică

- **Separă cele trei întrebări.** Când cineva afirmă că IA îmbunătățește empatia, întreabă dacă se referă la predarea oamenilor, la măsurarea oamenilor sau la simularea empatiei. Dovezile diferă pentru fiecare.
- **Nu accepta [[self-efficacy|autoeficacitatea]] drept rezultat al empatiei.** Încrederea este ieftină și crește după aproape orice repetiție; observația, pacienții standardizați sau evaluările pacienților sunt măsurile care contează.
- **Tratează scorurile de viziune computerizată ca pe niște cititori secunzi.** Detecția contactului fizic este utilizabilă pentru [[formative-assessment|feedback formativ]]; detecția zâmbetului și a contactului vizual nu este utilizabilă fără contextul de scenariu pe care un model nu îl are.
- **Bugetează timpul, nu doar modalitatea.** Studiile comparative le confundă pe cele două, iar o metodă mai ieftină care ia un sfert din timp poate fi totuși alegerea mai bună — doar că nu una echivalentă.
- **Urmărește descărcarea.** Dacă IA devine canalul implicit pentru sprijin emoțional, empatia pe care încerci să o predai poate fi externalizată în tăcere.

## Idei greșite frecvente

- **„IA poate preda empatia.”** IA poate sprijini repetiția și [[reflection|reflecția]]; cea mai solidă revizuire găsește dovezi limitate pentru empatie ca rezultat, iar cel mai bine controlat studiu de formare măsoară auto-evaluarea.
- **„Empatia este limbaj cald.”** Empatia percepută poate fi produsă doar prin [[prompt-engineering|proiectarea promptului]], ceea ce este o dovadă despre percepție, nu despre înțelegere.
- **„Un zâmbet înseamnă căldură.”** Într-o întâlnire clinică dureroasă, observatorii citesc zâmbetul ca incongruență, iar un detector de acțiuni faciale îl citește ca afect pozitiv. Contextul este variabila lipsă.
- **„Scalele de auto-raportare măsoară empatia.”** Ele măsoară o dispoziție sau un autoconcept; nu măsoară comportamentul într-o întâlnire.
- **„Mai imersiv este întotdeauna mai bine.”** Metodele imersive arată câștiguri mai mari, dar la un cost și o durată de câteva ori mai mari, iar comparațiile nu egalează expunerea.
