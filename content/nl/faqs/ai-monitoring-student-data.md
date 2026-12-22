---
title: "Wat moeten onderwijsprofessionals weten over AI-monitoring en het verzamelen van studentgegevens?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
translation_of: "faqs/ai-monitoring-student-data"
source_updated: "2026-12-17T09:45:30-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

Stel dat uw vakgroepvoorzitter vroeg hoeveel studenten dit semester tijdens uw spreekuur langskwamen.

Dan zou u waarschijnlijk moeten schatten.

Wat als u een lijst moest geven van de studenten, met de vragen die ieder van hen u stelde?

Of een opname van elk gesprek? Een schatting van hoe angstig of verward elke student leek? Een voorspelling van hoe waarschijnlijk het was dat iemand uw vak niet zou halen?

Trouwens, als u uw studenten van tevoren had verteld dat u al deze informatie zou verstrekken, hoeveel van hen zouden dan bij u langs zijn gekomen?

Stel nu dat u een [[intelligent-tutoring|AI-tutor]] toevoegt aan uw online cursus. Wat uit het bovenstaande zou u graag op uw docentendashboard zien?

**Welke van die gegevens worden vastgelegd, ook als u nooit naar het dashboard kijkt?**

## Als u maar één minuut hebt

**Bepaal wat u voor een student anders zou doen als u die informatie had. Kijk dan hoeveel informatie u nodig hebt om dat te doen.**

Als 20 studenten uw AI-tutor vragen wat u bedoelt met „kritisch evalueren”, wilt u dan een voorbeeld geven? Hebt u hun namen nodig? Hun hele gesprekken? Een maat voor de frustratie van elke student?

Als een student wil dat u naar een bepaald gesprek kijkt, geef diegene dan een manier om het naar u te sturen.

Ik zou geautomatiseerde aandacht- en emotiescoring uitgeschakeld laten. Gebruik de hulpvragen van een student niet als bewijs tegen diegene bij het beoordelen, adviseren of nemen van toelatingsbeslissingen.

**Zullen studenten zich nog vrij voelen om hulp te vragen, fouten te maken en ideeën uit te proberen zodra ze weten wie er meekijkt?** Dat is een onderwijsvraag én een vraag over [[privacy|gegevensprivacy]].

## Wat volgen we eigenlijk?

We doen al [[learning-analytics|learning analytics]] sinds lang voor ChatGPT. U kunt informatie over studenten gebruiken om een cursus te verbeteren zonder AI. En u kunt [[ai-education|AI in uw onderwijs]] gebruiken zonder die informatie over individuele studenten te geven.

Stel bijvoorbeeld dat uw [[edtech-platform|learning management system]] meldt dat een student hoofdstuk 4 niet heeft geopend.

- **Wat is er vastgelegd?** Er is geen registratie dat de student op de link naar hoofdstuk 4 in uw cursus heeft geklikt.
- **Wat hebben we daaruit geconcludeerd?** De student heeft de leesstof niet gemaakt.
- **Wat hebben we daaraan gedaan?** We hebben deelnamepunten afgetrokken.

Wat als de student in de eerste week van het vak het hele lesboek had gedownload?

De software had een volkomen nauwkeurige registratie kunnen bijhouden. De fout zat bij ons. AI kan de laatste twee stappen ook automatiseren.

En stel dat de student de leesstof *niet* had gemaakt. Zou u anders reageren als u ontdekte dat de link naar hoofdstuk 4 niet werkte voor iedereen die een telefoon gebruikte?

## Welke soorten studentgegevens worden soms verzameld?

Wat een bepaalde tool **waarneemt, afleidt, opslaat en deelt**, kunnen vier verschillende dingen zijn. Deze voorbeelden komen uit verschillende producten en onderzoeksprojecten. Controleer welke functies uw instelling werkelijk gebruikt.

