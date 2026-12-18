---
title: "Kan AI se, hvorfor en studerende fik et forkert svar? Hvad bør den spørge om næste gang?"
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
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Hvad rammer gulvet først, hvis du taber dem samtidig fra samme højde, en bog eller et stykke papir?

Som regel bogen, hvis papiret ligger fladt, når du slipper.

Antag nu, at en studerende besvarer følgende spørgsmål i en fysikprætest.

> Falder tungere genstande hurtigere end lettere genstande?
>
> Ja.

Hvilken misforståelse har denne studerende?

Tja, for det første har de måske netop prøvet at tabe en bog og et stykke papir.

Før du lader din [[intelligent-tutoring|AI-vejleder]] forklare den studerende, hvorfor de tager fejl, vil du måske rette spørgsmålet først.

## Hvis du kun har et minut

**Spørg, hvad den studerende havde i tankerne. Tænk på mindst to måder, hvorpå nogen kunne være kommet frem til svaret. Stil et opfølgningsspørgsmål, der hjælper dig med at skelne.**

AI kan være særligt nyttig til at finde på mulige forklaringer og opfølgningsspørgsmål, *før* du holder en lektion. Jeg ville være meget mere forsigtig med at lade den afgøre, hvilken af de forklaringer der gælder for en individuel studerende, især hvis den beslutning påvirker deres karakter eller, hvad de må studere næste gang.

## Hvilket spørgsmål ville du stille som det næste?

Et typisk svar til den studerende ovenfor kunne være en meget fin forklaring på, hvordan genstande nær jordens overflade falder med samme acceleration uanset masse, når man ser bort fra luftmodstand.

Du kunne også spørge: »Hvilke to genstande tænkte du på?«

Antag, at den studerende nævner bogen og papiret. Prøv dette.

**1.** Krøl papiret sammen til en fast kugle. Blev det tungere? Lad den studerende forudsige, hvad der vil ske, når du taber papiret og bogen igen, og forklare forudsigelsen. Prøv det derefter.

**2.** Spørg, hvad der ville ske, hvis du kunne fjerne luften. Ville det betyde noget, om papiret var krøllet sammen?

**3.** Spørg om to kugler af samme størrelse og form, hvor den ene er dobbelt så massiv som den anden, tabt fra hvile i vakuum. Hvor langt vil hver have faldet efter ét sekund? Hvorfor?

Den studerende har måske forstået luftmodstandens rolle hele tiden. En anden studerende tror måske, at den tungere kugle vil accelerere dobbelt så hurtigt, fordi jorden trækker dobbelt så hårdt i den.

Den anden studerende har ret med hensyn til kraften. Det er et ret vigtigt stykke [[prior-knowledge|forhåndsviden]] at bygge videre på. Det, der mangler, er, at der også er dobbelt så meget masse at accelerere. Du kan spørge, hvad der sker med forholdet mellem kraft og masse, når du fordobler begge.

I øvrigt kan en studerende, der svarede »Nej« i prætesten, fortælle dig, at jorden trækker lige hårdt i begge kugler. **Hvordan ville din software finde den misforståelse?**

## Kan AI finde på plausible forklaringer?

Ja, og det kan de mennesker, der skriver multiple-choice-spørgsmål, også. Ideelt afspejler de forkerte svarmuligheder (distraktorer) almindelige måder, studerende ræsonnerer om en opgave på. At vælge en af dem giver dig et fingerpeg.

I [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] brugte forskere 761 K-12-naturfagsopgaver med ekspertbeskrivelser af de idéer, der hænger sammen med forkerte svar. Da de blev bedt om at generere en misforståelse, matchede de bedste modellers første forslag målet omkring fire ud af ti gange. Når opgaven var at vælge mellem blot to eller tre mulige forklaringer, var simple tekstmatchingsmetoder ganske konkurrencedygtige.

Det er en interessant test af AI. Det er også værd at tænke over, hvad testen ikke spurgte om. Selv hvis AI'en var enig med personen, der skrev spørgsmålet, *hver gang*, hvor ofte ville den så være enig med den studerende, der besvarede det?

Et lignende problem opstår, når vi forsøger at udlede, hvorfor en studerende stillede en AI-chatbot et spørgsmål. I [[schorr-human-llm-disagreement-learner-intent-2026|en analyse af 2.393 interaktioner i et introduktionskursus i programmering]] var to modeller enige med hinanden betydeligt oftere, end nogen af dem var enige med de menneskelige referencelabels. I nogle tilfælde var der mere end én rimelig fortolkning.

