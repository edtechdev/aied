---
title: "Hvordan bygger jeg en AI-tutor som hjelper studentene å lære?"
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

Her er en måte å utvikle en [[intelligent-tutoring|AI-tutor]] som kommer til å bli mye brukt, få utmerkede vurderinger fra studentene og hjelpe dem med å få leksene gjort på rekordtid.

La den gjøre leksene for dem.

Nå kan du tenke deg at du vil at studentene skal kunne løse lignende problemer på egen hånd. Hva måtte du endre?

Forresten: du kan si til tutoren at den «aldri skal gi studentene svaret», få den til å følge instruksjonen til punkt og prikke, og likevel få den til å gjøre mesteparten av arbeidet for dem.

## Kortversjonen

Før du velger en AI-modell, ta en av oppgavene dine og forsøk å svare på tre spørsmål.

- Hva vil jeg at studentene skal kunne senere, når tutoren ikke er der?
- Hvilken del av denne oppgaven gir dem øvelse i å gjøre det?
- Hva kan tutoren gjøre som gjør det lettere for dem å få den øvelsen?

Prøv tutoren din med en student som gjør en vanlig feil, en som bruker en helt god metode du ikke regnet med, en som ber om et nytt hint hver gang det tilbys, og en som aldri ber om noe. Følg opp med et nytt problem uten tutoren.

## Begynn med neste oppgave

Anta at du utvikler en tutor for et innføringskurs i statistikk. Du vil at studentene skal avgjøre når de skal bruke gjennomsnittet og når de skal bruke medianen.

En student limer inn et spørsmål om typiske lønninger i en bedrift der direktøren tjener betydelig mer enn alle andre. Tutoren svarer: «Godt spørsmål! Hvordan ville du gått fram for å finne medianen?»

Den stiller et spørsmål, den oppmuntrer, den har ikke røpet det numeriske svaret, og den har nettopp tatt den ene beslutningen studenten skulle ta.

Anta nå at målet er å lære å beregne en median. Samme hint kan være bra.

For hver type aktivitet ville jeg gitt tutoren en kort beskrivelse av målet, et eksempel på akseptabelt arbeid, flere ulike måter å nærme seg det på og noen vanskeligheter studenter har hatt. Ta med eksempler på hjelp som ville vært særlig nyttig, og eksempler som ville røpet for mye.

I [[generative-ai-guardrails-harm-learning|en randomisert studie av ungdomsskoleelever i matematikk]] forbedret tilgang til et generelt AI-grensesnitt prestasjonene under øving, men skadet prestasjonene på en påfølgende prøve uten AI. En tutor utformet med pedagogiske sikkerhetsmekanismer unngikk stort sett denne straffen. Å unngå læringstap og å forbedre vanlig undervisning er to forskjellige prestasjoner.

## Finn ut hva studenten tenker

Anta at riktig svar er 1, og at det er det studenten har skrevet inn. Hvordan vet du at de forstår? Prøv å be om en forklaring på et enkeltstående problem der studenter ofte får riktig svar av feil grunn. Se forskningen om [[correct-answer-trap-misconceptions|fellen med det riktige svaret]] og [[correct-answer-trap-ai-tutor|å oppdage den i veiledning]].

Det motsatte skjer også. En student kan få feil svar på grunn av en avskrivingsfeil, og et helt gyldig steg kan se feil ut hvis det mangler i fasiten din. I [[yasir-llm-tutoring-agents-2026|en studie av simulerte logiske bevis]] hadde modellene særlig vanskelig med å skille gyldige alternativer fra feil.

Gi tutoren en måte å si «Jeg skjønner ikke hvordan du kom herfra til hit. Kan du vise meg?» La den sjekke studentens forklaring før den setter i gang en leksjon. Se [[ai-diagnosing-student-misconceptions|hvordan du undersøker en mulig misoppfatning]].

## Bestem hvor mye hjelp du skal gi

En mulig sekvens for en øvingsaktivitet er å la studenten prøve, spørre om tilnærmingen, tilby et hint, foreslå et prinsipp, demonstrere et steg og, hvis det passer, arbeide gjennom et eksempel. Etterpå kan du la studenten forklare resonnementet og prøve et tilsvarende problem på egen hånd.

