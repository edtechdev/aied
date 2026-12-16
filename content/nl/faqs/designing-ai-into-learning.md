---
title: "Hoe moet AI worden ingebed in de leerervaring?"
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
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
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

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

De modulebeschrijving heeft een regel die ‘AI-activiteit’ zegt en niemand kan vertellen wat die vervangt. Of een docent heeft gevraagd een [[conversational-ai|chatbot]] toe te voegen aan een cursus die al werkt, en uw taak is hem te plaatsen zonder het deel te breken dat de cursus liet werken.

Begin bij het leerdoel en bij de activiteit die het oplevert. Hetzelfde model kan een scaffold zijn, een [[socratic-method|socratische]] gesprekspartner, een lezer van conceptteksten, een [[simulation|simulatie]] of een antwoordmachine, en welke u krijgt hangt af van het ontwerp in plaats van het model. Benoem de modus die u bouwt, zet de poging van de leerling vóór er hulp verschijnt, en houd minstens één route door de cursus die zonder de tool loopt.

## De korte versie

**1.** Schrijf de zin over wat leerlingen daarna zonder de tool kunnen, en toets elke AI-functie eraan.

**2.** Structureer de interactie: leerling probeert, AI ondersteunt, leerling evalueert of herziet, leerling laat zien.

**3.** Benoem de modus op de ICAP-ladder. Omzeilen en scaffolding kunnen dezelfde tool zijn op verschillende treden.

**4.** Plaats de AI waar de cursusvolgorde al een specifieke activiteit bedoelt, niet aan het eind als bonus.

**5.** Onthoud de tool terwijl een bekwaamheid zich vormt, en herstel hem daarna op een controlepunt dat de student niet kan faken.

## Bepaal wat de leerling zonder de tool doet

Het [[pedagogy|Pedagogieën en onderwijsstrategieën]]-concept van de kennisbank levert de toets: behoudt de configuratie de activiteit die het bedoelde leren oplevert? Beantwoord dat op papier, voordat iemand een functie kiest.

[[finkelstein-principled-ai-education-2025|The Principled AI Education Framework]] formuleert de algemene regel: technologie moet de menselijke vermogens die het onderwijs wil ontwikkelen aanvullen in plaats van verdringen. Als toets voor een module geschreven, betekent dat: benoem de bekwaamheid, benoem de activiteit die haar opbouwt, en vraag of de AI binnen die activiteit zit of ernaast.

Pas het per taak toe in plaats van één keer per tool. In vier cases rond docenten kwamen automatisering en augmentatie samen voor: vervanging bleef binnen afgebakende analytische deeltaken, en augmentatie kwam naar voren in wat de docent met de uitvoer deed. Daarom kan dezelfde tool de ene stap automatiseren en de andere augmenteren ([[horvers-hybrid-intelligence-automation-augmentation-2026|Horvers et al. (2026)]]).

## Zet de poging vóór de hulp

Het standaardpatroon dat een echte klas overleeft: **leerling probeert, AI ondersteunt, leerling evalueert of herziet, leerling laat begrip zien.**

In de praktijk betekent dat vragen om een eerste voorspelling of oplossing voordat er enige hulp verschijnt, en de voorkeur geven aan vragen, hints, voorbeelden, tegenargumenten en [[feedback]] boven onmiddellijke voltooiing. Behoud [[productive-failure|productief falen]] waar het het leren dient. Eis verificatie van ingrijpende beweringen, bouw uitleg en [[learning-by-teaching|terugonderwijzen]] in, en bouw de ondersteuning af naarmate de bekwaamheid groeit. Houd wat AI-vrij werk zodat leerlingen kunnen kalibreren wat ze alleen kunnen.

De synthese [[reducing-ai-misuse|Reducing AI Misuse]] beveelt dezelfde vorm aan: eerst denken, dan AI, dan reflecteren, met bewuste evaluatiecontrolepunten.

## Ontwerp voor de vraag die de student stelt

Een tutor die antwoordt is nog geen tutor die wordt gevraagd. In 112 spontane vragen van 18 bachelorstudenten die met een LLM-tutor aan thermodynamica werkten, waren de vragen die de diepste dialoog begeleidden monitoringsbewegingen, controles van het eigen begrip midden in een oplossing, die 11 van de 13 reacties op het hoogste opnameniveau uitmaakten, terwijl retrospectieve evaluatievragen zeldzaam waren (7 van 112) en dat niveau nooit bereikten ([[kim-student-questioning-physics-tutoring-2026|Kim & Jho, 2026]]). Daaruit volgen twee ontwerplessen. De meest voorkomende vraag ging over de voorwaarden van het probleem en niet over de uitvoering ervan (32,1%), dus een taak die studenten aannames laat vastleggen geeft monitoring ergens om te gebeuren. En omdat 318 van de 648 gelogde interacties helemaal geen studentenvraag bevatten, waarbij drie studenten 58% van de probleemgerelateerde vragen produceerden, bereikt alleen al het toestaan van navraag de al betrokken minderheid: de tutor moet erom vragen, op een beslismoment voor het oplossingstraject of na een onjuiste poging.