| Gegeven | Wat kan er worden verzameld of afgeleid? | Wat kan er misgaan, en wat zou u anders kunnen doen? |
| --- | --- | --- |
| Cursusactiviteit | Aanmeldingen, klikken, tijd op een pagina, videopauzes, aanwezigheid en discussiebijdragen. | Een pagina open laten staan kan eruitzien als uren studie. Vraag studenten om een idee uit de leesstof toe te passen. |
| Werk en oefening van studenten | Antwoorden, onjuiste pogingen, verzoeken om hints, concepten, herzieningen, code en feedback. | Elke fout tegen studenten laten tellen, geeft ze een vrij goede prikkel om elders te oefenen. Vertel welke pogingen meetellen en houd oefening gescheiden van beoordeling. |
| Gesprekken en bestanden | Prompts, antwoorden, chattitels, audio, transcripties, geüploade papers, foto's en documenten. | Een student kan een beperking, een familieprobleem of persoonlijke informatie van iemand anders noemen. Laat de student een geselecteerd gesprek delen. Controleer wie de rest kan opvragen. |
| Schrijf- en computeractiviteit | Typeritme, pauzes, geplakte tekst, bewerkingen, wisselen tussen vensters en schermopnames. | Een student kan offline schrijven, dicteren of een goedgekeurd naslagwerk openslaan. Vraag naar het werk voordat u conclusies trekt over het auteurschap. |
| Account-, apparaat- en locatiegegevens | E-mailadressen, IP-adressen, apparaat-ID's, cookies, aanmeldtijden en soms locatie- of campus-wifi-gegevens. | Gegevens die zijn verzameld om een verbinding te verhelpen, kunnen worden gecombineerd om iemands bewegingen te volgen. Beperk de toegang en sluit onverwante toepassingen uit. |
| Examenomgeving | Webcam- en microfoonopnamen, kamerscans, stemmen op de achtergrond en andere mensen die toevallig thuis zijn. | Een huisgenoot is nooit ingeschreven voor uw vak. Overweeg een begeleide optie op de campus of een andere manier om de vaardigheid te tonen. |
| Identiteits- en biometrische gegevens | ID-foto's, gezichtsherkenning of een numerieke representatie van een gezicht of stem om iemand te herkennen. | Een mislukte match kan een student buitensluiten van een examen. Bied een andere manier om de identiteit snel te verifiëren. Vraag of het systeem een herbruikbare biometrische registratie bewaart. |
| Aandacht en emotie | Blik, hoofdbewegingen, gezichtsuitdrukkingen, stem of woordkeuze om verveling, angst, aandacht of verwarring te schatten. | Naar beneden kijken om een som op papier uit te werken kan op onoplettendheid lijken. Vraag studenten u te laten zien hoe ze het probleem hebben aangepakt. |
| Fysiologische signalen | Hartslag, huidgeleiding of, in sommige onderzoeksopstellingen, elektrische hersenactiviteit gemeten met [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Een verandering in opwinding heeft vele mogelijke verklaringen. Vraag welke onderwijsbeslissing het verzamelen van een lichamelijk signaal überhaupt rechtvaardigt. |
| Gecombineerde gegevens en voorspellingen | Cijfers, inschrijvingsgeschiedenis, adviesnotities en gegevens over studiefinanciering gecombineerd met activiteitsgegevens om uitval te voorspellen of een vak aan te bevelen. | Een schatting kan een student volgen naar een ander vak of de aanbeveling van een studieadviseur beïnvloeden. Toon het bewijs, laat studenten het corrigeren en geef aan wanneer de voorspelling verloopt. |

Wat dacht u van ras, leeftijd, beperking of moedertaal? U kunt een goede reden hebben om te controleren of een systeem de ene groep studenten vaker markeert dan de andere. Geef de mensen die die analyse mogen doen alleen de informatie die ze nodig hebben. Dat betekent niet dat de tutoringsoftware de beperkingsstatus van een student moet kennen om een hint te kunnen geven.

Een gemakkelijk over het hoofd geziene bron van studentgegevens bent **u**. Hebt u ooit de e-mail, discussiebijdrage of opdracht van een student in een AI-tool geplakt om u te helpen antwoorden?

Zelfs als u de naam weghaalt, hoe anoniem is een e-mail van de enige student in uw klinische avondgroep van dinsdag die vorige week de ronde miste? U kunt om hulp vragen bij het uitleggen van het inhaalbeleid met een verzonnen voorbeeld.

## Hoe kan ik learning analytics gebruiken om mijn onderwijs te verbeteren?

Stel dat u uw groep vraagt hoeveel een lesboek van \$100 kost als de prijs eerst 20% stijgt en daarna 20% daalt.

Heel wat studenten antwoorden \$100.

Ik zou graag willen weten waarom. Hier is een prompt die u een AI-assistent kunt geven zonder die toegang tot het cijferboek te geven.

> Mijn studenten denken dat een prijsstijging van 20% gevolgd door een daling van 20% de prijs onveranderd laat. Suggereren twee mogelijke verklaringen voor hun antwoord en één vraag die mij kan helpen ze van elkaar te onderscheiden.

Denken studenten bijvoorbeeld dat de twee percentages elkaar automatisch opheffen, of hebben ze moeite met het berekenen van het tweede percentage?

Probeer te vragen: „Wat is 20% van \$120?”

Laat studenten nu uitleggen waarom de prijs met \$20 steeg en met \$24 daalde, waardoor u een lesboek van \$96 overhoudt. Probeer een week later een soortgelijke vraag met een loonsverhoging en een loonsverlaging.

U hebt zojuist informatie over uw studenten gebruikt om de effectiviteit van *uw onderwijs* te beoordelen.

In [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|een onderzoek naar het ASSISTments-wiskundetutoringssysteem]] moedigden onderzoekers willekeurig gekozen docenten aan om een opdrachtrapport te bekijken. Ze vonden aanwijzingen dat het bekijken van het rapport meer studenten hielp de volgende opdracht af te ronden. Op de leermaat van het onderzoek vonden ze geen betrouwbare verbetering.

