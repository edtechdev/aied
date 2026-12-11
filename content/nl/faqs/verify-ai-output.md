---
title: "Hoe leer ik studenten AI-output verifiëren"
created: "2026-09-16T15:58:20-04:00"
connected_faqs: [incorporating-ai-literacy, study-with-ai, reducing-over-reliance, asynchronous-online-courses-ai]
weight: 65
type: faq
foundations: [ai-literacy, cognitive-offloading, critical-thinking]
ethics: [hallucination-risk, trust-calibration]
assessment: [academic-integrity]
research_method: [experiment, literature review, survey]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
updated: "2026-11-29T01:10:00-05:00"
translation_of: faqs/verify-ai-output
source_updated: "2026-11-29T01:05:00-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
---
*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Het is de week voordat de cijfers binnen moeten zijn en twee inzendingen citeren bronnen die niet bestaan. Beide studenten zeggen dat ze het hebben gecontroleerd. De een opende de link. De ander las de alinea en vond dat die klopte. U hebt deze klas al verteld dat ze moeten verifiëren wat de [[conversational-ai|chatbot]] geeft, en dat vertellen heeft het gedrag niet opgeleverd.

Verificatie is een reeks die u in een opdracht kunt inbouwen. Beslis wat als correct telt voordat de taak begint, laat de student een verwachting op schrift vastleggen, stuur de student naar de bron zelf in plaats van naar de eigen indruk van het proza, en beoordeel het verslag dat de student oplevert. Een [[rubrics|rubriekregel]] die ‘bronnen gecontroleerd’ zegt, meet daar niets van.

## De korte versie

**1.** Schrijf eerst de antwoordsleutel. Een controle heeft iets nodig waartegen ze zich afwikkelt, en de meeste verificatieopdrachten definiëren nooit wat correct betekent.

**2.** Eis een voorspelling voordat de output verschijnt, zodat de redenering van de student op papier staat voordat het hulpmiddel die kan overschrijven.

**3.** Benoem het doel van elke controle: de auteurslijst, de publicatie, het jaar, het specifieke getal, de specifieke stap. ‘Zorg dat het klopt’ is geen controle.

**4.** Scheid de controle die een machine kan uitvoeren van het oordeel dat alleen een lezer kan vellen, en leer studenten welke van de twee ze doen.

**5.** Beoordeel het verslag tegen de sleutel, niet de inspanning, zodat controle als vertoning niets oplevert.

**6.** Plan de controle binnen de taak. Tijdsdruk is een gedocumenteerde reden waarom studenten haar overslaan.

## Beslis wat correct betekent voordat iemand iets controleert

[[verification-quality-reliance-calibration-genai-2026|Wei en Shang (2026)]], die 493 gededupliceerde records doornamen en 14 prioritaire empirische studies in kaart brachten, scheiden zeven dingen die ‘kritisch AI-gebruik’ tot één samenvouwt: epistemische evaluatie, het starten van verificatie, proceskwaliteit, verificatiesucces, afhankelijkheidsbeslissingen, onmiddellijke taakprestatie en zelfstandig leren. Uw rubriek zegt ‘bronnen gecontroleerd’, wat op stap twee zit en u niets vertelt over de vraag of de controle bekwaam was of het antwoord van de student veranderde. Starten is geen succes. Een sterk proces kan onbeslist eindigen, een zwak proces kan op het juiste antwoord uitkomen, en een student die één zoekopdracht deed en verward bleef, scoort hetzelfde als een student die de vraag oploste.

Dezelfde review trekt een tweede lijn, tussen [[trust|vertrouwen]] en afhankelijkheid. [[trust-calibration|Kalibratie van afhankelijkheid]] vraagt of een afhankelijkheidsbeslissing gepast was gezien de werkelijke kwaliteit van de output, wat het oordeel vastknoopt aan één beslissing en één output. Een geauditeerde studie vond dat onjuiste [[generative-ai|ChatGPT]]-informatie het gerapporteerde vertrouwen van deelnemers verschoof en nooit vastlegde of ze later een specifieke aanbeveling aanvaardden of verwierpen. Een andere legde aanvaard- en verwerpbeslissingen op [[feedback|feedback van ChatGPT]] vast voor 78 vertaalstudenten, maar zonder onafhankelijke deskundige evaluatie kan een aanvaarding niet gepast worden genoemd en een verwerping niet gerechtvaardigd. Zonder grondwaarheid over de kwaliteit van de output kan afhankelijkheid helemaal niet worden geclassificeerd.

