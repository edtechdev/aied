---
title: "eLearning-promptbibliotek och ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyers två repositoryn för instruktionsdesign: ett promptbibliotek med 22 kopiera-och-klistra AI-prompter, var och en taggad med den lärandeteori den tillämpar, och ActionMap Prompt Studio, en webbläsarbaserad byggare som förvandlar ett prestationsmål och en SOP till en JSON-prompt och renderar modellens svar i ett fast tillgängligt skal."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**eLearning-promptbibliotek** är en GitHub-repository av Sunil Iyer som samlar [[prompt-engineering|AI-prompter]] skrivna för instruktionsdesigners, eLearning-utvecklare och L&D-projektledare. 22 promptfiler ligger i 7 kategorimappar — [[learning-design|instruktionsdesign]], innehållsutveckling, Articulate Storyline och Rise, bedömning, projektledning, QA och granskning samt AI-media. Varje fil är ett kopiera-och-klistra-block med hakparenteser som platshållare, och var och en anger den [[learning-theories|lärandeteori]] den tillämpar; ett åtföljande referensdokument listar 60 teorier i 6 familjer. Författarens inramning är att generiska prompter ger innehåll som ser undervisande ut utan att vara förankrat i hur människor lär sig, och att det är taggningen av varje prompt med en namngiven teori som gör uppsättningen användbar.

**ActionMap Prompt Studio** är samma författares webbläsarbaserade följeslagare, på [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Den tar ett prestationsmål och en källprocedur, väljer en primär och en sekundär teori ur samma uppsättning på 60 teorier och sätter samman en huvudprompt vars utdata är begränsad till JSON. Prompten kopieras för hand in i Gemini, Claude eller [[generative-ai|ChatGPT]]; svaret klistras tillbaka; och ett fast kursskal renderar det till en enda fristående `.html`-fil. Inget körs på en server, och ingen API-nyckel är inblandad.

## Vad du kan göra med det

Biblioteket är ordnat efter produktionsuppgift snarare än efter verktyg. Dess instruktionsdesignprompter täcker luckanalys mot [[bloom-taxonomy|Blooms taksonomi]], en granskning av kognitiv belastning, att omvandla SME-anteckningar till en lektionsplan, val av teori, planering av en Gagné-modul med nio händelser, handlingskartläggning och en tillgänglighetsgranskning enligt UDL. Innehållsprompter bygger storyboard-skal, berättarröstmanus och en ARCS-motivationsgenomgång. Storyline- och Rise-prompterna behandlar triggerlogik, ordningen på Rise-block och HTML5-interaktionsspecifikationer; bedömningsprompterna täcker förgrenade scenarier, frågebanker och Kirkpatrick-utvärderingsplanering; och två projektledningsprompter och två QA-prompter fullbordar uppsättningen.

Prompterna är verktygsoberoende — README säger att de fungerar i Claude, ChatGPT eller Gemini — och bidragsguiden ber varje författare om 3 till 5 korta "Noteringar" med iterationstips.

Studion förvandlar samma uppsättning teorier till en produktionsväg i 3 steg. Du anger målet och SOP:n; beslutsmodulen väljer teorierna och bäddar in reglerna för verb enligt reviderade Blooms taksonomi och ett lästak på årskurs 8 i prompten; du kopierar prompten in i en modell och klistrar tillbaka JSON:en. Skalet står sedan för layouten, så en modell som skriver dålig markup kan inte förstöra sidan.

Dess repository innehåller två exporter gjorda från ett enda källdokument, en SOP för phishingrespons: en passiv studiesida med vändkort och bedömning Rätt/Fel, och en handlingskartlagd simulering som öppnar på ett förfalskat chefsmejl och rapporterar konsekvenser på en tidslinje. Det paret är den tydligaste demonstrationen av författarens påstående, och det är författarens egen jämförelse snarare än ett oberoende test.

Utdata är en enda HTML-fil, som README säger passar för webbhotell, inbäddning i Rise 360 eller SCORM-inpackning.

## Vem den är för

Instruktionsdesigners och utvecklare av utbildningsteknik som vill ha en teoriggad utgångspunkt i stället för en tom promptruta, och L&D-team som bygger kurser i Articulate Rise eller Storyline. Det passar någon som redan vet vilken teori som passar ett projekt och vill ha promptstödet. Det är en uppsättning för professionell produktion riktad mot vuxnas lärande och [[professional-training|arbetsplatslärande]], inte ett klassrumsverktyg för studenter.

Studion passar samma person i ett senare skede, när leveransen är ett scenario snarare än ett dokument. Den kräver en källprocedur, så den är ett arbetsplats- eller efterlevnadsverktyg innan den är ett undervisningsverktyg.

## Anteckningar och förbehåll

- **Räkningen går inte ihop.** README-märket och kategoritabellen i biblioteket säger båda 23 prompter; repositoryt innehåller 22 Markdown-promptfiler, och dess egen indextabell stannar vid 22.
- **Teoritaggningen är författarens egen kartläggning.** Inget validerar att en prompt tillämpar den teori den anger. "Evidensbaserad" och "produktionsklar" är författarens påståenden, och varje resultat behöver fortfarande ämnesgranskning innan det hamnar i en kurs. Studions bibliotek på 60 teorier är samma ovaliderade kartläggning.
- **Tillgänglighet är ett påstående, inte en granskning.** Studions skal beskrivs som låst och WCAG 2.1 AA-kompatibelt, och ingen tredjepartskontroll rapporteras. Behandla det som en bättre utgångspunkt än en modellskriven sida, inte som ett efterlevnadsprotokoll.
- **Jämförelsen i demon är författarens.** Två exporter från en SOP visar en passiv sida bredvid en handlingskartlagd simulering; huruvida den andra lär ut mer mäts inte.
- **Licensieringen skiljer sig mellan de två.** Promptbiblioteket är MIT-licensierat, fritt att kopiera och anpassa med angivande av upphovsman. Studions repository anger ingen licens, så koden är läsbar men inte licensierad för återanvändning.
- **Mycket ungt och oprövat.** Biblioteket har en bidragsgivare och 2 stjärnor och skapades den 15 november 2026; studion skapades den 26 november 2026 med 8 commits och 2 stjärnor. Inga utgåvor är publicerade för någon av dem. Adoptionssiffrorna är avlästa den 28 november 2026.
- **Modellberoende.** Studions utdatakvalitet vilar på den JSON en modell returnerar; ett felformaterat svar och ett olämpligt teorival landar båda oförändrade i skalet.
