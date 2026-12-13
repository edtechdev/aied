---
title: "Analiza profilului latent"
created: "2026-09-20T12:39:59-04:00"
updated: "2026-12-12T18:56:00-05:00"
type: concept
methods: [quantitative-research, research-methods-aied]
confidence: high
translation_of: "concepts/latent-profile-analysis"
source_updated: "2026-12-11T09:20:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [quantitative-research, mixed-methods-research, research-methods-aied, machine-learning, learning-analytics, student-modeling, educational-measurement, self-report-measures, differential-effects-across-learner-groups, technology-acceptance-model]
connected_articles: [ai-attitude-latent-profiles-career-development-2026, wu-psychological-adaptation-ai-japanese-learning-2026, liang-ai-learning-motivation-sdt-2026, trust-in-ai-psychological-profiles-ml-2026, teachers-ai-belief-profiles-talis-2024-2026]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Analiza profilului latent (LPA)** — o metodă centrată pe persoană care împarte un eșantion în subgrupuri neobservate (profiluri) atunci când fiecare caz este descris simultan prin mai multe variabile. Este membrul familiei modelării mixte cu indicatori continui; rudul său, **analiza claselor latente (LCA)**, aplică aceeași logică indicatorilor categorici. Ambele pun o întrebare diferită de cea a modelelor [[quantitative-research|centrate pe variabile]] care domină cercetarea IA în educație. În loc de cât prezice X pe Y în medie, ele întreabă câte tipuri diferite de cursant, de [[teacher-role|profesor]] sau de manager se ascund în acea medie. Metoda arată că un singur instrument de IA se așază foarte diferit între subgrupuri: cinci profiluri de conștiință etică între [[undergraduate-education|studenți de licență]] ghanezi, șase tipologii de pregătire între managerii din educația ucraineană, patru profiluri de acceptare a [[generative-ai|IA generative]] între profesorii taiwanezi în formare inițială.

## Întrebări de reflecție

- Un studiu raportează că nivelul mediu de confort al studenților cu IA este 3.8 din 5. Ce ar putea ascunde această medie dacă un grup este entuziast, iar altul rezistă în tăcere?
- LPA modelează scoruri continue; LCA modelează categorii. Dacă codezi răspunsurile la interviuri ca „menționează [[cognitive-offloading|supradependența]]: da/nu”, de care ai nevoie?
- O soluție cu cinci profiluri raportează o entropie de 0.816; o soluție rivală cu patru profiluri obține 0.929, dar descrie datele mai puțin bogat. Pe care ai publica-o?
- Profilurile sunt descriptive, nu cauzale. Dacă un profil de „sceptici rezistenți” arată o ușurință de utilizare ridicată, dar o intenție scăzută de adoptare, ce susține și ce nu susține?

## Introducere

Cea mai mare parte a dovezilor despre IA în educație este centrată pe variabile: estimează relații medii, iar mediile presupun omogenitate. Metodele centrate pe persoană iau în schimb persoana ca unitate de analiză și întreabă câte configurații distincte de atribute există în eșantion. LPA aparține acestei familii, iar câștigul ei aici este că transformă diversitatea cursanților dintr-o afirmație retorică într-o constatare măsurabilă: atunci când profilurile de conștiință etică se întind de la 26.1 la sută la 4.5 la sută în ciuda unei medii confortabile a eșantionului, diferențierea încetează să mai fie o preferință de proiectare.

## Ce face metoda și când este instrumentul potrivit

LPA presupune că eșantionul provine dintr-un amestec de subgrupuri, fiecare cu propriile medii și varianțe pe indicatori. Cercetătorul furnizează indicatorii și numărul de grupuri; algoritmul estimează probabilitatea de apartenență a fiecărui caz și atribuie după probabilitatea cea mai mare, returnând un profil mediu pe grup, o mărime pe profil și o sinteză a gradului în care cazurile se separă curat. Ce membru al familiei folosești decurge din indicatori, nu din întrebarea de cercetare:

