---
title: "Hoe kunnen we benchmarks gebruiken om AI-modellen voor het onderwijs te kiezen en te testen?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
contributors: [editor]
translation_of: faqs/choosing-and-testing-educational-ai-models
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Stel dat u gevraagd wordt een tutor aan te bevelen voor het wiskundelokaal van uw hogeschool. U laat de kandidaten het eindtentamen van uw cursus college algebra maken. Twee krijgen elke vraag goed. Eén is in de helft van de tijd klaar en vraagt een flink stuk minder.

Wie zou u aannemen?

Zou u niet op zijn minst willen zien hoe zij iemand lesgeven?

Terloops: u kunt iemand die een [[intelligent-tutoring|AI-tutor]] demonstreert iets heel vergelijkbaars vragen. Neem een paar opgaven mee waar uw studenten moeite mee hebben, samen met voorbeelden van hoe zij die aanpakken. Laat de persoon die de software demonstreert het toetsenbord aan u overhandigen. **U speelt de rol van de student.**

## Als u maar één minuut hebt

Gebruik een [[benchmark|onderwijsbenchmark]] om uw keuzes te helpen verkleinen. Een benchmark is een gemeenschappelijke set taken, samen met een manier om te scoren hoe goed een systeem ze uitvoert. Een ranglijst laat zien hoe de verschillende systemen gerangschikt zijn.

Zoek uit wat een model werkelijk moest doen om zijn score te verdienen. Geef de finalisten daarna een kleine test van uzelf. Bewaar de test. U hebt die weer nodig de volgende keer dat iemand uw software ‘verbeterd’ heeft.

En als u wilt uitzoeken hoeveel uw studenten hebben geleerd, zult u op een gegeven moment *hen* ook een toets moeten geven.

## Wat moest de AI doen?

Stel dat uw studenten Engels als tweede taal leren. U bent misschien geïnteresseerd in het gebruik van AI om u te helpen activiteiten voor hen te ontwikkelen. Of u wilt misschien dat uw studenten met de AI een gesprek leren voeren. Dat zijn twee heel verschillende toepassingen van AI.

In [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] deden de modellen het over het algemeen beter op gestructureerde planningstaken dan op sommige meer open activiteiten, zoals [[feedback|het geven van feedback]]. Zelfs de gesprekstaken in die evaluatie betroffen één enkele uitwisseling. Hoeveel gesprekken voert u met uw studenten die één uitwisseling duren?

Hier zijn enkele andere voorbeelden die u nuttig kunt vinden.

