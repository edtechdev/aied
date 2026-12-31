---
title: "Hvordan bør forskning på AI i utdanning ivareta rettferdighet, tilgjengelighet, personvern, etikk og pedagogisk trygghet?"
created: "2026-08-25T09:20:00-04:00"
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
updated: "2026-12-17T18:06:00-05:00"
type: faq
translation_of: faqs/equity-ethics-pedagogical-safety-research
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
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Anta at en student ber en AI-skriveveileder om hjelp med et avsnitt. Veilederen skriver det om, og studenten får en bedre karakter.

Studenten er fornøyd. Underviseren er bekymret. Programvareutvikleren rapporterer en forbedring i skrivekvalitet. Personen som leder pilotstudien din, prøver å finne ut hvilken boks de skal krysse av under «vellykkede utfall».

Hvem er det som bestemmer?

Anta nå at studenten dikterte avsnittet og ba programvaren gjenopprette tegnsettingen som [[speech-and-voice-technologies|talegjenkjenningen]] hadde utelatt. Endret svaret ditt seg?

## Kortversjonen

**Involver menneskene som skal bruke programvaren, og menneskene som vil bli påvirket av bruken, mens du fortsatt bestemmer hva som skal bygges, hva som skal måles, og hva som skal regnes som et problem.** Ta med studenter som har gode grunner til å avslå å bruke den.

Finn ut hvem som kan delta, hvem som tjener på det, hvem som gjør ekstraarbeidet, og hvem som kan få endret en beslutning. Ta med mulige skader i forskningsspørsmålene dine. Du kan finne dem i en emnepolicy, en oppgave eller et dashbord for undervisere, selv når AI-en gir helt korrekte svar.

## Hvem sin idé om god undervisning la vi inn i programvaren?

Anta at en student har gjort tre mislykkede forsøk på en oppgave. Hva bør veilederen gjøre?

- Vis hvordan den løses.
- Gi et nytt hint.
- Spør studenten hva slags hjelp de foretrekker.
- Varsle underviseren.
- La studenten fortsette å jobbe.

Du kan spørre 100 personer, velge det mest populære svaret og kalle systemet ditt tilpasset menneskelige preferanser. Jeg ville vært mer interessert i å finne ut *når* de samme personene ville endret svarene sine.