Dat is de ontwerpconsequentie, en het is het eerste dat u moet repareren. Voordat u een verificatietaak opzet, schrijft u twee korte beschrijvingen: hoe een correcte output er voor deze taak uitziet, en hoe een plausibele maar foute output eruitziet. Eén van elk is genoeg. Studenten hebben dan een norm om tegen te controleren, en u hebt iets om de controle tegen te beoordelen anders dan of de student zorgvuldig klinkt.

De onderzoeksliteratuur heeft dat advies nog niet ingehaald. Een systematische review van 65 empirische studies (2022–2026) vond dat geen van hen lerenden de criteria leerde om AI-output te beoordelen, en dat scaffolds voor feedbackgeletterdheid in geen van hen voorkwamen — de ontwerpen vroegen om pauzes en uitleg en vooronderstelden daarbij een norm die ze nooit leverden ([[yu-verification-without-criteria-2026|Yu et al. (2026)]]).

## Laat ze zich vastleggen voordat het hulpmiddel antwoordt

[[ai-writes-code-student-writes-model-2026|Gousopoulos (2026)]] bouwt een meetprogramma rond *voorspellen voordat u uitvoert*: de lerende zegt wat er zou moeten gebeuren, en daarna wordt het gedrag van het artefact op disciplinaire gronden tegen die voorspelling beoordeeld en niet op de vraag of het draait. De redenering bestaat voordat de output bestaat, en dat is wat haar beoordeelbaar maakt.

Zijn audit van 24 studies vond dat hetzelfde hulpmiddel tegengestelde uitkomsten gaf onder verschillende taakstructuren. Een conventionele ChatGPT-opzet eindigde significant lager op prestatie, [[self-efficacy|zelfeffectiviteit]] en flow, terwijl een conditie met extra verificatie-eisen en modules voor foutreflectie sterker [[critical-thinking|hoger-orde denken]] liet zien. Het hulpmiddel was constant over die condities. Wat varieerde was of de taak van de student vroeg een positie in te nemen die het hulpmiddel kon tegenspreken.

In de praktijk is dat één regel op het opdrachtblad: voordat u het hulpmiddel opent, schrijft u op wat u verwacht dat het zegt en waarom. Vergelijk daarna. Twee studenten kunnen dezelfde alinea produceren en slechts één van hen kan uitleggen waar de alinea afwijkt van wat die had voorspeld.

## Stuur ze naar de bron zelf

[[citation-errors-hallucinations-computing-education-2026|Denny et al. (2026)]] volgden 113.588 referenties uit 5.225 artikelen over [[cs-education|informaticaonderwijs]] die sinds 2021 zijn gepubliceerd en verifieerden 828 verdachte records handmatig. Ze vonden er 30 met aantoonbaar verzonnen bibliografische informatie in 14 artikelen, alle uit 2025 en 2026. Dertien waren volledig verzonnen. De andere 17 combineerden een echte titel met verzonnen of onjuist auteurschap, publicatie of jaar. Op het SIGCSE Technical Symposium steeg het aantal van 3 in de proceedings van 2025 naar 17 in 2026, of 2,3% van de artikelen in de proceedings van dat jaar.

Auteursvelden falen vaker dan elk ander deel van een gegenereerde referentie. Die ene bevinding vertelt u wat u moet vragen. ‘Open de bron en lees de auteurslijst’ richt zich op het veld dat het waarschijnlijkst fout is, en het levert een feit op dat de student ofwel heeft ofwel niet heeft. ‘Zorg dat bronnen echt zijn’ levert een verzekering op. Vraag studenten auteurs, publicatie en jaar tegen de bron zelf te bevestigen. Het artikel vraagt dat elk geciteerd werk wordt geverifieerd en dat elke geautomatiseerde controle [[human-in-the-loop-ai|human-in-the-loop]] blijft, wat precies de gewoonte is die een citeerverplichting inprent.

