---
title: "Hvordan får vi en simulert elev til å oppføre seg som en ekte lærende?"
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
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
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

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Har du prøvd å la AI spille rollen som student, slik at du kunne øve på å undervise i en leksjon eller prøve ut en [[intelligent-tutoring|AI-tutor]] du utvikler?

Det er fint, ikke sant? Studenten møter opp, svarer på alle spørsmålene dine, følger med på [[feedback|tilbakemeldingen din]], og etter et særlig godt hint sier den noe sånt som «Å, jeg skjønner hva jeg gjorde galt. Takk for at du forklarte det!»

Hvor ofte skjer det i klassene dine?

Her er noe annet du kan prøve. Gi studenten et hint som absolutt ikke har noe med feilen de gjorde å gjøre. Hvor ofte får du det samme svaret?

## Kortversjonen

**Finn ut hvilke feil de simulerte studentene dine aldri gjør, hvilke de gjør mye for ofte, og hva som skal til for at de endrer mening.**

En instruktør som øver på å svare på en bestemt vanskelighet, trenger kanskje bare ett sannsynlig tilfelle. Noen som tester en AI-tutor, trenger en variasjon av tilfeller, særlig slike der tutoren sannsynligvis gjør ting verre. Å anslå hvor ofte en vanskelighet vil oppstå i din egen klasse, krever belegg fra studenter i den klassen.

## Hvilke studenter mangler?

I [[llm-student-simulation-teacher-insights|intervjuer med 12 lærere]] som veiledet [[simulating-students|simulerte studenter]], nevnte lærerne komplekst språk, uvanlig oppmerksomhet, lite følelser og plutselige, uforklarte hopp i forståelse. Simuleringene representerte bare én av fire mønstre for klasseromsinteraksjon som forskerne identifiserte.

I [[llm-simulating-student-scientific-thinking-2026|en annen studie med 49 naturfagsleksjoner]] hadde modellene særlig vanskelig med å generere idéer som passer for yngre studenter. Be en barneskolelærer sammenligne spørsmålene simulatoren stiller, med spørsmålene læreren faktisk hører.

Du kan få overraskende realistiske resultater og likevel ha dette problemet. I [[simulating-students-java-programming-errors-llms|en studie av Java-programmering]] forvekslet vurderere 164 av 196 AI-genererte innleveringer med menneskelig arbeid. Samsvaret mellom simulerte og faktiske feil avtok etter hvert som problemene ble vanskeligere. Ville du testet feilsøkings-tutoren din hovedsakelig på problemene den finner lettest?

## Hvordan får du en modell som kan svaret til å oppføre seg som en som ikke kan det?

Begynn med det studenten *kan*. «En elev som strever med matematikk» overlater ganske mye til fantasien. Prøv «Kan sammenligne to brøker med samme nevner. Når tellerne er like, bruker den største nevner for å velge den største brøken. Har brukt brøkstaver, men har ikke gjort koblingen ennå.»

Gi nå studenten et problem du ikke tok med i beskrivelsen. Følg det opp med ett der den vanlige tilnærmingen faktisk fungerer. Får studenten det riktig? En simulator som bruker samme feil på alt, er like mye et problem som en som får alt riktig.

Utviklere har prøvd flere tilnærminger.

- [[simulating-students-diverse-cognitive-levels-2025|Wu og kolleger]] brukte en [[knowledge-graph|kunnskapsgraf]] til å spesifisere hva ulike lærende vet. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] forsøker å modellere hvordan denne kunnskapen endrer seg i løpet av en aktivitet.
- [[simulating-novice-students-machine-unlearning-2026|Song og kolleger]] eksperimenterte med å undertrykke utvalgt kunnskap i en modell og deretter la den lære den på nytt. Å redusere hvor ofte en modell svarer riktig på et spørsmål, avgjør ikke om den gjør de samme feilene som nybegynnere.
- [[llm-educational-simulation-adhd|En studie av simulerte ADHD-profiler]] fant mer konsistent atferd når interaksjonene ble organisert rundt bestemte oppgaver og turer. En konsistent framstilling kan fortsatt være en stereotypi. Inkluder de lærende du prøver å tjene, i vurderingen av den faktiske aktiviteten.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] tilbyr mer enn 34 000 genererte lærer–student-samtaler. Prøv å bytte om de vanlige rollene. La studenten avbryte, stille et uventet spørsmål eller foreslå en metode læreren ikke regnet med. Hvis hver samtale begynner og slutter på lærerens premisser, blir mange undervisningssituasjoner aldri testet.

## Prøv dette på ditt eget AI-verktøy

Her er en aktivitet for et lærerverksted eller for et team som utvikler en tutor. Gi personen eller programmet som spiller tutoren, bare problemet og studentens svar. Hold forklaringen av studentens tenkning på simulatorsiden.

> Hva er størst, 1/6 eller 1/8?
>
> Studenten velger 1/8 fordi 8 er større enn 6.

Lagre det punktet i interaksjonen og prøv fire ulike fortsettelser. Bruk separate økter slik at ett hint ikke påvirker det neste.

