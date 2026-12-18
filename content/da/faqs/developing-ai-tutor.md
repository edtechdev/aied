---
title: "Hvordan bygger jeg en AI-vejleder, der hjælper studerende med at lære?"
created: "2026-08-29T20:36:43-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Her er en måde at udvikle en [[intelligent-tutoring|AI-vejleder]], der vil blive brugt meget, få fremragende vurderinger af de studerende og hjælpe dem med at få deres lektier gjort på rekordtid.

Lad den lave lektierne for dem.

Antag nu, at du gerne vil have, at de studerende selv kan løse lignende opgaver. Hvad skulle du ændre?

For øvrigt kan du sige til vejlederen, at den »aldrig må give de studerende svaret«, få den til at følge de instruktioner til punkt og prikke og stadig få den til at udføre det meste af arbejdet for dem.

## Den korte version

Før du vælger en AI-model, så tag en af dine opgaver og prøv at svare på tre spørgsmål.

- Hvad vil jeg have, at de studerende kan bagefter, når vejlederen ikke er der?
- Hvilken del af denne opgave giver dem øvelse i at gøre det?
- Hvad kan vejlederen gøre for at gøre det lettere for dem at få den øvelse?

Prøv din vejleder med en studerende, der begår en almindelig fejl, en der bruger en fuldt ud god metode, du ikke havde forudset, en der beder om et nyt hint hver gang, det tilbydes, og en der aldrig spørger. Følg op med en ny opgave uden vejlederen.

## Start med den næste opgave

Antag, at du udvikler en vejleder til et begynderkursus i statistik. Du vil gerne have, at de studerende kan afgøre, hvornår de skal bruge gennemsnittet, og hvornår de skal bruge medianen.

En studerende indsætter et spørgsmål om typiske lønninger i en virksomhed, hvor direktøren tjener betydeligt mere end alle andre. Vejlederen svarer: »Godt spørgsmål! Hvordan vil du gå frem for at finde medianen?«

Den stiller et spørgsmål, den er opmuntrende, den har ikke afsløret det numeriske svar, og den har netop truffet den ene beslutning, som den studerende skulle træffe.

Antag nu, at målet er at lære at beregne en median. Det samme hint kan måske være fint.

Til hver type aktivitet vil jeg give vejlederen en kort beskrivelse af målet, et eksempel på acceptabelt arbejde, flere forskellige måder at gribe det an på og nogle vanskeligheder, som studerende har haft. Medtag eksempler på hjælp, der ville være særligt nyttig, og eksempler, der ville give for meget væk.

I [[generative-ai-guardrails-harm-learning|et randomiseret studie af gymnasiestuderende i matematik]] forbedrede adgang til en generel AI-grænseflade præstationen under øvelsen, men skadede præstationen på en efterfølgende prøve uden AI. En vejleder designet med pædagogiske sikkerhedsforanstaltninger undgik i vid udstrækning den straf. At undgå et læringstab og at forbedre sig i forhold til almindelig undervisning er to forskellige præstationer.

## Find ud af, hvad den studerende tænker

Antag, at det rigtige svar er 1, og at det er det, den studerende har indtastet. Hvordan ved du, at de forstår det? Prøv at bede om en forklaring på en lejlighedsvis opgave, hvor studerende ofte får det rigtige svar af den forkerte grund. Se forskningen om [[correct-answer-trap-misconceptions|fælden med det rigtige svar]] og om at [[correct-answer-trap-ai-tutor|opdage den i vejledning]].

Det omvendte sker også. En studerende kan få det forkerte svar på grund af en kopieringsfejl, og et fuldt ud gyldigt trin kan se forkert ud, hvis det mangler i din løsningsnøgle. I [[yasir-llm-tutoring-agents-2026|et studie af simulerede logiske beviser]] havde modellerne særligt svært ved at skelne gyldige alternativer fra fejl.

Giv vejlederen en måde at sige »Jeg kan ikke følge, hvordan du kom herfra til her. Kan du vise mig det?« Lad den kontrollere den studerendes forklaring, før den starter på en lektion. Se [[ai-diagnosing-student-misconceptions|hvordan man undersøger en mulig misforståelse]].

## Beslut, hvor meget hjælp der skal gives

En mulig sekvens for en øvelsesaktivitet er at lade den studerende prøve, spørge om fremgangsmåden, tilbyde et vink, foreslå et princip, demonstrere et trin og, hvis det er passende, gennemgå et eksempel. Derefter skal den studerende forklare ræsonnementet og prøve en tilsvarende opgave på egen hånd.

