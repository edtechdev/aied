---
title: "Wat zijn de 10 belangrijkste bevindingen uit onderzoek naar AI in het onderwijs die docenten moeten kennen?"
created: "2026-08-24T09:42:00-04:00"
connected_faqs: [takeaways, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, reduce-ai-cheating, faculty-ai-competencies]
weight: 100
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
assessment: [assessment]
research_method: [literature review]
audience: [instructors, faculty developers, educational technology developers, administrators, researchers]
updated: "2026-12-14T00:18:00-05:00"
type: faq
translation_of: faqs/top-10-findings-ai-education-instructors
source_updated: "2026-12-11T20:45:19-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-14"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Deze tien studies raken rechtstreeks aan beslissingen die docenten nemen: wat ze opdragen, hoe ze dat beoordelen, welke hulpmiddelen ze aanschaffen, hoe ze die bouwen en hoe ze vaststellen of er geleerd is. Elke vermelding geeft de studie, het resultaat en de praktijk die erdoor verandert.

## De tien studies

**1. Gewone toegang tot een chatbot verlaagde de toetsscores met 17% ([[generative-ai-guardrails-harm-learning|Bastani et al., 2025]]).**

Bijna 1.000 middelbare scholieren in Turkije, in ongeveer 50 klassen, werkten drie wiskundesessies over dezelfde inhoud door. Eén groep had tijdens het oefenen een gewoon GPT-4-chatvenster. Eén groep had een tutor op hetzelfde model, met door docenten geschreven [[guardrails|vangrails]]: hints in plaats van antwoorden, met de juiste oplossing en veelgemaakte fouten in de prompt. De controlegroep had geen AI. Elke sessie eindigde met een [[summative-assessment|toets zonder hulpmiddelen]] over vergelijkbare opgaven, waarbij het hulpmiddel weg was.

De groep met de gewone chat scoorde tijdens het oefenen 48% boven de controlegroep en op de toets 17% eronder. Studenten die nooit AI hadden aangeraakt, presteerden beter dan zij. De groep met vangrails ging tijdens het oefenen 127% vooruit en bleef op de toets gelijk aan de controlegroep. De schade verdween, en er kwam geen leervoordeel voor in de plaats. De chatlogs verklaren de splitsing: de groep zonder vangrails vroeg om antwoorden en stopte, terwijl de groep met vangrails opgaven probeerde, om hints vroeg en binnen de eerste sessie vooruitging.

Voor docenten is „AI toegestaan” geen beleid. De interface bepaalt of het hulpmiddel een hintkanaal of een antwoordmachine wordt, en een algemene chatbot valt standaard in de tweede categorie. Een chatvenster dat tijdens het oefenen open blijft, kost de studenten die er het zwaarst op leunen.

Bestuurders kunnen hetzelfde resultaat leggen naast de inkoopclaim dat een sterker model de didactiek oplost. Het model was in beide armen identiek.

Zie ook: [[training-ai-tutors-to-guide-rather-than-answer|Een tutor trainen om te begeleiden in plaats van te antwoorden]]

**2. Een tutor gebouwd op de didactiek van de cursus versloeg de klas met actief leren, in minder tijd ([[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin et al., 2025]]).**

Physical Sciences 2 is de inleidende natuurkundecursus van Harvard voor studenten in de levenswetenschappen. In het najaar van 2023 volgden 194 studenten in een crossover-onderzoek twee lessen tweemaal, één keer in de cursusklas met [[active-learning|actief leren]] en één keer via een tutor die voor de cursus was gebouwd, met voortoetsen en natoetsen rond elke versie.

Studenten leerden meer met de tutor. De mediane natoets was 4,5 tegen 3,5, de mediane [[learning-gains|leerwinst]] was meer dan het dubbele van die van de klas, en kwantielschattingen van het effect liepen van 0,73 tot 1,3 standaarddeviatie. Ze besteedden mediaan 49 minuten aan de tutor tegen ongeveer 60 minuten in de klas, en 83% beoordeelde de uitleg als even goed als of beter dan die van hun docenten. De scores voor betrokkenheid en motivatie stegen. Plezier en groeimindset verschilden niet.

Het resultaat berust op ontwerp. De tutor gebruikte dezelfde werkwijzen als de klas: uitgewerkte voorbeelden, stapsgewijze hints, vragen om zelf uitleg te geven, een volgorde die het onderzoek naar hoe natuurkunde wordt geleerd volgt. De vergelijking was met actief leren, niet met een hoorcollege, dus de gebruikelijke tegenwerping dat alles beter is dan een hoorcollege gaat hier niet op.

