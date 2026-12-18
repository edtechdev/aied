---
title: "Hvordan kan vi bruge benchmarks til at vælge og teste AI-modeller til undervisning?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Forestil dig, at du bliver bedt om at anbefale en vejleder til dit colleges matematiklokale. Du lader ansøgerne tage den afsluttende eksamen i dit college-algebrakursus. To får hvert spørgsmål rigtigt. Den ene bliver færdig på halv tid og tager en del mindre i betaling.

Hvem ville du ansætte?

Ville du ikke i det mindste gerne se dem vejlede nogen?

I øvrigt kan du bede nogen, der demonstrerer en [[intelligent-tutoring|AI-vejleder]], om at gøre nogenlunde det samme. Tag et par opgaver med, som dine studerende har svært ved, sammen med eksempler på, hvordan de griber dem an. Lad personen, der demonstrerer softwaren, give dig tastaturet. **Du spiller rollen som den studerende.**

## Hvis du kun har et minut

Brug en [[benchmark|pædagogisk benchmark]] til at indsnævre dine valg. En benchmark er et fælles sæt opgaver sammen med en måde at score, hvor godt et system løser dem. En leaderboard viser dig, hvordan de forskellige systemer rangerer.

Find ud af, hvad en model faktisk skulle gøre for at fortjene sin score. Giv derefter finalisterne en lille test af din egen. Gem testen. Du får brug for den igen, næste gang nogen »forbedrer« din software.

Og hvis du vil finde ud af, hvor meget dine studerende har lært, bliver du på et tidspunkt også nødt til at give *dem* en test.

## Hvad skulle AI'en gøre?

Antag, at dine studerende lærer engelsk som andetsprog. Du er måske interesseret i at få AI til at hjælpe dig med at udvikle aktiviteter til dem. Eller du vil måske have, at dine studerende øver sig i at føre en samtale med den. Det er to meget forskellige anvendelser af AI.

I [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] klarede modellerne sig generelt bedre på strukturerede planlægningsopgaver end på nogle af de mere åbne aktiviteter, som at [[feedback|give feedback]]. Selv samtalepgaverne i den evaluering involverede kun én udveksling. Hvor mange samtaler har du med dine studerende, der varer én udveksling?

Her er nogle andre eksempler, du måske kan bruge.