Als u een individuele student moet bereiken, welk bericht zou u dan liever ontvangen?

> Ons systeem voor vroegtijdige waarschuwing heeft u geïdentificeerd als een afgehaakte student met een hoog risico op falen.

> Ik zie uw eerste opdracht niet in het cijferboek. Als u die hebt ingediend, laat het me dan weten zodat ik kan nagaan wat er is gebeurd. Als u moeite hebt om op gang te komen, zou het helpen om de eerste vraag samen door te nemen?

Trouwens, had u AI nodig om het tweede bericht te sturen?

## Wat als het systeem voor vroegtijdige waarschuwing 90% nauwkeurig is?

Stel dat we een systeem hebben geëvalueerd met de gegevens van vorig semester. We gaven het alleen informatie die een week voordat een opdracht moest worden ingeleverd beschikbaar zou zijn geweest. Van de 100 studenten misten 10 de opdracht.

Het systeem identificeert 90% van de studenten die deze misten correct en 90% van degenen die deze inleverden.

**Van de gemarkeerde studenten, hoeveel hebben de opdracht daadwerkelijk gemist?**

| Wat er gebeurde | Gemarkeerd | Niet gemarkeerd |
| --- | ---: | ---: |
| Opdracht gemist | 9 | 1 |
| Opdracht ingeleverd | 9 | 81 |

**De helft.** Negen van de 18 waarschuwingen waren vals alarm. Het systeem miste ook één student die baat had kunnen hebben bij wat hulp.

Er is nog een manier om 90% nauwkeurig te zijn. Voorspel dat *iedereen* de opdracht zal inleveren.

Dit zijn verzonnen getallen. Vraag uw leverancier dezelfde tabel in te vullen met gegevens uit cursussen zoals de uwe. Vraag wie onnodig wordt gemarkeerd en wie over het hoofd wordt gezien. In [[fairness-theatre-early-warning-systems-2026|een preprint met 168.550 dossiers van een hogeschool in Ontario]] probeerden onderzoekers zes manieren om een gereconstrueerd systeem voor vroegtijdige waarschuwing eerlijker te maken. Sommige wijzigingen verplaatsten fouten van de ene groep naar de andere. Geen enkele loste het probleem consistent op.

