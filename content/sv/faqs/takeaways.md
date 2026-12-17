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
title: "Vad är de viktigaste slutsatserna från forskningen om AI i utbildning, och vad bör vi göra annorlunda?"
updated: "2026-12-16T22:23:03-05:00"
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

## Om du bara har en minut

Förmodligen är den viktigaste slutsatsen från [[ai-education|forskningen om AI i utbildning]] att **AI kan hjälpa dig att prestera bättre på en uppgift samtidigt som den gör dig mindre kapabel att göra liknande arbete på egen hand.**

Den kan också hjälpa dig att lära dig göra saker som du tidigare inte kunde.

Anta till exempel att du gav nästan 1 000 [[secondary-education|gymnasieelever]] några matematikuppgifter att öva på. Några elever fick använda sina läroböcker och anteckningar, andra fick även använda en allmän [[conversational-ai|chattbot]], och en tredje grupp hade tillgång till en [[intelligent-tutoring|AI-handledare]] utformad med hjälp av deras lärare.

**Vilken grupp skulle du vänta dig presterar bäst på ett efterföljande prov när ingen av eleverna fick använda AI?**

Här är vad [[generative-ai-guardrails-harm-learning|Bastani m.fl. (2025)]] fann.

| Elever som använde… | Resultat på övningsuppgifter | Resultat på ett efterföljande prov utan AI |
| --- | --- | --- |
| Ingen AI | Jämförelsegrupp | Jämförelsegrupp |
| En allmän AI-chattbot | 48 % högre | 17 % lägre |
| En AI-handledare utformad för att stödja lärande | 127 % högre | Ingen signifikant skillnad |

Båda AI-verktygen använde samma underliggande modell (GPT-4). Lärarna hjälpte till att utforma ett av dem så att det gav tips, förutsåg vanliga misstag och vägledde eleverna genom uppgifterna. Det andra liknade vad elever skulle kunna möta med en allmän chattbot. Procenttalen är relativa skillnader jämfört med gruppen som övade utan AI.

För övrigt: lägg märke till att inte ens eleverna som presterade **127 % bättre** på övningsuppgifterna presterade signifikant bättre på provet.

I ett annat [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|experiment med universitetsstudenter i fysik]] upplevde emellertid studenter som använde en särskilt utformad AI-handledare mer än dubbelt så stora median[[learning-gains|lärandevinster]] som studenter i ett klassrum för [[active-learning|aktivt lärande]], på kortare tid. Det gällde två särskilda lektioner, med lärandet mätt kort därefter.

Så hjälper AI lärandet eller skadar det?

Tja, hjälper det lärandet eller skadar det att någon hjälper dig med läxorna?

Det beror förmodligen ganska mycket på vad du och den andra personen gör.

Om jag skulle koka ner innebörden av tusentals forskningsartiklar till några rekommendationer, skulle de vara följande.

- **Var uppmärksam på vad personen som använder AI lär sig att göra.** Att framgångsrikt slutföra en lärandeaktivitet och att lära sig av den aktiviteten är två olika saker.
- **Använd AI för att skapa ytterligare möjligheter att öva, få [[feedback|återkoppling]], utforska idéer och tillämpa det du lär dig.** Var särskilt försiktig med att använda AI för att ta bort sådana möjligheter.
- **Utgå inte från att du kommer att märka när AI har fel, eller när du blir alltför beroende av den.** Vi är inte särskilt bra på något av detta (se [[automation-bias|automationsbias]] och [[metacognition|metakognition]]).
- **Ompröva några av våra befintliga utbildningspraktiker.** AI blottlägger problem med hur vi traditionellt har undervisat, bedömt, motiverat och stöttat studenter.
- **Lär dig mer om hur människor lär sig.** Kunskap om lärande, motivation, mänskligt beteende och effektiv undervisning kommer förmodligen att tjäna dig längre än att veta hur man använder ett visst AI-verktyg.

## Vilka är du?

