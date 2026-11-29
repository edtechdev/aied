---
title: "Hvilke kompetanser trenger undervisere når det gjelder AI?"
created: "2026-08-25T09:20:00-04:00"
connected_faqs: [faculty-development-ai, ai-save-instructor-time, top-10-findings-ai-education-instructors]
connected_podcasts: [orchestrators-not-sages]
weight: 70
foundations: [ai-literacy, educational-development, teacher-role, teacher-ai-competency]
audience: [faculty developers, instructors]
level: [adult learning]
updated: "2026-11-29T16:04:51-05:00"
type: faq
translation_of: faqs/faculty-ai-competencies
source_updated: "2026-11-28T19:00:00-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

Komiteen for utdanningsutvikling har én plass i januar, og prorektoren vil at den skal handle om AI. Eller du leder undervisningssenteret, og tre institutter har bedt om «en AI-workshop» som viser seg å bety tre forskjellige ting. Eller du har brukt disse verktøyene i et år og vil vite hva du fortsatt mangler før du bygger om et kurs rundt dem.

Bunnlinjen: promptteknikk er den minste delen av dette. Undervisere må kunne vurdere hva en modell kan og ikke kan, designe oppgaver og vurderinger rundt den vurderingen, og vite når den skal holdes helt ute av et kurs. Selvtillit er en dårlig erstatning for noe av dette, så bygg programmet rundt ytelse og rundt fag, ikke rundt en verktøydemo.

## Kortversjonen

**1.** Definer kompetansen i fire dimensjoner, og legg til et undervisningslag for alle som vurderer studenter.

**2.** Vurder med ytelse i stedet for med en spørreundersøkelse. Selvrapportert kompetanse og demonstrert kapasitet går fra hverandre.

**3.** Sett fagene i rommet. Fagekspertise overføres ikke til teknologiintegrasjon.

**4.** Undervis eksplisitt i teknologidomenene, fordi det er dem som måler lavt selv hos trygge undervisere.

**5.** Behandle «når dette ikke skal brukes» som en kompetanse, og gi undervisere dekning for å si nei.

## Definer kompetansen før du bestiller rommet

Syntesen om [[ai-literacy|AI-kompetanse]] identifiserer fire dimensjoner, og de er en nyttig agenda fordi hver av dem trenger en annen type økt:

- **Grunnleggende forståelse** av AI-evner og AI-begrensninger.
- **Praktisk kompetanse** i bruk av AI-verktøy.
- **[[critical-thinking|Kritisk vurdering]]** av nøyaktighet, skjevhet, hensiktsmessighet og usikkerhet.
- **[[ethics|Etisk]] og institusjonell bevissthet** om spørsmål som integritet, personvern, [[equity-in-ai-education|likestilling]] og [[governance|styring]].

For undervisere trenger disse dimensjonene et pedagogisk lag på toppen. Undervisere bør kunne avgjøre hvilket kognitivt arbeid studentene må beholde, velge AI-bruk som tjener læringsmålene, designe gyldig vurdering i AI-tiden, lære studentene å verifisere og regulere egen bruk, gjenkjenne [[hallucination-risk|hallusinasjon]], overavhengighet og [[ai-sycophancy|sykofanti]], og vite når [[human-in-the-loop-ai|menneskelig vurdering]] skal overstyre automatisering.

De trenger også nok systemforståelse til å vurdere hvordan arbeidsflyter støttet av [[generative-ai|generativ AI]] henger sammen. En workshop som underviser i ett verktøy isolert, produserer undervisere som kan demonstrere verktøyet og ikke kan si deg hva som bryter sammen når det kobles til en rettingsarbeidsflyt. [[teacher-ai-competency|Lærerens AI-kompetanse]] og [[educational-development|Utdanningsutvikling]] har den lengre versjonen av det argumentet.

Skriv listen ned før du planlegger øktene. Fire dimensjoner pluss et undervisningslag er nok til å forsvare fire økter i stedet for én, og nok til å fortelle en instituttleder hvilken av de fire forespørselen deres faktisk gjelder.

## Vurder ytelse i stedet for selvtillit