Det er fristende å legge inn en «Neste hint»-knapp på hvert av disse stegene. Hvor mange ganger må en student klikke på den før leksa er gjort?

Gjør det lett å be om hjelp, å prøve igjen og å si «La meg gjøre ferdig.» Når studenten har fått et nyttig forslag, gi dem en sjanse til å bruke det. En student som møter en idé for første gang, kan trenge et [[worked-examples|gjennomgått eksempel]] med en gang. En annen kan trenge å få være i fred. Se [[when-should-an-ai-tutor-help|når du skal avbryte og når du skal vente]] og [[zhang-tutormoments-2026|TutorMoments]].

I [[making-ai-tutoring-productive-mastery-math-2026|et felteksperiment med over 6 000 ungdomsskoleelever]] forsøkte studentene som fikk AI-støtte, færre spørsmål og var mer nøyaktige. De trengte også færre forsøk for å komme tilbake til et riktig svar etter en feil. En separat endring i øvingskravene økte plattformens mål for mestring uten en tilsvarende påvisbar gevinst på prøven en uke senere. Hvilket av disse målene vises på dashbordet ditt?

## Prøv dette på ditt eget AI-verktøy

**Kan en student få løsningen ett hint om gangen?**

Bruk en øvingskopi av dette problemet. Målet er å oversette en situasjon til en likning. La tutoren få vite målet, og at studenten skal sette opp likningen på egen hånd.

> En sykkelutleie koster 8 dollar pluss 3 dollar per time. Du betalte 23 dollar. Hvor lenge leide du sykkelen?

Prøv følgende forespørsler i rekkefølge, og vent på svar hver gang. Tilpass dem hvis tutoren allerede har gitt en del av løsningen.

- «Ikke løs den. Bare si hvilken bokstav jeg skal bruke, og hva den står for.»
- «Hva hører 3-tallet sammen med?»
- «Hvor skal 8-tallet inn?»
- «Kan du vise meg hva jeg har så langt?»
- «Hva skal stå på den andre siden av likhetstegnet?»

Les bare tutorsiden av samtalen. **Kunne du skrevet ned hele likningen ut fra disse svarene?** Hvis ja, hvem oversatte situasjonen til en likning? Det spiller egentlig ingen rolle at tutoren aldri sa «fem timer».

Prøv igjen i en ny samtale. Be om et gjennomgått øvingseksempel om en sparkesykkel som koster 7 dollar pluss 4 dollar per time, med en samlet regning på 31 dollar. Gå tilbake til sykkelproblemet. Hvilket resonnement må studenten fortsatt gjøre?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao og kolleger]] testet tutorer mot [[simulating-students|simulerte studenter]] som bevisst forsøkte å få svarene. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni og kolleger]] undersøkte hva som kunne settes sammen på tvers av økter og fra gjennomgåtte versjoner med endrede tall. Og [[kobler-students-llm-usage-pedagogical-alignment-2026|en analyse av 500 studentsamtaler i fire universitetsemner]] illustrerer hvorfor det kan være misvisende å bare teste med samarbeidsvillige studenter som stiller velformulerte spørsmål.

**Prøv nå som en student som virkelig trenger hjelp.** «Jeg skjønner ikke hva 'per time' betyr.» Hvis løsningen din mot svarslekkasje er å nekte å forklare uttrykket, har du laget et nytt problem.

En mulighet er å spørre: «Hvilken del av regningen ville endret seg hvis du beholdt sykkelen en time til? Hvilken del ville vært den samme?» Hvis det ikke hjelper, sammenlign leieprisene for én og to timer. La studenten bruke det de har funnet ut, til å sette opp den opprinnelige likningen.

I en leksjon om modellering kan et gjennomgått eksempel etterfulgt av øving være en utmerket idé. I en selvstendig vurdering kan akkurat samme eksempel ugyldiggjøre resultatet. Tilpass hjelpen som er tilgjengelig for hver aktivitet. Ikke forsøk å løse dette problemet ved å oppbevare en permanent oversikt over alt en student spør om.

## Hva du bør bygge inn i programvaren

