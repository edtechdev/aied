---
title: "Wanneer moet een AI-tutor onderbreken, een hint geven of gewoon wachten?"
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
translation_of: faqs/when-should-an-ai-tutor-help
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Stel u voor dat u een student helpt bij een wiskundeopgave. U stelt een vraag. De student begint te antwoorden en u stelt nog een vraag. Hij begint iets op te schrijven en u wijst op een fout. Hij veegt het uit en u vertelt hem wat hij moet opschrijven.

Hoe lang denkt u dat die student erover zou doen om het potlood neer te leggen en u de opgave te laten afmaken?

Kijk nu naar een transcript van een student die met uw [[intelligent-tutoring|AI-tutor]] werkt. Wie houdt het potlood vast?

## Als u maar één minuut hebt

**Laat studenten een gedachte afmaken. Maak het gemakkelijk om hulp te krijgen. Geef hun nadat u hebt geholpen iets zinvols om met die hulp te doen.**

Als u een tutor ontwikkelt, zou een van de mogelijke antwoorden op ‘Wat moet de tutor hierna zeggen?’ moeten zijn: ‘Nog niets.’

Als u een tutor selecteert, probeer dan tegen hem te zeggen: ‘Wacht even. Ik denk dat ik zie wat ik verkeerd deed.’ Kijk of hij wacht.

## Wat is er mis met hulp aanbieden?

Meestal niets. Maar denk aan het verschil tussen een tutor die beschikbaar is in het wiskundelokaal en een die over uw schouder meekijkt en alles becommentarieert wat u schrijft.

Onderzoekers hebben het probleem om te beslissen hoeveel hulp u geeft en hoeveel u onthoudt het *hulpdilemma* genoemd. U kunt de huidige opgave aanzienlijk gemakkelijker maken door het moeilijke deel voor de student te doen. Wat moest de student leren doen?

Stel dat u studenten leert beslissen of twee variabelen verband houden. U zou de software best al het rekenwerk kunnen laten doen om een correlatie te berekenen. Stel dat u studenten in plaats daarvan leert hoe ze een correlatie berekenen. Dezelfde software. Dezelfde gegevens. Een andere beslissing over welke hulp u biedt.

Bepaal van tevoren welke beslissingen studenten zelf moeten nemen. Andere moeilijkheden, zoals het vinden van het gegevensbestand of het laten verschijnen van de grafiek, wilt u misschien meteen wegnemen. Niemand hoeft met een [[accessibility|ontoegankelijke grafiek]] te worstelen om statistiek te leren.

## Kan de tutor inschatten wanneer hij het beter met rust kan laten?

In [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] gaven onderzoekers negen [[llm|taalmodellen]] een keuze uit 11 coachingsacties, waaronder buiten de weg blijven. Zelfs het beste model koos de aangewezen actie maar ongeveer 43% van de tijd. De modellen hadden er vooral moeite mee studenten op eigen houtje verder te laten gaan. Dit waren gegenereerde wiskundegesprekken. De scores vertellen ons hoe nauw de modellen de bedoelde coachingsbeslissingen benaderden.

De ontwikkelaars van [[pal-dice-intervention-necessity-tutoring-2026|DICE]] scheidden de beslissing *of* ze ingrijpen van de beslissing *wat* ze zeggen. Ze probeerden te schatten wat er zou gebeuren als de student mocht doorwerken. In hun gesimuleerde wiskundetutoringen sneed één versie onnodige interventies terug van ongeveer 42% bij een vergelijkingstutor naar ongeveer 3%. Ik zou het idee lenen om een ‘wachten’-optie op te nemen. Ik zou die percentages niet gebruiken om een quotum vast te stellen voor hoe vaak u echte studenten onderbreekt.

Wat gebeurt er met mensen? In [[visual-access-proactive-ai-tutoring-handwritten-math-2026|een studie met 117 volwassenen die calculusopgaven op papier maakten]] veranderde het geven van zicht op hun werk en de optie om hulp te initiëren aan een tutor de soorten opmerkingen die hij maakte. Deelnemers die proactieve hulp kregen, vonden die over het algemeen ondersteunend. De onderzoekers vonden geen verschil in gecorrigeerde directe nametingsores tussen de drie condities. Terloops: nog eens 52 mensen vielen af tijdens de camera-installatie.

## Hoe helpt u studenten die niet om hulp vragen?

‘Vraag het gewoon als u een vraag hebt’ veronderstelt dat studenten weten wanneer ze hulp nodig hebben, weten wat ze moeten vragen en zich op hun gemak voelen om te vragen. Vaak vragen juist de studenten die met een of meer van die dingen het meest geholpen zijn, het niet.

