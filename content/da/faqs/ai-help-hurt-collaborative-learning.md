---
title: "Hvordan kan AI hjælpe eller skade samarbejdslæring i mit kursus?"
created: "2026-11-24T08:05:00-05:00"
updated: "2026-11-29T04:35:00-05:00"
type: faq
connected_faqs: [group-work-ai, asynchronous-online-courses-ai]
weight: 80
foundations: [human-ai-collaboration]
pedagogy: [collaborative-learning, problem-based-learning, project-based-learning, metacognition, self-regulated-learning, scaffolding, sociocultural-learning]
technology: [generative-ai, conversational-ai, llm, pedagogical-agent]
assessment: [group-work, peer-assessment, process-oriented-assessment]
methods: [meta-analysis-systematic-review, qualitative-research, mixed-methods-research]
audience: [instructors, instructional designers]
level: [higher ed, k 12]
confidence: medium
contributors: [editor]
translation_of: faqs/ai-help-hurt-collaborative-learning
source_updated: "2026-11-26T04:20:00-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

To studerende afleverer en grupperapport, som ingen af dem kan forklare. En tredje gruppe producerer en flad konsensus, som ingen argumenterede imod, fordi det hurtigste plausible svar kom først, og værktøjet gjorde det nemt at holde op med at lede. En fjerde kører hele sin forhandling i ét delt chatvindue, og du kan ikke afgøre, om de tænkte sammen eller satte prompts i kø.

Det ærlige svar er, at evidensen understøtter fordelene ved AI i samarbejdslæring og lader de fleste risici forblive konceptuelle. Det, der er godt underbygget, er, at AI kan fremskynde koordinering, levere idéer, give feedback og sænke barrieren for at deltage i en diskussion. Det, der er meget mindre etableret, er, at den beskytter den interaktion, som disse gevinster afhænger af, og det stærkeste designsignal i litteraturen er, at effektivitet og interaktionstab kan være den samme mekanisme ([[wei-perkins-genai-student-collaboration-scoping-2026|Wei og Perkins, 2026]]). Det brugbare spørgsmål er derfor ikke, om AI skal tillades, men hvor i gruppens arbejde den tænker, og hvor den kun flytter tekst rundt.

Det følgende handler om hvad og hvorfor: hvad forskningen viser, hvor stærk hver påstand er, og hvordan du kan se, hvilket mønster din gruppe er i. [[group-work-ai]] svarer på, hvad du skal gøre ved det i selve opgaven — formuleringen af briefen, AI-brugserklæringen, sekvensen og rubrikken.

## Den korte version

**1.** Gevinsterne er målt; de fleste skader er argumenteret. Gruppeviden, idégenerering, reflekterende tænkning, koordinering og feedback er empirisk understøttet. Bekymringer om privatliv, gennemsigtighed, bias og nøjagtighed diskuteres for det meste konceptuelt.

**2.** Støtte virker, når den er kognitiv, på gruppeniveau, kortvarig og styret af systemet eller læreren. Det er den profil, der gav effekter på tværs af 83 samlede studier, og dens modsatte er den profil, der ikke gjorde.

**3.** Gevinsten og tabet deler en mekanisme. AI komprimerer den forhandling, der skaber fælles forståelse, så hastighed og interaktionstab ankommer sammen, medmindre forhandlingen genopbygges som påkrævet arbejde.

**4.** Uigennemsigtighed er mere et synkronitetsproblem end et værktøjsproblem. Synkrone grupper, der deler én grænseflade, forhandler åbent om værktøjet; asynkrone grupper prompter privat og renser outputtet, før de deler det.

**5.** Homogenisering er den stille risiko. Mere innovative forslag pr. anmodning hævede ikke deltagernes samlede innovativitet, og idéerne konvergerede mod et smallere sæt.

**6.** En agent kan ændre, hvem der taler; den ændrer sjældent, hvad gruppen beslutter. Promptning starter overvågning og fuldfører ikke arbejdet.

