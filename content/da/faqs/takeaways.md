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
title: "Hvad er de vigtigste budskaber fra forskningen i AI i uddannelse, og hvad bør vi gøre anderledes?"
updated: "2026-12-16T22:23:03-05:00"
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

## Hvis du kun har et minut

Det sandsynligvis vigtigste budskab fra [[ai-education|forskningen om AI i uddannelse]] er, at **AI kan hjælpe dig med at klare en opgave bedre, samtidig med at den gør dig mindre i stand til at løse lignende opgaver på egen hånd.**

Den kan også hjælpe dig med at lære at gøre ting, du tidligere ikke kunne gøre.

For eksempel: Forestil dig, at du gav næsten 1.000 [[secondary-education|gymnasieelever]] nogle matematikopgaver som øvelse. Nogle elever måtte bruge deres lærebøger og noter, andre måtte også bruge en [[conversational-ai|chatbot]] til alment brug, og en tredje gruppe havde adgang til en [[intelligent-tutoring|AI-vejleder]], der var designet med hjælp fra deres lærere.

**Hvilken gruppe ville du forvente klarede sig bedst til en efterfølgende eksamen, hvor ingen af eleverne måtte bruge AI?**

Her er, hvad [[generative-ai-guardrails-harm-learning|Bastani og kolleger (2025)]] fandt.

| Elever, der brugte… | Præstation på øvelsesopgaver | Præstation til en efterfølgende eksamen uden AI |
| --- | --- | --- |
| Ingen AI | Sammenligningsgruppe | Sammenligningsgruppe |
| En chatbot til alment brug | 48 % højere | 17 % lavere |
| En AI-vejleder designet til at støtte læring | 127 % højere | Ingen signifikant forskel |

Begge AI-værktøjer brugte den samme underliggende model (GPT-4). Lærerne var med til at designe det ene, så det gav hints, forudsagde almindelige fejl og guidede eleverne gennem opgaverne. Det andet lignede det, eleverne ville møde, hvis de brugte en chatbot til alment brug. Procenterne er relative forskelle i forhold til den gruppe, der øvede uden AI.

Interessant nok: Selv de elever, der klarede sig **127 % bedre** på øvelsesopgaverne, klarede sig ikke signifikant bedre til eksamen.

I et andet [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|eksperiment med universitetsstuderende i fysik]] oplevede studerende, der brugte en særligt designet AI-vejleder, dog mere end det dobbelte af den mediane [[learning-gains|læringsgevinst]] hos studerende i en klasse med [[active-learning|aktiv læring]], på kortere tid. Det gjaldt to bestemte lektioner, hvor læringen blev målt kort efter.

Så hjælper AI med at lære, eller skader den læringen?

Tja, hjælper det din læring, eller skader det den, når nogen hjælper dig med lektierne?

Det afhænger sandsynligvis ret meget af, hvad du og den anden person laver.

Hvis jeg skulle koge betydningen af tusindvis af forskningsartikler ned til nogle få anbefalinger, ville de være følgende.

- **Vær opmærksom på, hvad personen, der bruger AI, lærer at gøre.** At gennemføre en læringsaktivitet med succes og at lære af den aktivitet er to forskellige ting.
- **Brug AI til at skabe flere muligheder for at øve sig, få [[feedback|feedback]], udforske idéer og anvende det, du lærer.** Vær især forsigtig med at bruge den til at fjerne de muligheder.
- **Antag ikke, at du vil opdage, når AI tager fejl, eller når du bliver for afhængig af den.** Vi er ikke særlig gode til nogen af de to ting (se [[automation-bias|automatiseringsbias]] og [[metacognition|metakognition]]).
- **Genovervej nogle af vores eksisterende undervisningspraksisser.** AI afslører problemer med, hvordan vi traditionelt har undervist, bedømt, motiveret og støttet studerende.
- **Lær mere om, hvordan mennesker lærer.** Forståelse for læring, motivation, menneskelig adfærd og effektiv undervisning vil sandsynligvis tjene dig i længere tid end at vide, hvordan man bruger et bestemt AI-værktøj.

## Hvem er du?

