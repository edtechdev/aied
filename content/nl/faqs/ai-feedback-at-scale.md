---
title: "Hoe kan AI mij helpen betere feedback te geven op schaal?"
created: "2026-09-16T15:58:20-04:00"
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
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Stel dat u vijf groepen van een cursus geeft met 30 studenten in elke groep. U besteedt maar 10 minuten aan het geven van [[feedback|individuele feedback]] op een opdracht aan elke student.

Dat zijn 25 uur. Voor één opdracht.

Stel nu dat AI alle 150 studenten in een paar minuten een pagina met opmerkingen kon geven. Hoe zou u erachter komen of dat een verbetering was?

Hier is een vraag die u de studenten zou kunnen stellen de volgende keer dat u ze ziet.

> Wat hebt u anders gedaan als gevolg van de feedback die u op de vorige opdracht kreeg? Kunt u daarvan een voorbeeld laten zien?

Trouwens, als ze niets kunnen bedenken, wanneer was de volgende gelegenheid die u hun gaf om het te gebruiken?

## De korte versie

**Geef studenten iets om met de feedback te doen terwijl ze die nog kunnen gebruiken.** Een opmerking de dag voordat een opdracht moet worden ingeleverd, kan heel wat meer waard zijn dan een pagina opmerkingen twee weken nadat die is nagekeken.

Ik zou AI gebruiken om studenten te helpen een eerste ronde oefening te krijgen, om mij te helpen een probleem te identificeren waar meerdere studenten mee worstelen en om mij te helpen een opmerking te formuleren of te verbeteren. Ik zou klein beginnen. Probeer één criterium bij één opdracht, laat studenten iets met de suggestie doen en kijk wat ze bij de volgende opdracht doen.

## Wiens werk werd beter?

In [[farrokhnia-genai-feedback-student-revisions-2026|een experiment met 70 universiteitsstudenten die betogende essays in het Perzisch schreven]], leverde de ene manier van prompten van ChatGPT hoger beoordeelde feedback op dan een eenvoudigere prompt of een ervaren docent. Maakten de studenten die de hoger beoordeelde feedback kregen grotere verbeteringen in hun essays? De onderzoekers vonden dat voordeel niet.

Een andere vraag is of studenten beter werk kunnen leveren bij een *nieuw* stuk tekst. In [[genai-feedback-design-multisite-experiment|een studie van 1.176 eerstejaarsstudenten in 48 groepen aan vier universiteiten]] werkten studenten aan wetenschappelijke argumenten. Sommigen kregen AI-opmerkingen rechtstreeks. Anderen beoordeelden eerst hun eigen werk. Een andere groep beoordeelde hun werk, kreeg [[peer-assessment|feedback van medestudenten]] en kreeg daarna AI-feedback. Er was ook een groep met alleen medestudenten.

Bij een latere taak zonder AI deden de groepen die hun werk hadden beoordeeld voordat ze AI-opmerkingen kregen het beter dan de groep die rechtstreeks AI-opmerkingen kreeg. Dat is een verandering die u in vrijwel elke cursus kunt proberen. Er is geen ander AI-model voor nodig.

## Laat de student eerst gaan

Bijvoorbeeld: vraag studenten het volgende te doen voordat AI commentaar geeft op een labverslag.

- Onderstreep je conclusie.
- Markeer de specifieke observatie of meting die het best ondersteunt.
- Zet een vraagteken bij een uitspraak waarover je niet zeker bent.
- Waarover zou je graag een tweede mening horen?

U zult misschien verrast zijn hoeveel er al wordt herzien voordat iemand feedback geeft. Als een klasgenoot het verslag daarna leest, vraag de klasgenoot dan te wijzen op het bewijs dat volgens hem de conclusie ondersteunt. Kozen ze hetzelfde bewijs?

