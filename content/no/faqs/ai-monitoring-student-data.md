---
title: "Hva bør undervisere vite om AI-overvåking og innsamling av studentdata?"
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
translation_of: faqs/ai-monitoring-student-data
source_updated: "2026-12-17T09:45:30-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Tenk deg at instituttlederen din spurte hvor mange studenter som kom til deg i treffetiden din dette semesteret.

Du må kanskje anslå det.

Hva om du ble bedt om å gi en liste over studentene, sammen med spørsmålene hver enkelt stilte deg?

Hva med en opptak av hver samtale? Et anslag over hvor engstelige eller forvirrede hver student virket? En prediksjon av hvor sannsynlig det var at hver enkelt ville stryke i emnet ditt?

Forresten, hvis du på forhånd hadde fortalt studentene at du ville gi all denne informasjonen, hvor mange av dem ville ha kommet til deg?

Tenk deg nå at du legger til en [[intelligent-tutoring|AI-tutor]] i nettemnet ditt. Hvilket av det ovenstående ville du ønske å se på lærerpanelet ditt?

**Hvilke av disse tingene blir registrert selv om du aldri ser på panelet?**

## Hvis du bare har et minutt

**Avgjør hva du ville gjort annerledes for en student hvis du hadde informasjonen. Finn deretter ut hvor lite informasjon du trenger for å gjøre det.**

Hvis 20 studenter spør AI-tutoren din hva du mener med «kritisk vurdering», vil du kanskje gi et eksempel. Trenger du navnene deres? Hele samtalene deres? Et mål på frustrasjonen til hver student?

Hvis en student vil at du skal se på en bestemt utveksling, gi dem en måte å sende den til deg.

Jeg ville latt automatisert poengsetting av oppmerksomhet og følelser være slått av. Ikke bruk en students forespørsler om hjelp som bevis mot dem ved sensur, rådgivning eller opptaksavgjørelser.

**Vil studentene fortsatt føle seg trygge på å be om hjelp, gjøre feil og prøve ut ideer når de vet hvem som følger med?** Det er et pedagogisk spørsmål så vel som et spørsmål om [[privacy|datapersonvern]].

## Hva overvåker vi egentlig?

Vi har drevet med [[learning-analytics|læringsanalyse]] lenge før ChatGPT. Du kan bruke informasjon om studenter til å forbedre et emne uten AI. Og du kan bruke [[ai-education|AI i undervisningen]] uten å gi den noen informasjon om enkeltstudenter.

Tenk deg for eksempel at [[edtech-platform|læringsstyringssystemet]] ditt rapporterer at en student ikke har åpnet kapittel 4.

- **Hva ble registrert?** Det finnes ingen registrering av at studenten åpnet lenken til kapittel 4 i emnet ditt.
- **Hva konkluderte vi?** Studenten gjorde ikke lesingen.
- **Hva gjorde vi med det?** Vi trakk fra deltakelsespoeng.

Hva om studenten lastet ned hele læreboken den første uken av semesteret?

Programvaren kunne ha ført en fullstendig nøyaktig registrering. Det var vi som forsynte den med feilen. AI kan automatisere de to siste stegene også.

Og tenk deg at studenten *ikke* gjorde lesingen. Ville du svart annerledes hvis du fant ut at lenken til kapittel 4 var ødelagt for alle som brukte telefon?

## Hvilke typer studentdata blir noen ganger samlet inn?

Det et bestemt verktøy **observerer, utleder, lagrer og deler**, kan være fire forskjellige ting. Disse eksemplene kommer fra ulike produkter og forskningsprosjekter. Sjekk hvilke funksjoner institusjonen din faktisk bruker.