- **LCA — indicatori categorici.** Becker și colegii au convertit categoriile de răspuns codificate din răspunsurile deschise a 1,189 studenți de fizică în variabile indicator și au reținut două clase: utilizatori pragmatici (70 la sută) și neutilizatori sceptici (30 la sută); deoarece un subiect nemenționat contează drept „fără adeziune”, autorii semnalează inflația de zerouri în cadrul de date al analizei.
- **LPA — indicatori continui**, precum scorurile de scală și mediile constructelor. Chen și colegii au profilat 128 de profesori taiwanezi în formare inițială pe cinci constructe [[technology-acceptance-model|TAM]]/UTAUT2; Acquah și colegii au profilat 509 studenți de licență ghanezi pe trei dimensiuni ale conștiinței etice; Schweder și colegii au profilat 2,464 de studenți pe satisfacerea nevoilor [[motivation|motivaționale]].
- **Analiza tranziției (profilurilor) latente** extinde familia în timp, estimând profiluri pe fiecare val și probabilitatea de a trece dintre ele. Liang și colegii au urmărit motivația pentru învățarea cu IA a 2,086 studenți pe parcursul unui an; [[wu-psychological-adaptation-ai-japanese-learning-2026|Wu (2026)]] a urmărit 457 de cursanți de limba japoneză pe trei valuri, profilul dezadaptativ micșorându-se de la 26.48 la 17.74 la sută.

Clusteringul obișnuit ([[machine-learning|k-means]] și ierarhic) urmărește aceeași intenție centrată pe persoană, dar partitionează cazurile după distanța geometrică, în loc să estimeze un model probabilistic. Recurge la LPA sau LCA atunci când întrebarea privește subgrupuri — dacă „cursantul” este o ficțiune la nivelul de agregare al eșantionului tău și dacă subgrupurile diferă în formă, precum și în nivel. Nu recurge la ele când ai nevoie de un efect mediu al tratamentului: o soluție cu cinci profiluri în interiorul unui [[rct|studiu randomizat]] al unui [[intelligent-tutoring|tutor adaptiv]] a prezis diferențe la posttest (η² parțial = .27), dar nu a găsit nicio interacțiune condiție × profil (ps ≥ .198).

## Cum o folosește cercetarea

Trei utilizări se repetă.

- **Stabilirea eterogenității înainte de a proiecta pentru ea.** Sondajul lui Kremen și al colegilor pe 395 de manageri din educația ucraineană a folosit LCA centrată pe persoană pentru a arăta că „managerul” este o ficțiune: șase tipologii merg de la cel constrâns de competențe (25.6 la sută, dispus, dar fără deprinderi) la scepticii fără bariere (cea mai mare pregătire, dar 74 la sută neîncredere în IA), iar autorii le citesc ca pe un mandat pentru formare diferențiată.

- **Alinierea între sisteme ca verificare a stabilității.** [[teachers-ai-belief-profiles-talis-2024-2026|Fang și Jin (2026)]] au reținut patru profiluri de convingeri din 40,680 de profesori din 49 de sisteme educaționale (de la indiferenți 6.13% la adeziune cumpătată 56.29%), iar schimbarea referinței de aliniere a lăsat acordul de clasificare la 99.62% — în timp ce utilitatea a ordonat profilurile identic în toate cele 49 de sisteme, iar riscul nu.
- **Recuperarea subgrupurilor pe care o agregare le ascunde.** Acquah și colegii au reținut cinci profiluri de conștiință etică, de la „cuprinzător, foarte ridicat” (26.1 la sută) la „conștiință etică scăzută” (4.5 la sută, beneficență 2.06), o întindere de la puțin peste un sfert din eșantion la sub o douăzecime. Chen și colegii au constatat că scepticii rezistenți raportau o ușurință percepută de utilizare ridicată, dar o intenție comportamentală foarte scăzută — demonstrația cea mai clară că paradoxul ușurință-de-utilizare/intenție este invizibil unui model la nivel de medie.
- **Profilarea calibării, nu a nivelului.** Studiul privind alfabetizarea în IA a profesorilor a aplicat LPA asupra acordului dintre [[self-report-measures|automăsurători]] și măsurătorile obiective, obținând șase profiluri: supraestimare, subestimare, aliniere și un grup scăzut/scăzut concentrat între profesorii fără experiență anterioară de [[ai-literacy|alfabetizare în IA]]. Aici profilurile descriu un tipar între instrumente, nu o bandă de scor.

Profilurile servesc apoi ca variabilă independentă: disciplina a modelat apartenența între profesorii în formare inițială (V al lui Cramér = 0.532, studenții STEM concentrați în „pionierii tehnologiei”), iar apartenența a prezis ulterior [[self-efficacy|autoeficacitate]], epuizare și [[anxiety-and-stress|anxietate față de IA]] în altă parte a literaturii.

## Alegerea numărului de profiluri

Nicio singură statistică nu selectează soluția; reținerea este o judecată făcută din mai multe criterii împreună.

