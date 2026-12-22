---
title: "Hvad bør undervisere vide om AI-overvågning og indsamling af studerendes data?"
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
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
source_updated: "2026-12-17T09:45:30-05:00"
translation_of: faqs/ai-monitoring-student-data
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Forestil dig, at din afdelingsleder spurgte, hvor mange studerende der kom forbi dig i din træffetid i dette semester.

Du ville måske være nødt til at gætte.

Hvad hvis du blev bedt om at give en liste over de studerende sammen med de spørgsmål, hver enkelt stillede dig?

Hvad med en optagelse af hver samtale? Et skøn over, hvor angst eller forvirret hver studerende virkede? En forudsigelse af, hvor sandsynligt det var, at hver enkelt ville dumpe dit kursus?

For øvrigt: hvis du på forhånd havde fortalt dine studerende, at du ville udlevere alle disse informationer, hvor mange af dem ville så være kommet forbi?

Forestil dig nu, at du tilføjer en [[intelligent-tutoring|AI-tutor]] til dit onlinekursus. Hvilket af ovenstående ville du ønske at se på dit underviser-dashboard?

**Hvilke af disse ting vil blive registreret, selv hvis du aldrig ser på dashboardet?**

## Hvis du kun har et minut

**Beslut, hvad du ville gøre anderledes for en studerende, hvis du havde informationen. Se derefter, hvor lidt information du behøver for at gøre det.**

Hvis 20 studerende spørger din AI-tutor, hvad du mener med »kritisk evaluere«, vil du måske give et eksempel. Har du brug for deres navne? Hele deres samtaler? En måling af hver studerendes frustration?

Hvis en studerende gerne vil have dig til at se på en bestemt udveksling, så giv vedkommende en måde at sende den til dig.

Jeg ville lade automatisk score for opmærksomhed og følelser være slået fra. Brug ikke en studerendes henvendelser om hjælp som bevismateriale imod vedkommende, når du giver karakter, vejleder eller træffer optagelsesbeslutninger.

**Vil studerende stadig føle sig trygge ved at bede om hjælp, lave fejl og afprøve idéer, når de ved, hvem der kigger med?** Det er et pædagogisk spørgsmål såvel som et spørgsmål om [[privacy|databeskyttelse]].

## Hvad overvåger vi egentlig?

Vi har lavet [[learning-analytics|læringsanalyse]] længe før ChatGPT. Du kan bruge informationer om studerende til at forbedre et kursus uden AI. Og du kan bruge [[ai-education|AI i din undervisning]] uden at give den nogen informationer om enkelte studerende.

Antag for eksempel, at dit [[edtech-platform|learning management system]] rapporterer, at en studerende ikke har åbnet kapitel 4.

- **Hvad blev registreret?** Der er ingen registrering af, at den studerende åbnede linket til kapitel 4 i dit kursus.
- **Hvad konkluderede vi?** Den studerende læste ikke teksten.
- **Hvad gjorde vi ved det?** Vi trak point fra for deltagelse.

Hvad hvis den studerende hentede hele lærebogen i den første uge af semesteret?

Softwaren kunne have ført en fuldstændig præcis registrering. Det var os, der leverede fejlen. AI kan automatisere de sidste to trin også.

Og antag, at den studerende *ikke* læste teksten. Ville du reagere anderledes, hvis du fandt ud af, at linket til kapitel 4 var i stykker for alle, der brugte en telefon?

## Hvilke slags studerendedata bliver der nogle gange indsamlet?

Det, et bestemt værktøj **observerer, udleder, gemmer og deler**, kan være fire forskellige ting. Eksemplerne stammer fra forskellige produkter og forskningsprojekter. Undersøg, hvilke funktioner din institution faktisk bruger.