## Benoem de modus waarvoor u ontwerpt

[[thermomix-genai-education-analogy-2026|De keukenmachine-analogie van Rummel, Nachtigall en Panadero]] herkadert de vraag van of leerlingen [[generative-ai|generatieve AI]] gebruiken naar hoe dat gebruik vormt wat ze worden. Toegepast op [[icap-framework|ICAP]] en [[samr-model|SAMR]] levert dat een ladder op. Een opdracht volledig uitbesteden zonder herziening of [[critical-thinking|kritische betrokkenheid]] is passieve substitutie, en het risico is [[cognitive-offloading|vaardigheidsverlies en overmatige afhankelijkheid]]. [[prompt-engineering|Prompts verfijnen]] en outputs kruiscontroleren vergt [[prior-knowledge|voorkennis]] en [[self-regulated-learning|zelfregulatie]], wat actief of augmentatie is. AI gebruiken om te brainstormen, een opzet te maken en origineel werk te evalueren is constructief of modificatie. AI als echte gesprekspartner voor co-constructie en adaptieve feedback is interactief of herdefinitie.

De implicatie is rechtstreeks. Dezelfde tool is een omzeiling op de ene trede en een [[scaffolding|scaffold]] op de volgende, dus het ontwerpdocument moet de bedoelde modus benoemen.

## Plaats het waar de volgorde een activiteit bedoelt

[[learning-paths-patterns-learning-design-2026|Divjak, Svetec en Horvat]] analyseerden de geplande volgorde van 29.064 onderwijs- en leeractiviteiten over 554 cursussen en vonden een zichtbare ontwerpgrammatica. Activiteiten van het verwervingstype zijn het meest voorkomende startpunt en het grootste afzonderlijke type, boven 20%. Het leertype volgt het bedoelde Bloom-niveau, waarbij verwerving daalt van ongeveer 50% op niveau 1 naar ongeveer 20% op niveau 6 en productie boven 20% stijgt op niveau 5 en 6. De sterkste overgang in de data is beoordeling naar discussie, met 0,332.

Twee lessen volgen voor AI-ontwerp. Zet de tool waar de volgorde een activiteitstype bedoelt. En omdat feedback clustert bij [[collaborative-learning|samenwerking]], [[group-work|groepswerk]] en de aanwezigheid van de [[teacher-role|docent]], zijn peer- en synchrone structuren de plek waar AI-ondersteuning moet aansluiten, niet waar ze moet vervangen.

## Ontwerp de klok, niet alleen de volgorde