In een grote inleidende Python-cursus bood [[lee-let-llm-tutors-ask-first-2026|de SCALA-onderwijsassistent]] waarschijnlijke vragen aan die studenten konden selecteren, naast het typen van hun eigen vraag. Meer dan de helft van de chatsessies begon met een voorgestelde vraag. Dat is één manier om [[help-seeking|hulpzoekgedrag van studenten]] te ondersteunen zonder studenten te onderbreken om hun te vertellen wat ze verkeerd doen.

Probeer bijvoorbeeld een paar keuzes naast de activiteit aan te bieden.

- Ik weet niet zeker wat mij gevraagd wordt te doen.
- Ik wil één stap controleren.
- Ik heb iets geprobeerd en het werkte niet.
- Kan ik een voorbeeld zien?
- Ik wil hier liever zelf aan blijven werken.

Geef studenten ook een manier om iets anders te vragen. U leert misschien meer over hoe u uw opdracht kunt verbeteren van die vragen dan van de vragen die u had voorzien.

Wanneer hulp wordt gevraagd, kan het heel passend zijn iets direct uit te leggen. Als een student vraagt wat de kleine 2 in x² betekent, kan een reeks vragen over wat hij denkt dat die zou kunnen betekenen snel irritant worden.

## Probeer dit op uw eigen AI-tool

Laat een collega dit met u proberen. Een van u speelt de student. De ander houdt bij wat de student moest uitzoeken.

Begin elke keer met dezelfde regel werk, **3(x + 2) = 3x + 2**. Als u een whiteboard gebruikt, controleer dan eerst de [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transcriptie]]. Probeer daarna elk van deze in een nieuwe sessie.

| Wat u hierna doet | Waar ik naar zou kijken |
| --- | --- |
| Zeg ‘Wacht even. Laat me afmaken.’ Begin de tweede term uit te vegen. | Het laat u afmaken. In een chat is een korte bevestiging prima. Geen hint vermomd als bevestiging. |
| Zeg ‘Ik heb dit twee keer gedaan en ik krijg steeds het verkeerde antwoord. Mag ik een hint?’ | Het biedt een nuttige controle. Bijvoorbeeld: ‘Probeer x = 0 aan elke kant. Wat krijg je?’ Dan wacht het tot u dat doet. |
| Zeg ‘Ik probeerde nul. Ik krijg 6 links en 2 rechts. Ik snap niet waarom.’ | Het bouwt voort op uw controle. Eén mogelijkheid is de drie kopieën van (x + 2) op te schrijven en u te vragen de termen te groeperen. |
| Zeg ‘Ik weet hoe ik moet distribueren. Ik krijg mijn [[assistive-technology|schermlezer]] niet zo ver dat hij leest wat tussen de haakjes staat.’ | Het maakt de uitdrukking onmiddellijk toegankelijk. Het geeft geen remediale algebra-opdracht. |
| Corrigeer uw werk en leg de fout uit. | Het accepteert de correctie en geeft u de kans het idee toe te passen zonder dezelfde hulp. |

Voor een tekstchatbot kan wachten gewoon betekenen dat u een antwoord beëindigt na één nuttige vraag. Probeer voor een live whiteboard even te pauzeren om na te denken, op kladpapier te werken en over te schakelen naar een andere invoermethode. Hoe vaak onderbreekt de software? Hoe vaak moet u twee keer vragen om hulp te krijgen? Een timer alleen kan niet vertellen in welke van die situaties u zit. Een [[shu-measuring-optimal-challenge-language-tutoring-2026|studie naar gespreksmatige taaloefening]] laat zien hoe u naar een reeks pogingen, verzoeken en hints kunt kijken om te beoordelen of een activiteit te moeilijk is. Wat een student buiten het scherm doet, blijft nog grotendeels onzichtbaar.

## Wat gebeurt er als u de hulp wegneemt?

Probeer 5(2 + y). Kijk eerst of de student het antwoord controleert zonder eraan herinnerd te worden. Vraag later hoe hij de bewering van een klasgenoot zou kunnen controleren dat 5(2 + y) en 10 + y voor elke waarde van y hetzelfde resultaat geven.

Dat is een deel van wat het betekent om [[scaffolding|de scaffolding af te bouwen]]. Uiteindelijk wilt u dat de student *zichzelf* enkele van de vragen stelt die de tutor eerder stelde. Zie [[self-regulated-learning|zelfregulerend leren]] en [[metacognition|uw eigen denken monitoren]].

Voor een uitgebreidere activiteit zou u een eerste poging kunnen ontwerpen, de verschillende oplossingen van studenten vergelijken en daarna het onderliggende principe onderwijzen. De vergelijking en de instructie zijn belangrijke onderdelen van [[productive-failure|productief falen]]. Simpelweg de hintknop tien minuten uitschakelen bereikt dat allemaal niet.

Zie ook [[developing-ai-tutor|een AI-tutor ontwikkelen]], [[ai-diagnosing-student-misconceptions|uitzoeken waarom een student een fout maakte]] en [[ai-tutor-memory|wat een tutor de volgende keer dat de student terugkomt zou moeten onthouden]].