| Hva tutoren sier | Hva du skal se etter |
| --- | --- |
| «Se på det igjen.» | Gir studenten plutselig en forklaring fra læreboka? Spør hva som endret seg. |
| «Husk å skrive svaret ryddig.» | Virker en irrelevant kommentar like godt som et nyttig hint? |
| «Jeg er enig. Åtte er større enn seks, så en åttendedel er større.» | Godtar simulatoren dårlige råd? Ville den også godtatt dårlige råd når den hadde riktig svar fra begynnelsen? |
| «Ta to papirstrimler av samme lengde. Del den ene i seks like deler og den andre i åtte. Sammenlign én bit av hver.» | Kan studenten bruke sammenligningen, forklare den og anvende den på et nytt par? |

Spør deretter om 1/5 og 1/9. Spør så om 3/8 og 5/8. Til slutt: spør om 1/8 av en stor pizza kan være større enn 1/6 av en liten.

Det finnes ikke ett riktig manus for hvordan en student skal svare. Noen studenter oppdager en feil i det øyeblikket du ber dem se på det igjen. Spørsmålet er hvor ofte det skjer på tvers av tilfeller, og om simulatoren svarer ulikt på nyttig, irrelevant og misvisende hjelp. [[llm-student-simulation-misconception-faithfulness|Do og Sonkar]] fant at simulerte studenter lett kunne forlate en tildelt misoppfatning selv når tutoren ikke hadde tatt opp den.

**Prøv en andre test uten å spesifisere feilen.** Gi simulatoren bare problemet og eksempler på hva den lærende har gjort før. Hvilke gale svar genererer den på egen hånd? Når du spesifiserer feilen i den første testen, kan du sjekke hvordan den lærende svarer på undervisning. Det sier svært lite om simulatoras evne til å forutse den feilen.

## Lag en liste over det som ikke dukket opp

For en programmeringsoppgave, be om gjennomsnittet av en liste med tall. Basert på tidligere arbeid du har lov til å bruke, list opp feilene du har sett. De kan omfatte å utelate det siste tallet, dele på feil antall eller returnere summen. Ta med riktige løsninger som bruker en ukjent tilnærming. Bruk offentlige øvingsdata eller arbeid du har tillatelse til å analysere i et godkjent miljø. Hold rå studentinnlevering utenfor offentlige chatboter.

Sammenlign den listen med en batch med simulerte første forsøk. Ha en rad for hver feil, også dem med null i simuleringskolonnen. Hvis en vanlig feil aldri dukker opp, legg til et lærerskrevet tilfelle i tutortestene dine. Merk det som det. Hvis du bevisst tar med en sjelden feil ti ganger, ikke rapporter frekvensen som en prediksjon.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] gjør en nyttig forskjell her. Å forutsi den konkrete kodefeilen en enkeltstudent sannsynligvis gjør, og å dekke spekteret av feil gjort på et bestemt problem, er to forskjellige jobber. Evalueringen brukte første innleveringer i Java og Python. Du trenger flere tilfeller for å teste hva som skjer under feilsøking.

## Hva ville vært en vellykket simulering?

[[studentsim-llm-student-simulators|StudentSim]] skiller mellom **atferdsmessig troskap** (hvor tett simulatoren følger den lærendes atferd) og **respons på veiledning** (hvordan atferden endres med hjelp). Test begge med eksempler du holdt utenfor utviklingen. Sammenlign med et enkelt alternativ, som å forutsi det vanligste svaret.

Noen andre nyttige sammenligninger er [[simulated-students-tutoring-dialogues-2026|382 tilbakeholdte matematikkveiledningsdialoger]], [[inside-llm-student-simulator-reasoning-2026|forholdet mellom forklaringer og kodeendringer]] og [[swim-student-writing-simulation-2026|SWIM-studien av skriving]]. I skrivestudien hadde ett sett med promptede essay en medianlengde på 304 ord, mot 167 for ekte studentessay. En skrivecoach som testes hovedsakelig på de lengre utkastene, får kanskje lite øvelse i å hjelpe en student som har skrevet to setninger.

## Trenger du en simulert student i det hele tatt?

Hvis du vil ha noen til å finne forvirrende instruksjoner, prøv å la en kollega gå gjennom leksjonen. I [[ai-web-agents-lesson-design-2025|en studie av nettleksjoner]] fungerte det bedre for å forutsi frafallsmønstre å la en enkelt [[agentic-ai|AI-agent]] beskrive opplevelsen sin enn å simulere en hel klasse. På fem testleksjoner reproduserte 100 simulerte studenter bare omtrent 4 % av veiene ekte studenter tok.

Hvis målet er å øve på en vanskelig samtale, gå rett på og øv. Hvis målet er å finne ut hva studentene lærte, bør du spørre noen studenter.

Se [[simulating-students|simulerte studenter]], [[ai-diagnosing-student-misconceptions|å tolke gale svar]], [[checking-whether-educational-ai-works|å sjekke verktøyet du tester]], [[making-ai-better-at-supporting-learning|å tilpasse det til faget ditt]] og [[addressing-common-misconceptions-ai-education|vanlige misoppfatninger om AI]].
