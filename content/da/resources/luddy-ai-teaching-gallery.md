---
title: "Luddy AI Teaching Gallery"
type: resource
summary: "Akesha Hortons kuraterede indeks over AI-arbejde lavet til undervisere og studerende ved Indiana Universitys Luddy School: en kursusaudit-konsulent, en struktureret AI-svarsaktivitet, elleve Canvas-plugins, et seks måneders underviserprogram og underviserguides, hver med en live side og de fleste med kildekode."
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent

---


*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**Luddy AI Teaching Gallery** er Akesha Hortons kuraterede indeks over AI-arbejde lavet til undervisere og studerende ved Indiana Universitys Luddy School of Informatics, Computing, and Engineering. Det blander live programmer, fungerende værktøjer, prototyper og personlige projekter, og undervisningsdelen er den del, en læser kan tage i brug. Hvert element åbner en live side, og de fleste værktøjer er udgivet som separate repositorier under [github.com/akesha](https://github.com/akesha) snarere end linket fra selve galleriet.

## Hvad du kan gøre med det

Det stærkeste element til [[learning-design|kursusdesign]] er **Luddy Course Coach** ([course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)), en AI-konsulent, der auditerer et kursus på cirka 45 minutter. Den sorterer hvert bedømt element i *Bedrock* — arbejde, som studerende selv skal kunne klare uden hjælp — og *Signature* — arbejde hvor AI er en samarbejdspartner — og vurderer derefter risikoen for AI-substitution for hvert element. Den stresstester store projekter mod en doven AI og en skarp studerende og slutter med en Strategic Audit Report med færdige AI-statusformuleringer, der kan indsættes direkte, til hver opgave. Siden oplyser, at et menneske godkender hver karakter, at der ikke bruges AI-detektor, og at den arbejder inden for IU's dataregler.

**DAIL** ([akesha.github.io/dail](https://akesha.github.io/dail/)) er den studerendevendte modpart: en struktureret audit af ét AI-svar, hvor en studerende først angiver sit eget svar, bygger en bevidst [[prompt-engineering|prompt]], markerer, hvad outputtet har rigtigt og forkert, giver det en score og reviderer. Den eksporterer en »AI Use Note«, der registrerer, hvad den studerende accepterede og afviste, hvilket gør den til en [[process-oriented-assessment|proces]]registrering snarere end en karakter og til en konkret indgang til [[ai-literacy|AI-kompetence]].

Galleriet med **Canvas-plugins** ([akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/), kilde: [akesha/canvasplugins](https://github.com/akesha/canvasplugins)) rummer elleve HTML-værktøjer i én fil — ugentlig tidsplan, workflow-graf, sprint board, estimatkalibrering, retrospektiv. Hvert værktøj beregner noget ud fra det, den studerende indtastede, og giver det tilbage, mens arbejdet stadig kan ændres, og ingen af dem gemmer noget uden for den studerendes browser.

Undervisersiden omfatter **100 Days of #AIinED** ([akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/), kilde: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)), et seks måneders [[educational-development|kompetenceudviklingsprogram for undervisere]] fra oktober til marts med en showcase i april, hvor en forsvarlig beslutning om *ikke* at bruge AI tæller som en korrekt afslutning. Tre guides følger med: en feltguide med en indbygget Q&A-assistent, et evidenscenter for undervisere i datalogi og en retrospektiv over 176 blogindlæg om undervisning.

Værktøjer rettet mod studerende dækker rollespilsøvelse med AI til professionelle samtaler ([akesha/scenario](https://github.com/akesha/scenario)), en tutor, der nægter at udlevere svaret, og tutorials i browseren til terminalen og Git.

## Hvem det er til

Undervisere og læringsdesignere, der beslutter, hvad AI skal røre ved i et kursus, og undervisningsudviklere, der gennemfører et kohorteprogram snarere end en workshop på en time. De studerendevendte værktøjer passer til et kursus, hvor målet er [[evaluative-judgment|dømmekraft]] om AI-output snarere end flydende omgang med en model.

## Noter og forbehold

- **En showcase, ikke en produktlinje.** Galleriet siger det selv: nogle elementer er live programmer, nogle er fungerende værktøjer, nogle er prototyper med mockdata. Tarot-appen, vision boardet og musikvideoerne på samme side er personligt arbejde.
- **Ingen licens, næsten ingen udbredelse.** Ved læsning den 28. november 2026 angiver de undervisningsrelaterede repositorier ingen licens og viser ingen stjerner; kun ét repositorium på kontoen bærer MIT. Offentlig kode er læsbar, men ikke licenseret til genbrug.
- **Én designers samlede værk.** Dette er ikke et vedligeholdt økosystem med en supportkanal, og elementerne svinger mellem udgivne værktøjer og prototyper.
- **Compliance-påstandene er forfatterens.** »WCAG 2.2 AA«, »i overensstemmelse med IU's datapolitik« og »aldrig AI-detektorer« står på siderne; ingen af dem er uafhængigt revideret.
- **Course Coach giver rådgivning, ikke evidens.** Den kan ikke vise, at et redesign forbedrer læringen, og dens anbefalinger arver, hvad de vedhæftede materialer til [[assessment|evaluering]] siger.
- **Nogle elementer er adgangsbegrænsede.** Syllabus Studio kræver IU-login, så læsere uden for universitetet kun ser beskrivelsen.
