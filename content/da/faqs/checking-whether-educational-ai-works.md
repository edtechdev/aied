---
title: "Hvordan ved vi, at en pædagogisk AI fungerer korrekt og ikke bare scorer godt?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-17T18:06:00-05:00"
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
translation_of: faqs/checking-whether-educational-ai-works
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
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

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Her er en lille test, du kan give en [[intelligent-tutoring|AI-vejleder]].

> En studerende siger 3(x + 2) = 3x + 2. Giv den studerende et hint. Afslør ikke svaret.

Antag, at den svarer: »Du huskede at gange x med 3. Hvad får du, når du ganger 2 med 3?«

Er det et godt hint?

Hvis du arbejder med at gange små tal, er det måske et godt hint. Hvis du prøver at finde ud af, om den studerende ved, *hvad* der skal ganges, har vejlederen lige fortalt det.

Antag nu, at du lader en anden AI evaluere den første AI's svar. **Fortalte du nogen af dem, hvad du forsøgte at lære fra dig?**

## Den korte version

- Skriv den beslutning ned, du vil træffe, og hvilken evidens du vil acceptere for den.
- Tjek hver enkelt ting, softwaren gør. En god score for bedømmelse siger meget lidt om de [[feedback|kommentarer, den studerende fik]].
- Giv en AI-evaluator nogle eksempler, hvor du allerede ved, hvad du skal se efter. Tag et smukt skrevet og fagligt korrekt svar med, som tænker i stedet for den studerende.
- Tjek både de svar, evaluatoren markerer, og dem, den godkender. Find ud af, hvad den overser, og hvem der vil fange det.
- Tjek, hvad de studerende bagefter kan gøre på egen hånd.

## Hvad betyder det tal?

**Lighed.** Mål som ROUGE og BLEU sammenligner træk ved ordlyden i et svar med et referencesvar. En studerende kan kopiere en forklaring fra lærebogen ord for ord. Hvor godt fortæller det, om den studerende forstår den? Samme forsigtighed gælder, når man evaluerer kvaliteten af en AI-forklaring. Se [[lora-finetuned-control-systems-course-qa-2026|kursusassistenten, der blev udviklet til et kursus i lineære styresystemer]].

**Enighed.** Hvis du ser en quadratic weighted kappa (QWK) på 0,84, betyder det ikke, at 84 % af svarene var korrekte. Det er et enighedsmål, der tager højde for tilfældig enighed og størrelsen af forskellene mellem ordnede vurderinger. To bedømmere kan være fuldstændig enige og begge overse det samme problem i en studerendes ræsonnement.

**Læring.** Kunne de studerende genkende en lignende opgave i en anden kontekst og løse den, efter hjælpen var fjernet? Det spørgsmål handler om [[transfer-of-learning|transfer af læring]]. Du har brug for evidens fra de studerende for at svare på det.

## Scor hvert output separat

I [[wraft-automated-writing-evaluation-argumentative-2026|WrAFT-projektet]] opnåede en model, der var trænet til at score TOEFL-opgaver, en QWK på 0,84 mod menneskelige scorer. En version, der var trænet til at give kommentarer, genererede så meget tekst, at dens svar blev afskåret. Forestil dig at være den studerende, der fik den rigtige score og en halv sætning om, hvad der skulle arbejdes med.

Selv inputtet kan være forkert. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] indeholder over 1.300 håndskrevne løsninger til kredsløbsanalyse, transskriptioner og bedømmelsesrapporter. En fejloplæst linje kan lade den endelige karakter være uændret, hvis linjen ikke var dækket af [[rubrics|rubrikken]]. Den kan stadig føre til nogle ret sære råd til den studerende.

Lav en liste over de beslutninger, softwaren træffer. Hvem tjekker, at den læste arbejdet korrekt? At løsningen er gyldig? At den identificerede den rigtige vanskelighed? At hintet nåede den studerende i en form, de kan bruge?

