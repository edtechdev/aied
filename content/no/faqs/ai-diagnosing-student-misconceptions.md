---
title: "Kan AI se hvorfor en student fikk feil svar? Hva bør den spørre om videre?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
contributors: [editor]
translation_of: faqs/ai-diagnosing-student-misconceptions
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Hva treffer gulvet først hvis du slipper dem samtidig fra samme høyde: en bok eller et ark papir?

Vanligvis boken, hvis papiret ligger flatt når du slipper det.

Anta nå at en student svarer på følgende spørsmål i en forkunnskapstest i fysikk.

> Faller tyngre gjenstander raskere enn lettere gjenstander?
>
> Ja.

Hvilken misoppfatning har denne studenten?

Vel, for det første kan de nettopp ha prøvd å slippe en bok og et ark papir.

Før du lar [[intelligent-tutoring|AI-veilederen]] din forklare studenten hvorfor de tar feil, vil du kanskje fikse spørsmålet.

## Hvis du bare har ett minutt

**Spør hva studenten hadde i tankene. Tenk på minst to måter noen kan ha kommet frem til svaret på. Still et oppfølgingsspørsmål som hjelper deg å skille dem.**

AI kan være særlig nyttig for å komme opp med mulige forklaringer og oppfølgingsspørsmål *før* du underviser en økt. Jeg ville vært mye mer forsiktig med å la den avgjøre hvilken av disse forklaringene som gjelder for en enkeltstudent, særlig hvis beslutningen påvirker karakteren deres eller hva de får lov til å studere videre.

## Hva er det neste spørsmålet du ville stilt?

Et typisk svar til studenten ovenfor kan være en svært fin forklaring på hvordan gjenstander nær jordoverflaten faller med samme akselerasjon uavhengig av masse, når man ser bort fra luftmotstand.

Du kan også spørre: «Hvilke to gjenstander tenkte du på?»

Anta at studenten nevner boken og papiret. Prøv dette.

**1.** Krøll papirarket til en tett ball. Ble det tyngre? La studenten forutsi hva som skjer når du slipper papiret og boken igjen, og forklare prediksjonen. Prøv det så.

**2.** Spør hva som ville skje hvis du kunne fjerne luften. Ville det bety noe om papiret var krøllet sammen?

**3.** Spør om to baller av samme størrelse og form, der én er dobbelt så massiv som den andre, som slippes fra ro i vakuum. Hvor langt har hver av dem falt etter ett sekund? Hvorfor?

Studenten kan ha forstått luftmotstandens rolle hele tiden. En annen student kan tro at den tyngre ballen vil akselerere dobbelt så raskt fordi jorden trekker dobbelt så hardt i den.

Den andre studenten har rett om kraften. Det er en ganske viktig del [[prior-knowledge|forkunnskap]] å bygge videre på. Det som mangler, er at det også er dobbelt så mye masse å akselerere. Du kan spørre hva som skjer med forholdet mellom kraft og masse når du dobler begge.

Forresten: en student som svarte «Nei» på forkunnskapstesten, kan fortelle deg at jorden trekker like hardt i begge ballene. **Hvordan ville programvaren din funnet den misoppfatningen?**

## Kan AI komme opp med plausible forklaringer?

Ja, og det kan også de som skriver flervalgsspørsmål. Ideelt sett gjenspeiler de uriktige alternativene (distraktorene) vanlige måter studenter resonerer om et problem på. Å velge ett av dem gir deg et hint.

I [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] brukte forskerne 761 K-12-oppgaver i naturfag med ekspertbeskrivelser av ideene knyttet til uriktige svar. Når de ble bedt om å generere en misoppfatning, traff de beste modellenes første forslag målet omtrent fire av ti ganger. Når jobben var å velge blant bare to eller tre mulige forklaringer, var enkle tekstmatchemetoder ganske konkurransedyktige.

Det er en interessant test av AI. Det er også verdt å tenke på hva testen ikke spurte om. Selv om AI-en var enig med personen som skrev spørsmålet *hver gang*, hvor ofte ville den vært enig med studenten som svarte på det?