- [Jag är student](#if-you-are-a-student)
- [Jag är lärare eller undervisare](#if-you-are-an-instructor-or-teacher)
- [Jag är förälder eller vårdnadshavare](#if-you-are-a-parent-or-caregiver)
- [Jag är instruktionsdesigner](#if-you-are-an-instructional-designer)
- [Jag tillhandahåller lärarutveckling eller professionell utveckling](#if-you-provide-faculty-or-professional-development)
- [Jag utvecklar utbildningsprogramvara eller AI-verktyg](#if-you-develop-educational-software-or-ai-tools)
- [Jag är utbildningsadministratör eller beslutsfattare](#if-you-are-an-educational-administrator-or-policymaker)
- [Jag bedriver utbildningsforskning](#if-you-conduct-educational-research)

Du kan även ha nytta av några av förslagen för de andra grupperna.

## Om du är student

**Kortversionen.** Några av de mest frestande sätten att använda AI för att göra skolan lättare kan också göra det svårare för dig att lyckas i efterföljande kurser och i din karriär. Som tur är finns det några förhållandevis enkla sätt att använda AI som faktiskt kan hjälpa dig att lära dig mer och utnyttja din studietid bättre.

### Hur mycket lär du dig egentligen?

Tänk på den senaste uppgiften du slutförde med hjälp av AI.

- Om du var tvungen att slutföra en liknande uppgift i morgon utan AI, hur väl tror du att du skulle klara det?
- Skulle du kunna förklara dina svar för någon annan? Skulle du kunna förklara varför vissa alternativa svar skulle vara felaktiga?
- Om AI hade gett dig ett felaktigt svar, hur sannolikt är det att du hade märkt det?
- Har du någonsin gjort bra ifrån dig på läxor men sedan blivit förvånad över hur dåligt du presterade på ett prov om samma material?

Innan du läser vidare kan du faktiskt prova att svara på en av frågorna från den uppgiften utan att titta på dina tidigare svar.

Hur gick det?

### ”Men jag förstod allt som AI förklarade för mig.”

Det gjorde du förmodligen. Tyvärr innebär att förstå något medan någon förklarar det för dig inte nödvändigtvis att du kan återkalla eller tillämpa det senare.

Har du någonsin sett någon spela ett musikinstrument, utöva en sport, teckna en bild eller lösa ett matematikproblem och tyckt att det såg förhållandevis lätt ut, tills du själv försökte?

Något liknande händer när du studerar. Att läsa om dina anteckningar, titta på videor och läsa AI-genererade förklaringar kan alla ge dig en vilseledande *känsla av att kunna*.

Psykologer studerar detta som en del av [[metacognition|metakognitionen]] (vår förmåga att övervaka och reglera vårt eget tänkande och lärande).

I en [[kreijkes-llm-note-taking-reading-comprehension-2026|studie med elever i sju gymnasieskolor]] lärde sig elever om historiska händelser genom att ta anteckningar, interagera med en AI-chattbot eller göra båda.

Eleverna tyckte att det var lättare, roligare och mer hjälpsamt att använda chattboten än att ta anteckningar.

Tre dagar senare fick eleverna högre poäng efter att ha tagit anteckningar än efter att ha använt chattboten ensam på **alla tre mått på lärande**, inklusive [[reading-education|läsförståelse]].

Tyvärr är hur mycket du *känner* att du lär dig inte nödvändigtvis en bra indikation på hur mycket du faktiskt lär dig.

### ”Varför behöver jag lära mig det här om AI kan göra det åt mig?”

Det är faktiskt en bra fråga, och en som dina lärare borde vara beredda att svara på.

Det finns säkert saker som du förmodligen inte behöver lägga lika mycket tid på att lära dig att göra i framtiden.

Men anta att du anställer någon för att göra din deklaration, designa en bro, diagnostisera ett medicinskt tillstånd eller utveckla programvara för ditt företag.

Skulle du känna dig bekväm med att anställa någon som visste hur man ber AI att göra dessa saker men inte kunde säga om resultaten var korrekta?

En av svårigheterna med att bli [[reducing-over-reliance|alltför beroende av AI]] när du först lär dig något är att du kan hoppa över just de erfarenheter som så småningom skulle göra det möjligt för dig att använda AI effektivt och känna igen dess misstag.

Ju mer du vet om ett ämne, desto mer användbar kan AI potentiellt vara för dig.

### Några förslag för att studera med AI

**1. Försök svara på frågan själv först.**

Även om du är ganska säker på att du kommer att svara fel.

Att försöka svara på en fråga kan hjälpa dig att identifiera luckor i din förståelse och ge dig något specifikt att leta efter när du får återkoppling.

Om du inte har en aning om var du ska börja, be om ett [[worked-examples|genomarbetat exempel]] på hur man löser ett liknande problem.

**2. Låt AI förhöra dig i stället för att bara förklara saker för dig.**

En av de mest effektiva studiestrategierna är [[retrieval-spacing-interleaving|återsökningsövning]] (att testa sig själv).

Till exempel kan du prova följande uppmaning med material som du har tillåtelse att dela.

> Jag studerar inför ett prov i introduktionskursen i psykologi. Ställ en fråga i taget till mig utifrån dessa lärandemål. Inkludera situationer där jag måste tillämpa det jag har lärt mig. Vänta på mitt svar innan du ger mig återkoppling. Om jag svarar fel, hjälp mig att förstå varför. Ställ ibland en annan fråga om något som jag missade tidigare.

Du kommer förmodligen att tycka att detta är svårare än att låta AI generera en studiehandledning åt dig.

Det är en del av anledningen till att göra det.

**3. Använd AI för att hjälpa dig förstå varför du får något fel.**

> Så här försökte jag lösa det här problemet. Vid vilken punkt började jag gå fel? Lös inte resten av problemet åt mig än.

**4. Sprid ut dina studier över flera dagar.**

Låt AI hjälpa dig att planera flera kortare studiepass. Gå tillbaka och öva ibland på material från tidigare under terminen.

Att kunna svara på en fråga fem minuter efter att ha studerat något är en betydligt lättare bedrift än att kunna svara på den två veckor senare.

**5. Skaffa en andra åsikt (särskilt när AI håller med dig).**

AI-verktyg håller ibland med användare även när de har fel (se [[ai-sycophancy|AI-sycophancy]]).

Kontrollera viktig information mot din lärobok, kursmaterial, originalkällor, lärare, handledare med mera.

**6. Ta reda på vilken AI-användning som är tillåten på varje uppgift.**

Något som uppmuntras i en kurs kan betraktas som fusk i en annan. Även inom samma kurs kan lämplig AI-användning variera från uppgift till uppgift.

Och om du använder AI för att du känner dig överväldigad, förvirrad, ligger efter med ditt arbete eller är orolig för att misslyckas, överväg att berätta för din lärare att du har svårigheter. Du kan ha betydligt fler alternativ för [[help-seeking|att få hjälp]] än du inser.

### Något du kan prova den här veckan

Före ditt nästa prov, förutspå vilket betyg du kommer att få. Gör sedan ett övningsprov utan att titta i dina anteckningar eller få hjälp av AI.

Jämför dina förutsagda och faktiska poäng.

Du kanske lär dig något betydligt mer användbart om hur du förbereder dig för provet än vad du skulle göra av att lägga samma tid på att läsa om dina anteckningar.

**Se även**

- [[study-with-ai|Hur bör jag använda AI för att studera och lära mig effektivt?]]
- [[prepare-students-ai-careers|Hur förbereder jag mig för en karriär som involverar AI?]]
- [[verify-ai-output|Hur kan jag verifiera AI-genererad information?]]
- [[cognitive-offloading|Kognitiv avlastning]]
- [[help-seeking|Hjälpsökande]]

## Om du är lärare eller undervisare

**Kortversionen.** Om det finns en sak jag skulle rekommendera att du gör som svar på AI, så är det att ompröva vad studenter faktiskt måste göra för att lyckas i din kurs. Hur väl stämmer det överens med vad du vill att de ska lära sig?

### Ett litet tankeexperiment

Föreställ dig en student som gör följande.

- Går inte på dina föreläsningar och tittar inte på dina [[video-education|undervisningsvideor]].
- Läser inte de tilldelade texterna.
- Använder AI för att slutföra de flesta läxor, uppsatser och diskussionsinlägg.
- Memoriserar tillräckligt mycket information för att klara eventuella återstående quiz eller prov.
- Avslutar terminen med förhållandevis lite ytterligare kunskap eller färdighet.

Vilket betyg skulle den studenten potentiellt kunna få i din kurs?

Ett A? Ett B? Ett C?

Föreställ dig nu en annan student som läser alla texter, går på lektionerna, kämpar med uppgifterna, gör misstag, får återkoppling och avsevärt förbättrar sin förståelse och sina färdigheter under terminens gång.

Skulle den studenten potentiellt kunna få ett lägre betyg än den första studenten?

Om så är fallet kan du vilja ompröva vissa aspekter av din kursdesign och dina betygsättningspraktiker.

För övrigt: en variant av detta problem fanns långt före ChatGPT.

### ”Mitt största problem med AI är att studenter använder det för att fuska.”

Det är förvisso en berättigad oro.

Men föreställ dig att någon i morgon uppfinner en helt korrekt [[ai-detection|AI-detektor]] som fungerar med alla nuvarande och framtida AI-verktyg.

Hur stor andel av dina studenter skulle nu göra följande?

- Läsa de tilldelade texterna?
- Börja arbeta med uppgifterna tidigare?
- Studera mer effektivt?
- Söka hjälp när de stöter på svårigheter?
- Tillämpa den återkoppling du ger dem?
- Komma ihåg och använda det de har lärt sig sex månader efter att de slutfört din kurs?

Att eliminera ett sätt att undvika lärande leder inte nödvändigtvis till att studenter ägnar sig åt aktiviteter som hjälper dem att lära sig.

Och naturligtvis har vi för närvarande ingenting som liknar en helt korrekt AI-detektor. Befintliga detektorer kan felidentifiera mänskligt skrivande, misslyckas med att identifiera AI-genererat skrivande och oproportionerligt påverka vissa grupper av studenter. Jag skulle avråda från att använda detektorpoäng för att fastställa att en student har fuskat.

Se [[should-we-use-ai-detectors|Bör vi använda AI-detektorer?]].

### Ompröva vad dina uppgifter bedömer

Anta att ett av dina lärandemål är att studenter ska kunna bedöma trovärdigheten i information.

Du kräver att studenter skriver en forskningsuppsats som omfattar fem vetenskapliga källor.

Tidigare, i processen att slutföra den uppgiften, kan studenter ha behövt göra allt följande.

1. Identifiera en forskningsbar fråga.
2. Söka efter relevant information.
3. Läsa och jämföra flera källor.
4. Bedöma trovärdigheten i dessa källor.
5. Förena motstridiga resultat.
6. Utveckla och kommunicera ett evidensbaserat argument.

AI kan nu potentiellt slutföra alla sex av dessa steg.

Även om den resulterande uppsatsen är utmärkt, hur mycket kan du då sluta dig till om studentens förmåga att göra något av dessa saker?

Detta är en fråga om [[assessment-validity|bedömningsvaliditet]].

Du kanske kan överväga att införliva några av följande aktiviteter i uppgiften.

| I stället för att helt förlita dig på… | Du kan också låta studenterna… |
| --- | --- |
| En bibliografi | Förklara varför de inkluderade en källa och förkastade en annan. |
| En [[meta-analysis-systematic-review|litteraturöversikt]] | Förena två till synes motsägelsefulla forskningsresultat. |
| Ett löst matematikproblem | Diagnostisera ett fel i någon annans lösning. |
| En laborationsrapport | Förklara ett oväntat resultat och föreslå ett uppföljningsexperiment. |
| Ett datorprogram | Ändra programmet som svar på ett nytt krav. |
| Ett diskussionsinlägg | Svara på en klasskamrats specifika invändning och ompröva sin ursprungliga ståndpunkt. |
| En avslutande uppsats | Förklara två väsentliga revideringar de gjorde och varför. |

Naturligtvis kan AI potentiellt hjälpa studenter att slutföra även dessa ytterligare aktiviteter.

Det är en anledning till att jag inte skulle lägga för mycket tid på att försöka hitta på helt AI-säkra uppgifter. Försök i stället att samla in flera olika slags bevis på studenters lärande, inklusive möjligheter för studenter att visa sin förståelse under förhållanden som passar den färdighet du bedömer.

För en [[asynchronous-online-courses-ai|asynkron nätkurs]] kan detta omfatta korta enskilda samtal, tillgängliga inspelade förklaringar, interaktiva fall eller återkommande möjligheter att tillämpa tidigare inlärt material i obekanta situationer.

Se [[redesign-assessment-ai-era|Att designa om bedömning för AI-eran]].

### Ompröva varför dina studenter använder AI

Om en student använder AI för att få dina uppgifter gjorda åt sig, vad orsakar det beteendet?

Kanske studenten…

- Ser liten relevans i uppgiften.
- Tror att alla andra använder AI.
- Väntade till sista minuten.
- Tror inte att de klarar av att slutföra uppgiften framgångsrikt.
- Arbetar två jobb och tar hand om familjemedlemmar.
- Vet inte hur man studerar eller kommer i gång.
- Är mer oroad över att förlora poäng än över att lära sig.
- Har upptäckt att de kan få ett bättre betyg genom att låta AI slutföra uppgiften.

Skulle samma insats fungera lika bra för alla dessa åtta studenter?

Förmodligen inte.

Flera väletablerade psykologiska teorier kan hjälpa oss att tänka igenom dessa frågor.

| Teori eller ramverk | Frågor du kan ställa om din kurs |
| --- | --- |
| [[self-determination-theory|Självbestämmandeteorin]] | Har studenterna meningsfulla valmöjligheter? Möjligheter att uppleva framgång? Kontakter med andra människor? |
| [[theory-of-planned-behavior|Teorin om planerat beteende]] | Vad tror studenterna om att använda AI? Vad tror de att deras klasskamrater gör? Hur kapabla känner de sig att slutföra arbetet själva? |
| [[self-efficacy|Själveffektivitet]] | Har studenterna tillräckliga bevis för att de kan lyckas genom egna ansträngningar? |
| [[self-regulated-learning|Självreglerat lärande]] | Har studenterna lärt sig att planera, övervaka sin förståelse, söka hjälp och anpassa sina inlärningsstrategier? |
| [[belonging|Social tillhörighet]] | Känner studenterna sig bekväma med att erkänna att de har svårigheter? |

Dessa antyder betydligt fler möjligheter att hantera [[ai-misuse-learning-harm|AI-missbruk]] än att bara lägga till ett nytt stycke i kursplanen.

Om till exempel prokrastinering bidrar till AI-missbruk kan du låta studenterna slutföra de första fem minuterna av en större uppgift under lektionen eller som en del av en tidigare onlineaktivitet.

Om studenter tvivlar på sin förmåga att lyckas, ge exempel på tidigare studenters kämpande och förbättring, möjligheter till övning med låg insats och återkoppling de faktiskt kan använda innan de får ett slutbetyg.

### ”Men studenter kommer att använda AI i sina karriärer. Borde vi inte låta dem använda det nu?”

Ofta, ja.

Men överväg skillnaden mellan vad en erfaren revisor och en nybörjarstudent i redovisning kan lära sig av att använda AI för att upprätta en finansiell rapport.

Revisorn kan spara tid på att slutföra något som de redan har lärt sig att göra. Studenten kan spara tid genom att undvika den aktivitet genom vilken de skulle ha lärt sig att göra det.

Du kan skilja mellan tre olika undervisningsmål.

- **Lära sig att utföra en färdighet självständigt.** Låt studenterna öva och demonstrera färdigheten själva, med lämpligt undervisningsstöd.
- **Lära sig att utföra en färdighet med AI.** Lär studenterna hur man använder AI effektivt och hur man känner igen och rättar dess misstag.
- **Lära sig när och huruvida man ska använda AI.** Låt studenterna jämföra alternativ och motivera sina beslut.

Alla tre skulle potentiellt kunna vara lärandemål i samma kurs.

### Gör dina AI-policyer mer specifika

I stället för att bara säga till studenter att AI är tillåtet eller förbjudet, ge några exempel kopplade till den specifika uppgiften.

För en forskningsuppsats kan du till exempel ge studenterna dessa riktlinjer.

- **Uppmuntras.** Be AI föreslå möjliga motargument till din egen tes.
- **Tillåtet med redovisning.** Få återkoppling på strukturen i ditt utkast och förklara vilka förslag du införlivade.
- **Inte tillåtet.** Lämna in en AI-genererad analys av källor som du inte har läst.

Förklara varför du har gjort dessa distinktioner utifrån vad studenterna lär sig att göra. Se [[course-ai-policy|Att utveckla en AI-policy för en kurs]].

### Vad sägs om att använda AI själv?

Det finns några lovande resultat även här.

I en [[roy-chatgpt-lesson-preparation-nfer-2024|randomiserad studie med 68 gymnasieskolor i England]] spenderade naturvetenskapslärare som använde ChatGPT ungefär 56 minuter i veckan på att förbereda lektioner och resurser för de studerade klasserna, jämfört med 82 minuter för jämförelsegruppen. Oberoende granskare fann ingen signifikant skillnad i materialets kvalitet.

Några saker du kan prova att använda AI till är följande.

- Generera exempel och motexempel till ett svårt begrepp.
- Identifiera möjliga missuppfattningar eller förvirrande aspekter av en uppgift.
- Utveckla ytterligare övningsproblem med återkoppling.
- Skapa fall och scenarier som är relevanta för elevers intressen och karriärmål.
- Föreslå alternativa sätt att förklara något som studenter har svårt för.
- Identifiera möjliga samstämmighetsproblem mellan dina lärandemål, aktiviteter och bedömningar.

Jag skulle vara betydligt mer försiktig med att delegera [[ai-grading-fairness-reliability|betygsättning]], [[ai-feedback-at-scale|konsekvensrik återkoppling]] och beslut om enskilda studenter till AI. Granska genererat material själv och skydda [[privacy|studenters integritet]].

Du kan också överväga vad du skulle kunna göra med den tid du sparar. Till exempel: skulle du kunna lägga lite mer av den tiden på att interagera med studenter som annars kanske får förhållandevis lite individuell uppmärksamhet?

### Något du kan prova före nästa termin

Välj en viktig uppgift i din kurs. Slutför den själv med hjälp av AI, under förhållanden liknande dem som dina studenter har tillgång till.

Ställ sedan följande frågor till dig själv.

1. Vad behövde jag kunna för att slutföra den här uppgiften?
2. Vad skulle jag kunna komma undan med att inte veta något alls om?
3. Vilka av dessa saker vill jag egentligen att mina studenter ska lära sig?
4. Vilka ändringar skulle jag kunna göra för att ge studenterna mer övning och ge mig bättre bevis på deras lärande?

**Se även**

- [[reducing-over-reliance|Hur hindrar jag studenter från att bli alltför beroende av AI?]]
- [[reduce-ai-cheating|Hur kan jag minska AI-relaterat fusk?]]
- [[incorporating-ai-literacy|Hur kan jag införliva AI-kompetens i mina kurser?]]
- [[asynchronous-online-courses-ai|AI i asynkrona nätkurser]]
- [[what-not-to-do-ai-education|Vad bör lärare undvika att göra med AI?]]

## Om du är förälder eller vårdnadshavare

**Kortversionen.** Ägna minst lika mycket uppmärksamhet åt vad ditt barn håller på att bli kapabelt att göra som åt deras betyg och om de har gjort sina läxor.

### När bör du vara orolig?

Anta att ditt barn tidigare brukade lägga en timme på att göra sina matteläxor, ofta fastnade och ibland bad dig om hjälp.

Nu slutför de sina läxor på 15 minuter, får nästan allt rätt och ber sällan om hjälp.

Skulle du betrakta det som goda nyheter?

Det skulle det mycket väl kunna vara. De har kanske utvecklat en mycket bättre förståelse för materialet.

Det kan också betyda att någon eller något annat gör allt mer av arbetet åt dem.

I ett [[generative-ai-guardrails-harm-learning|stort experiment med gymnasieelever i matematik]] presterade elever med tillgång till en allmän AI-chattbot 48 % bättre på övningsuppgifter men presterade därefter 17 % sämre på ett prov utan AI än elever som övade utan den.

### ”Mitt barn borde inte behöva hjälp med läxorna.”

Att lära sig [[help-seeking|hur och när man ber om hjälp]] är faktiskt en viktig färdighet i sig.

Överväg några av de olika sätt du kan hjälpa ett barn att lära sig cykla.

Du kan hålla i cykeln medan de lär sig balansera, visa hur man använder bromsarna eller hjälpa dem upp igen efter ett fall.

Du kan också sätta dem i en cykelkärra och dra dem runt i kvarteret.

Du kommer förmodligen att komma betydligt längre med det senare tillvägagångssättet.

Samma sak gäller läxhjälp från föräldrar, handledare, syskon och AI.

### Några saker du kan prova

- Fråga då och då ditt barn om de kan lära dig något de nyligen har lärt sig.
- Fråga vad de först tyckte var svårt och vad som hjälpte dem att förstå det.
- Låt dem visa dig ett exempel på något som AI fick fel.
- Uppmuntra dem att försöka lösa ett problem innan de ber om hjälp, när det är lämpligt.
- Om de har svårt för något, hjälp dem formulera en specifik fråga att ställa till sin lärare.
- Fråga deras lärare vilken AI-användning som är lämplig för de aktiviteter de genomför.
- Ta reda på vilken information ett AI-verktyg samlar in, vilka åldrar det är avsett för och vilken tillsyn eller behörighet som krävs.

Du behöver inte nödvändigtvis själv kunna svaret för att vara till hjälp.

Till exempel, med ett åldersanpassat och godkänt verktyg, kan du ställa följande fråga.

> Mitt barn har svårt att förstå varför 1/4 är mindre än 1/3. Föreslå en aktivitet som vi kan göra tillsammans med saker vi har hemma. Inkludera några frågor jag kan ställa för att ta reda på vad de tänker.

Du kan sluta med att vika två identiska pappersark, det ena i tredjedelar och det andra i fjärdedelar. Be ditt barn förutsäga vilken bit som blir störst innan du lägger den ena ovanpå den andra.

För övrigt: att låta ett barn förklara vad de tänker kan vara betydligt mer informativt än att bara ta reda på om de fick rätt svar.

### Vad gör jag om mitt barn anklagas för att fuska med AI?

Fråga vilka bevis som finns, vad uppgiftsinstruktionerna sa och om ditt barn har möjlighet att förklara sitt arbete.

En [[should-we-use-ai-detectors|AI-detektors poäng]] ensam kan inte fastställa att en student har fuskat.

Och om ditt barn håller på att bli alltför beroende av AI, försök ta reda på varför. [[anxiety-and-stress|Ångest]], svårigheter med materialet, brist på självförtroende, tidspress och osäkerhet om förväntningar kan kräva olika slags stöd.

**Se även**

- [[parents-and-families|Föräldrar och familjer]]
- [[ai-guidance-children-under-13|Vägledning om AI-användning för barn under 13 år]]
- [[ai-anxiety-wellbeing|AI-ångest och välbefinnande]]

## Om du är instruktionsdesigner

**Kortversionen.** När du införlivar AI i en lärandeaktivitet, identifiera exakt vilka intellektuella aktiviteter du flyttar över till AI:n och vilka du lämnar kvar till den lärande.

### Vem är det som lär sig?

Anta att du har utvecklat en nätlektion där studenter tidigare har behövt göra följande.

- Läsa flera artiklar.
- Identifiera de viktigaste idéerna.
- Jämföra olika förklaringar.
- Organisera dessa idéer i en begreppskarta.
- Förklara sambanden mellan begreppen.

Du bestämmer dig för att göra lektionen mer engagerande och tillgänglig genom att införliva ett AI-verktyg som sammanfattar artiklarna, identifierar huvudsakliga idéer, genererar en begreppskarta och förklarar sambanden mellan begreppen.

Studenter älskar det. De slutför aktiviteten på halva tiden.

Vad hände med lärandemålen?

Du kan just ha lyckats automatisera större delen av lärandeaktiviteten.

### ”Men vi minskar den kognitiva belastningen.”

Att minska [[cognitive-load-theory|kognitiv belastning]] kan förvisso vara till hjälp, särskilt för studenter som är obekanta med ett ämne.

Men de undervisningsmässiga konsekvenserna beror ganska mycket på *vilka* kognitiva aktiviteter du eliminerar.

Tänk till exempel på två användningar av AI i en historiekurs.

- AI hjälper en student att navigera i en dåligt organiserad samling historiska dokument.
- AI identifierar de motstridiga perspektiven i dessa dokument och utvecklar en tolkning av varför de skiljer sig.

Om lärandemålet handlar om att tolka motstridiga historiska skildringar finns det en ganska viktig skillnad mellan dessa två användningar.

Samma AI-genererade sammanfattning kan vara extremt hjälpsam för ett lärandemål och kontraproduktiv för ett annat.

Se [[cognitive-offloading|Kognitiv avlastning]] och [[worked-examples|Genomarbetade exempel]].

### Ompröva vad som utgör en interaktiv lärandeaktivitet

Ett ramverk som jag tycker är särskilt användbart för att tänka kring AI-förstärkta undervisningsaktiviteter är Michelene Chis [[icap-framework|ICAP-ramverk]].

Överväg fyra olika sätt att införliva en AI-genererad förklaring i en lektion.

| Typ av engagemang | Exempel |
| --- | --- |
| Passivt | Läs en AI-genererad förklaring. |
| Aktivt | Markera viktiga delar av förklaringen. |
| Konstruktivt | Utveckla en alternativ förklaring eller identifiera ett oartikulerat antagande. |
| Interaktivt | Arbeta med en annan student för att lösa en oenighet om förklaringen, och bygg vidare på varandras resonemang. |

Att bara interagera med en chattbot utgör inte nödvändigtvis interaktivt engagemang i den mening som avses i detta ramverk. En student kan föra en omfattande konversation med ett AI-verktyg samtidigt som hen bidrar med väldigt lite originellt tänkande.

### Utforma för minskat beroende av undervisningsstöd

Det finns en lång forskningstradition om [[scaffolding|stöttning]], [[worked-examples|genomarbetade exempel]], kognitivt lärlingsskap och vägledd övning som är särskilt relevant för att utforma AI-stödda lärandeaktiviteter.

Till exempel kan du utforma en sekvens där studenterna gör följande.

1. Studera ett exempel på någon som löser ett problem och förklarar sina beslut.
2. Slutföra ett delvis löst problem.
3. Lösa ett problem med tips tillgängliga.
4. Lösa ett liknande problem självständigt.
5. Tillämpa det de har lärt sig i en obekant situation.
6. Bedöma en AI-genererad lösning som innehåller ett trovärdigt misstag.

AI skulle kunna vara användbart för att utveckla och stödja var och en av dessa aktiviteter.

Mängden och typen av stöd som studenter behöver varierar betydligt med deras [[prior-knowledge|förkunskaper]]. Att kräva att en nybörjare kämpar i oändlighet innan den får någon förklaring kan vara lika kontraproduktivt som att omedelbart ge alla svar.

### Ompröva vad du menar med tillgänglighet

AI kan ge en del mycket användbar hjälp med transkribering, översättning, alternativa representationer, organisering, läsning och kommunikation.

Var försiktig med att anta att en anpassning stör lärandet bara för att den gör något lättare.

Om till exempel en student använder [[speech-and-voice-technologies|text-till-tal]] för att få tillgång till en [[biology-education|biologi]]lärobok, och ditt mål är att förstå cellulär andning, vilket pedagogiskt syfte skulle det tjäna att göra det svårare för den studenten att få tillgång till texten?

Svaret kan vara ett annat i en aktivitet som specifikt är utformad för att bedöma självständig läsflyt.

Se [[ai-disabled-neurodivergent-learners|Hur kan AI stödja studenter med funktionsnedsättning och neurodivergens?]].

### Något du kan prova i ditt nästa designprojekt

Lägg till två kolumner i ditt befintliga dokument för kursplanering eller storyboard.

| Lärandemål | Vad gör den lärande egentligen? | Vad gör AI:n? |
| --- | --- | --- |
| Bedöma konkurrerande förklaringar | Identifiera antaganden och väga bevis | Tillhandahålla alternativa förklaringar att bedöma |
| Diagnostisera ett fel | Lokalisera och förklara felet | Generera exempel som innehåller vanliga fel |
| Kommunicera med en klient | Ställa frågor och svara på farhågor | Simulera en klient med särskilda behov |
| Utveckla ett argument | Välja bevis och försvara en ståndpunkt | Resa invändningar och identifiera möjliga svagheter |

Om de flesta verben i dina lärandemål har flyttat över till AI-kolumnen kan du vilja se över din design.

**Se även**

- [[designing-ai-into-learning|Att designa AI in i lärandet]]
- [[learning-design|Lärandedesign]]
- [[transfer-of-learning|Transfer av lärande]]
- [[universal-design-for-learning|Universell design för lärande]]

## Om du tillhandahåller lärarutveckling eller professionell utveckling

**Kortversionen.** Överväg att lägga mindre av din tid inom professionell utveckling på att demonstrera vad AI kan göra och mer tid på att hjälpa lärare att ompröva vad de ber studenter att göra.

### Hur effektiv var din senaste AI-workshop?

Hur stor andel av deltagarna gjorde därefter något av följande?

- Ändrade en uppgift eller en bedömning.
- Ändrade hur de gav återkoppling.
- Införlivade en [[ai-literacy|AI-kompetens]]aktivitet i en kurs.
- Ändrade hur de hanterade misstänkta akademiska oegentligheter.
- Samlade in bättre bevis på studenters lärande.

Hur skulle du veta det?

Vi gör ibland samma antaganden om lärares lärande som vi uppmuntrar lärare att ompröva om studenters lärande.

Vi håller en presentation, demonstrerar några intressanta verktyg, delar en lista med resurser och frågar deltagarna hur användbara de tyckte att erfarenheten var.

Sedan hoppas vi att de ska tillämpa det de har lärt sig.

### ”Lärare behöver bli mer bekväma med att använda AI.”

Vissa behöver förvisso det.

Andra kan behöva bli lite mindre bekväma med några av de sätt de redan använder den på.

I en [[ai-literacy-assessment-misalignment|studie med 288 lärare]] jämförde forskare lärarnas självrapporterade AI-kompetens med deras resultat på ett test av AI-kompetens.

Bland deltagarna skattade 43 konsekvent sig själva förhållandevis högt samtidigt som de presterade sämre på testet. Ytterligare 59 visade det motsatta mönstret. Sammantaget var sambanden mellan upplevd och visad kompetens svaga. Studien fanns tillgänglig som förhandsutgåva och omfattade grundskole- och gymnasielärare, så jag skulle vara försiktig med att generalisera de exakta siffrorna till [[higher-ed|universitetslärare]].

Att öka självförtroendet för att använda AI och att öka kompetensen för att använda AI är olika mål för professionell utveckling.

### Några alternativ till den traditionella workshopen om AI-verktyg

**1. Låt deltagarna prova att slutföra sina egna uppgifter med hjälp av AI.**

Be dem identifiera vad studenter skulle kunna undvika att lära sig samtidigt som de ändå framgångsrikt slutför uppgiften.

Ge dem sedan tid att designa om den.

**2. Låt deltagarna bedöma några verkliga exempel.**

Här är några möjligheter, med fiktiva eller lämpligt avidentifierade exempel där det behövs.

- Tre studentuppsatser, varav några skrivna med AI-hjälp.
- Flera AI-genererade flervalsfrågor som innehåller olika slags problem.
- AI-genererad återkoppling på ett avsiktligt bristfälligt studentvar.
- Ett studentärende om [[academic-integrity|akademisk integritet]] med tvetydiga bevis.
- En AI-genererad lektionsplan som ser imponerande ut men erbjuder få möjligheter för studenter att öva.

Låt deltagarna fatta beslut individuellt innan de diskuterar dem med kollegor.

**3. Införliva förutsägelse och återkoppling i dina workshops.**

Innan du presenterar forskningsresultat, be deltagarna förutsäga dem.

Till exempel, i ett [[generative-ai-guardrails-harm-learning|matematikexperiment på gymnasiet]] övade elever med en allmän chattbot, en särskilt utformad AI-handledare eller ingen AI. Vilken grupp skulle deltagarna vänta sig presterar bäst på ett prov utan AI? Hur säkra är de på att de kan identifiera AI-genererat skrivande?

Människor kan vara mer benägna att ompröva en övertygelse när de först har haft möjlighet att inse att de har den.

Se [[refutation-text|Tillbakavisande text]] och [[misconceptions|Missuppfattningar]].

**4. Utveckla [[discipline-specific-aied|ämnesspecifika]] lärandegemenskaper.**

En engelsklärare, en svetslärare, en sjuksköterskelärare och en lärare i analys kan ha betydligt olika funderingar kring AI.

Ge deltagarna möjligheter att arbeta med kollegor kring särskilda problem förknippade med undervisningen i deras ämnen.

**5. Följ upp efter workshopen.**

Till exempel kan du organisera ett program i tre pass.

| Pass | Aktivitet |
| --- | --- |
| Före terminen | Designa om en befintlig uppgift tillsammans med kollegor. |
| Under terminen | Granska studentarbeten, studenters frågor och oväntade svårigheter. |
| Efter terminen | Utvärdera resultaten, revidera uppgiften och dela exempel. |

### Något att ompröva

Anta att varje AI-verktyg du demonstrerade i dina workshops förra året försvann i morgon.

Hur mycket av det deltagarna lärde sig skulle fortfarande vara användbart för dem?

Kunskap om [[assessment|bedömningsdesign]], [[motivation|studentmotivation]], [[feedback|återkoppling]], [[learning-theories|lärandevetenskap]], [[accessibility|tillgänglighet]], [[verify-ai-output|verifiering]] och [[ethics|etiskt beslutsfattande]] skulle förmodligen överleva ganska många teknikförändringar.

Jag skulle göra dessa återkommande teman genom ett program för professionell utveckling om AI.

**Se även**

- [[faculty-development-ai|Hur utformar jag lärarutveckling om AI som faktiskt förändrar praktiken?]]
- [[faculty-ai-competencies|Lärarkompetenser för AI]]
- [[educational-development|Utbildningsutveckling]]

## Om du utvecklar utbildningsprogramvara eller AI-verktyg

**Kortversionen.** En av de viktigaste egenskaperna hos ett pedagogiskt AI-verktyg kan vara vad det hjälper den lärande att så småningom klara av att göra utan det verktyget.

### Skulle din produkt klara det här testet?

Anta att studenter använder din utbildningsapplikation under en hel termin.

Deras poäng i applikationen förbättras. De slutför fler aktiviteter. De rapporterar att de tycker att den är hjälpsam. Lärare rapporterar att den sparar dem tid.

Sedan bedömer någon oberoende studenternas förmåga att tillämpa det de har lärt sig på obekanta problem.

Det finns ingen skillnad mellan studenter som använde din applikation och studenter som inte gjorde det.

Skulle du fortfarande betrakta din produkt som framgångsrik?

Möjligen, beroende på dess syfte och kostnader. Men om du hävdar att den förbättrar lärandet har du ett problem.

### ”När den underliggande AI:n blir tillräckligt intelligent får vi en utmärkt handledare.”

Föreställ dig att du anställer en handledare i analys som kan följande.

- Korrekt lösa varje problem i din lärobok.
- Omedelbart generera en förklaring av varje lösning.
- Ge elever kompletta svar när de ber om dem.

Handledaren får sällan reda på vad studenterna tänker, märker inte när studenter blir allt mer beroende av hjälp och har ingen aning om vad studenterna kommer ihåg från en session till nästa.

Skulle du betrakta den personen som en utmärkt handledare?

Att vara kunnig i ett ämne och att veta hur man hjälper någon annan att lära sig ämnet är olika kompetenser.

Denna distinktion har en lång historia inom utbildningsforskning (se [[tpack|pedagogiskt innehållskunnande och TPACK]]).

### Varje gränssnittsbeslut är potentiellt ett undervisningsbeslut

Tänk på några av de alternativ som finns när en student möter ett svårt problem.

| Funktion | Alternativ värt att undersöka |
| --- | --- |
| Visa svar | Visa ett liknande genomarbetat exempel |
| Generera förklaring | Fråga studenten vad hen tror händer först |
| Skriv om min uppsats | Identifiera ett område som behöver förtydligas |
| Ge mig ett till tips | Be studenten tillämpa det föregående tipset |
| Grattis! | Förklara vilken del av resonemanget som var effektiv |
| Fortsätt till nästa lektion | Schemalägg en senare möjlighet att återkalla och tillämpa begreppet |
| Visa en behärskningspoäng | Visa vad studenten klarar självständigt och med hjälp |

Dessa är designhypoteser värda att testa. Vissa studenter behöver mer explicit undervisning, och att göra varje interaktion till en ändlös serie av [[socratic-method|sokratiska frågor]] kan vara frustrerande och ineffektivt.

### Överväg att utveckla AI-verktyg för personer som hjälper studenter att lära sig

Ett av de mer intressanta exemplen är [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

I stället för att ersätta mänskliga handledare med AI utvecklade forskarna ett AI-verktyg som gav mänskliga handledare förslag under handledningstillfällen.

I ett randomiserat experiment var studenter vars handledare hade tillgång till verktyget **4 procentenheter mer benägna att visa behärskning** av ämnet på en utgångsbiljett. Bland studenter som arbetade med lägre bedömda handledare var skillnaden 9 procentenheter.

Detta antyder några intressanta alternativ till att utveckla ännu en allmän studentchattbot.

Till exempel, vad om AI hjälpte en lärare eller handledare att göra något av följande?

- Identifiera en students underliggande missuppfattning.
- Hitta en användbar uppföljningsfråga.
- Känna igen att flera studenter har samma svårighet.
- Utveckla en annan representation av ett svårt begrepp.
- Lägga märke till vilka studenter som inte får möjlighet att delta.

### Ompröva vad personalisering betyder

Att ge varje student en något annorlunda förklaring av samma material är en förhållandevis begränsad form av [[personalized-learning|personalisering]].

Anta att två studenter svarar fel på samma matematikfråga.

Den ena förstår inte bråk. Den andra förstår bråk mycket väl men missförstod formuleringen av frågan.

De behöver förmodligen olika undervisningsinsatser.

Ett genuint användbart [[adaptive-learning|adaptivt system]] bör hjälpa till att identifiera dessa skillnader, erkänna osäkerhet kring sin diagnostik och ge studenter och lärare möjligheter att korrigera dess antaganden.

### Vad bör du mäta?

Utöver [[usability-research|användbarhet]], engagemang, slutförande och nöjdhet, överväg att mäta följande.

- Resultat på självständigt utvecklade bedömningar.
- Retention flera veckor eller månader senare.
- [[transfer-of-learning|Transfer till obekanta problem och situationer]].
- Förändringar i mängden hjälp studenterna behöver.
- Studenters förmåga att känna igen sina egna misstag.
- Skillnader i utfall mellan studenter med olika nivåer av förkunskaper, språkfärdighet och [[accessibility|tillgänglighetsbehov]].
- Ytterligare arbete som systemet skapar för lärare.
- Vad som händer när systemet ger felaktig eller olämplig vägledning.

Och ge lärare och studenter meningsfull kontroll över hur systemet fungerar och vad som händer med deras data.

**Se även**

- [[designing-educational-ai-software|Bästa praxis för att designa pedagogisk AI-programvara]]
- [[developing-ai-tutor|Att utveckla en AI-handledare]]
- [[what-personalized-learning-means|Vad betyder personaliserat lärande?]]
- [[checking-whether-educational-ai-works|Att kontrollera om pedagogisk AI fungerar]]
- [[pedagogical-safety|Pedagogisk säkerhet]]

## Om du är utbildningsadministratör eller beslutsfattare

**Kortversionen.** Innan ni spenderar en betydande summa pengar på AI, identifiera det utbildningsproblem ni försöker lösa och hur ni ska avgöra om ni har löst det. Inkludera möjligheten att något annat än AI skulle vara en bättre investering.

### Anta att du hade ytterligare \$100 000 att lägga på att förbättra studenternas framgång.

Vilket av följande skulle du investera i?

- En AI-assistent för hela campus.
- Ytterligare mänskliga handledare.
- En AI-assistent för befintliga handledare.
- En AI-detektionstjänst.
- Avsatt tid för lärare att designa om kurser med många deltagare.
- Ytterligare akademisk rådgivning.
- Ett program för lärarutveckling.
- Tillfälligt ekonomiskt stöd för studenter.

Vilken information skulle du behöva för att fatta det beslutet?

Överväg nu hur ditt lärosäte för närvarande fattar beslut om inköp av AI-produkter.

Jämförs alternativen med varandra?

### ”Vi behöver en AI-strategi.”

Det behöver ni förmodligen.

Ni kanske också vill överväga om era befintliga strategier för att förbättra studenters lärande, retention, tillgänglighet, arbetsmarknadsförberedelse och lärarnas effektivitet på ett adekvat sätt hanterar möjligheterna och problemen förknippade med AI.

Om studenter till exempel inte drar nytta av befintliga handledningstjänster kan en AI-handledare tillgänglig 24 timmar om dygnet hjälpa till med schemaläggningssvårigheter.

Den kan göra betydligt mindre för studenter som inte inser att de kämpar, skäms över att be om hjälp eller inte vet hur man formulerar en användbar fråga.

Att ge tillgång till en utbildningsresurs och att få studenter att dra nytta av den resursen är två olika problem.

Se [[help-seeking|Hjälpsökande]] och [[student-support-and-success|Studentstöd och framgång]].

### Ompröva hur ni utvecklar AI-policyer

Här är ett förhållandevis enkelt sätt att utvärdera ditt lärosätes [[educational-policy-ai|AI-policy]].

Ge en grupp studenter, lärare, rådgivare och administratörer samma scenarier.

Föreställ dig till exempel att en student gör vart och ett av följande.

- Använder AI för att översätta uppgiftsinstruktioner.
- Använder AI för att generera en disposition för en uppsats.
- Använder AI för att identifiera grammatiska fel.
- Använder AI för att skriva om flera stycken.
- Använder AI för att förklara varför deras datorprogram inte fungerar.
- Använder AI för att generera övningsfrågor utifrån sina anteckningar.
- Använder ett tillgänglighetsverktyg som innehåller [[generative-ai|generativ AI]].

Be deltagarna ange om varje aktivitet är tillåten, förbjuden, kräver redovisning eller beror på den specifika uppgiften.

Jämför sedan deras svar.

Om personerna som ansvarar för att utveckla och verkställa policyn inte kan enas om hur den tillämpas på vanliga situationer, kan ni överväga hur rimligt det är att förvänta sig att studenter förstår den.

### Var särskilt försiktig med automatiserade beslut som påverkar studenter

AI-verktyg kan potentiellt hjälpa till med betygsättning, rådgivning, identifiering av studenter som kämpar och fördelning av stödtjänster.

De kan också systematiskt missgynna särskilda grupper av studenter.

Till exempel, i en [[ai-scoring-language-bias-physics|studie av 116 skriftliga förklaringar av fysikbegrepp]] utvärderade forskare 11 olika metoder för [[automated-assessment|automatiserad poängsättning]]. Alla tenderade att underskatta begreppsförståelsen i förklaringar med lägre språklig kvalitet.

Intressant nog har liknande problem identifierats även hos mänskliga bedömare.

En övergripande träffsäkerhets- eller samstämmighetspoäng kan dölja några mycket konsekvensrika skillnader i vem som får en felaktig bedömning.

För varje konsekvensrik användning av AI skulle jag vilja ha svar på några frågor.

- Vem är ansvarig för att granska beslut?
- Hur kan en student ifrågasätta eller överklaga ett beslut?
- Hur ofta gör systemet misstag, och med vem?
- Vilken information samlas in och sparas?
- Vad händer om studenter inte kan eller föredrar att inte använda systemet?
- Vad händer om leverantören ändrar sina villkor, modeller eller prissättning?

### Några frågor att ställa till AI-leverantörer

1. Vad lärde sig studenterna egentligen genom att använda er produkt?
2. Hur mättes detta lärande?
3. Vad gjorde studenterna i jämförelsegruppen?
4. Hur bra presterade studenterna när de inte använde er produkt?
5. Hur mycket kom de ihåg flera veckor eller månader senare?
6. Vilka studenter gynnades minst?
7. Har någon oberoende av ert företag replikerat resultaten?
8. Vilken ytterligare tid, utbildning, stöd och infrastruktur för lärare kommer vi att behöva?
9. Skulle vi få liknande resultat med något betydligt mindre kostsamt?
10. Vilka bevis skulle övertyga er om att er produkt inte är lämplig för vårt lärosäte?

Den sista frågan kan vara särskilt intressant.

### Något värt att investera i oavsett vilka AI-verktyg ni köper

Ge lärarna tid, hjälp och möjligheter att arbeta med kollegor och instruktionsdesigner för att förbättra sina kurser och bedömningar.

En investering i lärarnas förmåga att designa effektiva lärandeupplevelser, utvärdera bevis och utöva professionellt omdöme kan fortsätta gynna studenter långt efter att er nuvarande AI-prenumeration har löpt ut.

**Se även**

- [[institutional-ai-policy|Hur skriver och genomför vi en institutionell AI-policy?]]
- [[adopting-ai-options-and-issues|Alternativ och frågor vid införande av AI]]
- [[governance|AI-styrning]]
- [[equity-in-ai-education|Jämlikhet i AI-utbildning]]
- [[should-we-use-ai-detectors|Bör vi använda AI-detektorer?]]

## Om du bedriver utbildningsforskning

**Kortversionen.** Vi skulle kunna använda betydligt mer forskning om hur människor lär sig, utvecklar expertis, förändrar sitt beteende och interagerar med varandra i miljöer som involverar AI. Det finns redan ganska många studier som visar att AI kan generera något.

### Vad skulle någon vara berättigad att dra för slutsats från din studie?

Anta att du fann att studenter som använde AI gjorde allt följande.

- Slutförde en uppgift snabbare.
- Producerade uppsatser av högre kvalitet.
- Rapporterade större nöjdhet.
- Rapporterade att de lärde sig mer.
- Fick högre kursbetyg.

Skulle du vara berättigad att dra slutsatsen att AI förbättrade studenternas lärande?

Möjligen. Men du skulle också kunna få alla fem av dessa resultat i en situation där studenterna lärde sig mindre.

Detta är ett av de mer konsekvensrika metodologiska problemen inom [[research-methods-aied|forskningen om AI i utbildning]].

### Ompröva den beroende variabeln

Tänk på följande distinktioner.

| Om du är intresserad av… | Var försiktig med att enbart förlita dig på… | Överväg att även mäta… |
| --- | --- | --- |
| Lärande | Kvaliteten på AI-assisterat arbete | Självständig prestation och fördröjd retention |
| [[critical-thinking|Kritiskt tänkande]] | En självrapporterad skala för kritiskt tänkande | Bedömning av obekanta påståenden och bevis |
| AI-kompetens | Självförtroende för att använda AI | Identifiering och rättelse av trovärdiga AI-fel |
| Metakognition | Upplevd förbättring | Noggrannhet i förutsägelser om den egna prestationen |
| Engagemang | Klick, meddelanden och tid på uppgift | Förklaringar, revideringar, frågor och resonemang |
| [[ai-feedback-quality|Återkopplingseffektivitet]] | Kvaliteten på genererad återkoppling | Hur den lärande använder återkoppling och presterar därefter |
| [[creativity]] | Kvaliteten på en genererad produkt | Självständig idégenerering och mångfald av efterföljande lösningar |
| Lärarutveckling | Närvaro och nöjdhet | Förändringar i [[pedagogy|undervisningspraktiker]] och [[student-experience|studentupplevelser]] |
| Jämlikhet | Genomsnittlig prestation | Skillnader i nytta, fel och tillgång mellan grupper |

Se [[self-report-measures|Självrapporteringsmått]] och [[assessment-validity|Bedömningsvaliditet]].

### ”Förbättrar AI lärandet?”

Förbättrar användningen av böcker lärandet?

Förbättrar det att arbeta med en annan person lärandet?

Förbättrar användningen av internet lärandet?

Alla dessa är potentiellt forskningsbara frågor, även om du kan ha svårt att komma på vad du ska göra med svaren.

Ett AI-system kan fungera som en lärobok, ett facit, en handledare, en simulerad patient, en redaktör, en samarbetspartner, en miniräknare, en sökmotor, en coach eller någon som gör dina läxor åt dig.

Ibland inom samma konversation.

Vi behöver betydligt mer specificitet kring vad människor gör med AI, vad de annars skulle ha gjort och vad som förändras till följd av det.

### Ägna mer uppmärksamhet åt jämförelsebetingelsen

Anta att en AI-handledare ger studenter individualiserad övning, omedelbar återkoppling, genomarbetade exempel, tips och möjligheter att rätta sina misstag.

Studenter i jämförelsegruppen lyssnar på en föreläsning.

Om AI-gruppen presterar bättre, hur mycket av skillnaden kan tillskrivas AI?

Vad skulle hända om du gav jämförelsegruppen samma övningsmöjligheter, återkoppling, exempel och tips med konventionellt undervisningsmaterial?

Detta är en variant av en årtionden gammal debatt inom forskningen om utbildningsteknik om den relativa betydelsen av undervisningsmedier och undervisningsmetoder.

AI komplicerar den debatten betydligt, eftersom det dynamiskt kan delta i och ändra själva undervisningsmetoden.

### Överväg några alternativa teoretiska perspektiv

Mycket av diskussionen kring AI innefattar ett implicit antagande om att kunskap är något som kan överföras från ett informationsbearbetande system till ett annat.

Om lärande i första hand bestod i att ta emot korrekt, lämpligt formaterad information, skulle det pedagogiska problemet vara betydligt enklare än det är.

Flera andra perspektiv antyder olika forskningsfrågor.

| Teoretiskt perspektiv | Exempel på forskningsfråga |
| --- | --- |
| [[constructivist|Konstruktivism]] | Hur påverkar AI-assistans elevers konstruktion och revidering av sina egna förklaringar? |
| [[sociocultural-learning|Sociokulturellt lärande]] | Hur förändrar AI deltagande, lärlingsskap, dialog och relationer inom en lärandegemenskap? |
| [[distributed-cognition|Distribuerad kognition]] | Vilka förmågor uppstår från den kombinerade aktiviteten hos människor, AI-system och andra resurser? |
| [[embodied-learning|Förkroppsligat lärande]] | Vad händer när fysisk manipulation, perception, experimenterande och handling ersätts av språkbaserade förklaringar? |
| [[situated-learning|Situerat lärande]] | Kan den lärande tillämpa det de lärt sig genom AI-stödda aktiviteter i de situationer där kunskapen faktiskt behövs? |
| [[self-determination-theory|Självbestämmandeteorin]] | Under vilka förutsättningar stöder eller underminerar AI [[self-determination-theory|autonomi, kompetens och relationer]]? |
| [[activity-theory-aied|Aktivitetsteori]] | Hur förändrar införandet av AI målen, rollerna, reglerna och arbetsdelningen inom en lärandeaktivitet? |

Föreställ dig till exempel att du försöker lära någon att cykla helt och hållet genom en konversation med en extremt kunnig AI-handledare.

Överväg nu hur mycket av vår förståelse av mer abstrakta begrepp (kraft, jämvikt, acceleration, gränsvärden, förändringshastigheter med mera) som också kan involvera erfarenheter av att handla på och interagera med världen.

Hur skulle en AI-handledare utformad från ett förkroppsligat eller enaktivt perspektiv kunna se ut?

Kanske skulle den lägga betydligt mindre tid på att generera förklaringar och betydligt mer tid på att få studenter att manipulera föremål, göra förutsägelser, observera fenomen, testa idéer och ompröva sina tolkningar.

Dessa är teoretiska och designmässiga möjligheter som jag särskilt skulle vilja se undersökta.

### Några forskningsfrågor som jag vill se mer uppmärksamhet på

- Vad händer när studenter har tillgång till AI genom ett helt utbildningsprogram?
- Hur skiljer sig studenter som först utvecklar expertis utan AI från dem som utvecklar expertis med omfattande AI-assistans?
- Vilka slags kunskaper och erfarenheter är nödvändiga för att känna igen AI-genererade fel?
- När frigör [[cognitive-offloading|kognitiv avlastning]] resurser för mer sofistikerat tänkande, och när stör den utvecklingen av expertis?
- Hur påverkar AI studenters vilja att hålla ut, söka hjälp, tolerera osäkerhet och revidera sina övertygelser?
- Hur påverkar omfattande interaktion med AI studenters interaktioner med lärare och andra studenter?
- Kan AI hjälpa lärare att bli mer effektiva lärare även när AI inte längre är tillgänglig?
- Vilka förhållandevis billiga, icke-AI-insatser ger jämförbara eller bättre utbildningsresultat?
- Hur kan vi designa pedagogisk AI som hjälper människor att gradvis bli mindre beroende av dess hjälp?
- Vilka pedagogiska förmågor blir möjliga genom långvarigt [[human-ai-collaboration|människa–AI-samarbete]] som ingen av dem kunde åstadkomma självständigt?

Den sista frågan är särskilt viktig. Att mäta självständig prestation är avgörande när vi är intresserade av utvecklingen av självständiga förmågor. Det fångar inte allt vi legitimt skulle vilja att studenter lär sig om att arbeta med andra människor och teknik.

Vi behöver bra mått på båda.

**Se även**

- [[limitations-in-aied-research|Begränsningar i forskningen om AI i utbildning]]
- [[research-gaps-aied|Anmärkningsvärda luckor i forskningslitteraturen]]
- [[evaluating-ai-interventions-methods|Att utvärdera AI-interventioner]]
- [[reporting-interpreting-aied-research|Bästa praxis för att rapportera och tolka forskning om AI i utbildning]]
- [[theories-and-frameworks|Teorier och ramverk]]

## Några saker att tänka på om forskning om AI i utbildning

Att ha tusentals forskningsartiklar om ett ämne innebär inte nödvändigtvis att vi har så många oberoende, lika tillförlitliga bevis som stöder en viss slutsats.

Några av dessa artiklar är experiment, några är enkäter, några är litteraturöversikter, några beskriver utvecklingen av ny teknik, några är teoretiska artiklar och några är förhandsutgåvor som ännu inte har genomgått peer review.

Dessutom är en betydande del av [[history-of-aied|forskningen om AI i utbildning äldre än utgivningen av ChatGPT]].

Det finns flera skäl att vara försiktig med att tolka enskilda resultat.

- Många studier omfattar förhållandevis små antal deltagare i särskilda kurser eller vid särskilda lärosäten.
- Många mäter förhållandevis kortsiktiga utfall.
- Några förlitar sig starkt på deltagarnas uppfattning om sitt eget lärande.
- Några jämför väsentligt olika undervisningsmetoder.
- AI-verktyg kan förändras betydligt mellan den tid en studie genomförs och den tid den publiceras.
- De studenter som väljer att använda en viss teknik kan redan skilja sig från dem som inte gör det.
- En genomsnittlig förbättring kan dölja betydande skillnader i vem som gynnas och vem som upplever svårigheter.

Se [[limitations-in-aied-research|Begränsningar i forskningen om AI i utbildning]] för mer information.

Jag skulle vara särskilt försiktig med att generalisera från en rubrik som säger att AI förbättrar eller skadar lärandet med en viss procentandel.

Vi behöver dock inte vänta ytterligare tio år för att fatta välgrundade utbildningsbeslut.

Vi har redan årtionden av forskning om lärande, minne, motivation, återkoppling, övning, instruktionsdesign, människa–datorinteraktion och utveckling av expertis som kan hjälpa till att informera dessa beslut.

AI ger oss några intressanta nya sätt att tillämpa, undersöka och ibland ompröva den forskningen.

## En sista tanke

Föreställ dig att du kunde förvärva alla produkter av någon annans utbildning.

Du skulle kunna ha alla deras slutförda uppgifter, deras anteckningar, deras forskningsuppsatser, deras datorprogram, deras [[technical-and-professional-writing|laborationsrapporter]], deras korrekta svar på provfrågor med mera.

Skulle du då ha deras utbildning?

Uppenbarligen saknas några ganska viktiga saker.

Föreställ dig nu att du hade tillgång till någon som kunde ge dig ytterligare förklaringar närhelst du behövde dem, hjälpa dig öva saker du hade svårt för, utmana dina antaganden, introducera dig för alternativa perspektiv, simulera situationer du kan möta i din karriär och ge dig återkoppling närhelst du försökte något nytt.

Vad skulle du kunna lära dig som du tidigare inte kunde?

AI gör potentiellt båda dessa scenarier tillgängliga för betydligt fler människor.

**Vilka av dessa upplevelser utformar vi våra utbildningssystem för att uppmuntra, belöna och möjliggöra?**

## Vart du kan gå härnäst

Om du vill utforska något av forskningen bakom dessa rekommendationer kan du börja med följande.

- [[top-10-findings-ai-education-instructors|De 10 viktigaste rönen från forskningen om AI i utbildning]]
- [[addressing-common-misconceptions-ai-education|Vanliga missuppfattningar om AI i utbildning]]
- [[does-ai-help-students-learn|Hjälper AI mina studenter att lära sig?]]
- [[what-not-to-do-ai-education|Vad bör lärare undvika att göra med AI?]]
- [[making-ai-better-at-supporting-learning|Hur kan vi göra AI bättre på att stödja lärande?]]
- [[interpreting-and-applying-aied-research|Hur tolkar och tillämpar man forskning om AI i utbildning?]]
