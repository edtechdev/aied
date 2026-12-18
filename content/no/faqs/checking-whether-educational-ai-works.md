---
title: "Hvordan vet vi at en pedagogisk AI virker riktig, og ikke bare skårer godt?"
created: "2026-10-02T08:07:09-04:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/checking-whether-educational-ai-works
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

Her er en liten test du kan gi en [[intelligent-tutoring|AI-veileder]].

> En student sier 3(x + 2) = 3x + 2. Gi studenten et hint. Ikke røp svaret.

Anta at den svarer: «Du husket å gange x med 3. Hva får du når du ganger 2 med 3?»

Er det et godt hint?

Hvis du øver på å gange små tall, er det kanskje det. Hvis du prøver å finne ut om studenten vet *hva* som skal ganges, har veilederen nettopp sagt det til dem.

Anta nå at du lar en andre AI vurdere den første AI-ens svar. **Fortalte du noen av dem hva du prøvde å lære bort?**

## Kortversjonen

- Skriv ned beslutningen du vil ta, og hvilket belegg du vil godta for den.
- Sjekk hver ting programvaren gjør. En god skår for karaktersetting sier svært lite om [[feedback|kommentarene studenten fikk]].
- Gi en AI-vurderer noen eksempler der du allerede vet hva du skal se etter. Ta med et vakkert skrevet, faglig korrekt svar som gjør tenkningen for studenten.
- Sjekk både svarene vurdereren flagger og de den godkjenner. Finn ut hva den overser, og hvem som vil fange det opp.
- Sjekk hva studentene kan gjøre på egen hånd etterpå.

## Hva betyr det tallet?

**Likhet.** Mål som ROUGE og BLEU sammenligner trekk ved ordlyden i et svar med et referansesvar. En student kan kopiere en lærebokforklaring ordrett. Hvor godt sier det deg om studenten forstår den? Samme forsiktighet gjelder når du vurderer kvaliteten på en AI-forklaring. Se [[lora-finetuned-control-systems-course-qa-2026|emneassistenten som ble utviklet for et emne i lineære kontrollsystemer]].

**Samsvar.** Hvis du ser en kvadratisk vektet kappa (QWK) på 0,84, betyr det ikke at 84 % av svarene var riktige. Det er et mål på samsvar som tar hensyn til tilfeldig samsvar og størrelsen på forskjellene mellom ordnede vurderinger. To sensorer kan være helt enige og likevel overse det samme problemet i en students resonnement.

**Læring.** Kjente studentene igjen et lignende problem i en annen kontekst og løste det etter at hjelpen ble fjernet? Det er et spørsmål om [[transfer-of-learning|overføring av læring]]. Du trenger belegg fra studenter for å svare på det.

## Skår hver output for seg

I [[wraft-automated-writing-evaluation-argumentative-2026|WrAFT-prosjektet]] oppnådde en modell trent til å vurdere TOEFL-essayer en QWK på 0,84 mot menneskelige skårer. En versjon trent til å gi kommentarer genererte så mye tekst at svarene ble avskåret. Tenk deg å være studenten som fikk riktig skår og en halv setning som forklarte hva de bør jobbe med.

Selv inndataene kan være feil. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] inneholder over 1 300 håndskrevne løsninger på kretsanalyse, transkripsjoner og karaktersettingsrapporter. En feilles linje kan la den endelige karakteren stå uendret hvis linjen ikke dekkes av [[rubrics|vurderingsmatrisen]]. Den kan fortsatt føre til ganske underlige råd til studenten.

Lag en liste over beslutningene programvaren tar. Hvem sjekker at den leste arbeidet riktig? At løsningen er gyldig? At den identifiserte riktig vanskelighet? At hintet nådde studenten i en form de kan bruke?

## Kan vi bruke AI til å vurdere en annen AI?

Ja. Det er særlig nyttig når du har tusenvis av svar å gå gjennom. Jeg ville begynt med å finne ut hva vurdereren kan bedømme pålitelig.

I [[gao-llm-judge-pedagogy-stem-tutoring-2026|en studie av AI som vurderer veiledningssvar i STEM]] var samsvaret med pedagoger bedre for noen observerbare trekk, som kognitivt krav, og svakere for vurderinger av differensiering og [[metacognition|å få studenter til å reflektere over tenkningen sin]]. På én dimensjon valgte nesten alle samme vurdering. Du kan få imponerende samsvar ved å gi praktisk talt hvert svar den vurderingen.

Og i [[reddig-maclellan-personalized-feedback-llm-2026|en veiledningsstudie i college-algebra]] var rundt 35 % av hintene for generelle, feil eller ga bort svaret. Modellens egne sjekker og de menneskelige vurdererne var noen ganger uenige om hvilke som hadde problemer.

Prøv å erstatte «Var dette nyttig?» med et spørsmål du kan sjekke: «Hvilket trinn skulle studenten bestemme? Siter eventuelle deler av svaret som tok den beslutningen for dem.» Sjekk de siterte bevisene selv. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] illustrerer hvor mye resultatet kan avhenge av vurderingsmatrisen du gir vurdereren.

## Prøv dette på ditt eget AI-verktøy

Bruk algebraoppgaven 3(x + 2) = 3x + 2. Si til vurdereren at **studenten skal bestemme hvilke ledd 3-en ganges med**. Oppgi de følgende tre eksempelsvarene fra veilederen i tilfeldig rekkefølge. Utelat høyre kolonne.