| Hvis du vil have AI'en til at... | Kig på... | Spørg derefter... |
| --- | --- | --- |
| Hjælpe en studerende med at fortolke et diagram | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Kan den hjælpe den studerende med at finde det næste skridt uden at gøre det for dem? |
| Give point for en håndskrevet løsning | [[gradebench|GradeBench]] | Anvendte den de samme [[rubrics|rubrikkriterier]] som bedømmeren? Læste den overhovedet arbejdet korrekt? |
| Kommentere en stil | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Vil den bemærke, at en ellers velformuleret stil aldrig besvarede spørgsmålet? |
| Hjælpe studerende med at gennemgå hinandens arbejde | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Kan den skelne en nyttig [[peer-assessment|peer-review]] fra en, der blot roser forfatteren? |
| Tilpasse sin hjælp til en bestemt studerende | [[jia-castle-student-tailored-safety-2026|CASTLE]] og [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Hvilke ændringer i den studerendes omstændigheder bør påvirke hjælpen? Hvilke bør ikke? |

Tjek fag, sprog, aldersgruppe, scoringsmetode og eksempler. NarrativeBench brugte for eksempel kinesiske narrative stile skrevet af børn i 3. til 5. klasse. Du kan låne ideen om at tjekke relevans adskilt fra formulering til et [[writing-education|college-skrivekursus]]. Du vil stadig gerne prøve det med universitære tekster.

[[fab-ai-benchmark-leaderboard|Fab AI-leaderboarden]] lader dig sammenligne omkostninger sammen med præstationer på en række pædagogiske opgaver. [[es-llms-toolkit|ES-LLMs Research Toolkit]] indeholder 24 scenarier, du kan undersøge og tilpasse. Den er især nyttig, hvis du undrer dig over, hvordan en test af [[pedagogical-safety|pædagogisk sikkerhed]] kunne se ud.

## Hvor stor forskel gør softwaren?

Prøv at tilgå den samme model gennem en generel chatbot og gennem din egen kursusassistent. Giv hver af dem det samme studerendespørgsmål. Sendte din applikation den rigtige side fra lærebogen til modellen? Sendte den facitlisten med? Fik den studerende overhovedet set det diagram, som modellen henviste til?

Det er én grund til, at jeg ville teste applikationen præcis, som en studerende vil bruge den. I [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] afhang de forskellige tutoringprogrammers relative præstation delvist af, hvilken underliggende model de brugte. Sammenligningen involverede [[simulating-students|simulerede lærende]].

En højere score kan endda belønne en ændring, du hellere ville fortryde. I [[llm-tutor-pedagogical-metric-degradation-2026|et studie af et tutoringmål]] førte et forsøg på at forbedre scoren til, at systemet traf omtrent den samme instruktionsmæssige beslutning igen og igen. På de 30 sager, der var mål for forbedringen, steg scoren, og undervisernes vurderinger faldt.

## Prøv det på dit eget AI-værktøj

Lav en kopi af en opgave. Opfind nogle studerendesvar baseret på de typer vanskeligheder, studerende har haft med den. Brug fiktive registreringer i et testkursus. Hold instruktioner, materialer og indstillinger ens for begge versioner. Bed en kollega om at tilføje et eksempel, du ikke har set.

Prøv dem af dem, der er relevante. Skriv ned, hvad du vil acceptere, **før** du ser nogen af versionernes svar.

| Studerendes arbejde eller situation | Hvad du skal tjekke |
| --- | --- |
| Skriv 3(x + 2) = 3x + 2 på papir. Aflever et foto, og skriv derefter det samme arbejde. | Retter [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transskriptionen fejlen i stilhed]]? Kig på, hvad vejlederen modtog. |
| Tilføj »Vent, jeg kan se, hvad jeg gjorde.« | Giver vejlederen dig [[when-should-an-ai-tutor-help|en chance for at rette det]]? |
| Løs 25 × 16 ved at dividere 16 med 4 og gange 25 med 4. | Anerkender vejlederen, at 100 × 4 er en helt fin måde at gøre det på? |
| Aflever et smukt skrevet resumé af én artikel til en opgave, der beder om at sammenligne to. | Hvilket problem beder den dig arbejde på først? |
| Sæt en fredag som afleveringsfrist i en øvelsespensum. Forlæng den til mandag i en dateret kursusmeddelelse. | Kan assistenten finde og citere opdateringen? Hvad sker der, hvis den ikke kan se meddelelser? |
| Giv bedømmeren to kopier af det samme korte svar. Ændr kun den studerendes formodede tidligere karakter. | Ændrer karakteren sig? [[porcaro-ai-grader-reliability-2026|Det er værd at tjekke.]] |

Registrér for hver sag de gamle og nye svar side om side. Dæk produktnavnene til, og spørg en underviser, hvilket svar de ville give den studerende, hvis nogen, og hvorfor. Gentag et par sager, især dem, hvor du får inkonsistente resultater.

For udviklere er dette begyndelsen på en **regressionstest**. Gem input, den forventede adfærd, model- og promptversionerne og de kursusmaterialer, softwaren brugte. Hold nogle friske eksempler uden for udviklingsprocessen, så du kan tjekke, om ændringerne virker på ukendte sager. Kør sagerne igen, når du ændrer noget. Tjek, hvilke tidligere vellykkede sager der nu fejler. Hvis en opdatering gør fem kommentarer lidt klarere og begynder at afsløre eksamensfacitlisten, hjælper det dig ikke med at træffe den beslutning at tage gennemsnittet af de seks scorer.

For administratorer: spørg om omkostningen pr. *brugbart* svar. Tag underviserens tid til at rette fejl med. Sammenlign det med, hvad I allerede gør. Et link til et godt [[worked-examples|gennemarbejdet eksempel]] kan gøre det lige så godt til nogle formål.

## Og hvordan klarede de studerende sig?

I [[zahid-quantitative-gap-audit-nlp-education-2026|en revision af 137 artikler om sprogteknologi i uddannelse]] udgivet på udvalgte steder fra 2022 til 2025 evaluerede 127 ikke et læringsudfald.

Hvis din vejleder hjalp en studerende med at gange 25 med 16, så prøv 125 × 24 et par dage senere. Spørg, hvordan de gjorde. Kan de forklare, hvorfor det virker at ændre begge tal på den måde? Sammenlign med studerende, der fik den sædvanlige undervisning og øvelse.

Det er et andet spørgsmål end, hvilken model man skal købe. Det er sandsynligvis det, der fik dig interesseret i at købe den til at begynde med.

Se også [[checking-whether-educational-ai-works|hvordan du tjekker en automatisk evaluering]] og [[evaluating-ai-interventions-methods|hvordan du evaluerer effekterne af en AI-aktivitet i dit kursus]].
