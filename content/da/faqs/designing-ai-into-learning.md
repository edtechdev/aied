---
title: "Hvordan bør AI designes ind i læringsoplevelsen?"
created: "2026-08-25T09:20:00-04:00"
connected_faqs: [designing-educational-ai-software, developing-ai-tutor]
connected_resources: [ai-ready-learning-pathways, teaching-ai, georgia-tech-academic-ai-playbook]
connected_videos: [ai-adapted-learning-designer]
connected_podcasts: [friction-is-your-friend]
weight: 72
audience: [instructional designers, instructors]
foundations: [learning-design, reducing-ai-misuse]
pedagogy: [active-learning, pedagogy, scaffolding]
updated: "2026-12-03T01:45:00-05:00"
type: faq
translation_of: faqs/designing-ai-into-learning
source_updated: "2026-12-03T01:45:00-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Modulbeskrivelsen har en linje, hvor der står »AI-aktivitet«, og ingen kan sige, hvad den erstatter. Eller en underviser har bedt om at få en [[conversational-ai|chatbot]] ind i et kursus, der allerede fungerer, og din opgave er at placere den uden at ødelægge den del, der fik kurset til at fungere.

Start ved læringsmålet og ved den aktivitet, der frembringer det. Den samme model kan være en stilladsning, en [[socratic-method|sokratisk]] partner, en læser af udkast, en [[simulation|simulering]] eller en svarmaskine, og hvilken af dem du får, afhænger af designet og ikke af modellen. Navngiv den tilstand, du bygger, sæt den lærendes forsøg før nogen form for hjælp dukker op, og behold mindst én rute gennem kurset, der kører uden værktøjet.

## Den korte version

**1.** Skriv sætningen om, hvad de lærende kan gøre bagefter uden værktøjet, og hold hver AI-funktion op imod den.

**2.** Sekventér interaktionen: den lærende forsøger, AI understøtter, den lærende vurderer eller reviderer, den lærende demonstrerer.

**3.** Navngiv tilstanden på ICAP-stigen. Omgåelse og stilladsning kan være det samme værktøj på forskellige trin.

**4.** Placer AI'en der, hvor kursusforløbet allerede har tænkt sig en bestemt aktivitet, og ikke til sidst som en bonus.

**5.** Tilbagehold værktøjet, mens en kapacitet er under opbygning, og genindfør det ved et kontrolpunkt, som den studerende ikke kan snyde sig igennem.

## Beslut, hvad den lærende gør uden værktøjet

Konceptet [[pedagogy|pædagogik og undervisningsstrategier]] leverer testen: bevarer konfigurationen den aktivitet, der frembringer den tilsigtede læring? Svar på det på papir, før nogen vælger en funktion.

[[finkelstein-principled-ai-education-2025|rammen for principiel AI-uddannelse]] formulerer den generelle regel: teknologi bør forstærke og ikke fortrænge de menneskelige kapaciteter, som uddannelse har til hensigt at udvikle. Skrevet som en test for et modul betyder det at navngive kapaciteten, navngive den aktivitet der opbygger den, og spørge, om AI'en sidder inde i den aktivitet eller ved siden af den.

Anvend det pr. opgave og ikke én gang pr. værktøj. I fire lærervendte cases optrådte automatisering og forstærkning sammen: erstatningen blev inde i afgrænsede analytiske delopgaver, og forstærkningen viste sig i det, læreren gjorde med outputtet, og derfor kan det samme værktøj automatisere ét trin og forstærke et andet ([[horvers-hybrid-intelligence-automation-augmentation-2026|Horvers et al. (2026)]]).

## Sæt forsøget før hjælpen

Det standardmønster, der overlever mødet med en rigtig klasse: **den lærende forsøger, AI understøtter, den lærende vurderer eller reviderer, den lærende demonstrerer forståelse.**

I praksis betyder det at bede om en indledende forudsigelse eller løsning, før nogen form for assistance vises, og at foretrække spørgsmål, hints, eksempler, modargumenter og [[feedback]] frem for øjeblikkelig færdiggørelse. Bevar [[productive-failure|produktivt nederlag]], hvor det tjener læringen. Kræv verifikation af konsekvensrige påstande, indbyg forklaring og [[learning-by-teaching|undervisning tilbage]], og udfas støtten i takt med, at kompetencen vokser. Behold noget AI-frit arbejde, så de lærende kan kalibrere, hvad de kan alene.

[[reducing-ai-misuse|Syntesen om at reducere AI-misbrug]] anbefaler samme form som et forløb med tænk først, AI derefter, reflektér, med bevidste evalueringskontrolpunkter.

## Design til det spørgsmål, den studerende stiller