- **Criterii de informare (BIC, AIC).** Mai mic este de obicei mai bine, dar o scădere monotonă semnalează o problemă, nu un câștigător. În studiul managerilor ucraineni, BIC a scăzut monoton în intervalul de la două la șase clase, fără un minim clar, iar autorii își numesc soluția cu șase clase exploratorie pe baza acestor dovezi.
- **Entropia.** O sinteză a certitudinii clasificării, mai aproape de 1 însemnând o atribuire mai curată. Chen și colegii raportează 0.985 pentru patru profiluri; Acquah și colegii raportează 0.816 pentru cinci profiluri, față de 0.929 pentru patru, și sugerează ei înșiși consolidarea pentru o grupare mai stabilă.
- **[[explainable-ai|Interpretabilitatea]] și mărimea profilului.** Studiul de profilare a încrederii în IA a păstrat trei clustere, deși indicele Calinski–Harabasz prefera două, pentru că trei erau interpretabile, și notează că un coeficient de siluetă de 0.288 semnalează o separare slabă sau la limită. Chen și colegii avertizează că cel mai mic profil al lor (14.06 la sută din 128 de cazuri) poate fi instabil, iar cel mai mic profil din studiul ghanez cuprinde doar 23 de studenți, pe care autorii propun să îl fuzioneze.
- **Stabilitatea la reeșantionare.** Stabilitatea bootstrap este verificarea onestă a faptului dacă profilurile ar reapărea într-un eșantion nou: indicele Rand ajustat mediu a fost 0.385 pentru soluția ucraineană cu șase clase, dar 0.989 în 100 de inițializări aleatoare în studiul încrederii în IA — același design nominal, o greutate probatorie foarte diferită.
- **Testele de raport de verosimilitate bootstrap (BLRT)** și testul Lo–Mendell–Rubin sunt însoțitori standard ai BIC și ai entropiei în literatura mai largă a modelării mixte, dar studiile de profilare examinate aici le raportează rareori. Acolo unde o pagină raportează doar BIC și entropie, tratează numărul de clase ca provizoriu.
- Entropia măsoară cât de curat sortează o soluție cazurile, nu cât de mult explică. O analiză a profilului latent al angajamentului a 412 studenți universitari cu [[generative-ai|IA generativă]] a clasificat mai curat la nivel de fațetă decât la nivel de trăsătură — entropie .983 față de .891 — și a returnat aceleași trei profiluri cu ponderi diferite, însă autorii nu raportează nicio validitate predictivă incrementală clară pentru vreun rezultat de angajament. Ei localizează valoarea soluției mai fine în diferențierea și descrierea profilurilor, nu în predicție. Ascuțirea atribuirii și îmbunătățirea predicției sunt realizări separate, și doar a doua justifică preferința pentru un model mai bogat atunci când rezultatul este scopul analizei ([[xia-personality-profiles-ai-engagement-2026|Xia et al., 2026]]).

- **Verificarea raportului de verosimilitate pe care majoritatea studiilor de profilare o omit.** [[ai-attitude-latent-profiles-career-development-2026|Song et al. (2026)]] au reținut patru profiluri (entropie 0.824) din 379 de studenți la afaceri și au raportat decizia Lo–Mendell–Rubin: semnificativă la patru (p = 0.035) și nesemnificativă la cinci (p = 0.376).
- **Reținere apărată cu soluția rivală și cu un test al raportului de verosimilitate.** [[suria-martinez-academic-self-efficacy-motor-disabilities-2026|Suriá-Martínez et al. (2026)]] raportează că o soluție cu patru profiluri s-a potrivit ceva mai bine celor 102 studenți, dar nu a îmbunătățit semnificativ și a lăsat cea mai mică clasă la 12.7 la sută, astfel încât rețin trei profiluri (entropie .89) în locul modelului cu potrivire numeric mai bună. Raportarea soluției pierdute și a ceea ce a descalificat-o este ceea ce face din numărul de clase reținut o judecată pe care cititorii o pot verifica, iar măsura de utilizare a IA cu 12 itemi, construită special pentru studiu și validată pe un eșantion separat de 85 pe care autorii îl numesc preliminar, marchează cealaltă limită a dovezilor sale.
- **Un model constrâns poate fi apărat prin reajustarea lui mai liberă.** López-Costa și colegii au raportat valori p BLRT fixate la aceeași limită inferioară pentru soluții adiacente, așa că testul nu a putut separa cinci profiluri de șase ([[lopez-costa-teacher-ai-data-literacy-profiles-2026|López-Costa, Donate-Beby & Amo-Filvà, 2026]]). Soluția lor cu cinci profiluri provine din compararea unei specificații cu covarianță zero (entropie 0.914) cu una mai liberă care s-a potrivit mai bine (BIC −1409.15 față de −1305.93), dar a lăsat opt profesori în cea mai mică clasă. Atribuirile modale au coincis în 83.06% (indicele Rand ajustat 0.554), motiv pentru care două profiluri periferice au rămas provizorii, iar nu stabilite ca tipuri stabile.