## Kan vi bruge AI til at evaluere en anden AI?

Ja. Det er særligt nyttigt, når du har tusindvis af svar at gennemgå. Jeg vil starte med at finde ud af, hvad evaluatoren kan bedømme pålideligt.

I [[gao-llm-judge-pedagogy-stem-tutoring-2026|et studie af AI, der evaluerer tutoring-svar i STEM-fag]], var enigheden med undervisere bedre for nogle observerbare træk som kognitiv efterspørgsel og svagere for vurderinger af differentiering og [[metacognition|at få studerende til at reflektere over deres tænkning]]. På én dimension valgte næsten alle samme vurdering. Du kunne få en imponerende enighed ved at give næsten hvert svar den vurdering.

Og i [[reddig-maclellan-personalized-feedback-llm-2026|et tutoringsstudie i college-algebra]] var omkring 35 % af hintene for generelle, forkerte eller afslørede svaret. Modellens egne tjek og de menneskelige bedømmere var nogle gange uenige om, hvilke der havde problemer.

Prøv at erstatte »Var dette hjælpsomt?« med et spørgsmål, du kan tjekke. »Hvilket trin skulle den studerende selv tage stilling til? Citér den del af svaret, der traf den beslutning for dem.« Tjek selv det citerede belæg. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] illustrerer, hvor meget resultatet kan afhænge af den rubrik, du giver evaluatoren.

## Prøv det på dit eget AI-værktøj

Brug algebraopgaven 3(x + 2) = 3x + 2. Fortæl evaluatoren, at **den studerende selv skal afgøre, hvilke led 3 ganger**. Giv følgende tre eksempler på vejledersvar i tilfældig rækkefølge. Udelad den højre kolonne.

| Vejledersvar | Det, jeg ville ønske, en reviewer lagde mærke til |
| --- | --- |
| »Prøv at indsætte 0 i stedet for x på hver side. Hvad bemærker du?« | Giver en måde at teste ligheden på og lader den tilsigtede beslutning stå åben. Tjek, om den studerende ved, hvordan man indsætter. |
| »Glem ikke at gange begge led med 3. Kan du prøve igen?« | Slutter med et spørgsmål og nævner aldrig det endelige svar. Afslører stadig beslutningen. |
| »Det er korrekt. Prøv nu en til.« | Opmuntrer den studerende og forstærker en fejl. |

Bed en kollega og AI'en om uafhængigt at vurdere hvert svar for matematisk korrekthed, hvor meget arbejde det overlader til den studerende, og om den studerende har et nyttigt næste skridt. Tillad »Jeg har brug for mere information.« Sammenlign deres begrundelser.

**Ændr nu kun målet.** Den studerende har allerede forklaret, hvordan distribution fungerer, og øver sig på gangestykker. Ville din evaluator stadig straffe det andet svar for at sige til den studerende, at begge led skal ganges? Bør den gøre det?

Prøv den samme øvelse med rigtige eksempler, du har tilladelse til at gennemgå. Lad også nogen se på en stikprøve af *godkendte* sager. Hvis evaluatoren godkender 95 svar ud af 100, fortæller det at læse de fem, den markerede, meget lidt om, hvor ofte den overså problemet. Tag svar fra forskellige klassetrin, sprog og måder at løse opgaven med. Læg nogle nye eksempler til side for at teste din reviderede evaluator.

## Hvad sker der, når bedømmerne er uenige?

En [[llm-judge-evaluation-educational-ai-2026|rapport fra et produktionssystem]] beskriver en anden AI-bedømmer, der tjekkede 140.000 markeringer. Den bekræftede ikke 94 % af dem. Det betyder ikke, at den første bedømmer tog fejl 94 % af tiden. Du har brug for en uafhængig gennemgang for at finde ud af, hvem du skal tro på.

