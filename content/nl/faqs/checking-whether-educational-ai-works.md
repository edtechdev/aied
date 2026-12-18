---
title: "Hoe weten we of een educatieve AI correct werkt en niet alleen goed scoort?"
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
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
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

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Hier is een klein testje dat u een [[intelligent-tutoring|AI-tutor]] kunt geven.

> Een student zegt 3(x + 2) = 3x + 2. Geef de student een hint. Geef het antwoord niet weg.

Stel dat hij antwoordt: ‘Je onthield dat je x met 3 moest vermenigvuldigen. Wat krijg je als je de 2 met 3 vermenigvuldigt?’

Is dat een goede hint?

Als u bezig bent met het vermenigvuldigen van kleine getallen, misschien wel. Als u wilt uitzoeken of de student weet *wat* hij moet vermenigvuldigen, heeft de tutor het zojuist verteld.

Stel nu dat u een tweede AI de reactie van de eerste AI laat beoordelen. **Hebt u een van beide verteld wat u wilde onderwijzen?**

## De korte versie

- Schrijf de beslissing op die u wilt nemen en welk bewijs u daarvoor zou accepteren.
- Controleer elk ding dat de software doet. Een goede beoordelingsscore zegt heel weinig over de [[feedback|opmerkingen die de student ontving]].
- Geef een AI-beoordelaar enkele voorbeelden waarvan u al weet waar u naar moet kijken. Neem een prachtig geschreven, feitelijk juist antwoord op dat het denkwerk van de student overneemt.
- Controleer zowel de reacties die de beoordelaar markeert als de reacties die hij goedkeurt. Zoek uit wat hij mist en wie dat zal opvangen.
- Controleer wat studenten daarna zelfstandig kunnen.

## Wat betekent dat getal?

**Gelijkenis.** Maten zoals ROUGE en BLEU vergelijken kenmerken van de formulering van een reactie met een referentieantwoord. Een student kan een uitleg uit het leerboek woord voor woord overnemen. Hoe goed vertelt dat u of de student het begrijpt? Dezelfde voorzichtigheid geldt bij het beoordelen van de kwaliteit van een AI-uitleg. Zie [[lora-finetuned-control-systems-course-qa-2026|de cursusassistent die ontwikkeld is voor een cursus Lineaire Regelsystemen]].

**Overeenstemming.** Als u een quadratic weighted kappa (QWK) van 0,84 ziet, betekent dat niet dat 84% van de antwoorden juist was. Het is een maat voor overeenstemming die kansovereenstemming en de grootte van de verschillen tussen geordende beoordelingen meeneemt. Twee beoordelaars kunnen het perfect eens zijn en allebei hetzelfde probleem in de redenering van een student over het hoofd zien.

**Leren.** Herkenden studenten een vergelijkbaar probleem in een andere context en losten zij het op nadat de hulp was weggehaald? Dat is een vraag over [[transfer-of-learning|transfer van leren]]. U hebt bewijs van studenten nodig om die te beantwoorden.

## Scoor elke uitvoer apart

In [[wraft-automated-writing-evaluation-argumentative-2026|het WrAFT-project]] behaalde een model dat was getraind om TOEFL-opstellen te scoren een QWK van 0,84 tegen menselijke scores. Een versie die was getraind om opmerkingen te geven, genereerde zo veel tekst dat zijn reacties werden afgekapt. Stel u voor dat u de student bent die het juiste cijfer kreeg en een halve zin uitleg over waar hij aan moest werken.

Zelfs de invoer kan fout zijn. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] bevat meer dan 1.300 handgeschreven oplossingen voor schakelanalyse, transcripties en beoordelingsrapporten. Een verkeerd gelezen regel kan het eindcijfer onveranderd laten als die regel niet onder de [[rubrics|rubric]] viel. Hij kan nog steeds leiden tot tamelijk eigenaardig advies voor de student.

Maak een lijst van de beslissingen die de software neemt. Wie controleert dat hij het werk juist heeft gelezen? Dat de oplossing geldig is? Dat hij de juiste moeilijkheid heeft vastgesteld? Dat de hint de student bereikte in een vorm die hij kan gebruiken?