[[self-report-measures|Selvrapportert]] AI-kompetanse kan avvike betydelig fra demonstrert kapasitet, som er den mest praktiske advarselen i denne litteraturen for alle som driver utdanningsutvikling. En selvtillitsundersøkelse på slutten av en workshop måler hvordan workshopen føltes.

Forskning på læreres [[agentic-ai|multiagent]]-arbeidsflyter gir en annen grunn til å teste i stedet for å spørre: systemtenkning, pedagogiske overbevisninger og [[self-efficacy|mestringstro]] samvirker i AI-integrasjon, så den samme økten lander ulikt hos to undervisere med samme faglige bakgrunn. Det taler for differensiert program, og mot den verktøyworkshopen med én oppskrift for alle som de fleste institusjoner kjører.

En spørreundersøkelse kan til og med predikeres for godt. [[moreira-choez-explainable-ml-faculty-digital-competence-2026|Moreira-Choez mfl. (2026)]] klassifiserte 314 av 315 undervisere i kompetansebånd fra en skala med 300 ledd med α = 0,997 og ingen faktoranalyse, og institusjonstilhørighet var den største bidragsyteren — et tegn på at skårene sporet hvor folk jobber, ikke hva de kan.

Den billige versjonen av prestasjonsvurdering er en oppgave, ikke et instrument. Be hver deltaker ta med én oppgave, revidere den med modellen i løpet av økten og deretter forsvare revisjonen for en kollega: hva som ble endret, hva den nå vurderer, og hva studenten ikke lenger kan vurderes på. Det tar tjue minutter og sier deg mer enn enhver vurderingsskala ved dagens slutt. En sammenligningsvariant tester det samme med en skarpere kontrast: be deltakerne planlegge en time, la modellen lage et utkast til den samme timen, og redegjør deretter for hva de beholdt, endret eller forkastet. [[yip-preservice-lesson-planning-genai-judgement-2026|Yip og kolleger (2027)]] kjørte den sekvensen med 18 lærerstudenter og fant tre stabile mønstre — lærersentrerte tradisjonalister, selektive samarbeidspartnere og fremvoksende strateger — som fulgte tidligere erfaring og oppfatninger om hvis ansvar en time er, snarere enn promptflyt. To begrensninger betyr noe hvis du tar den i bruk: oppgaven gir bevis på evaluerende resonnement, men ingen felles standard for å vurdere det, og den er en forskningsintervjuprotokoll, ikke et validert instrument.

## Forvent at svakheten er integrasjon

Ny forskning på høyere utdanning setter tall på hvor underviseres kompetanse er sterk og hvor den bryter sammen. [[sutedjo-faculty-genai-tpack-21-2026|En undersøkelse blant 127 undervisere ved et stort amerikansk forskningsuniversitet]] med instrumentet [[tpack|TPACK]]-21 fant at selvopplevd [[pedagogy|pedagogisk]] innholdskunnskap var høy (M = 4,70) og [[tpack|innholdskunnskap]] nær taket (M = 5,15). De teknologiintegrerte domenene var markant lavere: teknologisk pedagogisk kunnskap (M = 2,62), teknologisk innholdskunnskap (M = 2,75), og helhetlig TPACK (M = 2,55, det laveste av sju).

Les gapet riktig. Dette er mennesker som kan faget sitt og vet hvordan de skal undervise i det, og som ikke vet hvordan de skal gjøre en modell til en del av noen av delene. Innholdsekspertise forutsa ikke kunnskap om generativ AI-integrasjon (CK-korrelasjoner r = 0,11 til 0,15, alle ikke-signifikante), så et program kan ikke anta at fagkunnskap overføres. Det må bygge kompetanse gjennom bevisst, [[discipline-specific-aied|fagspesifikt]] arbeid.

Ett funn til former designet. De tre teknologiintegrerte domenene korrelerte r = 0,81 til 0,91, som antyder at de kan fungere som én samlet kapasitet for generativ AI-integrasjon. Hvis det holder, undervis i det som ett felles fundament i stedet for som tre atskilte ferdigheter med tre atskilte økter.

## Design økter rundt et reelt kurs