| Data | Hvad kan blive indsamlet eller udledt? | Hvad kan gå galt, og hvad kunne du gøre anderledes? |
| --- | --- | --- |
| Kursusaktivitet | Logins, klik, tid på en side, videopause, fremmøde og diskussionsindlæg. | At lade en side stå åben kan se ud som flere timers læsning. Bed de studerende om at anvende en idé fra teksten. |
| Studerendes arbejde og øvelse | Svar, forkerte forsøg, anmodninger om hints, udkast, revisioner, kode og feedback. | Hvis hver fejl tælles imod de studerende, får de en ganske god tilskyndelse til at øve sig andre steder. Fortæl dem, hvilke forsøg der tæller, og hold øvelse adskilt fra karaktergivning. |
| Samtaler og filer | Prompter, svar, chattitler, lyd, transskriptioner, uploadede opgaver, billeder og dokumenter. | En studerende kan nævne et handicap, et familieproblem eller en andens personlige oplysninger. Lad den studerende dele en udvalgt udveksling. Undersøg, hvem der kan hente resten. |
| Skrivning og computeraktivitet | Skriverytme, pauser, indsat tekst, redigeringer, vindueskift og skærmbilleder. | En studerende kan skrive offline, bruge diktering eller skifte til en godkendt kilde. Spørg ind til arbejdet, før du drager konklusioner om forfatterskab. |
| Konto-, enheds- og placeringsoplysninger | E-mailadresser, IP-adresser, enhedsidentifikatorer, cookies, logintider og nogle gange lokaliserings- eller campus-Wi-Fi-registreringer. | Registreringer, der indsamles for at fejlfinde en forbindelse, kan kombineres for at spore en persons bevægelser. Begræns adgangen, og udeluk ikke-relaterede anvendelser. |
| Eksamensomgivelser | Optagelser fra webcam og mikrofon, rumscanninger, baggrundsstemmer og andre mennesker, der tilfældigvis er hjemme. | En bofælle er aldrig tilmeldt dit kursus. Overvej en overvåget mulighed på campus eller en anden måde at demonstrere kompetencen på. |
| Identitets- og biometriske data | ID-fotos, ansigtsmatchning eller en numerisk repræsentation af et ansigt eller en stemme, der bruges til at genkende en person. | Et mislykket match kan låse en studerende ude af en eksamen. Giv en anden måde at verificere identiteten hurtigt på. Spørg, om systemet gemmer en genbrugelig biometrisk registrering. |
| Opmærksomhed og følelser | Blik, hovedbevægelser, ansigtsudtryk, stemme eller ordvalg, der bruges til at skønne kedsomhed, angst, opmærksomhed eller forvirring. | At se ned for at regne en opgave på papir kan se ud som uopmærksomhed. Bed de studerende vise dig, hvordan de gik til opgaven. |
| Fysiologiske signaler | Puls, hudledningsevne eller, i nogle forskningssammenhæng, elektrisk aktivitet i hjernen registreret med [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | En ændring i arousal har mange mulige forklaringer. Spørg, hvilken pædagogisk beslutning der overhovedet berettiger indsamling af et kropssignal. |
| Kombinerede registreringer og forudsigelser | Karakterer, tilmeldingshistorik, vejledningsnotater og oplysninger om økonomisk støtte kombineret med aktivitetsdata for at forudsige frafald eller anbefale et kursus. | Et skøn kan følge en studerende ind i et andet kursus eller påvirke en vejleders anbefaling. Vis evidensen, lad de studerende rette den, og angiv, hvornår forudsigelsen udløber. |

Hvad med race, alder, handicap eller modersmål? Du kan have god grund til at undersøge, om et system markerer én gruppe studerende oftere end en anden. Giv kun de personer, der er autoriseret til at udføre den analyse, de informationer, de har brug for. Det betyder ikke, at tutorsoftwaren skal kende en studerendes handicapstatus for at tilbyde et hint.

En let overset kilde til studerendedata er **dig**. Har du nogensinde indsat en studerendes e-mail, diskussionsindlæg eller opgave i et AI-værktøj for at få hjælp til at svare?

Selv efter at du har fjernet navnet, hvor anonymt er et brev fra den eneste studerende i din tirsdag aften kliniske gruppe, der missede sidste uges praktik? Du kunne bede om hjælp til at forklare reglerne for indhentning ved hjælp af et fiktivt eksempel.

## Hvordan kan jeg bruge læringsanalyse til at forbedre min undervisning?

Antag, at du spørger din klasse, hvad en lærebog til \$100 vil koste, hvis prisen stiger 20 %, og derefter falder 20 %.

En hel del svarer \$100.

Jeg ville være interesseret i at vide hvorfor. Her er en prompt, du kunne give en AI-assistent uden at give den karakterbogen.

> Mine studerende tror, at en stigning på 20 % efterfulgt af et fald på 20 % lader prisen være uændret. Foreslå to mulige forklaringer på deres svar og ét spørgsmål, der kan hjælpe mig med at skelne dem fra hinanden.

For eksempel: tror de studerende, at de to procenter automatisk ophæver hinanden, eller har de svært ved at beregne den anden procentdel?

Prøv at spørge: »Hvad er 20 % af \$120?«

Lad nu de studerende forklare, hvorfor prisen steg med \$20 og faldt med \$24, så du står med en lærebog til \$96. Prøv en uge senere et lignende spørgsmål med en lønforhøjelse og en lønnedgang.

Du har netop brugt informationer om dine studerende til at vurdere effektiviteten af *din undervisning*.

I [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|et studie af matematiktutorsystemet ASSISTments]] opmuntrede forskerne tilfældigt nogle lærere til at se en opgavrapport. De fandt evidens for, at det at se rapporten hjalp flere studerende med at færdiggøre den næste opgave. De fandt ingen pålidelig forbedring på studiets mål for læring.