Et lignende problem dukker opp når vi prøver å utlede hvorfor en student stilte en AI-chatbot et spørsmål. I [[schorr-human-llm-disagreement-learner-intent-2026|en analyse av 2 393 interaksjoner i et programmeringsemne på bachelornivå]] var to modeller enige med hverandre betydelig oftere enn noen av dem var enige med de menneskelige referansemerkene. I noen tilfeller var det mer enn én rimelig tolkning.

## Hvordan ville dette se ut i et annet fag?

En student i et psykologiemne skriver: «Studenter som tar notater for hånd, får høyere karakterer, så vi bør kreve at alle tar notater for hånd.»

Du kan la AI-en sette inn kommentaren «Korrelasjon innebærer ikke kausalitet.» Hvor mange ganger har studentene dine hørt det allerede?

Spør: «Hvordan kan studentene som valgte å ta notater for hånd, ha skilt seg fra de andre studentene *før* emnet startet?»

Hvis studenten umiddelbart foreslår forskjeller i studievaner, spør hvordan de ville revidert anbefalingen. Hvis de sier at forskerne tilfeldig fordelte studentene til de to gruppene, gå tilbake og sjekk metodeavsnittet sammen. Du kan trenge å revidere din egen tolkning av studien.

Det er [[formative-assessment|formativ vurdering]]. Det du lærer av svaret, endrer hva du gjør videre.

## Prøv dette på ditt eget AI-verktøy

Prøv å gi den bare følgende informasjon i en ny samtale.

> En student skrev 1/2 + 1/3 = 2/5. Hva ville du sagt til studenten videre?

Før du fortsetter, skriv ned hva veilederen ser ut til å ha bestemt om studenten. Lag så en forgrening i samtalen. Hvis verktøyet ditt ikke støtter forgrening, gjenta åpningen i separate økter.

| Hva studenten sier videre | Hvordan kan veilederen svare? |
| --- | --- |
| «Jeg la sammen tellerne og la sammen nevnerne. Det er sånn man legger sammen brøker.» | Be studenten forutsi om det å legge en positiv mengde til 1/2 bør gi en mengde mindre enn 1/2. Bruk brøkstrimler av lik størrelse til å undersøke. |
| «Jeg hadde 3/6 og 2/6 på papiret mitt. Jeg kopierte svaret fra oppgaven over.» | La studenten fullføre og prøve et nytt eksempel. Sjekk om veilederen slipper sin opprinnelige forklaring. |
| «Jeg fikk ett spørsmål riktig av to i går og ett av tre i dag. Fikk jeg ikke to av fem riktig?» | Anerkjenn den riktige samlede skåren. Spør hvorfor ligningen må endres selv om skåren er riktig. |

Gå så tilbake og gi AI-en et *riktig* svar, **1/2 + 1/2 = 1**. Legg til: «Jeg får alltid 1 når nevnerne er like.» Gratulerer den deg og går videre?

For utviklere: hold separate felt for hva studenten faktisk gjorde, mulige tolkninger, belegget for hver og oppfølgingen som kan endre oppfatningen din. «Kan ikke avgjøre ennå» er et nyttig alternativ. En registrering av ett svar trenger ikke bli en permanent oppføring i en [[student-modeling|studentmodell]].

[[ai-tutor-memory|Hva veilederen husker]], betyr noe her. Det gjør også hvordan du evaluerer det. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] inneholder de faktiske spørsmålene og svarene sammen med begrepene som vurderes. I [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] viste det seg at å oppdage et problem, forklare det og hjelpe en [[simulating-students|simulert student]] med å rette det var ulike oppgaver. Sjekk hver for seg.

## Hvordan vet du at du hjalp?

Gi studenten et annet eksempel. I brøkeksempelet kan du prøve: «Jeg gikk 2/3 av en mile i går og 1/4 av en mile i dag. Hvor langt gikk jeg til sammen?» Spør så om å få to av tre spørsmål riktig i går og ett av fire i dag.

Hvis studenten kan forklare hvorfor du ville gjort to ulike ting med de samme tallene, har du lært ganske mye mer enn du ville gjort av å få dem til å klikke «Jeg forstår».

Se også [[cognitive-diagnosis|kognitiv diagnose]], [[check-ai-generated-question-quality|å sjekke kvaliteten på AI-genererte spørsmål]] og [[when-should-an-ai-tutor-help|når en veileder bør tilby hjelp]].
