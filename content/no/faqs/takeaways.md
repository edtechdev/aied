---
created: "2026-12-11T20:33:00-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
confidence: high
title: "Hva er de viktigste funnene fra forskningen på AI i utdanning, og hva bør vi gjøre annerledes?"
updated: "2026-12-16T22:23:03-05:00"
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

## Hvis du bare har ett minutt

Sannsynligvis er det viktigste poenget fra [[ai-education|forskningen på AI i utdanning]] at **AI kan hjelpe deg å prestere bedre på en oppgave samtidig som det gjør deg mindre i stand til å gjøre lignende arbeid på egen hånd.**

Det kan også hjelpe deg å lære å gjøre ting du tidligere ikke klarte.

Tenk deg for eksempel at du ga nesten 1 000 [[secondary-education|videregåendeelever]] noen matteoppgaver å øve på. Noen studenter kunne bruke læreboka og notatene sine, andre kunne også bruke en generell AI-[[conversational-ai|chatbot]], og en tredje gruppe hadde tilgang til en [[intelligent-tutoring|AI-veileder]] utformet med hjelp fra lærerne sine.

**Hvilken gruppe vil du forvente presterer best på en etterfølgende eksamen når ingen av studentene kunne bruke AI?**

Her er hva [[generative-ai-guardrails-harm-learning|Bastani og kolleger (2025)]] fant.

| Studenter som brukte… | Prestasjon på øvingsoppgaver | Prestasjon på en etterfølgende eksamen uten AI |
| --- | --- | --- |
| Ingen AI | Sammenligningsgruppe | Sammenligningsgruppe |
| En generell AI-chatbot | 48 % høyere | 17 % lavere |
| En AI-veileder utformet for å støtte læring | 127 % høyere | Ingen signifikant forskjell |

Begge AI-verktøyene brukte samme underliggende modell (GPT-4). Lærerne hjalp til med å utforme ett av dem slik at det ga hint, forutså vanlige feil og veiledet studentene gjennom oppgavene. Det andre lignet på det studenter kan møte når de bruker en generell chatbot. Prosentene er relative forskjeller fra gruppen som øvde uten AI.

Forresten: legg merke til at selv studentene som presterte **127 % bedre** på øvingsoppgavene, ikke presterte signifikant bedre på eksamen.

I et annet [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|eksperiment med universitetsstudenter i fysikk]], opplevde imidlertid studenter som brukte en spesialutformet AI-veileder, mer enn dobbelt så stor median [[learning-gains|læringsgevinst]] som studenter i et [[active-learning|aktivt læringsklasserom]], på kortere tid. Dette gjaldt to bestemte leksjoner, med læring målt kort tid etter.

Så hjelper AI læring eller skader det?

Vel, hjelper eller skader det læringen din å ha noen som hjelper deg med leksene?

Det avhenger sannsynligvis ganske mye av hva du og den andre personen holder på med.

Hvis jeg måtte koke ned implikasjonene av tusenvis av forskningsartikler til noen få anbefalinger, ville de være følgende.

- **Vær oppmerksom på hva personen som bruker AI, lærer å gjøre.** Å fullføre en læringsaktivitet med hell og å lære av den aktiviteten er to forskjellige ting.
- **Bruk AI til å skape flere muligheter til å øve, få [[feedback|tilbakemelding]], utforske ideer og anvende det du lærer.** Vær spesielt forsiktig med å bruke det til å fjerne slike muligheter.
- **Ikke anta at du vil merke det når AI tar feil, eller når du blir for avhengig av det.** Vi er ikke spesielt gode på noen av disse tingene (se [[automation-bias|automatiseringsbias]] og [[metacognition|metakognisjon]]).
- **Vurder på nytt noen av våre eksisterende utdanningspraksiser.** AI avdekker problemer med hvordan vi tradisjonelt har undervist, vurdert, motivert og støttet studenter.
- **Lær mer om hvordan mennesker lærer.** Å forstå læring, motivasjon, menneskelig atferd og effektiv undervisning vil sannsynligvis tjene deg lenger enn å kunne bruke et bestemt AI-verktøy.

## Hvem er du?