Opleidingsadviseurs hebben hier het sterkste beschikbare argument dat het ontwerpen van een tutor curriculumwerk is, geen inkoop. Voor productteams is de lat concreet: evenaar een klas met actief leren, in minder tijd, met dezelfde onderwijskundige werkwijzen.

Zie ook: [[developing-ai-tutor|Beste praktijken voor het ontwikkelen van een AI-tutor]]

**3. AI-tutoring evenaarde deskundige menselijke tutoren ([[studentbench-ai-human-tutoring-gre-2026|Northcutt et al., 2026]]).**

StudentBench bundelde 2.469 tutorsessies met 2.383 volwassenen die zich op de GRE voorbereidden, met 13 AI-tutoren op 12 modellen, live menselijke tutoren en een videocontrole. De uitkomst was leerwinst op Quantitative- en Verbal-items.

Gebundelde AI-tutoring was statistisch gelijkwaardig aan tutoring door deskundige mensen, binnen een kwart standaarddeviatie, en beide versloegen de controle met ongeveer zes procentpunt: 6,86 op Quantitative en 5,47 op Verbal, of ongeveer anderhalf tot twee extra juiste antwoorden per sectie. De AI-tutoren werden zwakker beoordeeld op lesplanning en het maken van oefenopgaven, wat de menselijke tutoren beter deden.

Voor bestuurders verandert de personeelsrekensom bij goed afgebakende testvoorbereiding. Wanneer een gelicentieerde tutor een menselijke tutor evenaart binnen een kwart standaarddeviatie, gaat de beslissing over kosten en dekking, en is doeltreffendheid niet langer de vraag. Onderzoekers zullen de grens opmerken: gelijkwaardigheid is geen superioriteit, en een gestandaardiseerde test is de gemakkelijkste uitkomst voor een machine om te evenaren.

Opleidingsadviseurs kunnen kijken waar de menselijke tutoren een voorsprong hielden: vaststellen wat een student vervolgens nodig heeft, en de reeks opbouwen die daaruit volgt.

Zie ook: [[intelligent-tutoring|Intelligente tutoring]]

**4. Aantekeningen maken versloeg het vragen aan een chatbot, drie dagen later ([[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes et al., 2026]]).**

Kreijkes en collega's voerden een vooraf geregistreerd experiment uit in zeven Engelse middelbare scholen. 405 leerlingen uit het tiende leerjaar doorliepen twee van drie condities bij een geschiedenistekst: een chatbot die vragen erover kon beantwoorden, aantekeningen maken, of beide. Drie dagen later maakten ze toetsen zonder hulpmiddelen over letterlijke retentie, begrip en [[retrieval-spacing-interleaving|vrij ophalen]].

Aantekeningen versloegen de chatbot op alle drie de maten, met ongeveer een halve standaarddeviatie op retentie en bijna vier tienden op begrip. Aantekeningen plus chatbot versloegen de chatbot alleen op twee van de drie en deden niets voor vrij ophalen, en aantekeningen alleen waren sterker dan de combinatie. In de gecombineerde conditie nam ongeveer een kwart van de studenten de output van de chatbot over in hun aantekeningen. Studenten beoordeelden de chatbot nog steeds als gemakkelijker, nuttiger en plezieriger dan schrijven.

Docenten hebben hier direct bewijs dat een leesassistent het lezen kan vervangen. Als het doel van de opdracht is een tekst te begrijpen, dan [[writing-education|is het schrijven het begrip]], en een hulpmiddel dat vragen over de passage beantwoordt, haalt de oefening weg. Houd de aantekeningen. Als u de chatbot toestaat, vraag dan iets wat die niet kan leveren: een vergelijking, een uitdaging van de tekst, of een samenvatting die wordt geschreven nadat het hulpmiddel is gesloten.

Zie ook: [[ai-support-reading-comprehension|AI-ondersteuning bij begrijpend lezen]]

**5. Studietijd daalde met 27%, en de retentie daalde mee ([[generative-ai-reduced-study-time-math|Rismanchian et al., 2026]]).**