Hvis du faktisk har brug for at kontakte en enkelt studerende, hvilken besked vil du helst modtage?

> Vores tidlige varslingssystem har identificeret dig som en uengageret studerende med høj risiko for at dumpe.

> Jeg kan ikke se din første opgave i karakterbogen. Hvis du har afleveret den, så skriv til mig, så jeg kan undersøge, hvad der skete. Hvis du har svært ved at komme i gang, vil det så hjælpe at gennemgå det første spørgsmål sammen?

For øvrigt: havde du brug for AI til at sende den anden besked?

## Hvad hvis det tidlige varslingssystem er 90 % nøjagtigt?

Antag, at vi evaluerede et system ved hjælp af sidste semesters registreringer. Vi gav det kun informationer, der ville have været tilgængelige en uge før en opgaves frist. Af 100 studerende missede 10 opgaven.

Systemet identificerer korrekt 90 % af de studerende, der missede den, og 90 % af dem, der afleverede den.

**Af de studerende, der blev markeret, hvor mange havde så faktisk misset opgaven?**

| Hvad skete der | Markeret | Ikke markeret |
| --- | ---: | ---: |
| Missede opgaven | 9 | 1 |
| Afleverede den | 9 | 81 |

**Halvdelen.** Ni af de 18 advarsler var falske alarmer. Systemet overså også én studerende, der måske kunne have haft nytte af lidt hjælp.

Her er en anden måde at være 90 % nøjagtig. Forudsig, at *alle* afleverer opgaven.

Tallene er opdigtede. Bed din leverandør om at udfylde den samme tabel med data fra kurser som dit. Spørg, hvem der bliver markeret unødigt, og hvem der bliver overset. I [[fairness-theatre-early-warning-systems-2026|et preprint, der bruger 168.550 registreringer fra et college i Ontario]], afprøvede forskerne seks måder at gøre et rekonstrueret tidligt varslingssystem mere retfærdigt. Nogle ændringer flyttede fejl fra én gruppe til en anden. Ingen løste problemet konsekvent.

Ville du bruge de 18 advarsler til at sende en påmindelse? Til at sætte en advarsel i hver studerendes vejledningsjournal? Til at anbefale et skift af hovedfag?

