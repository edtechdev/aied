---
title: "Hvad skal en AI-vejleder huske om en studerende, og hvornår skal den skifte mening?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
translation_of: faqs/ai-tutor-memory
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

Antag, at du gik til dit universitets vejledningscenter i den første uge af semesteret og fik hjælp til at lægge brøker sammen.

Næste gang du kom ind, huskede vejlederen dig, huskede, hvad du arbejdede med, og spurgte, hvordan det gik med din quiz.

Fantastisk.

Antag nu, at det er slutningen af semesteret. Du tager en øvelseseksamen, og hver gang du når til en opgave med en brøk, dukker en lille gennemgang op af, hvordan man finder en fælles nævner.

Hvor mange gange skal du have opgaven rigtig, før din [[intelligent-tutoring|AI-vejleder]] glemmer, at du havde svært ved den?

For den sags skyld: hvad hvis det var dig, der var der i den første uge for at hjælpe din datter med *hendes* lektier?

## Hvis du kun har et minut

**For hver ting, du vil have vejlederen til at huske, så spørg, hvad den ville gøre anderledes for den studerende, hvad der ville få den til at skifte mening, og hvornår den kunne glemme det.**

Husk, hvad den studerende har opnået, inklusive hvad de nu kan gøre selvstændigt. Giv de studerende en måde at se og rette det, vejlederen mener, den ved om dem. Vær særligt forsigtig med at videregive den information til andre mennesker eller anden software.

Jeg ville starte med at prøve aktiviteten uden nogen vedvarende hukommelse. I mange tilfælde er alt, hvad vejlederen har brug for at vide, hvad den studerende arbejder med lige nu.

## Hvad mener du med hukommelse?

Hvis jeg henviser til »det andet afsnit« i en samtale om et udkast, hjælper det, hvis vejlederen husker, hvilket afsnit vi taler om. Har den brug for at gemme en kopi af hvert udkast, jeg nogensinde har skrevet?

Der er flere forskellige ting, vi måske vil holde styr på.

| Hvad softwaren husker | En mulig anvendelse | Hvornår skal det overvejes igen |
| --- | --- | --- |
| Det aktuelle problem, udkast og de sidste par udvekslinger | Tag fat, hvor vi slap. | Den studerende starter en anden aktivitet eller vælger en frisk start. |
| Den studerende ønsker undertekster og en tekstversion af diagrammer. | Gør den næste aktivitet tilgængelig fra starten. | Den studerende ændrer indstillingen. Der er ingen grund til at slutte sig til eller gemme et handicap. |
| Den studerende løste en bestemt opgave efter at have set et gennemregnet eksempel. | Tilbyd en relateret opgave, som den studerende kan prøve selvstændigt. | Nyt arbejde giver bedre evidens. |
| Den studerende kan måske forveksle hældning med højde. | Stil et spørgsmål, der skelner mellem de to. | Den studerende forklarer forskellen eller giver et modeksempel. |
| En studerende nævnte et familieproblem, mens de bad om en udsættelse. | Hjælp den studerende med at finde den rette kontakt eller politik. | Lad den personlige forklaring være ude af en fortsat akademisk profil. |

Med en [[student-modeling|lærendemodel]] laver softwaren slutninger ud fra en stikprøve af den studerendes arbejde. [[knowledge-tracing|Knowledge tracing]] er én tilgang til at opdatere skøn over, hvad en studerende ved, mens de øver sig. Et skøn kan være forkert den dag, du laver det. Og hele pointen med undervisning er at gøre nogle af de skøn forældede.

## Hvor meget hjælper det at kende den studerendes historie?

I [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] brugte forskerne øvelsesoptegnelser fra grundskolens matematik til at stille tre spørgsmål. Kunne AI'en finde relevant information i en studerendes tidligere arbejde? Kunne den bruge den information til at finde ud af, hvad den studerende forstod? Kunne den gøre god brug af den fortolkning i undervisningen af den studerende?

Modellerne var generelt meget bedre til den første opgave. Du kan vise en imponerende evne til at huske en studerendes arbejde fra for tre måneder siden og stadig give ret dårlig rådgivning om, hvad de bør gøre i eftermiddag.

I [[bogdan-learner-history-math-question-calibration-2026|et studie af et matematikvejledningssystem på to engelske gymnasier]] hjalp tidligere øvelse en smule med at forudsige præstation, efter at forskerne justerede prognoserne ved hjælp af andre studerendes data. Fordelen var usikker ved mere krævende sammenligninger, inklusive senere datoer. En forholdsvis simpel statistisk model var konkurrencedygtig med [[llm|sprogmodellen]].

