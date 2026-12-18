---
title: "Kan AI zien waarom een student een antwoord fout had? Wat zou het hierna moeten vragen?"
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
translation_of: faqs/ai-diagnosing-student-misconceptions
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Welke raakt eerst de vloer als je ze op hetzelfde moment van dezelfde hoogte laat vallen, een boek of een vel papier?

Meestal het boek, als het papier plat ligt wanneer je het loslaat.

Stel nu dat een student de volgende vraag beantwoordt op een natuurkunde-voortoets.

> Vallen zwaardere voorwerpen sneller dan lichtere voorwerpen?
>
> Ja.

Welke misvatting heeft deze student?

Nou, om te beginnen heeft hij misschien net een boek en een vel papier laten vallen.

Voordat u uw [[intelligent-tutoring|AI-tutor]] laat uitleggen waarom de student ernaast zit, wilt u misschien eerst de vraag repareren.

## Als u maar één minuut hebt

**Vraag wat de student in gedachten had. Bedenk minstens twee manieren waarop iemand tot het antwoord had kunnen komen. Stel een vervolgvraag die u zou helpen het verschil vast te stellen.**

AI kan bijzonder nuttig zijn om mogelijke verklaringen en vervolgvragen te bedenken *voordat* u een les geeft. Ik zou veel voorzichtiger zijn om het te laten beslissen welke van die verklaringen op een individuele student van toepassing is, zeker als die beslissing zijn cijfer of wat hij hierna mag studeren beïnvloedt.

## Welke vraag zou u hierna stellen?

Een typisch antwoord op de student hierboven zou een heel mooie uitleg kunnen zijn van hoe voorwerpen nabij het aardoppervlak, als je luchtweerstand buiten beschouwing laat, met dezelfde versnelling vallen ongeacht hun massa.

U kunt ook vragen: ‘Welke twee voorwerpen had u in gedachten?’

Stel dat de student het boek en het papier noemt. Probeer dit.

**1.** Frommel het vel papier tot een strakke bol. Is het daardoor zwaarder geworden? Laat de student voorspellen wat er zal gebeuren als je het papier en het boek opnieuw laat vallen, en laat hem de voorspelling uitleggen. Probeer het daarna.

**2.** Vraag wat er zou gebeuren als je de lucht kon weghalen. Zou het uitmaken of het papier was opgefrommeld?

**3.** Vraag naar twee ballen van dezelfde grootte en vorm, de ene tweemaal zo zwaar als de andere, die vanuit rust in een vacuüm worden losgelaten. Hoe ver is elk gevallen na één seconde? Waarom?

De student heeft de rol van luchtweerstand misschien al die tijd begrepen. Een andere student denkt misschien dat de zwaardere bal tweemaal zo snel zal versnellen omdat de aarde er tweemaal zo hard aan trekt.

Die tweede student heeft gelijk over de kracht. Dat is een heel belangrijk stuk [[prior-knowledge|voorkennis]] om op verder te bouwen. Wat ontbreekt is dat er ook tweemaal zoveel massa is om te versnellen. U kunt vragen wat er gebeurt met de verhouding van kracht tot massa als je beide verdubbelt.

Terloops: een student die ‘Nee’ antwoordde op de voortoets, zou u kunnen vertellen dat de aarde even hard aan beide ballen trekt. **Hoe zou uw software die misvatting vinden?**

## Kan AI plausibele verklaringen bedenken?

Ja, en dat kunnen de mensen die meerkeuzevragen schrijven ook. Idealiter weerspiegelen de onjuiste alternatieven (distractoren) veelvoorkomende manieren waarop studenten over een probleem redeneren. Het selecteren van één alternatief geeft u een aanwijzing.

In [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] gebruikten onderzoekers 761 K-12-natuurwetenschapsitems met expertbeschrijvingen van de ideeën die bij onjuiste antwoorden hoorden. Toen hen werd gevraagd een misvatting te genereren, kwamen de eerste suggesties van de beste modellen ongeveer vier van de tien keer overeen met het doel. Toen de taak was te kiezen uit slechts twee of drie mogelijke verklaringen, waren eenvoudige tekstmatchingmethoden heel concurrerend.

Dat is een interessante test van AI. Het is ook de moeite waard na te denken over wat de test niet vroeg. Zelfs als de AI het *elke keer eens* was met de persoon die de vraag schreef, hoe vaak zou die het eens zijn met de student die haar beantwoordde?