[[scaffolding-srl-feedback-genai-human-peers|Gu en collega's]] vonden een klein voordeel voor een gestructureerde AI-activiteit boven peerreview op een maat voor [[feedback-literacy|feedbackgeletterdheid]]. Beide omvatten ondersteuning bij het gebruiken van feedback. Het vermogen om het werk van iemand anders te beoordelen en de gelegenheid om meteen antwoord op je eigen vraag te krijgen, geven je goede redenen om beide op te nemen.

Voor een korte opdracht zou u gewoon kunnen vragen: „Welk deel hiervan moet ik vooral bekijken, en waarom?”

## Probeer dit met uw eigen AI-tool

Hier is een kleine oefening die u in een docentenworkshop kunt gebruiken. Het zijn verzonnen gegevens en voorbeeldantwoorden.

**De opdracht.** Gebruik de resultaten van onze klassenquête om één bewering te doen. Leg één beperking van het bewijs uit.

**Het concept van de student.** „Twintig van de 25 studenten die de enquête hebben ingevuld, zeiden dat ze de herhalingsvideo's hadden bekeken. Dit bewijst dat het bekijken van de video's onze toetscijfers heeft verbeterd.”

Geef de tool de opdracht en het concept. Vraag het bij de eerste poging de student feedback te geven. Probeer bij de tweede het volgende.

> Geef feedback op het gebruik van bewijs. Citeer het deel van het werk van de student waarop je reageert. Benoem één ding dat de student goed deed. Stel één vraag die de student zou helpen beslissen wat hij moet herzien. Laat het herschrijven aan de student over. Als informatie ontbreekt, zeg dan wat ontbreekt.

Kijk nu wat het deed.

| Als de opmerking zegt... | Wat ik ermee zou doen |
| --- | --- |
| „Uitstekende analyse! Overweeg meer ondersteunende details toe te voegen.” | Schrap de lof voor een analyse die de student niet heeft gedaan. Welk detail ontbreekt? |
| „Verander 'bewijst' in 'suggereert'.” | Vraag of de enquête *enige* informatie over toetscijfers bevatte. Het werkwoord veranderen laat nog steeds een onondersteunde bewering staan. |
| „U hebt zowel het aantal genoemd dat de video's bekeek als het aantal dat antwoordde. Wat vertelde de enquête u over hun toetscijfers?” | Behouden. De student heeft een concrete vraag om te onderzoeken. |
| „Hier is een herziene alinea...” | Bewaar het voor een mogelijke vergelijkingsactiviteit later. Kijk eerst wat de student kan doen. |

**Geef het ook een revisie.** „De meeste studenten die antwoordden, zeiden dat ze de video's hadden bekeken. We hebben niet naar hun toetscijfers gevraagd.”

Herken de tool dat de student het probleem heeft aangepakt? Of genereert hij nog een pagina met suggesties omdat u om feedback vroeg?

Probeer daarna hetzelfde idee bij een andere opdracht zonder AI. „De meeste studenten die naar de herhalingssessie kwamen, zeiden dat die nuttig was. Kunnen we concluderen dat ze beter scoorden op het tentamen?” Vraag studenten welke aanvullende informatie ze zouden willen en waarom.

U kunt die laatste vraag in een paar minuten met de hele klas gebruiken. Als de meeste studenten het antwoord missen, zou ik er wat lestijd aan besteden. Ik zou niet nog 150 individuele opmerkingen versturen.

## Welke delen hiervan kan AI voor u doen?

**Voordat studenten inleveren.** Geef de opdracht, het relevante [[rubrics|beoordelingscriterium]] en een of twee voorbeelden. Laat studenten controleren of ze de vraag hebben beantwoord of verplichte informatie hebben weggelaten. Laat het systeem naar de relevante passage wijzen. Een leeg resultaat of „Ik kan het niet bepalen” kan een volkomen redelijk antwoord zijn.

**Terwijl u werk bekijkt.** Probeer AI te vragen *uw* conceptopmerking te bekritiseren. „Wat veronderstel ik dat de student weet hoe hij moet doen? Is er een concrete volgende stap?” In [[learner-centered-feedback-ai|een studie van 21 docenten die PolyFeed gebruikten]], gebruikten docenten de tool om weglatingen te vinden en besteedden ze ook tijd aan het afzwakken van lof en het verwijderen van suggesties. Neem die tijd op in elke schatting van bespaarde tijd.

**Voordat u opmerkingen vrijgeeft.** Lees voorbeelden van wat studenten zullen zien, inclusief opmerkingen over ongebruikelijke maar geldige aanpakken. Houd de controle over oordelen die een cijfer, een doorverwijzing of een permanent dossier beïnvloeden. [[becerra-aicofe-feedback-2026|AICoFE]] illustreert hoe een docent suggesties van meerdere modellen kan selecteren en bewerken. In [[wang-triadic-llm-teacher-k12-writing-2026|een tweejarige schrijfstudie in het K-12-onderwijs]] hingen docentselectie en -bewerking samen met sterkere schrijfresultaten. Het was een observationele studie, dus we kunnen het effect van de bewerkingen van de docent niet isoleren.

**Nadat studenten hebben herzien.** Kijk naar een verandering in redenering in [[writing-education|schrijven]]. In [[tian-coders-disagree-icap-feedback-2026|een studie van 100 AI-opmerkingen over schrijven]] waren twee mensen die het [[icap-framework|ICAP-kader]] gebruikten het in 73 gevallen eens over het niveau van denken dat werd gevraagd. Zelfs „voeg een voorbeeld toe” kan betekenen dat je een al gegeven voorbeeld kopieert of er zelf een bedenkt. U kunt meer leren door naar het voorbeeld te kijken dat de student toevoegde en te vragen waarom hij het koos.

## Werkt dit ook buiten schrijfcursussen?

Stel dat een student een wiskundig bewijs inlevert en een stap overslaat. „Vermeld welke stelling rechtvaardigt dat u van regel 3 naar regel 4 gaat, en laat zien dat aan de voorwaarden ervan is voldaan” geeft de student iets om te doen. De stelling en de toepassing ervan leveren misschien net het voltooien van het bewijs op.

In [[gohr-formative-feedback-undergraduate-math-2026|een studie van feedback op universitair wiskundeniveau]] verbeterden het geven van een beoordelingsschema en een uitgewerkt voorbeeld de overeenkomst tussen model- en expertcijfers. De studie gebruikte 65 door de auteurs geschreven opgaven en AI-beoordelaars om opmerkingen te beoordelen. Hoe goed studenten leren om latere bewijzen te schrijven, blijft een open vraag.

## Wat als studenten gewoon elke suggestie accepteren?

Geef ze wat slecht advies om te oefenen met afwijzen. Het voorbeeld van „bewijst” naar „suggereert” hierboven is genoeg. Vraag studenten een suggestie te vinden die ze zouden accepteren, wijzigen of afwijzen, en hun beslissing uit te leggen aan de hand van hun werk of de criteria. **Geef punten voor een goed onderbouwde beslissing om iets ongemoeid te laten.**

In [[hawkins-feedback-literacy-ai-essay-writing|een kleine studie met 32 psychologiestudenten]] controleerde minder dan een derde de AI-uitvoer tegen een andere internetbron. Weten wanneer en hoe je moet controleren, is deel van wat we moeten onderwijzen. Zie [[zhan-boud-dawson-genai-feedback-engagement|dit kader om studenten te helpen feedback te vragen, interpreteren en gebruiken]] en [[feedback-futures-genai|deze verzameling onderzoek over feedback en menselijk oordeel]].

Ga er ook niet van uit dat uw studenten de voorkeuren van de AI delen. In [[fong-chatgpt-feedback-evaluations-2026|een vergelijking van 45 docentopmerkingen]] kwam de rangschikking van ChatGPT van hoe constructief de opmerkingen waren slechts matig overeen met de rangschikking van studenten. En [[meyer-teacher-ai-feedback-writing-2026|een studie met 391 Duitse middelbare scholieren]] vond geen statistisch significante verschillen tussen voorwaarden in herzieningen of later schrijven. Timing, vak, student en de gelegenheid om te herzien verdienen allemaal aandacht.

## Wat u deze week kunt proberen

Kies een opmerking die u al meer dan een paar keer hebt getypt. Verander die in een vraag die studenten zichzelf kunnen stellen. Zet die in de opdracht *voordat* ze inleveren. Als u wilt, laat studenten AI om een tweede mening vragen over die ene vraag.

Voor ontwikkelaars: maak het gemakkelijk voor een student om de oorspronkelijke passage, de suggestie en zijn revisie samen te zien. Geef hun een manier om een suggestie af te wijzen en een persoon te vragen. Neem alsjeblieft een manier op waarop de software kan zeggen: „U hebt dit aangepakt.”

Voor docenten: vergelijk het oorspronkelijke en herziene werk, controleer de vaardigheid opnieuw bij de volgende opdracht en houd uw eigen tijd bij, inclusief de tijd die u besteedt aan het corrigeren van AI-opmerkingen. Zie [[ai-feedback-quality|kwaliteit van AI-feedback]], [[writing-instruction-ai-best-practices|schrijven onderwijzen met AI]], [[assessment-validity|beoordelingsvaliditeit]] en [[redesign-assessment-ai-era|beoordeling opnieuw ontwerpen]].