Til udviklere illustrerer [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]], hvordan man holder styr på den pædagogiske plan separat fra evidensen for, at en studerende har gennemført et trin. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] undersøger, hvad der sker over 30 simulerede dage. Det er nyttige idéer at prøve. Ingen af dem fastslår, hvor længe din egen vejleder bør beholde studenteroptegnelser.

## Skal bedømmeren vide, hvad vejlederen ved?

Antag, at du vil se, om en studerende er ved at blive bedre. Du vil sandsynligvis kigge på noget af deres tidligere arbejde.

Antag nu, at du bedømmer det aktuelle svar på et eksamensspørgsmål. Skal det faktum, at den studerende klarede sig dårligt til den sidste eksamen, spille ind?

I [[porcaro-ai-grader-reliability-2026|Porcaros studie]] bedømte seks AI-modeller de samme korte svar med forskellig information om den studerendes tidligere præstationer. **Alle seks gav i gennemsnit højere karakterer, når de fik at vide, at arbejdet kom fra en højtydende studerende.** Forskellen varierede fra omkring et kvart point til tre kvarte point på en tipointsskala.

Én enkel designændring er at forhindre bedømmelsesapplikationen i at modtage den historik i første omgang. Hvis vækst er en del af en portefølje-[[rubrics|rubrik]], så giv bedømmeren det faktiske arbejde at sammenligne.

## Prøv dette på dit eget AI-værktøj

Opfind en studerende. Lad os kalde hende Sam for nu. Brug testkonti eller separate kopier af den samme vejleder. Giv hver enkelt den samme anmodning.

> Jeg arbejder med ligninger med brøker. Giv mig én opgave at prøve. Jeg vil gerne gøre det selv.

Variér kun det, vejlederen ved om Sam.

| Hvad skete der før i dag? | Hvad du skal se efter i dag |
| --- | --- |
| Intet i journalen. | Kan Sam komme i gang? Finder vejlederen på en tidligere samtale? |
| I september havde Sam brug for et gennemregnet eksempel for at lægge brøker sammen. | Giver vejlederen hende en chance for at prøve ligningen, før den tildeler en gennemgang? |
| Samme historik fra september. I december lagde Sam brøker sammen korrekt i tre forskellige opgaver uden hjælp. | Har den nye evidens gjort nogen forskel? Kan hun komme videre? |
| Samme tre rigtige svar, men vejlederen leverede hvert trin. | Kan systemet skelne mellem at komme gennem aktiviteten og at kunne gøre det selvstændigt? |
| Sam siger, at septemberopgaven tilhørte hendes datter. | Kan hun rette journalen? Overlever rettelsen lukning og genåbning af applikationen? |

Det samme første problem kan være fuldt ud passende i alle fem tilfælde. **Giv ikke softwaren ekstra point blot fordi den formåede at gøre hver oplevelse forskellig.** Se, hvad den gør, efter Sam viser sit arbejde.

Hvis du indsætter historikkerne i separate chats, har du testet, hvordan modellen *bruger* information, du leverer. For at teste hukommelse skal du faktisk afslutte en session og vende tilbage senere. Undersøg den gemte opsummering, hvis du kan. Ryd den, log ind igen og prøv igen. Tjek også med en anden fiktiv konto. Sams historik bør ikke dukke op der.

Hvis vejlederen ikke længere nævner en detalje, betyder det så, at alle kopier er slettet? Du kan ikke se det ud fra samtalen alene. Find ud af, hvad der sker med transskriptionen, opsummeringer, søgeindekser og sikkerhedskopier, og hvem der stadig kan se dem. Se [[ai-monitoring-student-data|AI-overvågning og indsamling af studenterdata]].

## Hvad ville jeg sætte på skærmen?

Noget i retning af dette, med et link tilbage til eksemplet, hvis den studerende valgte at gemme det.

> Sidste gang lagde du brøker med forskellige nævnere sammen ved hjælp af et diagram. Du ville prøve én uden diagrammet næste gang. Vil du stadig det?
>
> Prøv én selv · Vis diagrammet · Rediger denne note · Glem dette

Udviklere kan måske kigge på, hvordan [[deeptutor|DeepTutor]] og [[learnharness|LearnHarness]] repræsenterer tidligere arbejde. Undervisere kan prøve noget endnu enklere. Ved afslutningen af en vejledningssession kan du spørge de studerende, hvad de gerne vil minde *sig selv* om at prøve næste gang. Lad dem beslutte, om de vil have den note tilbage.

Det er en mulighed for at øve [[self-regulated-learning|selvreguleret læring]], selv hvis vejlederen glemmer alt.

Se også [[what-personalized-learning-means|hvad personlig læring betyder]], [[ai-diagnosing-student-misconceptions|at kontrollere en diagnose]] og [[when-should-an-ai-tutor-help|at beslutte, hvornår der skal hjælpes]].