Raportează comparațiile, nu doar câștigătorul: o pagină care spune „am reținut cinci profiluri” fără soluția rivală, fără valorile entropiei și fără mărimea celui mai mic profil nu le oferă cititorilor nicio modalitate de a judeca alegerea.

## Citirea și raportarea rezultatelor și unde merg greșit

Citește un profil după forma sa, precum și după nivelul său. În studiul ghanez, profilurile diferă prin configurația autonomiei, a beneficenței și a echității — cel mai mare îmbină o adeziune puternică la autonomie cu o beneficență mai scăzută —, astfel încât două profiluri pot sta la niveluri generale similare și totuși să ceară o predare diferită.

Patru precauții, fiecare enunțată în paginile sursă:

1. **Profilurile sunt descriptive.** Ele spun cine este în eșantion, nu de ce, iar designurile transversale nu pot arăta stabilitate sau mișcare (studiile cu profesori în formare inițială, cel ghanez și cel de fizică). Doar analizele longitudinale — un studiu de tranziție pe un an și cele trei valuri ale lui Wu — susțin afirmații despre mișcare, și chiar acolo mișcarea este asociere, nu efect de intervenție.
2. **Apartenența este estimată, nu observată.** Cazurile sunt atribuite după cea mai mare probabilitate posterioară, astfel încât indivizii aflați lângă o graniță sunt clasificați cu incertitudine reală; entropia scăzută și valorile slabe ale siluetei înseamnă că granițele trebuie citite ca moi.
3. **Alegerea indicatorilor definește răspunsul.** Profilurile depind în întregime de variabilele care intră în model, astfel încât eterogenitatea pe care studiul nu o măsoară este eterogenitate pe care nu o poate găsi — studiul ghanez a colectat doar genul dintre caracteristicile de fundal și, prin urmare, nu poate spune ce prezice apartenența.
4. **Eterogenitatea detectată nu este cauzalitate detectată.** Nulul profil × condiție din studiul privind tutoratul este memento-ul: profilarea unui rezultat în interiorul unui studiu nu este un test de moderare a tratamentului.

## Implicații pentru IA în educație

1. **Măsoară eterogenitatea înainte de a recomanda o intervenție.** Profilurile plasează în mod repetat un sfert sau mai mult dintr-un eșantion sub media de titlu; proiectează pentru profilurile care există, nu pentru medie.
2. **Preferă metodele centrate pe persoană atunci când livrabilul este diferențierea.** Studiile cu profesori în formare inițială și cu manageri prezintă ambele această deplasare ca pe contribuția lor metodologică, pentru că predictorii medii nu pot dezvălui configurațiile care justifică un sprijin diferențiat.
3. **Raportează integral dovezile de reținere.** Publică comparațiile BIC/AIC, entropia, mărimile profilurilor și o verificare a stabilității și spune deschis când un număr de clase este exploratoriu.
4. **Tratează profilurile ca diagnostice, nu ca etichete.** Un profil este un construct de cercetare cu o graniță estimată, astfel încât un instrument care atribuie indivizi unor categorii numite poartă precauția oricărui instrument de [[educational-measurement|măsurare]] — iar [[differential-effects-across-learner-groups|efectele diferențiate între grupurile de cursanți]] merită scrutarea oricărei analize pe subgrupuri.

## Idei greșite frecvente

- **„Analiza profilului latent descoperă grupuri care există.”** LPA transformă diversitatea cursanților dintr-o afirmație retorică într-o constatare măsurabilă, iar profilurile sunt un **model al unui continuum împărțit la granițe alese**, nu tipuri naturale. Numărul de profiluri este o decizie analitică.
- **„Orice membru al familiei variabilelor latente este potrivit.”** Care anume se folosește **decurge din indicatori**: **LCA pentru indicatorii categorici**, LPA pentru cei continui. Alegerea metodei mai întâi și a indicatorilor apoi face din rezultat un artefact al alegerii.
- **„Profilurile sunt comparabile între studii.”** Chen și colegii au profilat **128 de profesori taiwanezi în formare inițială** pe cinci constructe [[technology-acceptance-model|TAM]]/UTAUT2, în timp ce Acquah și colegii au profilat **509 studenți de licență ghanezi**. Indicatori diferiți în populații diferite nu produc etichete de profil comensurabile.