## Scheid de controle die een machine kan uitvoeren van het oordeel dat alleen een lezer kan vellen

[[tripartite-feedback-framework-ai-assessment-2026|Venetsanos (2026)]] zet een verdedigbare lat voor wat machinaal mag worden gecontroleerd: gedocumenteerde criteria, vergelijking met gevestigde kennis zonder interpretatief oordeel, en één juist antwoord of vooraf gespecificeerde aanvaardbare alternatieven. Data, formules, citaties en berekeningen halen die lat. Alles interpretatiefs haalt haar niet, en daar is de eigen lezing van de student het instrument van de controle.

Gousopoulos formaliseert dezelfde splitsing als een signaaldetectieprobleem met twee onafhankelijke parameters. Gevoeligheid is het vermogen om correcte van gebrekkige output te onderscheiden; criterium is waar de lerende de drempel voor verwerping legt. Overmatige afhankelijkheid verdeelt zich langs die lijn. Waarschuwingen, checklists en hallucinatieprompts verschuiven het criterium en veranderen wanneer een student verwerpt. Domeinonderwijs, uitgewerkte vergelijkingen en oefening met ingebouwde fouten verhogen de gevoeligheid, omdat de lerende het dan kan zien. Een student die gebrekkige output aanvaardt, kan een criteriumprobleem of een gevoeligheidsprobleem hebben, en de twee vragen om verschillend onderwijs.

De voorwaarde is ongemakkelijk. Verificatieonderwijs is alleen vormend waar de gevoeligheid boven nul kan komen, wat genoeg domeinkennis vereist om correcte van onjuiste output te onderscheiden. In dezelfde audit slaagden beginners die [[llm]]-gegenereerde code moesten uitleggen op ongeveer een derde van de taken, dus AI-feedback of code beoordelen tegen de eigen redenering is alleen een echte controle waar die redenering substantie heeft. Als uw studenten het domeindenken nog niet zelfstandig kunnen, levert meer waarschuwingen niets op. Onderwijs de inhoud en hang de controle eraan.

Nog een waarschuwing hoort in het ontwerp: interventies die ongepaste aanvaarding verminderen, moeten ook worden gecontroleerd op de onbedoelde verwerping van correcte hulp. Laat ruimte voor een student om goede output om een opgegeven reden te aanvaarden.

## Beoordeel de controle zonder er toezicht van te maken

Gousopoulos trekt de consequentie direct. Als de AI het artefact kan produceren, kan het artefact niet de beoordeling zijn, dus de evaluatie verhuist naar de specificatie, de validatieredenering en de interpretatie. Zijn construct van modelauteurschap heeft vier facetten, specificatie, conceptueel model, verificatie en interpretatie, op vier geordende niveaus van gedelegeerd tot zelf geschreven. Het zelf geschreven niveau vereist een verifieerbare specificatie vóór de eerste prompt, verwerping van output op disciplinaire gronden met een opgegeven reden, en een interpretatie die verder gaat dan het eigen verslag van het artefact over zichzelf.

De rubriek leunt op materiaal dat een constructietaak al oplevert, dus hetzelfde instrument is zowel een [[formative-assessment|formatieve beoordeling]] als een onderzoeksmaat. Dat beantwoordt de zorg over nutteloos werk: u scoort een bijproduct van een opdracht die u al hebt uitgezet. Twee beperkingen horen ernaast. Geen enkele studie onder Wei en Shang's 14 prioritaire gevallen mat verificatiesucces en de daaropvolgende afhankelijkheidsbeslissing samen, en weinig volgden onmiddellijke prestatie op met uitgestelde retentie of [[transfer-of-learning|transfer]], dus de rubriek rust op een analytische kaart en niet op een gevalideerde causale reeks.

