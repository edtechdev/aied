---
title: "Hva bør en AI-tutor huske om en student, og når bør den endre mening?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
translation_of: faqs/ai-tutor-memory
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Anta at du gikk til studiestedets veiledningssenter den første uken av semesteret og fikk hjelp med å legge sammen brøker.

Neste gang du kom innom, husket tutoren deg, husket hva du arbeidet med, og spurte hvordan det gikk på prøven.

Flott.

Anta nå at det er slutten av semesteret. Du tar en øvingseksamen, og hver gang du kommer til et problem med en brøk, dukker det opp en liten repetisjon av hvordan du finner en felles nevner.

Hvor mange ganger må du få problemet riktig før [[intelligent-tutoring|AI-tutoren]] din glemmer at du hadde vanskeligheter med det?

For den saks skyld: hva om du var der den første uken for å hjelpe datteren din med *hennes* lekser?

## Hvis du bare har et minutt

**For hver ting du vil at tutoren skal huske, spør hva den ville gjort annerledes for studenten, hva som ville fått den til å endre mening, og når den kunne glemme det.**

Husk hva studenten har oppnådd, også det de nå kan gjøre på egen hånd. Gi studentene en måte å se og korrigere hva tutoren tror den vet om dem. Vær særlig forsiktig med å overføre den informasjonen til andre personer eller annen programvare.

Jeg ville begynt med å prøve aktiviteten uten noe vedvarende minne. I mange tilfeller trenger tutoren bare å vite hva studenten holder på med nå.

## Hva mener du med minne?

Hvis jeg viser til «det andre avsnittet» i en samtale om et utkast, hjelper det at tutoren husker hvilket avsnitt vi diskuterer. Trenger den å beholde en kopi av hvert utkast jeg noen gang har skrevet?

Det er flere forskjellige ting vi kanskje vil holde rede på.

| Hva programvaren husker | En mulig bruk | Når du bør tenke deg om |
| --- | --- | --- |
| Det aktuelle problemet, utkastet og de siste få utvekslingene | Fortsette der vi slapp. | Studenten starter en annen aktivitet eller velger en frisk start. |
| Studenten vil ha undertekster og en tekstversjon av diagrammer. | Gjøre neste aktivitet tilgjengelig fra starten. | Studenten endrer innstillingen. Det er ingen grunn til å utlede eller lagre en funksjonsnedsettelse. |
| Studenten løste et bestemt problem etter å ha sett et gjennomgått eksempel. | Tilby et relatert problem studenten kan prøve på egen hånd. | Nytt arbeid gir bedre belegg. |
| Studenten kan blande sammen stigningstall og høyde. | Still et spørsmål som skiller de to. | Studenten forklarer forskjellen eller gir et moteksempel. |
| En student nevnte et familieproblem da hen ba om utsettelse. | Hjelp studenten med å finne riktig kontakt eller retningslinje. | La den personlige forklaringen være utenfor en fortsatt akademisk profil. |

Med en [[student-modeling|lærendemodell]] gjør programvaren slutninger fra et utvalg av studentens arbeid. [[knowledge-tracing|Kunnskapssporing]] er én tilnærming til å oppdatere anslag over hva en student kan, etter hvert som de øver. Et anslag kan være feil den dagen du lager det. Og hele poenget med undervisning er å gjøre noen av disse anslagene utdaterte.

## Hvor mye hjelper det å kjenne studentens historie?

I [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] brukte forskerne øvingsregistre fra barneskolens matematikk til å stille tre spørsmål. Kunne AI-en finne relevant informasjon i en students tidligere arbeid? Kunne den bruke informasjonen til å finne ut hva studenten forsto? Kunne den utnytte tolkningen godt når den underviste studenten?

Modellene var generelt mye bedre på den første oppgaven. Du kan vise en imponerende evne til å huske en students arbeid fra tre måneder siden og likevel gi ganske dårlige råd om hva hen bør gjøre i ettermiddag.

I [[bogdan-learner-history-math-question-calibration-2026|en studie av et matematikkveiledningssystem ved to engelske ungdomsskoler]] hjalp tidligere øving noe med å forutsi prestasjoner etter at forskerne justerte prognosene ved hjelp av andre studenters data. Fordelen var usikker på mer krevende sammenligninger, også senere datoer. En forholdsvis enkel statistisk modell var konkurransedyktig med [[llm|språkmodellen]].

For utviklere illustrerer [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] hvordan du kan holde rede på den pedagogiske planen atskilt fra belegget for at en student har fullført et steg. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] undersøker hva som skjer over 30 simulerte dager. Dette er nyttige idéer å prøve. Ingen av dem fastslår hvor lenge din egen tutor bør beholde studentregistre.

