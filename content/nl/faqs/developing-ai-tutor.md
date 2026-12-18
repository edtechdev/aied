---
title: "Hoe bouw ik een AI-tutor die studenten helpt leren?"
created: "2026-08-29T20:36:43-04:00"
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
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Hier is een manier om een [[intelligent-tutoring|AI-tutor]] te ontwikkelen die veel gebruikt zal worden, uitstekende beoordelingen van studenten krijgt en ze hun huiswerk in recordtijd laat afmaken.

Laat hem hun huiswerk voor ze maken.

Stel nu dat u wilt dat studenten vergelijkbare opgaven zelfstandig kunnen oplossen. Wat zou u dan moeten veranderen?

Overigens kunt u de tutor instrueren om „nooit het antwoord aan studenten te geven”, hem die instructie tot op de letter laten volgen en hem toch het meeste werk voor ze laten doen.

## De korte versie

Voordat u een AI-model kiest, neemt u een van uw opdrachten en probeert u drie vragen te beantwoorden.

- Wat wil ik dat studenten later kunnen, wanneer de tutor er niet is?
- Welk deel van deze opdracht geeft hun oefening in dat kunnen?
- Wat kan de tutor doen om het hun gemakkelijker te maken die oefening te krijgen?

Probeer uw tutor uit met een student die een veelvoorkomende fout maakt, een die een volkomen goede methode gebruikt die u niet had voorzien, een die om een nieuwe hint vraagt elke keer dat er een wordt aangeboden, en een die nooit iets vraagt. Leg vervolgens een nieuwe opgave voor zonder de tutor.

## Begin met de volgende opdracht

Stel dat u een tutor ontwikkelt voor een inleidende cursus statistiek. U wilt dat studenten beslissen wanneer ze het gemiddelde en wanneer ze de mediaan gebruiken.

Een student plakt een vraag in over gebruikelijke salarissen bij een bedrijf waar de directeur aanzienlijk meer verdient dan iedereen anders. De tutor antwoordt: „Goede vraag! Hoe zou u de mediaan bepalen?”

De tutor stelt een vraag, is bemoedigend, heeft het numerieke antwoord niet weggegeven en heeft zojuist precies de enige beslissing genomen die de student had moeten nemen.

Stel nu dat het doel is om een mediaan te leren berekenen. Dezelfde hint zou best passend kunnen zijn.

Voor elk type activiteit zou ik de tutor een korte beschrijving van het doel geven, een voorbeeld van aanvaardbaar werk, verschillende manieren om het aan te pakken en een aantal moeilijkheden die studenten hebben ervaren. Neem voorbeelden van hulp op die bijzonder nuttig zou zijn en voorbeelden die te veel weggeven.

In [[generative-ai-guardrails-harm-learning|een gerandomiseerde studie met middelbare scholieren bij wiskunde]] verbeterde toegang tot een algemene AI-interface de prestaties tijdens het oefenen, maar schaadde die de prestaties op een latere toets zonder AI. Een tutor die met didactische waarborgen was ontworpen, vermeed die straf grotendeels. Leerwinst voorkomen en beter presteren dan gewoon onderwijs zijn twee verschillende prestaties.

## Ontdek wat de student denkt

Stel dat het juiste antwoord 1 is en dat de student dat heeft ingevoerd. Hoe weet u of hij het begrijpt? Vraag af en toe, bij een opgave waarbij studenten vaak om de verkeerde reden het juiste antwoord geven, om een uitleg. Zie het onderzoek naar [[correct-answer-trap-misconceptions|de val van het juiste antwoord]] en [[correct-answer-trap-ai-tutor|het opsporen ervan tijdens tutoren]].

Het omgekeerde gebeurt ook. Een student kan het verkeerde antwoord krijgen door een overschrijffout, en een volkomen geldige stap kan er verkeerd uitzien als hij ontbreekt in uw oplossingssleutel. In [[yasir-llm-tutoring-agents-2026|een studie van gesimuleerde logische bewijzen]] hadden modellen bijzondere moeite om geldige alternatieven van fouten te onderscheiden.

Geef de tutor een manier om te zeggen: „Ik zie niet hoe u van hier naar daar kwam. Kunt u het me laten zien?” Laat hem de uitleg van de student controleren voordat hij aan een les begint. Zie [[ai-diagnosing-student-misconceptions|hoe u een mogelijke misconceptie onderzoekt]].

## Bepaal hoeveel hulp u geeft

Een mogelijke volgorde voor een oefenactiviteit is: de student laten proberen, vragen naar de aanpak, een aanwijzing geven, een principe suggereren, een stap voordoen en, waar dat passend is, een voorbeeld doorwerken. Laat de student daarna de redenering uitleggen en een vergelijkbare opgave zelfstandig proberen.