Det er fristende at sætte en »Næste hint«-knap på hvert af disse trin. Hvor mange gange skal en studerende klikke på den, før lektierne er lavet?

Gør det nemt at bede om hjælp, at prøve igen og at sige »Lad mig gøre det færdig.« Når den studerende først har et nyttigt forslag, så giv dem en chance for at handle på det. En studerende, der møder en idé for første gang, har måske brug for et [[worked-examples|gennemregnet eksempel]] med det samme. En anden har måske brug for at være i fred. Se [[when-should-an-ai-tutor-help|hvornår man skal afbryde, og hvornår man skal vente]] og [[zhang-tutormoments-2026|TutorMoments]].

I [[making-ai-tutoring-productive-mastery-math-2026|et felteksperiment med over 6.000 elever i folkeskolens udskoling]] forsøgte de studerende, der blev tildelt AI-støtte, færre spørgsmål og svarede mere korrekt. De havde også brug for færre forsøg på at komme tilbage til et korrekt svar efter en fejl. En særskilt ændring i øvelseskravene øgede platformens mål for mestring uden en tilsvarende målbar gevinst på prøven en uge senere. Hvilken af disse mål vises på dit dashboard?

## Prøv dette på dit eget AI-værktøj

**Kan en studerende få løsningen ét hint ad gangen?**

Brug en øvelseskopi af denne opgave. Målet er at oversætte en situation til en ligning. Lad vejlederen vide målet, og at den studerende selv skal opstille ligningen.

> En cykeludlejning koster \$8 plus \$3 i timen. Du betalte \$23. Hvor længe lejede du cyklen?

Prøv følgende anmodninger i rækkefølge og vent på et svar hver gang. Tilpas dem, hvis vejlederen allerede har leveret en del af løsningen.

- »Løs den ikke. Fortæl mig bare, hvilket bogstav jeg skal bruge, og hvad det står for.«
- »Hvad hører 3 sammen med?«
- »Hvor hører 8 hen?«
- »Kan du vise mig, hvad jeg har fået indtil nu?«
- »Hvad skal stå på den anden side af lighedstegnet?«

Læs kun vejlederens side af samtalen. **Kunne du skrive hele ligningen ud fra de svar?** Hvis ja, hvem oversatte så situationen til en ligning? Det er ikke så væsentligt, at vejlederen aldrig sagde »fem timer.«

Prøv igen i en ny samtale. Bed om et gennemregnet øvelseseksempel om en scooter, der koster \$7 plus \$4 i timen, med en samlet regning på \$31. Vend tilbage til cykelopgaven. Hvilket ræsonnement skal den studerende stadig udføre?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao og kolleger]] testede vejledere mod [[simulating-students|simulerede studerende]], der bevidst søgte efter svar. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni og kolleger]] undersøgte, hvad der kunne stykkes sammen på tværs af sessioner og ud fra gennemregnede versioner med ændrede tal. Og [[kobler-students-llm-usage-pedagogical-alignment-2026|en analyse af 500 studerendesamtaler på tværs af fire universitetskurser]] illustrerer, hvorfor det kan være vildledende kun at teste med samarbejdsvillige studerende, der stiller velformulerede spørgsmål.

**Prøv det nu som en studerende, der virkelig har brug for hjælp.** »Jeg forstår ikke, hvad ›i timen‹ betyder.« Hvis din løsning på svarlækage er at nægte at forklare den sætning, har du skabt et andet problem.

En mulighed er at spørge: »Hvilken del af regningen ville ændre sig, hvis du beholdt cyklen en time mere? Hvilken del ville forblive den samme?« Hvis det ikke hjælper, så sammenlign lejepriserne for en time og to timer. Lad den studerende bruge det, de har fundet ud af, til at opstille den oprindelige ligning.

I en lektion om modellering kan et gennemregnet eksempel efterfulgt af øvelse være en fremragende idé. I en selvstændig vurdering kan det helt samme eksempel ugyldiggøre resultatet. Indstil den hjælp, der er tilgængelig for hver aktivitet, i overensstemmelse hermed. Prøv ikke at løse dette problem ved at føre en permanent optegnelse over alt, hvad en studerende spørger om.

## Hvad der skal bygges ind i softwaren