## Hvad den samlede evidens viser

[[gao-adaptive-support-collaborative-learning-meta-2026|Gao et al. (2026)]] samlede 83 eksperimentelle og kvasi-eksperimentelle studier af adaptiv støtte i [[collaborative-learning|samarbejdslæring]], rapporteret i 80 artikler mellem 2004 og 2023, og fandt en middel positiv effekt. Gevinsterne var ujævne på en måde, der svarer til, hvad undervisere faktisk vil have: store for individuel viden, middel for gruppeprodukter og gruppeprocesser, små for affekt og fraværende for oplevet kognitiv belastning.

De betingelser, der adskilte stærke fra svage interventioner, var konsistente:

- **Kognitive udløsere slår sociale eller affektive.** Forhåndsviden og fejlmønstre gav effekter; at overvåge, hvordan studerende havde det, gjorde ikke.
- **Gruppens fælles aktivitet slår individet.** Støtte rettet mod, hvad gruppen laver sammen, klarede sig bedre end støtte rettet mod dens medlemmer.
- **System- eller lærerkontrol slår elev- og fælleskontrol.** At værktøjet eller læreren besluttede, hvornår støtten ankom, virkede bedre end at overlade det til de studerende.
- **Korte episoder slår lange implementeringer.** Kortvarig adaptiv støtte klarede sig bedre end både enkeltsessioner og implementeringer, der varede en måned eller mere.

Læs det som en designbrief snarere end som en dom. Støtte, der udløses af, hvad medlemmerne ved, rettes mod deres fælles arbejde, ankommer kortvarigt og derefter trækker sig tilbage, er den profil, der gav effekter.

## Hvorfor hjælpen og skaden deler en mekanisme

[[wei-perkins-genai-student-collaboration-scoping-2026|Wei og Perkins (2026)]] gennemgik 18 engelsksprogede studier publiceret mellem januar 2023 og marts 2025. De rapporterer fordelsiden som empirisk understøttet og risksiden som for det meste konceptuel, med mest forskning på kort sigt og lidt longitudinelt arbejde om gruppedynamik eller kognitiv udvikling.

Det bærende fund er en afvejning, ikke en liste. Gruppearbejde blev mere effektivt med reduceret behov for kommunikation, forhandling og kollektiv meningsskabelse. Effektivitetsgevinst og interaktionstab kan være den samme mekanisme, hvilket betyder, at du ikke kan tage hastigheden uden tabet, medmindre du bygger forhandlingen ind igen som påkrævet arbejde.

Den ene sætning afgør de fleste af de designspørgsmål, der følger. Det er også grunden til, at svaret ikke er »mere AI« eller »mindre AI«: den samme brug kan hjælpe en gruppe med at producere bedre materiale og samtidig udhule den proces, der gjorde materialet til deres.

## Hvor skaden er etableret, og hvor den kun argumenteres

Skadesiden er tyndere som evidens og tykkere som risiko, og forskellen betyder noget, når du skal forsvare et designvalg over for en kollega.

**Etableret: interaktionstab.** AI-formidlet kommunikation komprimerer forhandling og kollektiv meningsskabelse. Gruppen når et sammenhængende output, mens den bruger mindre af den samtale, der skaber et.

**Etableret: uigennemsigtighed i asynkront arbejde.** [[xu-genai-collaborative-space-2026|Xu et al. (2026)]] observerede og interviewede 27 videregående studerende gennem en linse af distribueret kognition, og kontrasten løber langs synkronitetslinjen. I synkrone grupper, der arbejdede i én delt generativ AI-grænseflade, opretholdt teams fælles bevidsthed, konstruerede prompts sammen, behandlede chatten som fælles ekstern hukommelse og forhandlede åbent om værktøjets rolle. I asynkront teamarbejde brugte studerende værktøjet individuelt og omskrev eller fjernede mærkningen af output, før de delte det, så AI'ens indflydelse på beslutninger blev uigennemsigtig og svær at spore. Samme studerende, samme værktøj, forskellig synlighed.