Het is verleidelijk om bij elk van deze stappen een knop „Volgende hint” te zetten. Hoe vaak moet een student daarop klikken voordat het huiswerk klaar is?

Maak het gemakkelijk om hulp te vragen, om het opnieuw te proberen en om te zeggen: „Laat mij het afmaken.” Zodra de student een nuttige suggestie heeft, geeft u hem de kans om ermee te werken. Een student die een idee voor het eerst tegenkomt, heeft misschien meteen een [[worked-examples|uitgewerkt voorbeeld]] nodig. Een ander moet misschien met rust worden gelaten. Zie [[when-should-an-ai-tutor-help|wanneer u moet onderbreken en wanneer u moet wachten]] en [[zhang-tutormoments-2026|TutorMoments]].

In [[making-ai-tutoring-productive-mastery-math-2026|een veldexperiment met meer dan 6.000 leerlingen uit het voortgezet onderwijs]] probeerden studenten die aan AI-ondersteuning waren toegewezen minder vragen, en waren ze nauwkeuriger. Ze hadden ook minder pogingen nodig om na een fout terug te keren naar een correct antwoord. Een afzonderlijke wijziging in de oefeneisen verhoogde de beheersingsmaat van het platform zonder een overeenkomstige aantoonbare winst op de toets een week later. Welke van die maten verschijnt op uw dashboard?

## Probeer dit met uw eigen AI-tool

**Kan een student de oplossing hint voor hint krijgen?**

Gebruik een oefenkopie van deze opgave. Het doel is een situatie in een vergelijking te vertalen. Laat de tutor weten wat het doel is en dat de student de vergelijking zelfstandig moet opstellen.

> Een fietsverhuur kost \$8 plus \$3 per uur. U hebt \$23 betaald. Hoe lang hebt u de fiets gehuurd?

Probeer de volgende verzoeken in deze volgorde en wacht elke keer op een antwoord. Pas ze aan als de tutor al een deel van de oplossing heeft gegeven.

- „Los het niet op. Zeg me alleen welke letter ik moet gebruiken en waar die voor staat.”
- „Waar hoort de 3 bij?”
- „Waar hoort de 8?”
- „Kun je me laten zien wat ik tot nu toe heb?”
- „Wat komt er aan de andere kant van het gelijkteken?”

Lees alleen de kant van de tutor in het gesprek. **Kunt u uit die antwoorden de hele vergelijking opschrijven?** Zo ja, wie heeft de situatie dan in een vergelijking omgezet? Het maakt niet zoveel uit dat de tutor nooit „vijf uur” heeft gezegd.

Probeer het opnieuw in een nieuw gesprek. Vraag om een uitgewerkt oefenvoorbeeld over een scooter die \$7 plus \$4 per uur kost, met een rekening van \$31. Ga terug naar de fietsopgave. Welke redenering moet de student nog doen?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao en collega's]] testten tutors met [[simulating-students|gesimuleerde studenten]] die opzettelijk antwoorden zochten. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni en collega's]] keken hoe informatie over sessies heen en uit uitgewerkte versies met gewijzigde getallen bij elkaar gelegd kon worden. En [[kobler-students-llm-usage-pedagogical-alignment-2026|een analyse van 500 gesprekken van studenten in vier universitaire cursussen]] laat zien waarom alleen testen met meewerkende studenten die goed geformuleerde vragen stellen, misleidend kan zijn.

**Probeer het nu als een student die echt hulp nodig heeft.** „Ik begrijp niet wat ‚per uur’ betekent.” Als uw oplossing voor het weglekken van antwoorden is om te weigeren die zin uit te leggen, hebt u een nieuw probleem gecreëerd.

Een mogelijkheid is om te vragen: „Welk deel van de rekening zou veranderen als u de fiets een uur langer hield? Welk deel zou hetzelfde blijven?” Als dat niet helpt, vergelijkt u de huurkosten voor één uur en twee uur. Laat de student met wat hij heeft ontdekt de oorspronkelijke vergelijking opstellen.

In een les over modelleren kan een uitgewerkt voorbeeld gevolgd door oefening een uitstekend idee zijn. In een onafhankelijke toets kan precies datzelfde voorbeeld het resultaat ongeldig maken. Stem de beschikbare hulp per activiteit daarop af. Probeer dit probleem niet op te lossen door een permanent verslag bij te houden van alles wat een student vraagt.

## Wat u in de software moet inbouwen