For øvrigt: hvad ville det koste at minde alle 100 studerende om, at opgaven skal afleveres?

Når du begynder at kontakte studerende, er der en anden komplikation. Hvis en studerende afleverer opgaven, *fordi* du kontaktede vedkommende, var det så en falsk alarm? Sammenlign den nye tilgang med din sædvanlige opsøgning. Find ud af, hvem der fik nyttig hjælp i tide, hvem der færdiggjorde arbejdet, og hvad de lærte. Behold en måde, hvorpå studerende kan bede om hjælp, uanset om de blev markeret.

## Ville det ikke hjælpe at vide, hvornår studerende er forvirrede?

Jo da. Jeg ville også gerne vide, *hvad* de er forvirrede over.

Antag, at du ser en studerende regne en matematikopgave. Den studerende rynker panden, kigger væk og holder op med at skrive. Skal AI-tutoren afbryde? Give et hint? Gøre opgaven lettere?

Hvad hvis den studerende var lige ved at finde ud af det?

En måde at finde ud af det er at give den studerende et valg.

> Vil du have et hint, et lignende eksempel eller lidt mere tid?

Det kan du gøre uden at tænde for webcammet.

[[affective-computing|Affektiv databehandling]] omfatter forsøg på at udlede følelser fra ansigtsudtryk, stemme og adfærd. [[sensor-and-gaze-analytics|Øjensporing]] kan skønne, hvor du kiggede hen. Hvad ville der til for at fastslå, [[student-engagement|om du var engageret]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] rejser et spørgsmål, der er værd at overveje. Hvis måde at udtrykke interesse, ubehag eller respekt på lærte vi systemet at genkende? Hvor komfortabelt ville du have det med, at din deltagelseskarakter afhænger af at have den forventede mængde øjenkontakt?

Og selve kameraet kan ændre det, du forsøger at observere. I [[fernando-multi-agent-scaffolding-articulation-gap-2026|et studie af 31 studerende, der øvede tekniske samtaler]], oplyste omkring en tredjedel, at de følte sig selvbevidste, når webcammet overvågede deres reaktioner.

Der er to andre spørgsmål, som jeg tror, vi har tendens til at forveksle.

- Stoler du på, at AI-tutoren kan hjælpe dig med engelsk?
- Stoler du på, at den kan finde ud af, hvordan du har det, og rapportere den information til din underviser?

I [[ironsi-emotional-data-privacy-ai-elt-2026|Ironsis spørgeskemaundersøgelse blandt 112 førsteårsstuderende]] efter en 15 minutters demonstration så de studerende potentielle fordele og udtrykte bekymring om følelsesmæssigt privatliv. Større bekymringer om privatliv hang sammen med mindre tillid til softwarens fortolkninger. Dette var et studie af de studerendes opfattelser. Det testede ikke, om softwaren kunne se, hvordan nogen havde det.

I [[huang-trust-emotions-agency-ai-language-2026|en anden undersøgelse blandt 732 sproglørere]] hang større tillid til AI-feedback sammen med at føle sig mere i kontrol over sin egen læring. Hvad ville der ske med den tillid, hvis du tilføjede følelsesmæssig overvågning til et værktøj, som de studerende allerede fandt hjælpsomt?

## Hvad hvis jeg er bekymret for snyd?

Antag, at din [[remote-proctoring|online eksamensovervågning]] rapporterer, at en studerende kiggede væk fra skærmen 14 gange under en eksamen.

**Hvor mange gange ville en ærlig studerende kigge væk fra skærmen?**

Havde du tilladt kladepapir? Hvor var den studerendes lommeregner? Kunne vedkommende læse hele spørgsmålet uden at rulle? Har du selv prøvet at tage eksamen under de samme betingelser?