En tutor, der svarer, er endnu ikke en tutor, der bliver spurgt. I 112 spontane spørgsmål fra 18 studerende, der arbejdede med en LLM-tutor i termodynamik, var de spørgsmål, der ledsagede den dybeste dialog, monitoreringsgreb, altså tjek af egen forståelse midt i løsningen, og de udgjorde 11 af de 13 svar på det højeste overtagelsesniveau, mens spørgsmål om retrospektiv evaluering var sjældne (7 af 112) og aldrig nåede dertil ([[kim-student-questioning-physics-tutoring-2026|Kim & Jho (2026)]]). Der følger to designlektioner. Det mest almindelige spørgsmål handlede om opgavens betingelser snarere end dens udførelse (32,1 %), så en opgave, der får studerende til at forpligte sig på antagelser, giver monitoreringen et sted at foregå. Og fordi 318 af 648 loggede interaktioner slet ikke indeholdt et spørgsmål fra den studerende, mens tre studerende producerede 58 % af de opgaverelaterede, når blot tilladelse til at spørge kun den allerede engagerede minoritet: tutoren skal invitere til det, på et beslutningspunkt før løsningsvejen eller efter et forkert forsøg.

## Navngiv den tilstand, du designer til

[[thermomix-genai-education-analogy-2026|Rummel, Nachtigall og Panaderos køkkenmaskine-analogi]] flytter spørgsmålet fra, om de lærende bruger [[generative-ai|generativ AI]], til hvordan denne brug former, hvad de bliver. Overført på [[icap-framework|ICAP]] og [[samr-model|SAMR]] giver den en stige. Fuld udlicitering af en opgave uden revision eller [[critical-thinking|kritisk engagement]] er passiv substitution, og den risikerer [[cognitive-offloading|færdighedstab og overafhængighed]]. [[prompt-engineering|Forfining af prompts]] og krydstjek af output kræver [[prior-knowledge|forudgående viden]] og [[self-regulated-learning|selvregulering]], hvilket er aktiv eller forstærkning. At bruge AI til at brainstorme, skitsere og evaluere originalt arbejde er konstruktiv eller modifikation. AI som en egentlig dialogpartner til medkonstruktion og adaptiv feedback er interaktiv eller redefinition.

Implikationen er direkte. Det samme værktøj er en omgåelse på ét trin og en [[scaffolding]] på det næste, så designdokumentet bør navngive den tilsigtede tilstand.

## Placer det, hvor forløbet har tænkt sig en aktivitet

[[learning-paths-patterns-learning-design-2026|Divjak, Svetec og Horvat]] analyserede det planlagte forløb af 29.064 undervisnings- og læringsaktiviteter på tværs af 554 kurser og fandt en synlig designgrammatik. Tilegnelsesaktiviteter er det mest almindelige indgangspunkt og den største enkelttype, over 20 %. Læringstypen følger det tilsigtede Bloom-niveau, idet tilegnelse falder fra omkring 50 % på niveau 1 til omkring 20 % på niveau 6, mens produktion stiger til over 20 % på niveau 5 og 6. Den stærkeste overgang i dataene er vurdering til diskussion, på 0,332.

To lektioner følger for AI-design. Sæt værktøjet der, hvor forløbet har tænkt sig en aktivitetstype. Og fordi feedback klumpede sammen med [[collaborative-learning|samarbejde]], [[group-work|gruppearbejde]] og [[teacher-role|lærer]]tilstedeværelse, er peer-strukturer og synkrone strukturer der, hvor AI-støtte bør kobles på, og ikke der, hvor den bør erstatte.

## Design uret, ikke kun forløbet

