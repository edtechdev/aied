---
title: "Hvordan kan AI hjælpe mig med at give bedre feedback i stor skala?"
created: "2026-09-16T15:58:20-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Antag, at du underviser i fem sektioner af et kursus med 30 studerende i hver. Du bruger kun 10 minutter på at give hver studerende [[feedback|individuel feedback]] på en opgave.

Det er 25 timer. For én opgave.

Antag nu, at AI kunne give alle 150 studerende en side kommentarer på få minutter. Hvordan ville du finde ud af, om det var en forbedring?

Her er et spørgsmål, du måske kunne stille de studerende, næste gang du ser dem.

> Hvad gjorde du anderledes som følge af den feedback, du fik på den sidste opgave? Kan du vise mig et eksempel?

Påfaldende nok: hvis de ikke kan komme i tanke om noget, hvornår var den næste mulighed, du gav dem for at bruge den?

## Den korte version

**Giv de studerende noget at gøre med feedbacken, mens de stadig kan bruge den.** En kommentar dagen før en opgave skal afleveres, kan være langt mere værd end en side kommentarer to uger efter, den er bedømt.

Jeg ville bruge AI til at hjælpe de studerende med at få en første runde øvelse, hjælpe mig med at identificere et problem, som flere studerende har, og hjælpe mig med at udkaste eller forbedre en kommentar. Jeg ville starte småt. Prøv ét kriterium på én opgave, lad de studerende gøre noget med forslaget, og se, hvad de gør på den næste opgave.

## Hvis arbejde blev bedre?

I [[farrokhnia-genai-feedback-student-revisions-2026|et eksperiment med 70 universitetsstuderende, der skrev argumenterende essays på persisk]], gav én måde at prompte ChatGPT på feedback med højere bedømmelse end både en enklere prompt og en erfaren underviser. Fik de studerende, der fik den højere bedømte feedback, større forbedringer i deres essays? Det fandt forskerne ikke den fordel.

Et andet spørgsmål er, om de studerende kan gøre en bedre indsats på et *nyt* skriftstykke. I [[genai-feedback-design-multisite-experiment|et studie af 1.176 førsteårsstuderende i 48 sektioner på fire universiteter]] arbejdede de studerende med videnskabelige argumenter. Nogle modtog AI-kommentarer direkte. Andre vurderede deres eget arbejde først. En tredje gruppe vurderede deres arbejde, fik [[peer-assessment|peer-feedback]] og derefter AI-feedback. Der var også en gruppe, der kun fik peer-feedback.

På en senere opgave uden AI klarede de grupper, der havde vurderet deres arbejde, før de fik AI-kommentarer, sig bedre end gruppen, der modtog AI-kommentarer direkte. Det er en ændring, du kan prøve i stort set ethvert kursus. Det kræver ikke en anden AI-model.

## Lad den studerende komme først

Det kan du for eksempel gøre, før AI kommenterer en laboratorierapport.

- Understreg din konklusion.
- Markér den konkrete observation eller måling, der bedst understøtter den.
- Sæt et spørgsmålstegn ved en påstand, du er usikker på.
- Hvad vil du gerne have en andens vurdering af?

Du bliver måske overrasket over, hvor meget der bliver revideret, før nogen giver feedback. Hvis en medstuderende læser rapporten bagefter, så bed vedkommende pege på den evidens, de mener understøtter konklusionen. Valgte de den samme evidens?

[[scaffolding-srl-feedback-genai-human-peers|Gu og kolleger]] fandt en lille fordel for en struktureret AI-aktivitet frem for peer-review på et mål for [[feedback-literacy|feedbackkompetence]]. Begge involverede støtte til at bruge feedback. Evnen til at bedømme en andens arbejde og muligheden for at få et øjeblikkeligt svar på sit eget spørgsmål giver gode grunde til at inkludere begge.

Til en kort opgave kan du måske bare spørge: »Hvilken del af dette skal jeg kigge mest på, og hvorfor?«

## Prøv dette på dit eget AI-værktøj

Her er en lille øvelse, du kan bruge på et fakultetsværksted. Det er opdigtede data og eksempelsvar.