En [[harerimana-remote-proctoring-nursing-scoping-2026|gennemgang af fjernovervågningssystemer i sygeplejeuddannelsen]] beskriver omfanget af data, som disse systemer indsamler. At verificere, hvem der tager en eksamen, og at optage alt, der sker i vedkommendes soveværelse i to timer, er to separate beslutninger.

Jeg ville håndtere et overvågningsflag nogenlunde, som jeg ville håndtere en score fra en [[ai-detection|AI-skrivedetektor]]. Jeg ville ikke bruge nogen af dem som bevis for uredelighed. Tjek den relevante evidens, forklar bekymringen privat, og giv den studerende mulighed for at svare, før du træffer en beslutning. Giv en hurtig klageadgang til en person, der kan ændre udfaldet og rette registreringen.

Hvis du har brug for at finde ud af, om studerende kan fortolke et laboratorieresultat, så prøv at give dem et lidt anderledes resultat og spørge, hvad de, om noget, ville ændre i deres fortolkning. Det er et spørgsmål om, [[assessment-validity|hvad bedømmelsen faktisk måler]].

## Vi gemmer ikke chatten. Hvad kunne nogen ellers finde ud af?

Antag, at titlen på en studerendes samtale er »Hvordan fortæller jeg min underviser, at jeg bor i min bil?«

Hvor meget af samtalen ville du behøve at læse?

I [[bekos-contextual-leakage-ai-chat-platforms-2026|et preprint fra 2026, der rapporterer en gennemgang af 42 AI-chatwebsteder]], fandt forskerne, at 21 sendte samtaleoverskrifter til tredjeparts-trackere. Ni sendte den faktiske tekst i prompter. De testede en blanding af generelle og specialiserede websteder, herunder undervisningsværktøjer, med samtykke til sporing accepteret. Din institutions version kan være konfigureret anderledes. Bed din IT-afdeling om at tjekke med en testkonto.

Og hvad hvis virksomheden sletter chatten, men beholder et resumé, et skøn over den studerendes økonomiske situation eller en risikoscore, der delvist bygger på den samtale?

**En slutning om en studerende er også en oplysning om den studerende.** Tag den med, når du spørger, hvem der har adgang, hvad der bliver rettet, og hvad der bliver slettet.

Der er et etisk problem her, selv hvis hvert ord er korrekt, og informationerne er gemt sikkert. En studerende vil måske gerne dele den samtale med en person, der kan hjælpe vedkommende med at finde en bolig. Ville vedkommende ønske, at den blev delt med det fakultetsmedlem, der afgør, hvem der får en eftertragtet praktikplads?

## Har de studerende ikke sagt ja til det?

Hvad sker der, hvis de klikker på »Jeg er uenig«?

Hvis svaret er, at de ikke kan færdiggøre opgaven, hvad har du så fundet ud af om deres villighed til at blive overvåget?

I [[karran-multi-stakeholder-responsible-ai-2025|et studie med 1.198 studerende, lærere og forældre]] overvejede deltagerne fire anvendelser af AI, herunder at besvare spørgsmål, tutoring, karaktergivning og at give følelsesmæssig støtte. Hvad folk fandt acceptabelt, varierede med anvendelsen og med, hvem der blev spurgt. Jeg ville være skeptisk over for en campusundersøgelse, der blot spurgte, om folk støttede »brug af AI i uddannelse«.

Giv de studerende indflydelse på, hvad der bliver delt. I [[ko-hughes-vsd-student-centered-its-2026|et tutorprojekt på et community college]] ønskede de studerende kontrol over, hvad deres undervisere kunne se. Underviserne ønskede nok information til at hjælpe. Ét design, jeg ville prøve, er en knap, der hedder **»Del dette spørgsmål med min underviser«**. Vis de studerende præcis, hvad der bliver sendt, lad dem redigere det, og fortæl dem, hvornår de kan forvente et svar.

