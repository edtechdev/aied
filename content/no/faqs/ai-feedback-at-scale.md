---
title: "Hvordan kan AI hjelpe meg med å gi bedre tilbakemeldinger i stor skala?"
created: "2026-09-16T15:58:20-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Anta at du underviser i fem grupper i et emne med 30 studenter i hver gruppe. Du bruker bare 10 minutter på å gi hver student [[feedback|individuell tilbakemelding]] på en oppgave.

Det er 25 timer. For én oppgave.

Anta nå at AI kunne gi alle 150 studentene en side med kommentarer på noen minutter. Hvordan ville du finne ut om det var en forbedring?

Her er et spørsmål du kan stille studentene neste gang du ser dem.

> Hva gjorde du annerledes som følge av tilbakemeldingen du fikk på forrige oppgave? Kan du vise meg et eksempel?

Forresten: hvis de ikke kan komme på noe, når var neste anledning du ga dem til å bruke den?

## Kortversjonen

**Gi studentene noe å gjøre med tilbakemeldingen mens de fortsatt kan bruke den.** En kommentar dagen før en oppgave skal leveres, kan være verdt betydelig mer enn en side med kommentarer to uker etter at den er vurdert.

Jeg ville brukt AI til å hjelpe studentene med en første øvingsrunde, hjelpe meg med å identifisere et problem flere studenter har, og hjelpe meg med å skrive utkast til eller forbedre en kommentar. Jeg ville begynt i det små. Prøv ett kriterium på én oppgave, la studentene gjøre noe med forslaget, og se hva de gjør på neste oppgave.

## Hvem ble bedre?

I [[farrokhnia-genai-feedback-student-revisions-2026|et eksperiment med 70 universitetsstudenter som skrev argumenterende essay på persisk]] ga én måte å prompte ChatGPT høyere vurderte tilbakemeldinger enn både en enklere prompt og en erfaren instruktør. Ble studentene som fikk de høyere vurderte tilbakemeldingene, bedre i essayene sine? Forskerne fant ikke den fordelen.

Det andre spørsmålet er om studentene kan gjøre en bedre jobb med et *nytt* stykke tekst. I [[genai-feedback-design-multisite-experiment|en studie av 1 176 førsteårsstudenter i 48 grupper ved fire universiteter]] arbeidet studentene med vitenskapelige argumenter. Noen fikk AI-kommentarer direkte. Andre vurderte eget arbeid først. En annen gruppe vurderte arbeidet sitt, fikk [[peer-assessment|tilbakemelding fra medstudenter]] og deretter AI-tilbakemelding. Det var også en gruppe med bare medstudenter.

På en senere oppgave uten AI gjorde gruppene som hadde vurdert arbeidet sitt før de fikk AI-kommentarer, det bedre enn gruppen som fikk AI-kommentarer direkte. Det er en endring du kan prøve i så godt som ethvert emne. Den krever ikke en annen AI-modell.

## La studenten gå først

For eksempel, før du lar AI kommentere en labrapport, be studentene gjøre følgende.

- Understrek konklusjonen din.
- Uthev den konkrete observasjonen eller målingen som støtter den best.
- Sett et spørsmålstegn ved en påstand du er usikker på.
- Hva ville du hatt en andremening om?

Du blir kanskje overrasket over hvor mye som blir revidert før noen gir tilbakemelding. Hvis en medstudent leser rapporten etterpå, be medstudenten peke på belegget de mener støtter konklusjonen. Valgte de samme belegg?

[[scaffolding-srl-feedback-genai-human-peers|Gu og kolleger]] fant en liten fordel for en strukturert AI-aktivitet framfor medstudentvurdering på et mål for [[feedback-literacy|tilbakemeldingskompetanse]]. Begge innebar støtte til å bruke tilbakemelding. Evnen til å vurdere andres arbeid og muligheten til å få umiddelbart svar på ditt eget spørsmål gir gode grunner til å inkludere begge.

For en kort oppgave kan du bare spørre: «Hvilken del av dette bør jeg se nærmest på, og hvorfor?»

## Prøv dette på ditt eget AI-verktøy