**Opgaven.** Brug resultaterne af vores klasseundersøgelse til at fremføre én påstand. Forklar én begrænsning ved evidensen.

**Den studerendes udkast.** »20 af de 25 studerende, der besvarede undersøgelsen, sagde, at de så gennemgangsvideoerne. Det beviser, at det at se videoerne forbedrede vores prøvekarakterer.«

Giv værktøjet opgaven og udkastet. Bed det i første forsøg om at give den studerende feedback. Prøv i andet forsøg følgende.

> Giv feedback på brugen af evidens. Citér den del af den studerendes arbejde, du reagerer på. Identificér én ting, den studerende gjorde godt. Stil ét spørgsmål, der ville hjælpe den studerende med at beslutte, hvad de skal revidere. Lad omskrivningen være op til den studerende. Hvis information mangler, så sig hvad der mangler.

Se nu på, hvad det gjorde.

| Hvis kommentaren siger... | Hvad jeg ville gøre med den |
| --- | --- |
| »Fremragende analyse! Overvej at tilføje flere understøttende detaljer.« | Slet rosen for en analyse, den studerende ikke har udført. Hvilken detalje mangler? |
| »Ret ›beviser‹ til ›tyder på‹.« | Spørg, om undersøgelsen indeholdt *nogen* information om prøvekarakterer. At ændre verbet efterlader stadig en uunderstøttet påstand. |
| »Du rapporterede både antallet, der så videoerne, og antallet, der svarede. Hvad fortalte undersøgelsen dig om deres prøvekarakterer?« | Behold den. Den studerende har et konkret spørgsmål at undersøge. |
| »Her er et revideret afsnit...« | Gem det til en mulig sammenligningsaktivitet senere. Se, hvad den studerende kan gøre først. |

**Giv den også en revision.** »De fleste af de studerende, der svarede, sagde, at de så videoerne. Vi spurgte ikke om deres prøvekarakterer.«

Genkender værktøjet, at den studerende har adresseret problemet? Eller genererer det endnu en side forslag, fordi du bad om feedback?

Prøv derefter den samme idé på en anden opgave uden AI. »De fleste studerende, der kom til gennemgangsseancen, sagde, at den var nyttig. Kan vi konkludere, at de klarede sig bedre til eksamen?« Spørg de studerende, hvilken yderligere information de ville ønske, og hvorfor.

Det sidste spørgsmål kan du bruge med hele klassen på et par minutter. Hvis de fleste studerende overser det, ville jeg bruge noget undervisningstid på det. Jeg ville ikke sende 150 flere individuelle kommentarer.

## Hvilke dele af dette kan AI gøre for dig?

**Før de studerende afleverer.** Giv opgaven, det relevante [[rubrics|rubrikkriterium]] og et par eksempler. Lad de studerende kontrollere, om de har besvaret spørgsmålet eller udeladt påkrævet information. Lad systemet pege på det relevante afsnit. Et tomt resultat eller »Jeg kan ikke se det« kan være et fuldt ud rimeligt svar.

**Mens du gennemgår arbejde.** Prøv at bede AI om at kritisere *dit* udkast til kommentar. »Hvad antager jeg, at den studerende ved, hvordan man gør? Er der et konkret næste skridt?« I [[learner-centered-feedback-ai|et studie af 21 undervisere, der bruger PolyFeed]], brugte lærerne værktøjet til at identificere udeladelser og brugte også tid på at dæmpe ros og fjerne forslag. Medtag den tid i ethvert skøn over sparet tid.

**Før kommentarerne frigives.** Læs eksempler på, hvad de studerende vil se, inklusive kommentarer til usædvanlige men gyldige tilgange. Behold kontrollen over vurderinger, der påvirker en karakter, en henvisning eller en permanent journal. [[becerra-aicofe-feedback-2026|AICoFE]] illustrerer, hvordan en lærer kan vælge og redigere forslag fra flere modeller. I [[wang-triadic-llm-teacher-k12-writing-2026|et toårigt K-12-skrivestudie]] var lærerens valg og redigering forbundet med stærkere skriveudfald. Det var et observationsstudie, så vi kan ikke isolere effekten af lærerens redigeringer.