Drie beslissingen voorkomen dat dit toezicht wordt. Beoordeel de controle tegen vastgestelde kwaliteit in plaats van inspanning, of u bouwt een prikkel om controle op te voeren. Vermeld de herkomst, zoals Venetsanos eist: studenten moeten weten welke delen van de feedback die ze krijgen machinaal zijn geverifieerd, welke evaluatief zijn beoordeeld, en dat menselijk oordeel voorrang heeft, omdat ze feedback die ze niet kunnen plaatsen niet kunnen wegen. En houd handhaving weg bij detectietools. [[bassett-ai-detectors-education-2026|Bassett et al. (2026)]] betogen dat [[ai-detection|AI-detectie]] helemaal niet in het onderwijs mag worden gebruikt: de schattingen zijn probabilistisch en kunnen niet onafhankelijk worden geverifieerd omdat de werkelijke herkomst van tekst onbekend is, de scores halen de standaard van de waarschijnlijkheidsbalans niet die integriteitsonderzoeken vereisen, en de tweedeling mens tegen AI is betekenisloos voor werk dat met AI is gemaakt in plaats van door AI. Hun conclusie is dat detectie ‘de [[academic-integrity|academische integriteit]] niet beschermt; ze ondermijnt haar.’ Toezichtregimes kweken argwaan en tasten het [[trust|vertrouwen]] van studenten aan. Houd de twee betekenissen van detectie uit elkaar. Het opsporen van AI-gegenereerde tekst heeft hier geen verdedigbare bewijswaarde; studenten leren fouten in AI-output op te sporen is de hele oefening.

De scheiding is architectonisch, en het is de moeite waard die aan studenten te vertellen. [[vetting-dual-llm-safety-education|Li, Zhang en Botelho (2026)]] controleren output met een tweede model in plaats van de controle in de generator in te bouwen. Een student die ziet waarom, kan zien waarom ‘het hulpmiddel zei dat het klopte’ geen verificatieargument is.

## Als u de cursus ontwerpt in plaats van hem te geven

Drie bevindingen hierboven horen in de cursusopbouw, waar een docent die alleen werkt ze niet bereikt.

De eerste is een diagnose. Voer een taak met ingebouwde fouten uit: twintig items, acht met een fout op domeinniveau. Die vertelt u of studenten überhaupt kunnen onderscheiden, voordat u een semester besteedt aan het onderwijzen van een criterium dat ze niet kunnen gebruiken. Een klas die de ingebouwde fouten mist, heeft inhoudelijke herhaling nodig, wat de studiegids ook over kritisch gebruik zegt.

De tweede is de plaats van de waarschuwing. [[chatgpt-inoculation-training-verification-2026|Vu, Cummings en Park (2026)]] toonden een generieke waarschuwingsboodschap direct vóór twee taken aan 100 studenten in de Verenigde Staten, 40 met een binnenlandse achtergrond en 60 internationale EFL-studenten. Studenten die de waarschuwing kregen, verifieerden de taak met een samenvatting van een academische bron significant vaker (M = 0,34 versus 0,18), terwijl zelfgerapporteerde verificatie-intenties niet bewogen. Het effect hing ook van de taak af: het verscheen bij de samenvattingstaak maar niet gelijkmatig bij een wiskundequiz over machtsverheffen en vermenigvuldigen met grote getallen. Zet de waarschuwing op het punt van gebruik, per taaktype, in plaats van één keer in de studiegids of de introductiemodule.

De derde is planning. Een studiegids die verificatie niet inplant, zegt dat ze optioneel is, en tijdsdruk is een gedocumenteerde reden waarom studenten controles overslaan. Verificatie die binnen de taak leeft, met een beoordeeld artefact eraan, gebeurt. Verificatie die in een alinea met beleid leeft, gebeurt niet.

## Als u de student bent die dit leest

Vier zetten dekken het meeste van wat het onderzoek van u vraagt.

Schrijf uw verwachting voordat u de prompt geeft. Eén zin over wat het antwoord zou moeten zijn, en vergelijk de output daarna daarmee.

Open de bron. Lees de auteurslijst, de publicatie en het jaar tegen de bron zelf, want het auteursveld is waar gegenereerde referenties het vaakst falen.

