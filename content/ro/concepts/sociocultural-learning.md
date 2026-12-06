---
title: Învățarea socioculturală
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/sociocultural-learning"
source_updated: "2026-11-14T08:32:58-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [agency, human-ai-collaboration]
pedagogy: [constructivist, learning-theories, scaffolding, sociocultural-learning]
technology: [generative-ai]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [scaffolding, constructivist, learning-theories, activity-theory-aied, situated-learning, distributed-cognition, metacognition, agency, generative-ai, human-ai-collaboration, desirable-difficulties, adaptive-learning, human-in-the-loop-ai, k-12, intelligent-tutoring]
connected_articles: [youth-enter-chat-llm-student-talk-2026, generative-ai-mediational-agent-sociocultural-2026, golrang-propact-pair-programming-2026, finkelstein-principled-ai-education-2025, stanford-evidence-base-ai-k12-2026, young-people-learning-generative-ai-rapid-review-2026, ai-cognitive-partner-co-regulation-learning, chatgpt-hints-human-tutor-learning-gains-2024, adaptive-scaffolding-contingency-comet-tutor-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Învățarea socioculturală** — familia de teorii, înrădăcinate în Vygotski, care susține că învățarea și dezvoltarea apar prin participare socială și sunt mediate de instrumente culturale, de limbaj și de interacțiunea cu alții mai competenți. Cogniția este distribuită între oameni, artefacte și medii, nu rezidă doar în indivizi. În [[ai-education|IA în educație]], teoria socioculturală structurează modul în care [[generative-ai|IA generativă]] funcționează ca un nou tip de *agent de mediere* — un instrument care mediază activitatea și generează totodată contribuții contingente la interacțiune — și structurează proiectarea [[scaffolding|sprijinului de tip schelă]], a zonei de dezvoltare proximă (ZPD), a uceniciei și a comunităților de practică. Vezi [[generative-ai-mediational-agent-sociocultural-2026|Warschauer et al., 2026]].

## Întrebări de reflecție

- Zona de dezvoltare proximă a lui Vygotski este decalajul dintre ceea ce poți face singur și ceea ce poți face cu ajutor. Amintește-ți o dată când un indiciu bine plasat te-a ajutat să realizezi ceva ce nu puteai singur — ce a făcut acel ajutor eficace și când ar fi putut dezvălui prea mult?
- Gândirea umană este „mediată” de instrumente culturale precum limbajul și scrisul, care reorganizează modul în care raționăm. Dacă acest lucru este adevărat, cum ar trebui să privim un [[conversational-ai|chatbot]] de IA ca pe un nou tip de instrument de gândire — și cum ar putea el schimba ce înseamnă „a ști”?
- Teoria socioculturală spune că cogniția este distribuită între oameni, artefacte și medii, nu în interiorul minților individuale. Se potrivește aceasta cu experiența ta despre cum îți duci de fapt lucrurile la capăt și ce ar însemna pentru proiectarea învățării dacă este adevărat?
- Dacă învățarea se produce mai întâi între oameni și doar apoi în interiorul individului, care sunt riscurile unui tutor de IA care îi permite unui student să interacționeze în cea mai mare parte cu o mașină, nu cu colegi sau cu un om mai competent?
- Cum ai decide cât sprijin ar trebui să ofere un tutor de IA, astfel încât învățăcelul să progreseze fără ca răspunsul să fie pur și simplu predat?

## Introducere

## Conceptul

Teoria socioculturală (Vygotski, 1978; Luria; Leontiev) susține că funcțiile mentale superioare se dezvoltă prin participarea la activitate organizată cultural. Spre deosebire de concepțiile care situează învățarea exclusiv în procesarea informației de către individ, perspectiva socioculturală subliniază că:

- **Medierea este fundamentală.** Oamenii gândesc cu și prin instrumente culturale — limbaj, scriere, diagrame, [[ai-technologies|tehnologii]] — care le reorganizează modul de a raționa, de a-și aminti și de a rezolva probleme (Wertsch, 1991). Aceste instrumente nu doar transmit informație; ele remodelează cogniția și participarea.
- **Învățarea este socială.** Funcțiile mentale superioare apar mai întâi între oameni (intersubiectiv, în interacțiune) și doar mai târziu în interiorul individului. Învățarea se naște prin participarea alături de [[teacher-role|profesori]], colegi și comunități — în procese precum [[scaffolding|sprijinul de tip schelă]], ucenicia și deplasarea prin ZPD.
- **[[distributed-cognition|Cogniția este distribuită]].** Munca cognitivă este răspândită între oameni, artefacte și medii (Hutchins; Clark & Chalmers; Pea), în loc să fie conținută în mintea individuală. [[distributed-cognition|Cogniția distribuită]], [[situated-learning|învățarea situată]] și comunitățile de practică extind filonul sociocultural.

## Zona de dezvoltare proximă (ZPD)

ZPD (Vygotski) este conceptul sociocultural cel mai larg aplicat în [[intelligent-tutoring|tutoratul cu IA]]: spațiul dintre ceea ce un învățăcel poate face singur și ceea ce poate face cu asistență. Învățarea se produce cel mai eficace atunci când instruirea vizează această zonă — suficient de provocatoare pentru a împinge dezvoltarea, suficient de sprijinită pentru a permite progresul. Ea este fundamentul teoretic al [[scaffolding|sprijinului de tip schelă]]: un sprijin temporar, ajustabil, retras pe măsură ce competența crește. În IA în educație, ZPD structurează întrebarea centrală de proiectare privind cât sprijin ar trebui să ofere un [[intelligent-tutoring|tutor de IA]] pentru ca învățarea să avanseze fără a fi predată de-a gata — vezi [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]].