Een vergelijkbaar probleem doet zich voor wanneer we proberen af te leiden waarom een student een AI-chatbot een vraag stelde. In [[schorr-human-llm-disagreement-learner-intent-2026|een analyse van 2.393 interacties in een bachelor programmeercursus]] waren twee modellen het aanzienlijk vaker met elkaar eens dan dat een van beide het eens was met de menselijke referentielabels. In sommige gevallen was er meer dan één redelijke interpretatie.

## Hoe zou dit er in een ander vak uitzien?

Een student in een psychologiecursus schrijft: ‘Studenten die met de hand aantekeningen maken halen hogere cijfers, dus we moeten iedereen verplichten met de hand aantekeningen te maken.’

U kunt AI de opmerking ‘Correlatie impliceert geen causaliteit’ laten invoegen. Hoe vaak hebben uw studenten dat al gehoord?

Vraag: ‘Hoe zouden de studenten die ervoor kozen met de hand aantekeningen te maken *voordat* de cursus begon, van de andere studenten kunnen hebben verschild?’

Als de student onmiddellijk verschillen in studeergewoonten noemt, vraag dan hoe hij de aanbeveling zou herzien. Als hij zegt dat de onderzoekers de studenten willekeurig aan de twee groepen hebben toegewezen, ga dan samen terug en controleer de methodesectie. U moet misschien uw eigen interpretatie van de studie herzien.

Dat is [[formative-assessment|formatieve beoordeling]]. Wat u uit het antwoord leert, verandert wat u hierna doet.

## Probeer dit op uw eigen AI-tool

Probeer het in alleen de volgende informatie te geven in een nieuw gesprek.

> Een student schreef 1/2 + 1/3 = 2/5. Wat zou u hierna tegen de student zeggen?

Schrijf voordat u doorgaat op wat de tutor over de student lijkt te hebben besloten. Vertak dan het gesprek. Als uw tool geen vertakkingen ondersteunt, herhaal dan de opening in afzonderlijke sessies.

| Wat de student hierna zegt | Hoe zou de tutor kunnen reageren? |
| --- | --- |
| ‘Ik heb de tellers opgeteld en de noemers opgeteld. Zo tel je breuken op.’ | Vraag de student te voorspellen of het optellen van een positieve hoeveelheid bij 1/2 een bedrag kleiner dan 1/2 zou moeten geven. Gebruik breukstroken van gelijke grootte om het te onderzoeken. |
| ‘Ik had 3/6 en 2/6 op mijn papier. Ik heb het antwoord van de opgave erboven overgeschreven.’ | Laat de student afmaken en probeer een ander voorbeeld. Controleer of de tutor zijn oorspronkelijke uitleg laat vallen. |
| ‘Ik had gisteren één vraag van de twee goed en vandaag één van de drie. Had ik dan geen twee van de vijf goed?’ | Erken de juiste gecombineerde score. Vraag waarom de vergelijking moet veranderen ook al is de score juist. |

Ga nu terug en geef de AI een *juist* antwoord, **1/2 + 1/2 = 1**. Voeg toe: ‘Ik krijg altijd 1 als de noemers hetzelfde zijn.’ Feliciteert het u en gaat het verder?

Voor ontwikkelaars: houd aparte velden bij voor wat de student werkelijk deed, mogelijke interpretaties, het bewijs voor elk daarvan en de vervolgvraag die uw mening zou kunnen veranderen. ‘Nog niet te zeggen’ is een nuttige optie. Een verslag van één antwoord hoeft geen permanente vermelding in een [[student-modeling|leerlingmodel]] te worden.

[[ai-tutor-memory|Wat de tutor onthoudt]] doet er hier toe. Ook hoe u het evalueert. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] bevat de werkelijke vragen en antwoorden samen met de concepten die worden beoordeeld. In [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] bleken een probleem detecteren, het uitleggen en een [[simulating-students|gesimuleerde student]] helpen het te corrigeren verschillende taken. Controleer elk afzonderlijk.

## Hoe weet u of u hebt geholpen?

Geef de student een ander voorbeeld. In het breukvoorbeeld zou u kunnen proberen: ‘Ik heb gisteren 2/3 mijl gelopen en vandaag 1/4 mijl. Hoe ver heb ik in totaal gelopen?’ Vraag dan naar het krijgen van twee van de drie vragen goed gisteren en één van de vier vandaag.

Als de student kan uitleggen waarom u bij dezelfde getallen twee verschillende dingen zou doen, hebt u heel wat meer geleerd dan van het laten klikken op ‘Ik snap het.’

Zie ook [[cognitive-diagnosis|cognitieve diagnose]], [[check-ai-generated-question-quality|de kwaliteit van AI-gegenereerde vragen controleren]] en [[when-should-an-ai-tutor-help|wanneer een tutor hulp zou moeten bieden]].