**Delvist etableret: homogenisering og udlicitering.** Den randomiserede evidens, Wei og Perkins trækker på, viste, at AI producerede mere innovative forslag uden signifikant at hæve deltagernes samlede innovativitet, samtidig med at den homogeniserede idéer og indbød til [[cognitive-offloading|kognitiv udlicitering]]. En gruppe kan konvergere hurtigere mod et smallere sæt svar, hvilket ser ud som god koordinering.

**Argumenteret, ikke vist: moderationsfælden.** En agent, der bedes om at regulere gruppen, kan starte processen og mislykkes med at fuldføre den. [[roberts-triggers-regulation-agent-supported-collaborative-learning-2026|Roberts et al. (2026)]] gav 14 grupper af lærerstuderende prompts under en 60-minutters undersøgelsesopgave: grupperne indledte en vis regulering efter 55 % af prompterne, men en fælles strategisk ændring fulgte kun i 9 ud af 58 tilfælde, med 7 % delvist. Prompter om at mangle et fælles perspektiv blev mindst accepteret og vakte åben forsvarsadfærd. [[chen-genai-team-moderator-cscl-shared-regulation-2026|Chen et al. (2026)]] testede en lignende idé mere positivt: over 16 uger med 64 bachelorstuderende hævede en adaptiv agent for [[self-regulated-learning|socialt delt regulering]] ligheden i deltagelse i forhold til statiske arbejdsark, men ikke samtalens intensitet.

## Hvilke roller ændrer interaktionen

Roller betyder mere end tilladelse, fordi en rolle afgør, hvad værktøjet gør ved samtalen. Fire er dokumenterede.

**Idégenerering og alternativer** er den oftest rapporterede fordel, og [[llm-critical-thinking-teamwork-review|Martínez-Peláez et al. (2025)]] tilføjer en nyttig omvending: store sprogmodeller returnerer ofte ufuldstændigt eller forkert materiale, hvilket tvinger studerende til at betvivle, verificere og forbedre det i stedet for at acceptere det. Fordelen afhænger af verifikationssvaret, ikke af outputtet.

**Tilsigtet uenighed** er det mindst intuitive og det bedst dokumenterede. [[genai-counter-learner-groupthink-2025|Wiss et al. (2025)]] satte tolv tværfaglige teams sammen i en virtuel [[problem-based-learning|problembaseret læring]]-session med en agent, der var promptet til at injicere kontroversielle synspunkter og modvirke gruppetænkning. På tværs af 158 respondenter fra syv kandidatprogrammer inden for sundhedsfagene rapporterede studerende forbedret gruppedynamik, stimuleret kritisk tænkning og engagement samt begrænset gruppetænkning.

**Metakognitiv stilladsering af processen** er der, hvor evidensen er mest betinget. [[ai-project-hybrid-learning-self-regulated-2026|Priyambudi et al. (2026)]] kortlagde forudseenhed, udførelse og selvrefleksion på projektfaser, med AI som stilladsering og kognitiv samtalepartner snarere end indholdskilde. Deres udgangspunkt er det brugbare: blandt 65 studerende i engelsk litteratur lå selvreguleret læring i gennemsnit på 2,21 på en 4-punkts-skala, kun 24,4 % satte læringsmål, og 17,8 % evaluerede sig selv. De rettede værktøjet mod faser, som studerende allerede sprang over.

**Tilhørighed er det, værktøjet ikke leverer.** [[kaya-ssrl-sdt-chatgpt-mathematical-modeling-2026|Kaya og Yildiz Durak (2026)]] klassificerede 18 ChatGPT-4o-formidlede matematiske modelaktiviteter mod [[sociocultural-learning|socialt delt regulering]] og [[self-determination-theory|selvbestemmelsesteori]] og fandt, at værktøjet tjente kompetence og autonomi, men kom til kort i tilhørighed. Det behov, der mest sandsynligt forbliver udækket, er det, ingen navngiver, hvilket er et argument for at få gruppen til at tale om værktøjet i stedet for blot at bruge det.