Schrijf voor alles interpretatiefs de reden in uw eigen woorden. Een verzonnen reden is even zichtbaar als een verzonnen citatie.

Wantrouw het gevoel dat het proza goed leest. Beginners die LLM-gegenereerde code moesten uitleggen, slaagden op ongeveer een derde van de taken, en een veldstudie naar quizgesprekken tussen studenten en ChatGPT vond dat het volgen van correcte begeleiding nog steeds een fout antwoord opleverde. Wat u kunt controleren is smaller dan wat u kunt lezen.

## Wat docenten hier verkeerd doen

**‘Ik heb ze al gezegd hun bronnen te controleren.’** Een waarschuwing vraagt om een instelling. Zorgvuldige studenten hebben die, gehaaste niet, en er zit niets in die zin waar een student om 11 uur 's avonds iets mee kan met een output op het scherm die prima leest.

**‘Een rubriekregel over bronnen controleren dekt het.’** Die regel zit bij het starten en zegt niets over proceskwaliteit of succes. Een student die één zoekopdracht deed en opgaf, scoort hetzelfde als een student die de vraag oploste, dus de rubriek beloont het gebaar.

**‘Als ze zorgvuldig lezen, zien ze de fouten.’** Vloeiendheid draagt het oordeel. De geauditeerde literatuur laat beginners op ongeveer een derde succes bij het uitleggen van gegenereerde code, en de veldstudie legde een fout antwoord vast dat via correcte begeleiding binnenkwam.

**‘Studenten die zeggen dat ze gaan verifiëren, doen het.’** In de studie van Vu, Cummings en Park bewogen [[self-report-measures|zelfgerapporteerde]] intenties niet terwijl uitgevoerd gedrag wel bewoog (M = 0,34 versus 0,18). Beoordeel het gedrag, dat bewoog.

**‘De studenten die de controle overslaan, zijn degenen die het niet interesseert.’** [[trust-calibration-chatbots-design-problem-2026|Jaidka en Cai (2026)]] kruisen het vermogen om te verifiëren met de motivatie om te verifiëren, en de profielen vragen om verschillende remedies. De student met veel vermogen en weinig motivatie is geneigd tot zelfgenoegzaam oververtrouwen. De student met weinig vermogen en weinig motivatie is het meest blootgesteld. Twee studenten die dezelfde controle niet halen, kunnen tegenovergesteld onderwijs nodig hebben, en [[prior-knowledge|voorkennis]] beslist naar wie u kijkt.

**‘Meer waarschuwingen lossen de studenten op die het niet kunnen zien.’** Waarschuwingen verschuiven het criterium. Ze verhogen de gevoeligheid niet, en gevoeligheid is wat een student die de fout ziet scheidt van een die dat niet kan.

**‘Een detector ondersteunt het beleid.’** Op het bewijs hierboven haalt een detectorscore de standaard niet die een integriteitszaak vereist, houdt de tweedeling mens tegen AI geen stand voor werk dat met AI is gemaakt, en kost het regime u het [[trust|vertrouwen]] dat u nodig hebt om studenten überhaupt iets te laten melden.

De gewoonte waarom gevraagd wordt is meetbaar, wat helpt wanneer een student volhoudt dat hij zorgvuldig is. [[lau-critical-thinking-ai-use-scale-2026|Lau et al. (2026)]] vonden dat volwassenen die hoger scoorden op kritisch denken in AI-gebruik vaker en via meer routes verifieerden, en beweringen in een factchecktaak met een chatbot nauwkeuriger beoordeelden, met de grootste kloof waar de tool geen bruikbaar bewijs bood. Zorgvuldigheid is in hun data wat iemand doet met een ongesteund antwoord, niet wat iemand zegt over controleren.

## Wat er op u afkomt