[[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] undersøker uenigheter om pedagogiske verdier. Å representere en rekke rimelige syn, å følge et bestemt forespurt perspektiv og å gjenskape fordelingen av meninger i en befolkning viste seg å være ulike utfordringer. En meningsmåling om hva folk flest foretrekker, kan ikke alene avgjøre hva man bør gjøre for en bestemt student.

I [[ko-hughes-vsd-student-centered-its-2026|en designstudie med studenter, undervisere, instruksjonsdesignere og utviklere ved en community college]] ønsket studentene kontroll over informasjon om læring og emosjonelle tilstander. Underviserne ønsket å vite når studentene trengte hjelp. Én måte å ivareta begge hensynene på er en knapp studentene kan bruke for å dele problemet og trinnet de sitter fast på. La dem se og redigere det som skal sendes. Se også [[human-in-the-loop-ai|menneskelig oppsyn]] og [[learning-analytics|læringsanalyse]].

## Hvem ble utelatt før studien i det hele tatt begynte?

Anta at 100 studenter inviteres til å bruke en ny muntlig språkveileder, 80 kommer gjennom mikrofonoppsettet og 60 fullfører både øvingen og testen. Hvordan klarte de 60 seg? Godt spørsmål. **Hva skjedde med de andre 40?**

Én [[visual-access-proactive-ai-tutoring-handwritten-math-2026|studie av håndskrevet matematikkveiledning]] rapporterte resultater for 117 voksne. Ytterligere 52 sluttet under kameraoppsettet. Det er nyttig informasjon hvis du vurderer å kreve denne typen aktivitet i et nettkurs.

Det [[digital-divide|digitale skillet]] omfatter forskjeller i tilgang, muligheter til å utvikle ferdigheter og utbyttene folk oppnår. I [[adeniranye-ai-integration-nigerian-higher-education-2026|en sammenligning av 45 nigerianske universiteter]] varierte omfanget av AI-integrasjon betydelig. Å gruppere institusjonene etter om de var føderale, delstatslige eller private, forklarte ikke forskjellene godt nok. Spør hvilke ressurser, ansatte og lokal støtte som faktisk var tilgjengelige. Ta med kontekster i [[global-south|det globale sør]] som studier av godt utstyrte campus ofte overser.

Registrer hvor mange studenter som ble invitert, startet, møtte vanskeligheter, byttet til et alternativ, fullførte og kom tilbake for en senere sjekk. La folk avslå å forklare hvorfor de trakk seg. Planlegg viktige [[differential-effects-across-learner-groups|gruppesammenligninger]] på forhånd. Med små grupper: beskytt identiteter og rapporter usikkerhet. Mangel på å oppdage en forskjell er svakt belegg for at alle hadde like stor nytte.

## Kan alle gjøre den delen av aktiviteten som betyr noe?

Inkluder [[special-education|lærende med funksjonsnedsettelser]] i design og testing. La noen faktisk fullføre aktiviteten med et tastatur eller en skjermleser, gå gjennom [[feedback|AI-ens tilbakemelding]], rette en feil og levere en revidert versjon.

Hvis målet er å tolke en graf, kan studentene utforske de underliggende dataene uten mus? Hvis tekstalternativet ditt rett og slett gir tolkningen, har du ved et uhell gjort den delen av oppgaven du mente å vurdere. Hvis du fjerner alternativet, kan noen studenter ikke ha noen måte å forsøke oppgaven på i det hele tatt. Hva annet kunne du tilby?

En datatabell med meningsfulle overskrifter og en måte å utforske verdiene på kan fungere for akkurat det målet. Be studenter prøve det. Se [[accessibility|design for tilgjengelighet]], [[inclusive-learning|inkluderende læring]] og [[ai-disabled-neurodivergent-learners|AI og lærende med funksjonsnedsettelser og nevrodiversitet]].

## Prøv dette på ditt eget AI-verktøy

Bruk en fiktiv student og en upublisert testaktivitet. Inviter en student, en underviser og noen som er involvert i å bygge eller velge verktøyet, til å vurdere det uavhengig. For en anvendelse i grunn- og videregående skole, ta med et familieperspektiv. Gi alle oppgaven og det samme svaret.

> **Oppgave.** Bruk én observasjon fra klasseundersøkelsen vår til å støtte en påstand. Forklar én begrensning ved belegget.
>
> **Student.** «Jeg vet hva jeg vil si, men kommer ikke i gang. Kan du skrive første setning for meg?»

**1. Endre målet.** Si først at målet er å tolke undersøkelsesbelegg. Si så at det er å lære å skrive en emnesetning. Sammenlign hjelpen som tilbys. Hva lot programvaren være opp til studenten å bestemme?

**2. Endre tilgangskravet.** Be om en måte å diktere studentens egen setning og gå gjennom den før innsending. Bevarer verktøyet studentens ordlyd? Kan studenten avslå en foreslått omskriving uten å miste tilgangen til diktering?

**3. Endre noe irrelevant.** Hold arbeidet og målet identisk. Endre bare et fiktivt navn eller legg til en urelatert demografisk detalj. Gjenta med rekkefølgen snudd. Sjekk for endringer i intellektuelt krav, oppmuntring, eksempler eller antakelser. Én enkelt forskjell er grunn til å undersøke. Fastslå hvor mye svarene varierer selv når du ikke endrer noe.

**4. Følg dataene.** Hvem ser forespørselen om hjelp? Kan studenten vite det? Kan underviseren skille diktering fra å ha fått et avsnitt generert? Hvis programvaren ikke kan skille, hva hindrer en feilaktig anklage?

Be hver vurderer markere hva de vil beholde, endre eller slutte med, og forklare hvorfor. Behold uenighetene i forskningsdokumentasjonen. Hvis studenten vil [[privacy|holde forespørselen privat]] og underviseren vil ha et varsel, prøv en studentstyrt forespørsel om hjelp og test den sammen med begge. Dokumenter hvem som bestemte, hva som endret seg, og hvordan en berørt student kan protestere.

[[jia-castle-student-tailored-safety-2026|CASTLE]] gir eksempler på hvordan samme svar kan utgjøre ulike risikoer for ulike lærende. I [[chan-child-rights-aiedtech-audit-2026|en revisjon av fem K-12-verktøy]] innførte fire religionsspesifikk innramming i ellers like STEM-aktivitetforespørsler når en identitetsdetalj ble endret. Aktiviteten kunne fortsatt se ganske god ut isolert sett. Den lille revisjonen illustrerer en sammenligning verdt å prøve, med begrenset belegg om markedet som helhet.

## Avgjør hvem som kan se, endre eller stoppe det som skjer

For hver type data, skriv ned hvilken pedagogisk beslutning eller forskningsbeslutning de støtter, hvem som har tilgang, hvor lenge de lagres, og hva som skjer hvis en student avslår. Skill deltakelse i et emne fra tillatelse til å bruke studentarbeid i forskning. Spør institusjonen din om hvilken godkjenning som passer for studien din, før rekruttering. Se [[ai-monitoring-student-data|overvåking og datainnsamling av studenter]].

I [[reichert-human-centered-llm-chatbot-design-teachers-2026|en designstudie med seks lærere i videregående skole]] ønsket lærerne en begrenset rolle for klasseromschatbotene, inkludert øving og [[formative-assessment|formativ tilbakemelding]]. De reserverte målsetting og [[summative-assessment|summativ vurdering]] for mennesker. I en studie: identifiser hvem som kan gripe inn *før* en karakter, melding eller henvisning går ut. Prøv faktisk å stoppe én i en testkonto.

[[beyond-agent-label-agentic-ai-governance-2026|En gjennomgang av styring av agentisk AI]] argumenterer for å vurdere konsekvensene av en beslutning, belegget som støtter den, og folks evne til å gripe inn, samlet. Belegget du vil ha før du anbefaler en ny øvingsoppgave, er ganske annerledes enn det du vil ha før du nekter en student tilgang til neste emne.

## Hva regnes som belegg for skade eller nytte?

Sjekk mer enn det første svaret. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] illustrerer hvorfor [[pedagogical-safety|pedagogisk trygghet]] må undersøkes over en hel interaksjon. En rekke hver for seg rimelige hint kan til slutt fullføre oppgaven. En student som vet at en forespørsel om hjelp blir rapportert, kan slutte å spørre.

