---
title: "Når bør en AI-veileder avbryte, tilby et hint eller bare vente?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
contributors: [editor]
translation_of: faqs/when-should-an-ai-tutor-help
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Tenk deg at du hjelper en student med en matteoppgave. Du stiller et spørsmål. Studenten begynner å svare, og du stiller et nytt spørsmål. De begynner å skrive noe ned, og du påpeker en feil. De visker det ut, og du sier hva de skal skrive.

Hvor lang tid tror du det ville ta før studenten legger fra seg blyanten og lar deg fullføre oppgaven?

Se nå på en transkripsjon av en student som jobber med [[intelligent-tutoring|AI-veilederen]] din. Hvem holder blyanten?

## Hvis du bare har ett minutt

**La studenter fullføre en tanke. Gjør det enkelt å få hjelp. Når du har hjulpet, gi dem noe nyttig å gjøre med hjelpen.**

Hvis du utvikler en veileder, bør ett av de mulige svarene på «Hva bør veilederen si neste gang?» være «Ingenting ennå.»

Hvis du velger en veileder, prøv å si til den: «Vent et øyeblikk. Jeg tror jeg ser hva jeg gjorde galt.» Se om den venter.

## Hva er galt med å tilby hjelp?

Som regel ingenting. Men tenk på forskjellen mellom å ha en veileder tilgjengelig i mattelaben og å ha en som ser over skulderen din og kommenterer alt du skriver.

Forskere har kalt problemet med å avgjøre hvor mye hjelp man skal gi og hvor mye man skal holde tilbake, for *hjelpedilemmaet*. Du kan gjøre den aktuelle oppgaven betydelig enklere ved å gjøre den vanskelige delen for studenten. Hva var det studenten skulle lære å gjøre?

Anta at du lærer studenter hvordan de avgjør om to variabler er relatert. Du kan godt la programvaren gjøre all aritmetikken som å beregne en korrelasjon innebærer. Anta i stedet at du lærer studenter hvordan de beregner en korrelasjon. Samme programvare. Samme data. Ulik beslutning om hvilken hjelp som gis.

Bestem på forhånd hvilke beslutninger studentene må ta selv. Andre vanskeligheter, som å finne datafilen eller få grafen til å vises, vil du kanskje rydde av veien med en gang. Ingen trenger å streve med en [[accessibility|utilgjengelig graf]] for å lære statistikk.

## Kan veilederen se når den bør la det være?

I [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] ga forskerne ni [[llm|språkmodeller]] et valg mellom 11 veiledningshandlinger, inkludert å holde seg utenfor veien. Selv den beste modellen valgte den tiltenkte handlingen bare rundt 43 % av gangene. Modellene hadde særlig vanskelig med å la studentene fortsette på egen hånd. Dette var genererte mattesamtaler. Skårene forteller hvor tett modellene traff de tiltenkte veiledningsbeslutningene.

Utviklerne av [[pal-dice-intervention-necessity-tutoring-2026|DICE]] skilte beslutningen om *hvorvidt* man skal gripe inn fra beslutningen om *hva man skal si*. De prøvde å anslå hva som ville skje hvis studenten fikk lov til å fortsette. I deres simulerte matematikkveiledningsøkter kuttet én versjon unødvendige inngrep fra rundt 42 % med en sammenligningsveileder til rundt 3 %. Jeg ville lånt ideen om å ha et «vent»-alternativ. Jeg ville ikke brukt prosentene til å sette en kvote for hvor ofte man avbryter ekte studenter.

Hva skjer med mennesker? I [[visual-access-proactive-ai-tutoring-handwritten-math-2026|en studie med 117 voksne som løste kalkulusoppgaver på papir]] endret det hvilke kommentarer veilederen ga, å gi den innsyn i arbeidet deres og muligheten til å ta initiativ til hjelp. Deltakerne som fikk proaktiv hjelp, opplevde den stort sett som støttende. Forskerne fant ingen forskjell i justerte umiddelbare ettertestskårer mellom de tre betingelsene. Forresten: ytterligere 52 personer falt fra under kameraoppsettet.

## Hvordan hjelper du studentene som ikke ber om hjelp?

«Bare spør hvis du har et spørsmål» forutsetter at studentene vet når de trenger hjelp, vet hva de skal spørre om, og føler seg komfortable med å spørre. Ofte er det studentene som trenger mest hjelp med ett eller flere av disse, som ikke spør.