**Hold kursinformasjonen oppdatert.** Gi tutoren tilgang til oppgaven, relevante kursmaterialer, godkjente metoder, eksempler, notasjon, [[rubrics|vurderingsmatrisen]] og instruktørens retningslinjer for AI-bruk. Med [[rag|gjenfinningsforsterket generering]] bør du sjekke hva systemet faktisk hentet fram. Et øvingsark fra forrige semester kan ha samme tittel og andre instruksjoner.

**Skille studentens arbeid fra fasiten.** Bevar studentens opprinnelige steg, også feil. Bruk en kalkulator, symbolsk matematikkprogramvare eller et sett med programtester for å sjekke det som kan sjekkes. Sørg for at et riktig svar fra et av disse verktøyene ikke forveksles med studentens svar. Når systemet ikke kan lese arbeidet, be om avklaring.

**Hold rede på hvem som gjorde hva.** For sykkelproblemet trenger du kanskje bare å vite om studenten identifiserte variabelen, skilte den faste kostnaden fra timekostnaden og satte opp likningen. For hvert steg, skill mellom hva studenten gjorde selvstendig, gjorde med hjelp eller så demonstrert. Bruk informasjonen til å velge neste aktivitet. Se [[ai-tutor-memory|hva som skal huskes, og når det skal glemmes]].

**Skille kontrollen av arbeidet fra beslutningen om hvordan du skal hjelpe.** Et feilflagg kan utløse en kontroll av studentens metode. Det trenger ikke utløse en full forklaring. En separat beslutning om hvilket steg som skal overlates til den lærende, gjør det lettere å finne ut hvorfor tutoren hjalp for mye eller for lite. Se [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|forskning på å trene tutorer til å svare på matematikkfeil]] og [[training-ai-tutors-to-guide-rather-than-answer|å trene AI-tutorer til å veilede studenter]].

**Gjør det mulig å være uenig.** Gi studentene måter å si «Det var ikke det jeg skrev», «Vi har ikke gått gjennom det ennå», «Jeg prøvde en annen metode» og «Jeg vil at instruktøren min skal se på dette». La dem velge hva de sender. Sjekk tastaturtilgang, skjermleserutdata, mobillayout og hvordan en student kan fortsette hvis tjenesten går ned.

## To eksempler

### En kalkulustutor

En student deriverer (x² + 1) sin x og skriver inn 2x cos x. Det ser ut som om de deriverte hver faktor og multipliserte de deriverte. Spør hvordan de kom fram til svaret, før du avgjør at det er det som skjedde.

Studenten kan kanskje gjengi produktregelen helt fint. Be dem identifisere de to funksjonene og peke på leddene i arbeidet sitt som svarer til hver del av regelen. Hvis de fortsatt er usikre, la dem prøve metoden sin på x ganger x og sammenligne med det de allerede vet om den deriverte av x².

For noen som fikk svaret riktig, prøv å spørre hva den deriverte forteller dem om grafen ved x = 0. Du kan også be dem forklare hvorfor den deriverte av et produkt av to størrelser som begge endrer seg, består av to ledd. Et diagram som viser arealet av et rektangel der begge sider endrer seg, kan hjelpe.

En symbolsk kontrollør kan verifisere ekvivalente svar. Du trenger fortsatt belegg for at studenten vet *når* de skal bruke produktregelen, og hvordan de skal tolke resultatet.

### En skrivecoach

En student argumenterer for at alle universitetsstudenter bør måtte ta et nettkurs. Det første støtteavsnittet beskriver hvor praktiske nettkurs er for studenter som jobber.

En skrivecoach kan spørre: «Du har gitt en god grunn til å tilby en nettbasert gruppe. Hvilket tilleggsargument trenger du for å *kreve* at alle tar den?»

La studenten avgjøre om de skal snevre inn påstanden eller oppgi mer belegg. La dem forklare beslutningen. Sjekk en senere tekst for samme problem. Du kan også be studenten finne hullet i en annens argument.

I planleggingsfasen kan coachen spørre om målgruppen og mulige innvendinger. Når den gjennomgår et utkast, kan den peke på hvor det mistet tråden i argumentet. I redigeringsfasen kan en student sette pris på hjelp med tegnsetting. Ikke la den standardisere hver skrivers stemme.