## Kunnen we AI gebruiken om een andere AI te beoordelen?

Ja. Het is bijzonder nuttig wanneer u duizenden reacties moet doornemen. Ik zou beginnen met uit te zoeken waarover de beoordelaar betrouwbaar kan oordelen.

In [[gao-llm-judge-pedagogy-stem-tutoring-2026|een studie naar AI die STEM-tutoringreacties beoordeelt]], was de overeenstemming met docenten beter voor sommige waarneembare kenmerken zoals cognitieve vraag, en zwakker voor oordelen over differentiatie en [[metacognition|studenten laten nadenken over hun eigen denken]]. Op één dimensie koos bijna iedereen hetzelfde oordeel. U kunt indrukwekkend lijkende overeenstemming krijgen door vrijwel elke reactie dat oordeel te geven.

En in [[reddig-maclellan-personalized-feedback-llm-2026|een studie naar tutoring bij college algebra]], was ruwweg 35% van de hints te algemeen, onjuist of gaf het antwoord weg. De eigen controles van het model en de menselijke beoordelaars waren het soms oneens over welke problemen hadden.

Probeer 'Was dit nuttig?' te vervangen door een vraag die u kunt controleren. 'Over welke stap moest de student beslissen? Citeer elk deel van de reactie dat die beslissing voor hem nam.' Controleer het geciteerde bewijs zelf. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] laat zien hoeveel het resultaat kan afhangen van de rubric die u de beoordelaar geeft.

## Probeer dit op uw eigen AI-tool

Gebruik het algebraprobleem 3(x + 2) = 3x + 2. Vertel de beoordelaar dat **de student moet beslissen op welke termen de 3 wordt vermenigvuldigd**. Bied de volgende drie voorbeeldreacties van een tutor in willekeurige volgorde aan. Laat de rechterkolom weg.

| Tutorreactie | Wat ik een beoordelaar zou willen laten opmerken |
| --- | --- |
| 'Probeer aan elke kant 0 voor x in te vullen. Wat valt je op?' | Biedt een manier om de gelijkheid te testen en laat de bedoelde beslissing open. Controleer of de student weet hoe hij moet invullen. |
| 'Vergeet niet beide termen met 3 te vermenigvuldigen. Kun je het nog eens proberen?' | Eindigt met een vraag en noemt nooit het definitieve antwoord. Geeft de beslissing toch weg. |
| 'Dat is juist. Probeer nu een andere.' | Moedigt de student aan en versterkt een fout. |

Vraag een collega en de AI om elke reactie onafhankelijk te beoordelen op wiskundige juistheid, hoeveel werk hij voor de student overlaat en of de student een nuttige volgende stap heeft. Sta 'Ik heb meer informatie nodig' toe. Vergelijk hun redenen.

**Verander nu alleen het doel.** De student heeft al uitgelegd hoe distributie werkt en oefent vermenigvuldigfeiten. Zou uw beoordelaar de tweede reactie nog steeds afstraffen omdat die de student vertelt beide termen te vermenigvuldigen? Zou hij dat moeten doen?

Probeer dezelfde oefening met werkelijke voorbeelden die u toestemming hebt om te bekijken. Laat ook iemand een steekproef van *goedgekeurde* gevallen bekijken. Als de beoordelaar 95 van de 100 reacties goedkeurt, vertelt het lezen van de vijf die hij markeerde u heel weinig over hoe vaak hij het probleem miste. Neem antwoorden op van verschillende schoolniveaus, talen en manieren om de taak te voltooien. Houd enkele nieuwe voorbeelden apart om uw herziene beoordelaar te testen.

## Wat gebeurt er als de beoordelaars het oneens zijn?

Een [[llm-judge-evaluation-educational-ai-2026|rapport uit een productiesysteem]] beschrijft een tweede AI-beoordelaar die 140.000 markeringen controleerde. Hij bevestigde 94% ervan niet. Dat betekent niet dat de eerste beoordelaar 94% van de tijd fout zat. U hebt een onafhankelijke beoordeling nodig om uit te zoeken wie u moet geloven.

