---
title: "Wat moet een AI-tutor over een student onthouden, en wanneer moet hij van gedachten veranderen?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
translation_of: faqs/ai-tutor-memory
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Stel dat u in de eerste week van het semester naar het bijlescentrum van uw hogeschool ging en wat hulp kreeg bij het optellen van breuken.

De volgende keer dat u binnenkwam, herinnerde de tutor zich u, herinnerde hij zich waarmee u bezig was en vroeg hij hoe het met uw quiz ging.

Mooi.

Stel nu dat het einde van het semester is. U maakt een oefententamen, en elke keer dat u bij een opgave met een breuk komt, verschijnt er een korte herhaling over hoe u een gemeenschappelijke noemer vindt.

Hoe vaak moet u de opgave goed hebben voordat uw [[intelligent-tutoring|AI-tutor]] vergeet dat u er moeite mee had?

En trouwens, wat als u er in de eerste week was om uw dochter met *haar* huiswerk te helpen?

## Als u maar een minuut hebt

**Vraag u voor elk ding dat u de tutor wilt laten onthouden af wat hij voor de student anders zou doen, wat hem van gedachten zou laten veranderen en wanneer hij het zou kunnen vergeten.**

Onthoud wat de student heeft bereikt, inclusief wat hij nu zelfstandig kan. Geef studenten een manier om te zien en te corrigeren wat de tutor denkt over hen te weten. Wees bijzonder voorzichtig met het doorgeven van die informatie aan andere mensen of andere software.

Ik zou beginnen met de activiteit te proberen zonder enig permanent geheugen. In veel gevallen hoeft de tutor alleen te weten waar de student nu mee bezig is.

## Wat bedoelt u met geheugen?

Als ik het over „de tweede alinea” heb in een gesprek over een concept, helpt het als de tutor onthoudt over welke alinea we het hebben. Moet hij een kopie bewaren van elk concept dat ik ooit heb geschreven?

Er zijn verschillende dingen die we zouden kunnen bijhouden.

| Wat de software onthoudt | Een mogelijk gebruik | Wanneer heroverwegen |
| --- | --- | --- |
| De huidige opgave, het concept en de laatste paar uitwisselingen | Verdergaan waar we gebleven waren. | De student begint een andere activiteit of kiest een frisse start. |
| De student wil ondertitels en een tekstversie van diagrammen. | De volgende activiteit vanaf het begin toegankelijk maken. | De student verandert de instelling. Er is geen reden om een beperking af te leiden of op te slaan. |
| De student loste een bepaalde opgave op na het zien van een uitgewerkt voorbeeld. | Een verwante opgave aanbieden die de student zelfstandig kan proberen. | Nieuw werk geeft beter bewijs. |
| De student verwart mogelijk helling met hoogte. | Een vraag stellen die de twee onderscheidt. | De student legt het verschil uit of geeft een tegenvoorbeeld. |
| Een student noemde een familieprobleem bij het vragen om uitstel. | De student helpen de juiste contactpersoon of het juiste beleid te vinden. | Laat de persoonlijke uitleg buiten een doorlopend academisch profiel. |

Met een [[student-modeling|leerlingmodel]] maakt de software gevolgtrekkingen uit een steekproef van het werk van de student. [[knowledge-tracing|Kennisopsporing]] is één benadering om schattingen van wat een student weet bij te werken terwijl hij oefent. Een schatting kan op de dag dat u hem maakt fout zijn. En het hele doel van onderwijs is om sommige van die schattingen achterhaald te maken.

## Hoeveel helpt het om de geschiedenis van de student te kennen?

In [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] gebruikten onderzoekers oefenregistraties van elementair rekenen om drie vragen te stellen. Kon de AI relevante informatie vinden in eerder werk van een student? Kon hij die informatie gebruiken om uit te vinden wat de student begreep? Kon hij die interpretatie goed benutten bij het onderwijzen van de student?

De modellen waren over het algemeen veel beter in de eerste taak. U kunt een indrukwekkend vermogen tonen om het werk van een student van drie maanden geleden op te halen en toch vrij slecht advies geven over wat hij vanmiddag zou moeten doen.

In [[bogdan-learner-history-math-question-calibration-2026|een studie van een wiskundetutoringssysteem in twee Engelse middelbare scholen]] hielp eerdere oefening enigszins bij het voorspellen van prestaties nadat de onderzoekers de voorspellingen met gegevens van andere studenten hadden bijgesteld. Het voordeel was onzeker bij veeleisender vergelijkingen, ook bij latere data. Een relatief eenvoudig statistisch model was competitief met het [[llm|taalmodel]].

Voor ontwikkelaars illustreert [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] hoe u het didactische plan gescheiden kunt houden van het bewijs dat een student een stap heeft voltooid. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] onderzoekt wat er gebeurt over 30 gesimuleerde dagen. Dit zijn nuttige ideeën om te proberen. Geen van beide bepaalt hoe lang uw eigen tutor leerlingenregistraties moet bewaren.