Zou u die 18 waarschuwingen gebruiken om een herinnering te sturen? Om een waarschuwing in het adviesdossier van elke student te zetten? Om een andere studierichting aan te bevelen?

Trouwens, hoeveel zou het kosten om alle 100 studenten eraan te herinneren dat de opdracht bijna moet worden ingeleverd?

Zodra u studenten gaat benaderen, ontstaat er nog een complicatie. Als een student de opdracht inlevert *omdat* u contact met diegene opnam, was dat dan vals alarm? Vergelijk de nieuwe aanpak met uw gebruikelijke benadering. Zoek uit wie tijdig nuttige hulp kreeg, wie het werk voltooide en wat ze leerden. Houd een manier open voor studenten om om hulp te vragen, of ze nu gemarkeerd zijn of niet.

## Zou het niet helpen om te weten wanneer studenten in de war zijn?

Zeker. Ik zou ook willen weten *waar* ze in de war over zijn.

Stel dat u een student observeert die een wiskundeprobleem oplost. De student fronst, kijkt weg en stopt met typen. Moet de AI-tutor onderbreken? Een hint geven? Het probleem makkelijker maken?

Wat als de student op het punt stond het zelf te doorzien?

Een manier om daarachter te komen is de student een keuze geven.

> Wilt u een hint, een vergelijkbaar voorbeeld of wat meer tijd?

Dat kunt u doen zonder de webcam aan te zetten.

[[affective-computing|Affectieve computing]] omvat pogingen om gevoelens af te leiden uit gezichtsuitdrukkingen, stem en gedrag. Met [[sensor-and-gaze-analytics|eye-tracking]] kan worden geschat waar u hebt gekeken. Wat zou er nodig zijn om vast te stellen [[student-engagement|of u betrokken was]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] stelt een vraag die het overwegen waard is. Wiens manier van interesse, ongemak of respect tonen hebben we het systeem leren herkennen? Hoe comfortabel zou u het vinden als uw participatiecijfer ervan afhing of u de verwachte hoeveelheid oogcontact maakt?

En de camera zelf kan veranderen wat u probeert te observeren. In [[fernando-multi-agent-scaffolding-articulation-gap-2026|een onderzoek met 31 studenten die technische sollicitatiegesprekken oefenden]], gaf ongeveer een derde aan zich opgelaten te voelen nu de webcam hun reacties monitorde.

Er zijn nog twee andere vragen die we naar mijn idee geneigd zijn te verwarren.

- Vertrouwt u de AI-tutor om u met Engels te helpen?
- Vertrouwt u erop dat hij kan achterhalen hoe u zich voelt en die informatie aan uw docent doorgeeft?