- [Jeg er studerende](#if-you-are-a-student)
- [Jeg er underviser eller lærer](#if-you-are-an-instructor-or-teacher)
- [Jeg er forælder eller omsorgsperson](#if-you-are-a-parent-or-caregiver)
- [Jeg er undervisningsdesigner](#if-you-are-an-instructional-designer)
- [Jeg står for kompetenceudvikling af undervisere eller faglig udvikling](#if-you-provide-faculty-or-professional-development)
- [Jeg udvikler undervisningssoftware eller AI-værktøjer](#if-you-develop-educational-software-or-ai-tools)
- [Jeg er uddannelsesadministrator eller politiker](#if-you-are-an-educational-administrator-or-policymaker)
- [Jeg laver uddannelsesforskning](#if-you-conduct-educational-research)

Du har måske også glæde af nogle af forslagene til de andre grupper.

## Hvis du er studerende

**Den korte version.** Nogle af de mest fristende måder at bruge AI på for at gøre skolearbejdet lettere kan også gøre det sværere for dig at klare dig i senere kurser og i din karriere. Heldigvis er der nogle forholdsvis enkle måder at bruge AI på, der faktisk kan hjælpe dig med at lære mere og udnytte din studietid bedre.

### Hvor meget lærer du egentlig?

Tænk på den sidste opgave, du løste med hjælp fra AI.

- Hvis du skulle løse en lignende opgave i morgen uden AI, hvor godt tror du så, du ville klare den?
- Kunne du forklare dine svar til en anden? Kunne du forklare, hvorfor nogle alternative svar ville være forkerte?
- Hvis AI havde givet dig et forkert svar, hvor sandsynligt er det så, at du ville have opdaget det?
- Har du nogensinde klaret lektieopgaver godt for derefter at blive overrasket over, hvor dårligt du klarede en eksamen i det samme stof?

Før du læser videre, kan du måske prøve at besvare et af spørgsmålene fra den opgave uden at kigge på dine tidligere svar.

Hvordan gik det?

### »Men jeg forstod alt, hvad AI forklarede mig.«

Det gjorde du sikkert. Desværre betyder det ikke nødvendigvis, at du kan huske eller anvende det senere, at du forstår noget, mens nogen forklarer det for dig.

Har du nogensinde set nogen spille på et musikinstrument, dyrke sport, tegne et billede eller løse en matematikopgave og tænkt, at det så forholdsvis let ud, indtil du selv prøvede?

Noget lignende sker, når du studerer. At læse dine noter igen, se videoer og læse AI-genererede forklaringer kan alle give dig en misvisende *følelse af at vide*.

Psykologer studerer dette som en del af [[metacognition|metakognition]] (vores evne til at overvåge og regulere vores egen tænkning og læring).

I en [[kreijkes-llm-note-taking-reading-comprehension-2026|undersøgelse med elever fra syv gymnasier]] lærte elever om historiske begivenheder ved at tage notater, interagere med en AI-chatbot eller begge dele.

Eleverne syntes, det var lettere, sjovere og mere hjælpsomt at bruge chatbotten end at tage notater.

Tre dage senere scorede eleverne højere efter at have taget notater end efter kun at have brugt chatbotten på **alle tre mål for læring**, herunder [[reading-education|læseforståelse]].

Desværre er det ikke nødvendigvis en god indikator for, hvor meget du rent faktisk lærer, hvor meget du *føler*, du lærer.

### »Hvorfor skal jeg lære det her, hvis AI kan gøre det for mig?«

Det er faktisk et godt spørgsmål, og et, dine undervisere bør være klar til at besvare.

Der er bestemt ting, du sandsynligvis ikke behøver bruge lige så meget tid på at lære at gøre i fremtiden.

Men forestil dig, at du skal ansætte nogen til at udfærdige din selvangivelse, designe en bro, diagnosticere en sygdom eller udvikle software til din virksomhed.

Ville du have det godt med at ansætte nogen, der godt kunne bede AI om at gøre de ting, men ikke kunne fortælle dig, om resultaterne var rigtige?

En af vanskelighederne ved at blive [[reducing-over-reliance|for afhængig af AI]], når du først lærer noget, er, at du måske springer nogle af de erfaringer over, der til sidst ville gøre dig i stand til at bruge AI effektivt og genkende dens fejl.

Jo mere du ved om et emne, jo mere nyttig kan AI potentielt være for dig.

### Nogle forslag til at studere med AI

**1. Prøv at besvare spørgsmålet selv først.**

Også selv om du er ret sikker på, at du vil svare forkert.

At forsøge at besvare et spørgsmål kan hjælpe dig med at identificere huller i din forståelse og give dig noget konkret at lede efter, når du får feedback.

Hvis du slet ikke ved, hvor du skal begynde, så bed om et [[worked-examples|gennemarbejdet eksempel]] på, hvordan man løser en lignende opgave.

**2. Lad AI quizze dig i stedet for blot at forklare dig tingene.**

En af de mest effektive studiestrategier er [[retrieval-spacing-interleaving|henteøvelse]] (at teste dig selv).

For eksempel kan du prøve følgende prompt med materiale, du har lov til at dele.

> Jeg læser til en eksamen i introduktionspsykologi. Stil mig ét spørgsmål ad gangen ud fra disse læringsmål. Tag situationer med, hvor jeg skal anvende det, jeg har lært. Vent på mit svar, før du giver mig feedback. Hvis jeg tager fejl, hjælp mig med at finde ud af hvorfor. Spørg mig en gang imellem om noget andet, jeg har misset tidligere.

Du vil sandsynligvis finde det sværere end at lade AI generere en studievejledning til dig.

Det er en del af grunden til at gøre det.

**3. Brug AI til at hjælpe dig med at finde ud af, hvorfor du får noget forkert.**

> Her er, hvordan jeg forsøgte at løse denne opgave. På hvilket tidspunkt begyndte jeg at gå galt? Løs ikke resten af opgaven for mig endnu.

**4. Spred din studietid ud over flere dage.**

Lad AI hjælpe dig med at planlægge flere kortere studiesessioner. Gå ind imellem tilbage og øv materiale fra tidligere på semesteret.

At kunne besvare et spørgsmål fem minutter efter, du har læst noget, er en betydeligt nemmere præstation end at kunne besvare det to uger senere.

**5. Få en second opinion (især når AI er enig med dig).**

AI-værktøjer er nogle gange enige med brugerne, også når de tager fejl (se [[ai-sycophancy|AI-sycophancy]]).

Tjek vigtige oplysninger mod din lærebog, kursusmaterialer, originale kilder, undervisere, vejledere osv.

**6. Find ud af, hvilken brug af AI der er tilladt ved hver opgave.**

Noget, der opmuntres til i et kursus, kan blive betragtet som snyd i et andet. Selv inden for det samme kursus kan den passende brug af AI variere fra opgave til opgave.

Og hvis du bruger AI, fordi du er overvældet, forvirret, bagud med dit arbejde eller bekymret for at dumpe, så overvej at fortælle din underviser, at du har det svært. Du har måske langt flere muligheder for [[help-seeking|at få hjælp]], end du er klar over.

### Noget, du kan prøve i denne uge

Før din næste eksamen: forudsig, hvilken karakter du får. Tag derefter en prøveeksamen uden at kigge i dine noter eller få hjælp fra AI.

Sammenlign dine forudsagte og faktiske point.

Du lærer måske noget, der er langt mere nyttigt om, hvordan du forbereder dig til eksamen, end du ville ved at bruge samme tid på at læse dine noter igen.

**Se også**

- [[study-with-ai|Hvordan bruger jeg AI til at studere og lære effektivt?]]
- [[prepare-students-ai-careers|Hvordan forbereder jeg mig på en karriere med AI?]]
- [[verify-ai-output|Hvordan kan jeg verificere AI-genererede oplysninger?]]
- [[cognitive-offloading|Kognitiv udlicitering]]
- [[help-seeking|Hjælpsøgning]]

## Hvis du er underviser eller lærer

**Den korte version.** Hvis der er én ting, jeg ville anbefale at gøre som svar på AI, ville det være at genoverveje, hvad studerende rent faktisk skal gøre for at klare sig godt i dit kursus. Hvor tæt svarer det til det, du ønsker, de skal lære?

### Lidt af et tankeeksperiment

Forestil dig en studerende, der gør følgende.

- Møder ikke op til dine forelæsninger og ser ikke dine [[video-education|undervisningsvideoer]].
- Læser ikke de pensumtekster, der er sat for.
- Bruger AI til at løse størstedelen af lektieopgaverne, opgaverne og diskussionsopslagene.
- Lærer nok information udenad til at bestå de resterende quizzer eller eksamener.
- Slutter semesteret med forholdsvis lidt ekstra viden eller færdighed.

Hvilken karakter kunne den studerende potentielt få i dit kursus?

Et A? Et B? Et C?

Forestil dig nu en anden studerende, der læser alt pensum, deltager i undervisningen, kæmper med opgaverne, laver fejl, får feedback og forbedrer sin forståelse og sine færdigheder betydeligt i løbet af semesteret.

Kunne den studerende potentielt få en lavere karakter end den første studerende?

Hvis ja, bør du måske genoverveje visse aspekter af dit kursusdesign og dine bedømmelsespraksisser.

Interessant nok har en eller anden version af dette problem eksisteret længe før ChatGPT.

### »Mit største problem med AI er, at studerende bruger det til at snyde.«

Det er bestemt en legitim bekymring.

Men forestil dig, at nogen i morgen opfinder en helt præcis [[ai-detection|AI-detektor]], der virker med alle nuværende og fremtidige AI-værktøjer.

Hvor stor en procentdel af dine studerende ville nu gøre følgende?

- Læse de pensumtekster, der er sat for?
- Begynde at arbejde på opgaverne tidligere?
- Studere mere effektivt?
- Søge hjælp, når de støder på vanskeligheder?
- Anvende den feedback, du giver dem?
- Huske og bruge det, de lærte, seks måneder efter at de har afsluttet dit kursus?

At fjerne én måde at undgå at lære på fører ikke nødvendigvis til, at studerende engagerer sig i de aktiviteter, der ville hjælpe dem med at lære.

Og selvfølgelig har vi ikke i dag noget, der ligner en helt præcis AI-detektor. Eksisterende detektorer kan fejlidentificere menneskelig skrift, undlade at identificere AI-genereret skrift og ramme nogle grupper af studerende uforholdsmæssigt hårdt. Jeg vil anbefale ikke at bruge detektorscorer til at fastslå, at en studerende har snydt.

Se [[should-we-use-ai-detectors|Bør vi bruge AI-detektorer?]].

### Genovervej, hvad dine opgaver bedømmer

Forestil dig, at et af dine læringsmål er, at studerende skal kunne vurdere troværdigheden af information.

Du kræver, at studerende skriver en forskningsopgave, der inddrager fem videnskabelige kilder.

Tidligere ville studerende, i processen med at løse den opgave, måske have skullet gøre alt følgende.

1. Identificere et forskningsbart spørgsmål.
2. Søge efter relevant information.
3. Læse og sammenligne flere kilder.
4. Vurdere troværdigheden af de kilder.
5. Forene modstridende fund.
6. Udvikle og formidle et evidensbaseret argument.

AI kan nu potentielt gennemføre alle seks af de trin.

Selv hvis den resulterende opgave er fremragende, hvor meget kan du så slutte om den studerendes evne til at gøre nogen af de ting?

Dette er et spørgsmål om [[assessment-validity|bedømmelsesvaliditet]].

Du kan overveje at inddrage nogle af følgende aktiviteter i opgaven.

| I stedet for udelukkende at stole på… | Kan du også lade studerende… |
| --- | --- |
| En bibliografi | Forklare, hvorfor de inkluderede én kilde og valgte en anden fra. |
| En [[meta-analysis-systematic-review|litteraturgennemgang]] | Forene to tilsyneladende modstridende forskningsfund. |
| En løst matematikopgave | Diagnosticere en fejl i en anden persons løsning. |
| En laboratorierapport | Forklare et uventet resultat og foreslå et opfølgende eksperiment. |
| Et computerprogram | Ændre programmet som svar på et nyt krav. |
| Et diskussionsopslag | Svaret på en klassekammerats konkrete indvending og overveje deres oprindelige standpunkt igen. |
| En afsluttende opgave | Forklare to væsentlige revisioner, de foretog, og hvorfor. |

Selvfølgelig kan AI potentielt hjælpe studerende med at gennemføre disse ekstra aktiviteter også.

Det er en grund til, at jeg ikke ville bruge for meget tid på at prøve at opfinde helt AI-sikre opgaver. Prøv i stedet at indsamle flere forskellige former for evidens for studerendes læring, herunder muligheder for, at studerende kan demonstrere deres forståelse under forhold, der er passende for den færdighed, du bedømmer.

For et [[asynchronous-online-courses-ai|asynkront onlinekursus]] kunne det omfatte korte individuelle samtaler, tilgængelige optagne forklaringer, interaktive cases eller lejlighedsvise muligheder for at anvende tidligere lært stof på ukendte situationer.

Se [[redesign-assessment-ai-era|At redesigne bedømmelse til AI-æraen]].

### Genovervej, hvorfor dine studerende bruger AI

Hvis en studerende bruger AI til at løse dine opgaver for dem, hvad er så årsagen til den adfærd?

Måske den studerende…

- Ser ringe relevans i opgaven.
- Tror, at alle andre bruger AI.
- Ventede til sidste øjeblik.
- Tror ikke, de er i stand til at løse opgaven godt.
- Har to job og passer familiemedlemmer.
- Ved ikke, hvordan man studerer eller kommer i gang.
- Er mere bekymret for at miste point end for at lære.
- Har opdaget, at de kan få en bedre karakter ved at lade AI løse opgaven.

Ville den samme intervention virke lige godt for alle otte af disse studerende?

Sandsynligvis ikke.

Flere veletablerede psykologiske teorier kan hjælpe os med at tænke disse spørgsmål igennem.

| Teori eller ramme | Spørgsmål, du måske kan stille om dit kursus |
| --- | --- |
| [[self-determination-theory|Selvbestemmelsesteorien]] | Har studerende meningsfulde valg? Muligheder for at opleve succes? Forbindelser med andre mennesker? |
| [[theory-of-planned-behavior|Planlagt adfærdsteori]] | Hvad tror studerende om at bruge AI? Hvad tror de, deres klassekammerater laver? Hvor dygtige føler de sig til at løse arbejdet selv? |
| [[self-efficacy|Selvvirkningsevne]] | Har studerende tilstrækkelig evidens for, at de kan klare det gennem egen indsats? |
| [[self-regulated-learning|Selvreguleret læring]] | Har studerende lært at planlægge, overvåge deres forståelse, få hjælp og justere deres studiestrategier? |
| [[belonging|Socialt tilhør]] | Føler studerende sig trygge ved at indrømme, at de har det svært? |

Disse antyder betydeligt flere muligheder for at håndtere [[ai-misuse-learning-harm|AI-misbrug]] end blot at tilføje endnu et afsnit til din kursusplan.

Hvis prokrastination for eksempel bidrager til AI-misbrug, kan du lade studerende gennemføre de første fem minutter af en stor opgave i timen eller som del af en tidligere onlineaktivitet.

Hvis studerende tvivler på deres evne til at klare det, så giv eksempler på tidligere studerendes kampe og forbedring, muligheder for øvelse med lav indsats og feedback, de faktisk kan bruge, før de får en endelig karakter.

### »Men studerende vil bruge AI i deres karrierer. Bør vi ikke lade dem bruge det nu?«

Ofte ja.

Men overvej forskellen mellem, hvad en erfaren revisor og en nybegyndende revisorelev kan lære af at bruge AI til at lave et regnskab.

Revisoren kan spare tid på at gennemføre noget, de allerede har lært at gøre. Den studerende kan spare tid ved at undgå den aktivitet, hvorigennem de ville have lært at gøre det.

Du kan skelne mellem tre forskellige læringsmål.

- **At lære at udføre en færdighed selvstændigt.** Lad studerende øve og demonstrere færdigheden selv, med passende undervisningsmæssig støtte.
- **At lære at udføre en færdighed med AI.** Lær studerende at bruge AI effektivt og at genkende og rette dens fejl.
- **At lære hvornår og om man skal bruge AI.** Lad studerende sammenligne alternativer og begrunde deres beslutninger.

Alle tre kunne potentielt være læringsmål i det samme kursus.

### Gør dine AI-policyer mere specifikke

I stedet for blot at fortælle studerende, at AI er tilladt eller forbudt, så giv nogle eksempler, der knytter sig til den konkrete opgave.

For eksempel kan du for en forskningsopgave give studerende disse retningslinjer.

- **Opmuntres.** Bed AI om at foreslå mulige modargumenter til din egen tese.
- **Tilladt med åbenhed.** Få feedback på strukturen i dit udkast, og forklar, hvilke forslag du indarbejdede.
- **Ikke tilladt.** Aflever en AI-genereret analyse af kilder, du ikke har læst.

Forklar, hvorfor du har lavet disse skel, i forhold til hvad studerende lærer at gøre. Se [[course-ai-policy|At udvikle en AI-policy for et kursus]].

### Hvad med selv at bruge AI?

Der er også nogle lovende fund her.

I en [[roy-chatgpt-lesson-preparation-nfer-2024|randomiseret undersøgelse med 68 gymnasier i England]] brugte naturfagslærere, der brugte ChatGPT, cirka 56 minutter om ugen på at forberede lektioner og materialer til de undersøgte klasser, mod 82 minutter for sammenligningsgruppen. Uafhængige bedømmere fandt ikke en signifikant forskel i kvaliteten af materialerne.

Nogle ting, du kan prøve at bruge AI til, omfatter følgende.

- Generere eksempler og ikke-eksempler på et svært begreb.
- Identificere mulige misforståelser eller forvirrende aspekter af en opgave.
- Udvikle yderligere øvelsesopgaver med feedback.
- Skabe cases og scenarier, der er relevante for studerendes interesser og karrieremål.
- Foreslå alternative måder at forklare noget, som studerende kæmper med.
- Identificere mulige uoverensstemmelser mellem dine læringsmål, aktiviteter og bedømmelser.

Jeg ville være betydeligt mere forsigtig med at uddelegere [[ai-grading-fairness-reliability|bedømmelse]], [[ai-feedback-at-scale|konsekvensrig feedback]] og beslutninger om enkelte studerende til AI. Gennemgå genererede materialer selv, og beskyt [[privacy|studerendes privatliv]].

Du kan også overveje, hvad du kunne bruge den tid, du sparer, til. Kunne du for eksempel bruge lidt mere af den tid på at interagere med studerende, der ellers ville få forholdsvis lidt individuel opmærksomhed?

### Noget, du kan prøve før næste semester

Vælg en vigtig opgave i dit kursus. Løs den selv ved hjælp af AI under forhold, der ligner dem, dine studerende har.

Stil derefter dig selv følgende spørgsmål.

1. Hvad skulle jeg kunne for at løse denne opgave?
2. Hvad kunne jeg slippe afsted med at vide absolut intet om?
3. Hvilke af de ting ønsker jeg faktisk, at mine studerende skal lære?
4. Hvilke ændringer kunne jeg lave for at give studerende mere øvelse og give mig bedre evidens for deres læring?

**Se også**

- [[reducing-over-reliance|Hvordan forhindrer jeg, at studerende bliver for afhængige af AI?]]
- [[reduce-ai-cheating|Hvordan kan jeg reducere AI-relateret snyd?]]
- [[incorporating-ai-literacy|Hvordan kan jeg indarbejde AI-kompetence i mine kurser?]]
- [[asynchronous-online-courses-ai|AI i asynkrone onlinekurser]]
- [[what-not-to-do-ai-education|Hvad bør undervisere undgå at gøre med AI?]]

## Hvis du er forælder eller omsorgsperson

**Den korte version.** Vær mindst lige så opmærksom på, hvad dit barn bliver i stand til at gøre, som du er på deres karakterer og på, om de har lavet deres lektier.

### Hvornår bør du være bekymret?

Forestil dig, at dit barn tidligere brugte en time på at lave matematiklektier, ofte gik i stå og indimellem bad dig om hjælp.

Nu laver de deres lektier på 15 minutter, får næsten alt rigtigt og beder sjældent om hjælp.

Ville du betragte det som en god nyhed?

Det kunne det bestemt være. De har måske udviklet en meget bedre forståelse af stoffet.

Det kunne også betyde, at nogen eller noget andet i stigende grad gør mere af arbejdet for dem.

I et [[generative-ai-guardrails-harm-learning|stort eksperiment med gymnasieelever i matematik]] klarede elever med adgang til en chatbot til alment brug øvelsesopgaverne 48 % bedre, men klarede sig efterfølgende 17 % dårligere til en eksamen uden AI end elever, der øvede uden den.

### »Mit barn bør ikke have brug for hjælp til lektierne.«

Faktisk er det at lære [[help-seeking|hvordan og hvornår man får hjælp]] en vigtig færdighed i sig selv.

Overvej nogle af de forskellige måder, du kan hjælpe et barn med at lære at cykle.

Du kunne holde fast i cyklen, mens de lærer at holde balancen, demonstrere hvordan bremserne virker eller hjælpe dem op igen, efter de er faldet.

Du kunne også sætte dem i en cykelanhænger og trække dem rundt i nabolaget.

Du kommer sandsynligvis betydeligt længere med den sidste tilgang.

Det samme gælder hjælp til lektier fra forældre, vejledere, søskende og AI.

### Nogle ting, du kan prøve

- Spørg indimellem dit barn, om de vil lære dig noget, de for nylig har lært.
- Spørg, hvad de først fandt svært, og hvad der hjalp dem med at finde ud af det.
- Lad dem vise dig et eksempel på noget, AI har svaret forkert.
- Opfordre dem til at forsøge at løse en opgave, før de beder om hjælp, når det er passende.
- Hvis de kæmper, så hjælp dem med at formulere et konkret spørgsmål, de kan stille deres lærer.
- Spørg deres lærer, hvilken brug af AI der er passende for de aktiviteter, de laver.
- Find ud af, hvilke oplysninger et AI-værktøj indsamler, hvilke aldre det er beregnet til, og hvilket tilsyn eller hvilken tilladelse der kræves.

Du behøver ikke nødvendigvis kende svaret selv for at være til hjælp.

For eksempel kan du med et alderssvarende, godkendt værktøj stille følgende spørgsmål.

> Mit barn har svært ved at forstå, hvorfor 1/4 er mindre end 1/3. Foreslå en aktivitet, vi kan lave sammen med ting, vi har derhjemme. Tag nogle spørgsmål med, jeg kan stille for at finde ud af, hvad de tænker.

Du ender måske med at folde to ens stykker papir, ét i tre dele og ét i fire dele. Bed dit barn forudsige, hvilket stykke der bliver størst, før du lægger det ene oven på det andet.

Interessant nok kan det at lade et barn forklare, hvad de tænker, give betydeligt mere information end blot at finde ud af, om de fik svaret rigtigt.

### Hvad nu, hvis mit barn bliver anklaget for at bruge AI til at snyde?

Spørg, hvilken evidens der er tilgængelig, hvad opgavebeskrivelsen sagde, og om dit barn har fået mulighed for at forklare sit arbejde.

En [[should-we-use-ai-detectors|AI-detektors score]] alene kan ikke fastslå, at en studerende har snydt.

Og hvis dit barn er ved at blive for afhængigt af AI, så prøv at finde ud af hvorfor. [[anxiety-and-stress|Angst]], vanskeligheder med stoffet, manglende selvtillid, tidspres og usikkerhed om forventningerne kan kræve forskellige former for støtte.

**Se også**

- [[parents-and-families|Forældre og familier]]
- [[ai-guidance-children-under-13|Vejledning om AI-brug for børn under 13]]
- [[ai-anxiety-wellbeing|AI-angst og trivsel]]

## Hvis du er undervisningsdesigner

**Den korte version.** Når du indarbejder AI i en læringsaktivitet, så identificér præcist, hvilke intellektuelle aktiviteter du overlader til AI'en, og hvilke du efterlader til den lærende.

### Hvem er det, der lærer?

Forestil dig, at du har udviklet en onlinelektion, hvor studerende tidligere skulle gøre følgende.

- Læse flere artikler.
- Identificere de vigtigste idéer.
- Sammenligne forskellige forklaringer.
- Organisere idéerne i et begrebskort.
- Forklare sammenhængene mellem begreberne.

Du beslutter at gøre lektionen mere engagerende og tilgængelig ved at indarbejde et AI-værktøj, der opsummerer artiklerne, identificerer hovedidéerne, genererer et begrebskort og forklarer sammenhængene mellem begreberne.

Studerende elsker det. De gennemfører aktiviteten på halv tid.

Hvad skete der med læringsmålene?

Du har måske lige med succes automatiseret det meste af læringsaktiviteten.

### »Men vi reducerer den kognitive belastning.«

At reducere [[cognitive-load-theory|kognitiv belastning]] kan bestemt være hjælpsomt, især for studerende, der er ukendte med et emne.

Men de undervisningsmæssige konsekvenser afhænger ret meget af, *hvilke* kognitive aktiviteter du fjerner.

Overvej for eksempel to anvendelser af AI i et historiekursus.

- AI hjælper en studerende med at navigere i en dårligt organiseret samling af historiske dokumenter.
- AI identificerer de modstridende perspektiver i de dokumenter og udvikler en fortolkning af, hvorfor de er forskellige.

Hvis læringsmålet handler om at fortolke modstridende historiske beretninger, er der en ret vigtig forskel mellem disse to anvendelser.

Den samme AI-genererede opsummering kan være ekstremt hjælpsom for et læringsmål og kontraproduktiv for et andet.

Se [[cognitive-offloading|Kognitiv udlicitering]] og [[worked-examples|Gennemarbejdede eksempler]].

### Genovervej, hvad der udgør en interaktiv læringsaktivitet

En ramme, jeg finder særligt nyttig til at tænke over AI-forstærkede undervisningsaktiviteter, er Michelene Chis [[icap-framework|ICAP-ramme]].

Overvej fire forskellige måder at indarbejde en AI-genereret forklaring i en lektion.

| Type engagement | Eksempel |
| --- | --- |
| Passivt | Læs en AI-genereret forklaring. |
| Aktivt | Fremhæv vigtige dele af forklaringen. |
| Konstruktivt | Udvikl en alternativ forklaring eller identificér en usagt antagelse. |
| Interaktivt | Arbejd sammen med en anden studerende om at løse en uenighed om forklaringen og byg videre på hinandens ræsonnement. |

At interagere med en chatbot udgør ikke nødvendigvis interaktivt engagement i den betydning, denne ramme sigter mod. En studerende kan have en lang samtale med et AI-værktøj og bidrage med meget lidt original tænkning.

### Design med henblik på faldende afhængighed af undervisningsmæssig støtte

Der er en lang forskningstradition for [[scaffolding|stilladsering]], [[worked-examples|gennemarbejdede eksempler]], kognitivt mesterlæreforløb og guidet øvelse, som er særligt relevant for at designe AI-støttede læringsaktiviteter.

For eksempel kan du designe en sekvens, hvor studerende gør følgende.

1. Studerer et eksempel på, hvordan nogen løser en opgave og forklarer sine beslutninger.
2. Løser en delvist løst opgave.
3. Løser en opgave med hints tilgængelige.
4. Løser en lignende opgave selvstændigt.
5. Anvender det, de har lært, i en ukendt situation.
6. Vurderer en AI-genereret løsning, der indeholder en plausibel fejl.

AI kan være nyttig til at udvikle og understøtte hver eneste af disse aktiviteter.

Mængden og typen af assistance, studerende har brug for, vil variere betydeligt med deres [[prior-knowledge|forudgående viden]]. At kræve, at en helt nybegynder kæmper i det uendelige, før de får nogen forklaring, kan være lige så kontraproduktivt som straks at give alle svar.

### Genovervej, hvad du mener med tilgængelighed

AI kan give meget nyttig assistance med transskription, oversættelse, alternative repræsentationer, organisering, læsning og kommunikation.

Vær forsigtig med at antage, at en tilpasning forstyrrer læringen, blot fordi den gør noget lettere.

For eksempel: Hvis en studerende bruger [[speech-and-voice-technologies|tekst-til-tale]] til at få adgang til en [[biology-education|biologi]]lærebog, og dit mål er at forstå cellulær respiration, hvilket pædagogisk formål ville det så tjene at gøre det sværere for den studerende at få adgang til teksten?

Svaret kan være anderledes i en aktivitet, der specifikt er designet til at vurdere selvstændig læseflydende.

Se [[ai-disabled-neurodivergent-learners|Hvordan kan AI støtte studerende med handicap og neurodivergente studerende?]].

### Noget, du kan prøve i dit næste designprojekt

Tilføj to kolonner til dit eksisterende aligneringsdokument eller storyboard for kurset.

| Læringsmål | Hvad gør den lærende faktisk? | Hvad gør AI? |
| --- | --- | --- |
| Vurdere konkurrerende forklaringer | Identificere antagelser og veje evidens | Levere alternative forklaringer, der kan vurderes |
| Diagnosticere en fejl | Finde og forklare fejlen | Generere eksempler, der indeholder almindelige fejl |
| Kommunikere med en klient | Stille spørgsmål og svare på bekymringer | Simulere en klient med bestemte behov |
| Udvikle et argument | Udvælge evidens og forsvare en position | Rejse indvendinger og identificere mulige svagheder |

Hvis de fleste af verberne i dine læringsmål er vandret ind i AI-kolonnen, bør du måske genoverveje dit design.

**Se også**

- [[designing-ai-into-learning|At designe AI ind i læring]]
- [[learning-design|Undervisningsdesign]]
- [[transfer-of-learning|Transfer af læring]]
- [[universal-design-for-learning|Universal design for learning]]

## Hvis du står for kompetenceudvikling af undervisere eller faglig udvikling

**Den korte version.** Overvej at bruge mindre af din tid på faglig udvikling på at demonstrere, hvad AI kan, og mere tid på at hjælpe undervisere med at genoverveje, hvad de beder studerende om at gøre.

### Hvor effektiv var dit seneste AI-workshop?

Hvor stor en procentdel af deltagerne gjorde efterfølgende nogen af følgende?

- Ændrede en opgave eller en bedømmelse.
- Ændrede måden, de gav feedback på.
- Indarbejdede en aktivitet om [[ai-literacy|AI-kompetence]] i et kursus.
- Ændrede måden, de håndterede formodet akademisk misbrug på.
- Indsamlede bedre evidens for studerendes læring.

Hvordan ville du vide det?

Vi gør nogle gange de samme antagelser om underviseres læring, som vi opfordrer undervisere til at genoverveje om studerendes læring.

Vi holder en præsentation, demonstrerer nogle interessante værktøjer, deler en liste med ressourcer og spørger deltagerne, hvor nyttige de fandt oplevelsen.

Derefter håber vi, at de anvender det, de har lært.

### »Undervisere skal blive mere fortrolige med at bruge AI.«

Nogle skal bestemt.

Andre skal måske blive lidt mindre fortrolige med nogle af de måder, de allerede bruger det på.

I en [[ai-literacy-assessment-misalignment|undersøgelse med 288 lærere]] sammenlignede forskere lærernes selvrapporterede AI-kompetence med deres præstation på en vurdering af AI-kompetence.

Blandt deltagerne vurderede 43 sig konsekvent forholdsvis højt, mens de klarede sig dårligere på vurderingen. Yderligere 59 viste det modsatte mønster. Samlet var sammenhængene mellem opfattet og demonstreret kompetence svage. Undersøgelsen var tilgængelig som preprint og omfattede lærere i grundskole og ungdomsuddannelse, så jeg ville være forsigtig med at generalisere de præcise tal til [[higher-ed|universitets]]undervisere.

At øge selvtilliden til at bruge AI og at øge kompetencen til at bruge AI er forskellige mål for faglig udvikling.

### Nogle alternativer til den traditionelle workshop om AI-værktøjer

**1. Lad deltagerne prøve at løse deres egne opgaver ved hjælp af AI.**

Bed dem identificere, hvad studerende kunne undgå at lære og stadig løse opgaven godt.

Giv dem derefter tid til at redesigne den.

**2. Lad deltagerne vurdere nogle faktiske eksempler.**

Her er nogle muligheder, hvor der bruges fiktive eller passende anonymiserede eksempler, hvor det er nødvendigt.

- Tre studerendes opgaver, hvor nogle er skrevet med AI-assistance.
- Flere AI-genererede multiple choice-spørgsmål, der indeholder forskellige slags problemer.
- AI-genereret feedback på et bevidst fejlbehæftet svar fra en studerende.
- En sag om [[academic-integrity|akademisk integritet]] med en studerende, der indebærer tvetydig evidens.
- En AI-genereret lektionsplan, der ser imponerende ud, men giver få muligheder for, at studerende kan øve sig.

Lad deltagerne træffe beslutninger individuelt, før de diskuterer dem med kolleger.

**3. Indarbejd forudsigelse og feedback i dine workshops.**

Før du præsenterer forskningsfund, så bed deltagerne forudsige dem.

For eksempel: I et [[generative-ai-guardrails-harm-learning|gymnasieeksperiment i matematik]] øvede elever med en chatbot til alment brug, en særligt designet AI-vejleder eller ingen AI. Hvilken gruppe ville deltagerne forvente klarede sig bedst til en eksamen uden AI? Hvor sikre er de på, at de kan genkende AI-genereret skrift?

Folk er måske mere tilbøjelige til at genoverveje en overbevisning, når de først har haft mulighed for at erkende, at de har den.

Se [[refutation-text|Tilbagevisningstekst]] og [[misconceptions|Misforståelser]].

**4. Udvikl [[discipline-specific-aied|fagspecifikke]] læringsfællesskaber.**

En engelskunderviser, en svejseunderviser, en sygeplejeunderviser og en calculusunderviser kan have ret forskellige bekymringer om AI.

Giv deltagerne muligheder for at arbejde med kolleger om konkrete problemer forbundet med undervisning i deres fag.

**5. Følg op efter workshoppen.**

For eksempel kan du organisere et program med tre sessioner.

| Session | Aktivitet |
| --- | --- |
| Før semesteret | Redesign en eksisterende opgave sammen med kolleger. |
| I løbet af semesteret | Gennemgå studerendes arbejde, studerendes spørgsmål og uventede vanskeligheder. |
| Efter semesteret | Evaluer resultaterne, revider opgaven og del eksempler. |

### Noget at genoverveje

Forestil dig, at hvert AI-værktøj, du demonstrerede i dine workshops sidste år, forsvandt i morgen.

Hvor meget af det, deltagerne lærte, ville stadig være nyttigt for dem?

Viden om [[assessment|bedømmelsesdesign]], [[motivation|studerendes motivation]], [[feedback|feedback]], [[learning-theories|læringsvidenskab]], [[accessibility|tilgængelighed]], [[verify-ai-output|verifikation]] og [[ethics|etisk beslutningstagning]] ville sandsynligvis overleve en del teknologiske ændringer.

Jeg ville gøre de temaer til gennemgående elementer i et program for faglig udvikling om AI.

**Se også**

- [[faculty-development-ai|Hvordan designer jeg faglig udvikling om AI, der faktisk ændrer praksis?]]
- [[faculty-ai-competencies|Underviseres AI-kompetencer]]
- [[educational-development|Faglig udvikling af undervisning]]

## Hvis du udvikler undervisningssoftware eller AI-værktøjer

**Den korte version.** En af de vigtigste egenskaber ved et AI-værktøj til undervisning kan være, hvad det hjælper den lærende med til sidst at kunne uden værktøjet.

### Ville dit produkt bestå denne test?

Forestil dig, at studerende bruger din undervisningsapplikation i et helt semester.

Deres scorer i applikationen stiger. De gennemfører flere aktiviteter. De fortæller, at de finder den hjælpsom. Lærerne fortæller, at den sparer dem tid.

Derefter vurderer nogen uafhængigt de studerendes evne til at anvende det, de har lært, på ukendte problemer.

Der er ingen forskel mellem studerende, der brugte din applikation, og studerende, der ikke gjorde.

Ville du stadig betragte dit produkt som en succes?

Måske, afhængigt af formålet og omkostningerne. Men hvis du påstår, at det forbedrer læringen, har du et problem.

### »Når den underliggende AI bliver intelligent nok, får vi en fremragende vejleder.«

Forestil dig, at du ansætter en calculusvejleder, der kan gøre følgende.

- Løse hver opgave i din lærebog korrekt.
- Øjeblikkeligt generere en forklaring på hver løsning.
- Give studerende fuldstændige svar, hver gang de beder om det.

Vejlederen finder sjældent ud af, hvad studerende tænker, bemærker ikke, når studerende bliver stadig mere afhængige af assistance, og aner ikke, hvad studerende husker fra én session til den næste.

Ville du betragte den person som en fremragende vejleder?

At være vidende om et emne og at vide, hvordan man hjælper en anden med at lære det emne, er forskellige kompetencer.

Denne skelnen har en lang historie i uddannelsesforskning (se [[tpack|pædagogisk indholdsviden og TPACK]]).

### Hver grænsefladebeslutning er potentielt en undervisningsbeslutning

Overvej nogle af de alternativer, der er tilgængelige, når en studerende møder en svær opgave.

| Funktion | Alternativ, der er værd at undersøge |
| --- | --- |
| Vis svar | Vis et relateret gennemarbejdet eksempel |
| Generer forklaring | Spørg den studerende, hvad de tror, der sker, først |
| Skriv mit essay om | Identificér ét område, der skal tydeliggøres |
| Giv mig endnu et hint | Bed den studerende anvende det forrige hint |
| Tillykke! | Forklar, hvilken del af ræsonnementet der var effektiv |
| Fortsæt til næste lektion | Planlæg en senere mulighed for at hente og anvende begrebet |
| Vis en mestringsscore | Vis, hvad den studerende kan selvstændigt og med assistance |

Det er designhypoteser, der er værd at teste. Nogle studerende vil have brug for mere eksplicit instruktion, og at gøre hver interaktion til en endeløs række af [[socratic-method|sokratiske spørgsmål]] kan være frustrerende og ineffektivt.

### Overvej at udvikle AI-værktøjer til de mennesker, der hjælper studerende med at lære

Et af de mere interessante eksempler er [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

I stedet for at erstatte menneskelige vejledere med AI udviklede forskerne et AI-værktøj, der gav menneskelige vejledere forslag under vejledningssessioner.

I et randomiseret eksperiment var studerende, hvis vejledere havde adgang til værktøjet, **4 procentpoint mere tilbøjelige til at demonstrere mestring** af emnet på en exit ticket. Blandt studerende, der arbejdede med lavere bedømte vejledere, var forskellen 9 procentpoint.

Dette antyder nogle interessante alternativer til at udvikle endnu en chatbot til studerende til alment brug.

For eksempel: Hvad nu, hvis AI hjalp en underviser eller vejleder med at gøre nogen af følgende?

- Identificere en studerendes underliggende misforståelse.
- Komme med et nyttigt opfølgningsspørgsmål.
- Genkende, at flere studerende har de samme vanskeligheder.
- Udvikle en anden repræsentation af et svært begreb.
- Bemærke, hvilke studerende der ikke får mulighed for at deltage.

### Genovervej, hvad personliggørelse betyder

At give hver studerende en lidt forskellig forklaring på det samme stof er en forholdsvis begrænset form for [[personalized-learning|personliggørelse]].

Forestil dig, at to studerende besvarer den samme matematikopgave forkert.

Én forstår ikke brøker. Den anden forstår brøker udmærket, men har misforstået formuleringen af spørgsmålet.

De har sandsynligvis brug for forskellige undervisningsmæssige interventioner.

Et virkelig nyttigt [[adaptive-learning|adaptivt system]] bør hjælpe med at identificere de forskelle, anerkende usikkerhed om sin diagnose og give studerende og undervisere mulighed for at korrigere dens antagelser.

### Hvad bør du måle?

Ud over [[usability-research|brugbarhed]], engagement, gennemførelse og tilfredshed kan du overveje at måle følgende.

- Præstation på uafhængigt udviklede vurderinger.
- Retention flere uger eller måneder senere.
- [[transfer-of-learning|Transfer til ukendte problemer og situationer]].
- Ændringer i mængden af assistance, studerende har brug for.
- Studerendes evne til at genkende deres egne fejl.
- Forskelle i udfald blandt studerende med forskellige niveauer af forudgående viden, sprogfærdigheder og [[accessibility|tilgængelighedsbehov]].
- Ekstra arbejde, som systemet skaber for undervisere.
- Hvad der sker, når systemet giver forkert eller upassende vejledning.

Og giv undervisere og studerende meningsfuld kontrol over, hvordan systemet fungerer, og hvad der sker med deres data.

**Se også**

- [[designing-educational-ai-software|Bedste praksis for at designe AI-software til undervisning]]
- [[developing-ai-tutor|At udvikle en AI-vejleder]]
- [[what-personalized-learning-means|Hvad betyder personliggjort læring?]]
- [[checking-whether-educational-ai-works|At afgøre, om AI i undervisning virker]]
- [[pedagogical-safety|Pædagogisk sikkerhed]]

## Hvis du er uddannelsesadministrator eller politiker

**Den korte version.** Før du bruger en betydelig sum penge på AI, så identificér det uddannelsesproblem, du forsøger at løse, og hvordan du vil afgøre, om du har løst det. Inddrag muligheden for, at noget andet end AI ville være en bedre investering.

### Forestil dig, at du havde yderligere \$100,000 at bruge på at forbedre studerendes succes.

Hvilket af følgende ville du investere i?

- En AI-assistent for hele campus.
- Flere menneskelige vejledere.
- En AI-assistent til allerede ansatte vejledere.
- En AI-detektionstjeneste.
- Frikøbt tid til undervisere, så de kan redesigne kurser med mange studerende.
- Yderligere akademisk vejledning.
- Et program for faglig udvikling af undervisere.
- Akut økonomisk hjælp til studerende.

Hvilke oplysninger ville du have brug for for at træffe den beslutning?

Overvej nu, hvordan din institution i øjeblikket træffer beslutninger om køb af AI-produkter.

Bliver alternativerne sammenlignet med hinanden?

### »Vi har brug for en AI-strategi.«

Det har du sandsynligvis.

Du vil måske også overveje, om dine eksisterende strategier for at forbedre studerendes læring, retention, tilgængelighed, parathed til arbejdsmarkedet og underviseres effektivitet i tilstrækkelig grad håndterer de muligheder og problemer, der er forbundet med AI.

Hvis studerende for eksempel ikke benytter sig af eksisterende vejledningstilbud, kan det hjælpe på planlægningsvanskeligheder at gøre en AI-vejleder tilgængelig 24 timer i døgnet.

Det kan gøre betydeligt mindre for studerende, der ikke erkender, at de kæmper, føler sig flove over at bede om hjælp eller ikke ved, hvordan de skal formulere et brugbart spørgsmål.

At give adgang til en undervisningsressource og at få studerende til at have gavn af den ressource er to forskellige problemer.

Se [[help-seeking|Hjælpsøgning]] og [[student-support-and-success|Støtte til og succes for studerende]].

### Genovervej, hvordan du udvikler AI-policyer

Her er en forholdsvis enkel måde at evaluere din institutions [[educational-policy-ai|AI-policy]].

Giv en gruppe studerende, undervisere, studievejledere og administratorer de samme scenarier.

Forestil dig for eksempel, at en studerende gør hver af følgende ting.

- Bruger AI til at oversætte opgaveinstruktioner.
- Bruger AI til at generere en disposition til en opgave.
- Bruger AI til at identificere grammatiske fejl.
- Bruger AI til at omskrive flere afsnit.
- Bruger AI til at forklare, hvorfor deres computerprogram ikke virker.
- Bruger AI til at generere øvelsesspørgsmål ud fra deres noter.
- Bruger et tilgængelighedsværktøj, der indeholder [[generative-ai|generativ AI]].

Bed deltagerne angive, om hver aktivitet er tilladt, forbudt, kræver åbenhed eller afhænger af den konkrete opgave.

Sammenlign derefter deres svar.

Hvis de personer, der er ansvarlige for at udvikle og håndhæve policyen, ikke kan blive enige om, hvordan den anvendes på almindelige situationer, bør du måske genoverveje, hvor rimeligt det er at forvente, at studerende forstår den.

### Vær særligt forsigtig med automatiserede beslutninger, der påvirker studerende

AI-værktøjer kan potentielt hjælpe med bedømmelse, vejledning, identifikation af studerende i vanskeligheder og fordeling af støttetjenester.

De kan også systematisk stille bestemte grupper af studerende dårligere.

I en [[ai-scoring-language-bias-physics|undersøgelse af 116 skriftlige forklaringer af fysikbegreber]] evaluerede forskere 11 forskellige tilgange til [[automated-assessment|automatiseret bedømmelse]]. Alle havde en tendens til at undervurdere begrebslig forståelse i forklaringer af lavere sproglig kvalitet.

Interessant nok er der også identificeret lignende problemer med menneskelige bedømmere.

En samlet nøjagtigheds- eller overensstemmelsesscore kan skjule nogle meget konsekvensrige forskelle i, hvem der får en unøjagtig bedømmelse.

For enhver konsekvensrig brug af AI ville jeg gerne have svar på nogle få spørgsmål.

- Hvem er ansvarlig for at gennemgå beslutninger?
- Hvordan kan en studerende stille spørgsmål til eller klage over en beslutning?
- Hvor ofte tager systemet fejl, og på bekostning af hvem?
- Hvilke oplysninger indsamles og opbevares?
- Hvad sker der, hvis studerende ikke kan eller foretrækker ikke at bruge systemet?
- Hvad sker der, hvis leverandøren ændrer sine vilkår, modeller eller priser?

### Nogle spørgsmål at stille AI-leverandører

1. Hvad lærte studerende faktisk som resultat af at bruge dit produkt?
2. Hvordan blev den læring målt?
3. Hvad lavede studerende i sammenligningsgruppen?
4. Hvor godt klarede studerende sig, når de ikke brugte dit produkt?
5. Hvor meget huskede de flere uger eller måneder senere?
6. Hvilke studerende havde mindst gavn af det?
7. Har nogen uden for din virksomhed replikeret fundene?
8. Hvilken ekstra tid, uddannelse, støtte og infrastruktur til undervisere vil vi have brug for?
9. Ville vi få lignende resultater ved at bruge noget betydeligt billigere?
10. Hvilken evidens ville overbevise dig om, at dit produkt ikke er passende for vores institution?

Det sidste spørgsmål kan være særligt interessant.

### Noget, der er værd at investere i, uanset hvilke AI-værktøjer du køber

Giv underviserne tid, assistance og muligheder for at arbejde sammen med kolleger og undervisningsdesignere om at forbedre deres kurser og bedømmelser.

En investering i underviseres evne til at designe effektive læringsoplevelser, vurdere evidens og udøve fagligt skøn kan fortsætte med at gavne studerende længe efter, at dit nuværende AI-abonnement er udløbet.

**Se også**

- [[institutional-ai-policy|Hvordan skriver og implementerer vi en institutionel AI-policy?]]
- [[adopting-ai-options-and-issues|Muligheder og problemer ved at indføre AI]]
- [[governance|AI-styring]]
- [[equity-in-ai-education|Lighed i AI-uddannelse]]
- [[should-we-use-ai-detectors|Bør vi bruge AI-detektorer?]]

## Hvis du laver uddannelsesforskning

**Den korte version.** Vi kunne godt bruge betydeligt mere forskning i, hvordan mennesker lærer, udvikler ekspertise, ændrer adfærd og interagerer med hinanden i miljøer med AI. Der er allerede en del studier, der viser, at AI kan generere noget.

### Hvad ville nogen med rimelighed kunne konkludere ud fra dit studie?

Forestil dig, at du fandt, at studerende, der brugte AI, gjorde alt følgende.

- Løste en opgave hurtigere.
- Producerede opgaver af højere kvalitet.
- Rapporterede større tilfredshed.
- Rapporterede, at de lærte mere.
- Fik højere kursuskarakterer.

Ville du med rimelighed kunne konkludere, at AI forbedrede studerendes læring?

Måske. Men du kunne også opnå alle fem af de resultater i en situation, hvor studerende lærte mindre.

Dette er et af de mere konsekvensrige metodologiske problemer i [[research-methods-aied|forskningen i AI i uddannelse]].

### Genovervej den afhængige variabel

Overvej følgende skel.

| Hvis du er interesseret i… | Vær forsigtig med udelukkende at stole på… | Overvej også at måle… |
| --- | --- | --- |
| Læring | Kvaliteten af AI-assisteret arbejde | Selvstændig præstation og forsinket retention |
| [[critical-thinking|Kritisk tænkning]] | En selvrapporteret skala for kritisk tænkning | Vurdering af ukendte påstande og evidens |
| AI-kompetence | Selvtillid til at bruge AI | Genkendelse og rettelse af plausible AI-fejl |
| Metakognition | Opfattet forbedring | Nøjagtigheden af forudsigelser om egen præstation |
| Engagement | Klik, beskeder og tid på opgaven | Forklaringer, revisioner, spørgsmål og ræsonnement |
| [[ai-feedback-quality|Feedbackeffektivitet]] | Kvaliteten af den genererede feedback | Hvordan de lærende bruger feedback og præsterer efterfølgende |
| [[creativity]] | Kvaliteten af et genereret produkt | Selvstændig idéproduktion og mangfoldigheden af efterfølgende løsninger |
| Faglig udvikling af undervisere | Deltagelse og tilfredshed | Ændringer i [[pedagogy|undervisningspraksisser]] og [[student-experience|studerendes oplevelser]] |
| Lighed | Gennemsnitlig præstation | Forskelle i udbytte, fejl og adgang på tværs af grupper |

Se [[self-report-measures|Selvrapporteringsmål]] og [[assessment-validity|Bedømmelsesvaliditet]].

### »Forbedrer AI læring?«

Forbedrer brugen af bøger læring?

Forbedrer det at arbejde med en anden person læring?

Forbedrer brugen af internettet læring?

Det er alle potentielt forskbare spørgsmål, selv om du måske får svært ved at finde ud af, hvad du skal bruge svarene til.

Et AI-system kan fungere som en lærebog, en facitliste, en vejleder, en simuleret patient, en redaktør, en samarbejdspartner, en lommeregner, en søgemaskine, en coach eller en person, der laver dine lektier for dig.

Nogle gange i den samme samtale.

Vi har brug for betydeligt mere præcision om, hvad folk gør med AI, hvad de ellers ville have lavet, og hvad der ændrer sig som følge af det.

### Vær mere opmærksom på sammenligningsbetingelsen

Forestil dig, at en AI-vejleder giver studerende individuel øvelse, øjeblikkelig feedback, gennemarbejdede eksempler, hints og muligheder for at rette deres fejl.

Studerende i sammenligningsgruppen lytter til en forelæsning.

Hvis AI-gruppen præsterer bedre, hvor meget af forskellen kan så tilskrives AI?

Hvad ville der ske, hvis du gav sammenligningsgruppen de samme øvelsesmuligheder, feedback, eksempler og hints ved hjælp af konventionelle undervisningsmaterialer?

Dette er en variation over en flere årtier gammel debat i forskningen i undervisningsteknologi om den relative betydning af undervisningsmedier og undervisningsmetoder.

AI komplicerer debatten betydeligt, da det dynamisk kan deltage i og ændre selve undervisningsmetoden.

### Overvej nogle alternative teoretiske perspektiver

Meget af diskussionen om AI indebærer en implicit antagelse om, at viden er noget, der kan overføres fra ét informationsbehandlende system til et andet.

Hvis læring primært bestod i at modtage nøjagtig, passende formateret information, ville det uddannelsesmæssige problem være betydeligt enklere, end det er.

Flere andre perspektiver antyder forskellige forskningsspørgsmål.

| Teoretisk perspektiv | Eksempel på forskningsspørgsmål |
| --- | --- |
| [[constructivist|Konstruktivisme]] | Hvordan påvirker AI-assistance de lærendes konstruktion og revision af deres egne forklaringer? |
| [[sociocultural-learning|Sociokulturel læring]] | Hvordan ændrer AI deltagelse, mesterlære, dialog og relationer i et læringsfællesskab? |
| [[distributed-cognition|Distribueret kognition]] | Hvilke kapaciteter opstår gennem den samlede aktivitet af mennesker, AI-systemer og andre ressourcer? |
| [[embodied-learning|Kropslig læring]] | Hvad sker der, når fysisk manipulation, perception, eksperimentering og handling erstattes af sprogbaserede forklaringer? |
| [[situated-learning|Situeret læring]] | Kan de lærende anvende det, de lærte gennem AI-støttede aktiviteter, i de situationer, hvor viden faktisk er nødvendig? |
| [[self-determination-theory|Selvbestemmelsesteorien]] | Under hvilke betingelser understøtter eller underminerer AI [[self-determination-theory|autonomi, kompetence og relationer]]? |
| [[activity-theory-aied|Aktivitetsteori]] | Hvordan ændrer indførelsen af AI målene, rollerne, reglerne og arbejdsdelingen i en uddannelsesaktivitet? |

Forestil dig for eksempel at prøve at lære nogen at cykle udelukkende gennem en samtale med en ekstremt vidende AI-vejleder.

Overvej nu, hvor meget af vores forståelse af mere abstrakte begreber (kraft, ligevægt, acceleration, grænser, ændringsrater osv.) der også kan involvere erfaringer med at handle på og interagere med verden.

Hvordan kunne en AI-vejleder designet ud fra et kropsligt eller enaktivt perspektiv se ud?

Måske ville den bruge betydeligt mindre tid på at generere forklaringer og betydeligt mere tid på at få studerende til at manipulere objekter, lave forudsigelser, observere fænomener, teste idéer og genoverveje deres fortolkninger.

Det er teoretiske og designmæssige muligheder, som jeg særligt gerne ville se undersøgt.

### Nogle forskningsspørgsmål, som jeg gerne ville se mere opmærksomhed på

- Hvad sker der, når studerende har adgang til AI gennem et helt uddannelsesforløb?
- Hvordan adskiller studerende, der først udvikler ekspertise uden AI, sig fra dem, der udvikler ekspertise med omfattende AI-assistance?
- Hvilke former for viden og erfaring er nødvendige for at genkende AI-genererede fejl?
- Hvornår frigør [[cognitive-offloading|kognitiv udlicitering]] ressourcer til mere avanceret tænkning, og hvornår forstyrrer den udviklingen af ekspertise?
- Hvordan påvirker AI studerendes vilje til at holde ud, søge hjælp, tolerere usikkerhed og revidere deres overbevisninger?
- Hvordan påvirker omfattende interaktion med AI studerendes interaktioner med undervisere og andre studerende?
- Kan AI hjælpe undervisere med at blive mere effektive lærere, selv når AI ikke længere er tilgængelig?
- Hvilke forholdsvis billige ikke-AI-interventioner giver sammenlignelige eller bedre uddannelsesresultater?
- Hvordan kan vi designe undervisnings-AI, der hjælper folk med gradvist at blive mindre afhængige af dens assistance?
- Hvilke uddannelsesmæssige kapaciteter bliver mulige gennem vedvarende [[human-ai-collaboration|menneskelig-AI-samarbejde]], som ingen af parterne kunne opnå selvstændigt?

Det sidste spørgsmål er særligt vigtigt. At måle selvstændig præstation er afgørende, når vi er interesserede i udviklingen af selvstændige kapaciteter. Det indfanger ikke alt, hvad vi måske med rimelighed ønsker, at studerende skal lære om at arbejde med andre mennesker og teknologier.

Vi har brug for gode mål for begge dele.

**Se også**

- [[limitations-in-aied-research|Begrænsninger i forskningen i AI i uddannelse]]
- [[research-gaps-aied|Bemærkelsesværdige huller i forskningslitteraturen]]
- [[evaluating-ai-interventions-methods|At evaluere AI-interventioner]]
- [[reporting-interpreting-aied-research|Bedste praksis for at rapportere og fortolke forskning i AI i uddannelse]]
- [[theories-and-frameworks|Teorier og rammer]]

## Nogle få ting at huske om forskning i AI i uddannelse

At have tusindvis af forskningsartikler om et emne betyder ikke nødvendigvis, at vi har så mange uafhængige, lige pålidelige evidensstykker, der understøtter en bestemt konklusion.

Nogle af disse artikler er eksperimenter, nogle er spørgeskemaundersøgelser, nogle er litteraturgennemgange, nogle beskriver udviklingen af ny teknologi, nogle er teoretiske artikler, og nogle er preprints, der endnu ikke har været igennem fagfællebedømmelse.

Desuden er en betydelig del af [[history-of-aied|forskningen i AI i uddannelse]] fra før udgivelsen af ChatGPT.

Der er flere grunde til at være forsigtig med at fortolke enkelte fund.

- Mange studier omfatter forholdsvis få deltagere i bestemte kurser eller institutioner.
- Mange måler forholdsvis korttidsudfald.
- Nogle hviler i høj grad på deltagernes opfattelse af deres egen læring.
- Nogle sammenligner betydeligt forskellige undervisningsmåder.
- AI-værktøjer kan ændre sig betydeligt mellem det tidspunkt, et studie gennemføres, og det tidspunkt, det publiceres.
- De studerende, der vælger at bruge en bestemt teknologi, kan allerede adskille sig fra dem, der ikke gør.
- En gennemsnitlig forbedring kan skjule betydelige forskelle i, hvem der har gavn af det, og hvem der oplever vanskeligheder.

Se [[limitations-in-aied-research|Begrænsninger i forskningen i AI i uddannelse]] for mere information.

Jeg ville være særligt forsigtig med at generalisere ud fra en overskrift, der siger, at AI forbedrer eller skader læring med en bestemt procentdel.

Men vi behøver heller ikke vente yderligere ti år på at træffe informerede uddannelsesbeslutninger.

Vi har allerede årtiers forskning i læring, hukommelse, motivation, feedback, øvelse, undervisningsdesign, menneske-computer-interaktion og udviklingen af ekspertise, som kan hjælpe med at informere de beslutninger.

AI giver os nogle interessante nye måder at anvende, undersøge og lejlighedsvis genoverveje den forskning.

## En sidste tanke

Forestil dig, at du kunne tilegne dig alle produkterne af en anden persons uddannelse.

Du kunne have alle deres afleverede opgaver, deres noter, deres forskningsopgaver, deres computerprogrammer, deres [[technical-and-professional-writing|laboratorierapporter]], deres rigtige svar på eksamensspørgsmål osv.

Ville du så have deres uddannelse?

Helt åbenlyst mangler der nogle ret vigtige ting.

Forestil dig nu, at du havde adgang til en person, der kunne give dig yderligere forklaringer, hver gang du havde brug for dem, hjælpe dig med at øve ting, du kæmpede med, udfordre dine antagelser, introducere dig for alternative perspektiver, simulere situationer, du kunne møde i din karriere, og give dig feedback, hver gang du forsøgte noget nyt.

Hvad kunne du lære, som du tidligere ikke kunne?

AI gør potentielt begge disse scenarier tilgængelige for betydeligt flere mennesker.

**Hvilke af disse oplevelser designer vi vores uddannelsessystemer til at tilskynde til, belønne og muliggøre?**

## Hvor du kan gå videre

Hvis du gerne vil udforske noget af forskningen bag disse anbefalinger, kan du starte med følgende.

- [[top-10-findings-ai-education-instructors|De 10 vigtigste fund fra forskningen i AI i uddannelse]]
- [[addressing-common-misconceptions-ai-education|Almindelige misforståelser om AI i uddannelse]]
- [[does-ai-help-students-learn|Hjælper AI studerende med at lære?]]
- [[what-not-to-do-ai-education|Hvad bør undervisere undgå at gøre med AI?]]
- [[making-ai-better-at-supporting-learning|Hvordan kan vi gøre AI bedre til at støtte læring?]]
- [[interpreting-and-applying-aied-research|Sådan forstår og anvender du forskning i AI i uddannelse]]