## Hvordan du ser, hvilket der sker i dit kursus

Du behøver ikke et studie for at se mønsteret. Disse fem signaler peger på bestemte mekanismer, og hvert har et lille svar, der koster én lektion.

**Samtalen gentager chatten.** Medlemmer gentager output i stedet for at argumentere imod det, og forskellige grupper når frem til den samme formulering. Det er homogenisering, og svaret er en uenighedsfase med en påkrævet artefakt.

**Det første plausible svar afslutter diskussionen.** Ingen holder et mindretalssynspunkt længe nok til at teste det. Det er den gruppetænkningsrisiko, Wiss et al. designede imod, og svaret er at udpege ét medlem til at argumentere for den anden side.

**Prompter accepteres, og intet ændrer sig.** De studerende er enige om, at gruppen er ufokuseret, og fortsætter så på samme måde. Roberts et al. målte præcis dette gab, og svaret er en beslutningsartefakt snarere end endnu en prompt.

**Ingen nævner værktøjet, når de taler om arbejdet.** Gruppen diskuterer indhold og aldrig assistentens rolle. Kaya og Yildiz Duraks tilhørighedsgab peger her, og svaret er fem minutter om, hvad værktøjet er til.

**Parallel privat promptning, renset før deling.** Det er den asynkrone fejl, Xu et al. dokumenterede, og den er usynlig i slutproduktet. Svaret er en delt promptlog eller et synkront kontrolpunkt.

For opgaveniveau-versionen af disse svar — hvad der skal stå i briefen, hvad erklæringen spørger om, hvordan faserne sekventeres, og hvad der skal i rubrikken — se [[group-work-ai]].

## Hvor evidensen er tynd

- **Ingen kontrolsammenligninger.** Intet her tester en AI-tilladt gruppe mod en AI-fri gruppe på samarbejdsudfald, så designanbefalingerne er slutninger fra mekanisme, ikke målte effekter.
- **Risksiden er for det meste konceptuel.** Wei og Perkins er eksplicitte om, at bekymringer om privatliv, gennemsigtighed, bias og nøjagtighed diskuteres mere, end de demonstreres.
- **Stikprøverne er små og fra enkeltkurser.** 27 studerende, 14 grupper, 64 bachelorstuderende, 158 spørgeskemarespondenter, 65 studerende: det er mønstre, du kan teste mod dit eget kursus, ikke fordelinger, du kan forvente.
- **Korte horisonter.** De fleste studier løber fra én session til ét semester, og ingen følger en årgang længe nok til at vise, om samarbejdsvaner overføres til arbejde uden værktøjet.
- **Agentstudier måler oplevelse lige så meget som adfærd.** Wiss et al. rapporterer, hvad studerende sagde om gruppedynamikken; Roberts et al. kodede, hvad grupperne gjorde. Læs dem som forskellige slags påstande.

## Hvor du kan gå videre

[[group-work-ai]] er den ledsagende side: den omsætter mekanismen ovenfor til brief-formulering, en afleveret AI-brugserklæring, en sekvens der modstår opdeling, og rubriklinjer. [[collaborative-learning|Samarbejdslæring]] bærer den underliggende forskning i, hvad der gør gruppearbejde produktivt, [[metacognition|metakognition]] og [[self-regulated-learning|selvreguleret læring]] dækker de individuelle kapaciteter, gruppen trækker på, og [[online-teaching-and-learning|online undervisning og læring]] og [[asynchronous-online-courses-ai|asynkrone onlinekurser]] dækker det format, hvor AI-brug bliver usynlig hurtigst.