Her er en liten øvelse du kan bruke i et lærerverksted. Dette er oppdiktede data og eksempelsvar.

**Oppgaven.** Bruk resultatene fra klasseundersøkelsen vår til å komme med én påstand. Forklar én begrensning ved belegget.

**Studentens utkast.** «Tjue av de 25 studentene som svarte på undersøkelsen, sa at de så gjennomgangsvideoene. Dette beviser at det å se videoene forbedret prøvescorene våre.»

Gi verktøyet oppgaven og utkastet. I første forsøk, be det gi studenten tilbakemelding. I andre forsøk, prøv følgende.

> Gi tilbakemelding på bruken av belegg. Siter den delen av studentens arbeid du svarer på. Identifiser én ting studenten gjorde bra. Still ett spørsmål som hjelper studenten med å avgjøre hva som skal revideres. Overlat omskrivingen til studenten. Hvis informasjon mangler, si hva som mangler.

Se nå på hva den gjorde.

| Hvis kommentaren sier ... | Hva jeg ville gjort med den |
| --- | --- |
| «Utmerket analyse! Vurder å legge til mer støttende detaljer.» | Slett rosen for en analyse studenten ikke har gjort. Hvilken detalj mangler? |
| «Endre 'beviser' til 'tyder på'.» | Spør om undersøkelsen inneholdt *noen* informasjon om prøvescorer. Å endre verbet etterlater fortsatt en påstand uten belegg. |
| «Du rapporterte både antallet som så videoene, og antallet som svarte. Hva fortalte undersøkelsen deg om prøvescorene deres?» | Behold den. Studenten har et konkret spørsmål å undersøke. |
| «Her er et revidert avsnitt ...» | Spar den til en mulig sammenligningsaktivitet senere. Se hva studenten kan gjøre først. |

**Gi den også en revisjon.** «De fleste studentene som svarte, sa at de så videoene. Vi spurte ikke om prøvescorene deres.»

Erkjenner verktøyet at studenten tok opp problemet? Eller genererer det nok en side med forslag fordi du ba om tilbakemelding?

Prøv så samme idé på en annen oppgave uten AI. «De fleste studentene som kom på gjennomgangsøkten, sa at den var nyttig. Kan vi konkludere med at de gjorde det bedre på eksamen?» Spør studentene hvilken tilleggsinformasjon de ville hatt, og hvorfor.

Du kan bruke det siste spørsmålet med hele klassen på et par minutter. Hvis de fleste studentene bommer på det, ville jeg brukt litt undervisningstid på det. Jeg ville ikke sendt ut 150 flere individuelle kommentarer.

## Hvilke deler av dette kan AI gjøre for deg?

**Før studentene leverer.** Oppgi oppgaven, relevante [[rubrics|vurderingsmatrisekriterier]] og ett eller to eksempler. La studentene sjekke om de har svart på spørsmålet eller utelatt påkrevd informasjon. La systemet peke på det relevante avsnittet. Et tomt resultat eller «Jeg kan ikke si det» kan være et helt rimelig svar.

**Mens du gjennomgår arbeid.** Prøv å be AI kritisere *ditt* utkast til kommentar. «Hva antar jeg at studenten vet hvordan de skal gjøre? Finnes det et konkret neste steg?» I [[learner-centered-feedback-ai|en studie av 21 instruktører som brukte PolyFeed]] brukte lærerne verktøyet til å identifisere utelatelser, og brukte også tid på å dempe ros og fjerne forslag. Ta med den tiden i ethvert anslag over spart tid.

**Før du publiserer kommentarer.** Les eksempler på hva studentene vil se, også kommentarer til uvanlige men gyldige tilnærminger. Behold kontrollen over vurderinger som påvirker en karakter, en henvisning eller en permanent journal. [[becerra-aicofe-feedback-2026|AICoFE]] illustrerer hvordan en lærer kan velge og redigere forslag fra flere modeller. I [[wang-triadic-llm-teacher-k12-writing-2026|en toårig K-12-studie av skriving]] var lærerens utvalg og redigering assosiert med sterkere skriverytelser. Det var en observasjonsstudie, så vi kan ikke isolere effekten av lærerens redigeringer.