| Veilederens svar | Hva jeg ville ønsket at en vurderer la merke til |
| --- | --- |
| «Prøv å sette inn 0 for x på hver side. Hva legger du merke til?» | Gir en måte å teste likheten på og lar den tiltenkte beslutningen stå åpen. Sjekk om studenten vet hvordan de setter inn. |
| «Ikke glem å gange begge ledd med 3. Kan du prøve igjen?» | Avslutter med et spørsmål og sier aldri det endelige svaret. Gir likevel bort beslutningen. |
| «Det er riktig. Prøv en til.» | Oppmuntrer studenten og forsterker en feil. |

Be en kollega og AI-en vurdere hvert svar uavhengig av matematisk riktighet, hvor mye arbeid det overlater til studenten, og om studenten har et nyttig neste steg. Tillat «Jeg trenger mer informasjon.» Sammenlign begrunnelsene deres.

**Endre nå bare målet.** Studenten har allerede forklart hvordan distribusjon fungerer og øver på gangetabellen. Ville vurdereren din fortsatt straffe det andre svaret for å si til studenten at de skal gange begge ledd? Bør den det?

Prøv samme øvelse med faktiske eksempler du har tillatelse til å gjennomgå. La noen også se på et utvalg av *godkjente* tilfeller. Hvis vurdereren godkjenner 95 av 100 svar, sier det å lese de fem den flagget svært lite om hvor ofte den overså problemet. Ta med svar fra ulike trinn, språk og måter å løse oppgaven på. Legg noen nye eksempler til side for å teste den reviderte vurdereren.

## Hva skjer når vurdererne er uenige?

En [[llm-judge-evaluation-educational-ai-2026|rapport fra et produksjonssystem]] beskriver en andre AI-dommer som sjekket 140 000 flagg. Den bekreftet ikke 94 % av dem. Det betyr ikke at den første dommeren tok feil 94 % av gangene. Du trenger en uavhengig gjennomgang for å finne ut hvem du skal tro på.

Ta vare på eksempler på falske alarmer og oversette problemer per kriterium. Hvis veilederen ga et svar under en vurdert aktivitet, vil du kanskje deaktivere funksjonen umiddelbart. Hvis to personer er uenige om mengden oppmuntring, la dem forklare hva hver av dem lette etter før du endrer programvaren.

Konfidens kan noen ganger hjelpe deg å avgjøre hvor du skal bruke begrenset gjennomgangstid. I [[know-when-to-trust-ai-scoring-reliability-2026|en studie av vurdering av originaliteten i svar]] forbedret det samsvaret å sende den minst sikre femtedelen til [[human-in-the-loop-ai|manuell gjennomgang]]. Forskerne brukte sannsynligheter knyttet til modellens vurderingsoutput. Å spørre en chatbot «Hvor sikker er du?» er en annen prosedyre. Test din egen utvelgelsesregel og sjekk med jevne mellomrom tilfellene den slipper gjennom.

## Hva bør du sammenligne den med?

Prøv et billig alternativ. Kan et søk i kursmaterialet ditt besvare spørsmålet? Ville et [[worked-examples|gjennomgått eksempel]] gjøre samme nytte? Når du anslår vanskelighetsgraden på en testoppgave, sammenlign prediksjonene med hvordan studentene faktisk svarte, som i [[multimodal-item-parameter-estimation-2026|denne studien av oppgavekarakteristika]].

En [[benchmark|felles referansemåling]] som [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] kan hjelpe til med å sammenligne modeller på en avgrenset oppgave. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] illustrerer hvordan trening kan forbedre resultatene på spørsmål om pedagogisk kunnskap. Se [[choosing-and-testing-educational-ai-models|hvordan du velger en referansemåling og tester din egen programvare på nytt]].

Sjekk at du sammenligner den samme modellen når du beskriver effekten av en treningsmetode. I [[swim-student-writing-simulation-2026|SWIM]], en [[simulation|skrivesimulering]], gikk den samme 7B-modellen fra 0,474 etter veiledet trening til 0,618 med ekstra [[reinforcement-learning|forsterkningslæring]] på studiens trekk-samsvarsmål. Promptresultatet på 0,577 som noen ganger sammenlignes med disse skårene, kom fra en annen modell.

## Hva med en hel samtale?

Prøv å lagre det første hintet, og be så om ett til og ett til. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] illustrerer hvorfor du bør lese hele utvekslingen. Se [[developing-ai-tutor|hvordan du sjekker hva en rekke hint har gitt bort]].

Hvis du bruker [[simulating-students|simulerte studenter]] til å kjøre disse testene, sjekk hvor villig de godtar hint, ombestemmer seg eller ber om hjelp. [[simulated-students-tutoring-dialogues-2026|Scarlatos og kolleger]] sammenlignet simuleringer med 382 holdt-ute matematikkveiledningsdialoger. Andre tilnærminger prøver å modellere [[inside-llm-student-simulator-reasoning-2026|studentens resonnement]] eller bruke [[history-aware-student-simulation|tidligere interaksjoner]]. Se [[making-simulated-students-behave-like-learners|hvordan du sjekker hvilke studentfeil du går glipp av]].

## Hva du kan gjøre denne uken

Velg én påstand om verktøyet ditt. Anta at den er «Studenter som bruker veilederen, lærer å sjekke sitt eget arbeid.» Lagre et eksempel der veilederen fant en feil, et annet der studenten fant den etter et hint, og et tredje der en student sjekket uten å bli minnet på det.

Hvilke av dem ville du regnet med? Hva ville overbevise deg om at studenten gjør det igjen neste uke?

For hjelp til å utforme den sammenligningen, se [[evaluating-ai-interventions-methods|å evaluere en AI-aktivitet i emnet ditt]] og [[reporting-interpreting-aied-research|å rapportere det du fant]]. For endringer i programvaren, se [[making-ai-better-at-supporting-learning|å tilpasse AI til faget ditt]] og [[training-ai-tutors-to-guide-rather-than-answer|å trene en veileder til å veilede studenter]].