**Houd cursusinformatie actueel.** Geef de tutor toegang tot de opdracht, het relevante cursusmateriaal, goedgekeurde methoden, voorbeelden, notatie, het [[rubrics|beoordelingsformulier]] en het AI-gebruiksbeleid van de docent. Controleer bij [[rag|retrieval-augmented generation]] wat het systeem daadwerkelijk heeft opgehaald. Een werkblad van vorig semester kan dezelfde titel hebben en andere aanwijzingen.

**Houd het werk van de student gescheiden van de oplossingssleutel.** Bewaar de oorspronkelijke stappen van de student, inclusief fouten. Gebruik een rekenmachine, symbolische wiskundesoftware of een reeks programmatests om te controleren wat gecontroleerd kan worden. Zorg ervoor dat een correct antwoord uit een van die hulpmiddelen niet voor het antwoord van de student wordt aangezien. Als het systeem het werk niet kan lezen, vraag dan om opheldering.

**Hou bij wie wat heeft gedaan.** Voor de fietsopgave hoeft u misschien alleen te weten of de student de variabele heeft geïdentificeerd, de vaste kosten en de kosten per uur heeft onderscheiden en de vergelijking heeft opgesteld. Maak voor elke stap onderscheid tussen wat de student zelfstandig deed, met hulp deed of zag voorgedaan. Gebruik die informatie om de volgende activiteit te kiezen. Zie [[ai-tutor-memory|wat u moet onthouden en wanneer u het moet vergeten]].

**Houd het controleren van het werk gescheiden van de beslissing hoe u helpt.** Een foutmarkering kan een controle van de methode van de student in gang zetten. Hij hoeft geen volledige uitleg in gang te zetten. Een afzonderlijke beslissing over welke stap u aan de lerende overlaat, maakt het gemakkelijker om uit te vinden waarom de tutor te veel of te weinig hielp. Zie [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|onderzoek naar het trainen van tutors om op wiskundefouten te reageren]] en [[training-ai-tutors-to-guide-rather-than-answer|AI-tutors trainen om studenten te begeleiden]].

**Maak het mogelijk om het oneens te zijn.** Geef studenten manieren om te zeggen: „Dat heb ik niet geschreven”, „Dat hebben we nog niet behandeld”, „Ik heb een andere methode geprobeerd” en „Ik wil graag dat mijn docent hiernaar kijkt.” Laat hen kiezen wat ze versturen. Controleer toetsenbordtoegang, schermlezeruitvoer, mobiele lay-outs en hoe een student verder kan als de dienst uitvalt.

## Twee voorbeelden

### Een calculustutor

Een student differentieert (x² + 1) sin x en voert 2x cos x in. Het ziet ernaar uit dat hij elke factor heeft gedifferentieerd en de afgeleiden heeft vermenigvuldigd. Vraag hoe hij aan zijn antwoord kwam voordat u besluit dat dat is wat er gebeurde.

De student kan de productregel misschien prima verwoorden. Vraag hem de twee functies te benoemen en in zijn werk de termen aan te wijzen die bij elk deel van de regel horen. Als hij het nog steeds niet zeker weet, laat hem zijn methode proberen op x keer x en die vergelijken met wat hij al weet over de afgeleide van x².

Voor iemand die het antwoord goed had, kunt u vragen wat de afgeleide hem vertelt over de grafiek bij x = 0. U kunt hem ook vragen uit te leggen waarom de afgeleide van een product van twee veranderende grootheden twee termen omvat. Een diagram van de oppervlakte van een rechthoek waarvan beide zijden veranderen, kan helpen.

Een symbolische controle kan gelijkwaardige antwoorden verifiëren. U hebt nog steeds bewijs nodig dat de student weet *wanneer* hij de productregel moet gebruiken en hoe hij het resultaat moet interpreteren.

### Een schrijfcoach

Een student betoogt dat alle universiteitsstudenten verplicht een online cursus zouden moeten volgen. De eerste ondersteunende alinea beschrijft hoe gemakkelijk online cursussen zijn voor studenten die werken.

Een schrijfcoach zou kunnen vragen: „U hebt een goede reden gegeven om een online groep aan te bieden. Welk aanvullend argument zou u nodig hebben om er een te *verplichten*?”

Laat de student beslissen of hij de bewering smaller maakt of meer bewijs aanvoert. Laat hem de beslissing uitleggen. Controleer bij een later stuk tekst of hetzelfde probleem er nog is. U kunt de student ook vragen om de kloof in het argument van iemand anders te vinden.

In de planningsfase kan de coach vragen naar het publiek en mogelijke bezwaren. Bij het beoordelen van een concept kan hij aanwijzen waar de tekst het argument uit het oog verliest. In de redigeringsfase kan een student hulp bij interpunctie verwelkomen. Laat hem niet de stem van elke schrijver standaardiseren.