| Data | Hva kan bli samlet inn eller utledet? | Hva kan gå galt, og hva kan du gjøre annerledes? |
| --- | --- | --- |
| Aktivitet i emnet | Innlogginger, klikk, tid på en side, videopauser, oppmøte og diskusjonsinnlegg. | Å la en side stå åpen kan se ut som timer med studier. Be studentene anvende en idé fra lesingen. |
| Studentarbeid og øving | Svar, feil forsøk, forespørsler om hint, utkast, revisjoner, kode og tilbakemeldinger. | Å regne hver feil mot studentene gir dem en ganske god grunn til å øve et annet sted. Si hvilke forsøk som teller, og hold øving atskilt fra sensur. |
| Samtaler og filer | Prompter, svar, samtaletitler, lyd, transkripsjoner, opplastede oppgaver, bilder og dokumenter. | En student kan nevne en funksjonsnedsettelse, et familieproblem eller andres personopplysninger. La studenten dele en utvalgt utveksling. Sjekk hvem som kan hente resten. |
| Skriving og dataaktivitet | Skriverytme, pauser, innlimt tekst, redigeringer, vindusbytter og skjermbilder. | En student kan skrive offline, bruke diktering eller bytte til et godkjent oppslagsverk. Spør om arbeidet før du trekker konklusjoner om forfatterskap. |
| Konto-, enhets- og posisjonsinformasjon | E-postadresser, IP-adresser, enhetsidentifikatorer, informasjonskapsler, innloggingstider og noen ganger posisjon eller Wi-Fi-registreringer på campus. | Registreringer som samles inn for å feilsøke en tilkobling, kan kombineres for å spore noens bevegelser. Begrens tilgangen og utelukk ubeslektede bruksområder. |
| Omgivelsene rundt eksamen | Opptak fra webkamera og mikrofon, romskanninger, bakgrunnsstemmer og andre personer som tilfeldigvis er hjemme. | En romkamerat er aldri meldt inn i emnet ditt. Vurder et overvåket tilbud på campus eller en annen måte å vise ferdigheten på. |
| Identitets- og biometriske data | ID-bilder, ansiktsmatching eller en numerisk representasjon av et ansikt eller en stemme som brukes til å kjenne noen igjen. | En mislykket match kan låse en student ute fra en eksamen. Tilby en annen måte å verifisere identitet raskt. Spør om systemet lagrer en gjenbrukbar biometrisk registrering. |
| Oppmerksomhet og følelser | Blikk, hodebevegelser, ansiktsuttrykk, stemme eller ordvalg som brukes til å anslå kjedsomhet, engstelse, oppmerksomhet eller forvirring. | Å se ned for å regne på papir kan se ut som uoppmerksomhet. Be studentene vise deg hvordan de gikk frem med oppgaven. |
| Fysiologiske signaler | Puls, hudledningsevne eller, i noen forskningsmiljøer, elektrisk aktivitet i hjernen registrert med [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | En endring i aktivering har mange mulige forklaringer. Spør hvilken pedagogisk beslutning som i det hele tatt rettferdiggjør innsamling av et kroppssignal. |
| Kombinerte registreringer og prediksjoner | Karakterer, innmeldingshistorikk, rådgivningsnotater og støtteregistreringer kombinert med aktivitetsdata for å forutsi frafall eller anbefale et emne. | Et anslag kan følge en student inn i et annet emne eller påvirke en rådgivers anbefaling. Vis bevisene, la studentene korrigere dem, og angi når prediksjonen utløper. |

Hva med rase, alder, funksjonsnedsettelse eller morsmål? Du kan ha god grunn til å sjekke om et system flagger én gruppe studenter oftere enn en annen. Gi personene som har myndighet til å gjøre den analysen, bare informasjonen de trenger. Det betyr ikke at tutorprogramvaren må kjenne en students funksjonsstatus for å tilby et hint.

Én kilde til studentdata som lett blir oversett, er **deg**. Har du noen gang limt inn en students e-post, diskusjonsinnlegg eller oppgave i et AI-verktøy for å hjelpe deg med å svare?

Selv etter at du fjerner navnet, hvor anonym er en e-post fra den eneste studenten i den kliniske tirsdagskveldsgruppen din som gikk glipp av forrige ukes rotasjon? Du kan be om hjelp til å forklare reglene for å ta igjen tapt arbeid ved å bruke et fiktivt eksempel.

## Hvordan kan jeg bruke læringsanalyse til å forbedre undervisningen min?

Tenk deg at du spør klassen hva en lærebok til \$100 vil koste hvis prisen øker med 20 % og deretter synker med 20 %.

Ganske mange svarer \$100.

Jeg ville vært interessert i å vite hvorfor. Her er en prompt du kan gi en AI-assistent uten å gi den karakterboken.

> Elevene mine tror at en økning på 20 % etterfulgt av en nedgang på 20 % lar prisen være uendret. Foreslå to mulige forklaringer på svaret deres og ett spørsmål som vil hjelpe meg å skille dem fra hverandre.

Tenker studentene for eksempel at de to prosentene automatisk opphever hverandre, eller har de problemer med å regne ut den andre prosentandelen?

Prøv å spørre: «Hva er 20 % av \$120?»

La deretter studentene forklare hvorfor prisen gikk opp \$20 og ned \$24, slik at du sitter igjen med en lærebok til \$96. En uke senere kan du prøve et lignende spørsmål med en lønnsøkning og et lønnskutt.

Du har nettopp brukt informasjon om studentene dine til å vurdere effektiviteten av *undervisningen din*.

I [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|en studie av matematikktutorsystemet ASSISTments]] oppmuntret forskerne tilfeldig noen lærere til å se på en oppgraverapport. De fant evidens for at det å se rapporten hjalp flere studenter med å fullføre neste oppgave. De fant ingen pålitelig forbedring på studiens læringsmål.