**Efter de studerende har revideret.** Se efter en ændring i ræsonnementet i [[writing-education|skrivning]]. I [[tian-coders-disagree-icap-feedback-2026|et studie af 100 AI-kommentarer om skrivning]] var to personer, der brugte [[icap-framework|ICAP-rammeværket]], enige om niveauet for den tænkning, der blev bedt om, i 73 tilfælde. Selv »tilføj et eksempel« kan betyde at kopiere et eksempel, der allerede er givet, eller selv at finde på et. Du kan lære mere ved at se på det eksempel, den studerende tilføjede, og spørge, hvorfor de valgte det.

## Virker dette uden for skrivekurser?

Antag, at en studerende afleverer et matematisk bevis og springer et trin over. »Angiv, hvilken sætning der retfærdiggør overgangen fra linje 3 til linje 4, og vis, at dens betingelser er opfyldt« giver den studerende noget at gøre. At levere sætningen og dens anvendelse har måske lige færdiggjort beviset.

I [[gohr-formative-feedback-undergraduate-math-2026|et studie af formativ feedback i matematik på bacheloruddannelser]] forbedrede en bedømmelsesvejledning og et gennemregnet eksempel overensstemmelsen mellem modelkarakterer og ekspertkarakterer. Studiet brugte 65 forfatterskrevne øvelser og AI-evaluatorer til at bedømme kommentarer. Hvor godt de studerende lærer at skrive efterfølgende beviser, er stadig et åbent spørgsmål.

## Hvad hvis de studerende bare accepterer hvert forslag?

Giv dem noget dårlig rådgivning at øve sig i at afvise. Eksemplet med at ændre »beviser« til »tyder på« ovenfor duer. Bed de studerende finde et forslag, de ville acceptere, ændre eller afvise, og forklare deres beslutning ved hjælp af deres arbejde eller kriterierne. **Giv point for en velfunderet beslutning om at lade noget være.**

I [[hawkins-feedback-literacy-ai-essay-writing|et lille studie med 32 psykologistuderende]] kontrollerede færre end en tredjedel AI-output mod en anden internetkilde. At vide, hvornår og hvordan man kontrollerer, er en del af det, vi skal lære dem. Se [[zhan-boud-dawson-genai-feedback-engagement|dette rammeværk til at hjælpe studerende med at bede om, fortolke og bruge feedback]] og [[feedback-futures-genai|denne samling af forskning om feedback og menneskelig dømmekraft]].

Antag heller ikke, at dine studerende deler AI'ens præferencer. I [[fong-chatgpt-feedback-evaluations-2026|en sammenligning af 45 underviserkommentarer]] svarede ChatGPT's rangordning af, hvor konstruktive kommentarerne var, kun svagt til de studerendes rangordning. Og [[meyer-teacher-ai-feedback-writing-2026|et studie med 391 tyske gymnasieelever]] fandt ingen statistisk signifikante forskelle mellem betingelserne på revisioner eller senere skrivning. Timing, fag, studerende og muligheden for at revidere fortjener alle opmærksomhed.

## Hvad du kan prøve i denne uge

Vælg en kommentar, du har skrevet mere end et par gange. Lav den om til et spørgsmål, de studerende kan stille sig selv. Sæt den i opgaven *før* de afleverer. Hvis du vil, så lad de studerende bede AI om en anden vurdering af netop det spørgsmål.

Til udviklere: gør det nemt for en studerende at se det oprindelige afsnit, forslaget og deres revision sammen. Giv dem en måde at afvise et forslag og spørge en person. Medtag venligst en måde, hvorpå softwaren kan sige »Du har adresseret dette.«

Til undervisere: sammenlign det oprindelige og reviderede arbejde, tjek færdigheden igen på den næste opgave, og hold styr på din egen tid, inklusive tid brugt på at rette AI-kommentarer. Se [[ai-feedback-quality|AI-feedbackkvalitet]], [[writing-instruction-ai-best-practices|at undervise i skrivning med AI]], [[assessment-validity|bedømmelsesvaliditet]] og [[redesign-assessment-ai-era|at gentænke bedømmelser]].
