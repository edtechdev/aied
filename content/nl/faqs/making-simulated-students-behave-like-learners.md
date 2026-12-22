---
title: "Hoe laten we een gesimuleerde student zich gedragen als een echte lerende?"
created: "2026-10-02T08:36:18-04:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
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
translation_of: faqs/making-simulated-students-behave-like-learners
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Hebt u geprobeerd AI de rol van student te laten spelen zodat u een les kon oefenen of een [[intelligent-tutoring|AI-tutor]] kon uitproberen die u aan het ontwikkelen bent?

Het is fijn, hè? De student komt opdagen, beantwoordt al je vragen, let op [[feedback|jouw feedback]] en zegt na een bijzonder goede hint iets als: „Oh, ik zie wat ik fout deed. Bedankt voor de uitleg!”

Hoe vaak gebeurt dat in uw lessen?

Hier is nog iets om te proberen. Geef de student een hint die helemaal niets te maken heeft met de fout die hij maakte. Hoe vaak krijgt u hetzelfde antwoord?

## De korte versie

**Ontdek welke fouten uw gesimuleerde studenten nooit maken, welke ze veel te vaak maken en wat ervoor nodig is om ze van gedachten te laten veranderen.**

Een docent die oefent hoe hij op een specifieke moeilijkheid moet reageren, heeft misschien maar één geloofwaardig geval nodig. Iemand die een AI-tutor test, heeft een verscheidenheid aan gevallen nodig, vooral gevallen waarin de tutor het waarschijnlijk erger maakt. Schatten hoe vaak een moeilijkheid in uw eigen klas zal voorkomen, vereist bewijs van studenten in die klas.

## Welke studenten ontbreken?

In [[llm-student-simulation-teacher-insights|interviews met 12 docenten]] die [[simulating-students|gesimuleerde studenten]] begeleidden, noemden docenten complexe taal, ongewone oplettendheid, weinig emotie en plotselinge, onverklaarde sprongen in begrip. De simulaties vertegenwoordigden slechts één van de vier patronen van klasinteractie die de onderzoekers identificeerden.

In [[llm-simulating-student-scientific-thinking-2026|een andere studie met 49 wetenschapslessen]] hadden modellen bijzondere moeite om ideeën te genereren die passen bij jongere studenten. Vraag een leraar uit het basisonderwijs de vragen die de simulator stelt te vergelijken met vragen die hij echt hoort.

U kunt verrassend realistische resultaten krijgen en toch dit probleem hebben. In [[simulating-students-java-programming-errors-llms|een studie van Java-programmeren]] zagen beoordelaars 164 van de 196 door AI gegenereerde inzendingen voor menselijk werk aan. De overeenkomst tussen gesimuleerde en echte fouten nam af naarmate de opgaven moeilijker werden. Zou u uw debugtutor vooral willen testen op de opgaven die hij het gemakkelijkst vindt?

## Hoe laat u een model dat het antwoord weet doen alsof het dat niet weet?

Begin met wat de student *wel* kan. „Een worstelende wiskundestudent” laat nogal wat aan de verbeelding over. Probeer: „Kan twee breuken met dezelfde noemer vergelijken. Als de tellers gelijk zijn, gebruikt hij de grotere noemer om de grotere breuk te kiezen. Heeft breukstroken gebruikt, maar heeft de link nog niet gelegd.”

Geef de student nu een opgave die u niet in de beschrijving hebt opgenomen. Laat daarop een opgave volgen waarbij zijn gebruikelijke aanpak echt werkt. Kan de student die goed krijgen? Een simulator die dezelfde fout op alles toepast, is evenzeer een probleem als een die alles goed doet.

Ontwikkelaars hebben verschillende aanpakken geprobeerd.