Ajutorul produs de mașină poate ateriza în interiorul acelei zone. Într-un studiu randomizat cu 274 de [[adult-learning|învățăcei adulți]] la patru discipline matematice, indiciile cu soluții rezolvate generate de ChatGPT au produs un câștig de 17.00% de la pre-test la post-test, față de 1.85% fără indicii, în timp ce indiciile scrise de tutori umani au produs 11.62%; cele două condiții de ajutor nu au fost separabile statistic ([[chatgpt-hints-human-tutor-learning-gains-2024|Pardos și Bhandari, 2024]]). Rata de eroare nuanțează echivalența: 32% dintre indiciile generate au picat verificările de calitate până când [[prompt-engineering|promptarea]] cu autoconsistență a redus-o aproape la zero în cele trei discipline de algebră și la 13% în statistică. Un altul mai competent care greșește o dată din trei rămâne un agent de mediere, motiv pentru care contribuția mașinii trebuie verificată înainte ca un învățăcel să construiască pe ea.

## Învățarea socioculturală în educația cu IA

Teoria socioculturală modelează [[research-methods-aied|cercetarea]] în AIED în mai multe feluri distincte:

- **IA ca agent de mediere.** IA generativă complică distincția socioculturală dintre mijloace de mediere și interacțiune socială: ea mediază activitatea *și* generează contribuții sensibile la context și contingente care modelează interacțiunea, fără a poseda intenționalitate, apartenență socială sau responsabilitate. Warschauer, Tate și Ritchie (2026) propun *agentul de mediere* ca categorie hibridă și derivă din ea obiceiuri de participare care pun omul pe primul loc (primatul cogniției umane, [[student-engagement|implicare]] cu scop, agentivitate de supraveghere, vigilență epistemică, [[self-regulated-learning|autoreglare]] reflexivă) pentru a păstra [[agency|agentivitatea învățăcelului]].([[generative-ai-mediational-agent-sociocultural-2026|Warschauer et al., 2026]])

- **O abordare sensibilă la etapă a rolului regulator al IA.** [[ai-cognitive-partner-co-regulation-learning|Un cadru developmental al coreglării om–IA]] atribuie IA patru roluri — schelă, sprijin metacognitiv, memorie externă și partener de decizie — și le plasează pe etape: reglare externă structurată în [[early-childhood-elementary-ai-education|copilăria mică]], un partener [[metacognition|metacognitiv]] în copilăria mijlocie și în adolescență și un colaborator la cogniția complexă în viața adultă.
- **Sprijin de tip schelă calibrat pe ZPD.** [[intelligent-tutoring|Tutorii de IA]] ar trebui să calibreze dinamic ajutorul astfel încât acesta să se situeze în zona fiecărui învățăcel. [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]] arată că tutorii acordați la nivelul învățăcelului depășesc asistența generică; [[adaptive-learning|învățarea adaptivă]] și [[golrang-propact-pair-programming-2026|Golrang et al. (2026)]] operaționalizează ZPD prin ajustarea dificultății și a indiciilor; iar cadrele principiale precum [[finkelstein-principled-ai-education-2025|Finkelstein (2025)]] susțin că sprijinul ar trebui retras pe măsură ce competența crește.
- **Semnalul pentru a părăsi zona este ținta, nu profunzimea.** Un tutor care escaladează și se retrage pe punct de decizie a cedat 65.0% din timp după un schimb despre o decizie *diferită*, de două ori rata pentru schimburile vizând decizia aflată în sprijin, iar profunzimea răspunsului nu a ordonat rezultatele ([[adaptive-scaffolding-contingency-comet-tutor-2026|Hou et al. (2026)]]). Retragerea presupune un învățăcel care răspunde: preluarea a scăzut de la 37.0% după prima solicitare la 21.8% după a treia, așa că o tăcere nu este dovadă de pregătire.
- **O a patra zonă: ceea ce știe modelul.** [[scan-framework-task-assignment-generative-ai-2025|Tsim și Gutoreva (2025)]] extind diagrama lui Vygotski, nu bucla de tutorat, adăugând la ZPD o zonă *cunoscută de [[generative-ai|GenAI]]* și citind de acolo patru subzone care clasifică la ce ar trebui atribuită o sarcină: Substitute (nicio cunoaștere specifică sarcinii, astfel încât competența generală a modelului o acoperă), Aid (cunoaștere parțială, augmentată), Complement (suficientă cunoaștere pentru a supraveghea rezultatul modelului) și Non-negotiable (suficientă pentru a o face fără ajutor, astfel încât delegarea adaugă puțin). [[scaffolding|Sprijinul de tip schelă]] este exprimat ca atribuire de sarcini, nu ca livrare de indicii, iar o buclă [[metacognition|metacognitivă]] de evaluare în timp real, reflecție și învățare este ceea ce mută o sarcină între subzone în timp.
- **Ucenicie și comunitate.** Ideile socioculturale stau la baza uceniciei cognitive, a modelării, a instruirii și a retragerii treptate; comunitățile de practică încadrează învățarea ca mișcare spre o participare mai deplină la practicile unei comunități.
- **Context cultural și [[governance|instituțional]].** Filonul sociocultural, apropiat de [[constructivist|constructivism]], subliniază că dimensiunea culturală modelează ce contează drept cunoaștere, cine este o autoritate și ce înseamnă efortul — vezi cadrul învățăcei–contexte–culturi al [[young-people-learning-generative-ai-rapid-review-2026|revizuirii rapide Sydney PreK-12]].