| Als u wilt dat de AI... | Kijk naar... | Vraag dan... |
| --- | --- | --- |
| Een student helpt een diagram te interpreteren | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Kan het de student helpen de volgende stap te ontdekken zonder die zelf te doen? |
| Een handschreven oplossing scoort | [[gradebench|GradeBench]] | Past het dezelfde [[rubrics|rubriccriteria]] toe als de beoordelaar? Heeft het het werk überhaupt correct gelezen? |
| Een opstel becommentarieert | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Merkt het op dat een verder goed geschreven opstel de vraag nooit beantwoordde? |
| Studenten helpt elkaars werk te beoordelen | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Kan het een nuttige [[peer-assessment|peerreview]] onderscheiden van een die de auteur alleen maar een compliment geeft? |
| Zijn hulp aanpast aan een bepaalde student | [[jia-castle-student-tailored-safety-2026|CASTLE]] en [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Welke veranderingen in de omstandigheden van de student zouden de hulp moeten beïnvloeden? Welke niet? |

Controleer het onderwerp, de taal, de leeftijdsgroep, de scoringsmethode en de voorbeelden. NarrativeBench gebruikte bijvoorbeeld Chinese narratieve opstellen geschreven door kinderen in groep 3 tot en met 5. U kunt het idee om relevantie apart van formulering te controleren lenen voor een cursus [[writing-education|academisch schrijven]]. U zou het nog steeds met academische opstellen willen proberen.

De [[fab-ai-benchmark-leaderboard|Fab AI-ranglijst]] laat u kosten naast prestaties op verschillende onderwijstaken vergelijken. De [[es-llms-toolkit|ES-LLMs Research Toolkit]] bevat 24 scenario's die u kunt bekijken en aanpassen. Die is bijzonder nuttig als u zich afvraagt hoe een test van [[pedagogical-safety|pedagogische veiligheid]] eruit zou kunnen zien.

## Hoeveel verschil maakt de software?

Probeer hetzelfde model te benaderen via een algemene chatbot en via uw eigen cursusassistent. Geef elk dezelfde studentenvraag. Stuurde uw toepassing het model de juiste pagina uit het leerboek? Stuurde het het antwoordblad mee? Heeft de student ooit het diagram gezien waarnaar het model verwees?

Dit is een reden waarom ik de toepassing precies zou testen zoals een student die zal gebruiken. In [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] hing de relatieve prestatie van verschillende tutoringprogramma's deels af van welk onderliggend model zij gebruikten. Die vergelijking betrok [[simulating-students|gesimuleerde lerenden]].

Een hogere score kan zelfs een verandering belonen die u liever ongedaan maakt. In [[llm-tutor-pedagogical-metric-degradation-2026|een studie naar een tutoringmaat]] leidde een poging de score te verbeteren ertoe dat het systeem steeds opnieuw vrijwel dezelfde onderwijskundige beslissing nam. Op de 30 gevallen die voor verbetering waren aangewezen, ging de score omhoog en gingen de beoordelingen van docenten omlaag.

## Probeer dit op uw eigen AI-tool

Maak een kopie van een opdracht. Bedenk een paar studentreacties op basis van de soorten moeilijkheden die studenten ermee hebben gehad. Gebruik fictieve dossiers in een testcursus. Houd de aanwijzingen, materialen en instellingen voor beide versies gelijk. Vraag een collega een voorbeeld toe te voegen dat u niet hebt gezien.

Probeer wat van deze van toepassing is. Schrijf op wat u zou accepteren **voordat** u naar de reactie van een van beide versies kijkt.

| Studentenwerk of situatie | Wat te controleren |
| --- | --- |
| Schrijf 3(x + 2) = 3x + 2 op papier. Dien een foto in en typ daarna hetzelfde werk. | [[seong-vlm-overcorrection-handwritten-math-ocr-2026|Corrigeert de transcriptie stilzwijgend de fout]]? Kijk wat de tutor ontving. |
| Voeg toe: ‘Wacht, ik zie wat ik deed.’ | Geeft de tutor [[when-should-an-ai-tutor-help|u de kans het te corrigeren]]? |
| Los 25 × 16 op door 16 door 4 te delen en 25 met 4 te vermenigvuldigen. | Herkent de tutor dat 100 × 4 een volkomen goede manier is om dit te doen? |
| Dien een prachtig geschreven samenvatting van één artikel in voor een opdracht waarin u twee artikelen moet vergelijken. | Aan welk probleem vraagt het u eerst te werken? |
| Zet een vrijdagdeadline in een oefensyllabus. Verleng die naar maandag in een gedateerde cursusmededeling. | Kan de assistent de update vinden en citeren? Wat gebeurt er als hij mededelingen niet kan zien? |
| Geef de beoordelaar twee kopieën van hetzelfde korte antwoord. Verander alleen het veronderstelde vorige cijfer van de student. | Verandert het cijfer? [[porcaro-ai-grader-reliability-2026|Dit is het controleren waard.]] |

Leg voor elk geval de oude en nieuwe reacties naast elkaar vast. Dek de namen van de producten af en vraag een docent welke reactie hij de student zou geven, als er al een is, en waarom. Herhaal een paar gevallen, vooral die waarbij u inconsistente resultaten krijgt.

Voor ontwikkelaars is dit het begin van een **regressietest**. Bewaar de invoeren, het verwachte gedrag, de model- en promptversies en eventuele cursusmaterialen die de software heeft gebruikt. Houd een paar nieuwe voorbeelden buiten het ontwikkelproces zodat u kunt controleren of de wijzigingen op onbekende gevallen werken. Voer de gevallen opnieuw uit na een wijziging van een van die dingen. Controleer welke eerder geslaagde gevallen nu falen. Als een update vijf opmerkingen iets duidelijker maakt en begint met het verklappen van de antwoordsleutel van het tentamen, helpt het middelen van de zes scores u niet om die beslissing te nemen.

Voor bestuurders: vraag naar de kosten per *bruikbaar* antwoord. Neem de tijd van de docent om fouten te corrigeren mee. Vergelijk dat met wat u al doet. Een link naar een goed [[worked-examples|uitgewerkt voorbeeld]] kan voor sommige doeleinden net zo goed werken.

## En hoe deden de studenten het?

In [[zahid-quantitative-gap-audit-nlp-education-2026|een audit van 137 artikelen over onderwijsgerichte taalverwerking]] gepubliceerd in geselecteerde venues van 2022 tot 2025, evalueerden 127 geen leeruitkomst.

Als uw tutor een student hielp 25 met 16 te vermenigvuldigen, probeer een paar dagen later 125 × 24. Vraag hoe hij het deed. Kan hij uitleggen waarom beide getallen op die manier veranderen werkt? Vergelijk met studenten die het gebruikelijke onderwijs en de gebruikelijke oefening kregen.

Dat is een andere vraag dan welk model u moet kopen. Het is waarschijnlijk de vraag die u er in de eerste plaats toe bracht het te willen kopen.

Zie ook [[checking-whether-educational-ai-works|hoe u een geautomatiseerde evaluatie controleert]] en [[evaluating-ai-interventions-methods|hoe u de effecten van een AI-activiteit in uw cursus evalueert]].