Det er også en måde at tilskynde til [[help-seeking|hjælpsøgende adfærd]] og give de studerende lidt [[agency|kontrol over deres læring]]. Hvis jeg er nødt til at spekulere på, om et spørgsmål vil sænke min karakter, kan jeg beslutte at holde det for mig selv.

### Hvad kunne jeg fortælle mine studerende?

Her er et hypotetisk eksempel på et valgfrit øvelsesværktøj. Tjek hvert eneste løfte, inklusive de 30 dage, før du tilpasser det til din klasse.

> Du kan øve dig så ofte, du vil. Jeg kan se, hvilke spørgsmål der var sværest for klassen. Jeg kan ikke se dine individuelle samtaler, medmindre du vælger at sende mig en del af en. Dine øvelsesforsøg og anmodninger om hints tæller ikke med i din karakter.
>
> Virksomheden, der driver tutoren, gemmer samtaler i 30 dage for at fejlfinde problemer. Deres supportpersonale kan se dem. Undlad venligst at skrive navne og personlige detaljer. Du kan i stedet bruge øvelsesopgaverne og forklaringerne af svarene i kurset, uden at det påvirker din karakter.
>
> Hvis du gerne vil have hjælp, mener at en registrering er forkert, eller vil vide mere om, hvad der bliver gemt, så send mig en privat besked i kurset.

Hvis du ikke kan udfylde en del af den forklaring, har du netop fundet et spørgsmål at stille, før du tildeler værktøjet.

## Hvad ville jeg spørge de folk, der udvikler eller køber softwaren?

Jeg ville bede dem om at **følge én fiktiv studerendes spørgsmål fra det bliver skrevet, til det bliver slettet**. Brug en testkonto. Åbn den studerendes visning, underviserens visning og administratorens visning. Find derefter ud af, hvad virksomheden og eventuelle andre virksomheder, den bruger, kan se.

[[tettegah-beets-responsible-ai-2026|Tettegahs foreslåede BEETS-ramme]] forbinder [[bias-mitigation|bias]], [[equity-in-ai-education|lighed]], [[ethics|etisk ansvarlighed]], [[trust|tillid hos studerende]] og sikkerhed. Her er, hvordan jeg ville anvende den på en AI-tutor, der markerer studerende, som gentagne gange beder om hjælp.

| Problemstilling | Hvad jeg ville spørge om |
| --- | --- |
| Bias | Ændrer det flaget, hvis man stiller det samme spørgsmål på et andet sprog, bruger diktering eller er længere tid om at skrive? Test det. |
| Lighed | Hvem får en tutor som følge af det? Hvem bliver flyttet til lettere arbejde? Hvad sker der med studerende, der kæmper og aldrig logger ind? |
| Etik | Vi opfordrede studerende til at bede om hjælp. Besluttede vi også at lade et optagelsesudvalg se, hvor ofte de gjorde det? Hvem kunne godkende den ændring? |
| Tillid | Kan de studerende finde ud af, hvorfor de blev markeret, være uenige og se, hvad der blev gjort ved det? Ville de stille det næste spørgsmål? |
| Sikkerhed | Kan en underviser fra en anden sektion, en tidligere ansat eller en person med et videresendt link se registreringen? Hvad sker der med downloadede kopier? |

**Hvis du underviser eller designer kurser**, så prøv aktiviteten som studerende. Slå unødvendig overvågning fra. Sørg for, at et nej tak til en valgfri funktion efterlader de studerende en sammenlignelig måde at deltage på, med samme udbytte, deadlines og adgang til hjælp. Bevar individuelle tilpasninger.

**Hvis du udvikler undervisningssoftware**, så adskil de informationer, der er nødvendige for at give et hint nu, fra det, der bliver gemt om en person. Når det er muligt, så behandl informationerne på den studerendes enhed og kassér dem efter brug. Tjek logfiler, tredjeparts-trackere og eksporter for kopier. Hold valgfri overvågning slået fra som standard. Lad brugerne gennemgå, hvad systemet har udledt, og anmode om en rettelse. Test, hvad der sker efter en rettelse. Sætter morgendagens automatiske opdatering den fejlagtige etiket lige tilbage?

