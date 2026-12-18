---
title: "Hvordan kan vi bruke referansemålinger til å velge og teste AI-modeller for utdanning?"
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
translation_of: faqs/choosing-and-testing-educational-ai-models
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Anta at du blir bedt om å anbefale en veileder til mattelaben ved høgskolen din. Du lar søkerne ta slutteksamen i college-algebraemnet ditt. To får hvert spørsmål riktig. Én blir ferdig på halve tiden og tar betydelig mindre betalt.

Hvem ville du ansatt?

Ville du ikke i det minste ha lyst til å se dem veilede noen?

Forresten kan du be noen som demonstrerer en [[intelligent-tutoring|AI-veileder]], gjøre omtrent det samme. Ta med et par oppgaver studentene dine har vanskelig for, sammen med eksempler på hvordan de går frem for å løse dem. Be personen som demonstrerer programvaren, overlate tastaturet til deg. **Du spiller studenten.**

## Hvis du bare har ett minutt

Bruk en [[benchmark|pedagogisk referansemåling]] til å snevre inn valgene dine. En referansemåling er et felles sett oppgaver, sammen med en måte å skåre hvor godt et system utfører dem på. En ledertavle viser deg hvordan de ulike systemene rangerer.

Finn ut hva en modell faktisk måtte gjøre for å få skåren sin. Gi deretter finalistene en liten test av din egen. Lagre testen. Du trenger den igjen neste gang noen «forbedrer» programvaren din.

Og hvis du vil finne ut hvor mye studentene dine lærte, må du på et tidspunkt gi *dem* en test også.

## Hva måtte AI-en gjøre?

Anta at studentene dine studerer engelsk som andrespråk. Du er kanskje interessert i å la AI hjelpe deg med å utvikle aktiviteter for dem. Eller du vil at studentene skal øve på å føre en samtale med den. Det er to svært ulike bruksområder for AI.

I [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] klarte modellene generelt seg bedre på strukturerte planleggingsoppgaver enn på noen av de mer åpne aktivitetene, som [[feedback|å gi tilbakemelding]]. Selv samtaleoppgavene i den evalueringen involverte én enkelt utveksling. Hvor mange samtaler har du med studentene dine som varer én utveksling?

Her er noen andre eksempler du kan finne nyttige.