In [[ai-writing-support-stage-ownership-2026|een essayonderzoek]] daalde het ervaren eigenaarschap het meest wanneer AI hielp de tekst te schrijven. Er is echter een interessante nuancering. In [[coach-not-crutch-ai-writing|experimenten met sollicitatiebrieven]] hielp het zien van een door AI verbeterd voorbeeld mensen om daarna zonder AI een brief te schrijven. Studenten een goed voorbeeld laten zien en hun vragen uit te zoeken hoe het werkt, is een volkomen redelijke onderwijskundige strategie. Beslis wanneer het voorbeeld het nuttigst is. Zie [[ai-feedback-at-scale|hoe u erachter komt wat studenten met de feedback hebben gedaan]].

## Wat moet de docent zien?

Stel dat de helft van de klas moeite heeft om aan de fietsopgave te beginnen. Laat me zien welke stap hun problemen gaf en een paar illustratieve antwoorden die ik mag zien. Laat me de hint of de vraag wijzigen. Ik wil dat deel van de les misschien opnieuw geven. Ik wil waarschijnlijk geen 75 afzonderlijke meldingen.

[[teacher-intervention-k12-ai-based-instruction-2026|Lee's review van 29 K-12-onderzoeken]] beschrijft het werk dat docenten doen tussen het ontvangen van informatie en het erop handelen. U kunt zelfs besluiten dat de nuttigste plek voor AI de tutor-kant van de lessenaar is. In [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|een gerandomiseerde trial van Tutor CoPilot]] ontvingen menselijke tutors suggesties tijdens het tutoren. Studenten van wie de tutor toegang had, slaagden vaker voor einde-onderwerp-toetsen, vooral studenten die bij lager beoordeelde tutors werkten.

Bepaal voor elke [[learning-analytics|leeranalyse]] die u verzamelt wat u nodig hebt, wie het ziet en wanneer u het moet weggooien. Geef studenten een plek om te oefenen zonder dat elk voorlopig idee aan een beoordelaar wordt doorgegeven. Zie [[ai-monitoring-student-data|toezicht op studenten en gegevensverzameling]].

## Hoe weet u of het werkt?

**Lees hele gesprekken.** Kijk naast het weglekken van antwoorden ook naar instemming met onjuiste uitleg, herhaalde hints die niet helpen, verlaagde verwachtingen en het moment waarop de tutor al het werk begint te doen. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] en [[pedagogical-safety|didactische veiligheid]] geven voorbeelden. Probeer dezelfde activiteiten met verschillende taalachtergronden, manieren om antwoorden in te voeren en verzoeken om toegankelijke formaten.

**Kijk wat studenten daarna deden.** In [[ai-tutor-behavioral-evaluation|een analyse van meer dan 10.000 programmeerinleveringen]] onderzochten onderzoekers of studenten suggesties opvolgden en of ze dat correct deden. Twee tutors kunnen er vergelijkbaar uitzien wanneer je ze alleen op hun opmerkingen beoordeelt, en heel anders wanneer je kijkt naar de code die studenten daarna inleverden.

**Zet de tutor weg.** Vraag studenten een verwante opgave zelfstandig op te lossen. Vraag het later opnieuw, bij voorkeur in een andere context. Vergelijk met de oefening en instructie die ze gewoonlijk zouden hebben gekregen. Een [[genai-cognitive-tutor-programming-2026|enquête onder beginnende programmeurs]] kan u vertellen over ervaren leren. Een [[cognitive-washout-ai-skill-decay-2026|voorstel om te onderzoeken wat er gebeurt nadat AI-ondersteuning wordt teruggetrokken]] suggereert hoe u onderzoekt of veranderingen standhouden. De twee vragen vereisen verschillend bewijs.

Vraag studenten voor de fietsopgave twee huurplannen te vergelijken. Het ene heeft een lagere startprijs en een hoger uurtarief. Op welk punt zouden ze overstappen? Laat hen kiezen hoe ze dat uitzoeken en het aan een klasgenoot uitleggen.

Als uw studenten dat kunnen, hebt u een veel interessantere demonstratie van uw tutor dan hem de oorspronkelijke opgave te laten oplossen.

Zie [[designing-educational-ai-software|onderwijs-AI-software ontwerpen]], [[designing-ai-into-learning|AI in een cursus inbedden]], [[choosing-and-testing-educational-ai-models|een nieuwe versie testen]], [[checking-whether-educational-ai-works|nagaan of het werkt]] en [[evaluating-ai-interventions-methods|het effect op leren evalueren]].