[[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] behandler tid som en designet støttestruktur frem for en egenskab ved den lærende: et selvstyret forløb har en ugentlig tildeling på omkring 100 minutter med et mål på nær 20 minutter om dagen, tidsbevidste påmindelser, et fremskridtsdashboard og en kort kontrol i slutningen af hvert underafsnit på 3 til 12 spørgsmål. Det udgangspunkt, designet svarer på, er barsk: næsten 25 procent af over 600 lærende starter først i den sidste uge, og 95 procent af den gruppe fejler.

Læs det som et designprompt og ikke som en bevist effekt. Artiklen sammenligner et senere forløb med et tidligere i stedet for at køre et [[rct|kontrolleret forsøg]], så forbedringen kan ikke skilles fra skiftet i kohorte og fag, og påmindelser, der er stærke nok til at flytte studietidspunktet, er også et [[privacy|privatliv]]sspørgsmål, du skal besvare i studieordningen.

## Beslut, hvad der skal tilbageholdes, og hvornår det skal genindføres

[[refrain-amplify-genai-curriculum-2026|Torres-Sahli og kollegers »tilbagehold, forstærk derefter«-ramme]] flytter dette til programniveau. Tilbagehold et generativt værktøj, mens en kapacitet er under opbygning, og genindfør det, når den studerende kan styre det, bedømme hvad det returnerer og stå til regnskab for det, med et kontrolpunkt ved hvert hængsel, som er svært at snyde sig igennem.

Enheder styres af et kriterium om opbygning kontra [[cognitive-offloading|udlicitering]]: tilladt, hvor de understøtter engageret arbejde, udelukket, hvor de dræner opmærksomhed. Det gør udliciteringsbeslutninger til et spørgsmål om [[curriculum-design|læreplan]] og [[governance|styring]], der kommer før kursusdesign på kursusniveau og ikke efter.

## Kontroller, at sammenhængen er reel

[[mcinnes-salvaging-constructive-alignment-genai-2026|McInnes og kollegers diskursanalyse]] af 14 stykker vejledning til videregående uddannelse advarer om, at effektivitetsrammet rådgivning, som at bruge generativ AI til at udkaste læringsmål, [[rubrics|bedømmelsesrubrikker]] og kursusbeskrivelser, giver en [[assessment|sammenhæng]], der ser korrekt ud, mens den konstruktive halvdel forsømmes. Læringsmål, aktiviteter og bedømmelser bliver genereret som adskilte elementer i stedet for indbyrdes afhængige.

Deres afhjælpning er omsekventering. Undervisere bør forstå konstruktiv sammenhæng godt nok til at styre, afhøre og afvise AI-output, før de uddelegerer nogen del af det, fordi accept af en plausibel overflade er den samme evalueringsfejl, som undervisere advarer de studerende imod. Hvor AI bruges, argumenterer de for institutionelt afgrænsede, [[rag|retrieval-augmenterede]] systemer konfigureret omkring lokal politik og lokale kvalitetsstandarder frem for generiske internettrænede standardindstillinger.

## Hvad undervisningsdesignere tager fejl af

At tilføje AI'en tæller som interventionen. Det, der ændrer læringen, er den aktivitet, den studerende udfører, og AI'en er en del af rammen om den. Et velplaceret hint og et velplaceret svar kan køre på den samme model og give modsat læring.

At skrive tilladelsen er designarbejdet. En tilladelse fastlægger, hvad der er tilladt. Den fastlægger ikke sekvensen, tilstanden eller kontrolpunktet, og de tre afgør, om aktiviteten overlever.

Effektivitet er målet med redesignet. At udkaste læringsmål og rubrikker med en model er hurtigt, og analysen af de 14 dokumenter fandt, at resultatet kan se sammenhængende ud, mens delene holder op med at understøtte hinanden.

## Hvad der vil komme tilbage til dig

**»De studerende bruger det alligevel, så det er naivt at designe omkring det.«** Det gør de, og det er netop argumentet for at specificere tilstanden og undervise i den. Et modul, der navngiver tilstanden, giver den studerende noget at rette sig efter.

**»Vi har ikke tid til at omsekventere et helt kursus.«** Omsekventér så ét modul og én bedømmelse. Hængslet med tilbagehold og forstærk er ét kontrolpunkt, og tænk-først-forløbet er tre instruktioner på et handout.

**»Vores AI-funktion har allerede [[guardrails|guardrails]].«** Guardrails begrænser, hvad modellen siger. De afgør ikke, om den lærende forsøgte først, om støtten udfases, eller om der findes en AI-fri rute. Det er designbeslutninger i dit kursus, ikke indstillinger i produktet.

## Hvad du kan gøre i denne uge

**1.** Skriv sætningen om uunderstøttet præstation for modulet, og sæt den over aktivitetslisten.

**2.** Markér den tilsigtede ICAP-tilstand ved hver AI-aktivitet i oversigten.

**3.** Flyt én AI-aktivitet, så den lærende forsøger opgaven først.

**4.** Vælg én AI-fri rute gennem modulet, og mærk den for de studerende.

**5.** Navngiv ét hængsel, hvor værktøjet tilbageholdes, og det kontrolpunkt, der genindfører det.

## Hvor du kan gå videre

[[learning-design|Undervisningsdesign]], [[active-learning|aktiv læring]] og [[scaffolding]] bærer designvokabularet. For de interaktionsniveau-standarder, der afgør, om en designet aktivitet bevarer læringen, se [[reduce-ai-cheating|hvordan vi reducerer AI-snyd]] og [[redesign-assessment-ai-era|hvordan bedømmelse redesignes i AI-tiden]]. [[designing-educational-ai-software|Design af pædagogisk AI-software]] dækker, hvordan de samme principper begrænser softwaren selv, og [[developing-ai-tutor|Udvikling af en AI-vejleder]] oversætter dem til en vejleders arkitektur.