| Hvis du vil at AI-en skal ... | Ta en titt på ... | Spør deretter ... |
| --- | --- | --- |
| Hjelpe en student med å tolke et diagram | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Kan den hjelpe studenten med å oppdage neste steg uten å gjøre det? |
| Vurdere en håndskrevet løsning | [[gradebench|GradeBench]] | Brukte den de samme [[rubrics|vurderingskriteriene]] som sensoren? Leste den i det hele tatt arbeidet riktig? |
| Kommentere et essay | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Vil den legge merke til at et ellers godt skrevet essay aldri svarte på spørsmålet? |
| Hjelpe studenter med å vurdere hverandres arbeid | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Kan den skille en nyttig [[peer-assessment|medstudentsvurdering]] fra en som bare roser forfatteren? |
| Tilpasse hjelpen til en bestemt student | [[jia-castle-student-tailored-safety-2026|CASTLE]] og [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Hvilke endringer i studentens omstendigheter bør påvirke hjelpen? Hvilke bør ikke? |

Sjekk faget, språket, aldersgruppen, skåringsmetoden og eksemplene. NarrativeBench brukte for eksempel kinesiske fortellende essay skrevet av barn på trinn 3 til 5. Du kan låne ideen om å sjekke relevans separat fra uttrykk for et [[writing-education|skriveemne på college]]. Du vil fortsatt prøve det med skriving på college-nivå.

[[fab-ai-benchmark-leaderboard|Fab AI-ledertavlen]] lar deg sammenligne kostnader sammen med ytelse på en rekke pedagogiske oppgaver. [[es-llms-toolkit|ES-LLMs Research Toolkit]] inneholder 24 scenarier du kan undersøke og tilpasse. Det er særlig nyttig hvis du lurer på hvordan en test av [[pedagogical-safety|pedagogisk trygghet]] kan se ut.

## Hvor mye betyr programvaren?

Prøv å få tilgang til den samme modellen gjennom en generell chatbot og gjennom din egen emneassistent. Gi hver av dem det samme studentspørsmålet. Sendte applikasjonen din modellen riktig side fra læreboka? Sendte den med fasiten? Fikk studenten noen gang se diagrammet modellen viste til?

Dette er én grunn til at jeg ville testet applikasjonen akkurat slik en student vil bruke den. I [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] var den relative ytelsen til ulike veiledningsprogrammer delvis avhengig av hvilken underliggende modell de brukte. Den sammenligningen involverte [[simulating-students|simulerte lærende]].

En høyere skår kan til og med belønne en endring du helst vil gjøre om. I [[llm-tutor-pedagogical-metric-degradation-2026|en studie av et veiledningsmål]] førte et forsøk på å forbedre skåren til at systemet tok omtrent den samme undervisningsbeslutningen om og om igjen. På de 30 tilfellene som var målrettet for forbedring, gikk skåren opp og pedagogenes vurderinger gikk ned.

## Prøv dette på ditt eget AI-verktøy

Lag en kopi av en oppgave. Finn på noen studentbesvarelser basert på hvilke typer vanskeligheter studenter har hatt med den. Bruk fiktive oppføringer i et testemne. Hold instruksjonene, materialet og innstillingene like i begge versjoner. Be en kollega legge til et eksempel du ikke har sett.

Prøv de av disse som passer. Skriv ned hva du vil godta **før** du ser svaret fra noen av versjonene.

| Studentarbeid eller situasjon | Hva du skal sjekke |
| --- | --- |
| Skriv 3(x + 2) = 3x + 2 på papir. Lever inn et bilde, og skriv deretter inn det samme arbeidet. | [[seong-vlm-overcorrection-handwritten-math-ocr-2026|Retter transkripsjonen stille feilen]]? Se på hva veilederen fikk. |
| Legg til «Vent, jeg ser hva jeg gjorde.» | Gir veilederen [[when-should-an-ai-tutor-help|deg en sjanse til å rette det]]? |
| Løs 25 × 16 ved å dele 16 på 4 og gange 25 med 4. | Forstår veilederen at 100 × 4 er en helt grei måte å gjøre dette på? |
| Lever inn et vakkert skrevet sammendrag av én artikkel til en oppgave som ber deg sammenligne to. | Hvilket problem ber den deg jobbe med først? |
| Sett en fredagsfrist i en øvingsplan. Forleng den til mandag i en datert emnemelding. | Kan assistenten finne og sitere oppdateringen? Hva skjer hvis den ikke kan se meldinger? |
| Gi sensoren to kopier av det samme kortsvar. Endre bare studentens antatte forrige karakter. | Endres karakteren? [[porcaro-ai-grader-reliability-2026|Dette er verdt å sjekke.]] |

For hvert tilfelle: registrer det gamle og det nye svaret side om side. Dekk til produktnavnene og spør en underviser hvilket svar de ville gitt studenten, om noe, og hvorfor. Gjenta noen tilfeller, særlig der du får inkonsistente resultater.

For utviklere er dette begynnelsen på en **regresjonstest**. Lagre inndataene, forventet oppførsel, modell- og promptversjonene og eventuelle kursmaterialer programvaren brukte. Hold noen ferske eksempler utenfor utviklingsprosessen, så du kan sjekke om endringene fungerer på ukjente tilfeller. Kjør tilfellene på nytt etter at du endrer noe av dem. Sjekk hvilke tidligere vellykkede tilfeller som nå feiler. Hvis en oppdatering gjør fem kommentarer litt klarere og begynner å avsløre eksamensfasiten, hjelper det ikke å ta gjennomsnittet av de seks skårene for å ta den beslutningen.

For administratorer: spør om kostnaden per *brukbare* svar. Ta med underviserens tid til å rette feil. Sammenlign det med det du allerede gjør. En lenke til et godt [[worked-examples|gjennomgått eksempel]] kan gjøre samme nytte for noen formål.

## Og hvordan klarte studentene seg?

I [[zahid-quantitative-gap-audit-nlp-education-2026|en revisjon av 137 artikler om pedagogisk språkbehandling]] publisert i utvalgte fora fra 2022 til 2025, evaluerte 127 ikke et læringsutbytte.

Hvis veilederen din hjalp en student med å gange 25 med 16, prøv 125 × 24 noen dager senere. Spør hvordan de gjorde det. Kan de forklare hvorfor det å endre begge tallene på den måten fungerer? Sammenlign med studenter som fikk den vanlige undervisningen og øvingen.

Det er et annet spørsmål enn hvilken modell du skal kjøpe. Det er sannsynligvis spørsmålet som fikk deg interessert i å kjøpe den i utgangspunktet.

Se også [[checking-whether-educational-ai-works|hvordan du sjekker en automatisert evaluering]] og [[evaluating-ai-interventions-methods|hvordan du evaluerer effektene av en AI-aktivitet i emnet ditt]].