Hvis du faktisk trenger å nå en enkeltstudent, hvilken melding ville du helst motta?

> Vårt tidlige varslingssystem har identifisert deg som en uengasjert student med høy risiko for å stryke.

> Jeg ser ikke den første oppgaven din i karakterboken. Hvis du leverte den, si fra, så jeg kan sjekke hva som skjedde. Hvis du har problemer med å komme i gang, vil det hjelpe å gå gjennom det første spørsmålet sammen?

Forresten, trengte du AI for å sende den andre meldingen?

## Hva om det tidlige varslingssystemet er 90 % nøyaktig?

Tenk deg at vi evaluerte et system med registreringene fra forrige semester. Vi ga det bare informasjon som ville ha vært tilgjengelig en uke før en oppgave skulle leveres. Av 100 studenter manglet 10 oppgaven.

Systemet identifiserer korrekt 90 % av studentene som manglet den, og 90 % av dem som leverte den.

**Av studentene som ble flagget, hvor mange manglet faktisk oppgaven?**

| Hva skjedde | Flagget | Ikke flagget |
| --- | ---: | ---: |
| Manglet oppgaven | 9 | 1 |
| Leverte den | 9 | 81 |

**Halvparten.** Ni av de 18 varslene var falske alarmer. Systemet overså også én student som kunne ha hatt nytte av litt hjelp.

Her er en annen måte å være 90 % nøyaktig på. Forutsi at *alle* vil levere oppgaven.

Dette er oppdiktede tall. Be leverandøren fylle ut samme tabell med data fra emner som ditt. Spør hvem som blir flagget unødvendig, og hvem som blir oversett. I [[fairness-theatre-early-warning-systems-2026|et preprint som bruker 168 550 registreringer fra et college i Ontario]] prøvde forskerne seks måter å gjøre et rekonstruert tidlig varslingssystem rettferdigere på. Noen endringer flyttet feil fra én gruppe til en annen. Ingen løste problemet konsekvent.

Ville du brukt de 18 varslene til å sende en påminnelse? Til å sette en advarsel i hver students rådgivningsjournal? Til å anbefale å bytte hovedfag?

Forresten, hva ville det koste å minne alle 100 studentene på at oppgaven skal leveres?

Når du først begynner å kontakte studenter, dukker det opp en annen komplikasjon. Hvis en student leverer oppgaven *fordi* du kontaktet dem, var det da en falsk alarm? Sammenlign den nye tilnærmingen med den vanlige oppfølgingen din. Finn ut hvem som fikk nyttig hjelp i tide, hvem som fullførte arbeidet, og hva de lærte. Behold en måte for studenter å be om hjelp på, enten de ble flagget eller ikke.

## Ville det ikke hjelpe å vite når studentene er forvirret?

Javisst. Jeg vil også gjerne vite *hva* de er forvirret over.

Tenk deg at du ser på at en student regner en matematikkoppgave. Studenten rynker pannen, ser bort og slutter å skrive. Bør AI-tutoren avbryte? Gi et hint? Gjøre oppgaven enklere?

Hva om studenten var akkurat i ferd med å finne ut av det?

En måte å finne ut av det på er å gi studenten et valg.

> Vil du ha et hint, et lignende eksempel eller litt mer tid?

Det kan du gjøre uten å slå på webkameraet.

[[affective-computing|Affektiv databehandling]] omfatter forsøk på å utlede følelser fra ansiktsuttrykk, stemme og atferd. [[sensor-and-gaze-analytics|Blikksporing]] kan anslå hvor du har sett. Hva ville kreves for å fastslå [[student-engagement|om du var engasjert]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] reiser et spørsmål verdt å tenke på. Hvilket uttrykk for interesse, ubehag eller respekt lærte vi systemet å kjenne igjen? Hvor komfortabelt ville det vært for deg om deltakelseskarakteren din avhang av at du holdt den forventede mengden øyekontakt?