Hva opplæring kan og ikke kan, vises tydelig i en [[pishtari-teacher-ai-training-learning-design-2026|innen-subjekts-studie med 13 undervisere i høyere utdanning]]. Å gi underviserne en [[conversational-ai|chatbot]] forbedret kvaliteten på [[learning-design|læringsdesignet]] deres signifikant, med andelen som nådde to eller flere Bloom-oppgaver på høyere nivå stigende fra **41,7 % til 91,7 %** (p = 0,01). Opplevd kognitiv innsats falt kraftig, median 6,33 til 3,33 (p = 0,004). Den pedagogiske opplæringen i [[prompt-engineering|prompting]] som ble lagt på toppen, **forbedret ikke kvaliteten ytterligere** og økte innsatsen litt.

Tre ting følger, og det tredje er det programmene hopper over.

Tilgang endrer [[teacher-role|undervisningsatferd]] lett. Gi underviserne en kapabel modell og en reell oppgave, og arbeidet foran dem blir bedre i løpet av én økt.

Dybdekompetanse tar mer enn en workshop. Promptlaget la til innsats og ingen målt kvalitet. Å lære folk å skrive bedre prompter er en ferdighet, og på dette belegget er den ikke begrensningen for bedre design.

Kvalitetsgevinster beviser ikke at praksisen ble internalisert. Tretten undervisere redesignet én oppgave godt med verktøyet åpent. Om de kunne gjøre det en termin senere, uten verktøyet, er et annet spørsmål, og studien svarer ikke på det. Bygg en oppfølging inn i programmet i stedet for å anta at gevinsten holdt.

## Dekk delene av rollen utenfor undervisning

Kompetanse er også et institusjonelt spørsmål, og de fleste rammeverk svarer bare på en del av det. [[crompton-faculty-technology-integration-standards-2026|Designbasert forskning med 114 deltakere ved 28 amerikanske institusjoner og i 11 land]] produserte seks teknologistandarder for undervisere som spenner over hele den akademiske rollen: underviser, koordinator, leder, forsker, lærende og bidragsyter. Forfatternes grunn til å bygge dem er den nyttige delen. Eksisterende rammeverk ([[tpack|TPACK]], [[samr-model|SAMR]]) og standarder for undervisere (ISTE, UNESCO, DigCompEdu) handler om [[k-12|lærere i grunnskole og videregående]] eller dekker bare undervisningsdimensjonen.

For en utdanningsutvikler rammer det forespørselen inn på nytt. Et institutt som ber om en AI-workshop for underviserne sine, spør om én av seks roller. Koordinatorene ved samme institutt tar beslutninger på programnivå, forskerne skriver med disse verktøyene, og lederne godkjenner innkjøp. Én økt kan ikke tjene alle, og å late som noe annet er hvordan et program ender med høy oppslutning og ingen endring i praksis.

## Gi rom for å si nei

Adopsjon motsetter seg en rent teknisk innramming, og motstanden er ofte en vurdering snarere enn et gap. [[dai-genai-frenemy-teaching-autonomy-2026|En undersøkelse blant 287 lærere i 27 land]] fant en raffinert modell som forklarte **79,8 % av variansen** i atferdsintensjon. Opplevd kunstig [[agency|autonomi]] påvirket intensjonen bare indirekte, gjennom nytteverdi. **Risikoaversjon var en signifikant negativ prediktor** (−0,163), og lærerne var langt mer bekymret for studentenes [[cognitive-offloading|overavhengighet]] og [[academic-integrity|integritet]] enn for egen bruk.

[[ai-integrated-teaching-identity-tensions|Intervjuer med to erfarne akademikere]] beskriver hvordan den bekymringen føles fra innsiden: gjentakende **identitetsspenninger** mellom pedagogikk og plattform, underviser og tilrettelegger, omsorg og etterlevelse, navigert gjennom prinsipiell selektivitet forankret i [[pedagogy|pedagogiske]] verdier.

Så kompetanse omfatter profesjonelt skjønn om når AI ikke skal brukes, og et program som ikke kan si det høyt, vil leses som et salgsfremstøt for nettopp de underviserne hvis skjønn du mest vil ha i rommet. To erfarne akademikere er et lite bevisgrunnlag for en stor påstand; behandle identitetsfunnet som en beskrivelse av en reell spenning snarere enn som en målt effekt, og la det forme tonen i øktene.

## Hva utdanningsutviklere gjør galt