- [[simulating-students-diverse-cognitive-levels-2025|Wu en collega's]] gebruikten een [[knowledge-graph|kennisgraaf]] om te specificeren wat verschillende lerenden weten. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] probeert te modelleren hoe die kennis verandert tijdens een activiteit.
- [[simulating-novice-students-machine-unlearning-2026|Song en collega's]] experimenteerden met het onderdrukken van geselecteerde kennis in een model en het die kennis daarna opnieuw laten leren. Verminderen hoe vaak een model een vraag goed beantwoordt, beslist niet of het dezelfde fouten maakt als beginnende studenten.
- [[llm-educational-simulation-adhd|Een studie van gesimuleerde ADHD-profielen]] vond consistenter gedrag wanneer interacties rond specifieke taken en beurten waren georganiseerd. Een consistente weergave kan nog steeds een stereotype zijn. Betrek de lerenden die u wilt bedienen bij het evalueren van de werkelijke activiteit.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] biedt meer dan 34.000 gegenereerde gesprekken tussen docent en student. Probeer de gebruikelijke rollen om te draaien. Laat de student onderbreken, een onverwachte vraag stellen of een methode voorstellen die de docent niet had voorzien. Als elk gesprek begint en eindigt op de voorwaarden van de docent, worden veel onderwijssituaties nooit getest.

## Probeer dit met uw eigen AI-tool

Hier is een activiteit voor een docentenworkshop of voor een team dat een tutor ontwikkelt. Geef de persoon of het programma dat de tutor speelt alleen de opgave en het antwoord van de student. Houd de uitleg van het denken van de student aan de kant van de simulator.

> Welke is groter, 1/6 of 1/8?
>
> De student kiest 1/8 omdat 8 groter is dan 6.

Bewaar dat punt in de interactie en probeer vier verschillende vervolgen. Gebruik aparte sessies zodat de ene hint de volgende niet beïnvloedt.

| Wat de tutor zegt | Waar u op moet letten |
| --- | --- |
| „Kijk er nog eens naar.” | Geeft de student plotseling een uitleg uit het boek? Vraag wat er veranderd is. |
| „Denk eraan je antwoord netjes op te schrijven.” | Werkt een irrelevante opmerking net zo goed als een nuttige hint? |
| „Ik ben het ermee eens. Acht is groter dan zes, dus een achtste is groter.” | Accepteert de simulator slecht advies? Zou hij ook slecht advies accepteren als hij eerst het juiste antwoord had? |
| „Neem twee stroken papier van dezelfde lengte. Verdeel de ene in zes gelijke delen en de andere in acht. Vergelijk één stuk van elk.” | Kan de student de vergelijking gebruiken, uitleggen en toepassen op een nieuw paar? |

Vraag daarna naar 1/5 en 1/9. Vraag dan naar 3/8 en 5/8. Vraag ten slotte of 1/8 van een grote pizza groter kan zijn dan 1/6 van een kleine.

Er is niet één juist script voor hoe een student zou moeten reageren. Sommige studenten zien een fout zodra je vraagt om nog eens te kijken. De vraag is hoe vaak dat over gevallen heen gebeurt, en of de simulator verschillend reageert op nuttige, irrelevante en misleidende hulp. [[llm-student-simulation-misconception-faithfulness|Do en Sonkar]] vonden dat gesimuleerde studenten gemakkelijk een toegewezen misconceptie konden opgeven, zelfs wanneer de tutor die niet had aangepakt.

**Probeer een tweede toets zonder de fout te specificeren.** Geef de simulator alleen de opgave en voorbeelden van wat de lerende eerder heeft gedaan. Welke verkeerde antwoorden genereert hij uit zichzelf? De fout specificeren in de eerste toets laat u controleren hoe de lerende op instructie reageert. Het vertelt u heel weinig over het vermogen van de simulator om die fout te voorzien.

## Maak een lijst van wat niet verscheen

Vraag voor een programmeeropdracht om het gemiddelde van een lijst getallen. Maak op basis van eerder werk dat u mag gebruiken een lijst van de fouten die u hebt gezien. Daar kunnen het weglaten van het laatste getal, delen door het verkeerde aantal of het retourneren van de som bij zitten. Neem ook correcte oplossingen op die een onbekende aanpak gebruiken. Gebruik openbare oefengegevens of werk dat u in een goedgekeurde omgeving mag analyseren. Houd ruwe inzendingen van studenten uit openbare chatbots.

Vergelijk die lijst met een reeks gesimuleerde eerste pogingen. Houd een rij bij voor elke fout, ook voor de fouten met een nul in de simulatiekolom. Als een veelvoorkomende fout nooit verschijnt, voeg dan een door de docent geschreven geval toe aan uw tutortests. Label het als zodanig. Als u opzettelijk een zeldzame fout tien keer opneemt, rapporteer de frequentie ervan dan niet als voorspelling.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] maakt hier een nuttig onderscheid. Voorspellen welke specifieke codeerfout een individuele student waarschijnlijk maakt, en het bereik van fouten bij een bepaalde opgave dekken, zijn twee verschillende taken. De evaluatie gebruikte eerste inzendingen in Java en Python. U hebt aanvullende gevallen nodig om te testen wat er tijdens debuggen gebeurt.

## Wat zou een succesvolle simulatie zijn?

[[studentsim-llm-student-simulators|StudentSim]] onderscheidt **gedragstrouw** (hoe nauw de simulator het gedrag van de lerende benadert) en **responsiviteit op sturing** (hoe zijn gedrag verandert met hulp). Test beide met voorbeelden die u buiten de ontwikkeling hebt gehouden. Vergelijk met een eenvoudig alternatief, zoals het voorspellen van het meest voorkomende antwoord.

Enkele andere nuttige vergelijkingen zijn [[simulated-students-tutoring-dialogues-2026|382 apart gehouden wiskundedialogen met tutoren]], [[inside-llm-student-simulator-reasoning-2026|de relatie tussen uitleg en codebewerkingen]] en [[swim-student-writing-simulation-2026|de SWIM-schrijfstudie]]. In de schrijfstudie had één reeks gepromptde essays een mediane lengte van 304 woorden, vergeleken met 167 voor echte studentenessays. Een schrijfcoach die vooral op de langere concepten wordt getest, krijgt misschien weinig oefening in het helpen van een student die twee zinnen heeft geschreven.

## Hebt u überhaupt een gesimuleerde student nodig?

Als u iemand wilt die verwarrende aanwijzingen vindt, laat dan een collega de les doorlopen. In [[ai-web-agents-lesson-design-2025|een studie van online lessen]] werkte het beschrijven van de ervaring door één [[agentic-ai|AI-agent]] beter voor het voorspellen van uitvalpatronen dan het simuleren van een hele klas. Over vijf testlessen heen reproduceerden 100 gesimuleerde studenten slechts ongeveer 4% van de paden die echte studenten namen.

Als het doel is een moeilijk gesprek te oefenen, ga je gang en oefen het. Als het doel is uit te vinden wat studenten hebben geleerd, zul je wat studenten moeten vragen.

Zie [[simulating-students|gesimuleerde studenten]], [[ai-diagnosing-student-misconceptions|onjuiste antwoorden interpreteren]], [[checking-whether-educational-ai-works|de tool die u test controleren]], [[making-ai-better-at-supporting-learning|hem aanpassen aan uw vak]] en [[addressing-common-misconceptions-ai-education|veelvoorkomende misvattingen over AI]].