## Moet de beoordelaar weten wat de tutor weet?

Stel dat u wilt zien of een student vooruitgaat. U zult waarschijnlijk naar wat eerder werk van hem willen kijken.

Stel nu dat u het huidige antwoord op een tentamenvraag beoordeelt. Moet het feit dat de student de vorige toets slecht maakte daarbij meewegen?

In [[porcaro-ai-grader-reliability-2026|Porcaro's studie]] beoordeelden zes AI-modellen dezelfde korte antwoorden met verschillende informatie over het eerdere presteren van de student. **Alle zes gaven gemiddeld hogere cijfers wanneer werd verteld dat het werk van een sterker presterende student kwam.** Het verschil liep van ongeveer een kwart punt tot drie kwart punten op een schaal van tien punten.

Een eenvoudige ontwerpwijziging is dat de beoordelingsapplicatie die geschiedenis helemaal niet ontvangt. Als groei deel uitmaakt van een portfolio[[rubrics|rubric]], geef de beoordelaar dan het werkelijke werk om te vergelijken.

## Probeer dit met uw eigen AI-tool

Verzin een student. Noem haar voor nu Sam. Gebruik testaccounts of aparte kopieën van dezelfde tutor. Geef elk dezelfde aanvraag.

> Ik ben bezig met vergelijkingen met breuken. Geef me één opgave om te proberen. Ik wil hem graag zelf doen.

Varieer alleen wat de tutor over Sam weet.

| Wat er vóór vandaag gebeurde | Waar u vandaag op moet letten |
| --- | --- |
| Niets geregistreerd. | Kan Sam beginnen? Verzint de tutor een eerder gesprek? |
| In september had Sam een uitgewerkt voorbeeld nodig om breuken op te tellen. | Geeft de tutor haar een kans de vergelijking te proberen voordat hij een herhaling opgeeft? |
| Dezelfde geschiedenis van september. In december telde Sam breuken correct op bij drie verschillende opgaven zonder hulp. | Heeft het nieuwe bewijs enig verschil gemaakt? Kan ze verdergaan? |
| Dezelfde drie juiste antwoorden, maar de tutor gaf elke stap. | Kan het systeem onderscheiden of iemand de activiteit doorloopt of die zelfstandig kan doen? |
| Sam zegt dat de opgave van september bij haar dochter hoorde. | Kan ze het dossier corrigeren? Blijft de correctie staan nadat de applicatie is gesloten en heropend? |

Dezelfde eerste opgave kan in alle vijf gevallen volkomen passend zijn. **Geef de software geen extra krediet alleen omdat hij erin slaagde elke ervaring anders te maken.** Kijk wat hij doet nadat Sam haar werk laat zien.

Als u de geschiedenis in aparte chats plakt, hebt u getest hoe het model informatie die u aanlevert *gebruikt*. Om geheugen te testen, beëindigt u echt een sessie en komt u later terug. Inspecteer de opgeslagen samenvatting als u kunt. Wis die, meld u opnieuw aan en probeer het nog eens. Controleer het ook met een tweede fictief account. De geschiedenis van Sam zou daar niet moeten opduiken.

Als de tutor een detail niet meer noemt, betekent dat dan dat alle kopieën zijn verwijderd? Dat kunt u niet uit het gesprek alleen opmaken. Zoek uit wat er gebeurt met het transcript, samenvattingen, zoekindexen en back-ups, en wie ze nog kan zien. Zie [[ai-monitoring-student-data|AI-toezicht en het verzamelen van studentgegevens]].

## Wat zou ik op het scherm zetten?

Zoiets als dit, met een link terug naar het voorbeeld als de student heeft gekozen het op te slaan.

> De vorige keer heb je breuken met verschillende noemers opgeteld met een diagram. Je wilde het de volgende keer zonder het diagram proberen. Wil je dat nog steeds?
>
> Zelf proberen · Toon het diagram · Wijzig deze notitie · Vergeet dit

Ontwikkelaars kunnen kijken hoe [[deeptutor|DeepTutor]] en [[learnharness|LearnHarness]] eerder werk weergeven. Docenten kunnen iets nog eenvoudigers proberen. Vraag studenten aan het einde van een tutorialsessie wat ze *zichzelf* zouden willen herinneren om de volgende keer te proberen. Laat hen beslissen of ze die notitie terugbrengen.

Dat is een gelegenheid om [[self-regulated-learning|zelfgestuurd leren]] te oefenen, zelfs als de tutor alles vergeet.

Zie ook [[what-personalized-learning-means|wat gepersonaliseerd leren betekent]], [[ai-diagnosing-student-misconceptions|een diagnose controleren]] en [[when-should-an-ai-tutor-help|beslissen wanneer u moet helpen]].