Og selve kameraet kan endre det du prøver å observere. I [[fernando-multi-agent-scaffolding-articulation-gap-2026|en studie av 31 studenter som øvet på tekniske intervjuer]] rapporterte omtrent en tredjedel at de følte seg selvbevisste når webkameraet overvåket reaksjonene deres.

Det er to andre spørsmål jeg tror vi har en tendens til å blande sammen.

- Stoler du på at AI-tutoren kan hjelpe deg med engelsk?
- Stoler du på at den kan finne ut hvordan du føler deg og rapportere det til læreren din?

I [[ironsi-emotional-data-privacy-ai-elt-2026|Ironsis spørreundersøkelse blant 112 førsteårsstudenter]] etter en 15-minutters demonstrasjon så studentene potensielle fordeler og uttrykte bekymring for følelsesmessig personvern. Større personvernbekymringer gikk sammen med mindre tillit til programvarens tolkninger. Dette var en studie av studentenes oppfatninger. Den testet ikke om programvaren kunne si hvordan noen følte seg.

I [[huang-trust-emotions-agency-ai-language-2026|en annen undersøkelse blant 732 språklærende]] gikk større tillit til AI-tilbakemeldinger sammen med en følelse av mer kontroll over egen læring. Hva ville skje med den tilliten hvis du la til følelsesovervåking i et verktøy studentene allerede opplevde som nyttig?

## Hva om jeg er bekymret for juks?

Tenk deg at tjenesten din for [[remote-proctoring|nettbasert eksamensovervåking]] rapporterer at en student så utenfor skjermen 14 ganger i løpet av en eksamen.

**Hvor mange ganger ville en ærlig student sett utenfor skjermen?**

Hadde du tillatt kladdepapir? Hvor var kalkulatoren til studenten? Kunne de lese hele spørsmålet uten å rulle? Prøvde du å ta eksamen selv under de samme forholdene?

En [[harerimana-remote-proctoring-nursing-scoping-2026|oversiktsstudie av ekstern eksamensovervåking i sykepleierutdanning]] beskriver spekteret av data disse systemene samler inn. Å verifisere hvem som tar en eksamen og å ta opp alt som skjer på soverommet deres i to timer, er to separate beslutninger.

Jeg ville behandlet et overvåkingsflagg omtrent som en [[ai-detection|AI-skriptdetektor]]-score. Jeg ville ikke brukt noen av dem som bevis for uredelighet. Sjekk de relevante bevisene, forklar bekymringen privat og gi studenten mulighet til å svare før du tar en beslutning. Tilby en rask klageadgang til noen som kan endre utfallet og rette opp i registreringen.

Hvis du trenger å finne ut om studentene kan tolke et laboratorieresultat, prøv å gi dem et litt annet resultat og spørre hva de eventuelt ville endret i tolkningen sin. Det er et spørsmål om [[assessment-validity|hva vurderingen faktisk måler]].

## Vi lagrer ikke samtalen. Hva annet kan noen finne ut?

Tenk deg at tittelen på en students samtale er «Hvordan forteller jeg læreren min at jeg bor i bilen?»

Hvor mye av samtalen ville du trengt å lese?

I [[bekos-contextual-leakage-ai-chat-platforms-2026|et preprint fra 2026 som rapporterer en revisjon av 42 AI-nettsider for chatting]] fant forskerne at 21 sendte samtaletitler til tredjepartssporere. Ni sendte selve teksten i promptene. De testet en blanding av allmennnyttige og spesialiserte nettsteder, inkludert pedagogiske verktøy, med samtykke til sporing gitt. Institusjonens versjon kan være konfigurert annerledes. Be IT-personalet sjekke med en testkonto.

Og hva om selskapet sletter samtalen, men beholder et sammendrag, et anslag over studentens økonomiske situasjon eller en risikoscore som delvis bygger på samtalen?

**En slutning om en student er også informasjon om studenten.** Ta den med når du spør hvem som har tilgang, hva som blir korrigert, og hva som blir slettet.

Det er et etisk problem her, selv om hvert ord er nøyaktig og informasjonen lagres trygt. En student kan være svært villig til å dele den samtalen med noen som kan hjelpe dem med å finne bolig. Ville de ønske at den ble delt med den fagansatte som avgjør hvem som får en attraktiv praksisplass?

## Sa ikke studentene ja til dette?

Hva skjer hvis de klikker «Jeg er uenig»?