- **Validarea măsurătorilor discursului cere tinerii al căror discurs este măsurat.** Recontextualizarea definițiilor tipurilor de replică împreună cu patru elevi din grupul focal a crescut F1-ul clasificării [[llm|LLM]] cu +0.104 pentru Claim și cu +0.23 pentru Question, iar interpretările elevilor au divergat de încadrările adulților și ale modelului — o limită structurală a clasificării bazate pe text, nu o problemă de dimensiune a datelor ([[youth-enter-chat-llm-student-talk-2026|Santos-Deonizio et al. (2026)]]).

## Legătura cu încărcarea cognitivă și metacogniția

Filonul sociocultural este strâns cuplat cu teoria [[cognitive-offloading|încărcării cognitive]] (sprijinul ar trebui să gestioneze încărcarea fără a elimina efortul productiv) și cu [[metacognition|metacogniția]] (învățăceii aflați în zonă își monitorizează și își reglează activ înțelegerea). [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]] sintetizează dovezi din [[k-12|K-12]] că instrumentele de IA funcționează cel mai bine atunci când îi mențin pe învățăcei în ZPD, în loc să răspundă în locul lor, iar cercetarea [[human-in-the-loop-ai|cu omul în buclă]] abordează modul în care sprijinul uman și cel al IA definesc împreună zona învățăcelului.

- **IA generativă ca agent de mediere (2026):** Pornind de la medierea vygotskiană, o lucrare teoretică propune reîncadrarea IA generative nu doar ca instrument/mijloc de mediere, ci ca *agent de mediere* care participă activ la activitatea de învățare, estompând granița dintre instrument și interacțiunea socială, centrală pentru teoria socioculturală ([[generative-ai-mediational-agent-sociocultural-2026|Warschauer et al., 2026]]). Aceasta poziționează modelele generative ca coparticipanți, nu ca instrumente pasive, cu implicații pentru modul în care medierea, [[agency|agentivitatea]] și relația învățăcel–IA sunt teoretizate în [[learning-sciences|științele învățării]].

## Idei greșite frecvente

**„Teoria socioculturală se referă la factori sociali în învățare, ca supliment al cogniției individuale.”** Afirmația mai puternică este că cogniția este **distribuită între oameni, artefacte și medii**, nu rezidă în interiorul minților individuale. Din această perspectivă, o IA nu este un ajutor extern adăugat cogniției învățăcelului; ea este o componentă a sistemului în care rulează cogniția, ceea ce schimbă ceea ce ar trebui măsurat.

**„Dacă cogniția este distribuită, evaluarea individuală măsoară lucrul greșit.”** Ea schimbă interpretarea, nu elimină măsurarea. Ce captează evaluarea depinde de ce este prezent în sistem la momentul respectiv, motiv pentru care performanța asistată și cea neasistată diferă — sunt măsurători ale unor configurații diferite.

**„Adăugarea unui instrument la un grup schimbă doar eficiența grupului.”** Ea schimbă diviziunea muncii, care este unitatea analizată de teorie. Un grup care își direcționează majoritatea întrebărilor către un agent a redistribuit munca cognitivă chiar și atunci când rezultatul rămâne neschimbat.

**„Cogniția distribuită implică faptul că individul nu contează.”** Ea implică faptul că contribuția individului nu poate fi citită doar din performanța individuală; unitatea de analiză este sistemul de activitate, nu persoana izolată.