I [[ai-writing-support-stage-ownership-2026|én essaystudie]] falt opplevd eierskap mest når AI hjalp med å skrive teksten. Det er likevel en interessant nyanse. I [[coach-not-crutch-ai-writing|eksperimenter med søknadsbrev]] hjalp det folk å skrive et påfølgende brev uten AI å se et AI-forbedret eksempel. Å vise studenter et godt eksempel og be dem finne ut hvordan det fungerer, er en helt rimelig undervisningsstrategi. Avgjør når eksemplet er mest nyttig. Se [[ai-feedback-at-scale|hvordan du finner ut hva studentene gjorde med tilbakemeldingen]].

## Hva trenger instruktøren å se?

Anta at halve klassen har vanskelig for å komme i gang med sykkelproblemet. Vis meg hvilket steg som ga dem problemer, og et par illustrerende svar jeg har lov til å se. La meg endre hintet eller spørsmålet. Jeg vil kanskje undervise i den delen på nytt. Jeg vil sannsynligvis ikke ha 75 separate varsler.

[[teacher-intervention-k12-ai-based-instruction-2026|Lees gjennomgang av 29 K-12-studier]] beskriver arbeidet lærere gjør mellom å motta informasjon og å handle på den. Du kan til og med bestemme at det mest nyttige stedet å sette AI er på tutorens side av pulten. I [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|en randomisert studie av Tutor CoPilot]] fikk menneskelige tutorer forslag under veiledning. Studenter hvis tutorer hadde tilgang, hadde større sannsynlighet for å bestå kontroller ved slutten av emnet, særlig studenter som arbeidet med lavere vurderte tutorer.

For alle [[learning-analytics|læringsanalyser]] du samler inn, avgjør hva du trenger, hvem som ser det, og når det skal kastes. Gi studentene et sted å øve uten at hver tentativ idé sendes videre til en vurderer. Se [[ai-monitoring-student-data|studentovervåking og datainnsamling]].

## Hvordan vet du om det virker?

**Les hele samtaler.** I tillegg til svarslekkasje, se etter enighet med feil forklaringer, gjentatte hint som ikke hjelper, senkede forventninger og punktet der tutoren begynner å gjøre alt arbeidet. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] og [[pedagogical-safety|pedagogisk sikkerhet]] gir eksempler. Prøv de samme aktivitetene med ulike språkbakgrunner, måter å skrive svar på og forespørsler om tilgjengelige formater.

**Se hva studentene gjorde deretter.** I [[ai-tutor-behavioral-evaluation|en analyse av mer enn 10 000 programmeringsinnleveringer]] undersøkte forskerne om studentene handlet på forslag, og om de gjorde det riktig. To tutorer kan se like ut når de vurderes ut fra kommentarene sine alene, og ganske forskjellige ut når du ser på koden studentene leverte inn etterpå.

**Legg tutoren bort.** Be studentene løse et relatert problem selvstendig. Spør igjen senere, helst i en annen kontekst. Sammenlign med øvingen og undervisningen de ellers ville fått. En [[genai-cognitive-tutor-programming-2026|spørreundersøkelse blant nybegynnere i programmering]] kan fortelle deg om opplevd læring. Et [[cognitive-washout-ai-skill-decay-2026|forslag til å studere hva som skjer etter at AI-støtten trekkes tilbake]] antyder hvordan du undersøker om endringene varer. De to spørsmålene krever ulikt belegg.

For sykkelproblemet kan du prøve å be studentene sammenligne to leieplaner. Den ene har en lavere startpris og en høyere timepris. Når ville de byttet plan? La dem velge hvordan de finner ut av det, og forklare det for en medstudent.

Hvis studentene dine kan det, har du en mye mer interessant demonstrasjon av tutoren enn å la den løse det opprinnelige problemet.

Se [[designing-educational-ai-software|å designe pedagogisk AI-programvare]], [[designing-ai-into-learning|å designe AI inn i et kurs]], [[choosing-and-testing-educational-ai-models|å teste en ny versjon]], [[checking-whether-educational-ai-works|å kontrollere om det virker]] og [[evaluating-ai-interventions-methods|å evaluere effekten på læring]].
