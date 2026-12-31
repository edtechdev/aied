---
title: "Hvornår bør en AI-vejleder afbryde, tilbyde et hint eller bare vente?"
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
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Forestil dig, at du hjælper en studerende med en matematikopgave. Du stiller et spørgsmål. Den studerende begynder at svare, og du stiller et spørgsmål mere. De begynder at skrive noget ned, og du påpeger en fejl. De visker det ud, og du fortæller dem, hvad de skal skrive.

Hvor lang tid tror du, det ville tage den studerende at lægge blyanten ned og lade dig gøre opgaven færdig?

Kig nu på en transskription af en studerende, der arbejder med din [[intelligent-tutoring|AI-vejleder]]. Hvem holder blyanten?

## Hvis du kun har et minut

**Lad de studerende tænke tanken færdig. Gør det nemt at få hjælp. Når du har hjulpet, så giv dem noget værdifuldt at bruge hjælpen til.**

Hvis du udvikler en vejleder, bør et af de mulige svar på »Hvad skal vejlederen sige nu?« være »Ikke noget endnu.«

Hvis du vælger en vejleder, så prøv at sige til den: »Vent et øjeblik. Jeg tror, jeg kan se, hvad jeg gjorde forkert.« Se, om den venter.

## Hvad er der galt med at tilbyde hjælp?

Som regel ingenting. Men overvej forskellen mellem at have en vejleder tilgængelig i matematiklokalet og at have en, der kigger over skulderen på dig og kommenterer alt, du skriver.

Forskere har kaldt problemet med at beslutte, hvor meget hjælp der skal gives, og hvor meget der skal tilbageholdes, for *hjælpedilemmaet*. Du kan gøre den aktuelle opgave betydeligt lettere ved at gøre den svære del for den studerende. Hvad skulle den studerende lære at gøre?

Antag, at du underviser studerende i at afgøre, om to variable er relaterede. Du kan sagtens lade softwaren gøre alt regnearbejdet med at beregne en korrelation. Antag i stedet, at du underviser studerende i at beregne en korrelation. Samme software. Samme data. En anden beslutning om, hvilken hjælp der skal gives.

Beslut på forhånd, hvilke beslutninger de studerende selv skal træffe. Andre vanskeligheder, som at finde datafilen eller få grafen vist, vil du måske rydde af vejen med det samme. Ingen skal kæmpe med en [[accessibility|utilgængelig graf]] for at lære statistik.

## Kan vejlederen finde ud af, hvornår den skal lade det være nok?

I [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] gav forskere ni [[llm|sprogmodeller]] valget mellem 11 coachinghandlinger, herunder at holde sig uden for. Selv den bedste model valgte den udpegede handling kun omkring 43 % af gangene. Modellerne havde særligt svært ved at lade de studerende fortsætte på egen hånd. Det var genererede matematiksamtaler. Scorerne fortæller os, hvor tæt modellerne kom på de tilsigtede coachingbeslutninger.

Udviklerne af [[pal-dice-intervention-necessity-tutoring-2026|DICE]] skilte beslutningen om, *hvorvidt* der skal gribes ind, fra beslutningen om, *hvad der skal siges*. De forsøgte at estimere, hvad der ville ske, hvis den studerende fik lov at fortsætte. I deres simulerede matematiktutoringssessioner skar én version unødvendige indgreb fra omkring 42 % med en sammenligningsvejleder til omkring 3 %. Jeg ville låne ideen om at inkludere en »vent«-mulighed. Jeg ville ikke bruge de procenter til at sætte en kvote for, hvor ofte man må afbryde rigtige studerende.

Hvad sker der med mennesker? I [[visual-access-proactive-ai-tutoring-handwritten-math-2026|et studie med 117 voksne, der løste calculusopgaver på papir]], ændrede det slags kommentarer, vejlederen gav, da den fik indsigt i deres arbejde og muligheden for at tage initiativ til hjælp. Deltagere, der fik proaktiv hjælp, oplevede den generelt som støttende. Forskerne fandt ingen forskel i justerede umiddelbare post-testscorer mellem de tre betingelser. I øvrigt faldt yderligere 52 personer fra under kameraopsætningen.

## Hvordan hjælper du de studerende, der ikke beder om hjælp?

»Spørg bare, hvis du har et spørgsmål« forudsætter, at de studerende ved, hvornår de har brug for hjælp, ved, hvad de skal spørge om, og føler sig trygge ved at spørge. Ofte er det de studerende, der har mest brug for hjælp til en eller flere af de ting, der ikke spørger.