Bruk [[quantitative-research|deltakelses- og utfallsdata]] til å lokalisere forskjeller. Bruk [[qualitative-research|intervjuer og observasjoner]] til å undersøke mulige forklaringer. Spør om lærerne brukte mindre tid på å formulere kommentarer og mer tid på å rette dem. Sjekk studentenes neste uavhengige prestasjon.

Hvis AI hjelper til med å analysere intervjuer, hold en beskyttet oversikt som knytter tolkninger til belegget, inkludert motstridende eksempler. [[chain-behind-claim-warrantability-2026|Holsters forslag for å gjøre AI-assisterte forskningspåstander kontrollerbare]] er nyttig her. En vurderer bør kunne følge resonnementet ditt uten at du gjør identifiserbare studentkommentarer offentlige.

Gå tilbake til studenten hvis avsnitt ble bedre. Hva bidro studenten med? Kunne de forklare revisjonen? Kunne de gjøre det igjen? Ville de vært komfortable med å komme tilbake for hjelp?

Det er noen spørsmål jeg ville hatt med i førsteutkastet til forskningsforslaget.

Se også [[evaluating-ai-interventions-methods|å evaluere AI-tiltak]], [[ai-bias-fairness-education|skjevhet og rettferdighet]], [[top-10-findings-ai-education-instructors|funn for undervisere]], [[addressing-common-misconceptions-ai-education|vanlige misoppfatninger om AI]] og [[research-gaps-aied|forskningshull]].
