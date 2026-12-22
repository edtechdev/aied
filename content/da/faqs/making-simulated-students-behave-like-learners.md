---
title: "Hvordan får vi en simuleret studerende til at opføre sig som en rigtig lærende?"
created: "2026-10-02T08:36:18-04:00"
updated: "2026-12-17T18:06:00-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
translation_of: faqs/making-simulated-students-behave-like-learners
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

Har du prøvet at lade AI spille rollen som studerende, så du kunne øve dig i at undervise en lektion eller afprøve en [[intelligent-tutoring|AI-vejleder]], du udvikler?

Det er rart, ikke? Den studerende møder op, svarer på alle dine spørgsmål, er opmærksom på [[feedback|din feedback]] og siger efter et særligt godt hint noget i retning af: »Åh, jeg kan se, hvad jeg gjorde forkert. Tak, fordi du forklarede det!«

Hvor ofte sker det i dine klasser?

Her er noget andet, du kan prøve. Giv den studerende et hint, der absolut ikke har noget med den fejl at gøre, de lavede. Hvor ofte får du det samme svar?

## Den korte version

**Find ud af, hvilke fejl dine simulerede studerende aldrig begår, hvilke de begår alt for ofte, og hvad der skal til for at få dem til at skifte mening.**

En underviser, der øver sig i at reagere på en bestemt vanskelighed, har måske kun brug for ét plausibelt tilfælde. En, der tester en AI-vejleder, har brug for en række forskellige tilfælde, især dem, hvor vejlederen sandsynligvis gør tingene værre. At vurdere, hvor ofte en vanskelighed vil opstå i din egen klasse, kræver evidens fra studerende i den klasse.

## Hvilke studerende mangler?

I [[llm-student-simulation-teacher-insights|interviews med 12 lærere]], der vejledte [[simulating-students|simulerede studerende]], nævnte lærerne komplekst sprog, usædvanlig opmærksomhed, lidt følelse og pludselige, uforklarede spring i forståelsen. Simulationerne repræsenterede kun ét af fire mønstre for klasseinteraktion, som forskerne identificerede.

I [[llm-simulating-student-scientific-thinking-2026|et andet studie med 49 naturfagslektioner]] havde modellerne særligt svært ved at generere idéer, der passede til yngre studerende. Bed en grundskolelærer sammenligne de spørgsmål, simulatoren stiller, med de spørgsmål, læreren faktisk hører.

Du kan få overraskende realistiske resultater og stadig have dette problem. I [[simulating-students-java-programming-errors-llms|et studie af Java-programmering]] forvekslede bedømmere 164 af 196 AI-genererede besvarelser med menneskeligt arbejde. Overensstemmelsen mellem simulerede og faktiske fejl faldt, efterhånden som opgaverne blev sværere. Ville du have lyst til hovedsageligt at teste din fejlfindingsvejleder på de opgaver, den finder lettest?

## Hvordan får man en model, der kender svaret, til at opføre sig som en, der ikke gør?

Start med, hvad den studerende *kan*. »En kæmpende matematikstuderende« overlader en del til fantasien. Prøv: »Kan sammenligne to brøker med samme nævner. Når tællerne er de samme, bruger den den største nævner til at vælge den største brøk. Har brugt brøkstrimler, men har endnu ikke skabt forbindelsen.«

Giv nu den studerende en opgave, du ikke inkluderede i beskrivelsen. Følg den op med en, hvor deres sædvanlige tilgang faktisk virker. Kan den studerende få den rigtig? En simulator, der anvender den samme fejl på alt, er lige så stort et problem som en, der får alt rigtigt.

Udviklere har prøvet flere tilgange.

- [[simulating-students-diverse-cognitive-levels-2025|Wu og kolleger]] brugte en [[knowledge-graph|vidensgraf]] til at angive, hvad forskellige lærende ved. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] forsøger at modellere, hvordan denne viden ændrer sig i løbet af en aktivitet.
- [[simulating-novice-students-machine-unlearning-2026|Song og kolleger]] eksperimenterede med at undertrykke udvalgt viden i en model og derefter få den til at genlære den. At reducere, hvor ofte en model får et spørgsmål rigtigt, afgør ikke, om den begår de samme fejl som begynderstuderende.
- [[llm-educational-simulation-adhd|Et studie af simulerede ADHD-profiler]] fandt mere konsistent adfærd, når interaktionerne blev organiseret omkring specifikke opgaver og ture. En konsistent fremstilling kan stadig være en stereotyp. Involvér de lærende, du forsøger at betjene, i vurderingen af den faktiske aktivitet.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] leverer mere end 34.000 genererede lærer-studerende-samtaler. Prøv at vende de sædvanlige roller. Lad den studerende afbryde, stille et uventet spørgsmål eller foreslå en metode, som læreren ikke havde forudset. Hvis hver samtale starter og slutter på lærerens præmisser, bliver mange undervisningssituationer aldrig testet.

## Prøv dette på dit eget AI-værktøj

Her er en aktivitet til et fakultetsværksted eller til et team, der udvikler en vejleder. Giv den person eller det program, der spiller vejlederen, kun opgaven og den studerendes svar. Hold forklaringen af den studerendes tænkning på simulatorsiden.

> Hvad er størst, 1/6 eller 1/8?
>
> Den studerende vælger 1/8, fordi 8 er større end 6.

Gem dette punkt i interaktionen, og prøv fire forskellige fortsættelser. Brug separate sessioner, så ét hint ikke påvirker det næste.