In [[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi's enquête onder 112 eerstejaarsstudenten]] na een demonstratie van 15 minuten zagen studenten mogelijke voordelen en uitten ze zorgen over emotionele privacy. Meer privacyzorgen gingen samen met minder vertrouwen in de interpretaties van de software. Dit was een onderzoek naar de percepties van studenten. Het testte niet of de software kon vaststellen hoe iemand zich voelde.

In [[huang-trust-emotions-agency-ai-language-2026|een andere enquête onder 732 taalleerders]] ging meer vertrouwen in AI-feedback samen met het gevoel meer grip op het eigen leren te hebben. Wat zou er met dat vertrouwen gebeuren als u emotionele monitoring toevoegde aan een tool die studenten al nuttig vonden?

## Wat als ik me zorgen maak over spieken?

Stel dat uw [[remote-proctoring|online proctoringdienst]] meldt dat een student tijdens een examen 14 keer naast het scherm keek.

**Hoe vaak zou een eerlijke student naast het scherm kijken?**

Had u kladpapier toegestaan? Waar stond de rekenmachine van de student? Kon diegene de hele vraag lezen zonder te scrollen? Hebt u geprobeerd het examen zelf onder dezelfde omstandigheden te maken?

[[harerimana-remote-proctoring-nursing-scoping-2026|Een review van remote proctoring in de verpleegkundeopleiding]] beschrijft de reeks gegevens die deze systemen verzamelen. Nagaan wie een examen aflegt en alles vastleggen wat er twee uur lang in iemands slaapkamer gebeurt, zijn twee afzonderlijke beslissingen.

Ik zou een proctoring-signaal ongeveer behandelen zoals ik dat zou doen met de score van een [[ai-detection|AI-schrijfdector]]. Ik zou geen van beide als bewijs van wangedrag gebruiken. Controleer het relevante bewijs, leg de zorg privé uit en geef de student de gelegenheid te reageren voordat u een besluit neemt. Zorg voor een tijdige mogelijkheid tot bezwaar bij iemand die de uitkomst kan wijzigen en het dossier kan corrigeren.

Als u wilt nagaan of studenten een labuitslag kunnen interpreteren, probeer ze dan een iets andere uitslag te geven en te vragen wat zij, als er al iets is, in hun interpretatie zouden veranderen. Dat is een vraag over [[assessment-validity|wat de toets eigenlijk meet]].

## We slaan de chat niet op. Wat kan iemand anders dan te weten komen?

Stel dat de titel van het gesprek van een student „Hoe vertel ik mijn docent dat ik in mijn auto woon?” is.

Hoeveel van het gesprek zou u moeten lezen?

In [[bekos-contextual-leakage-ai-chat-platforms-2026|een preprint uit 2026 over een audit van 42 AI-chatwebsites]] ontdekten onderzoekers dat 21 gesprekstitels naar trackers van derden stuurden. Negen stuurden de werkelijke tekst van prompts. Ze testten een mix van algemene en gespecialiseerde sites, waaronder onderwijstools, waarbij toestemming voor tracking was geaccepteerd. De versie van uw instelling kan anders zijn ingesteld. Vraag uw IT-medewerkers het met een testaccount te controleren.

En wat als het bedrijf de chat verwijdert maar een samenvatting, een schatting van de financiële situatie van de student of een risicoscore bewaart die deels op dat gesprek is gebaseerd?

**Een afleiding over een student is ook informatie over de student.** Neem die mee wanneer u vraagt wie toegang heeft, wat er wordt gecorrigeerd en wat er wordt verwijderd.

Er kleeft hier een ethisch probleem aan, ook als elk woord juist is en de informatie veilig is opgeslagen. Een student wil dat gesprek misschien best delen met iemand die kan helpen onderdak te vinden. Zou diegene willen dat het ook wordt gedeeld met de docent die beslist wie een felbegeerde stage krijgt?

## Hebben de studenten hiermee niet ingestemd?

Wat gebeurt er als ze op „Ik ben het er niet mee eens” klikken?

Als het antwoord is dat ze de opdracht niet kunnen afmaken, wat hebt u dan ontdekt over hun bereidheid om gemonitord te worden?

In [[karran-multi-stakeholder-responsible-ai-2025|een onderzoek onder 1.198 studenten, docenten en ouders]] beoordeelden deelnemers vier toepassingen van AI, waaronder vragen beantwoorden, tutoring, beoordelen en emotionele ondersteuning bieden. Wat mensen acceptabel vonden, verschilde per toepassing en per wie er werd gevraagd. Ik zou voorzichtig zijn met een campussenquête die simpelweg vroeg of mensen „AI in onderwijs” steunden.

Geef studenten inspraak in wat er wordt gedeeld. In [[ko-hughes-vsd-student-centered-its-2026|een tutoringproject aan een community college]] wilden studenten controle over wat hun docenten konden zien. Docenten wilden genoeg informatie om te kunnen helpen. Een ontwerp dat ik zou proberen is een knop **„Deel deze vraag met mijn docent”**. Laat studenten precies zien wat er wordt verzonden, laat ze het bewerken en vertel wanneer ze een antwoord kunnen verwachten.

Dat is ook een manier om [[help-seeking|hulpzoekgedrag]] te stimuleren en studenten wat [[agency|controle over hun leren]] te geven. Als ik moet afvragen of het stellen van een vraag mijn cijfer verlaagt, besluit ik het misschien maar voor me te houden.

### Wat zou ik mijn studenten kunnen vertellen?

Hier is een hypothetisch voorbeeld voor een optionele oefentool. Controleer elke belofte, ook de 30 dagen, voordat u het voor uw groep aanpast.

> U kunt oefenen zo vaak u wilt. Ik kan zien welke vragen de groep het moeilijkst vond. Ik kan uw individuele gesprekken niet zien, tenzij u ervoor kiest een deel ervan naar mij te sturen. Uw oefenpogingen en verzoeken om hints tellen niet mee voor uw cijfer.
>
> Het bedrijf dat de tutor beheert, bewaart chats 30 dagen om problemen te verhelpen. De supportmedewerkers kunnen ze zien. Laat namen en persoonlijke gegevens weg. U kunt in plaats daarvan de oefenopgaven en antwoorduitleg in de cursus gebruiken, zonder gevolgen voor uw cijfer.
>
> Als u hulp wilt, denkt dat een registratie onjuist is of meer wilt weten over wat er wordt opgeslagen, stuur mij dan een privébericht via de cursus.

Als u een deel van die uitleg niet kunt invullen, hebt u zojuist een vraag gevonden om te stellen voordat u de tool opdraagt.

## Wat zou ik vragen aan de mensen die de software ontwikkelen of inkopen?

Ik zou hen vragen om **één verzonnen vraag van een student te volgen vanaf het moment dat die wordt getypt tot die wordt verwijderd**. Gebruik een testaccount. Open de weergave van de student, die van de docent en die van de beheerder. Zoek vervolgens uit wat het bedrijf en eventuele andere bedrijven die het inschakelt kunnen zien.

[[tettegah-beets-responsible-ai-2026|Tettegah's voorgestelde BEETS-kader]] verbindt [[bias-mitigation|bias]], [[equity-in-ai-education|rechtvaardigheid]], [[ethics|ethische verantwoording]], [[trust|vertrouwen van studenten]] en beveiliging. Zo zou ik het toepassen op een AI-tutor die studenten markeert die steeds vaker om hulp vragen.

| Kwestie | Wat ik zou vragen |
| --- | --- |
| Bias | Verandert het markeren als iemand dezelfde vraag in een tweede taal stelt, dicteert of er langer over doet om te typen? Test het. |
| Rechtvaardigheid | Wie krijgt als gevolg daarvan een tutor? Wie wordt naar makkelijker werk verwezen? Wat gebeurt er met worstelende studenten die nooit inloggen? |
| Ethiek | We hebben studenten aangemoedigd om hulp te vragen. Hebben we ook besloten dat een toelatingscommissie mocht zien hoe vaak ze dat deden? Wie zou zo'n wijziging kunnen goedkeuren? |
| Vertrouwen | Kunnen studenten achterhalen waarom ze zijn gemarkeerd, bezwaar maken en zien wat eraan is gedaan? Zouden ze de volgende vraag stellen? |
| Beveiliging | Kan een docent in een andere sectie, een voormalige medewerker of iemand met een doorgestuurde link het dossier zien? Wat gebeurt er met gedownloade kopieën? |

**Als u onderwijs geeft of cursussen ontwerpt**, probeer de activiteit dan als student. Schakel onnodige monitoring uit. Zorg ervoor dat het weigeren van een optionele functie studenten een vergelijkbare manier laat om deel te nemen, met dezelfde studiepunten, deadlines en toegang tot hulp. Handhaaf individuele aanpassingen.

**Als u onderwijssoftware ontwikkelt**, scheid dan de informatie die nodig is om nu een hint te geven van wat er over een persoon wordt opgeslagen. Verwerk de informatie waar mogelijk op het apparaat van de student en gooi die na gebruik weg. Controleer logs, trackers van derden en exports op kopieën. Houd optionele monitoring standaard uit. Laat gebruikers bekijken wat het systeem heeft afgeleid en om correctie vragen. Test wat er gebeurt na een correctie. Zet de automatische update van morgen het foutieve label direct weer terug?

**Als u een programma beheert of software inkoopt**, leg in het contract vast wie elk type gegevens mag gebruiken, voor welk doel en voor hoe lang. Sluit advertenties en ongeoorloofd hergebruik voor modeltraining of onderzoek uit. Neem onderaannemers, melding van incidenten, back-ups, exports en verwijdering aan het einde van het contract mee. Vraag iemand de verwijdering te demonstreren. Begroot tijd voor medewerkers om waarschuwingen te beoordelen en studenten te antwoorden.

**Als u een waarschuwing beoordeelt**, kijk dan waar mogelijk eerst naar het onderliggende werk voordat u de aanbeveling van de AI leest. [[human-in-the-loop-ai|Menselijke beoordeling]] levert niet veel op als de beoordelaar vijf seconden, een rood icoon en geen bevoegdheid heeft om het er niet mee eens te zijn.

### Wat dient er te gelden vanuit wetgeving en instellingsbeleid?

Controleer met de privacy-, [[accessibility|digitale toegankelijkheids]]- en juridische medewerkers van uw instelling welke [[regulation|regels gelden waar u onderwijs geeft]]. Vraag welke dossiers moeten worden bewaard, welke toepassingen zijn toegestaan en wanneer studenten of [[parents-and-families|families]] moeten worden geïnformeerd of om toestemming moet worden gevraagd. Houd verplichte dossiers gescheiden van optionele monitoring. Als u met kinderen werkt, leg de praktijk dan aan hen uit in termen die zij begrijpen, ook wanneer een volwassene de beslissing neemt.

In de VS begint u met de [bronnen over privacy van studenten en onderwijstechnologie](https://studentprivacy.ed.gov/privacy-and-education-technology) van het Department of Education over FERPA en de [richtlijnen van de Federal Trade Commission over de online privacy van kinderen en scholen onder COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). In de Europese Unie verbiedt [artikel 5(1)(f) van de AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) het gebruik van AI om emoties af te leiden uit biometrische gegevens in onderwijsinstellingen, met beperkte uitzonderingen voor medische of veiligheidsredenen.

Uw instelling kan er ook voor kiezen een praktijk uit te sluiten in haar [[educational-policy-ai|AI-beleid]], ook waar die wettelijk is toegestaan.

## Nog één laatste vraag

Stel dat het aantal studenten dat uw AI-tutor om hulp vraagt halveert in de week nadat u hun hebt verteld dat u hun gesprekken kunt lezen.

Werden uw studenten plotseling beter in het vak?

Als u een nieuw systeem evalueert, vraag studenten dan ook privé wat ze zijn *gestopt* met doen. Betrek ook studenten die ermee zijn gestopt. Spreek van tevoren af wie op de antwoorden kan handelen. Als monitoring studenten ervan weerhoudt te oefenen, vragen te stellen of toe te geven dat ze in de war zijn, schakel het dan uit terwijl u onderzoek doet.

Betrek studenten bij de beslissing [[governance|wat er met hun gegevens gebeurt]]. Net als bij uw spreekuur is een goed beginpunt [[pedagogical-safety|het veilig maken om een vraag te stellen]].

## Waar u verder kunt gaan

- [[ai-bias-fairness-education|Hoe komen bias en oneerlijkheid van AI in het onderwijs naar voren, en wat kunnen we eraan doen?]]
- [[ai-anxiety-wellbeing|Hoe beïnvloedt AI de angst en het welzijn van studenten, en wat kunnen we eraan doen?]]
- [[should-we-use-ai-detectors|Moeten we AI-detectoren gebruiken?]]
- [[adopting-ai-options-and-issues|Welke opties en aandachtspunten zijn er bij de invoering van AI-tools?]]
- [[institutional-ai-policy|Hoe schrijven en implementeren we een instellingsbreed AI-beleid?]]
- [[checking-whether-educational-ai-works|Hoe weten we of een educatieve AI correct werkt en niet alleen goed scoort?]]
- [[equity-ethics-pedagogical-safety-research|Hoe moet onderzoek naar AI in het onderwijs rechtvaardigheid, toegankelijkheid, privacy, ethiek en pedagogische veiligheid meenemen?]]