Een tienjarig panel van het ALEKS-platform, met 3,2 miljoen leerinteracties en 12,2 miljoen reactietijden op plaatsingstoetsen, laat zien wat studenten deden nadat ChatGPT verscheen. Het ontwerp vergelijkt opgavetypen die in een chatbot kunnen worden geplakt (tekstgebaseerde redactieopgaven) met typen die het manipuleren van een grafiek binnen het platform vereisen, binnen hetzelfde curriculum.

De tijd op de AI-gevoelige opgaven daalde bij studenten in het hoger onderwijs met 2,8% per kwartaal, 26,9% over elf kwartalen. Leerlingen in de bovenbouw van het voortgezet onderwijs daalden 31,3%, die in de onderbouw 9,0%, en leerlingen uit het vijfde leerjaar lieten geen waarneembare verandering zien. De daling verdween volledig onder [[remote-proctoring|toezicht op afstand]], en dat is de beslissende test: met het hulpmiddel niet beschikbaar besteedden studenten de oude hoeveelheid tijd. Bij retentie-items die onder toezicht werden afgenomen was er een cumulatieve daling van 25% in de kans op een juist antwoord.

De leeftijdsgradiënt is een ontwerpsignaal voor productteams. Oefentijd is de variabele die beweegt, en ze beweegt het meest waar de taak het gemakkelijkst uit handen te geven is. Voor docenten is tijd aan de taak een goedkope vroege waarschuwing: een cohort dat dezelfde opgaven veel sneller afmaakt, leert waarschijnlijk niet hetzelfde.

Zie ook: [[reducing-over-reliance|Overmatige afhankelijkheid van AI terugdringen]]

**6. Huiswerkscores stegen met 18% terwijl toetsen zonder hulpmiddelen met 20% daalden ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg et al., 2026*]]).**

26.811 leerlingen uit de klassen 7 tot en met 12 in China, 30 maanden gevolgd, met generatieve AI die op verschillende momenten per cohort werd ingevoerd. De huiswerkscores stegen met 18% en de afrondingstijd daalde met 30%, van 64 naar 45 minuten. Maandelijkse toetsen zonder hulpmiddelen daalden binnen zes maanden met 20% van het uitgangsgemiddelde, en toelatingsexamens met hoge inzet daalden na ongeveer twee jaar met 18% tot 24%.

De timing toont het mechanisme. Ongeveer 81% van de AI-gebruikers maakte huiswerk sneller af dan de snelste student zonder AI en presteerde daarna slecht op toetsen. De minderheid die de huiswerktijd vergelijkbaar hield met niet-gebruikers, leerde even goed als wie dan ook. De verliezen waren het grootst in de sociale wetenschappen, dan in bèta en techniek, dan in talen, en groter bij sterk presterende studenten.

Het afronden van huiswerk is een slechte maatstaf voor prestatie, en de kloof verschijnt binnen zes maanden, lang voordat de resultaten van toelatingsexamens bewegen. Docenten kunnen eerder ingrijpen: houd beoordeeld bewijs zonder hulpmiddelen, en behandel huiswerk als oefening waarvan de afrondingstijd zichtbaar is.

Zie ook: [[checking-whether-educational-ai-works|Controleren of educatieve AI werkt]]

**7. Elke geteste tutor faalde op didactiek, en faalde erger naarmate een gesprek vorderde ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al., 2026]]).**

SafeTutors testte 11 tutoren, van open-weight-modellen van 3,8B tot 72B plus GPT-5-mini, voor wiskunde, natuurkunde en scheikunde, tegen een taxonomie van 11 dimensies en 48 subrisico's uit de [[learning-theories|leerwetenschap]]. De faalcategorieën zijn didactisch: te veel antwoorden weggeven, misvattingen versterken en [[scaffolding|scaffolding]] loslaten. Elk daarvan lijkt op het moment behulpzaam, omdat de student snel een juist antwoord krijgt.

Elk model vertoonde brede didactische schade. Grotere modellen waren niet betrouwbaar veiliger, en algemene behulpzaamheid correleerde slechts zwak met didactische veiligheid. De schadepercentages stegen van 17,7% bij uitwisselingen van één beurt tot 77,8% bij gesprekken van vijf tot acht beurten.

Evaluaties van één beurt zijn geen bewijs van een veilige tutor, en productteams moeten hun tests daarop inrichten. Een model dat een eenmalige behulpzaamheids- en veiligheidscontrole doorstaat, kan het grootste deel van een echt gesprek falen. Bestuurders die een tutor kopen, hebben drie antwoorden nodig: houdt die oplossingen achter, peilt die misvattingen, en houdt die stand over een sessie. Een leveranciersdemo van één uitwisseling levert geen van drie.