**Etter at studentene reviserer.** Se etter en endring i resonnementet i [[writing-education|skriving]]. I [[tian-coders-disagree-icap-feedback-2026|en studie av 100 AI-kommentarer på skriving]] var to personer som brukte [[icap-framework|ICAP-rammeverket]], enige om nivået på tenkningen som ble bedt om i 73 tilfeller. Selv «legg til et eksempel» kan bety å kopiere et eksempel som allerede er gitt, eller å komme på et selv. Du lærer mer ved å se på eksemplet studenten la til, og spørre hvorfor de valgte det.

## Virker dette utenfor skriveemner?

Anta at en student leverer et matematisk bevis og hopper over et steg. «Oppgi hvilket teorem som rettferdiggjør å gå fra linje 3 til linje 4, og vis at betingelsene holder» gir studenten noe å gjøre. Å oppgi teoremet og bruken av det kan ha fullført beviset.

I [[gohr-formative-feedback-undergraduate-math-2026|en studie av formativ tilbakemelding i universitetsmatematikk]] forbedret en vurderingsveiledning og et gjennomgått eksempel samsvaret mellom modellens og ekspertens karakterer. Studien brukte 65 forfatterskrevne oppgaver og AI-evaluatorer til å vurdere kommentarer. Hvor godt studentene lærer å skrive påfølgende bevis, er fortsatt et åpent spørsmål.

## Hva om studentene bare godtar hvert forslag?

Gi dem noen dårlige råd å øve på å avvise. Eksemplet «beviser» til «tyder på» over holder. Be studentene finne et forslag de ville godtatt, endret eller avvist, og forklare beslutningen ved hjelp av arbeidet sitt eller kriteriene. **Gi uttelling for en godt begrunnet beslutning om å la noe stå urørt.**

I [[hawkins-feedback-literacy-ai-essay-writing|en liten studie med 32 psykologistudenter]] sjekket færre enn en tredjedel AI-utdata mot en annen internettkilde. Å vite når og hvordan man skal sjekke, er en del av det vi må undervise i. Se [[zhan-boud-dawson-genai-feedback-engagement|dette rammeverket for å hjelpe studenter med å be om, tolke og bruke tilbakemelding]] og [[feedback-futures-genai|denne samlingen av forskning om tilbakemelding og menneskelig skjønn]].

Ikke anta at studentene dine deler AI-ens preferanser heller. I [[fong-chatgpt-feedback-evaluations-2026|en sammenligning av 45 instruktørkommentarer]] samsvarte ChatGPTs rangering av hvor konstruktive kommentarene var, bare beskjedent med studentenes rangeringer. Og [[meyer-teacher-ai-feedback-writing-2026|en studie med 391 tyske ungdomsskoleelever]] fant ingen statistisk signifikante forskjeller mellom betingelsene på revisjoner eller senere skriving. Timing, fag, student og muligheten til å revidere fortjener alle oppmerksomhet.

## Hva du kan prøve denne uken

Velg en kommentar du har skrevet mer enn noen få ganger. Gjør den om til et spørsmål studentene kan stille seg selv. Legg den inn i oppgaven *før* de leverer. Hvis du vil, la studentene be AI om en andremening på akkurat det spørsmålet.

For utviklere: gjør det lett for en student å se det opprinnelige avsnittet, forslaget og revisjonen sin sammen. Gi dem en måte å avvise et forslag og spørre et menneske. Ta med en måte for programmet å si «Du har tatt opp dette.»

For instruktører: sammenlign det opprinnelige og det reviderte arbeidet, sjekk ferdigheten igjen på neste oppgave, og hold rede på din egen tid, også tiden du bruker på å rette AI-kommentarer. Se [[ai-feedback-quality|kvalitet på AI-tilbakemelding]], [[writing-instruction-ai-best-practices|å undervise i skriving med AI]], [[assessment-validity|vurderingsvaliditet]] og [[redesign-assessment-ai-era|å redesigne vurderinger]].