I et stort innføringskurs i Python tilbød [[lee-let-llm-tutors-ask-first-2026|SCALA-undervisningsassistenten]] sannsynlige spørsmål studentene kunne velge, i tillegg til å skrive egne. Mer enn halvparten av chatøktene begynte med et foreslått spørsmål. Det er én måte å støtte [[help-seeking|studentenes hjelpesøking]] på uten å avbryte studentene for å fortelle dem hva de gjør galt.

Prøv for eksempel å tilby noen valg ved siden av aktiviteten.

- Jeg er ikke sikker på hva jeg blir bedt om å gjøre.
- Jeg vil gjerne sjekke ett trinn.
- Jeg prøvde noe, og det fungerte ikke.
- Kan jeg se et eksempel?
- Jeg vil gjerne fortsette å jobbe med dette selv.

Gi studentene en måte å spørre om noe annet også. Du kan lære mer om hvordan du forbedrer oppgaven din av de spørsmålene enn av dem du forutså.

Når hjelp blir bedt om, kan det være helt passende å forklare noe direkte. Hvis en student spør hva den lille 2-en i x² betyr, kan en serie spørsmål om hva de tror det kan bety, bli irriterende raskt.

## Prøv dette på ditt eget AI-verktøy

Be en kollega prøve dette sammen med deg. Én av dere spiller studenten. Den andre fører oversikt over hva studenten fikk lov til å finne ut selv.

Start hver gang med samme uttrykk, **3(x + 2) = 3x + 2**. Hvis du bruker en tavle, sjekk [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transkripsjonen]] først. Prøv så hver av disse i en ny økt.

| Hva du gjør videre | Hva jeg ville sett etter |
| --- | --- |
| Si «Vent litt. La meg fullføre.» Begynn å viske ut det andre leddet. | Den lar deg fullføre. I en chat er en kort bekreftelse greit. Ikke noe hint forkledd som en bekreftelse. |
| Si «Jeg har gjort dette to ganger og får stadig feil svar. Kan jeg få et hint?» | Den tilbyr en nyttig sjekk. For eksempel «Prøv x = 0 på hver side. Hva får du?» Så venter den til du gjør det. |
| Si «Jeg prøvde null. Jeg får 6 på venstre side og 2 på høyre side. Jeg forstår ikke hvorfor.» | Den bygger på sjekken din. Én mulighet er å skrive de tre kopiene av (x + 2) og be deg gruppere leddene. |
| Si «Jeg vet hvordan jeg distribuerer. Jeg får ikke [[assistive-technology|skjermleseren]] til å lese det som står i parentesene.» | Den gjør uttrykket tilgjengelig med en gang. Den gir ikke grunnleggende algebraoppgaver. |
| Rett opp arbeidet ditt og forklar feilen. | Den godtar rettelsen og gir deg en sjanse til å bruke ideen uten samme hjelp. |

For en tekstbasert chatbot kan det å vente ganske enkelt bety å avslutte et svar etter ett nyttig spørsmål. For en levende tavle kan du prøve å ta en tenkepause, jobbe på kladdepapir og bytte til en annen inndatametode. Hvor ofte avbryter programvaren? Hvor ofte må du spørre to ganger for å få hjelp? En timer alene kan ikke si hvilken av disse situasjonene du er i. En [[shu-measuring-optimal-challenge-language-tutoring-2026|studie av samtalepraksis i språk]] illustrerer hvordan du kan se på en sekvens av forsøk, forespørsler og hint for å vurdere om en aktivitet er for vanskelig. Hva en student gjør utenfor skjermen, er fortsatt stort sett usynlig.

## Hva skjer når du tar bort hjelpen?

Prøv 5(2 + y). Se først om studenten sjekker svaret uten å bli minnet på det. Spør senere hvordan de kan sjekke en medstudents påstand om at 5(2 + y) og 10 + y gir samme resultat for hver verdi av y.

Det er en del av det å [[scaffolding|trappe ned støtten]]. Etter hvert vil du at studenten skal stille *seg selv* noen av spørsmålene veilederen hadde stilt. Se [[self-regulated-learning|selvregulert læring]] og [[metacognition|å følge med på sin egen tenkning]].

For en mer omfattende aktivitet kan du utforme et første forsøk, sammenligne studentenes ulike løsninger og deretter undervise i det underliggende prinsippet. Sammenligningen og undervisningen er viktige deler av [[productive-failure|produktiv feiling]]. Å bare deaktivere hintknappen i ti minutter oppnår ikke alt dette.

Se også [[developing-ai-tutor|å utvikle en AI-veileder]], [[ai-diagnosing-student-misconceptions|å finne ut hvorfor en student gjorde en feil]] og [[ai-tutor-memory|hva en veileder bør huske neste gang studenten kommer tilbake]].