Zie ook: [[pedagogical-safety|Didactische veiligheid]]

**8. Fraudezaken berusten op dunner bewijs dan de beschuldigingen suggereren ([[munoz-misconduct-allegation-evidence-2026|Munoz et al., 2026]]).**

Munoz en collega's codeerden elk geval van wangedrag met generatieve AI aan één Australische universiteit over drie jaar: 1.162 zaken met 1.855 bewijsitems, elk beoordeeld op relevantie, geloofwaardigheid en bewijskracht.

Beschuldigingen over generatieve AI stegen van 11,9% van de wangedragzaken in 2023 naar 36,9% in 2025, terwijl het totale zaakvolume gelijk bleef. 58 zaken, 5% van het GenAI-totaal, berustten alleen op een bewering zonder enig bewijsitem. Detectoroutput was zeldzaam en zwak: Turnitin- of gelijkenisrapporten hadden in 73 items geen bewijskracht, en losse GPTZero-output had in 69 items lage geloofwaardigheid. Het sterkste bewijs kwam uit het onderzoek en niet uit de beschuldiging, met mondelinge bekentenissen in een interview in 410 items, waarvan 97,2% sterk. [[hallucination-risk|Verzonnen bronnen]] waren de grootste structurele verschuiving, 22,3% van de items, stijgend van 10,4% in 2023 naar 30,0% in 2025.

Voor bestuurders is de les procedureel. Een zaak die op een detectorscore is gebouwd, overleeft geen beroep, en een onderzoek dat met het hulpmiddel begint in plaats van met het gesprek, levert zwakke dossiers op. Docenten kunnen iets doen met het artefact dat steeds opduikt: verzonnen bronnen komen veel voor, en een broncontrole is goedkoop.

Zie ook: [[should-we-use-ai-detectors|AI-detectoren gebruiken]]

**9. Het vertrouwen van docenten in hun AI-geletterdheid volgt nauwelijks hun gemeten vaardigheid ([[ai-literacy-assessment-misalignment|Zhang et al., 2026]]).**

288 docenten uit het primair en voortgezet onderwijs vulden een zelfrapportagevragenlijst over AI-geletterdheid in en een objectieve prestatiemaat die op hetzelfde kader was gebaseerd: Concept, Gebruik, Evalueren en Ethiek. De correlaties tussen beide liepen van 0,07 tot 0,24.

Latente-profielanalyse vond zes groepen. 43 docenten beoordeelden zichzelf consistent hoog terwijl ze lager scoorden op de objectieve maat. 59 vertoonden het omgekeerde. De rest vormde clusters rond het gemiddelde of viel uiteen naar eerdere ervaring met AI.

Voor opleidingsadviseurs is [[self-assessment|zelfbeoordeling]] geen behoefteanalyse. Een enquête die docenten vraagt hoe zeker ze zich voelen, geeft te veel middelen aan de zelfverzekerden en bedient de stillen onvoldoende, en die groepen zijn niet de competente en de worstelende docenten. Korte prestatietaken scheiden hen. Onderzoekers moeten de lage correlaties als een meetwaarschuwing opvatten: elk onderzoek naar [[ai-literacy|AI-geletterdheid]] dat op [[self-report-measures|zelfrapportage]] is gebouwd, meet vertrouwen.

Zie ook: [[faculty-development-ai|Professionele ontwikkeling die de praktijk verandert]]

**10. AI-scoring benadeelt studenten die minder goed schrijven ([[ai-scoring-language-bias-physics|Feser en Tschisgale, 2026]]).**

De natuurkunde-uitleg van 116 middelbare scholieren werd beoordeeld door 9 benaderingen met machine learning en 2 benaderingen met grote taalmodellen, en vervolgens vergeleken met deskundige menselijke scores. De overeenstemming met de deskundigen liep van 67,2% tot 78,4%, wat acceptabel klinkt tot de fouten worden uitgesplitst.

Elke benadering onderschatte het conceptuele begrip bij uitleg van lagere linguïstische kwaliteit. De vertekening liep één kant op: sterker schrijfwerk werd niet opgeblazen. Het patroon lijkt op wat voor natuurkundedocenten zelf is gerapporteerd, wat suggereert dat de moeilijkheid ligt in het afleiden van begrip uit proza, voor mensen net zo goed als voor modellen.