- [Jeg er student](#if-you-are-a-student)
- [Jeg er underviser eller lærer](#if-you-are-an-instructor-or-teacher)
- [Jeg er forelder eller omsorgsperson](#if-you-are-a-parent-or-caregiver)
- [Jeg er instruksjonsdesigner](#if-you-are-an-instructional-designer)
- [Jeg tilbyr faglig eller profesjonell utvikling](#if-you-provide-faculty-or-professional-development)
- [Jeg utvikler utdanningsprogramvare eller AI-verktøy](#if-you-develop-educational-software-or-ai-tools)
- [Jeg er utdanningsadministrator eller beslutningstaker](#if-you-are-an-educational-administrator-or-policymaker)
- [Jeg driver pedagogisk forskning](#if-you-conduct-educational-research)

Du kan også finne noen av forslagene til de andre gruppene nyttige.

## Hvis du er student

**Kortversjonen.** Noen av de mest fristende måtene å bruke AI til å gjøre skolen lettere på, kan også gjøre det vanskeligere for deg å lykkes i senere emner og i yrkeslivet. Heldigvis finnes det noen relativt enkle måter å bruke AI på som faktisk kan hjelpe deg å lære mer og utnytte studietiden bedre.

### Hvor mye lærer du egentlig?

Tenk på den siste oppgaven du fullførte med hjelp av AI.

- Hvis du måtte gjøre en lignende oppgave i morgen uten AI, hvor godt tror du at du ville gjort det?
- Kunne du forklart svarene dine for noen andre? Kunne du forklart hvorfor noen alternative svar ville vært feil?
- Hvis AI hadde gitt deg et feil svar, hvor sannsynlig er det at du hadde merket det?
- Har du noen gang gjort det bra på hjemmeoppgaver, men så blitt overrasket over hvor dårlig du gjorde det på en eksamen om samme stoff?

Før du leser videre, kan du faktisk prøve å svare på ett av spørsmålene fra oppgaven uten å se på de tidligere svarene dine.

Hvordan gikk det?

### «Men jeg forsto alt AI forklarte meg.»

Det gjorde du sannsynligvis. Dessverre betyr det å forstå noe mens noen forklarer det til deg, ikke nødvendigvis at du kan huske eller anvende det senere.

Har du noen gang sett noen spille et musikkinstrument, spille en sport, tegne et bilde eller løse en matteoppgave og tenkt at det så relativt enkelt ut, helt til du prøvde selv?

Noe lignende skjer når du studerer. Å lese notatene dine om igjen, se videoer og lese AI-genererte forklaringer kan alle gi deg en misvisende *følelse av å kunne*.

Psykologer studerer dette som en del av [[metacognition|metakognisjon]] (evnen vår til å overvåke og regulere egen tenkning og læring).

I en [[kreijkes-llm-note-taking-reading-comprehension-2026|studie med elever i sju videregående skoler]] lærte elevene om historiske hendelser ved å ta notater, samhandle med en AI-chatbot eller gjøre begge deler.

Elevene synes det var enklere, morsommere og mer nyttig å bruke chatboten enn å ta notater.

Tre dager senere fikk elevene høyere poengsum etter å ha tatt notater enn etter å ha brukt chatboten alene på **alle tre mål på læring**, inkludert [[reading-education|leseforståelse]].

Dessverre er ikke hvor mye du *føler* at du lærer, nødvendigvis en god indikasjon på hvor mye du faktisk lærer.

### «Hvorfor må jeg lære dette hvis AI kan gjøre det for meg?»

Det er faktisk et godt spørsmål, og et som underviserne dine bør være forberedt på å besvare.

Det er absolutt ting du sannsynligvis ikke trenger å bruke like mye tid på å lære deg å gjøre i fremtiden.

Men tenk deg at du skal ansette noen til å fylle ut skatten din, designe en bro, diagnostisere en medisinsk tilstand eller utvikle programvare for bedriften din.

Ville du vært komfortabel med å ansette noen som kunne be AI om å gjøre disse tingene, men som ikke kunne fortelle deg om resultatene var riktige?

En av vanskelighetene med å bli [[reducing-over-reliance|for avhengig av AI]] når du først lærer noe, er at du kan hoppe over noen av de erfaringene som til slutt ville latt deg bruke AI effektivt og gjenkjenne feilene dens.

Jo mer du kan om et emne, jo mer nyttig kan AI potensielt være for deg.

### Noen forslag til å studere med AI

**1. Prøv å svare på spørsmålet selv først.**

Selv om du er ganske sikker på at du vil svare feil.

Å prøve å svare på et spørsmål kan hjelpe deg å identifisere hull i forståelsen og gi deg noe konkret å se etter når du får tilbakemelding.

Hvis du ikke aner hvor du skal begynne, be om et [[worked-examples|gjennomarbeidet eksempel]] på hvordan du løser en lignende oppgave.

**2. La AI quizze deg i stedet for bare å forklare ting for deg.**

En av de mest effektive studiestrategiene er [[retrieval-spacing-interleaving|gjenkallingsøving]] (å teste deg selv).

Du kan for eksempel prøve følgende prompt med stoff du har lov til å dele.

> Jeg leser til en innføringseksamen i psykologi. Still meg ett spørsmål av gangen basert på disse læringsmålene. Ta med situasjoner der jeg må anvende det jeg har lært. Vent på svaret mitt før du gir meg tilbakemelding. Hvis jeg får noe feil, hjelp meg å finne ut hvorfor. Spør meg av og til et annet spørsmål om noe jeg gikk glipp av tidligere.

Du vil sannsynligvis synes dette er vanskeligere enn å la AI generere en studieveiledning for deg.

Det er en del av grunnen til å gjøre det.

**3. Bruk AI til å finne ut hvorfor du får noe feil.**

> Slik forsøkte jeg å løse dette problemet. På hvilket punkt begynte jeg å gjøre feil? Ikke løs resten av problemet for meg ennå.

**4. Spre studiene utover flere dager.**

La AI hjelpe deg å planlegge flere kortere studiesøkter. Gå av og til tilbake og øv på stoff fra tidligere i semesteret.

Å kunne svare på et spørsmål fem minutter etter å ha studert noe, er en betydelig enklere prestasjon enn å kunne svare på det to uker senere.

**5. Få en vurdering fra noen andre (spesielt når AI er enig med deg).**

AI-verktøy er noen ganger enige med brukere selv når de tar feil (se [[ai-sycophancy|AI-sykofanti]]).

Sjekk viktig informasjon mot læreboka, kursmaterialet, originalkilder, undervisere, veiledere osv.

**6. Finn ut hvilken AI-bruk som er tillatt på hver oppgave.**

Noe som oppmuntres i ett emne, kan regnes som juks i et annet. Selv innen samme emne kan passende AI-bruk variere fra oppgave til oppgave.

Og hvis du bruker AI fordi du føler deg overveldet, forvirret, ligger bakpå eller er redd for å stryke, bør du vurdere å si fra til underviseren din at du har det vanskelig. Du har kanskje langt flere muligheter for [[help-seeking|å få hjelp]] enn du tror.

### Noe du kan prøve denne uken

Før neste eksamen: Forutsi hvilken karakter du vil få. Ta deretter en øvingseksamen uten å se på notatene eller få hjelp fra AI.

Sammenlign de forutsagte og faktiske poengsummene dine.

Du kan lære noe betydelig mer nyttig om hvordan du forbereder deg til eksamen enn du ville gjort ved å bruke like mye tid på å lese notatene dine om igjen.

**Se også**

- [[study-with-ai|Hvordan bør jeg bruke AI til å studere og lære effektivt?]]
- [[prepare-students-ai-careers|Hvordan forbereder jeg meg på en karriere som involverer AI?]]
- [[verify-ai-output|Hvordan kan jeg verifisere AI-generert informasjon?]]
- [[cognitive-offloading|Kognitiv avlastning]]
- [[help-seeking|Hjelpsøking]]

## Hvis du er underviser eller lærer

**Kortversjonen.** Hvis det er én ting jeg vil anbefale å gjøre som svar på AI, er det å vurdere på nytt hva studenter faktisk må gjøre for å lykkes i emnet ditt. Hvor godt samsvarer det med det du vil at de skal lære?

### Et lite tankeeksperiment

Tenk deg en student som gjør følgende.

- Ikke møter opp til forelesningene dine eller ser [[video-education|undervisningsvideoene]] dine.
- Ikke leser de pålagte tekstene.
- Bruker AI til å fullføre de fleste hjemmeoppgavene, oppgavene og diskusjonsinnleggene.
- Lærer seg nok til å bestå eventuelle gjenstående quizer eller eksamener.
- Avslutter semesteret med relativt lite ny kunnskap eller ferdighet.

Hvilken karakter kunne den studenten potensielt fått i emnet ditt?

En A? En B? En C?

Tenk deg nå en annen student som leser alt pensum, møter i timen, strever med oppgavene, gjør feil, får tilbakemelding og forbedrer forståelsen og ferdighetene sine betydelig i løpet av semesteret.

Kunne den studenten potensielt fått en lavere karakter enn den første studenten?

Hvis ja, bør du kanskje vurdere på nytt enkelte sider av emnedesignen og karaktersettingspraksisen din.

Forresten: en versjon av dette problemet fantes lenge før ChatGPT.

### «Det største problemet mitt med AI er at studentene bruker det til å jukse.»

Det er absolutt en legitim bekymring.

Men tenk deg at noen i morgen oppfinner en helt nøyaktig [[ai-detection|AI-detektor]] som fungerer med alle nåværende og fremtidige AI-verktøy.

Hvor stor prosentandel av studentene dine ville nå gjort følgende?

- Lest de pålagte tekstene?
- Begynt å jobbe med oppgavene tidligere?
- Studert mer effektivt?
- Søkt hjelp når de møter vanskeligheter?
- Anvendt tilbakemeldingen du gir dem?
- Husket og brukt det de lærte seks måneder etter at de fullførte emnet ditt?

Å eliminere én måte å unngå læring på fører ikke nødvendigvis til at studentene engasjerer seg i aktivitetene som ville hjulpet dem å lære.

Og selvfølgelig har vi ikke noe som ligner en helt nøyaktig AI-detektor i dag. Eksisterende detektorer kan feilidentifisere menneskeskrevet tekst, unnlate å identifisere AI-generert tekst og rammer uforholdsmessig noen grupper av studenter. Jeg vil anbefale å ikke bruke detektorscore for å fastslå at en student har jukset.

Se [[should-we-use-ai-detectors|Bør vi bruke AI-detektorer?]].

### Vurder på nytt hva oppgavene dine vurderer

Anta at ett av læringsmålene dine er at studentene skal kunne vurdere troverdigheten til informasjon.

Du krever at studentene skriver en forskningsoppgave som bruker fem vitenskapelige kilder.

Tidligere, i prosessen med å fullføre den oppgaven, kan studentene ha måttet gjøre alt følgende.

1. Identifisere et forskbart spørsmål.
2. Søke etter relevant informasjon.
3. Lese og sammenligne flere kilder.
4. Vurdere troverdigheten til kildene.
5. Forene motstridende funn.
6. Utvikle og formidle et evidensbasert argument.

AI kan nå potensielt fullføre alle seks trinnene.

Selv om den resulterende oppgaven er utmerket, hvor mye kan du slutte om studentens evne til å gjøre noen av disse tingene?

Dette er et spørsmål om [[assessment-validity|vurderingsvaliditet]].

Du bør vurdere å innlemme noen av følgende aktiviteter i oppgaven.

| I stedet for å stole helt på… | Kan du også la studentene… |
| --- | --- |
| En bibliografi | Forklare hvorfor de tok med én kilde og avviste en annen. |
| En [[meta-analysis-systematic-review|litteraturgjennomgang]] | Forene to tilsynelatende motstridende forskningsfunn. |
| En løst matteoppgave | Diagnostisere en feil i noen andres løsning. |
| En labrapport | Forklare et uventet resultat og foreslå et oppfølgingseksperiment. |
| Et dataprogram | Endre programmet som svar på et nytt krav. |
| Et diskusjonsinnlegg | Svare på en medstudents spesifikke innvending og vurdere standpunktet sitt på nytt. |
| En avsluttende oppgave | Forklare to vesentlige revisjoner de gjorde og hvorfor. |

Selvfølgelig kan AI potensielt hjelpe studentene å fullføre disse tilleggsaktivitetene også.

Det er én grunn til at jeg ikke ville brukt for mye tid på å prøve å lage helt AI-sikre oppgaver. Prøv i stedet å samle inn flere ulike typer evidens for studentenes læring, inkludert muligheter for studentene til å vise forståelse under betingelser som passer til ferdigheten du vurderer.

For et [[asynchronous-online-courses-ai|asynkront nettkurs]] kan dette inkludere korte individuelle samtaler, tilgjengelige innspilte forklaringer, interaktive kasus eller periodiske muligheter til å anvende tidligere lært stoff på ukjente situasjoner.

Se [[redesign-assessment-ai-era|Å redesigne vurdering for AI-tidsalderen]].

### Vurder på nytt hvorfor studentene dine bruker AI

Hvis en student bruker AI til å gjøre oppgavene dine for seg, hva forårsaker den atferden?

Kanskje studenten…

- Ser lite relevans i oppgaven.
- Tror alle andre bruker AI.
- Ventet til siste øyeblikk.
- Ikke tror de er i stand til å fullføre oppgaven med hell.
- Har to jobber og passer familiemedlemmer.
- Ikke vet hvordan de skal studere eller komme i gang.
- Er mer opptatt av å miste poeng enn av å lære.
- Har oppdaget at de kan få en bedre karakter ved å la AI gjøre oppgaven.

Ville den samme intervensjonen fungert like godt for alle disse åtte studentene?

Sannsynligvis ikke.

Flere veletablerte psykologiske teorier kan hjelpe oss å tenke gjennom disse spørsmålene.

| Teori eller rammeverk | Spørsmål du kan stille om emnet ditt |
| --- | --- |
| [[self-determination-theory|Selvbestemmelsesteorien]] | Har studentene meningsfulle valg? Muligheter til å oppleve suksess? Relasjoner til andre mennesker? |
| [[theory-of-planned-behavior|Teorien om planlagt atferd]] | Hva tror studentene om bruk av AI? Hva tror de medstudentene deres gjør? Hvor kapable føler de seg til å fullføre arbeidet selv? |
| [[self-efficacy|Mestringstro]] | Har studentene tilstrekkelig evidens for at de kan lykkes gjennom egen innsats? |
| [[self-regulated-learning|Selvregulert læring]] | Har studentene lært hvordan de skal planlegge, overvåke egen forståelse, få hjelp og justere læringsstrategiene sine? |
| [[belonging|Sosial tilhørighet]] | Føler studentene seg komfortable med å innrømme at de har vanskeligheter? |

Disse antyder langt flere muligheter for å håndtere [[ai-misuse-learning-harm|feilbruk av AI]] enn å bare legge til et nytt avsnitt i emneplanen.

For eksempel, hvis prokrastinering bidrar til feilbruk av AI, kan du la studentene fullføre de første fem minuttene av en større oppgave i timen eller som del av en tidligere nettaktivitet.

Hvis studentene tviler på evnen sin til å lykkes, gi eksempler på tidligere studenters strev og forbedring, muligheter for øving med lav risiko og tilbakemelding de faktisk kan bruke før de får en endelig karakter.

### «Men studentene vil bruke AI i yrkeslivet. Bør vi ikke la dem bruke det nå?»

Ofte, ja.

Men vurder forskjellen mellom hva en erfaren regnskapsfører og en nybegynnerstudent i regnskap kan lære av å bruke AI til å utarbeide et regnskap.

Regnskapsføreren kan spare tid på å fullføre noe de allerede har lært å gjøre. Studenten kan spare tid ved å unngå aktiviteten der de ville ha lært å gjøre det.

Du kan skille mellom tre ulike undervisningsmål.

- **Å lære å utføre en ferdighet selvstendig.** La studentene øve på og demonstrere ferdigheten selv, med passende undervisningsstøtte.
- **Å lære å utføre en ferdighet med AI.** Lær studentene hvordan de bruker AI effektivt, og hvordan de gjenkjenner og retter feilene.
- **Å lære når og om de skal bruke AI.** La studentene sammenligne alternativer og begrunne beslutningene sine.

Alle tre kan potensielt være læringsmål i samme emne.

### Gjør AI-retningslinjene dine mer konkrete

I stedet for bare å fortelle studentene at AI er tillatt eller forbudt, gi noen eksempler knyttet til den aktuelle oppgaven.

For eksempel, for en forskningsoppgave, kan du gi studentene disse retningslinjene.

- **Oppmuntret.** Be AI foreslå mulige motargumenter til din egen tese.
- **Tillatt med åpenhet.** Få tilbakemelding på organiseringen av utkastet ditt og forklar hvilke forslag du tok i bruk.
- **Ikke tillatt.** Lever en AI-generert analyse av kilder du ikke har lest.

Forklar hvorfor du har gjort disse skillene med utgangspunkt i hva studentene lærer å gjøre. Se [[course-ai-policy|Å utvikle en AI-policy for emnet]].

### Hva med å bruke AI selv?

Det finnes noen lovende funn her også.

I en [[roy-chatgpt-lesson-preparation-nfer-2024|randomisert studie med 68 videregående skoler i England]] brukte naturfagslærere som brukte ChatGPT, omtrent 56 minutter i uken på å forberede leksjoner og ressurser til klassene i studien, sammenlignet med 82 minutter for sammenligningsgruppen. Uavhengige granskere fant ingen signifikant forskjell i kvaliteten på materialet.

Noen ting du kan prøve å bruke AI til, inkluderer følgende.

- Å generere eksempler og ikke-eksempler på et vanskelig begrep.
- Å identifisere potensielle misoppfatninger eller forvirrende sider ved en oppgave.
- Å utvikle flere øvingsoppgaver med tilbakemelding.
- Å lage caser og scenarier som er relevante for studentenes interesser og karrieremål.
- Å foreslå alternative måter å forklare noe studentene strever med.
- Å identifisere mulige samsvarsproblemer mellom læringsmålene, aktivitetene og vurderingene dine.

Jeg ville vært betydelig mer forsiktig med å delegere [[ai-grading-fairness-reliability|karaktersetting]], [[ai-feedback-at-scale|konsekvensrik tilbakemelding]] og beslutninger om enkeltstudenter til AI. Gå gjennom generert materiale selv og beskytt [[privacy|studentenes personvern]].

Du bør også vurdere hva du kan gjøre med tiden du sparer. For eksempel: kunne du brukt litt mer av den tiden på å samhandle med studenter som ellers ville fått relativt lite individuell oppmerksomhet?

### Noe du kan prøve før neste semester

Velg én viktig oppgave i emnet ditt. Fullfør den selv ved hjelp av AI, under betingelser som ligner på dem studentene dine har tilgang til.

Spør deg deretter selv følgende spørsmål.

1. Hva måtte jeg kunne for å fullføre denne oppgaven?
2. Hva kunne jeg kommet unna med å ikke vite noe om?
3. Hvilke av disse tingene vil jeg faktisk at studentene mine skal lære?
4. Hvilke endringer kan jeg gjøre for å gi studentene mer øving og meg bedre evidens for læringen deres?

**Se også**

- [[reducing-over-reliance|Hvordan kan jeg hindre at studentene blir for avhengige av AI?]]
- [[reduce-ai-cheating|Hvordan kan jeg redusere AI-relatert juks?]]
- [[incorporating-ai-literacy|Hvordan kan jeg innlemme AI-kompetanse i emnene mine?]]
- [[asynchronous-online-courses-ai|AI i asynkrone nettkurs]]
- [[what-not-to-do-ai-education|Hva bør utdannere unngå å gjøre med AI?]]

## Hvis du er forelder eller omsorgsperson

**Kortversjonen.** Vær minst like oppmerksom på hva barnet ditt blir i stand til å gjøre, som på karakterene og på om de har gjort leksene.

### Når bør du være bekymret?

Tenk deg at barnet ditt pleide å bruke en time på å gjøre matteleksene, ofte satt fast, og innimellom ba deg om hjelp.

Nå gjør de leksene på 15 minutter, får nesten alt riktig og ber sjelden om hjelp.

Ville du sett på det som gode nyheter?

Det kan absolutt være det. De kan ha utviklet en mye bedre forståelse av stoffet.

Det kan også bety at noen eller noe annet gjør stadig mer av arbeidet for dem.

I et [[generative-ai-guardrails-harm-learning|stort eksperiment med videregåendeelever i matematikk]] presterte studenter med tilgang til en generell AI-chatbot 48 % bedre på øvingsoppgaver, men presterte etterpå 17 % dårligere på en eksamen uten AI enn studenter som øvde uten den.

### «Barnet mitt bør ikke trenge hjelp med leksene.»

Egentlig er det å lære [[help-seeking|hvordan og når man bør be om hjelp]] en viktig ferdighet i seg selv.

Tenk på noen av de forskjellige måtene du kan hjelpe et barn å lære å sykle på.

Du kan holde i sykkelen mens de øver på å holde balansen, vise dem hvordan de bruker bremsene eller hjelpe dem opp igjen etter et fall.

Du kan også sette dem i en sykkelvogn og trekke dem rundt i nabolaget.

Du kommer sannsynligvis betydelig lenger med den siste tilnærmingen.

Det samme problemet gjelder for leksehjelp fra foreldre, veiledere, søsken og AI.

### Noen ting du kan prøve

- Spør barnet ditt av og til om å lære deg noe de nylig har lært.
- Spør hva de først syntes var vanskelig, og hva som hjalp dem å finne ut av det.
- La dem vise deg et eksempel på noe AI gjorde feil.
- Oppmuntre dem til å prøve en oppgave før de ber om hjelp, når det er passende.
- Hvis de strever, hjelp dem å formulere et konkret spørsmål å stille læreren sin.
- Spør læreren hvilken AI-bruk som er passende for aktivitetene de gjør.
- Finn ut hvilken informasjon et AI-verktøy samler inn, hvilke aldre det er beregnet for, og hvilket tilsyn eller hvilken tillatelse som kreves.

Du trenger ikke nødvendigvis selv å kunne svaret for å være til hjelp.

For eksempel, med et alderstilpasset, godkjent verktøy, kan du stille følgende spørsmål.

> Barnet mitt har problemer med å forstå hvorfor 1/4 er mindre enn 1/3. Foreslå en aktivitet vi kan gjøre sammen med ting vi har hjemme. Ta med noen spørsmål jeg kan stille for å finne ut hva de tenker.

Du kan ende opp med å brette to like store ark, ett i tredeler og det andre i firedeler. Be barnet ditt forutsi hvilket ark som blir størst før du legger det ene oppå det andre.

Forresten: å la et barn forklare hva de tenker, kan være betydelig mer informativt enn bare å finne ut om de fikk svaret riktig.

### Hva om barnet mitt blir beskyldt for å bruke AI til å jukse?

Spør hvilken evidens som finnes, hva oppgaveinstruksjonen sa, og om barnet ditt har mulighet til å forklare arbeidet sitt.

En [[should-we-use-ai-detectors|AI-detektors poengsum]] alene kan ikke fastslå at en student har jukset.

Og hvis barnet ditt blir for avhengig av AI, prøv å finne ut hvorfor. [[anxiety-and-stress|Angst]], vanskeligheter med stoffet, manglende selvtillit, tidspress og usikkerhet om forventninger kan kreve ulike typer støtte.

**Se også**

- [[parents-and-families|Foreldre og familier]]
- [[ai-guidance-children-under-13|Veiledning om AI-bruk for barn under 13 år]]
- [[ai-anxiety-wellbeing|AI-angst og trivsel]]

## Hvis du er instruksjonsdesigner

**Kortversjonen.** Når du integrerer AI i en læringsaktivitet, identifiser nøyaktig hvilke intellektuelle aktiviteter du overfører til AI, og hvilke du overlater til den lærende.

### Hvem er det som lærer?

Tenk deg at du har utviklet en nettleksjon der studentene tidligere måtte gjøre følgende.

- Lese flere artikler.
- Identifisere de viktigste ideene.
- Sammenligne forskjellige forklaringer.
- Organisere ideene i et konseptkart.
- Forklare sammenhengene mellom begrepene.

Du bestemmer deg for å gjøre leksjonen mer engasjerende og tilgjengelig ved å innlemme et AI-verktøy som oppsummerer artiklene, identifiserer hovedideene, genererer et konseptkart og forklarer sammenhengene mellom begrepene.

Studentene elsker det. De fullfører aktiviteten på halve tiden.

Hva skjedde med læringsmålene?

Du har kanskje nettopp automatisert mesteparten av læringsaktiviteten med hell.

### «Men vi reduserer den kognitive belastningen.»

Å redusere [[cognitive-load-theory|kognitiv belastning]] kan absolutt være nyttig, spesielt for studenter som er ukjente med et emne.

Men de undervisningsmessige implikasjonene avhenger ganske mye av *hvilke* kognitive aktiviteter du fjerner.

For eksempel: vurder to bruksmåter for AI i et historieemne.

- AI hjelper en student med å navigere i en dårlig organisert samling historiske dokumenter.
- AI identifiserer de motstridende perspektivene i dokumentene og utvikler en tolkning av hvorfor de er forskjellige.

Hvis læringsmålet innebærer å tolke motstridende historiske fremstillinger, er det en ganske viktig forskjell mellom disse to bruksmåtene.

Den samme AI-genererte oppsummeringen kan være svært nyttig for ett læringsmål og kontraproduktiv for et annet.

Se [[cognitive-offloading|Kognitiv avlastning]] og [[worked-examples|Gjennomarbeidede eksempler]].

### Vurder på nytt hva som utgjør en interaktiv læringsaktivitet

Et rammeverk jeg finner spesielt nyttig når jeg tenker på AI-forsterkede undervisningsaktiviteter, er Michelene Chis [[icap-framework|ICAP-rammeverk]].

Vurder fire forskjellige måter å innlemme en AI-generert forklaring i en leksjon.

| Type engasjement | Eksempel |
| --- | --- |
| Passiv | Les en AI-generert forklaring. |
| Aktiv | Uthev viktige deler av forklaringen. |
| Konstruktiv | Utvikle en alternativ forklaring eller identifiser en underforstått antakelse. |
| Interaktiv | Arbeid sammen med en annen student for å løse en uenighet om forklaringen, og bygg på hverandres resonnement. |

Det å bare samhandle med en chatbot utgjør ikke nødvendigvis interaktivt engasjement i den betydningen dette rammeverket legger i det. En student kan ha en omfattende samtale med et AI-verktøy mens hen bidrar med svært lite original tenkning.

### Design for mindre avhengighet av undervisningsstøtte

Det finnes en lang forskningstradisjon på [[scaffolding|stillasbygging]], [[worked-examples|gjennomarbeidede eksempler]], kognitiv lærlingordning og veiledet øving som er spesielt relevant for å utforme AI-støttede læringsaktiviteter.

Du kan for eksempel utforme en sekvens der studentene gjør følgende.

1. Studere et eksempel på noen som løser et problem og forklarer beslutningene sine.
2. Fullføre et delvis løst problem.
3. Løse et problem med hint tilgjengelig.
4. Løse et lignende problem selvstendig.
5. Anvende det de har lært, i en ukjent situasjon.
6. Vurdere en AI-generert løsning som inneholder en plausibel feil.

AI kan være nyttig for å utvikle og støtte hver eneste av disse aktivitetene.

Mengden og typen hjelp studentene trenger, vil variere betydelig med [[prior-knowledge|forkunnskapene]] deres. Å kreve at en helt nybegynner strever i det uendelige før de får noen forklaring, kan være like kontraproduktivt som å umiddelbart gi alle svarene.

### Vurder på nytt hva du mener med tilgjengelighet

AI kan gi noen svært nyttige bidrag med transkripsjon, oversettelse, alternative representasjoner, organisering, lesing og kommunikasjon.

Vær forsiktig med å anta at en tilrettelegging forstyrrer læringen bare fordi den gjør noe enklere.

Hvis en student for eksempel bruker [[speech-and-voice-technologies|tekst-til-tale]] for å få tilgang til en [[biology-education|biologilærebok]], og målet ditt er å forstå celleånding, hvilket pedagogisk formål ville det tjene å gjøre det vanskeligere for den studenten å få tilgang til teksten?

Svaret kan være annerledes i en aktivitet som er spesielt utformet for å vurdere selvstendig leseflyt.

Se [[ai-disabled-neurodivergent-learners|Hvordan kan AI støtte elever og studenter med funksjonsnedsettelser eller nevrodivergens?]].

### Noe du kan prøve i ditt neste designprosjekt

Legg til to kolonner i det eksisterende samsvarsdokumentet eller storyboardet for emnet.

| Læringsmål | Hva gjør den lærende faktisk? | Hva gjør AI? |
| --- | --- | --- |
| Vurdere konkurrerende forklaringer | Identifisere antakelser og veie evidens | Gi alternative forklaringer som skal vurderes |
| Diagnostisere en feil | Lokalisere og forklare feilen | Generere eksempler som inneholder vanlige feil |
| Kommunisere med en klient | Stille spørsmål og svare på bekymringer | Simulere en klient med bestemte behov |
| Utvikle et argument | Velge evidens og forsvare et standpunkt | Reise innvendinger og identifisere mulige svakheter |

Hvis de fleste verbene i læringsmålene dine har flyttet seg over i AI-kolonnen, bør du kanskje se på designet ditt på nytt.

**Se også**

- [[designing-ai-into-learning|Å designe AI inn i læring]]
- [[learning-design|Læringsdesign]]
- [[transfer-of-learning|Overføring av læring]]
- [[universal-design-for-learning|Universell utforming for læring]]

## Hvis du tilbyr faglig eller profesjonell utvikling

**Kortversjonen.** Vurder å bruke mindre av tiden din til faglig utvikling på å demonstrere hva AI kan gjøre, og mer tid på å hjelpe utdannere med å vurdere på nytt hva de ber studentene om å gjøre.

### Hvor effektiv var din siste AI-workshop?

Hvor stor prosentandel av deltakerne gjorde etterpå noe av følgende?

- Endret en oppgave eller vurdering.
- Endret hvordan de ga tilbakemelding.
- Innlemmet en [[ai-literacy|AI-kompetanse]]-aktivitet i et emne.
- Endret hvordan de håndterte mistenkt akademisk uredelighet.
- Samlet bedre evidens for studentenes læring.

Hvordan ville du vite det?

Vi gjør noen ganger de samme antakelsene om læreres læring som vi oppmuntrer lærere til å vurdere på nytt om studenters læring.

Vi holder et foredrag, demonstrerer noen interessante verktøy, deler en liste over ressurser og spør deltakerne hvor nyttig de fant opplevelsen.

Så håper vi at de vil anvende det de har lært.

### «Lærere må bli mer komfortable med å bruke AI.»

Noen må absolutt det.

Andre kan ha behov for å bli litt mindre komfortable med noen av måtene de allerede bruker det på.

I en [[ai-literacy-assessment-misalignment|studie med 288 lærere]] sammenlignet forskere lærernes selvrapporterte AI-kompetanse med prestasjonene deres på en vurdering av AI-kompetanse.

Blant deltakerne vurderte 43 seg selv konsekvent relativt høyt mens de presterte dårligere på vurderingen. Ytterligere 59 viste det motsatte mønsteret. Samlet sett var sammenhengene mellom opplevd og demonstrert kompetanse svake. Denne studien var tilgjengelig som preprint og omfattet lærere i grunnskole og videregående skole, så jeg ville vært forsiktig med å generalisere de nøyaktige tallene til [[higher-ed|universitets- og høyskolelærere]].

Å øke selvtilliten til å bruke AI og å øke kompetansen til å bruke AI er forskjellige mål for faglig utvikling.

### Noen alternativer til den tradisjonelle workshopen om AI-verktøy

**1. La deltakerne prøve å fullføre egne oppgaver med AI.**

Be dem identifisere hva studentene kunne unngått å lære mens de likevel fullførte oppgaven med hell.

Gi dem deretter tid til å redesigne den.

**2. La deltakerne vurdere noen faktiske eksempler.**

Her er noen få muligheter, med fiktive eller hensiktsmessig avidentifiserte eksempler der det trengs.

- Tre studentoppgaver, noen skrevet med AI-hjelp.
- Flere AI-genererte flervalgsspørsmål som inneholder forskjellige typer problemer.
- AI-generert tilbakemelding på et bevisst mangelfullt studentsvar.
- En sak om [[academic-integrity|akademisk integritet]] med tvetydig evidens.
- En AI-generert leksjonsplan som ser imponerende ut, men gir få muligheter for studentene til å øve.

La deltakerne ta beslutninger individuelt før de diskuterer dem med kolleger.

**3. Innlem forutsigelse og tilbakemelding i workshopene dine.**

Før du presenterer forskningsfunn, be deltakerne forutsi dem.

For eksempel, i et [[generative-ai-guardrails-harm-learning|eksperiment i videregående skolematematikk]], øvde studenter med en generell chatbot, en spesialutformet AI-veileder eller ingen AI. Hvilken gruppe ville deltakerne forvente presterer best på en eksamen uten AI? Hvor sikre er de på at de kan identifisere AI-generert tekst?

Folk er kanskje mer tilbøyelige til å vurdere en overbevisning på nytt når de først har hatt mulighet til å innse at de har den.

Se [[refutation-text|Tilbakevisningstekst]] og [[misconceptions|Misoppfatninger]].

**4. Utvikle [[discipline-specific-aied|fagspesifikke]] læringsfellesskap.**

En engelsklærer, en sveiserlærer, en sykepleierlærer og en kalkuluslærer kan ha betydelig forskjellige bekymringer om AI.

Gi deltakerne muligheter til å jobbe med kolleger på bestemte problemer knyttet til undervisning i fagene sine.

**5. Følg opp etter workshopen.**

Du kan for eksempel organisere et program med tre økter.

| Økt | Aktivitet |
| --- | --- |
| Før semesteret | Redesign en eksisterende oppgave sammen med kolleger. |
| I løpet av semesteret | Gransk studentarbeid, studentspørsmål og uventede vanskeligheter. |
| Etter semesteret | Vurder resultatene, revider oppgaven og del eksempler. |

### Noe å tenke på nytt

Tenk deg at hvert AI-verktøy du demonstrerte i workshopene dine i fjor, forsvant i morgen.

Hvor mye av det deltakerne lærte, ville fortsatt vært nyttig for dem?

Kunnskap om [[assessment|vurderingsdesign]], [[motivation|studentmotivasjon]], [[feedback|tilbakemelding]], [[learning-theories|læringsvitenskap]], [[accessibility|tilgjengelighet]], [[verify-ai-output|verifisering]] og [[ethics|etisk beslutningstaking]] ville sannsynligvis overlevd ganske mange teknologiske endringer.

Jeg ville gjort disse til gjennomgående temaer i et faglig utviklingsprogram om AI.

**Se også**

- [[faculty-development-ai|Hvordan designer jeg faglig utvikling om AI som faktisk endrer praksis?]]
- [[faculty-ai-competencies|Læreres AI-kompetanse]]
- [[educational-development|Pedagogisk utvikling]]

## Hvis du utvikler utdanningsprogramvare eller AI-verktøy

**Kortversjonen.** En av de viktigste egenskapene til et utdannings-AI-verktøy kan være hva det hjelper den lærende å bli i stand til å gjøre uten det verktøyet.

### Ville produktet ditt bestått denne testen?

Tenk deg at studenter bruker utdanningsapplikasjonen din et helt semester.

Poengsummene deres i applikasjonen forbedres. De fullfører flere aktiviteter. De rapporterer at de synes den er nyttig. Lærerne rapporterer at den sparer dem tid.

Deretter vurderer noen uavhengig studentenes evne til å anvende det de har lært, på ukjente problemer.

Det er ingen forskjell mellom studenter som brukte applikasjonen din, og studenter som ikke gjorde det.

Ville du fortsatt vurdert produktet ditt som vellykket?

Kanskje, avhengig av formålet og kostnadene. Men hvis du hevder at det forbedrer læringen, har du et problem.

### «Når den underliggende AI-en blir tilstrekkelig intelligent, får vi en utmerket veileder.»

Tenk deg at du ansetter en kalkulusveileder som kan følgende.

- Løse hvert problem i læreboka di riktig.
- Umiddelbart generere en forklaring av hver løsning.
- Gi studentene komplette svar når de ber om det.

Veilederen finner sjelden ut hva studentene tenker, legger ikke merke til når studentene blir stadig mer avhengige av assistanse, og har ingen anelse om hva studentene husker fra en økt til den neste.

Ville du vurdert den personen som en utmerket veileder?

Å ha kunnskap om et fag og å vite hvordan man hjelper noen andre med å lære det faget, er forskjellige kompetanser.

Dette skillet har en lang historie i utdanningsforskningen (se [[tpack|pedagogisk innholdskunnskap og TPACK]]).

### Hver grensesnittbeslutning er potensielt en undervisningsbeslutning

Vurder noen av alternativene som er tilgjengelige når en student møter et vanskelig problem.

| Funksjon | Alternativ verdt å undersøke |
| --- | --- |
| Vis svar | Vis et relatert gjennomarbeidet eksempel |
| Generer forklaring | Spør studenten hva hen tror skjer først |
| Skriv essayet mitt på nytt | Identifiser ett område som trenger avklaring |
| Gi meg et nytt hint | Be studenten anvende det forrige hintet |
| Gratulerer! | Forklar hvilken del av resonnementet som var effektivt |
| Fortsett til neste leksjon | Planlegg en senere mulighet til å gjenkalle og anvende begrepet |
| Vis en mestringsscore | Vis hva studenten kan selvstendig og med hjelp |

Dette er designhypoteser som er verdt å teste. Noen studenter vil trenge mer eksplisitt undervisning, og å gjøre hver interaksjon til en endeløs serie med [[socratic-method|sokratiske spørsmål]] kan være frustrerende og ineffektivt.

### Vurder å utvikle AI-verktøy for folkene som hjelper studentene å lære

Et av de mer interessante eksemplene er [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

I stedet for å erstatte menneskelige veiledere med AI, utviklet forskere et AI-verktøy som ga menneskelige veiledere forslag i løpet av veiledningsøkter.

I et randomisert eksperiment var studenter hvis veiledere hadde tilgang til verktøyet, **4 prosentpoeng mer sannsynlig å demonstrere mestring** av emnet på en utgangsbillett. Blant studenter som jobbet med lavere rangerte veiledere, var forskjellen 9 prosentpoeng.

Dette antyder noen interessante alternativer til å utvikle nok en generell studentchatbot.

For eksempel: hva om AI hjalp en underviser eller veileder med noe av følgende?

- Identifisere en students underliggende misoppfatning.
- Komme opp med et nyttig oppfølgingsspørsmål.
- Gjenkjenne at flere studenter har samme vanskelighet.
- Utvikle en annen representasjon av et vanskelig begrep.
- Legge merke til hvilke studenter som ikke får muligheter til å delta.

### Vurder på nytt hva personalisering betyr

Å gi hver student en litt forskjellig forklaring av samme stoff er en relativt begrenset form for [[personalized-learning|personalisering]].

Tenk deg at to studenter svarer feil på samme mattespørsmål.

Én forstår ikke brøk. Den andre forstår brøk helt godt, men misforsto ordlyden i spørsmålet.

De trenger sannsynligvis forskjellige undervisningsmessige intervensjoner.

Et virkelig nyttig [[adaptive-learning|adaptivt system]] bør hjelpe med å identifisere disse forskjellene, innrømme usikkerhet om diagnosen sin og gi studenter og undervisere muligheter til å korrigere antakelsene sine.

### Hva bør du måle?

I tillegg til [[usability-research|brukervennlighet]], engasjement, fullføring og tilfredshet, bør du vurdere å måle følgende.

- Prestasjon på uavhengig utviklede vurderinger.
- Retensjon flere uker eller måneder senere.
- [[transfer-of-learning|Overføring til ukjente problemer og situasjoner]].
- Endringer i mengden hjelp studentene trenger.
- Studentenes evne til å gjenkjenne egne feil.
- Forskjeller i utfall mellom studenter med ulike nivåer av forkunnskaper, språkferdighet og [[accessibility|tilgjengelighetsbehov]].
- Ekstra arbeid systemet skaper for undervisere.
- Hva som skjer når systemet gir feil eller upassende veiledning.

Og gi ansatte og studenter meningsfull kontroll over hvordan systemet fungerer og hva som skjer med dataene deres.

**Se også**

- [[designing-educational-ai-software|Beste praksis for å designe utdannings-AI-programvare]]
- [[developing-ai-tutor|Å utvikle en AI-veileder]]
- [[what-personalized-learning-means|Hva betyr personalisert læring?]]
- [[checking-whether-educational-ai-works|Å sjekke om utdannings-AI virker]]
- [[pedagogical-safety|Pedagogisk sikkerhet]]

## Hvis du er utdanningsadministrator eller beslutningstaker

**Kortversjonen.** Før du bruker en betydelig sum penger på AI, identifiser det pedagogiske problemet du prøver å løse, og hvordan du vil avgjøre om du har løst det. Ta med muligheten for at noe annet enn AI ville vært en bedre investering.

### Tenk deg at du hadde ytterligere \$100 000 å bruke på å bedre studentenes suksess.

Hvilke av følgende ville du investert i?

- En AI-assistent for hele campus.
- Flere menneskelige veiledere.
- En AI-assistent for eksisterende veiledere.
- En AI-detektortjeneste.
- Frikjøp til ansatte for å redesigne emner med høye studenttall.
- Mer akademisk veiledning.
- Et program for faglig utvikling.
- Akutt økonomisk bistand for studenter.

Hvilken informasjon ville du trengt for å ta den beslutningen?

Tenk nå over hvordan institusjonen din for tiden tar beslutninger om innkjøp av AI-produkter.

Sammenlignes alternativene med hverandre?

### «Vi trenger en AI-strategi.»

Sannsynligvis.

Du bør kanskje også vurdere om de eksisterende strategiene dine for å forbedre studentlæring, retensjon, tilgjengelighet, yrkesforberedelse og lærereffektivitet i tilstrekkelig grad håndterer mulighetene og problemene knyttet til AI.

For eksempel, hvis studentene ikke benytter seg av eksisterende veiledningstjenester, kan en AI-veileder tilgjengelig 24 timer i døgnet hjelpe med planleggingsvanskeligheter.

Det kan gjøre betydelig mindre for studenter som ikke innser at de strever, føler seg flaue over å be om hjelp, eller ikke vet hvordan de skal formulere et nyttig spørsmål.

Å gi tilgang til en utdanningsressurs og å få studentene til å dra nytte av den ressursen er to forskjellige problemer.

Se [[help-seeking|Hjelpsøking]] og [[student-support-and-success|Studentstøtte og suksess]].

### Vurder på nytt hvordan du utvikler AI-retningslinjer

Her er en relativt enkel måte å vurdere institusjonens [[educational-policy-ai|AI-policy]].

Gi en gruppe studenter, ansatte, veiledere og administratorer de samme scenarioene.

For eksempel, tenk deg at en student gjør hvert av følgende.

- Bruker AI til å oversette oppgaveinstruksjoner.
- Bruker AI til å generere en disposisjon for en oppgave.
- Bruker AI til å identifisere grammatiske feil.
- Bruker AI til å skrive om flere avsnitt.
- Bruker AI til å forklare hvorfor dataprogrammet deres ikke fungerer.
- Bruker AI til å generere øvingsspørsmål fra notatene sine.
- Bruker et tilretteleggingsverktøy som inneholder [[generative-ai|generativ AI]].

Be deltakerne angi om hver aktivitet er tillatt, forbudt, krever åpenhet eller avhenger av den aktuelle oppgaven.

Sammenlign deretter svarene deres.

Hvis personene som er ansvarlige for å utvikle og håndheve policyen, ikke kan bli enige om hvordan den gjelder for vanlige situasjoner, bør du kanskje vurdere på nytt hvor rimelig det er å forvente at studentene skal forstå den.

### Vær spesielt forsiktig med automatiserte beslutninger som påvirker studenter

AI-verktøy kan potensielt bistå med karaktersetting, veiledning, identifisering av studenter som strever, og tildeling av støttetjenester.

De kan også systematisk stille bestemte grupper av studenter dårligere.

For eksempel, i en [[ai-scoring-language-bias-physics|studie av 116 skriftlige forklaringer av fysikkbegreper]], evaluerte forskere 11 forskjellige [[automated-assessment|automatiske scoringsmetoder]]. Alle hadde en tendens til å undervurdere begrepsforståelse i forklaringer av lavere språklig kvalitet.

Interessant nok er lignende problemer blitt identifisert med menneskelige sensorer også.

En samlet nøyaktighet eller enighetsscore kan skjule noen svært konsekvensrike forskjeller i hvem som får en unøyaktig vurdering.

For enhver konsekvensrik bruk av AI vil jeg ha svar på noen spørsmål.

- Hvem er ansvarlig for å vurdere beslutningene?
- Hvordan kan en student stille spørsmål ved eller klage på en beslutning?
- Hvor ofte gjør systemet feil, og med hvem?
- Hvilken informasjon samles inn og lagres?
- Hva skjer hvis studenter ikke kan eller foretrekker ikke å bruke systemet?
- Hva skjer hvis leverandøren endrer vilkårene, modellene eller prisene?

### Noen spørsmål å stille AI-leverandører

1. Hva lærte studentene faktisk som følge av å bruke produktet deres?
2. Hvordan ble den læringen målt?
3. Hva gjorde studentene i sammenligningsgruppen?
4. Hvor godt presterte studentene når de ikke brukte produktet deres?
5. Hvor mye husket de flere uker eller måneder senere?
6. Hvilke studenter hadde minst utbytte?
7. Har noen uavhengig av selskapet deres replikert funnene?
8. Hvor mye ekstra tid, opplæring, støtte og infrastruktur fra fagstaben vil vi trenge?
9. Ville vi fått lignende resultater ved å bruke noe betydelig mindre kostbart?
10. Hvilken evidens ville overbevist deg om at produktet deres ikke er passende for institusjonen vår?

Det siste spørsmålet kan være spesielt interessant.

### Noe som er verdt å investere i uansett hvilke AI-verktøy du kjøper

Gi fagstaben tid, assistanse og muligheter til å jobbe med kolleger og instruksjonsdesignere for å forbedre emnene og vurderingene sine.

En investering i fagstabens evne til å designe effektive læringsopplevelser, vurdere evidens og utøve profesjonelt skjønn kan fortsette å gagne studenter lenge etter at det nåværende AI-abonnementet utløper.

**Se også**

- [[institutional-ai-policy|Hvordan skriver og implementerer vi en institusjonell AI-policy?]]
- [[adopting-ai-options-and-issues|Alternativer og problemer ved å ta i bruk AI]]
- [[governance|AI-styring]]
- [[equity-in-ai-education|Rettferdighet i AI-utdanning]]
- [[should-we-use-ai-detectors|Bør vi bruke AI-detektorer?]]

## Hvis du driver pedagogisk forskning

**Kortversjonen.** Vi kunne trengt betydelig mer forskning på hvordan mennesker lærer, utvikler ekspertise, endrer atferd og samhandler med hverandre i miljøer som involverer AI. Det finnes allerede ganske mange studier som viser at AI kan generere noe.

### Hva ville noen være berettiget til å slutte fra studien din?

Tenk deg at du fant at studenter som brukte AI, gjorde alt følgende.

- Fullførte en oppgave raskere.
- Produserte oppgaver av høyere kvalitet.
- Rapporterte større tilfredshet.
- Rapporterte at de lærte mer.
- Fikk høyere karakterer i emnet.

Ville du være berettiget til å konkludere med at AI forbedret studentenes læring?

Kanskje. Men du kunne også fått alle fem av disse resultatene i en situasjon der studentene lærte mindre.

Dette er et av de mer konsekvensrike metodologiske problemene i [[research-methods-aied|forskningen på AI i utdanning]].

### Vurder på nytt den avhengige variabelen

Vurder følgende distinksjoner.

| Hvis du er interessert i… | Vær forsiktig med å stole utelukkende på… | Vurder også å måle… |
| --- | --- | --- |
| Læring | Kvaliteten på AI-assistert arbeid | Selvstendig prestasjon og forsinket retensjon |
| [[critical-thinking|Kritisk tenkning]] | En selvrapportert skala for kritisk tenkning | Vurdering av ukjente påstander og evidens |
| AI-kompetanse | Selvtillit ved bruk av AI | Gjenkjenning og korrigering av plausible AI-feil |
| Metakognisjon | Opplevd forbedring | Nøyaktigheten av prediksjoner om egen prestasjon |
| Engasjement | Klikk, meldinger og tid på oppgaven | Forklaringer, revisjoner, spørsmål og resonnement |
| [[ai-feedback-quality|Effektivitet av tilbakemelding]] | Kvaliteten på generert tilbakemelding | Hvordan lærende bruker tilbakemelding og presterer etterpå |
| [[creativity|Kreativitet]] | Kvaliteten på et generert produkt | Selvstendig idégenerering og mangfold av påfølgende løsninger |
| Faglig utvikling | Oppmøte og tilfredshet | Endringer i [[pedagogy|undervisningspraksis]] og [[student-experience|studenterfaringer]] |
| Rettferdighet | Gjennomsnittlig prestasjon | Forskjeller i utbytte, feil og tilgang på tvers av grupper |

Se [[self-report-measures|Selvrapporteringsmål]] og [[assessment-validity|Vurderingsvaliditet]].

### «Forbedrer AI læring?»

Forbedrer bruk av bøker læring?

Forbedrer det å jobbe med en annen person læring?

Forbedrer bruk av internett læring?

Dette er alle potensielt forskbare spørsmål, selv om du kanskje får vanskeligheter med å finne ut hva du skal gjøre med svarene.

Et AI-system kan fungere som en lærebok, fasit, veileder, simulert pasient, redaktør, samarbeidspartner, kalkulator, søkemotor, coach eller noen som gjør leksene dine for deg.

Noen ganger innenfor den samme samtalen.

Vi trenger betydelig mer spesifisitet om hva folk gjør med AI, hva de ellers ville ha gjort, og hva som endres som følge av det.

### Vær mer oppmerksom på sammenligningsbetingelsen

Tenk deg at en AI-veileder gir studentene individuell øving, umiddelbar tilbakemelding, gjennomarbeidede eksempler, hint og muligheter til å rette feilene sine.

Studentene i sammenligningsgruppen hører på en forelesning.

Hvis AI-gruppen presterer bedre, hvor mye av forskjellen kan tilskrives AI?

Hva ville skjedd hvis du ga sammenligningsgruppen de samme øvingsmulighetene, tilbakemeldingen, eksemplene og hintene ved hjelp av konvensjonelle undervisningsmaterialer?

Dette er en variant av en tiår gammel debatt i forskningen på utdanningsteknologi om de relative bidragene fra undervisningsmedier og undervisningsmetoder.

AI kompliserer den debatten betydelig, siden det dynamisk kan delta i og endre selve undervisningsmetoden.

### Vurder noen alternative teoretiske perspektiver

Mye av diskusjonen rundt AI innebærer en implisitt antakelse om at kunnskap er noe som kan overføres fra ett informasjonsbehandlingssystem til et annet.

Hvis læring primært besto i å motta nøyaktig, passende formatert informasjon, ville det pedagogiske problemet vært betydelig enklere enn det er.

Flere andre perspektiver antyder forskjellige forskningsspørsmål.

| Teoretisk perspektiv | Eksempel på forskningsspørsmål |
| --- | --- |
| [[constructivist|Konstruktivisme]] | Hvordan påvirker AI-assistanse lærendes konstruksjon og revidering av egne forklaringer? |
| [[sociocultural-learning|Sosiokulturell læring]] | Hvordan endrer AI deltakelse, læretid, dialog og relasjoner i et læringsfellesskap? |
| [[distributed-cognition|Distribuert kognisjon]] | Hvilke kapabiliteter oppstår fra den kombinerte aktiviteten til mennesker, AI-systemer og andre ressurser? |
| [[embodied-learning|Kroppslig forankret læring]] | Hva skjer når fysisk manipulering, persepsjon, eksperimentering og handling erstattes av språkbaserte forklaringer? |
| [[situated-learning|Situert læring]] | Kan lærende anvende det de har lært gjennom AI-støttede aktiviteter, i situasjonene der kunnskapen faktisk trengs? |
| [[self-determination-theory|Selvbestemmelsesteorien]] | Under hvilke betingelser støtter eller undergraver AI [[self-determination-theory|autonomi, kompetanse og relasjoner]]? |
| [[activity-theory-aied|Aktivitetsteori]] | Hvordan endrer introduksjonen av AI målene, rollene, reglene og arbeidsdelingen i en pedagogisk aktivitet? |

Tenk for eksempel at du prøver å lære noen å sykle utelukkende gjennom en samtale med en ekstremt kunnskapsrik AI-veileder.

Tenk nå over hvor mye av vår forståelse av mer abstrakte begreper (kraft, likevekt, akselerasjon, grenser, endringsrater osv.) som også kan innebære erfaringer med å handle på og samhandle med verden.

Hvordan ville en AI-veileder utformet fra et kroppslig eller enaktivt perspektiv sett ut?

Kanskje ville den brukt betydelig mindre tid på å generere forklaringer og betydelig mer tid på å få studentene til å manipulere objekter, lage prediksjoner, observere fenomener, teste ideer og vurdere tolkningene sine på nytt.

Dette er teoretiske og designmessige muligheter som jeg spesielt ønsker å se undersøkt.

### Noen forskningsspørsmål jeg ønsker mer oppmerksomhet på

- Hva skjer når studenter har tilgang til AI gjennom et helt studieprogram?
- Hvordan skiller studenter som først utvikler ekspertise uten AI, seg fra dem som utvikler ekspertise med omfattende AI-assistanse?
- Hvilke typer kunnskap og erfaring er nødvendige for å gjenkjenne AI-genererte feil?
- Når frigjør [[cognitive-offloading|kognitiv avlastning]] ressurser til mer sofistikert tenkning, og når forstyrrer det utviklingen av ekspertise?
- Hvordan påvirker AI studentenes vilje til å holde ut, søke hjelp, tåle usikkerhet og revidere overbevisningene sine?
- Hvordan påvirker omfattende interaksjon med AI studentenes interaksjoner med undervisere og andre studenter?
- Kan AI hjelpe undervisere med å bli mer effektive lærere selv når AI-en ikke lenger er tilgjengelig?
- Hvilke relativt rimelige, ikke-AI-intervensjoner gir sammenlignbare eller bedre pedagogiske utfall?
- Hvordan kan vi designe pedagogisk AI som hjelper folk med å bli gradvis mindre avhengige av assistansen?
- Hvilke pedagogiske kapabiliteter blir mulige gjennom vedvarende [[human-ai-collaboration|menneske-AI-samarbeid]] som ingen av partene kunne oppnådd selvstendig?

Det siste spørsmålet er spesielt viktig. Å måle selvstendig prestasjon er avgjørende når vi er interessert i utviklingen av selvstendige kapabiliteter. Det fanger ikke opp alt vi med rette kan ønske at studentene skal lære om å jobbe med andre mennesker og teknologier.

Vi trenger gode mål på begge.

**Se også**

- [[limitations-in-aied-research|Begrensninger i forskningen på AI i utdanning]]
- [[research-gaps-aied|Betydelige hull i forskningslitteraturen]]
- [[evaluating-ai-interventions-methods|Å evaluere AI-intervensjoner]]
- [[reporting-interpreting-aied-research|Beste praksis for å rapportere og tolke forskning på AI i utdanning]]
- [[theories-and-frameworks|Teorier og rammeverk]]

## Noen ting å huske på om forskning på AI i utdanning

At det finnes tusenvis av forskningsartikler om et tema, betyr ikke nødvendigvis at vi har like mange uavhengige, like pålitelige evidensbiter som støtter en bestemt konklusjon.

Noen av disse artiklene er eksperimenter, noen er spørreundersøkelser, noen er litteraturgjennomganger, noen beskriver utviklingen av ny teknologi, noen er teoretiske artikler, og noen er preprints som ennå ikke har vært gjennom fagfellevurdering.

Dessuten er en betydelig mengde [[history-of-aied|forskning på AI i utdanning eldre enn utgivelsen av ChatGPT]].

Det er flere grunner til å være forsiktig med å tolke enkeltfunn.

- Mange studier omfatter relativt små antall deltakere i bestemte emner eller institusjoner.
- Mange måler relativt kortsiktige utfall.
- Noen stoler i stor grad på deltakernes oppfatninger av egen læring.
- Noen sammenligner vesentlig forskjellige undervisningstilnærminger.
- AI-verktøy kan endre seg betydelig mellom tidspunktet en studie ble gjennomført, og tidspunktet den ble publisert.
- Studentene som velger å bruke en bestemt teknologi, kan allerede skille seg fra dem som ikke gjør det.
- En gjennomsnittlig forbedring kan skjule betydelige forskjeller i hvem som har utbytte, og hvem som opplever vanskeligheter.

Se [[limitations-in-aied-research|Begrensninger i forskningen på AI i utdanning]] for mer informasjon.

Jeg ville vært spesielt forsiktig med å generalisere fra en overskrift som sier at AI forbedrer eller skader læring med en bestemt prosentandel.

Men vi trenger heller ikke å vente ti år til for å ta informerte pedagogiske beslutninger.

Vi har allerede tiår med forskning på læring, hukommelse, motivasjon, tilbakemelding, øving, undervisningsdesign, menneske-maskin-interaksjon og utvikling av ekspertise som kan hjelpe med å informere disse beslutningene.

AI gir oss noen interessante nye måter å anvende, undersøke og av og til revurdere den forskningen.

## Én siste tanke

Tenk deg at du kunne erverve alle produktene av noen andres utdanning.

Du kunne ha alle deres fullførte oppgaver, notatene deres, forskningsoppgavene deres, dataprogrammene deres, [[technical-and-professional-writing|labrapportene]] deres, deres riktige svar på eksamensspørsmål osv.

Ville du da ha utdanningen deres?

Selvfølgelig mangler det noen ganske viktige ting.

Tenk deg nå at du hadde tilgang til noen som kunne gi deg ytterligere forklaringer når du trengte dem, hjelpe deg å øve på ting du strevde med, utfordre antakelsene dine, introdusere deg for alternative perspektiver, simulere situasjoner du kan møte i yrkeslivet, og gi deg tilbakemelding når du prøvde noe nytt.

Hva kunne du lært som du tidligere ikke klarte?

AI gjør potensielt begge disse scenarioene tilgjengelige for betydelig flere mennesker.

**Hvilke av disse erfaringene designer vi utdanningssystemene våre for å oppmuntre, belønne og muliggjøre?**

## Hvor du kan gå videre

Hvis du ønsker å utforske noe av forskningen bak disse anbefalingene, kan du begynne med følgende.

- [[top-10-findings-ai-education-instructors|De ti viktigste funnene fra forskningen på AI i utdanning]]
- [[addressing-common-misconceptions-ai-education|Vanlige misoppfatninger om AI i utdanning]]
- [[does-ai-help-students-learn|Hjelper AI studenter å lære?]]
- [[what-not-to-do-ai-education|Hva bør utdannere unngå å gjøre med AI?]]
- [[making-ai-better-at-supporting-learning|Hvordan kan vi gjøre AI bedre til å støtte læring?]]
- [[interpreting-and-applying-aied-research|Hvordan tolke og anvende forskning på AI i utdanning]]