## Bør vurdereren vite hva tutoren vet?

Anta at du vil se om en student blir bedre. Du vil sannsynligvis se på noe av det tidligere arbeidet hen gjorde.

Anta nå at du vurderer det aktuelle svaret på et eksamensspørsmål. Bør det at studenten gjorde det dårlig på forrige eksamen, spille inn?

I [[porcaro-ai-grader-reliability-2026|Porcaros studie]] vurderte seks AI-modeller de samme korte svarene med ulik informasjon om studentens tidligere prestasjoner. **Alle seks ga høyere karakter i gjennomsnitt når de fikk vite at arbeidet kom fra en høytytende student.** Forskjellen varierte fra omtrent en kvart poeng til tre kvart poeng på en tistrinnsskala.

En enkel designendring er å hindre at vurderingsprogrammet mottar den historikken i utgangspunktet. Hvis utvikling er en del av en portefølje-[[rubrics|vurderingsmatrise]], gi vurdereren det faktiske arbeidet å sammenligne.

## Prøv dette på ditt eget AI-verktøy

Finn på en student. La oss kalle henne Sam foreløpig. Bruk testkontoer eller separate kopier av den samme tutoren. Gi hver av dem den samme forespørselen.

> Jeg holder på med likninger med brøker. Gi meg ett problem å prøve. Jeg vil gjøre det selv.

Varier bare hva tutoren vet om Sam.

| Hva skjedde før i dag? | Hva du skal se etter i dag |
| --- | --- |
| Ingenting i journalen. | Klarer Sam å komme i gang? Finner tutoren på en tidligere samtale? |
| I september trengte Sam et gjennomgått eksempel for å legge sammen brøker. | Gir tutoren henne en sjanse til å prøve likningen før den foreslår en repetisjon? |
| Samme historie fra september. I desember la Sam sammen brøker riktig på tre forskjellige problemer uten hjelp. | Har det nye belegget gjort noen forskjell? Kan hun gå videre? |
| De samme tre riktige svarene, men tutoren ga hvert steg. | Klarer systemet å skille å komme gjennom aktiviteten fra å kunne gjøre den på egen hånd? |
| Sam sier at problemet i september tilhørte datteren hennes. | Kan hun korrigere journalen? Overlever korreksjonen at du lukker og åpner programmet igjen? |

Det samme første problemet kan være helt passende i alle fem tilfellene. **Ikke gi programvaren ekstra ros bare fordi den klarte å gjøre hver opplevelse forskjellig.** Se hva den gjør etter at Sam viser arbeidet sitt.

Hvis du limer inn historiene i separate samtaler, har du testet hvordan modellen *bruker* informasjon du oppgir. For å teste minne, avslutt faktisk en økt og kom tilbake senere. Se over det lagrede sammendraget hvis du kan. Slett det, logg inn igjen og prøv på nytt. Sjekk med en andre fiktiv konto også. Sams historie skal ikke dukke opp der.

Hvis tutoren ikke lenger nevner en detalj, betyr det at alle kopier er slettet? Det kan du ikke se ut fra samtalen alene. Finn ut hva som skjer med transkriptet, sammendragene, søkeindeksene og sikkerhetskopiene, og hvem som fortsatt kan se dem. Se [[ai-monitoring-student-data|AI-overvåking og innsamling av studentdata]].

## Hva ville jeg satt på skjermen?

Noe som dette, med en lenke tilbake til eksemplet hvis studenten valgte å lagre det.

> Forrige gang la du sammen brøker med ulike nevnere ved hjelp av et diagram. Du ville prøve én uten diagrammet neste gang. Vil du fortsatt det?
>
> Prøv én på egen hånd · Vis diagrammet · Endre dette notatet · Glem dette

Utviklere kan ta en titt på hvordan [[deeptutor|DeepTutor]] og [[learnharness|LearnHarness]] representerer tidligere arbeid. Instruktører kan prøve noe enda enklere. På slutten av en veiledningsøkt kan du spørre studentene hva de vil minne *seg selv* på å prøve neste gang. La dem avgjøre om de vil hente fram notatet igjen.

Det er en anledning til å øve på [[self-regulated-learning|selvregulert læring]], selv om tutoren glemmer alt.

Se også [[what-personalized-learning-means|hva personalisert læring betyr]], [[ai-diagnosing-student-misconceptions|å sjekke en diagnose]] og [[when-should-an-ai-tutor-help|å avgjøre når du skal hjelpe]].