[[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] behandelt tijd als een ontworpen steiger in plaats van als een eigenschap van de student: een cursus in eigen tempo heeft een wekelijkse toewijzing van ongeveer 100 minuten met een doel nabij 20 minuten per dag, tijdbewuste herinneringen, een voortgangsdashboard en een korte controle van 3 tot 12 vragen aan het eind van elke subparagraaf. De basislijn waarop dat ontwerp antwoordt, is schril: bijna 25 procent van meer dan 600 lerenden begon pas in de laatste week, en 95 procent van die groep zakte.

Lees het als een ontwerpopdracht, niet als een bewezen effect. Het artikel vergelijkt een latere cursus met een eerdere in plaats van een [[rct|gecontroleerde proef]] uit te voeren, dus de verbetering valt niet te scheiden van de verandering van cohort en vak, en herinneringen die sterk genoeg zijn om de studietiming te verschuiven, zijn ook een [[privacy]]-kwestie die u in de syllabus moet beantwoorden.

## Bepaal wat u onthoudt, en wanneer u het herstelt

[[refrain-amplify-genai-curriculum-2026|Het kader ‘eerst onthouden, dan versterken’ van Torres-Sahli en collega's]] tilt dit naar programmaniveau. Onthoud een generatieve tool terwijl een bekwaamheid zich vormt, en herstel hem zodra de student hem kan sturen, kan beoordelen wat hij teruggeeft en zich ervoor kan verantwoorden, met een moeilijk te faken controlepunt bij elke scharnier.

Apparaten worden gestuurd door een criterium van vorming tegenover [[cognitive-offloading|offloading]]: toegestaan waar ze betrokken werk ondersteunen, uitgesloten waar ze aandacht weglekken. Dat maakt offloadingbeslissingen tot een vraag van [[curriculum-design|curriculum]] en [[governance]], die vóór het ontwerp op cursusniveau komt in plaats van erna.

## Controleer of de afstemming echt is

[[mcinnes-salvaging-constructive-alignment-genai-2026|De discoursanalyse van McInnes en collega's]] van 14 stukken hogeronderwijsrichtlijnen waarschuwt dat op efficiëntie gericht advies, zoals generatieve AI gebruiken om uitkomsten, [[rubrics|rubrics]] en cursusopzetten te schrijven, [[assessment|afstemming]] oplevert die er afgestemd uitziet terwijl de constructieve helft wordt verwaarloosd. Uitkomsten, activiteiten en toetsen worden gegenereerd als losse items in plaats van onderling afhankelijke.

Hun remedie is herschikken. Onderwijsgevenden moeten constructieve afstemming goed genoeg begrijpen om AI-output te sturen, te ondervragen en te verwerpen voordat ze er enig deel van delegeren, omdat een plausibel oppervlak accepteren dezelfde evaluatiefout is waartegen docenten hun studenten waarschuwen. Waar AI wordt gebruikt, pleiten ze voor institutioneel afgebakende, [[rag|retrieval-augmented]] systemen die zijn geconfigureerd rond lokaal beleid en lokale kwaliteitsstandaarden in plaats van generieke, op het internet getrainde standaardinstellingen.

## Wat onderwijsontwerpers verkeerd doen

De AI toevoegen geldt als de interventie. Wat het leren verandert is de activiteit die de student uitvoert, en de AI is één onderdeel van de setting ervoor. Een goed geplaatste hint en een goed geplaatst antwoord kunnen op hetzelfde model draaien en tegenovergesteld leren opleveren.

De toestemming schrijven is het ontwerpwerk. Een toestemming legt vast wat is toegestaan. Ze legt niet de volgorde, de modus of het controlepunt vast, en die drie beslissen of de activiteit overleeft.

Efficiëntie is het doel van het herontwerp. Uitkomsten en rubrics met een model schrijven gaat snel, en de analyse van 14 documenten vond dat het resultaat er afgestemd kan uitzien terwijl de delen elkaar niet meer ondersteunen.

## Wat er op u afkomt

**‘De studenten gebruiken het toch, dus rondom AI ontwerpen is naïef.’** Ze zullen het doen, wat juist het argument is om de modus te specificeren en haar te onderwijzen. Een module die de modus benoemt, geeft een student iets om zich aan te houden.

**‘We hebben geen tijd om een hele cursus te herschikken.’** Herschik dan één module en één toets. De scharnier van eerst onthouden en dan versterken is één controlepunt, en de volgorde van eerst denken is drie instructies op een handout.

**‘Onze AI-functie heeft al [[guardrails|vangrails]].’** Vangrails beperken wat het model zegt. Ze beslissen niet of de leerling eerst een poging deed, of de ondersteuning afbouwt, of er een AI-vrij pad bestaat. Dat zijn ontwerpbeslissingen in uw cursus, geen instellingen in het product.

## Wat u deze week kunt doen

**1.** Schrijf de zin over prestatie zonder hulp voor de module en zet die boven de activiteitenlijst.

**2.** Markeer de bedoelde ICAP-modus naast elke AI-activiteit in de modulebeschrijving.

**3.** Verplaats één AI-activiteit zodat de leerling het probleem eerst probeert.

**4.** Kies één AI-vrij pad door de module en label het voor studenten.

**5.** Benoem één scharnier waar de tool wordt onthouden, en het controlepunt dat hem herstelt.

## Waar u verder kunt gaan

[[learning-design|Onderwijsontwerp]], [[active-learning|Actief leren]] en [[scaffolding]] bevatten het ontwerpvocabulaire. Voor de standaardinstellingen op interactieniveau die beslissen of een ontworpen activiteit het leren behoudt, zie [[reduce-ai-cheating|hoe kan ik AI-fraude in mijn cursus verminderen?]] en [[redesign-assessment-ai-era|hoe herontwerp ik toetsing zodat een cijfer nog iets verdedigbaars zegt over wat de student weet of kan?]]. [[designing-educational-ai-software|Wat zijn best practices en tips voor het ontwerpen van doeltreffende educatieve AI-software?]] behandelt hoe dezelfde principes de software zelf beperken, en [[developing-ai-tutor|wat zijn de beste praktijken voor het ontwikkelen van een effectieve AI-tutor?]] vertaalt ze naar de architectuur van een tutor.