**Hvis du administrerer et program eller køber software**, så præcisér i kontrakten, hvem der kan bruge hver type data, til hvilket formål og i hvor lang tid. Udeluk reklamer og uautoriseret genbrug til modeltræning eller forskning. Tag underleverandører, hændelsesvarsling, backup, eksporter og sletning ved kontraktens udløb med. Bed nogen demonstrere sletning. Afsæt tid til, at personalet kan gennemgå alarmer og svare de studerende.

**Hvis du gennemgår en alarm**, så se på det underliggende arbejde, før du læser AI'ens anbefaling, når det er muligt. [[human-in-the-loop-ai|Menneskelig gennemgang]] udretter ikke særlig meget, hvis den, der gennemgår, har fem sekunder, et rødt ikon og ingen beføjelse til at være uenig.

### Hvad med love og institutionelle politikker?

Tjek [[regulation|de regler, der gælder der, hvor du underviser]], sammen med din institutions ansvarlige for privatliv, [[accessibility|digital tilgængelighed]] og jura. Spørg, hvilke registreringer der skal opbevares, hvilke anvendelser der er tilladte, og hvornår studerende eller [[parents-and-families|familier]] skal underrettes eller give tilladelse. Hold krævede registreringer adskilt fra valgfri overvågning. Hvis du arbejder med børn, så forklar dem praksissen i ord, de forstår, også når en voksen træffer beslutningen.

I USA kan du starte med Undervisningsministeriets [ressourcer om studerendes privatliv og uddannelsesteknologi](https://studentprivacy.ed.gov/privacy-and-education-technology) om FERPA og Federal Trade Commissions [vejledning om børns onlineprivatliv og skoler under COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). I EU forbyder [artikel 5, stk. 1, litra f, i AI-forordningen](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) at bruge AI til at udlede følelser fra biometriske data på uddannelsesinstitutioner, med begrænsede undtagelser af medicinske årsager eller sikkerhedsårsager.

Din institution kan også beslutte at udelukke en praksis i sin [[educational-policy-ai|AI-politik]], selv hvor den er lovlig.

## Et sidste spørgsmål

Antag, at antallet af studerende, der beder din AI-tutor om hjælp, falder til det halve ugen efter, at du fortæller dem, at du kan læse deres samtaler.

Blev dine studerende pludselig bedre til faget?

Hvis du evaluerer et nyt system, så spørg også de studerende privat, hvad de *holdt op* med at gøre. Tag studerende med, som stoppede med at bruge det. Bliv på forhånd enige om, hvem der kan handle på svarene. Hvis overvågning afskrækker studerende fra at øve sig, stille spørgsmål eller indrømme, at de er forvirrede, så slå den fra, mens du undersøger det.

Involver de studerende i at beslutte, [[governance|hvad der sker med deres data]]. Som med din træffetid er et godt sted at begynde at [[pedagogical-safety|gøre det trygt at stille et spørgsmål]].

## Hvor du kan gå videre

- [[ai-bias-fairness-education|Hvordan kan vi genkende og håndtere bias i AI til uddannelse?]]
- [[ai-anxiety-wellbeing|Hvordan påvirker AI studerendes angst og trivsel?]]
- [[should-we-use-ai-detectors|Skal vi bruge AI-detektorer?]]
- [[adopting-ai-options-and-issues|Hvad bør vi overveje, når vi indfører AI-værktøjer?]]
- [[institutional-ai-policy|Hvordan skriver og implementerer vi en institutionel AI-politik?]]
- [[checking-whether-educational-ai-works|Hvordan ved vi, om en uddannelses-AI virker?]]
- [[equity-ethics-pedagogical-safety-research|Hvordan bør forskere håndtere lighed, tilgængelighed, privatliv, etik og pædagogisk sikkerhed?]]