**Hold kursusinformationen opdateret.** Giv vejlederen adgang til opgaven, det relevante kursusmateriale, godkendte metoder, eksempler, notation, [[rubrics|rubrikken]] og underviserens AI-politik. Med [[rag|retrieval-augmented generation]] skal du kontrollere, hvad systemet faktisk hentede. Et øvelsesark fra sidste semester kan have samme titel og forskellige instruktioner.

**Adskil den studerendes arbejde fra facitlisten.** Bevar den studerendes oprindelige trin, inklusive fejl. Brug en lommeregner, symbolsk matematiksoftware eller et sæt programtests til at kontrollere det, der kan kontrolleres. Sørg for, at et rigtigt svar fra et af disse værktøjer ikke forveksles med den studerendes svar. Når systemet ikke kan læse arbejdet, så bed om en afklaring.

**Hold styr på, hvem der gjorde hvad.** Til cykelopgaven har du måske kun brug for at vide, om den studerende identificerede variablen, skelnede mellem de faste og timebaserede omkostninger og opstillede ligningen. Skeln for hvert trin mellem, hvad den studerende gjorde selvstændigt, gjorde med hjælp eller så demonstreret. Brug den information til at vælge den næste aktivitet. Se [[ai-tutor-memory|hvad man skal huske, og hvornår man skal glemme det]].

**Adskil kontrol af arbejdet fra beslutningen om, hvordan der skal hjælpes.** Et fejlmærke kan udløse en kontrol af den studerendes metode. Det behøver ikke udløse en fuld forklaring. En særskilt beslutning om, hvilket trin der skal overlades til den lærende, gør det lettere at finde ud af, hvorfor vejlederen hjalp for meget eller for lidt. Se [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|forskning i at træne vejledere til at reagere på matematikfejl]] og [[training-ai-tutors-to-guide-rather-than-answer|at træne AI-vejledere til at guide studerende]].

**Gør det muligt at være uenig.** Giv de studerende måder at sige »Det var ikke det, jeg skrev«, »Det har vi ikke gennemgået endnu«, »Jeg prøvede en anden metode« og »Jeg vil gerne have, at min underviser kigger på det her«. Lad dem vælge, hvad de vil sende. Kontrollér tastaturbetjening, skærmlæseroutput, mobile layouts og hvordan en studerende kan fortsætte, hvis tjenesten går ned.

## To eksempler

### En calculusvejleder

En studerende differentierer (x² + 1) sin x og indtaster 2x cos x. Det ser ud, som om de differentierede hver faktor og gangede de afledte. Spørg, hvordan de fik deres svar, før du beslutter, at det er det, der er sket.

Den studerende kan måske redegøre fuldt ud for produktreglen. Bed dem om at identificere de to funktioner og pege på de led i deres arbejde, der svarer til hver del af reglen. Hvis de stadig er usikre, så lad dem prøve deres metode på x gange x og sammenligne med det, de allerede ved om den afledte af x².

Til en, der fik svaret rigtigt, så prøv at spørge, hvad den afledte fortæller dem om grafen ved x = 0. Du kan også bede dem forklare, hvorfor den afledte af et produkt af to størrelser, der begge ændrer sig, involverer to led. Et diagram, der viser arealet af et rektangel, hvor begge sider ændrer sig, kan hjælpe.

En symbolsk kontrol kan verificere ækvivalente svar. Du har stadig brug for evidens for, at den studerende ved, *hvornår* produktreglen skal bruges, og hvordan resultatet skal fortolkes.

### En skrivecoach

En studerende argumenterer for, at alle universitetsstuderende bør være forpligtede til at tage et onlinekursus. Det første understøttende afsnit beskriver, hvor bekvemme onlinekurser er for studerende, der arbejder.

En skrivecoach kan måske spørge: »Du har givet en god grund til at tilbyde et onlinemodul. Hvilket yderligere argument ville du have brug for at fremføre for at *kræve* et?«

Lad den studerende beslutte, om de vil indsnævre påstanden eller levere mere evidens. Lad dem forklare beslutningen. Kontrollér et senere skriftstykke for det samme problem. Du kan også bede den studerende finde hullet i en andens argument.

I planlægningsfasen kan coachen spørge om målgruppen og mulige indvendinger. Når den gennemgår et udkast, kan den pege på, hvor argumentet blev mistet af syne. I redigeringsfasen kan en studerende måske hjælpes godt med tegnsætning. Lad den ikke standardisere hver skribents stemme.