Hvis svaret er at de ikke kan fullføre oppgaven, hva har du da funnet ut om deres vilje til å bli overvåket?

I [[karran-multi-stakeholder-responsible-ai-2025|en studie med 1 198 studenter, lærere og foreldre]] vurderte deltakerne fire bruksområder for AI, inkludert å svare på spørsmål, veiledning, sensur og å gi emosjonell støtte. Hva folk fant akseptabelt, varierte med bruksområdet og hvem som ble spurt. Jeg ville vært skeptisk til en spørreundersøkelse på campus som bare spurte om folk støttet «bruk av AI i utdanning».

La studentene ha noe de skulle si om hva som deles. I [[ko-hughes-vsd-student-centered-its-2026|et tutorprosjekt ved en community college]] ønsket studentene kontroll over hva lærerne deres kunne se. Lærerne ønsket nok informasjon til å hjelpe. Ett design jeg ville prøvd, er en **«Del dette spørsmålet med læreren min»**-knapp. Vis studentene nøyaktig hva som blir sendt, la dem redigere det, og si når de kan forvente svar.

Det er også en måte å oppmuntre til [[help-seeking|hjelpesøking]] og gi studentene litt [[agency|kontroll over egen læring]]. Hvis jeg må lure på om det å stille et spørsmål vil senke karakteren min, kan jeg bestemme meg for å holde det for meg selv.

### Hva kan jeg si til studentene mine?

Her er et tenkt eksempel for et valgfritt øvingsverktøy. Sjekk hvert løfte, inkludert de 30 dagene, før du tilpasser det til kurset ditt.

> Du kan øve så mye du vil. Jeg kan se hvilke spørsmål som var vanskeligst for klassen. Jeg kan ikke se de individuelle samtalene dine med mindre du velger å sende meg deler av en. Øvingsforsøkene dine og forespørsler om hint teller ikke mot karakteren din.
>
> Selskapet som driver tutoren, lagrer samtaler i 30 dager for å feilsøke problemer. Kundestøtten deres kan se dem. Unngå navn og personlige detaljer. Du kan bruke øvingsoppgavene og forklaringene i kurset i stedet, uten at det påvirker karakteren din.
>
> Hvis du vil ha hjelp, mener en registrering er feil eller vil vite mer om hva som lagres, send meg en privat melding i kurset.

Hvis du ikke kan fylle ut en del av den forklaringen, har du nettopp identifisert et spørsmål du bør stille før du tar verktøyet i bruk.

## Hva ville jeg spurt folkene som utvikler eller kjøper inn programvaren?

Jeg ville bedt dem om å **følge ett fiktivt spørsmål fra én student fra det skrives til det slettes**. Bruk en testkonto. Åpne studentens visning, lærerens visning og administratorens visning. Finn deretter ut hva selskapet og eventuelle andre selskaper det bruker, kan se.

[[tettegah-beets-responsible-ai-2026|Tettegahs foreslåtte BEETS-rammeverk]] kobler sammen [[bias-mitigation|skjevhet]], [[equity-in-ai-education|rettferdighet]], [[ethics|etisk ansvarlighet]], [[trust|studentenes tillit]] og sikkerhet. Her er hvordan jeg ville brukt det på en AI-tutor som flagger studenter som gjentatte ganger ber om hjelp.

| Tema | Hva jeg ville spurt om |
| --- | --- |
| Skjevhet | Endrer det flagget seg hvis man stiller det samme spørsmålet på et andrespråk, bruker diktering eller bruker lengre tid på å skrive? Test det. |
| Rettferdighet | Hvem får en tutor som følge av dette? Hvem blir flyttet til lettere arbeid? Hva skjer med studenter som strever og aldri logger seg inn? |
| Etikk | Vi oppmuntret studentene til å be om hjelp. Bestemte vi også at et opptaksutvalg skal kunne se hvor ofte de spurte? Hvem kunne ha godkjent en slik endring? |
| Tillit | Kan studentene finne ut hvorfor de ble flagget, være uenige og se hva som ble gjort med det? Ville de stilt neste spørsmål? |
| Sikkerhet | Kan en lærer i en annen parallellgruppe, en tidligere ansatt eller noen med en videresendt lenke se registreringen? Hva skjer med nedlastede kopier? |

**Hvis du underviser eller designer emner**, prøv aktiviteten som student. Slå av unødvendig overvåking. Sørg for at å avslå en valgfri funksjon fortsatt gir studentene en sammenlignbar måte å delta på, med samme uttelling, frister og tilgang til hjelp. Behold individuelle tilrettelegginger.