**‘Ze kunnen het gewoon voor het cijfer doen.’** Deels waar, dus beoordeel materiaal dat de AI niet namens een student kan produceren. Een specificatie die vóór de eerste prompt is geschreven, een voorspelling die is vastgelegd voordat het artefact draait, een bronnenlijst die tegen de bron zelf is gecontroleerd, een opgegeven disciplinaire reden voor verwerping: elk daarvan vereist dat de student een positie inneemt die de generator niet kan leveren. Een verzonnen reden is even zichtbaar als een verzonnen citatie. Waar een student geen domeinkennis heeft om tegen te controleren, is verificatie theater en redt geen rubriek dat, wat een argument is om eerst de inhoud te onderwijzen.

**‘Er is geen tijd in de studiegids.’** Vooraf waarschuwen is één bericht vóór de taak. De taak met ingebouwde fouten hergebruikt een quiz die u al geeft. De rubriek lift mee op materiaal dat de taak al genereert, dus het kost beoordelingstijd op bewijs dat u anders zou missen. Het alternatief kost meer: niet-geverifieerde inzendingen, verzonnen referenties en de integriteitsgesprekken die daarop volgen.

**‘Het hulpmiddel heeft meestal gelijk.’** Dan is de controle goedkoop en zijn de uitzonderingen het punt. Auteursvelden falen vaker dan elk ander deel van een gegenereerde referentie, 17 van de 30 verzonnen items combineerden een echte titel met verkeerd auteurschap, verkeerde publicatie of verkeerd jaar, en 17 doken op in de proceedings van één enkel jaar. Nauwkeurigheid op de delen die u toevallig opmerkt zegt niets over de delen die u niet opmerkt.

**‘Mijn studenten weten niet genoeg om de output te beoordelen.’** Dat is de gevoeligheidsdrempel, en die is echt. Gousopoulos voorspelt dat verificatieonderwijs onder een vloer van domeinkennis faalt, en merkt op dat sommige domeinen een extern criterium leveren, natuurkunde, [[chemistry-education|scheikunde]], ecologie en epidemiologie onder andere, terwijl geschiedenis, literatuur en [[ethics|ethiek]] dat grotendeels niet doen. Onderwijs het domein en hang de controle eraan, of verwacht dat de controle een ritueel wordt.

**‘Dit is surveillance.’** Dat is het, als u inspanning beoordeelt of kijkt hoe studenten werken. Beoordeel het artefact tegen de sleutel, zeg welke feedback machinaal is gecontroleerd en welke door een mens is beoordeeld, en laat detectoren erbuiten.

## Wat u deze week kunt doen

**1.** Schrijf de twee beschrijvingen voor uw volgende opdracht: een correcte output en een plausibele maar foute. Dat is de sleutel waartegen de controle zich afwikkelt.

**2.** Voeg de voorspellingsregel toe. Eén zin, geschreven voordat het hulpmiddel wordt geopend, daarna vergeleken op disciplinaire gronden.

**3.** Vervang ‘controleer uw bronnen’ door ‘open de bron en bevestig de auteurs, de publicatie en het jaar’.

**4.** Stop acht ingebouwde fouten in een quiz die u al geeft, en kijk welke studenten ze vinden.

**5.** Beoordeel één verificatieartefact tegen de sleutel, en vertel de student welk deel van de controle faalde: de norm, het proces of de beslissing.

## Waar u verder kunt gaan

[[incorporating-ai-literacy|Hoe integreer ik AI-geletterdheid in mijn cursus?]] behandelt hoe u het begrip opbouwt dat deze pagina inzet, en [[ai-literacy-evidence|wat is het bewijs over interventies voor AI-geletterdheid in het hoger onderwijs?]] behandelt wat dat geletterdheidswerk waard is. [[reducing-over-reliance|Hoe voorkom ik dat studenten overmatig afhankelijk worden van AI?]] behandelt de ontwerpkant van studenten die op het hulpmiddel leunen, [[study-with-ai|hoe kan ik AI gebruiken om effectief te studeren en te leren?]] is de studentgerichte tegenhanger, en [[asynchronous-online-courses-ai|hoe ontwerpen en begeleiden we asynchrone online cursussen nu AI het werk kan doen?]] behandelt de versie van dit probleem zonder lesbijeenkomst waarin u een controle kunt inplannen. Over de feedback die studenten controleren, zie [[ai-feedback-quality]] en [[hallucination-risk]].