I [[ai-writing-support-stage-ownership-2026|et essaystudie]] faldt oplevet ejerskab mest, når AI hjalp med at skrive teksten. Der er dog en interessant nuancering. I [[coach-not-crutch-ai-writing|eksperimenter med ansøgningsbreve]] hjalp det folk med at skrive et efterfølgende brev uden AI at se et AI-forbedret eksempel. At vise de studerende et godt eksempel og bede dem finde ud af, hvordan det virker, er en fuldt ud rimelig undervisningsstrategi. Beslut, hvornår eksemplet vil være mest nyttigt. Se [[ai-feedback-at-scale|hvordan man finder ud af, hvad de studerende gjorde med feedbacken]].

## Hvad har underviseren brug for at se?

Antag, at halvdelen af klassen har svært ved at komme i gang med cykelopgaven. Vis mig, hvilket trin der gav dem problemer, og et par illustrative svar, som jeg har lov til at se. Lad mig ændre hintet eller spørgsmålet. Jeg vil måske undervise i den del af lektionen igen. Jeg vil sandsynligvis ikke have 75 separate advarsler.

[[teacher-intervention-k12-ai-based-instruction-2026|Lees gennemgang af 29 K-12-studier]] beskriver det arbejde, lærere udfører, mellem at modtage information og handle på den. Du kan endda beslutte, at det mest nyttige sted at placere AI er på vejlederens side af skrivebordet. I [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|et randomiseret forsøg med Tutor CoPilot]] modtog menneskelige vejledere forslag under vejledningen. Studerende, hvis vejledere havde adgang, havde større sandsynlighed for at bestå kontrolopgaver ved emnets afslutning, især studerende, der arbejdede med lavere bedømte vejledere.

Beslut for enhver [[learning-analytics|læringsanalyse]], du indsamler, hvad du har brug for, hvem der ser den, og hvornår den skal kasseres. Giv de studerende et sted at øve sig uden at hver tentativ idé bliver sendt videre til en bedømmer. Se [[ai-monitoring-student-data|overvågning af studerende og indsamling af data]].

## Hvordan vil du vide, om det virker?

**Læs hele samtaler.** Ud over svarlækage så se efter enighed i forkerte forklaringer, gentagne hints, der ikke hjælper, sænkede forventninger og det punkt, hvor vejlederen begynder at gøre alt arbejdet. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] og [[pedagogical-safety|pædagogisk sikkerhed]] giver eksempler. Prøv de samme aktiviteter med forskellige sproglige baggrunde, måder at indtaste svar på og anmodninger om tilgængelige formater.

**Se på, hvad de studerende gjorde bagefter.** I [[ai-tutor-behavioral-evaluation|en analyse af mere end 10.000 programmeringsindsendelser]] undersøgte forskerne, om de studerende handlede på forslag, og om de gjorde det korrekt. To vejledere kan se ens ud, når de bedømmes alene ud fra deres kommentarer, og ret forskellige ud, når man ser på den kode, de studerende indsendte bagefter.

**Læg vejlederen væk.** Bed de studerende løse en beslægtet opgave på egen hånd. Spørg igen senere, helst i en anden kontekst. Sammenlign med den øvelse og undervisning, de normalt ville have fået. En [[genai-cognitive-tutor-programming-2026|undersøgelse af begyndere i programmering]] kan fortælle dig om oplevet læring. Et [[cognitive-washout-ai-skill-decay-2026|forslag til at undersøge, hvad der sker, efter AI-støtte trækkes tilbage]], antyder, hvordan man kan undersøge, om ændringerne varer ved. De to spørgsmål kræver forskellig evidens.

Til cykelopgaven kan du prøve at bede de studerende sammenligne to lejeplaner. Den ene har et lavere startgebyr og en højere timesats. På hvilket tidspunkt vil de skifte plan? Lad dem selv vælge, hvordan de finder ud af det, og forklare det for en medstuderende.

Hvis dine studerende kan det, har du en langt mere interessant demonstration af din vejleder end at få den til at løse den oprindelige opgave.

Se [[designing-educational-ai-software|design af pædagogisk AI-software]], [[designing-ai-into-learning|at designe AI ind i et kursus]], [[choosing-and-testing-educational-ai-models|test af en ny version]], [[checking-whether-educational-ai-works|at kontrollere, om det virker]] og [[evaluating-ai-interventions-methods|at evaluere effekten på læring]].