**Hvis du utvikler pedagogisk programvare**, skill informasjonen som trengs for å gi et hint nå, fra det som lagres om en person. Når det er mulig, behandle informasjonen på studentens enhet og forkast den etter bruk. Sjekk logger, tredjepartssporere og eksporter for kopier. Hold valgfri overvåking av som standard. La brukerne granske det systemet har utledet, og be om korrigering. Test hva som skjer etter en korrigering. Setter morgendagens automatiske oppdatering den feilaktige etiketten rett tilbake?

**Hvis du administrerer et program eller kjøper inn programvare**, angi i kontrakten hvem som kan bruke hver type data, til hvilket formål og hvor lenge. Utelukk reklame og uautorisert gjenbruk til modelltrening eller forskning. Ta med underleverandører, varsling ved hendelser, sikkerhetskopier, eksporter og sletting når kontrakten utløper. Be noen demonstrere sletting. Budsjetter tid til at ansatte kan gjennomgå varsler og svare studentene.

**Hvis du vurderer et varsel**, se på arbeidet som ligger bak, før du leser AI-ens anbefaling, når det er mulig. [[human-in-the-loop-ai|Menneskelig gjennomgang]] utretter ikke mye hvis vurdereren har fem sekunder, et rødt ikon og ingen myndighet til å være uenig.

### Hva med lover og institusjonelle retningslinjer?

Sjekk [[regulation|reglene som gjelder der du underviser]] sammen med institusjonens personvern-, [[accessibility|digital tilgjengelighet]]- og juridiske ansatte. Spør hvilke registreringer som må oppbevares, hvilke bruksområder som er tillatt, og når studenter eller [[parents-and-families|familier]] må varsles eller som det må innhentes tillatelse fra. Hold påkrevde registreringer atskilt fra valgfri overvåking. Hvis du arbeider med barn, forklar praksisen for dem i en form de forstår, selv når en voksen tar beslutningen.

I USA kan du starte med Utdanningsdepartementets ressurser om [studentpersonvern og utdanningsteknologi](https://studentprivacy.ed.gov/privacy-and-education-technology) om FERPA og Federal Trade Commissions [veiledning om barns personvern på nettet og skoler under COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). I Den europeiske union forbyr [artikkel 5(1)(f) i AI-forordningen](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) å bruke AI til å utlede følelser fra biometriske data i utdanningsinstitusjoner, med begrensede unntak for medisinske grunner eller sikkerhetsgrunner.

Institusjonen din kan også bestemme at en praksis skal utelukkes i [[educational-policy-ai|AI-retningslinjene]] selv der den er lovlig.

## Én siste tanke

Tenk deg at antallet studenter som ber AI-tutoren din om hjelp, faller med halvparten uken etter at du forteller dem at du kan lese samtalene deres.

Ble studentene dine plutselig bedre i faget?

Hvis du evaluerer et nytt system, spør også studentene privat om hva de *sluttet* å gjøre. Ta med studenter som sluttet å bruke det. Bli enige på forhånd om hvem som kan handle ut fra svarene. Hvis overvåking avskrekker studentene fra å øve, stille spørsmål eller innrømme at de er forvirret, slå den av mens du undersøker saken.

Involver studentene i å avgjøre [[governance|hva som skjer med dataene deres]]. Som med treffetiden din er et godt sted å begynne å [[pedagogical-safety|gjøre det trygt å stille et spørsmål]].

## Hvor du kan gå videre

- [[ai-bias-fairness-education|Hvordan kan vi gjenkjenne og håndtere skjevhet i pedagogisk AI?]]
- [[ai-anxiety-wellbeing|Hvordan påvirker AI studentenes angst og trivsel?]]
- [[should-we-use-ai-detectors|Bør vi bruke AI-detektorer?]]
- [[adopting-ai-options-and-issues|Hva bør vi vurdere når vi tar i bruk AI-verktøy?]]
- [[institutional-ai-policy|Hvordan skriver vi og iverksetter en institusjonell AI-policy?]]
- [[checking-whether-educational-ai-works|Hvordan vet vi om en pedagogisk AI fungerer?]]
- [[equity-ethics-pedagogical-safety-research|Hvordan bør forskere håndtere rettferdighet, tilgjengelighet, personvern, etikk og pedagogisk sikkerhet?]]