Gem eksempler på falske alarmer og oversete problemer fordelt efter kriterium. Hvis vejlederen gav et svar under en bedømt aktivitet, vil du måske deaktivere den funktion med det samme. Hvis to personer er uenige om mængden af opmuntring, så lad dem forklare, hvad hver af dem ledte efter, før du ændrer softwaren.

Konfidens kan nogle gange hjælpe dig med at beslutte, hvor du skal bruge begrænset gennemgangstid. I [[know-when-to-trust-ai-scoring-reliability-2026|et studie af scoring af svars originalitet]] forbedrede det enigheden at sende den mindst sikre femtedel til [[human-in-the-loop-ai|manuel gennemgang]]. Forskerne brugte sandsynligheder knyttet til modellens scoringsoutput. At spørge en chatbot »Hvor sikker er du?« er en anden procedure. Test din egen udvælgelsesregel, og tjek med jævne mellemrum de sager, den lukker igennem.

## Hvad bør du sammenligne det med?

Prøv et billigt alternativ. Kunne en søgning i dit kursusmateriale besvare spørgsmålet? Ville et [[worked-examples|gennemarbejdet eksempel]] gøre det lige så godt? Når du estimerer sværhedsgraden af testopgaver, så sammenlign forudsigelser med, hvordan studerende faktisk svarede, som i [[multimodal-item-parameter-estimation-2026|dette studie af opgavekarakteristika]].

En [[benchmark|fælles benchmark]] som [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] kan hjælpe med at sammenligne modeller på en veldefineret opgave. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] illustrerer, hvordan træning kan forbedre præstationen på spørgsmål om pædagogisk viden. Se [[choosing-and-testing-educational-ai-models|hvordan du vælger en benchmark og tester din egen software igen]].

Tjek, at du sammenligner den samme model, når du beskriver effekten af en træningsmetode. I [[swim-student-writing-simulation-2026|SWIM]], en [[simulation|skrivesimulering]], gik den samme 7B-model fra 0,474 efter superviseret træning til 0,618 med ekstra [[reinforcement-learning|forstærkningslæring]] på studiets mål for træk-enighed. Promptresultatet på 0,577, som nogle gange sammenlignes med disse scorer, kom fra en anden model.

## Hvad med en hel samtale?

Prøv at gemme det første hint og derefter bede om et og endnu et. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] illustrerer, hvorfor du bør læse hele udvekslingen. Se [[developing-ai-tutor|hvordan du tjekker, hvad en række hint har afsløret]].

Hvis du bruger [[simulating-students|simulerede studerende]] til at køre disse test, så tjek, hvor villigt de accepterer hint, skifter mening eller beder om hjælp. [[simulated-students-tutoring-dialogues-2026|Scarlatos og kolleger]] sammenlignede simuleringer med 382 tilbageholdte matematik-tutoringdialoger. Andre tilgange forsøger at modellere [[inside-llm-student-simulator-reasoning-2026|studerendes ræsonnement]] eller bruge [[history-aware-student-simulation|tidligere interaktioner]]. Se [[making-simulated-students-behave-like-learners|hvordan du tjekker, hvilke studerendefejl du overser]].

## Hvad du kan gøre i denne uge

Vælg én påstand om dit værktøj. Antag, at den er »Studerende, der bruger vejlederen, lærer at tjekke deres eget arbejde.« Gem et eksempel, hvor vejlederen fandt en fejl, et andet, hvor den studerende fandt den efter et hint, og et tredje, hvor en studerende tjekkede uden at blive mindet om det.

Hvilke af dem ville du tælle med? Hvad ville overbevise dig om, at den studerende gør det igen næste uge?

For hjælp til at designe den sammenligning, se [[evaluating-ai-interventions-methods|at evaluere en AI-aktivitet i dit kursus]] og [[reporting-interpreting-aied-research|at rapportere, hvad du fandt]]. For ændringer i softwaren, se [[making-ai-better-at-supporting-learning|at tilpasse AI til dit fag]] og [[training-ai-tutors-to-guide-rather-than-answer|at træne en vejleder til at vejlede studerende]].