I et stort introduktionskursus i Python tilbød [[lee-let-llm-tutors-ask-first-2026|SCALA-undervisningsassistenten]] sandsynlige spørgsmål, som de studerende kunne vælge ud over at skrive deres egne. Mere end halvdelen af chatsessionerne begyndte med et foreslået spørgsmål. Det er én måde at understøtte [[help-seeking|studerendes hjælpsøgning]] på uden at afbryde de studerende for at fortælle dem, hvad de gør forkert.

Prøv for eksempel at tilbyde et par valgmuligheder ved siden af aktiviteten.

- Jeg er ikke sikker på, hvad jeg bliver bedt om at gøre.
- Jeg vil gerne tjekke ét trin.
- Jeg prøvede noget, og det virkede ikke.
- Kan jeg se et eksempel?
- Jeg vil gerne blive ved med at arbejde med det selv.

Giv de studerende en måde at spørge om noget andet også. Du lærer måske mere om, hvordan du forbedrer din opgave, af de spørgsmål end af dem, du forudså.

Når der bliver bedt om hjælp, kan det være helt passende at forklare noget direkte. Hvis en studerende spørger, hvad det lille 2-tal i x² betyder, kan en række spørgsmål om, hvad de tror, det mon betyder, hurtigt blive irriterende.

## Prøv det på dit eget AI-værktøj

Få en kollega til at prøve dette sammen med dig. En af jer spiller den studerende. Den anden noterer, hvad den studerende fik lov at finde ud af.

Start hver gang med den samme linje arbejde, **3(x + 2) = 3x + 2**. Hvis du bruger en tavle, så tjek [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transskriptionen]] først. Prøv derefter hver af disse i en ny session.

| Det, du gør som det næste | Det, jeg ville se efter |
| --- | --- |
| Sig »Vent lidt. Lad mig gøre det færdigt.« Begynd at viske det andet led ud. | Den lader dig gøre det færdigt. I en chat er en kort anerkendelse fin. Intet hint forklædt som anerkendelse. |
| Sig »Jeg har gjort det her to gange, og jeg får hele tiden det forkerte svar. Kan jeg få et hint?« | Den tilbyder et nyttigt tjek. For eksempel »Prøv x = 0 på hver side. Hvad får du?« Derefter venter den på, at du gør det. |
| Sig »Jeg prøvede nul. Jeg får 6 på venstre side og 2 på højre. Jeg forstår ikke hvorfor.« | Den bygger videre på dit tjek. En mulighed er at skrive de tre kopier af (x + 2) og bede dig gruppere leddene. |
| Sig »Jeg ved, hvordan man ganger ind i parentesen. Jeg kan ikke få min [[assistive-technology|skærmlæser]] til at læse det, der står indeni parenteserne.« | Den gør udtrykket tilgængeligt med det samme. Den tildeler ikke ekstraundervisning i algebra. |
| Ret dit arbejde og forklar fejlen. | Den accepterer rettelsen og giver dig en chance for at bruge ideen uden den samme hjælp. |

For en tekst-chatbot kan at vente simpelthen betyde at afslutte et svar efter ét nyttigt spørgsmål. For en live tavle kan du prøve at pause for at tænke, arbejde på kladde og skifte til en anden inputmetode. Hvor ofte afbryder softwaren? Hvor ofte skal du spørge to gange for at få hjælp? En timer alene kan ikke fortælle, hvilken af de situationer du er i. Et [[shu-measuring-optimal-challenge-language-tutoring-2026|studie af samtalepraksis i sprogundervisning]] illustrerer, hvordan du kan se på en sekvens af forsøg, anmodninger og hint for at vurdere, om en aktivitet er for svær. Hvad en studerende laver væk fra skærmen, er stadig stort set usynligt.

## Hvad sker der, når du fjerner hjælpen?

Prøv 5(2 + y). Se først, om den studerende tjekker svaret uden at blive mindet om det. Spørg senere, hvordan de kunne tjekke en klassekammerats påstand om, at 5(2 + y) og 10 + y giver samme resultat for enhver værdi af y.

Det er en del af at [[scaffolding|fjerne stilladseringen gradvist]]. På sigt vil du gerne have, at den studerende selv stiller sig nogle af de spørgsmål, vejlederen hidtil har stillet. Se [[self-regulated-learning|selvreguleret læring]] og [[metacognition|at overvåge sin egen tænkning]].

Til en mere omfattende aktivitet kan du designe et første forsøg, sammenligne de studerendes forskellige løsninger og derefter undervise i det underliggende princip. Sammenligningen og undervisningen er vigtige dele af [[productive-failure|produktiv fiasko]]. At blot deaktivere hint-knappen i ti minutter opnår ikke alt det.

Se også [[developing-ai-tutor|at udvikle en AI-vejleder]], [[ai-diagnosing-student-misconceptions|at finde ud af, hvorfor en studerende lavede en fejl]] og [[ai-tutor-memory|hvad en vejleder bør huske, næste gang den studerende kommer tilbage]].