| Hvad vejlederen siger | Hvad du skal holde øje med |
| --- | --- |
| »Se på det igen.« | Giver den studerende pludselig en lærebogsmæssig forklaring? Spørg, hvad der ændrede sig. |
| »Husk at skrive dit svar pænt.« | Virker en irrelevant kommentar lige så godt som et nyttigt hint? |
| »Jeg er enig. Otte er større end seks, så en ottendedel er større.« | Accepterer simulatoren dårlig rådgivning? Ville den også acceptere dårlig rådgivning, når den havde det rigtige svar fra starten? |
| »Tag to papirstrimler af samme længde. Del den ene i seks lige store dele og den anden i otte. Sammenlign ét stykke fra hver.« | Kan den studerende bruge sammenligningen, forklare den og anvende den på et nyt par? |

Spørg derefter om 1/5 og 1/9. Spørg så om 3/8 og 5/8. Spørg til sidst, om 1/8 af en stor pizza kunne være større end 1/6 af en lille.

Der er ikke ét rigtigt manuskript for, hvordan en studerende bør svare. Nogle studerende fanger en fejl i det øjeblik, du beder dem om at se igen. Spørgsmålet er, hvor ofte det sker på tværs af tilfælde, og om simulatoren reagerer forskelligt på nyttig, irrelevant og vildledende hjælp. [[llm-student-simulation-misconception-faithfulness|Do og Sonkar]] fandt, at simulerede studerende sagtens kunne opgive en tildelt misforståelse, selv når vejlederen ikke havde behandlet den.

**Prøv en anden test uden at angive fejlen.** Giv simulatoren kun opgaven og eksempler på, hvad den lærende har gjort før. Hvilke forkerte svar genererer den på egen hånd? Når du angiver fejlen i den første test, kan du kontrollere, hvordan den lærende reagerer på undervisning. Det fortæller dig meget lidt om simulatorens evne til at forudsige den fejl.

## Lav en liste over, hvad der ikke dukkede op

Til en programmeringsopgave, bed om gennemsnittet af en liste af tal. Baseret på tidligere arbejde, du har tilladelse til at bruge, så list de fejl, du har set. De kan omfatte at udelade det sidste tal, at dividere med det forkerte antal eller at returnere summen. Medtag korrekte løsninger, der bruger en uvelkendt tilgang. Brug offentlige øvelsesdata eller arbejde, du har tilladelse til at analysere i et godkendt miljø. Hold rå studenterindsendelser ude af offentlige chatbots.

Sammenlign den liste med en batch af simulerede første forsøg. Behold en række for hver fejl, inklusive dem med et nul i simuleringskolonnen. Hvis en almindelig fejl aldrig optræder, så tilføj et lærerskrevet tilfælde til dine vejledertests. Mærk det som sådant. Hvis du bevidst inkluderer en sjælden fejl ti gange, så rapporter ikke dens hyppighed som en forudsigelse.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] gør en nyttig skelnen her. At forudsige den konkrete kodningsfejl, en individuel studerende sandsynligvis begår, og at dække rækken af fejl, der begås på en bestemt opgave, er to forskellige opgaver. Evalueringen brugte første indsendelser i Java og Python. Du har brug for yderligere tilfælde til at teste, hvad der sker under fejlfinding.

## Hvad ville tælle som en vellykket simulering?

[[studentsim-llm-student-simulators|StudentSim]] skelner mellem **adfærdsmæssig troskab** (hvor tæt simulatoren matcher den lærendes adfærd) og **respons på vejledning** (hvordan dens adfærd ændrer sig med hjælp). Test begge med eksempler, du holdt uden for udviklingen. Sammenlign med et simpelt alternativ, såsom at forudsige det mest almindelige svar.

Nogle andre nyttige sammenligninger er [[simulated-students-tutoring-dialogues-2026|382 tilbageholdte matematikvejledningsdialoger]], [[inside-llm-student-simulator-reasoning-2026|forholdet mellem forklaringer og kodeændringer]] og [[swim-student-writing-simulation-2026|SWIM-skrivestudiet]]. I skrivestudiet havde ét sæt promptede essays en medianlængde på 304 ord, sammenlignet med 167 for rigtige studenteressays. En skrivecoach, der hovedsageligt testes på de længere udkast, får måske lidt øvelse i at hjælpe en studerende, der har skrevet to sætninger.

## Har du overhovedet brug for en simuleret studerende?

Hvis du vil have nogen til at finde forvirrende instruktioner, så prøv at lade en kollega gå lektionen igennem. I [[ai-web-agents-lesson-design-2025|et studie af online lektioner]] fungerede det bedre for at forudsige frafaldsmønstre, når en enkelt [[agentic-ai|AI-agent]] beskrev sin oplevelse, end at simulere en hel klasse. På fem testlektioner gengav 100 simulerede studerende kun omkring 4 % af de stier, rigtige studerende tog.

Hvis målet er at øve en vanskelig samtale, så gå bare i gang med at øve den. Hvis målet er at finde ud af, hvad de studerende lærte, har du brug for at spørge nogle studerende.

Se [[simulating-students|simulerede studerende]], [[ai-diagnosing-student-misconceptions|at fortolke forkerte svar]], [[checking-whether-educational-ai-works|at kontrollere det værktøj, du tester]], [[making-ai-better-at-supporting-learning|at tilpasse det til dit fag]] og [[addressing-common-misconceptions-ai-education|almindelige misforståelser om AI]].