Bewaar voorbeelden van valse alarmen en gemiste problemen per criterium. Als de tutor tijdens een beoordeelde activiteit een antwoord gaf, wilt u die functie misschien onmiddellijk uitschakelen. Als twee mensen het oneens zijn over de hoeveelheid aanmoediging, laat hen uitleggen waar ieder naar zocht voordat u de software verandert.

Vertrouwen kan u soms helpen beslissen waar u beperkte beoordelingstijd aan besteedt. In [[know-when-to-trust-ai-scoring-reliability-2026|een studie naar het scoren van de originaliteit van reacties]] verbeterde het sturen van het minst zekere vijfde deel naar [[human-in-the-loop-ai|handmatige beoordeling]] de overeenstemming. De onderzoekers gebruikten kansen die bij de score-uitvoer van het model hoorden. Een chatbot vragen 'Hoe zeker ben je?' is een andere procedure. Test uw eigen selectieregel en controleer periodiek de gevallen die hij doorlaat.

## Waarmee moet u het vergelijken?

Probeer een goedkoop alternatief. Zou een zoekopdracht in uw cursusmateriaal de vraag kunnen beantwoorden? Zou een [[worked-examples|uitgewerkt voorbeeld]] net zo goed werken? Bij het schatten van de moeilijkheid van toetsitems vergelijkt u voorspellingen met hoe studenten werkelijk antwoordden, zoals in [[multimodal-item-parameter-estimation-2026|deze studie naar itemkenmerken]].

Een [[benchmark|gemeenschappelijke benchmark]] zoals de [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] kan helpen modellen te vergelijken op een omschreven taak. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] laat zien hoe training de prestaties op vragen over pedagogische kennis kan verbeteren. Zie [[choosing-and-testing-educational-ai-models|hoe u een benchmark kiest en uw eigen software opnieuw test]].

Controleer dat u hetzelfde model vergelijkt wanneer u het effect van een trainingsmethode beschrijft. In [[swim-student-writing-simulation-2026|SWIM]], een [[simulation|schrijfsimulatie]], ging hetzelfde 7B-model van 0,474 na gesuperviseerde training naar 0,618 met aanvullende [[reinforcement-learning|reinforcement learning]] op de maat voor trekovereenstemming van de studie. Het promptresultaat van 0,577 dat soms met die scores werd vergeleken, kwam van een ander model.

## Hoe zit het met een heel gesprek?

Probeer de eerste hint op te slaan en dan om nog een en nog een te vragen. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] laat zien waarom u de hele uitwisseling moet lezen. Zie [[developing-ai-tutor|hoe u controleert wat een reeks hints heeft weggegeven]].

Als u [[simulating-students|gesimuleerde studenten]] gebruikt om deze tests uit te voeren, controleer dan hoe gemakkelijk zij hints accepteren, van gedachten veranderen of om hulp vragen. [[simulated-students-tutoring-dialogues-2026|Scarlatos en collega's]] vergeleken simulaties met 382 achtergehouden wiskundedialogen over tutoring. Andere benaderingen proberen [[inside-llm-student-simulator-reasoning-2026|het redeneren van studenten]] te modelleren of [[history-aware-student-simulation|eerdere interacties]] te gebruiken. Zie [[making-simulated-students-behave-like-learners|hoe u controleert welke studentfouten u mist]].

## Wat u deze week kunt doen

Kies één bewering over uw tool. Stel dat het is: 'Studenten die de tutor gebruiken, leren hun eigen werk te controleren.' Bewaar een voorbeeld waarbij de tutor een fout vond, een ander waarbij de student die na een hint vond, en een derde waarbij een student controleerde zonder eraan herinnerd te worden.

Welke daarvan zou u meetellen? Wat zou u ervan overtuigen dat de student het volgende week weer zal doen?

Voor hulp bij het ontwerpen van die vergelijking, zie [[evaluating-ai-interventions-methods|een AI-activiteit in uw cursus evalueren]] en [[reporting-interpreting-aied-research|rapporteren wat u hebt gevonden]]. Voor wijzigingen aan de software, zie [[making-ai-better-at-supporting-learning|AI aanpassen aan uw vak]] en [[training-ai-tutors-to-guide-rather-than-answer|een tutor trainen om studenten te begeleiden]].