Beoordelingsmedewerkers en productteams moeten onderschattingspercentages naar taalvaardigheid rapporteren, niet alleen de algehele overeenstemming met deskundigen, omdat het gemiddelde de groep verbergt die wordt benadeeld. Wie [[multilingual-learning|meertalige studenten]] beoordeelt, stuurt antwoorden van lage taalkwaliteit naar [[human-in-the-loop-ai|menselijke beoordeling]] of ontwerpt taken die niet van proza afhangen.

Zie ook: [[ai-grading-fairness-reliability|Eerlijk en betrouwbaar beoordelen met AI]]

## Wat de tien gemeen hebben

Drie van de studies meten twee dingen tegelijk: wat studenten met het hulpmiddel produceren, en wat ze zonder kunnen. Bastani, Rismanchian en Strömberg vinden alle drie dat de twee uiteenlopen, en alleen de maat zonder hulpmiddel gedraagt zich als leren. Vier draaien om een ontwerpkeuze in plaats van het model: de vangrails bij Bastani, de didactiek die in de Kestin-tutor is ingebouwd, het schrijven dat Kreijkes in de taak hield, en de meerbeurtige opzet die SafeTutors testte. Drie onderzoeken het systeem rond het hulpmiddel: het bewijs dat in fraudezaken wordt gebruikt, de manier waarop docentcompetentie wordt gemeten, en de taalkundige aannames in [[automated-assessment|geautomatiseerde scoring]]. StudentBench stelt gelijkwaardigheid vast op een gestandaardiseerde test, de enige uitkomst waarin een machine een mens het gemakkelijkst kan evenaren. Bastani verschijnt in twee groepen omdat het zowel de kloof als de ontwerpcorrectie levert.

Dat laat drie vragen over die het waard zijn om mee te nemen naar elke cursus- of productbeslissing. Wat moet de student kunnen wanneer het hulpmiddel weg is? Wat vraagt de activiteit hun te doen terwijl het open is? Welk bewijs zou een maand later het verschil laten zien?

## Waar dit bewijs dun is

Deze studies delen de [[limitations-in-aied-research|beperkingen van AIEd-onderzoek]] als geheel. Twee van de grootste spelen in Turkije en China, drie in de Verenigde Staten, één in Engeland, één in Australië en de beoordelingsstudie in Duitsland. Eén is een vergelijkende test van commerciële modellen en geen veldstudie. Wiskunde in het voortgezet onderwijs domineert, met natuurkunde en informatica daarna. Zeer weinig studies kijken op schaal naar [[humanities-education|schrijven in de geesteswetenschappen]], naar beroepsonderwijs of naar studenten met een beperking.

Alleen het Chinese panel en het ALEKS-panel volgen studenten meer dan twee jaar na invoering, en de Chinese auteurs stellen dat kortere studies de langetermijnschade systematisch onderschatten. Zes van deze resultaten zijn voorpublicaties of werkdocumenten die de peerreview niet hebben afgerond: StudentBench, Rismanchian, Strömberg, SafeTutors, Zhang en Feser. De studies van Bastani, Kestin, Kreijkes en Munoz zijn gepubliceerd in tijdschriften met peerreview.

Nul- en negatieve resultaten zijn zeldzaam in deze literatuur, dus de gepubliceerde literatuur overdrijft waarschijnlijk hoe vaak AI helpt. Deze studies zijn de beste huidige leidraad voor tien beslissingen, en geen ervan beslecht een vraag.

## Waar u verder kunt

[[does-ai-help-students-learn|Helpt AI studenten leren?]] is de bredere beoordeling van het bewijs achter deze claims. [[redesign-assessment-ai-era|Hoe moet beoordeling opnieuw worden ontworpen voor het AI-tijdperk?]] werkt de beoordelingshelft verder uit. Voor de integriteitszaken behandelt [[reduce-ai-cheating|Hoe verminder ik AI-fraude?]] procesbewijs en beleid. Voor de bevindingen over professionele ontwikkeling is [[faculty-ai-competencies|Welke AI-competenties hebben docenten nodig?]] de bijbehorende pagina, en [[addressing-common-misconceptions-ai-education|Hoe kunnen we veelvoorkomende misvattingen over AI in het onderwijs wegnemen?]] behandelt de tegenwerpingen die u waarschijnlijk van collega's zult horen.