En promptworkshop er et AI-kompetanseprogram. Den dekker én av fire dimensjoner, og i studien med 13 undervisere la promptlaget til innsats uten å legge til målt kvalitet.

Trygge undervisere er kompetente undervisere. Selvrapportering avviker fra demonstrert kapasitet, og undersøkelsen blant 127 undervisere fant innholdskunnskap nær taket ved siden av helhetlig TPACK på 2,55. Selvtillit sporer fagekspertise, som er det disse underviserne allerede har.

Innholdseksperter vil finne ut integrasjonen selv. Innholdskunnskap forutsa ikke integrasjonskunnskap i den undersøkelsen. Korrelasjonen var ikke-signifikant, og det er dette funnet som rettferdiggjør fagspesifikt program i stedet for en generell invitasjon.

Ett rammeverk vil dekke alle. Standarden med seks roller finnes fordi TPACK, SAMR og de store underviserstandardene dekker lærere i grunnskole og videregående eller bare undervisningsdimensjonen.

Motstand er et kunnskapsgap som skal fylles. Risikoaversjon forutsa intensjon negativt, og [[learner-identity|identitetsarbeidet]] beskriver undervisere som resonnerer fra pedagogiske verdier. Noe av det som ser ut som motvilje, er en forsvarlig posisjon om studentenes overavhengighet.

## Hva som kommer tilbake på deg

**«Vi har ikke personaltid til ytelsesbasert utvikling.»** Så bygg ikke et program. Bygg én øvelse på oppgavenivå: ta med en innleveringsoppgave, revider den med modellen, og forsvare revisjonen. Det er tjue-minutters-versjonen, og den gir bevis på kapasitet som en tilfredshetsundersøkelse ikke gir.

**«Underviserne våre bruker allerede disse verktøyene, så opplæringen kommer etter dem.»** Bruk er ikke konstruktet. Undersøkelsen blant 127 undervisere beskriver mennesker med høy innholds- og pedagogisk kunnskap og lav teknologiintegrert kunnskap, og studien med 13 undervisere viser at designkvaliteten flytter seg med tilgang mens promptlaget ikke la til noe. Ingen av resultatene sier at underviserne foran deg har integrert noe.

**«Dette er et IT-opplæringsproblem.»** Intensjonsmodellen setter nytteverdi, ikke teknisk kapasitet, på veien til adopsjon, og risikoaversjon går ved siden av. Hindringen er skjønn om studenter og om faget, som er hvorfor øktene hører til undervisningssenteret.

**«Kompetanserammeverk er byråkratisk overhead.»** De er et kart for én plass i januar. De fire dimensjonene forteller deg hva du skal utelate, og de seks rollene forteller deg hvilket publikum en forespørsel egentlig gjelder.

## Hva du kan gjøre denne uken

**1.** Skriv de fire dimensjonene og undervisningslaget på én side, og marker hvilke av dem tilbudet ditt dekker i dag.

**2.** Erstatt tilfredshetsskjemaet ved øktens slutt med én oppgave: en innleveringsoppgave som er revidert og forsvart.

**3.** Be to institutter om et reelt kurs og en reell oppgave å arbeide med, i stedet for en generell invitasjon.

**4.** Legg til ett segment om når AI skal holdes ute av en oppgave, og si rett ut at det å avslå en bestemt bruk er en legitim profesjonell vurdering.

**5.** Bestem hvilken av de seks rollene neste økt tjener, og navngi publikumet i invitasjonen.

## Hvor du kan gå videre

Den studentvendte motparten er [[incorporating-ai-literacy|Å integrere AI-kompetanse]], og [[ai-literacy-evidence|Belegget for AI-kompetanse]] dekker hvor sterkt bevisgrunnlaget for den kompetansen er. For den underviservendte oppsummeringen av forskningen, se [[top-10-findings-ai-education-instructors|Topp 10 funn for undervisere i AI-utdanning]]; [[teacher-ai-competency|Lærerens AI-kompetanse]] og [[educational-development|Utdanningsutvikling]] bærer rammeverksmaterialet, og [[course-ai-policy|Kursets AI-retningslinjer]] er dokumentet mesteparten av dette utviklingsarbeidet til slutt produserer.
