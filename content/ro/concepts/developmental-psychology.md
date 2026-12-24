---
title: Psihologia dezvoltării
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/developmental-psychology"
source_updated: "2026-12-04T12:18:03-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
research_method: [literature review]
confidence: high
methods: [research-methods-aied]
connected_concepts: [cognitive-psychology, early-childhood-elementary-ai-education, parents-and-families, metacognition, executive-function, self-regulated-learning, scaffolding, cognitive-offloading, well-being, creativity, ai-literacy, longitudinal-research, research-methods-aied]
connected_articles: [guo-ai-literacy-developmental-paces-2026, ai-toys-child-development-2026, clara-developmental-appropriateness-children-stories-2026, niu-genai-children-creative-thinking-cognitive-development-review-2026, vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026, genai-reliance-executive-functioning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, adolescent-chatbot-self-disclosure-help-seeking-2026, ai-connectedness-adolescent-mental-health-2026, ai-play-framework-early-childhood-2026, age-tiered-ai-literacy-guidebooks-2026, preservice-early-childhood-genai-magnetism-2026, pergantis-chatbots-executive-functions-systematic-review-2025, sharma-chatgpt-dependency-executive-dysfunction-stress-2026, nagata-ai-chatbot-cognitive-outcomes-adolescents-2026, maheux-adolescent-development-ai-chatbots-review-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Psihologia dezvoltării** — studiul felului în care capacitățile cognitive, lingvistice, sociale, emoționale și motivaționale se schimbă odată cu vârsta și al constrângerilor pe care aceste schimbări le impun asupra a ceea ce poate face un învățăcel și asupra sprijinului de care are nevoie. În [[ai-education|IA în educație]] furnizează întrebarea din spatele oricărei afirmații despre vârstă: nu „funcționează acest instrument”, ci „funcționează pentru o minte aflată în această etapă, care face acest lucru anume”. Explică de ce același instrument de [[generative-ai|IA generativă]] este un ajutor de studiu rezonabil pentru un tânăr de 20 de ani și un risc de dezvoltare pentru un copil de 7 ani, și semnalează unde astfel de afirmații se sprijină pe ipoteză, nu pe rezultat măsurat.

## Întrebări de reflecție

- Doi învățăcei folosesc același chatbot pentru aceeași sarcină. Ce te-ar pune psihologia dezvoltării să verifici înainte de a numi interacțiunea adecvată: doar vârsta, sau ceva mai specific?
- „Potrivit vârstei” este folosit neîncetat în îndrumările despre IA. Ce dovezi ai avea nevoie înainte de a accepta această etichetă și pe ce se sprijină ea de obicei în schimb?
- Funcția executivă, [[metacognition|metacogniția]] și [[self-regulated-learning|autoreglarea]] se dezvoltă inegal. Dacă un instrument reglează în locul învățăcelului, ce capacitate este sprijinită și care este dislocată?
- Majoritatea studiilor de aici măsoară învățăceii o singură dată. Ce poate spune o singură măsurătoare despre dezvoltare și ce nu poate spune?
- Jocul este un mediu de dezvoltare, nu o pauză de la învățare. Când o jucărie cu IA preia narațiunea, ce mai exersează copilul?
- Adolescența este încadrată atât ca fereastră de risc, cât și ca oportunitate de proiectare. Pe care dintre ele o susțin dovezile?

## Introducere

Psihologia dezvoltării stă sub mai multe concepte vecine fără a fi vreunul dintre ele. [[cognitive-psychology|Psihologia cognitivă]] explică mecanismele (memoria de lucru, încărcarea, biasul, reactualizarea), dar nu spune nimic despre felul în care aceste mecanisme se schimbă cu vârsta. [[early-childhood-elementary-ai-education|Educația timpurie]] este o pagină de nivel: acoperă învățământul preșcolar și primar ca medii, iar nota ei de scop spune explicit că preocupările sale sunt specifice dezvoltării fără a oferi însă explicarea dezvoltării. [[parents-and-families|Părinții și familiile]] acoperă căminul ca context. Ceea ce nu face niciuna dintre ele este să trateze dezvoltarea însăși drept cadrul explicativ: motivul pentru care un design potrivit unei grupe de vârstă eșuează la alta și motivul pentru care afirmațiile despre efectele pe termen lung asupra unei minți în formare sunt atât de greu de susținut.

Acel cadru contează în educația cu IA mai mult decât în cele mai multe domenii, pentru că instrumentele de IA sunt de obicei evaluate pe adulți și apoi implementate la vârste mai mici. Un chatbot testat cu [[undergraduate-education|studenți de licență]] ajunge la un copil de 12 ani prin intermediul unei licențe școlare; o aplicație de generare de povești concepută pentru cititorii începători ajunge în săli de clasă; jucăriile cu IA intră în joc înainte ca cineva să fi întrebat ce le fac jocului. Sintezele ajung mereu la aceeași concluzie pe căi diferite: dovezile despre dezvoltare sunt subțiri, mecanismele sunt plauzibile, iar îndrumările sunt scrise înaintea cercetării.

## Etape și capacități ca constrângeri de proiectare

Cea mai concretă utilizare a psihologiei dezvoltării aici este ca constrângere asupra proiectării, nu ca etichetă pusă pe învățăcei. CLARA, un sistem construit la Universitatea din Auckland, refuză să prezică direct vârsta unui copil. Descompune o poveste în cerințe cognitive, lingvistice și social-emoționale folosind o taxonomie de dezvoltare cu 122 de etichete, apoi agregă etichetele activate într-o estimare a etapei de dezvoltare. Alegerea de proiectare este argumentul: ceea ce face un text potrivit nu este un număr, ci cerințele specifice pe care le impune unor capacități specifice.

Resursele eșalonate pe vârste fac același punct dinspre curriculum. Ghidul de aplicare a învățării cu IA din Taiwan a fost construit în două ediții: una pentru învățăcei de 9 până la 12 ani, cu activități sprijinite de tip schelă, pe platformă și negenerative, și o ediție avansată pentru 13 până la 18 ani, cu aplicații autentice, raționament etic și utilizare supervizată a IA generative. Eșalonarea este de dezvoltare în substanță, nu doar în dificultate: ediția mai tânără evită instrumentele generative în loc să le simplifice.

Riscul în toate astfel de scheme este ca intervalele de vârstă să devină aproximări grosiere. Un copil de cinci ani și unul de cincisprezece ani diferă în mult mai multe privințe decât distanța dintre două etichete de vârstă, iar un singur interval poate cuprinde copii ale căror capacități diferă cu ani.

## Funcția executivă ca construct operativ

Unde dovezile devin specifice cu privire la mecanism, ele ajung de obicei la funcția executivă: procesele care planifică, inhibă, comută și rețin informația suficient de mult pentru a o putea folosi. Întrebarea de dezvoltare este care dintre acestea este sprijinită de un instrument dat și dacă sprijinul durează mai mult decât instrumentul. Separarea făcută de Vasileiou și colegii între compensare, sprijin de tip schelă și dezvoltare este cea mai clară formulare a distincției, iar descrierea dependenței la adolescenți făcută de Klarin numește modul de eșec: capacitățile dislocate sunt încă în formare. Constructul, măsurarea lui și dovezile despre dependență au acum propria pagină, [[executive-function|funcția executivă]].

Dacă un chatbot dezvoltă o capacitate sau doar o sprijină rămâne în mare măsură nerezolvat: dintre studiile pe care le-a reținut o sinteză despre antrenarea funcției executive cu ajutorul chatboturilor, aproape toate au măsurat câștiguri imediate sau pe sarcina antrenată, iar cea mai lungă urmărire pe care a făcut-o vreunul dintre ele a fost de o lună ([[pergantis-chatbots-executive-functions-systematic-review-2025|Pergantis et al. (2025)]]). Un câștig măsurat la sfârșitul antrenamentului nu poate separa o capacitate dezvoltată de o performanță bine sprijinită.

## Adolescența ca caz distinct

Adolescența primește un tratament propriu pentru că capacitățile în cauză sunt sociale tot atât cât sunt cognitive. Sondajul lui Hu și al colegilor asupra a 2.023 de adolescenți din Statele Unite și Hong Kong îi sortează după despre ce vorbesc cu chatboturile, nu după cât de mult: o orientare instrumentală spre rezolvarea de probleme și informare, o orientare de autodezvăluire centrată pe sentimente și relații și un al treilea grup care nu raportează niciuna. Citirea din perspectiva dezvoltării este că aceeași tehnologie întâlnește o perioadă în care relațiile cu semenii și munca identitară sunt sarcinile centrale, astfel încât un instrument care oferă autodezvăluire nelimitată și necondamnabilă nu este un ajutor de studiu neutru.

Lucrarea teoretică a lui Fu și Zhao extinde acest lucru într-un construct, „conectivitatea cu inteligența artificială”, definită ca o legătură percepută care este psihologic reală, dar etic asimetrică, pentru că mașina poate simula reciprocitatea fără nicio capacitate de grijă. Nu raportează date și spune acest lucru; valoarea ei este avertismentul că o relație resimțită nu este dovadă a unui beneficiu de dezvoltare.

## Jocul ca mediu de dezvoltare

Literatura despre jucăriile cu IA este locul unde psihologia dezvoltării face cea mai multă muncă și are cele mai puține dovezi. Sinteza lui Xu, Girouard și Shi susține că jucăriile cu IA redistribuie agentivitatea în joc: controlul asupra narațiunii, dialogului, relației și informației se mută de la copilul singur la interacțiunea copil–jucărie. Redistribuirea poate constrânge jocul atunci când jucăria îl organizează sau îl poate permite atunci când jucăria răspunde ca resursă pentru imaginația și investigarea conduse de copil. Dacă face una sau alta este o întrebare de proiectare și interacțiune, iar sinteza spune explicit că dovezile despre dezvoltare nu sunt încă acolo.

AI-Play, un cadru de joc fără dispozitive, bazat pe joc, pentru preșcolar și grădiniță, ia calea opusă: predă concepte de IA prin joc fără a pune un dispozitiv în fața copilului, pe argumentul că sarcina de dezvoltare la acea vârstă este reprezentarea și jocul simbolic, nu interacțiunea cu un sistem.

## Implicații pentru practică

Instructorii pot citi profilul de cerințe al unui instrument în locul intervalului de vârstă de pe ambalaj. Întrebarea care merită pusă este ce capacități încarcă o sarcină: cât text trebuie să țină minte un învățăcel, ce nivel de citire presupune interfața, cât conținut social sau emoțional poartă interacțiunea. Un instrument generativ care produce text fluent presupune un cititor capabil să îl judece, iar această capacitate apare mai târziu decât citirea fluentă.

Dezvoltatorii de cadre didactice și designerii de curriculum pot împrumuta logica de eșalonare din ghidul Taiwanului. Ediția sa mai tânără păstrează activitățile sprijinite de tip schelă și negenerative, iar ediția avansată permite utilizarea generativă supervizată, cu raționament etic atașat. Diferența dintre ediții este ce instrumente pot folosi învățăceii, nu cât de grele sunt fișele de lucru. Construirea acestei distincții într-o succesiune de cursuri este mai defensabilă decât aplicarea unei singure politici privind instrumentele la toate grupele de vârstă.

Liderii școlilor și ai programelor pot trata o afirmație „potrivit vârstei” ca pe o întrebare cu trei părți: ce capacitate cere sarcina, în ce etapă se află învățăcelul și ce dovezi leagă cele două. Studiile de receptare și documentația furnizorilor rar răspund la a treia parte.

Personalul de sprijin și familiile pot urmări ce face o jucărie cu IA jocului. Urmăriți cine furnizează povestea. Când jucăria decide intriga, copilul o urmează; când jucăria răspunde ideii copilului, copilul conduce. Această diferență este vizibilă în câteva minute de observație și contează mai mult la această vârstă decât acoperirea de conținut a jucăriei.

## Unde dovezile sunt subțiri

Trei limite revin în studiile analizate aici.

Prima este designul. Majoritatea studiilor sunt sondaje transversale sau experimente mici, măsurate o singură dată. Ele pot arăta că grupele de vârstă diferă; nu pot arăta că IA a schimbat o traiectorie de dezvoltare. Sinteza de tip scoping a lui Niu și a colegilor despre IA generativă și gândirea creativă a copiilor a ecranat 6.401 înregistrări și a reținut 24 de surse de dovezi, o bază mică pentru o afirmație mare, iar sinteza o raportează ca atare. O sinteză integrativă a 118 studii despre alfabetizarea în IA la nivelurile K–12 nu a identificat niciun studiu care să fi urmărit aceiași învățăcei de-a lungul nivelurilor școlare, astfel încât progresia ei în patru intervale de vârstă este o ordonare inferată din cohorte diferite, nu o traiectorie observată de cineva ([[guo-ai-literacy-developmental-paces-2026|Guo et al., 2026]]).

A doua este atribuirea. Un câștig de învățare măsurat în prezența instrumentului poate fi performanță asistată, nu o schimbare a capacității, ceea ce este aceeași distincție care separă sprijinul de tip schelă de dezvoltare.

A treia este timpul. Dezvoltarea se desfășoară pe parcursul anilor, iar instrumentele se schimbă mai repede decât atât. Îndrumarea pe vârste a Compass Collaborative face acest lucru explicit: își numește intrările ipoteze construite prin raționament abductiv din știința dezvoltării consacrată plus cercetarea timpurie despre IA și spune că dovezile statornicite pot cere un deceniu.

## Problema de măsurare din spatele sintagmei „potrivit vârstei”

Documentele de politică și de achiziții folosesc „potrivit vârstei” ca și cum ar fi o proprietate a unui produs. În cercetare, este o relație între un instrument, o capacitate și o sarcină. Abordarea taxonomiei din CLARA este o încercare de a face această relație operațională; nivelurile ghidului sunt alta. Niciuna nu rezolvă întrebarea mai grea a cine decide suficiența, iar sintezele care examinează resurse eșalonate pe vârste evaluează receptarea (831 de participanți în studiul lui Wang, Chuang și Wu), nu rezultatul de dezvoltare.

## Idei greșite frecvente

- **„Potrivit vârstei înseamnă o singură etichetă de vârstă.”** CLARA estimează o etapă pornind de la cerințele pe care un text le impune unor capacități specifice, iar cele două ediții ale ghidului diferă prin instrumentele pe care le permit, nu doar prin nivelul de citire.
- **„Psihologia dezvoltării se ocupă doar de copiii mici.”** Adolescența și vârsta adultă sunt și ele perioade de dezvoltare; literaturile despre dependență și autodezvăluire vorbesc despre adolescenți exact pentru că acele capacități sunt încă în formare.
- **„Dacă două grupe de vârstă diferă, dezvoltarea explică diferența.”** Diferențele de vârstă transversale confundă cohorta, curriculumul, accesul la dispozitive și contextul. Doar designurile care urmăresc aceiași învățăcei pot separa schimbarea de diferență.
- **„Un instrument care sprijină performanța dezvoltă capacitatea.”** Compensarea, sprijinul de tip schelă și dezvoltarea sunt funcții distincte; doar ultima este de așteptat să persiste după ce instrumentul este retras.
- **„Jucăriile cu IA sunt materiale de joc neutre.”** Argumentul redistribuirii agentivității spune altfel: receptivitatea jucăriei modelează cine face imaginația.