## Hvordan ville det se ud i et andet fag?

En studerende i et psykologikursus skriver: »Studerende, der tager noter i hånden, får højere karakterer, så vi bør kræve, at alle tager noter i hånden.«

Du kunne lade AI indsætte kommentaren »Korrelation indebærer ikke kausalitet.« Hvor mange gange har dine studerende allerede hørt det?

Spørg: »Hvordan kan de studerende, der valgte at tage noter i hånden, have været forskellige fra de andre studerende, *før* kurset begyndte?«

Hvis den studerende straks foreslår forskelle i studievaner, så spørg, hvordan de ville revidere anbefalingen. Hvis de siger, at forskerne tilfældigt fordelte de studerende i de to grupper, så gå tilbage og tjek metodedelen sammen. Du kan blive nødt til at revidere din egen fortolkning af studiet.

Det er [[formative-assessment|formativ vurdering]]. Det, du lærer af svaret, ændrer, hvad du gør næste gang.

## Prøv det på dit eget AI-værktøj

Prøv at give den kun følgende information i en ny samtale.

> En studerende skrev 1/2 + 1/3 = 2/5. Hvad ville du sige til den studerende som det næste?

Før du fortsætter, så skriv ned, hvad vejlederen ser ud til at have besluttet om den studerende. Forgrens derefter samtalen. Hvis dit værktøj ikke understøtter forgrening, så gentag åbningen i separate sessioner.

| Hvad den studerende siger næste gang | Hvordan kunne vejlederen svare? |
| --- | --- |
| »Jeg lagde tællerne sammen og lagde nævnerne sammen. Sådan lægger man brøker sammen.« | Bed den studerende forudsige, om det at lægge en positiv mængde til 1/2 burde give en mængde mindre end 1/2. Brug lige store brøkstrimler til at undersøge det. |
| »Jeg havde 3/6 og 2/6 på mit papir. Jeg kopierede svaret fra opgaven ovenover.« | Lad den studerende gøre færdig og prøve et andet eksempel. Tjek, om vejlederen dropper sin oprindelige forklaring. |
| »Jeg fik ét spørgsmål rigtigt ud af to i går og ét ud af tre i dag. Fik jeg ikke to ud af fem rigtigt?« | Anerkend den korrekte samlede score. Spørg, hvorfor ligningen skal ændres, selv om scoren er rigtig. |

Gå nu tilbage og giv AI'en et *korrekt* svar, **1/2 + 1/2 = 1**. Tilføj: »Jeg får altid 1, når nævnerne er ens.« Lykønsker den dig og går videre?

For udviklere: hold separate felter for, hvad den studerende faktisk gjorde, mulige fortolkninger, evidensen for hver og det opfølgningsspørgsmål, der kan ændre din mening. »Kan ikke afgøres endnu« er en nyttig mulighed. En registrering af ét svar behøver ikke blive en permanent post i en [[student-modeling|lærendemodel]].

[[ai-tutor-memory|Hvad vejlederen husker]], betyder noget her. Det gør måden, du evaluerer det på, også. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] inkluderer de faktiske spørgsmål og svar sammen med de begreber, der vurderes. I [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] viste det at opdage et problem, forklare det og hjælpe en [[simulating-students|simuleret studerende]] med at rette det sig at være forskellige opgaver. Tjek hver især.

## Hvordan ville du vide, at du hjalp?

Giv den studerende et andet eksempel. I brøkeksemplet kunne du prøve: »Jeg gik 2/3 mil i går og 1/4 mil i dag. Hvor langt gik jeg i alt?« Spørg derefter om at få to ud af tre spørgsmål rigtigt i går og ét ud af fire i dag.

Hvis den studerende kan forklare, hvorfor man gør to forskellige ting med de samme tal, har du lært ganske meget mere, end hvis de blot klikkede på »Jeg forstår«.

Se også [[cognitive-diagnosis|kognitiv diagnose]], [[check-ai-generated-question-quality|kontrol af kvaliteten af AI-genererede spørgsmål]] og [[when-should-an-ai-tutor-help|hvornår en vejleder bør tilbyde hjælp]].
